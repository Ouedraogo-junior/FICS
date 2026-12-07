import { Link, useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import type { FormEvent } from 'react';
import {
    errorsOf,
    Field,
    NativeSelect,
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

type Sector = {
    id: number | null;
    position: number;
    name: Translated;
    description: Translated;
    category: string;
    is_active: boolean;
};

function SectorFormView({
    sector,
    categories,
}: {
    sector: Sector;
    categories: { value: string; label: string }[];
}) {
    const { id, ...initial } = sector;
    const form = useApiForm(initial);
    const refresh = useRefresh();
    const navigate = useNavigate();
    const { data, setData, processing } = form;
    const errors = errorsOf(form.errors);

    const submit = (e: FormEvent) => {
        e.preventDefault();

        void form.submit<{ message: string }>(id ? 'PUT' : 'POST', id ? `/api/admin/sectors/${id}` : '/api/admin/sectors', {
            onSuccess: (r) => {
                toast.success(r.message);
                void refresh();
                navigate('/admin/filieres');
            },
            onError: (err) => toast.error(err.status === 422 ? 'Vérifiez les champs signalés.' : "L'enregistrement a échoué."),
        });
    };

    return (
        <>
            <Title text={id ? 'Modifier une filière' : 'Nouvelle filière'} />
            <form
                onSubmit={submit}
                className="flex flex-1 flex-col gap-6 p-4 md:p-6"
            >
                <PageHeader
                    title={
                        id ? `Filière : ${sector.name.fr}` : 'Nouvelle filière'
                    }
                />
                <Section
                    title="Contenu"
                    description="Le nom et la description s'affichent sur les cartes de l'accueil."
                >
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
                        id="description"
                        name="description"
                        label="Description courte"
                        multiline
                        rows={2}
                        value={data.description}
                        onChange={(v) => setData('description', v)}
                        errors={errors}
                    />
                </Section>
                <Section title="Classement">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label="Numéro d'ordre *"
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
                        <Field
                            label="Catégorie (filtre de l'accueil) *"
                            htmlFor="category"
                            error={errors.category}
                        >
                            <NativeSelect
                                id="category"
                                value={data.category}
                                onChange={(e) =>
                                    setData('category', e.target.value)
                                }
                            >
                                {categories.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </NativeSelect>
                        </Field>
                    </div>
                    <Toggle
                        id="is_active"
                        label="Visible sur le site"
                        checked={data.is_active}
                        onChange={(v) => setData('is_active', v)}
                    />
                </Section>
                <div className="flex justify-end gap-2">
                    <Button variant="outline" asChild>
                        <Link to="/admin/filieres">Annuler</Link>
                    </Button>
                    <Button type="submit" disabled={processing}>
                        Enregistrer
                    </Button>
                </div>
            </form>
        </>
    );
}


export default function SectorForm() {
    const { id } = useParams();
    const query = useAdminQuery<{
    sector: Sector;
    categories: { value: string; label: string }[];
}>(id ? `sectors/${id}/edit` : 'sectors/create');

    return <Loaded query={query}>{(data) => <SectorFormView key={id ?? 'new'} {...data} />}</Loaded>;
}
