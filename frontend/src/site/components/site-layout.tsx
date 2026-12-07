import { Link } from 'react-router';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { SiteContext, dictionaryFor } from '../context';
import { useScrolled } from '../hooks';
import type { Profile, SiteData } from '../types';
import { Burger, Chevron, Close, Globe, Mark, Social, Up } from './icons';
import { RegistrationModal } from './registration-modal';

type Props = {
    site: SiteData;
    title: string;
    description: string;
    /** En-tête clair sur fond foncé (pages intérieures). */
    dark?: boolean;
    children: ReactNode;
};

export function SiteLayout({
    site,
    title,
    description,
    dark = false,
    children,
}: Props) {
    const t = dictionaryFor(site);
    const scrolled = useScrolled(30);
    const farDown = useScrolled(700);
    const [drawer, setDrawer] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [modal, setModal] = useState<{
        open: boolean;
        profile: Profile;
        offerId: number | null;
    }>({ open: false, profile: 'visitor', offerId: null });

    const openRegistration = useCallback(
        (profile: Profile = 'visitor', offerId?: number) => {
            setDrawer(false);
            setModal({ open: true, profile, offerId: offerId ?? null });
        },
        [],
    );
    const closeRegistration = useCallback(
        () => setModal((m) => ({ ...m, open: false })),
        [],
    );
    const ctx = useMemo(
        () => ({ site, t, openRegistration }),
        [site, t, openRegistration],
    );

    const current =
        site.locales.find((l) => l.code === site.locale) ?? site.locales[0];

    // Titre, description et langue de la page (Laravel les fournit déjà au premier chargement).
    useEffect(() => {
        document.documentElement.lang = current.html;
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }, [current.html, title, description]);

    useEffect(() => {
        document.body.style.overflow = drawer ? 'hidden' : '';
    }, [drawer]);

    useEffect(() => {
        if (!langOpen) {
            return;
        }

        const close = () => setLangOpen(false);
        document.addEventListener('click', close);

        return () => document.removeEventListener('click', close);
    }, [langOpen]);

    const nav = [
        {
            label: t.nav.forum,
            href: site.links.home,
            active: site.page === 'home',
        },
        {
            label: t.nav.sectors,
            href: `${site.links.home}#filieres`,
            active: false,
        },
        {
            label: t.nav.programme,
            href: site.links.programme,
            active: site.page === 'programme',
        },
        {
            label: t.nav.exhibit,
            href: site.links.exhibitors,
            active: site.page === 'exhibitors',
        },
        {
            label: t.nav.partners,
            href: `${site.links.home}#partenaires`,
            active: false,
        },
        { label: t.nav.contact, href: '#contact', active: false },
    ];
    const f = site.forum;

    return (
        <SiteContext.Provider value={ctx}>
            <div className="site">
                <a className="skip" href="#contenu">
                    {t.skip}
                </a>
                <header
                    className={`header${dark ? ' header--dark' : ''}${scrolled ? ' is-solid' : ''}`}
                >
                    <div className="header__in">
                        <Link
                            className="brand"
                            to={site.links.home}
                            aria-label="FICS"
                        >
                            <Mark />
                            <span className="brand__name">FICS</span>
                        </Link>
                        <nav className="nav" aria-label={t.nav.main}>
                            {nav.map((item) => (
                                <Link
                                    key={item.label}
                                    to={item.href}
                                    aria-current={
                                        item.active ? 'page' : undefined
                                    }
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="header__act">
                            <div
                                className={`lang${langOpen ? ' is-open' : ''}`}
                            >
                                <button
                                    type="button"
                                    className="lang__btn"
                                    aria-haspopup="true"
                                    aria-expanded={langOpen}
                                    aria-label={t.nav.language}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setLangOpen((o) => !o);
                                    }}
                                >
                                    <Globe />
                                    <span>{current.short}</span>
                                    <Chevron />
                                </button>
                                <div className="lang__menu">
                                    {site.locales.map((l) => (
                                        <Link
                                            key={l.code}
                                            to={l.url}
                                            hrefLang={l.html}
                                            lang={l.html}
                                            aria-current={
                                                l.code === site.locale
                                                    ? 'true'
                                                    : undefined
                                            }
                                            className="lang__item"
                                        >
                                            {l.label} <b>{l.short}</b>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                            <button
                                type="button"
                                className="btn btn--sm"
                                onClick={() => openRegistration('visitor')}
                            >
                                {t.register}
                            </button>
                            <button
                                type="button"
                                className="burger"
                                aria-label={t.nav.openMenu}
                                aria-expanded={drawer}
                                onClick={() => setDrawer(true)}
                            >
                                <Burger />
                            </button>
                        </div>
                    </div>
                </header>

                <div
                    className={`drawer${drawer ? ' is-open' : ''}`}
                    aria-hidden={!drawer}
                >
                    <div className="drawer__top">
                        <Link
                            className="brand"
                            to={site.links.home}
                            onClick={() => setDrawer(false)}
                        >
                            <Mark cut="#1C1712" />
                            <span
                                className="brand__name"
                                style={{ color: '#F6F1E7' }}
                            >
                                FICS
                            </span>
                        </Link>
                        <button
                            type="button"
                            className="drawer__close"
                            aria-label={t.nav.closeMenu}
                            onClick={() => setDrawer(false)}
                        >
                            <Close />
                        </button>
                    </div>
                    <nav aria-label={t.nav.main}>
                        {nav.map((item, i) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                onClick={() => setDrawer(false)}
                                style={{
                                    transitionDelay: drawer
                                        ? `${0.08 + i * 0.05}s`
                                        : '0s',
                                }}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <button
                        type="button"
                        className="btn"
                        style={{ alignSelf: 'flex-start' }}
                        onClick={() => openRegistration('visitor')}
                    >
                        {t.registerForum}
                    </button>
                </div>

                <main id="contenu">{children}</main>

                <footer className="footer" id="contact">
                    <div className="frieze frieze--dark" aria-hidden="true" />
                    <div className="wrap footer__grid">
                        <div className="footer__brand">
                            <Link className="brand" to={site.links.home}>
                                <Mark cut="#1C1712" />
                                <span
                                    className="brand__name"
                                    style={{ color: '#F6F1E7' }}
                                >
                                    FICS
                                </span>
                            </Link>
                            <p
                                className="full"
                                style={{ textTransform: 'uppercase' }}
                            >
                                {t.fullName}
                            </p>
                            <p>
                                {t.footer.tagline} {t.footer.carried}{' '}
                                {f.organizer}.
                            </p>
                        </div>
                        <div>
                            <h4>{t.footer.forum}</h4>
                            <ul>
                                <li>
                                    <Link to={site.links.home}>
                                        {t.nav.forum}
                                    </Link>
                                </li>
                                <li>
                                    <Link to={`${site.links.home}#filieres`}>
                                        {t.nav.sectors}
                                    </Link>
                                </li>
                                <li>
                                    <Link to={site.links.programme}>
                                        {t.nav.programme}
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4>{t.footer.participate}</h4>
                            <ul>
                                <li>
                                    <Link to={site.links.exhibitors}>
                                        {t.footer.bookStand}
                                    </Link>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="footer__link"
                                        onClick={() =>
                                            openRegistration('visitor')
                                        }
                                    >
                                        {t.footer.visitor}
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="footer__link"
                                        onClick={() =>
                                            openRegistration('partner')
                                        }
                                    >
                                        {t.footer.partner}
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4>{t.footer.contact}</h4>
                            <ul>
                                <li>
                                    {t.footer.secretariat}, {f.city}
                                </li>
                                {f.phones.map((p) => (
                                    <li key={p}>
                                        <a href={`tel:${p.replace(/\s/g, '')}`}>
                                            {p}
                                        </a>
                                    </li>
                                ))}
                                {f.contact_email && (
                                    <li>
                                        <a href={`mailto:${f.contact_email}`}>
                                            {f.contact_email}
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>
                    <div className="wrap footer__bottom">
                        <span>
                            © {new Date(f.ends_on).getUTCFullYear()}{' '}
                            {f.organizer} · FICS — {f.city}, {f.country}
                        </span>
                        <span
                            style={{
                                display: 'flex',
                                gap: 20,
                                alignItems: 'center',
                                flexWrap: 'wrap',
                            }}
                        >
                            <a href="#">{t.footer.legal}</a>
                            <a href="#">{t.footer.privacy}</a>
                            {Object.keys(f.social).length > 0 && (
                                <span className="social">
                                    {(
                                        [
                                            'facebook',
                                            'linkedin',
                                            'youtube',
                                        ] as const
                                    ).map(
                                        (s) =>
                                            f.social[s] && (
                                                <a
                                                    key={s}
                                                    href={f.social[s]}
                                                    aria-label={s}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Social name={s} />
                                                </a>
                                            ),
                                    )}
                                </span>
                            )}
                        </span>
                    </div>
                </footer>

                <button
                    type="button"
                    className={`totop${farDown ? ' is-on' : ''}`}
                    aria-label={t.nav.backToTop}
                    onClick={() =>
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                    }
                >
                    <Up />
                </button>

                <RegistrationModal
                    open={modal.open}
                    profile={modal.profile}
                    offerId={modal.offerId}
                    onProfileChange={(profile) =>
                        setModal((m) => ({ ...m, profile }))
                    }
                    onClose={closeRegistration}
                />
            </div>
        </SiteContext.Provider>
    );
}
