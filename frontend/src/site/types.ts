export type Locale = 'fr' | 'en' | 'zh';
export type Profile = 'visitor' | 'exhibitor' | 'partner';
export type SitePage = 'home' | 'exhibitors' | 'programme';

export type Forum = {
    edition: string | null;
    starts_on: string;
    ends_on: string;
    opens_at: string;
    opening_time: string;
    timezone: string;
    duration_days: number;
    dates_confirmed: boolean;
    venue: string | null;
    city: string | null;
    country: string | null;
    venue_confirmed: boolean;
    organizer: string;
    contact_email: string | null;
    phones: string[];
    whatsapp: string | null;
    exhibitors_target: string | null;
    buyers_target: number | null;
    patronage: string | null;
    social: Partial<Record<'facebook' | 'linkedin' | 'youtube', string>>;
};

export type Sector = {
    id: number;
    position: number;
    name: string;
    description: string | null;
    category: string;
};

export type Offer = {
    id: number;
    name: string;
    size: string | null;
    features: string[];
    price: number | null;
    currency: string;
    featured: boolean;
};

export type ProgramDay = {
    id: number;
    date: string;
    title: string;
    summary: string | null;
    highlights: string[];
};

/** Réponse de GET /api/site?locale=… */
export type SiteContent = {
    locale: Locale;
    forum: Forum;
    sectors: Sector[];
    categories: { key: string; label: string }[];
    offers: Offer[];
    days: ProgramDay[];
    /** Photos choisies dans l'administration, par emplacement (absent = motif Tiébélé). */
    photos: Partial<Record<PhotoSlot, { url: string; alt: string }>>;
};

/** Emplacements photo, déclarés dans backend/config/site.php (clé « photos »). */
export type PhotoSlot = 'home_hero' | 'home_forum_1' | 'home_forum_2' | 'home_forum_3' | 'exhibitors_form';

/** Contenus + navigation de la page affichée. */
export type SiteData = SiteContent & {
    page: SitePage;
    locales: { code: Locale; label: string; short: string; html: string; url: string }[];
    links: Record<SitePage, string>;
};
