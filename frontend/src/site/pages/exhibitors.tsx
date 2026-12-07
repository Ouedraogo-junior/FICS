import { CountUp } from '@/site/components/blocks';
import { Arrow, Mark, ServiceIcon } from '@/site/components/icons';
import { Photo } from '@/site/components/photo';
import { RegistrationForm } from '@/site/components/registration-form';
import { Reveal } from '@/site/components/reveal';
import { SiteLayout } from '@/site/components/site-layout';
import { dictionaryFor, useSite } from '@/site/context';
import { formatDateRange, formatNumber } from '@/site/i18n';
import type { SiteData } from '@/site/types';
import { Link } from 'react-router';
import { useState } from 'react';

type Props = { site: SiteData };

export default function Exhibitors({ site }: Props) {
    const t = dictionaryFor(site);

    return (
        <SiteLayout
            site={site}
            title={`${t.exhibitors.crumb} — FICS`}
            description={t.exhibitors.title}
            dark
        >
            <ExhibitorsContent />
        </SiteLayout>
    );
}

function ExhibitorsContent() {
    const { site, t } = useSite();
    const e = t.exhibitors;
    const f = site.forum;
    const [offerId, setOfferId] = useState<number | null>(null);
    const dates = formatDateRange(site.locale, f.starts_on, f.ends_on);
    const venue = [f.venue, f.city].filter(Boolean).join(', ');
    const icons = ['talk', 'desk', 'people'] as const;

    const choose = (id: number) => {
        setOfferId(id);
        document
            .getElementById('reservation')
            ?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <section className="phero">
                <div className="phero__deco" aria-hidden="true">
                    <Mark color="#F6F1E7" cut="#1C1712" />
                </div>
                <div className="wrap">
                    <Link className="crumb" to={site.links.home}>
                        FICS / {e.crumb}
                    </Link>
                    <h1 className="fade-in">{e.title}</h1>
                    <p className="d1 fade-in">
                        {e.lead(
                            f.exhibitors_target ?? '',
                            site.sectors.length,
                            f.buyers_target
                                ? formatNumber(site.locale, f.buyers_target)
                                : '',
                            dates,
                            venue,
                        )}
                    </p>
                    <div
                        className="hero__cta d2 fade-in"
                        style={{ marginTop: 32 }}
                    >
                        <a className="btn" href="#reservation">
                            {e.cta} <Arrow />
                        </a>
                        <a
                            className="btn btn--ghost"
                            href="#formules"
                            style={{
                                ['--fg' as string]: '#F6F1E7',
                                borderColor: '#F6F1E7',
                            }}
                        >
                            {e.seeOffers}
                        </a>
                    </div>
                </div>
            </section>
            <div className="frieze" aria-hidden="true" />

            {site.offers.length > 0 && (
                <section className="section" id="formules">
                    <div className="wrap">
                        <Reveal className="head">
                            <div>
                                <p className="eyebrow">{e.offersEyebrow}</p>
                                <h2 className="h2">{e.offersTitle}</h2>
                            </div>
                        </Reveal>
                        <div className="offers">
                            {site.offers.map((o, i) => (
                                <Reveal
                                    key={o.id}
                                    className={`offer${o.featured ? ' offer--hl' : ''}`}
                                    delay={Math.min(i, 3) as 0 | 1 | 2 | 3}
                                >
                                    {o.featured && (
                                        <span className="offer__tag">
                                            {e.featured.toUpperCase()}
                                        </span>
                                    )}
                                    <h3>{o.name}</h3>
                                    {o.size && (
                                        <span className="size">{o.size}</span>
                                    )}
                                    <div className="price">
                                        {o.price !== null ? (
                                            <>
                                                <CountUp value={o.price} />{' '}
                                                <small>
                                                    {o.currency} {e.tax}
                                                </small>
                                            </>
                                        ) : (
                                            <span style={{ fontSize: 22 }}>
                                                {e.onRequest}
                                            </span>
                                        )}
                                    </div>
                                    <ul>
                                        {o.features.map((feature) => (
                                            <li key={feature}>{feature}</li>
                                        ))}
                                    </ul>
                                    <button
                                        type="button"
                                        className={`btn ${o.featured ? 'btn--light' : 'btn--ghost'}`}
                                        style={{ justifyContent: 'center' }}
                                        onClick={() => choose(o.id)}
                                    >
                                        {e.choose}
                                    </button>
                                </Reveal>
                            ))}
                        </div>
                        <Reveal
                            as="p"
                            className="muted"
                            style={{ marginTop: 24, fontSize: 14 }}
                        >
                            {e.note}
                        </Reveal>
                    </div>
                </section>
            )}

            <section className="section section--sand">
                <div className="wrap services">
                    {e.services.map(([title, text], i) => (
                        <Reveal key={title} delay={i as 0 | 1 | 2}>
                            <div className="ico">
                                <ServiceIcon name={icons[i]} />
                            </div>
                            <b>{title}</b>
                            <p>{text}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="section" id="reservation">
                <div className="wrap form-wrap">
                    <Reveal>
                        <p className="eyebrow">{e.reservation}</p>
                        <h2 className="h2" style={{ marginTop: 14 }}>
                            {e.stepsTitle}
                        </h2>
                        <ol className="steps">
                            {e.steps.map(([strong, rest]) => (
                                <li key={strong}>
                                    <span>
                                        <b>{strong}</b> {rest}
                                    </span>
                                </li>
                            ))}
                        </ol>
                        <Photo slot="exhibitors_form" style={{ height: 280 }} />
                    </Reveal>
                    <Reveal className="form" delay={1}>
                        <h2>{e.formTitle}</h2>
                        <p className="muted" style={{ margin: '0 0 24px' }}>
                            {e.formLead}
                        </p>
                        <RegistrationForm
                            key={offerId ?? 'none'}
                            idPrefix="e"
                            profile="exhibitor"
                            defaultOfferId={offerId}
                        />
                    </Reveal>
                </div>
            </section>
        </>
    );
}
