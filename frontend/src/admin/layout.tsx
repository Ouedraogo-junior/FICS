import { useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarDays, ExternalLink, Factory, Images, Inbox, LayoutGrid, LogOut, Menu, Settings2, Store, UserRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { Toaster } from 'sonner';
import { Mark } from '@/site/components/icons';
import { api, ApiError, get } from '@/lib/api';
import { cn } from '@/lib/utils';

export type Me = { id: number; name: string; email: string };

const NAV = [
    { to: '/admin', label: 'Tableau de bord', icon: LayoutGrid, end: true },
    { to: '/admin/demandes', label: 'Demandes reçues', icon: Inbox },
    { to: '/admin/forum', label: 'Réglages du forum', icon: Settings2 },
    { to: '/admin/filieres', label: 'Filières', icon: Factory },
    { to: '/admin/programme', label: 'Programme', icon: CalendarDays },
    { to: '/admin/stands', label: 'Formules de stands', icon: Store },
    { to: '/admin/photos', label: 'Photos', icon: Images },
];

export function useMe() {
    return useQuery({ queryKey: ['admin', 'me'], queryFn: () => get<Me>('/api/admin/me'), retry: false, staleTime: 60_000 });
}

/** Administration : réservée à l'équipe connectée. */
export function AdminLayout() {
    const me = useMe();
    const location = useLocation();
    const navigate = useNavigate();
    const client = useQueryClient();
    const [open, setOpen] = useState(false);

    useEffect(() => setOpen(false), [location.pathname]);

    if (me.error instanceof ApiError && me.error.status === 401) {
        return <Navigate to={`/admin/connexion?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
    }

    if (!me.data) {
        return <div className="min-h-screen bg-background" aria-busy="true" />;
    }

    const logout = async () => {
        await api('POST', '/api/auth/logout').catch(() => undefined);
        client.clear();
        navigate('/admin/connexion');
    };

    const sidebar = (
        <div className="flex h-full flex-col gap-6 p-4">
            <Link to="/admin" className="flex items-center gap-3 px-2 pt-1">
                <Mark style={{ width: 34, height: 34 }} />
                <span className="grid leading-tight">
                    <span className="font-bold tracking-wide">FICS</span>
                    <span className="text-xs text-muted-foreground">Administration</span>
                </span>
            </Link>
            <nav className="grid gap-1" aria-label="Administration">
                <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">Gestion du forum</p>
                {NAV.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                            cn('flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium transition-colors', isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground')
                        }
                    >
                        <item.icon className="size-4" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="mt-auto grid gap-1 border-t border-sidebar-border pt-4 text-sm">
                <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-md px-2 py-2 text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground">
                    <ExternalLink className="size-4" /> Voir le site
                </a>
                <NavLink to="/admin/compte" className={({ isActive }) => cn('flex items-center gap-3 rounded-md px-2 py-2', isActive ? 'bg-sidebar-accent' : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground')}>
                    <UserRound className="size-4" />
                    <span className="truncate">{me.data.name}</span>
                </NavLink>
                <button type="button" onClick={logout} className="flex items-center gap-3 rounded-md px-2 py-2 text-left text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground">
                    <LogOut className="size-4" /> Se déconnecter
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-sidebar text-foreground">
            <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-sidebar-border bg-sidebar md:block">{sidebar}</aside>

            <header className="sticky top-0 z-30 flex items-center justify-between border-b border-sidebar-border bg-sidebar px-4 py-3 md:hidden">
                <Link to="/admin" className="flex items-center gap-2 font-bold">
                    <Mark style={{ width: 28, height: 28 }} /> FICS
                </Link>
                <button type="button" aria-label="Ouvrir le menu" aria-expanded={open} onClick={() => setOpen(true)} className="rounded-md p-2 hover:bg-sidebar-accent">
                    <Menu className="size-5" />
                </button>
            </header>
            {open && (
                <div className="fixed inset-0 z-40 md:hidden">
                    <button type="button" aria-label="Fermer le menu" className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
                    <aside className="absolute inset-y-0 left-0 w-72 bg-sidebar shadow-xl">
                        <button type="button" aria-label="Fermer le menu" onClick={() => setOpen(false)} className="absolute top-4 right-3 rounded-md p-1.5 hover:bg-sidebar-accent">
                            <X className="size-5" />
                        </button>
                        {sidebar}
                    </aside>
                </div>
            )}

            <main className="min-h-screen md:pl-64">
                <div className="min-h-screen bg-background md:my-2 md:mr-2 md:min-h-[calc(100vh-1rem)] md:rounded-xl md:border md:border-sidebar-border">
                    <Outlet />
                </div>
            </main>
            <Toaster richColors position="top-right" />
        </div>
    );
}
