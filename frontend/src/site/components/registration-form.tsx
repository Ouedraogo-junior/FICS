import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { useApiForm } from '@/lib/use-api-form';
import { useSite } from '../context';
import { countryValues } from '../i18n';
import type { Profile } from '../types';
import { Arrow, Check } from './icons';

type Props = {
    idPrefix: string;
    profile: Profile;
    /** Affiche le choix du profil (fenêtre d'inscription) ou le fixe (page Exposer). */
    showProfiles?: boolean;
    onProfileChange?: (profile: Profile) => void;
    defaultOfferId?: number | null;
    header?: ReactNode;
};

type FormData = {
    type: Profile;
    locale: string;
    name: string;
    organization: string;
    job_title: string;
    country: string;
    email: string;
    phone: string;
    sector_id: string;
    stand_offer_id: string;
    partnership_type: string;
    message: string;
    consent: boolean;
    website: string;
};

const PARTNERSHIPS = [
    'institutional',
    'sponsoring',
    'delegation',
    'media',
] as const;

export function RegistrationForm({
    idPrefix,
    profile,
    showProfiles = false,
    onProfileChange,
    defaultOfferId = null,
    header,
}: Props) {
    const { site, t } = useSite();
    const f = t.form;
    const [sent, setSent] = useState(false);
    const [failed, setFailed] = useState(false);

    const form = useApiForm<FormData>({
        type: profile,
        locale: site.locale,
        name: '',
        organization: '',
        job_title: '',
        country: '',
        email: '',
        phone: '',
        sector_id: '',
        stand_offer_id: defaultOfferId ? String(defaultOfferId) : '',
        partnership_type: '',
        message: '',
        consent: false,
        website: '',
    });

    const { data, setData, errors, processing } = form;
    const type = data.type;
    const id = (name: string) => `${idPrefix}-${name}`;

    const switchProfile = (p: Profile) => {
        setData('type', p);
        form.clearErrors();
        onProfileChange?.(p);
    };

    const errorFor = (field: keyof FormData): string | null => {
        if (!errors[field]) {
            return null;
        }

        if (field === 'consent') {
            return f.errors.consent;
        }

        if (field === 'email' && data.email) {
            return f.errors.email;
        }

        if (field === 'phone' && data.phone) {
            return f.errors.phone;
        }

        return f.errors.required;
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        void form.submit('POST', '/api/registrations', {
            onSuccess: () => {
                setSent(true);
                form.reset();
                setData('type', type);
            },
            onError: (error) => setFailed(error.status !== 422),
        });
    };

    if (sent) {
        return (
            <div className="success" role="status" style={{ display: 'flex' }}>
                <Check style={{ width: 72, height: 72 }} />
                <h3 style={{ margin: 0, fontSize: 24 }}>{f.successTitle}</h3>
                <p className="muted" style={{ maxWidth: 380 }}>
                    {f.successText}
                </p>
                <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setSent(false)}
                >
                    {f.again}
                </button>
            </div>
        );
    }

    const field = (
        name: keyof FormData,
        label: string,
        input: ReactNode,
        required = false,
    ) => (
        <label
            className={`field${errors[name] ? ' is-error' : ''}`}
            htmlFor={id(name)}
        >
            <span>
                {label}
                {required && <span aria-hidden="true"> *</span>}
            </span>
            {input}
            <span className="err" id={id(`${name}-error`)}>
                {errorFor(name)}
            </span>
        </label>
    );

    const describe = (name: keyof FormData) =>
        errors[name]
            ? { 'aria-invalid': true, 'aria-describedby': id(`${name}-error`) }
            : {};
    const orgRequired = type !== 'visitor';

    return (
        <form onSubmit={submit} noValidate>
            {header}
            {showProfiles && (
                <div className="seg" role="group" aria-label={f.profile}>
                    {(['visitor', 'exhibitor', 'partner'] as const).map((p) => (
                        <button
                            key={p}
                            type="button"
                            aria-pressed={type === p}
                            onClick={() => switchProfile(p)}
                        >
                            {f.profiles[p]}
                        </button>
                    ))}
                </div>
            )}
            {(failed || Object.keys(errors).length > 0) && (
                <p className="form-error" role="alert">
                    {failed ? f.errors.server : f.errors.generic}
                </p>
            )}
            <div className="grid2">
                {field(
                    'name',
                    f.name,
                    <input
                        id={id('name')}
                        type="text"
                        autoComplete="name"
                        placeholder={f.namePh}
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        {...describe('name')}
                    />,
                    true,
                )}
                {field(
                    'organization',
                    type === 'visitor' ? f.company : f.organization,
                    <input
                        id={id('organization')}
                        type="text"
                        autoComplete="organization"
                        placeholder={f.organizationPh}
                        value={data.organization}
                        onChange={(e) =>
                            setData('organization', e.target.value)
                        }
                        required={orgRequired}
                        {...describe('organization')}
                    />,
                    orgRequired,
                )}
                {field(
                    'country',
                    f.country,
                    <select
                        id={id('country')}
                        value={data.country}
                        onChange={(e) => setData('country', e.target.value)}
                        required
                        {...describe('country')}
                    >
                        <option value="">{f.choose}</option>
                        {countryValues.map((value, i) => (
                            <option key={value} value={value}>
                                {t.countries[i]}
                            </option>
                        ))}
                    </select>,
                    true,
                )}
                {field(
                    'job_title',
                    f.jobTitle,
                    <input
                        id={id('job_title')}
                        type="text"
                        autoComplete="organization-title"
                        placeholder={f.jobTitlePh}
                        value={data.job_title}
                        onChange={(e) => setData('job_title', e.target.value)}
                    />,
                )}
                {field(
                    'email',
                    f.email,
                    <input
                        id={id('email')}
                        type="email"
                        autoComplete="email"
                        placeholder={f.emailPh}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        {...describe('email')}
                    />,
                    true,
                )}
                {field(
                    'phone',
                    f.phone,
                    <input
                        id={id('phone')}
                        type="tel"
                        autoComplete="tel"
                        placeholder="+226 XX XX XX XX"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        required
                        {...describe('phone')}
                    />,
                    true,
                )}
                {type !== 'partner' &&
                    field(
                        'sector_id',
                        type === 'exhibitor' ? f.sector : f.sectorInterest,
                        <select
                            id={id('sector_id')}
                            value={data.sector_id}
                            onChange={(e) =>
                                setData('sector_id', e.target.value)
                            }
                            required={type === 'exhibitor'}
                            {...describe('sector_id')}
                        >
                            <option value="">{f.choose}</option>
                            {site.sectors.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {String(s.position).padStart(2, '0')}.{' '}
                                    {s.name}
                                </option>
                            ))}
                        </select>,
                        type === 'exhibitor',
                    )}
                {type === 'exhibitor' &&
                    field(
                        'stand_offer_id',
                        f.stand,
                        <select
                            id={id('stand_offer_id')}
                            value={data.stand_offer_id}
                            onChange={(e) =>
                                setData('stand_offer_id', e.target.value)
                            }
                        >
                            <option value="">{f.standUndecided}</option>
                            {site.offers.map((o) => (
                                <option key={o.id} value={o.id}>
                                    {o.name}
                                    {o.size ? ` · ${o.size}` : ''}
                                </option>
                            ))}
                        </select>,
                    )}
                {type === 'partner' &&
                    field(
                        'partnership_type',
                        f.partnership,
                        <select
                            id={id('partnership_type')}
                            value={data.partnership_type}
                            onChange={(e) =>
                                setData('partnership_type', e.target.value)
                            }
                            required
                            {...describe('partnership_type')}
                        >
                            <option value="">{f.choose}</option>
                            {PARTNERSHIPS.map((p) => (
                                <option key={p} value={p}>
                                    {f.partnershipTypes[p]}
                                </option>
                            ))}
                        </select>,
                        true,
                    )}
            </div>
            {type !== 'visitor' && (
                <label
                    className="field"
                    htmlFor={id('message')}
                    style={{ marginTop: 16 }}
                >
                    {f.message}
                    <textarea
                        id={id('message')}
                        rows={3}
                        placeholder={f.messagePh}
                        value={data.message}
                        onChange={(e) => setData('message', e.target.value)}
                        maxLength={2000}
                    />
                </label>
            )}
            <div className="honeypot" aria-hidden="true">
                <label htmlFor={id('website')}>Website</label>
                <input
                    id={id('website')}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={data.website}
                    onChange={(e) => setData('website', e.target.value)}
                />
            </div>
            <label
                className={`check${errors.consent ? ' is-error' : ''}`}
                style={{ margin: '18px 0 22px' }}
            >
                <input
                    type="checkbox"
                    checked={data.consent}
                    onChange={(e) => setData('consent', e.target.checked)}
                    required
                />
                <span>
                    {f.consentBefore} <a href="#">{f.consentLink}</a>. *
                </span>
            </label>
            <button
                className="btn"
                type="submit"
                disabled={processing}
                style={{ width: '100%', justifyContent: 'center' }}
            >
                {processing ? f.sending : f.submit} {!processing && <Arrow />}
            </button>
        </form>
    );
}
