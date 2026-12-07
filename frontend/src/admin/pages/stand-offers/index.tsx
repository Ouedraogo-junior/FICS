import { Link } from 'react-router';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery, useDelete } from '@/admin/lib';
import { Button } from '@/components/ui/button';

type Row = {
    id: number;
    position: number;
    name: string;
    size: string | null;
    price: number | null;
    currency: string;
    is_featured: boolean;
    is_active: boolean;
};

function StandOffersIndexView({ offers }: { offers: Row[] }) {
    const del = useDelete();
    const remove = (o: Row) => del(`/api/admin/stand-offers/${o.id}`, `Supprimer la formule « ${o.name} » ?`);

    return (
        <>
            <Title text="Formules de stands" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Formules de stands"
                    description="Affichées sur la page Exposer. Sans prix, la formule indique « Tarif sur demande »."
                    actions={
                        <Button asChild>
                            <Link to="/admin/stands/nouvelle">
                                <Plus /> Ajouter une formule
                            </Link>
                        </Button>
                    }
                />
                <div className="grid gap-4 md:grid-cols-3">
                    {offers.map((o) => (
                        <div
                            key={o.id}
                            className="flex flex-col gap-3 rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="font-semibold">{o.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {o.size}
                                    </p>
                                </div>
                                {o.is_featured && (
                                    <span className="rounded-full bg-[#9A3B1F] px-2 py-0.5 text-xs font-semibold text-white">
                                        Mise en avant
                                    </span>
                                )}
                            </div>
                            <p className="text-2xl font-bold">
                                {o.price !== null
                                    ? `${new Intl.NumberFormat('fr-FR').format(o.price)} ${o.currency}`
                                    : 'Sur demande'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {o.is_active
                                    ? 'Visible sur le site'
                                    : 'Masquée'}
                            </p>
                            <div className="mt-auto flex gap-1">
                                <Button variant="outline" size="sm" asChild>
                                    <Link to={`/admin/stands/${o.id}`}>
                                        <Pencil /> Modifier
                                    </Link>
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => remove(o)}
                                    aria-label={`Supprimer ${o.name}`}
                                >
                                    <Trash2 />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}


export default function StandOffersIndex() {
    const query = useAdminQuery<{ offers: Row[] }>('stand-offers');

    return <Loaded query={query}>{(data) => <StandOffersIndexView {...data} />}</Loaded>;
}
