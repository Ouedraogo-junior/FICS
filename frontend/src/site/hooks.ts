import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

/** Vrai dès que l'élément entre à l'écran (une seule fois). */
export function useInView<T extends Element>(threshold = 0.15) {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;

        if (!el || inView) {
            return;
        }

        if (!('IntersectionObserver' in window)) {
            setInView(true);

            return;
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    io.disconnect();
                }
            },
            { threshold, rootMargin: '0px 0px -40px 0px' },
        );
        io.observe(el);

        return () => io.disconnect();
    }, [inView, threshold]);

    return [ref, inView] as const;
}

/** Vrai quand la page a défilé au-delà de `offset` pixels. */
export function useScrolled(offset = 30): boolean {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > offset);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, [offset]);

    return scrolled;
}

/** Temps restant avant une date. Vaut null au rendu serveur, puis se met à jour chaque seconde. */
export function useCountdown(target: string) {
    const [now, setNow] = useState<number | null>(null);

    useEffect(() => {
        setNow(Date.now());
        const id = window.setInterval(() => setNow(Date.now()), 1000);

        return () => window.clearInterval(id);
    }, []);

    if (now === null) {
        return null;
    }

    const ms = Math.max(0, new Date(target).getTime() - now);

    return {
        done: ms === 0,
        days: Math.floor(ms / 864e5),
        hours: Math.floor(ms / 36e5) % 24,
        minutes: Math.floor(ms / 6e4) % 60,
        seconds: Math.floor(ms / 1e3) % 60,
    };
}

/** Compte de 0 à `value` quand `start` devient vrai. */
export function useCountUp(
    value: number,
    start: boolean,
    duration = 1600,
): number {
    const [current, setCurrent] = useState(value);

    useEffect(() => {
        if (!start || prefersReducedMotion()) {
            setCurrent(value);

            return;
        }

        let raf = 0;
        let t0: number | null = null;
        const step = (t: number) => {
            t0 ??= t;
            const p = Math.min((t - t0) / duration, 1);
            setCurrent(Math.round(value * (1 - Math.pow(1 - p, 3))));

            if (p < 1) {
                raf = requestAnimationFrame(step);
            }
        };
        setCurrent(0);
        raf = requestAnimationFrame(step);

        return () => cancelAnimationFrame(raf);
    }, [value, start, duration]);

    return current;
}
