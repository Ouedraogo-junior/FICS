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

type Day = {
    id: number | null;
    date: string;
    title: Translated;
    summary: Translated;
    highlights: TranslatedList;
    is_published: boolean;
};

function ProgramDayFormView({ day }: { day: Day }) {
    const { id, ...initial } = day;
    const form = useApiForm(initial);
    const refresh = useRefresh();
    const navigate = useNavigate();
    const { data, setData, processing } = form;
    const errors = errorsOf(form.errors);

    const submit = (e: FormEvent) => {
        e.preventDefault();

        void form.submit<{ message: string }>(id ? 'PUT' : 'POST', id ? `/api/admin/program-days/${id}` : '/api/admin/program-days', {
            onSuccess: (r) => {
                toast.success(r.message);
                void refresh();
                navigate('/admin/programme');
            },
            onError: (err) => toast.error(err.status === 422 ? 'Vérifiez les champs signalés.' : "L'enregistrement a échoué."),
        });
    };

    return (
        <>
            <Title text={id ? 'Modifier une journée' : 'Nouvelle journée'} />
            <form
                onSubmit={submit}
                className="flex flex-1 flex-col gap-6 p-4 md:p-6"
            >
                <PageHeader
                    title={
                        id ? `Journée : ${day.title.fr}` : 'Nouvelle journée'
                    }
                />
                <Section title="Date">
                    <Field label="Date *" htmlFor="date" error={errors.date}>
                        <Input
                            id="date"
                            type="date"
                            value={data.date}
                            onChange={(e) => setData('date', e.target.value)}
                            className="max-w-xs"
                        />
                    </Field>
                    <Toggle
                        id="is_published"
                        label="Publiée sur le site"
                        checked={data.is_published}
                        onChange={(v) => setData('is_published', v)}
                    />
                </Section>
                <Section
                    title="Contenu"
                    description="Le titre et le résumé apparaissent aussi sur la frise de l'accueil."
                >
                    <TranslatedField
                        id="title"
                        name="title"
                        label="Thème de la journée"
                        required
                        value={data.title}
                        onChange={(v) => setData('title', v)}
                        errors={errors}
                    />
                    <TranslatedField
                        id="summary"
                        name="summary"
                        label="Résumé"
                        multiline
                        value={data.summary}
                        onChange={(v) => setData('summary', v)}
                        errors={errors}
                    />
                    <TranslatedLines
                        id="highlights"
                        name="highlights"
                        label="Temps forts"
                        value={data.highlights}
                        onChange={(v) => setData('highlights', v)}
                        errors={errors}
                        hint="Un temps fort par ligne. Les lignes vides sont ignorées."
                    />
                </Section>
                <div className="flex justify-end gap-2">
                    <Button variant="outline" asChild>
                        <Link to="/admin/programme">Annuler</Link>
                    </Button>
                    <Button type="submit" disabled={processing}>
                        Enregistrer
                    </Button>
                </div>
            </form>
        </>
    );
}


export default function ProgramDayForm() {
    const { id } = useParams();
    const query = useAdminQuery<{ day: Day }>(id ? `program-days/${id}/edit` : 'program-days/create');

    return <Loaded query={query}>{(data) => <ProgramDayFormView key={id ?? 'new'} {...data} />}</Loaded>;
}
