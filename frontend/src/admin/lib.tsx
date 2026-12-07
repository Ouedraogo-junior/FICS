import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { api, ApiError, get } from '@/lib/api';

/** Données d'une page de l'administration (GET /api/admin/…). */
export function useAdminQuery<T>(path: string) {
    return useQuery({
        queryKey: ['admin', path],
        queryFn: () => get<T>(`/api/admin/${path}`),
    });
}

/** Rafraîchit toutes les données de l'administration après une modification. */
export function useRefresh() {
    const client = useQueryClient();

    return () => client.invalidateQueries({ queryKey: ['admin'] });
}

/** Titre de l'onglet du navigateur. */
export function Title({ text }: { text: string }) {
    useEffect(() => {
        document.title = `${text} - FICS admin`;
    }, [text]);

    return null;
}

/** Affiche un chargement, une erreur, ou la page quand les données sont là. */
export function Loaded<T>({ query, children }: { query: { data?: T; isPending: boolean; error: unknown }; children: (data: T) => ReactNode }) {
    if (query.error) {
        const status = query.error instanceof ApiError ? query.error.status : 0;

        return (
            <div className="p-6 text-sm text-destructive">
                {status === 404 ? "Cet élément n'existe pas ou a été supprimé." : 'Impossible de charger les données. Vérifiez la connexion puis rechargez la page.'}
            </div>
        );
    }

    if (query.isPending || query.data === undefined) {
        return (
            <div className="grid gap-3 p-6" aria-busy="true" aria-label="Chargement">
                <div className="h-7 w-64 animate-pulse rounded bg-muted" />
                <div className="h-40 animate-pulse rounded-xl bg-muted/70" />
                <div className="h-40 animate-pulse rounded-xl bg-muted/50" />
            </div>
        );
    }

    return <>{children(query.data)}</>;
}

/** Suppression avec confirmation, message et retour éventuel à une liste. */
export function useDelete() {
    const refresh = useRefresh();
    const navigate = useNavigate();

    return async (url: string, question: string, redirectTo?: string) => {
        if (!window.confirm(question)) {
            return;
        }

        try {
            const res = await api<{ message?: string }>('DELETE', url);
            toast.success(res?.message ?? 'Supprimé.');
            await refresh();

            if (redirectTo) {
                navigate(redirectTo);
            }
        } catch {
            toast.error('La suppression a échoué.');
        }
    };
}
