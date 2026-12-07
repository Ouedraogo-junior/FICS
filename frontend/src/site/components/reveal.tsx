import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '../hooks';

type Props = {
    as?: ElementType;
    className?: string;
    delay?: 0 | 1 | 2 | 3;
    children?: ReactNode;
    style?: CSSProperties;
    id?: string;
    [key: string]: unknown;
};

/** Fait apparaître son contenu en douceur quand il arrive à l'écran. */
export function Reveal({
    as: Tag = 'div',
    className = '',
    delay = 0,
    children,
    ...rest
}: Props) {
    const [ref, inView] = useInView<HTMLElement>();
    const cls = [
        'rv',
        delay ? `rv-d${delay}` : '',
        inView ? 'is-in' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <Tag ref={ref} className={cls} {...rest}>
            {children}
        </Tag>
    );
}
