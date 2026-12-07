import { Link } from 'react-router';
import {
    ArrowRight,
    CalendarDays,
    MapPin,
    Mail,
    AlertTriangle,
} from 'lucide-react';
import {
    formatDateTime,
    formatDay,
    PageHeader,
    StatusBadge,
} from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery } from '@/admin/lib';
import { Button } from '@/components/ui/button';

type Props = {
    counts: { type: string; label: string; total: number; new: number }[];
    latest: {
        id: number;
        name: string;
        organization: string | null;
        type_label: string;
        status: string;
        status_label: string;
        created_at: string | null;
    }[];
    forum: {
        opens_at: string;
        starts_on: string;
        ends_on: string;
        venue: string | null;
        dates_confirmed: boolean;
        venue_confirmed: boolean;
        contact_email: string | null;
    };
};

function DashboardView({ counts, latest, forum }: Props) {
    const daysLeft = Math.max(
        0,
        Math.ceil((new Date(forum.opens_at).getTime() - Date.now()) / 864e5),
    );
    const warnings = [
        !forum.dates_confirmed &&
            'Les dates sont affichées « à confirmer » sur le site.',
        !forum.venue_confirmed &&
            'Le lieu est affiché « à confirmer » sur le site.',
        !forum.contact_email && "Aucun e-mail de contact n'est renseigné.",
    ].filter(Boolean) as string[];

    return (
        <>
            <Title text="Tableau de bord" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Tableau de bord"
                    description="Vue d'ensemble des demandes reçues et des informations publiées sur le site."
                />

                <div className="grid gap-4 md:grid-cols-4">
                    <div className="rounded-xl border border-sidebar-border/70 bg-[#1C1712] p-5 text-[#F6F1E7] dark:border-sidebar-border">
                        <p className="text-sm text-[#CBBFAE]">
                            Ouverture du forum dans
                        </p>
                        <p className="mt-2 text-3xl font-bold">
                            {daysLeft} jours
                        </p>
                        <p className="mt-1 text-sm text-[#CBBFAE] first-letter:uppercase">
                            {formatDay(forum.starts_on)}
                        </p>
                    </div>
                    {counts.map((c) => (
                        <Link
                            key={c.type}
                            to={`/admin/demandes?type=${c.type}`}
                            className="rounded-xl border border-sidebar-border/70 p-5 transition-colors hover:bg-muted/50 dark:border-sidebar-border"
                        >
                            <p className="text-sm text-muted-foreground">
                                Demandes · {c.label.toLowerCase()}s
                            </p>
                            <p className="mt-2 text-3xl font-bold">{c.total}</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {c.new > 0
                                    ? `${c.new} à traiter`
                                    : 'Rien à traiter'}
                            </p>
                        </Link>
                    ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                    <section className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <div className="flex items-center justify-between border-b border-sidebar-border/70 p-4 dark:border-sidebar-border">
                            <h2 className="font-semibold">
                                Dernières demandes
                            </h2>
                            <Button variant="ghost" size="sm" asChild>
                                <Link to="/admin/demandes">
                                    Tout voir <ArrowRight />
                                </Link>
                            </Button>
                        </div>
                        {latest.length === 0 ? (
                            <p className="p-6 text-sm text-muted-foreground">
                                Aucune demande pour le moment. Elles
                                apparaîtront ici dès qu'un visiteur remplira un
                                formulaire du site.
                            </p>
                        ) : (
                            <ul className="divide-y divide-sidebar-border/70">
                                {latest.map((r) => (
                                    <li key={r.id}>
                                        <Link
                                            to={`/admin/demandes/${r.id}`}
                                            className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-muted/50"
                                        >
                                            <div>
                                                <p className="font-medium">
                                                    {r.name}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    {r.type_label}
                                                    {r.organization
                                                        ? ` · ${r.organization}`
                                                        : ''}{' '}
                                                    ·{' '}
                                                    {formatDateTime(
                                                        r.created_at,
                                                    )}
                                                </p>
                                            </div>
                                            <StatusBadge
                                                status={r.status}
                                                label={r.status_label}
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    <section className="grid content-start gap-4 rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
                        <h2 className="font-semibold">Informations publiées</h2>
                        <p className="flex gap-2 text-sm">
                            <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
                            <span className="first-letter:uppercase">
                                {formatDay(forum.starts_on)} →{' '}
                                {formatDay(forum.ends_on)}
                            </span>
                        </p>
                        <p className="flex gap-2 text-sm">
                            <MapPin className="size-4 shrink-0 text-muted-foreground" />
                            {forum.venue ?? '—'}
                        </p>
                        <p className="flex gap-2 text-sm">
                            <Mail className="size-4 shrink-0 text-muted-foreground" />
                            {forum.contact_email ?? 'Non renseigné'}
                        </p>
                        {warnings.map((w) => (
                            <p
                                key={w}
                                className="flex gap-2 rounded-md bg-amber-50 p-2 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
                            >
                                <AlertTriangle className="size-4 shrink-0" />
                                {w}
                            </p>
                        ))}
                        <Button variant="outline" asChild>
                            <Link to="/admin/forum">
                                Modifier les réglages
                            </Link>
                        </Button>
                    </section>
                </div>
            </div>
        </>
    );
}


export default function Dashboard() {
    const query = useAdminQuery<Props>('dashboard');

    return <Loaded query={query}>{(data) => <DashboardView {...data} />}</Loaded>;
}
