import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { get } from '@/lib/api';
import { LOCALES, pageUrl } from './config';
import { Mark } from './components/icons';
import Exhibitors from './pages/exhibitors';
import Home from './pages/home';
import Programme from './pages/programme';
import type { Locale, SiteContent, SiteData, SitePage } from './types';
import './site.css';

const PAGES = { home: Home, exhibitors: Exhibitors, programme: Programme };

/** Charge les contenus de la langue puis affiche la page publique demandée. */
export function SitePage({ locale, page }: { locale: Locale; page: SitePage }) {
    const query = useQuery({
        queryKey: ['site', locale],
        queryFn: () => get<SiteContent>(`/api/site?locale=${locale}`),
        staleTime: 5 * 60_000,
    });
    const location = useLocation();

    // Aller en haut de page, ou à l'ancre (#filieres…) une fois le contenu affiché.
    useEffect(() => {
        if (!query.data) {
            return;
        }

        if (location.hash) {
            const t = window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80);

            return () => window.clearTimeout(t);
        }

        window.scrollTo(0, 0);
    }, [location.pathname, location.hash, query.data]);

    if (!query.data) {
        return (
            <div className="site site-loading" aria-busy={!query.error}>
                <Mark style={{ width: 64, height: 64 }} />
                {query.error && (
                    <p>
                        Le site est momentanément indisponible. <button type="button" onClick={() => query.refetch()}>Réessayer</button>
                    </p>
                )}
            </div>
        );
    }

    const site: SiteData = {
        ...query.data,
        page,
        locales: (Object.keys(LOCALES) as Locale[]).map((code) => ({ code, ...LOCALES[code], url: pageUrl(code, page) })),
        links: { home: pageUrl(locale, 'home'), exhibitors: pageUrl(locale, 'exhibitors'), programme: pageUrl(locale, 'programme') },
    };
    const Page = PAGES[page];

    return <Page site={site} />;
}
