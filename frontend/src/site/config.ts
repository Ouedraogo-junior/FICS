import type { Locale, SitePage } from './types';

/**
 * Langues et adresses des pages publiques.
 * À garder identique à backend/config/site.php (utilisé pour le référencement côté serveur).
 */
export const LOCALES: Record<Locale, { label: string; short: string; html: string; prefix: string; slugs: Record<Exclude<SitePage, 'home'>, string> }> = {
    fr: { label: 'Français', short: 'FR', html: 'fr', prefix: '', slugs: { exhibitors: 'exposants', programme: 'programme' } },
    en: { label: 'English', short: 'EN', html: 'en', prefix: 'en', slugs: { exhibitors: 'exhibitors', programme: 'programme' } },
    zh: { label: '中文', short: '中文', html: 'zh-Hans', prefix: 'zh', slugs: { exhibitors: 'exhibitors', programme: 'programme' } },
};

export function pageUrl(locale: Locale, page: SitePage): string {
    const base = LOCALES[locale].prefix ? `/${LOCALES[locale].prefix}` : '';

    if (page === 'home') {
        return base || '/';
    }

    return `${base}/${LOCALES[locale].slugs[page]}`;
}
