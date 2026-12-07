import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import { Arrow, Mark } from '@/site/components/icons';
import { Reveal } from '@/site/components/reveal';
import { SiteLayout } from '@/site/components/site-layout';
import { dictionaryFor, useSite } from '@/site/context';
import { formatDate, formatDateRange } from '@/site/i18n';
import type { ProgramDay, SiteData } from '@/site/types';

type Props = { site: SiteData };

export default function Programme({ site }: Props) {
    const t = dictionaryFor(site);
    const dates = formatDateRange(
        site.locale,
        site.forum.starts_on,
        site.forum.ends_on,
    );

    return (
        <SiteLayout
            site={site}
            title={`${t.programmePage.title(dates)} - FICS`}
            description={t.programmePage.lead}
            dark
        >
            <ProgrammeContent days={site.days} />
        </SiteLayout>
    );
}

function ProgrammeContent({ days }: { days: ProgramDay[] }) {
    const { site, t, openRegistration } = useSite();
    const p = t.programmePage;
    const f = site.forum;
    const [active, setActive] = useState(days[0]?.id ?? 0);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach(
                    (en) =>
                        en.isIntersecting &&
                        setActive(
                            Number((en.target as HTMLElement).dataset.day),
                        ),
                ),
            { rootMargin: '-45% 0px -50% 0px' },
        );
        document.querySelectorAll('.prog-day').forEach((el) => io.observe(el));

        return () => io.disconnect();
    }, [days]);

    const dayLabel = (i: number) =>
        site.locale === 'zh' ? `第${i + 1}天` : `${t.programme.day} ${i + 1}`;
    const venue = [f.venue, f.city].filter(Boolean).join(', ');

    return (
        <>
            <section className="phero">
                <div className="phero__deco" aria-hidden="true">
                    <Mark color="#F6F1E7" cut="#1C1712" />
                </div>
                <div className="wrap">
                    <Link className="crumb" to={site.links.home}>
                        FICS / {p.crumb}
                    </Link>
                    <h1 className="fade-in">
                        {p.title(
                            formatDateRange(
                                site.locale,
                                f.starts_on,
                                f.ends_on,
                            ),
                        )}
                    </h1>
                    <p className="d1 fade-in">{p.lead}</p>
                    <div
                        className="hero__cta d2 fade-in"
                        style={{ marginTop: 32 }}
                    >
                        <button
                            type="button"
                            className="btn"
                            onClick={() => openRegistration('visitor')}
                        >
                            {t.register} <Arrow />
                        </button>
                    </div>
                </div>
            </section>
            <div className="frieze" aria-hidden="true" />

            <nav className="daynav" aria-label={p.days}>
                <div className="wrap">
                    {days.map((d, i) => (
                        <a
                            key={d.id}
                            href={`#jour-${i + 1}`}
                            className={active === d.id ? 'is-active' : ''}
                        >
                            {dayLabel(i)} ·{' '}
                            {formatDate(site.locale, d.date, {
                                day: 'numeric',
                                month: 'short',
                            })}
                        </a>
                    ))}
                </div>
            </nav>

            <section className="wrap" style={{ paddingBottom: 96 }}>
                {days.map((d, i) => (
                    <Reveal
                        as="article"
                        key={d.id}
                        className="prog-day"
                        id={`jour-${i + 1}`}
                        data-day={d.id}
                    >
                        <div className="date">
                            <small>{dayLabel(i).toUpperCase()}</small>
                            <b>
                                {formatDate(site.locale, d.date, {
                                    day: 'numeric',
                                    month: 'long',
                                })}
                            </b>
                            <span className="muted">
                                <span style={{ textTransform: 'capitalize' }}>
                                    {formatDate(site.locale, d.date, {
                                        weekday: 'long',
                                    })}
                                </span>{' '}
                                · {venue}
                            </span>
                        </div>
                        <div>
                            <h2>{d.title}</h2>
                            {d.summary && <p>{d.summary}</p>}
                            {d.highlights.length > 0 && (
                                <ul>
                                    {d.highlights.map((h) => (
                                        <li key={h}>{h}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </Reveal>
                ))}
            </section>

            <section className="section section--ink">
                <div
                    className="wrap split"
                    style={{ alignItems: 'center', margin: 0 }}
                >
                    <Reveal>
                        <p className="eyebrow">{p.delegations}</p>
                        <h2 className="h2" style={{ marginTop: 14 }}>
                            {p.delegationsTitle}
                        </h2>
                        <p style={{ color: '#CBBFAE', marginTop: 16 }}>
                            {p.delegationsNote}
                        </p>
                    </Reveal>
                    <Reveal className="tags" delay={1}>
                        {t.markets.map((m, i) => (
                            <span
                                key={m}
                                className={i === 0 ? 'hl' : undefined}
                            >
                                {i === 0 ? `${m} (${p.priority})` : m}
                            </span>
                        ))}
                    </Reveal>
                </div>
            </section>
        </>
    );
}
