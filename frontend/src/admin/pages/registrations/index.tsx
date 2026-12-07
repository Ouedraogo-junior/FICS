import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Download, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { NativeSelect } from '@/admin/components/form';
import { formatDateTime, PageHeader, StatusBadge } from '@/admin/components/page-header';
import { Loaded, Title } from '@/admin/lib';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { get } from '@/lib/api';

type Option = { value: string; label: string };
type Row = {
    id: number;
    type: string;
    type_label: string;
    status: string;
    status_label: string;
    name: string;
    organization: string | null;
    country: string;
    email: string;
    phone: string;
    sector: string | null;
    stand_offer: string | null;
    partnership: string | null;
    locale: string;
    created_at: string | null;
};
type Data = {
    filters: { type: string; status: string; search: string };
    registrations: { data: Row[]; current_page: number; last_page: number; total: number };
    types: Option[];
    statuses: Option[];
};

export default function RegistrationsIndex() {
    const [params, setParams] = useSearchParams();
    const query = useQuery({
        queryKey: ['admin', 'registrations', params.toString()],
        queryFn: () => get<Data>(`/api/admin/registrations?${params.toString()}`),
        placeholderData: keepPreviousData,
    });

    const update = (next: Record<string, string>) => {
        const merged = new URLSearchParams(params);
        Object.entries(next).forEach(([k, v]) => (v ? merged.set(k, v) : merged.delete(k)));

        if (!('page' in next)) {
            merged.delete('page');
        }

        setParams(merged, { replace: true });
    };

    return (
        <>
            <Title text="Demandes reçues" />
            <Loaded query={query}>{(data) => <RegistrationsView data={data} update={update} />}</Loaded>
        </>
    );
}

function RegistrationsView({ data, update }: { data: Data; update: (next: Record<string, string>) => void }) {
    const { filters, registrations, types, statuses } = data;
    const [search, setSearch] = useState(filters.search);
    const navigate = useNavigate();

    const onSearch = (e: FormEvent) => {
        e.preventDefault();
        update({ search });
    };
    const exportQuery = new URLSearchParams(Object.entries(filters).filter(([, v]) => v !== '')).toString();

    return (
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
            <PageHeader
                title="Demandes reçues"
                description={`${registrations.total} demande${registrations.total > 1 ? 's' : ''} avec les filtres actuels.`}
                actions={
                    <Button variant="outline" asChild>
                        <a href={`/admin/export/demandes${exportQuery ? `?${exportQuery}` : ''}`}>
                            <Download /> Exporter (Excel / CSV)
                        </a>
                    </Button>
                }
            />

            <div className="flex flex-wrap items-end gap-3">
                <form onSubmit={onSearch} className="flex min-w-64 flex-1 gap-2">
                    <Input aria-label="Rechercher" placeholder="Nom, organisation, e-mail, pays…" value={search} onChange={(e) => setSearch(e.target.value)} />
                    <Button type="submit" variant="secondary" size="icon" aria-label="Rechercher">
                        <Search />
                    </Button>
                </form>
                <NativeSelect aria-label="Type" className="w-44" value={filters.type} onChange={(e) => update({ type: e.target.value })}>
                    <option value="">Tous les types</option>
                    {types.map((t) => (
                        <option key={t.value} value={t.value}>
                            {t.label}
                        </option>
                    ))}
                </NativeSelect>
                <NativeSelect aria-label="Statut" className="w-44" value={filters.status} onChange={(e) => update({ status: e.target.value })}>
                    <option value="">Tous les statuts</option>
                    {statuses.map((s) => (
                        <option key={s.value} value={s.value}>
                            {s.label}
                        </option>
                    ))}
                </NativeSelect>
            </div>

            <div className="overflow-x-auto rounded-xl border border-sidebar-border/70">
                <table className="w-full min-w-[760px] text-sm">
                    <thead className="bg-muted/50 text-left text-muted-foreground">
                        <tr>
                            <th className="p-3 font-medium">Reçue le</th>
                            <th className="p-3 font-medium">Contact</th>
                            <th className="p-3 font-medium">Type</th>
                            <th className="p-3 font-medium">Précisions</th>
                            <th className="p-3 font-medium">Statut</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-sidebar-border/70">
                        {registrations.data.map((r) => (
                            <tr key={r.id} className="cursor-pointer hover:bg-muted/40" onClick={() => navigate(`/admin/demandes/${r.id}`)}>
                                <td className="p-3 whitespace-nowrap text-muted-foreground">{formatDateTime(r.created_at)}</td>
                                <td className="p-3">
                                    <Link to={`/admin/demandes/${r.id}`} className="font-medium hover:underline" onClick={(e) => e.stopPropagation()}>
                                        {r.name}
                                    </Link>
                                    <p className="text-muted-foreground">{[r.organization, r.country].filter(Boolean).join(' · ')}</p>
                                </td>
                                <td className="p-3">{r.type_label}</td>
                                <td className="p-3 text-muted-foreground">{[r.sector, r.stand_offer, r.partnership].filter(Boolean).join(' · ') || '—'}</td>
                                <td className="p-3">
                                    <StatusBadge status={r.status} label={r.status_label} />
                                </td>
                            </tr>
                        ))}
                        {registrations.data.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-6 text-center text-muted-foreground">
                                    Aucune demande ne correspond.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {registrations.last_page > 1 && (
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                        Page {registrations.current_page} sur {registrations.last_page}
                    </span>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled={registrations.current_page <= 1} onClick={() => update({ page: String(registrations.current_page - 1) })}>
                            Précédente
                        </Button>
                        <Button variant="outline" size="sm" disabled={registrations.current_page >= registrations.last_page} onClick={() => update({ page: String(registrations.current_page + 1) })}>
                            Suivante
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
