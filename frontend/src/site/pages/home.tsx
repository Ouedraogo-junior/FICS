import { Link } from 'react-router';
import {
    CountUp,
    Countdown,
    Marquee,
    SectorGrid,
    Timeline,
} from '@/site/components/blocks';
import { Arrow, Calendar, Mark, Pin } from '@/site/components/icons';
import { Photo } from '@/site/components/photo';
import { Reveal } from '@/site/components/reveal';
import { SiteLayout } from '@/site/components/site-layout';
import { dictionaryFor, useSite } from '@/site/context';
import { formatDateRange } from '@/site/i18n';
import type { PhotoSlot, ProgramDay, SiteData } from '@/site/types';

type Props = { site: SiteData };

export default function Home({ site }: Props) {
    const t = dictionaryFor(site);

    return (
        <SiteLayout
            site={site}
            title={`FICS — ${t.fullName}`}
            description={t.hero.lead}
        >
            <HomeContent days={site.days} />
        </SiteLayout>
    );
}

function HomeContent({ days }: { days: ProgramDay[] }) {
    const { site, t, openRegistration } = useSite();
    const f = site.forum;
    const dates = formatDateRange(site.locale, f.starts_on, f.ends_on);
    const exhibitorsMax = Number(
        String(f.exhibitors_target ?? '')
            .replace(/\D+$/, '')
            .split(/\D+/)
            .pop() || 0,
    );
    const exhibitorsPrefix = String(f.exhibitors_target ?? '').replace(
        /\d+\s*$/,
        '',
    );

    return (
        <>
            <section className="hero">
                <div className="hero__deco" aria-hidden="true">
                    <Mark cut="#F6F1E7" />
                </div>
                <div className="wrap hero__grid">
                    <div>
                        <p className="hero__full fade-in">
                            {t.fullName}
                            {f.edition ? ` · ${f.edition}` : ''}
                        </p>
                        <h1>
                            {t.hero.lines.map((line, i) => (
                                <span className="line" key={i}>
                                    <span>
                                        {i === t.hero.lines.length - 1 ? (
                                            <em>{line}</em>
                                        ) : (
                                            line
                                        )}
                                    </span>
                                </span>
                            ))}
                        </h1>
                        <p className="hero__lead d1 fade-in">{t.hero.lead}</p>
                        <div className="hero__cta d2 fade-in">
                            <button
                                type="button"
                                className="btn"
                                onClick={() => openRegistration('visitor')}
                            >
                                {t.register} <Arrow />
                            </button>
                            <Link
                                className="btn btn--ghost"
                                to={site.links.exhibitors}
                            >
                                {t.hero.exhibit}
                            </Link>
                        </div>
                        <div className="hero__meta d3 fade-in">
                            <span>
                                <Calendar />
                                {dates}
                                {!f.dates_confirmed && (
                                    <span className="hero__note">
                                        ({t.toConfirm})
                                    </span>
                                )}
                            </span>
                            <span>
                                <Pin />
                                {[f.venue, f.city].filter(Boolean).join(', ')}
                                {!f.venue_confirmed && (
                                    <span className="hero__note">
                                        ({t.toConfirm})
                                    </span>
                                )}
                            </span>
                        </div>
                        {f.patronage && (
                            <p className="patronage d4 fade-in">
                                {f.patronage}
                            </p>
                        )}
                    </div>
                    <div className="bento">
                        <Photo slot="home_hero" className="photo--tall" />
                        <div className="tile-pat">
                            <div className="tile-pat__bg" aria-hidden="true" />
                            <span className="tile-big">
                                {site.sectors.length}
                            </span>
                            <b style={{ fontSize: 17, marginTop: 6 }}>
                                {t.hero.sectorsTile}
                            </b>
                        </div>
                        <div className="tile-ink">
                            <span className="eyebrow">{t.hero.opensIn}</span>
                            <Countdown />
                            <span className="note">
                                {dates} · {f.opening_time}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="frieze" aria-hidden="true" />
            </section>

            <Reveal
                as="section"
                className="wrap stats"
                aria-label={t.stats.label}
            >
                <div className="stat">
                    <CountUp value={f.duration_days} />
                    <span>{t.stats.days}</span>
                </div>
                {f.exhibitors_target && (
                    <div className="stat">
                        {exhibitorsMax ? (
                            <CountUp
                                value={exhibitorsMax}
                                prefix={exhibitorsPrefix}
                            />
                        ) : (
                            <b>{f.exhibitors_target}</b>
                        )}
                        <span>{t.stats.exhibitors}</span>
                    </div>
                )}
                {f.buyers_target ? (
                    <div className="stat">
                        <CountUp value={f.buyers_target} prefix="+" />
                        <span>{t.stats.buyers}</span>
                    </div>
                ) : null}
                <div className="stat">
                    <CountUp value={site.sectors.length} />
                    <span>{t.stats.sectors}</span>
                </div>
            </Reveal>

            <section className="section" id="forum" style={{ paddingTop: 60 }}>
                <div className="wrap">
                    <div className="split">
                        <Reveal>
                            <p className="eyebrow">{t.about.eyebrow}</p>
                            <h2 className="h2" style={{ marginTop: 14 }}>
                                {t.about.title}
                            </h2>
                        </Reveal>
                        <Reveal delay={1}>
                            <p>{t.about.text}</p>
                            <Link className="link" to={site.links.programme}>
                                {t.about.more} <Arrow />
                            </Link>
                        </Reveal>
                    </div>
                    <div className="trio">
                        {[0, 1, 2].map((i) => (
                            <Reveal
                                key={i}
                                delay={i as 0 | 1 | 2}
                                className="photo-slot"
                            >
                                <Photo slot={`home_forum_${i + 1}` as PhotoSlot} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section--ink">
                <div className="wrap">
                    <Reveal className="head">
                        <div>
                            <p className="eyebrow">{t.why.eyebrow}</p>
                            <h2 className="h2">{t.why.title}</h2>
                        </div>
                    </Reveal>
                    <div className="why">
                        {t.why.items.map(([title, text], i) => (
                            <Reveal
                                key={title}
                                className="why__item"
                                delay={(i % 4) as 0 | 1 | 2 | 3}
                            >
                                <span className="why__num">0{i + 1}</span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section section--sand" id="filieres">
                <div className="wrap">
                    <Reveal className="head">
                        <div>
                            <p className="eyebrow">{t.sectors.eyebrow}</p>
                            <h2 className="h2">
                                {site.sectors.length} {t.sectors.title}
                            </h2>
                        </div>
                        <Link className="link" to={site.links.exhibitors}>
                            {t.sectors.link} <Arrow />
                        </Link>
                    </Reveal>
                    <SectorGrid />
                </div>
            </section>

            {days.length > 0 && (
                <section className="section">
                    <div className="wrap">
                        <Reveal className="head">
                            <div>
                                <p className="eyebrow">{t.programme.eyebrow}</p>
                                <h2 className="h2">{t.programme.title}</h2>
                            </div>
                            <Link className="link" to={site.links.programme}>
                                {t.programme.link} <Arrow />
                            </Link>
                        </Reveal>
                        <Timeline days={days} />
                    </div>
                </section>
            )}

            <Marquee />

            <section className="section" id="partenaires">
                <div className="wrap duo">
                    <Reveal className="card-cta card-cta--lat">
                        <div className="card-cta__pat" aria-hidden="true" />
                        <p className="eyebrow">{t.cta.exhibitors[0]}</p>
                        <h2>{t.cta.exhibitors[1]}</h2>
                        <p>{t.cta.exhibitors[2]}</p>
                        <div>
                            <Link
                                className="btn btn--light"
                                to={site.links.exhibitors}
                            >
                                {t.cta.exhibitors[3]} <Arrow />
                            </Link>
                        </div>
                    </Reveal>
                    <Reveal className="card-cta card-cta--ink" delay={1}>
                        <div className="card-cta__pat" aria-hidden="true" />
                        <p className="eyebrow">{t.cta.partners[0]}</p>
                        <h2>{t.cta.partners[1]}</h2>
                        <p>{t.cta.partners[2]}</p>
                        <div>
                            <button
                                type="button"
                                className="btn btn--sand"
                                onClick={() => openRegistration('partner')}
                            >
                                {t.cta.partners[3]} <Arrow />
                            </button>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
