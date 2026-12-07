import { Link, useParams } from 'react-router';
import { toast } from 'sonner';
import { ArrowLeft, Mail, Phone, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import {
    errorsOf,
    Field,
    NativeSelect,
    Textarea,
} from '@/admin/components/form';
import {
    formatDateTime,
    PageHeader,
    StatusBadge,
} from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery, useDelete, useRefresh } from '@/admin/lib';
import { Button } from '@/components/ui/button';
import { useApiForm } from '@/lib/use-api-form';

type Registration = {
    id: number;
    type_label: string;
    status: string;
    status_label: string;
    name: string;
    organization: string | null;
    job_title: string | null;
    country: string;
    email: string;
    phone: string;
    locale: string;
    sector: string | null;
    stand_offer: string | null;
    partnership: string | null;
    message: string | null;
    internal_note: string;
    created_at: string | null;
    consent_at: string | null;
};

const LANG: Record<string, string> = {
    fr: 'Français',
    en: 'Anglais',
    zh: 'Chinois',
};

function RegistrationShowView({
    registration: r,
    statuses,
}: {
    registration: Registration;
    statuses: { value: string; label: string }[];
}) {
    const refresh = useRefresh();
    const del = useDelete();
    const form = useApiForm({ status: r.status, internal_note: r.internal_note });
    const errors = errorsOf(form.errors);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        void form.submit<{ message: string }>('PUT', `/api/admin/registrations/${r.id}`, {
            onSuccess: (res) => {
                toast.success(res.message);
                void refresh();
            },
            onError: () => toast.error("L'enregistrement a échoué."),
        });
    };
    const remove = () => del(`/api/admin/registrations/${r.id}`, `Supprimer définitivement la demande de ${r.name} ? Cette action est irréversible.`, '/admin/demandes');
    const rows: [string, string | null][] = [
        ['Organisation', r.organization],
        ['Fonction', r.job_title],
        ['Pays', r.country],
        ['Filière', r.sector],
        ['Formule de stand', r.stand_offer],
        ['Partenariat', r.partnership],
        ['Langue du site', LANG[r.locale] ?? r.locale],
        ['Reçue le', formatDateTime(r.created_at)],
        ['Consentement donné le', formatDateTime(r.consent_at)],
    ];

    return (
        <>
            <Title text={`Demande de ${r.name}`} />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <Button variant="ghost" size="sm" asChild>
                        <Link to="/admin/demandes">
                            <ArrowLeft /> Toutes les demandes
                        </Link>
                    </Button>
                </div>
                <PageHeader
                    title={r.name}
                    description={`Demande ${r.type_label.toLowerCase()} n° ${r.id}`}
                    actions={
                        <StatusBadge status={r.status} label={r.status_label} />
                    }
                />

                <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                    <section className="grid content-start gap-5 rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <a href={`mailto:${r.email}`}>
                                    <Mail /> {r.email}
                                </a>
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                                <a href={`tel:${r.phone.replace(/\s/g, '')}`}>
                                    <Phone /> {r.phone}
                                </a>
                            </Button>
                        </div>
                        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[180px_1fr]">
                            {rows
                                .filter(([, v]) => v)
                                .map(([k, v]) => (
                                    <div key={k} className="contents">
                                        <dt className="text-muted-foreground">
                                            {k}
                                        </dt>
                                        <dd className="font-medium">{v}</dd>
                                    </div>
                                ))}
                        </dl>
                        {r.message && (
                            <div className="grid gap-2">
                                <p className="text-sm text-muted-foreground">
                                    Message
                                </p>
                                <p className="rounded-lg bg-muted/50 p-4 text-sm whitespace-pre-line">
                                    {r.message}
                                </p>
                            </div>
                        )}
                    </section>

                    <form
                        onSubmit={submit}
                        className="grid content-start gap-4 rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border"
                    >
                        <h2 className="font-semibold">Suivi</h2>
                        <Field
                            label="Statut"
                            htmlFor="status"
                            error={errors.status}
                        >
                            <NativeSelect
                                id="status"
                                value={form.data.status}
                                onChange={(e) =>
                                    form.setData('status', e.target.value)
                                }
                            >
                                {statuses.map((s) => (
                                    <option key={s.value} value={s.value}>
                                        {s.label}
                                    </option>
                                ))}
                            </NativeSelect>
                        </Field>
                        <Field
                            label="Note interne"
                            htmlFor="internal_note"
                            error={errors.internal_note}
                            hint="Visible uniquement par l'équipe."
                        >
                            <Textarea
                                id="internal_note"
                                rows={5}
                                value={form.data.internal_note}
                                onChange={(e) =>
                                    form.setData(
                                        'internal_note',
                                        e.target.value,
                                    )
                                }
                            />
                        </Field>
                        <Button type="submit" disabled={form.processing}>
                            Enregistrer
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            className="text-destructive"
                            onClick={remove}
                        >
                            <Trash2 /> Supprimer la demande
                        </Button>
                    </form>
                </div>
            </div>
        </>
    );
}


export default function RegistrationShow() {
    const { id } = useParams();
    const query = useAdminQuery<{
    registration: Registration;
    statuses: { value: string; label: string }[];
}>(`registrations/${id}`);

    return <Loaded query={query}>{(data) => <RegistrationShowView key={id} {...data} />}</Loaded>;
}
