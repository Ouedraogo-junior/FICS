import { Link, useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import type { FormEvent } from 'react';
import {
    errorsOf,
    Field,
    Section,
    Toggle,
    TranslatedField,
    TranslatedLines,
} from '@/admin/components/form';
import type { Translated, TranslatedList } from '@/admin/components/form';
import { PageHeader } from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery, useRefresh } from '@/admin/lib';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApiForm } from '@/lib/use-api-form';

type Offer = {
    id: number | null;
    position: number;
    name: Translated;
    size: Translated;
    price: number | null;
    currency: string;
    features: TranslatedList;
    is_featured: boolean;
    is_active: boolean;
};

function StandOfferFormView({ offer }: { offer: Offer }) {
    const { id, ...initial } = offer;
    const form = useApiForm(initial);
    const refresh = useRefresh();
    const navigate = useNavigate();
    const { data, setData, processing } = form;
    const errors = errorsOf(form.errors);

    const submit = (e: FormEvent) => {
        e.preventDefault();

        void form.submit<{ message: string }>(id ? 'PUT' : 'POST', id ? `/api/admin/stand-offers/${id}` : '/api/admin/stand-offers', {
            onSuccess: (r) => {
                toast.success(r.message);
                void refresh();
                navigate('/admin/stands');
            },
            onError: (err) => toast.error(err.status === 422 ? 'Vérifiez les champs signalés.' : "L'enregistrement a échoué."),
        });
    };

    return (
        <>
            <Title text={id ? 'Modifier une formule' : 'Nouvelle formule'} />
            <form
                onSubmit={submit}
                className="flex flex-1 flex-col gap-6 p-4 md:p-6"
            >
                <PageHeader
                    title={
                        id ? `Formule : ${offer.name.fr}` : 'Nouvelle formule'
                    }
                />
                <Section title="Présentation">
                    <TranslatedField
                        id="name"
                        name="name"
                        label="Nom"
                        required
                        value={data.name}
                        onChange={(v) => setData('name', v)}
                        errors={errors}
                    />
                    <TranslatedField
                        id="size"
                        name="size"
                        label="Surface"
                        hint="Ex. « 9 m² » ou « Surface sur mesure »."
                        value={data.size}
                        onChange={(v) => setData('size', v)}
                        errors={errors}
                    />
                    <TranslatedLines
                        id="features"
                        name="features"
                        label="Ce qui est inclus"
                        value={data.features}
                        onChange={(v) => setData('features', v)}
                        errors={errors}
                    />
                </Section>
                <Section
                    title="Prix"
                    description="Laisser vide pour afficher « Tarif sur demande »."
                >
                    <div className="grid gap-4 sm:grid-cols-3">
                        <Field
                            label="Prix hors taxes"
                            htmlFor="price"
                            error={errors.price}
                        >
                            <Input
                                id="price"
                                type="number"
                                min={0}
                                step={1}
                                value={data.price ?? ''}
                                onChange={(e) =>
                                    setData(
                                        'price',
                                        e.target.value === ''
                                            ? null
                                            : Number(e.target.value),
                                    )
                                }
                            />
                        </Field>
                        <Field
                            label="Devise *"
                            htmlFor="currency"
                            error={errors.currency}
                        >
                            <Input
                                id="currency"
                                value={data.currency}
                                onChange={(e) =>
                                    setData('currency', e.target.value)
                                }
                            />
                        </Field>
                        <Field
                            label="Ordre *"
                            htmlFor="position"
                            error={errors.position}
                        >
                            <Input
                                id="position"
                                type="number"
                                min={0}
                                value={data.position}
                                onChange={(e) =>
                                    setData('position', Number(e.target.value))
                                }
                            />
                        </Field>
                    </div>
                    <Toggle
                        id="is_featured"
                        label="Mettre en avant (« Le plus demandé »)"
                        checked={data.is_featured}
                        onChange={(v) => setData('is_featured', v)}
                    />
                    <Toggle
                        id="is_active"
                        label="Visible sur le site"
                        checked={data.is_active}
                        onChange={(v) => setData('is_active', v)}
                    />
                </Section>
                <div className="flex justify-end gap-2">
                    <Button variant="outline" asChild>
                        <Link to="/admin/stands">Annuler</Link>
                    </Button>
                    <Button type="submit" disabled={processing}>
                        Enregistrer
                    </Button>
                </div>
            </form>
        </>
    );
}


export default function StandOfferForm() {
    const { id } = useParams();
    const query = useAdminQuery<{ offer: Offer }>(id ? `stand-offers/${id}/edit` : 'stand-offers/create');

    return <Loaded query={query}>{(data) => <StandOfferFormView key={id ?? 'new'} {...data} />}</Loaded>;
}
