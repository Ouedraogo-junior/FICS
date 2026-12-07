import { createContext, useContext } from 'react';
import { dictionaries } from './i18n';
import type { Dictionary } from './i18n';
import type { Profile, SiteData } from './types';

type SiteContextValue = {
    site: SiteData;
    t: Dictionary;
    openRegistration: (profile?: Profile, offerId?: number) => void;
};

export const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
    const ctx = useContext(SiteContext);

    if (!ctx) {
        throw new Error('useSite() doit être utilisé dans <SiteLayout>.');
    }

    return ctx;
}

export function dictionaryFor(site: SiteData): Dictionary {
    return dictionaries[site.locale] ?? dictionaries.fr;
}
