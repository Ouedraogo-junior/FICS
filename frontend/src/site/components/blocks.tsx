import { Link } from 'react-router';
import { useState } from 'react';
import { useSite } from '../context';
import { useCountdown, useCountUp, useInView } from '../hooks';
import { formatNumber } from '../i18n';
import type { ProgramDay } from '../types';
import { Arrow } from './icons';
import { Reveal } from './reveal';

/** Chiffre animé de 0 à sa valeur quand il apparaît. */
export function CountUp({
    value,
    prefix = '',
}: {
    value: number;
    prefix?: string;
}) {
    const { site } = useSite();
    const [ref, inView] = useInView<HTMLElement>(0.3);
    const n = useCountUp(value, inView);

    return (
        <b ref={ref}>
            {prefix}
            {formatNumber(site.locale, n)}
        </b>
    );
}

/** Compte à rebours jusqu'à l'ouverture du forum. */
export function Countdown() {
    const { site, t } = useSite();
    const c = useCountdown(site.forum.opens_at);
    const pad = (n: number) => String(n).padStart(2, '0');

    if (c?.done) {
        return (
            <b style={{ fontFamily: 'Sora, sans-serif', fontSize: 26 }}>
                {t.hero.started}
            </b>
        );
    }

    const units = [
        [c ? String(c.days) : '–', t.hero.units.d],
        [c ? pad(c.hours) : '–', t.hero.units.h],
        [c ? pad(c.minutes) : '–', t.hero.units.m],
        [c ? pad(c.seconds) : '–', t.hero.units.s],
    ];

    return (
        <div className="count" aria-live="off">
            {units.map(([v, u]) => (
                <div key={u}>
                    <b>{v}</b>
                    <small>{u}</small>
                </div>
            ))}
        </div>
    );
}

/** Filières avec filtre par catégorie. */
export function SectorGrid() {
    const { site, t, openRegistration } = useSite();
    const [cat, setCat] = useState('all');
    const shown = site.sectors.filter(
        (s) => cat === 'all' || s.category === cat,
    );
    const categories = site.categories.filter((c) =>
        site.sectors.some((s) => s.category === c.key),
    );

    return (
        <>
            <Reveal
                className="chips"
                role="group"
                aria-label={t.sectors.filter}
            >
                {[{ key: 'all', label: t.sectors.all }, ...categories].map(
                    (c) => (
                        <button
                            key={c.key}
                            type="button"
                            className="chip"
                            aria-pressed={cat === c.key}
                            onClick={() => setCat(c.key)}
                        >
                            {c.label}
                        </button>
                    ),
                )}
            </Reveal>
            <Reveal className="fil" key={cat}>
                {shown.map((s, i) => (
                    <Link
                        key={s.id}
                        to={site.links.exhibitors}
                        className="fil__card pop"
                        style={{ animationDelay: `${i * 40}ms` }}
                    >
                        <span className="fil__n">
                            {String(s.position).padStart(2, '0')}
                        </span>
                        <b>{s.name}</b>
                        {s.description && (
                            <span className="d">{s.description}</span>
                        )}
                    </Link>
                ))}
                <button
                    type="button"
                    className="fil__card fil__cta pop"
                    style={{
                        animationDelay: `${shown.length * 40}ms`,
                        textAlign: 'left',
                        cursor: 'pointer',
                        font: 'inherit',
                    }}
                    onClick={() => openRegistration('exhibitor')}
                >
                    <b>{t.sectors.missing}</b>
                    <span
                        style={{
                            display: 'flex',
                            gap: 8,
                            alignItems: 'center',
                            fontWeight: 700,
                        }}
                    >
                        {t.sectors.contact} <Arrow />
                    </span>
                </button>
            </Reveal>
        </>
    );
}

/** Frise des journées du programme. */
export function Timeline({ days }: { days: ProgramDay[] }) {
    const { site, t } = useSite();
    const [ref, inView] = useInView<HTMLDivElement>(0.2);
    const fmt = new Intl.DateTimeFormat(
        site.locale === 'zh' ? 'zh-CN' : site.locale,
        { day: 'numeric', month: 'long', timeZone: 'UTC' },
    );

    return (
        <div ref={ref} className={`timeline${inView ? ' is-in' : ''}`}>
            {days.map((d, i) => (
                <Reveal
                    key={d.id}
                    className="day"
                    delay={Math.min(i, 3) as 0 | 1 | 2 | 3}
                >
                    <small>
                        {site.locale === 'zh'
                            ? `${t.programme.day}${i + 1}天`
                            : `${t.programme.day.toUpperCase()} ${i + 1}`}{' '}
                        ·{' '}
                        {fmt
                            .format(new Date(`${d.date}T00:00:00Z`))
                            .toUpperCase()}
                    </small>
                    <b>{d.title}</b>
                    {d.summary && <p>{d.summary}</p>}
                </Reveal>
            ))}
        </div>
    );
}

/** Bande défilante des marchés ciblés. */
export function Marquee() {
    const { t } = useSite();

    return (
        <div className="marquee" aria-label={t.marketsLabel} role="region">
            <div className="marquee__track" aria-hidden="true">
                {[...t.markets, ...t.markets].map((m, i) => (
                    <span key={i}>{m}</span>
                ))}
            </div>
            <ul className="sr-only">
                {t.markets.map((m) => (
                    <li key={m}>{m}</li>
                ))}
            </ul>
        </div>
    );
}
