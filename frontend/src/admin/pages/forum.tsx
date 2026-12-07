import type { FormEvent } from 'react';
import {
    errorsOf,
    Field,
    Section,
    Toggle,
    TranslatedField,
} from '@/admin/components/form';
import type { Translated } from '@/admin/components/form';
import { PageHeader } from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery, useRefresh } from '@/admin/lib';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApiForm } from '@/lib/use-api-form';
import { toast } from 'sonner';

type Forum = {
    edition_label: Translated;
    starts_on: string;
    ends_on: string;
    opening_time: string;
    timezone: string;
    dates_confirmed: boolean;
    venue: Translated;
    city: Translated;
    country: Translated;
    venue_confirmed: boolean;
    organizer: string;
    contact_email: string;
    notification_email: string;
    phones: string[];
    whatsapp: string;
    exhibitors_target: string;
    buyers_target: number | null;
    patronage_enabled: boolean;
    patronage_text: Translated;
    social_links: { facebook: string; linkedin: string; youtube: string };
};

function ForumSettingsView({ forum }: { forum: Forum }) {
    const form = useApiForm<Forum>(forum);
    const refresh = useRefresh();
    const { data, setData, processing } = form;
    const errors = errorsOf(form.errors);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        void form.submit<{ message: string }>('PUT', '/api/admin/forum', {
            onSuccess: (r) => {
                toast.success(r.message);
                void refresh();
            },
            onError: (err) => toast.error(err.status === 422 ? 'Vérifiez les champs signalés.' : "L'enregistrement a échoué."),
        });
    };

    return (
        <>
            <Title text="Réglages du forum" />
            <form
                onSubmit={submit}
                className="flex flex-1 flex-col gap-6 p-4 md:p-6"
            >
                <PageHeader
                    title="Réglages du forum"
                    description="Ces informations s'affichent partout sur le site : en-tête, compte à rebours, pages, pied de page. Toute modification est visible immédiatement."
                    actions={
                        <Button type="submit" disabled={processing}>
                            Enregistrer
                        </Button>
                    }
                />

                <Section
                    title="Dates"
                    description="Le compte à rebours se base sur la date et l'heure d'ouverture."
                >
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field
                            label="Premier jour *"
                            htmlFor="starts_on"
                            error={errors.starts_on}
                        >
                            <Input
                                id="starts_on"
                                type="date"
                                value={data.starts_on}
                                onChange={(e) =>
                                    setData('starts_on', e.target.value)
                                }
                            />
                        </Field>
                        <Field
                            label="Dernier jour *"
                            htmlFor="ends_on"
                            error={errors.ends_on}
                        >
                            <Input
                                id="ends_on"
                                type="date"
                                value={data.ends_on}
                                onChange={(e) =>
                                    setData('ends_on', e.target.value)
                                }
                            />
                        </Field>
                        <Field
                            label="Heure d'ouverture *"
                            htmlFor="opening_time"
                            error={errors.opening_time}
                            hint={data.timezone}
                        >
                            <Input
                                id="opening_time"
                                type="time"
                                value={data.opening_time}
                                onChange={(e) =>
                                    setData('opening_time', e.target.value)
                                }
                            />
                        </Field>
                    </div>
                    <Toggle
                        id="dates_confirmed"
                        label="Dates confirmées"
                        hint="Décoché : la mention « à confirmer » s'affiche à côté des dates."
                        checked={data.dates_confirmed}
                        onChange={(v) => setData('dates_confirmed', v)}
                    />
                    <TranslatedField
                        id="edition_label"
                        name="edition_label"
                        label="Édition"
                        hint="Ex. « 1re édition ». Affiché à côté du nom du forum."
                        value={data.edition_label}
                        onChange={(v) => setData('edition_label', v)}
                        errors={errors}
                    />
                </Section>

                <Section title="Lieu">
                    <TranslatedField
                        id="venue"
                        name="venue"
                        label="Lieu"
                        required
                        value={data.venue}
                        onChange={(v) => setData('venue', v)}
                        errors={errors}
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <TranslatedField
                            id="city"
                            name="city"
                            label="Ville"
                            required
                            value={data.city}
                            onChange={(v) => setData('city', v)}
                            errors={errors}
                        />
                        <TranslatedField
                            id="country"
                            name="country"
                            label="Pays"
                            required
                            value={data.country}
                            onChange={(v) => setData('country', v)}
                            errors={errors}
                        />
                    </div>
                    <Toggle
                        id="venue_confirmed"
                        label="Lieu confirmé"
                        hint="Décoché : la mention « à confirmer » s'affiche à côté du lieu."
                        checked={data.venue_confirmed}
                        onChange={(v) => setData('venue_confirmed', v)}
                    />
                </Section>

                <Section
                    title="Contacts"
                    description="L'e-mail de notification reçoit les nouvelles demandes (étape suivante du projet)."
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label="E-mail de contact (affiché sur le site)"
                            htmlFor="contact_email"
                            error={errors.contact_email}
                        >
                            <Input
                                id="contact_email"
                                type="email"
                                value={data.contact_email}
                                onChange={(e) =>
                                    setData('contact_email', e.target.value)
                                }
                                placeholder="contact@fics-sahel.com"
                            />
                        </Field>
                        <Field
                            label="E-mail de notification (équipe)"
                            htmlFor="notification_email"
                            error={errors.notification_email}
                        >
                            <Input
                                id="notification_email"
                                type="email"
                                value={data.notification_email}
                                onChange={(e) =>
                                    setData(
                                        'notification_email',
                                        e.target.value,
                                    )
                                }
                            />
                        </Field>
                        {data.phones.map((phone, i) => (
                            <Field
                                key={i}
                                label={`Téléphone ${i + 1}`}
                                htmlFor={`phone-${i}`}
                                error={errors[`phones.${i}`]}
                            >
                                <Input
                                    id={`phone-${i}`}
                                    value={phone}
                                    onChange={(e) =>
                                        setData(
                                            'phones',
                                            data.phones.map((p, j) =>
                                                j === i ? e.target.value : p,
                                            ),
                                        )
                                    }
                                />
                            </Field>
                        ))}
                        <Field
                            label="WhatsApp"
                            htmlFor="whatsapp"
                            error={errors.whatsapp}
                        >
                            <Input
                                id="whatsapp"
                                value={data.whatsapp}
                                onChange={(e) =>
                                    setData('whatsapp', e.target.value)
                                }
                            />
                        </Field>
                        <Field
                            label="Structure organisatrice *"
                            htmlFor="organizer"
                            error={errors.organizer}
                        >
                            <Input
                                id="organizer"
                                value={data.organizer}
                                onChange={(e) =>
                                    setData('organizer', e.target.value)
                                }
                            />
                        </Field>
                    </div>
                </Section>

                <Section
                    title="Objectifs affichés"
                    description="Chiffres de la page d'accueil."
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label="Exposants visés"
                            htmlFor="exhibitors_target"
                            error={errors.exhibitors_target}
                            hint="Texte libre, ex. « 150 – 200 »."
                        >
                            <Input
                                id="exhibitors_target"
                                value={data.exhibitors_target}
                                onChange={(e) =>
                                    setData('exhibitors_target', e.target.value)
                                }
                            />
                        </Field>
                        <Field
                            label="Acheteurs professionnels attendus"
                            htmlFor="buyers_target"
                            hint="Saisir le nombre seul : le site affiche « +20 000 » (« plus de 20 000 » dans les phrases)."
                            error={errors.buyers_target}
                        >
                            <Input
                                id="buyers_target"
                                type="number"
                                min={0}
                                value={data.buyers_target ?? ''}
                                onChange={(e) =>
                                    setData(
                                        'buyers_target',
                                        e.target.value === ''
                                            ? null
                                            : Number(e.target.value),
                                    )
                                }
                            />
                        </Field>
                    </div>
                </Section>

                <Section
                    title="Haut patronage"
                    description="À activer seulement après confirmation écrite."
                >
                    <Toggle
                        id="patronage_enabled"
                        label="Afficher la mention sur le site"
                        checked={data.patronage_enabled}
                        onChange={(v) => setData('patronage_enabled', v)}
                    />
                    <TranslatedField
                        id="patronage_text"
                        name="patronage_text"
                        label="Texte de la mention"
                        value={data.patronage_text}
                        onChange={(v) => setData('patronage_text', v)}
                        errors={errors}
                    />
                </Section>

                <Section
                    title="Réseaux sociaux"
                    description="Laisser vide pour masquer l'icône."
                >
                    <div className="grid gap-4 sm:grid-cols-3">
                        {(['facebook', 'linkedin', 'youtube'] as const).map(
                            (s) => (
                                <Field
                                    key={s}
                                    label={s[0].toUpperCase() + s.slice(1)}
                                    htmlFor={s}
                                    error={errors[`social_links.${s}`]}
                                >
                                    <Input
                                        id={s}
                                        type="url"
                                        placeholder="https://"
                                        value={data.social_links[s]}
                                        onChange={(e) =>
                                            setData('social_links', {
                                                ...data.social_links,
                                                [s]: e.target.value,
                                            })
                                        }
                                    />
                                </Field>
                            ),
                        )}
                    </div>
                </Section>

                <div className="flex justify-end">
                    <Button type="submit" disabled={processing}>
                        Enregistrer les réglages
                    </Button>
                </div>
            </form>
        </>
    );
}


export default function ForumSettings() {
    const query = useAdminQuery<{ forum: Forum }>('forum');

    return <Loaded query={query}>{(data) => <ForumSettingsView {...data} />}</Loaded>;
}
