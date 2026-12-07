import { useEffect, useRef } from 'react';
import { useSite } from '../context';
import type { Profile } from '../types';
import { Close } from './icons';
import { RegistrationForm } from './registration-form';

type Props = {
    open: boolean;
    profile: Profile;
    offerId: number | null;
    onProfileChange: (p: Profile) => void;
    onClose: () => void;
};

/** Fenêtre d'inscription : visiteur, exposant ou partenaire. */
export function RegistrationModal({
    open,
    profile,
    offerId,
    onProfileChange,
    onClose,
}: Props) {
    const { t } = useSite();
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        const previous = document.activeElement as HTMLElement | null;
        document.body.style.overflow = 'hidden';
        const timer = window.setTimeout(
            () =>
                boxRef.current
                    ?.querySelector<HTMLElement>('input, select, button')
                    ?.focus(),
            250,
        );
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);

        return () => {
            document.body.style.overflow = '';
            window.clearTimeout(timer);
            document.removeEventListener('keydown', onKey);
            previous?.focus();
        };
    }, [open, onClose]);

    return (
        <div
            className={`modal${open ? ' is-open' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reg-title"
            aria-hidden={!open}
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="modal__box" ref={boxRef}>
                {open && (
                    <RegistrationForm
                        key={offerId ?? 'none'}
                        idPrefix="m"
                        profile={profile}
                        showProfiles
                        onProfileChange={onProfileChange}
                        defaultOfferId={offerId}
                        header={
                            <div className="modal__top">
                                <div>
                                    <p className="eyebrow">
                                        {t.form.kicker} · FICS
                                    </p>
                                    <h2
                                        id="reg-title"
                                        style={{
                                            margin: '8px 0 0',
                                            fontSize: 28,
                                        }}
                                    >
                                        {t.form.title}
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    className="modal__close"
                                    aria-label={t.form.close}
                                    onClick={onClose}
                                >
                                    <Close />
                                </button>
                            </div>
                        }
                    />
                )}
            </div>
        </div>
    );
}
