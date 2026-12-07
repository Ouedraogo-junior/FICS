import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/** Logo FICS : la façade de Tiébélé. */
export function Mark({
    color = '#9A3B1F',
    cut = '#FFFFFF',
    title,
    ...props
}: IconProps & { color?: string; cut?: string; title?: string }) {
    const shapes = [0, 1, 2].map((i) => {
        const x = 16 + i * 23;

        return (
            <g key={i} fill={cut}>
                <polygon points={`${x},38 ${x + 22},38 ${x + 11},17`} />
                <polygon points={`${x},62 ${x + 22},62 ${x + 11},83`} />
                <polygon
                    points={`${x + 11},42 ${x + 19},50 ${x + 11},58 ${x + 3},50`}
                />
            </g>
        );
    });

    return (
        <svg
            viewBox="0 0 100 100"
            role={title ? 'img' : undefined}
            aria-label={title}
            aria-hidden={title ? undefined : true}
            {...props}
        >
            <rect x="6" y="6" width="88" height="88" rx="10" fill={color} />
            {shapes}
        </svg>
    );
}

const base = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
} as const;

export const Arrow = (p: IconProps) => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        {...base}
        strokeWidth={2.2}
        {...p}
    >
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);
export const Globe = (p: IconProps) => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        {...base}
        strokeWidth={1.8}
        {...p}
    >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
);
export const Chevron = (p: IconProps) => (
    <svg width="14" height="14" viewBox="0 0 24 24" {...base} {...p}>
        <path d="M6 9l6 6 6-6" />
    </svg>
);
export const Burger = (p: IconProps) => (
    <svg width="20" height="20" viewBox="0 0 24 24" {...base} {...p}>
        <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
);
export const Close = (p: IconProps) => (
    <svg width="18" height="18" viewBox="0 0 24 24" {...base} {...p}>
        <path d="M6 6l12 12M18 6L6 18" />
    </svg>
);
export const Calendar = (p: IconProps) => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        {...base}
        stroke="#9A3B1F"
        {...p}
    >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
);
export const Pin = (p: IconProps) => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        {...base}
        stroke="#9A3B1F"
        {...p}
    >
        <path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.5" />
    </svg>
);
export const Up = (p: IconProps) => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        {...base}
        strokeWidth={2.2}
        {...p}
    >
        <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
);
export const Check = (p: IconProps) => (
    <svg viewBox="0 0 72 72" aria-hidden="true" {...p}>
        <circle cx="36" cy="36" r="34" fill="#F6F1E7" />
        <path
            d="M22 37l10 10 19-21"
            fill="none"
            stroke="#9A3B1F"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);
export const ServiceIcon = ({
    name,
    ...p
}: IconProps & { name: 'talk' | 'desk' | 'people' }) => (
    <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        {...base}
        stroke="#9A3B1F"
        {...p}
    >
        {name === 'talk' && <path d="M4 5h16v10H8l-4 4zM8 9h8M8 12h5" />}
        {name === 'desk' && <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />}
        {name === 'people' && (
            <>
                <circle cx="8" cy="8" r="3" />
                <circle cx="16" cy="8" r="3" />
                <path d="M2 20c0-3 3-5 6-5s6 2 6 5M14 15.3c.6-.2 1.3-.3 2-.3 3 0 6 2 6 5" />
            </>
        )}
    </svg>
);
export const Social = ({
    name,
}: {
    name: 'facebook' | 'linkedin' | 'youtube';
}) => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
    >
        {name === 'facebook' && (
            <path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" />
        )}
        {name === 'linkedin' && (
            <path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.7c.6-1 1.9-2 3.8-2 3.7 0 4.2 2.4 4.2 5.5V21h-4v-6c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V21h-4z" />
        )}
        {name === 'youtube' && (
            <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.8 3.1z" />
        )}
    </svg>
);
