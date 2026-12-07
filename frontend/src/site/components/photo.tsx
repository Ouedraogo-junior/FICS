import type { CSSProperties } from 'react';
import { useSite } from '../context';
import type { PhotoSlot } from '../types';

type Props = {
    /** Emplacement rempli depuis l'administration (page « Photos »). Sans photo, un motif Tiébélé occupe la place. */
    slot: PhotoSlot;
    className?: string;
    style?: CSSProperties;
};

export function Photo({ slot, className = '', style }: Props) {
    const { site } = useSite();
    const photo = site.photos?.[slot];

    return (
        <div
            className={`photo ${className}`}
            style={style}
            aria-hidden={photo ? undefined : true}
        >
            {photo && <img src={photo.url} alt={photo.alt} loading="lazy" decoding="async" />}
        </div>
    );
}
