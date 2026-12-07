import { Link } from 'react-router';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { formatDay, PageHeader } from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery, useDelete } from '@/admin/lib';
import { Button } from '@/components/ui/button';

type Row = {
    id: number;
    date: string;
    title: string;
    highlights: number;
    is_published: boolean;
};

function ProgramDaysIndexView({ days }: { days: Row[] }) {
    const del = useDelete();
    const remove = (d: Row) => del(`/api/admin/program-days/${d.id}`, `Supprimer la journée « ${d.title} » ?`);

    return (
        <>
            <Title text="Programme" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Programme"
                    description="Une fiche par journée, affichée dans l'ordre des dates sur l'accueil et la page Programme."
                    actions={
                        <Button asChild>
                            <Link to="/admin/programme/nouvelle">
                                <Plus /> Ajouter une journée
                            </Link>
                        </Button>
                    }
                />
                <div className="grid gap-3">
                    {days.map((d, i) => (
                        <div
                            key={d.id}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border"
                        >
                            <div>
                                <p className="text-xs font-semibold tracking-wide text-[#9A3B1F] uppercase">
                                    Jour {i + 1} ·{' '}
                                    <span className="first-letter:uppercase">
                                        {formatDay(d.date)}
                                    </span>
                                </p>
                                <p className="mt-1 font-semibold">{d.title}</p>
                                <p className="text-sm text-muted-foreground">
                                    {d.highlights} temps fort
                                    {d.highlights > 1 ? 's' : ''} ·{' '}
                                    {d.is_published ? 'Publiée' : 'Masquée'}
                                </p>
                            </div>
                            <div className="flex gap-1">
                                <Button variant="outline" size="sm" asChild>
                                    <Link
                                        to={`/admin/programme/${d.id}`}
                                    >
                                        <Pencil /> Modifier
                                    </Link>
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => remove(d)}
                                    aria-label={`Supprimer ${d.title}`}
                                >
                                    <Trash2 />
                                </Button>
                            </div>
                        </div>
                    ))}
                    {days.length === 0 && (
                        <p className="text-sm text-muted-foreground">
                            Aucune journée. Le bloc programme est masqué sur le
                            site.
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}


export default function ProgramDaysIndex() {
    const query = useAdminQuery<{ days: Row[] }>('program-days');

    return <Loaded query={query}>{(data) => <ProgramDaysIndexView {...data} />}</Loaded>;
}
