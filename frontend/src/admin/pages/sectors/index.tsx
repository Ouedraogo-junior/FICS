import { Link } from 'react-router';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery, useDelete } from '@/admin/lib';
import { Button } from '@/components/ui/button';

type Row = {
    id: number;
    position: number;
    name: string;
    category: string;
    is_active: boolean;
    missing: string[];
};

function SectorsIndexView({ sectors }: { sectors: Row[] }) {
    const del = useDelete();
    const remove = (s: Row) => del(`/api/admin/sectors/${s.id}`, `Supprimer la filière « ${s.name} » ? Les demandes déjà reçues pour cette filière seront conservées, sans filière.`);

    return (
        <>
            <Title text="Filières" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Filières d'exposition"
                    description="Affichées sur l'accueil et proposées dans les formulaires, dans l'ordre indiqué."
                    actions={
                        <Button asChild>
                            <Link to="/admin/filieres/nouvelle">
                                <Plus /> Ajouter une filière
                            </Link>
                        </Button>
                    }
                />
                <div className="overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50 text-left text-muted-foreground">
                            <tr>
                                <th className="p-3 font-medium">N°</th>
                                <th className="p-3 font-medium">Nom</th>
                                <th className="p-3 font-medium">Catégorie</th>
                                <th className="p-3 font-medium">Traductions</th>
                                <th className="p-3 font-medium">Visible</th>
                                <th className="p-3" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-sidebar-border/70">
                            {sectors.map((s) => (
                                <tr key={s.id}>
                                    <td className="p-3 tabular-nums">
                                        {String(s.position).padStart(2, '0')}
                                    </td>
                                    <td className="p-3 font-medium">
                                        {s.name}
                                    </td>
                                    <td className="p-3 text-muted-foreground">
                                        {s.category}
                                    </td>
                                    <td className="p-3">
                                        {s.missing.length ? (
                                            <span className="text-amber-700 dark:text-amber-300">
                                                Manque{' '}
                                                {s.missing
                                                    .map((m) => m.toUpperCase())
                                                    .join(', ')}
                                            </span>
                                        ) : (
                                            'Complètes'
                                        )}
                                    </td>
                                    <td className="p-3">
                                        {s.is_active ? 'Oui' : 'Non'}
                                    </td>
                                    <td className="p-3">
                                        <div className="flex justify-end gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <Link
                                                    to={`/admin/filieres/${s.id}`}
                                                    aria-label={`Modifier ${s.name}`}
                                                >
                                                    <Pencil />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => remove(s)}
                                                aria-label={`Supprimer ${s.name}`}
                                            >
                                                <Trash2 />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}


export default function SectorsIndex() {
    const query = useAdminQuery<{ sectors: Row[] }>('sectors');

    return <Loaded query={query}>{(data) => <SectorsIndexView {...data} />}</Loaded>;
}
