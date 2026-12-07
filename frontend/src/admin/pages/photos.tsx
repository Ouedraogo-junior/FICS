import { ImageUp, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { errorsOf, TranslatedField } from '@/admin/components/form';
import type { Errors, Translated } from '@/admin/components/form';
import { formatDateTime, PageHeader } from '@/admin/components/page-header';
import { Loaded, Title, useAdminQuery, useRefresh } from '@/admin/lib';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { api, ApiError } from '@/lib/api';

type Slot = {
    slot: string;
    label: string;
    hint: string;
    ratio: string;
    url: string | null;
    alt: Translated;
    updated_at: string | null;
};

/** Plus grand côté de l'image envoyée, en pixels : assez pour un grand écran, léger pour un mutualisé. */
const MAX_SIDE = 2000;

type Prepared = { file: Blob; name: string; width: number; height: number };

/**
 * Réduit l'image dans le navigateur avant l'envoi (WebP, ou JPEG si le navigateur ne sait pas faire de WebP).
 * Évite la limite d'envoi des hébergeurs mutualisés (souvent 2 Mo) et accélère le site.
 */
async function prepare(file: File): Promise<Prepared> {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const toBlob = (type: string, quality: number) =>
        new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

    let blob = await toBlob('image/webp', 0.85);
    let ext = 'webp';

    if (!blob || blob.type !== 'image/webp') {
        blob = await toBlob('image/jpeg', 0.86);
        ext = 'jpg';
    }

    if (!blob) {
        throw new Error('conversion');
    }

    const base = file.name.replace(/\.[^.]+$/, '') || 'photo';

    return { file: blob, name: `${base}.${ext}`, width, height };
}

const kilo = (bytes: number) =>
    bytes > 1024 * 1024
        ? `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} Mo`
        : `${Math.round(bytes / 1024)} Ko`;

function PhotoCard({ item }: { item: Slot }) {
    const refresh = useRefresh();
    const input = useRef<HTMLInputElement>(null);
    const [alt, setAlt] = useState<Translated>(item.alt);
    const [picked, setPicked] = useState<(Prepared & { preview: string }) | null>(null);
    const [preparing, setPreparing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState<Errors>({});

    // Libère l'aperçu local quand il n'est plus utilisé.
    useEffect(() => () => {
        if (picked) {
            URL.revokeObjectURL(picked.preview);
        }
    }, [picked]);

    const choose = async (file: File | undefined) => {
        if (!file) {
            return;
        }

        setErrors({});

        if (!file.type.startsWith('image/')) {
            setErrors({ photo: 'Le fichier doit être une image (JPG, PNG ou WebP).' });

            return;
        }

        setPreparing(true);

        try {
            const ready = await prepare(file);
            setPicked({ ...ready, preview: URL.createObjectURL(ready.file) });
        } catch {
            setErrors({ photo: "Cette image n'a pas pu être lue. Essayez une photo JPG ou PNG." });
        } finally {
            setPreparing(false);

            if (input.current) {
                input.current.value = '';
            }
        }
    };

    const save = async () => {
        const body = new FormData();

        if (picked) {
            body.append('photo', picked.file, picked.name);
        }

        (Object.keys(alt) as (keyof Translated)[]).forEach((l) => body.append(`alt[${l}]`, alt[l] ?? ''));

        setSaving(true);
        setErrors({});

        try {
            const res = await api<{ message: string }>('POST', `/api/admin/photos/${item.slot}`, body);
            toast.success(res.message);
            setPicked(null);
            await refresh();
        } catch (e) {
            const err = e instanceof ApiError ? e : new ApiError(0, String(e));
            setErrors(Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v[0]])));
            toast.error(err.status === 422 || err.status === 413 ? 'Vérifiez le champ signalé.' : err.message || "L'enregistrement a échoué.");
        } finally {
            setSaving(false);
        }
    };

    const remove = async () => {
        if (!window.confirm(`Retirer la photo « ${item.label} » ? Le motif Tiébélé reprendra sa place sur le site.`)) {
            return;
        }

        try {
            const res = await api<{ message: string }>('DELETE', `/api/admin/photos/${item.slot}`);
            toast.success(res.message);
            await refresh();
        } catch {
            toast.error('La suppression a échoué.');
        }
    };

    const shown = picked?.preview ?? item.url;
    const busy = preparing || saving;
    const dirty = picked !== null || JSON.stringify(alt) !== JSON.stringify(item.alt);

    return (
        <article className="grid content-start gap-4 rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
            <div className="grid gap-1">
                <h2 className="text-base font-semibold">{item.label}</h2>
                <p className="text-sm text-muted-foreground">{item.hint}</p>
            </div>

            <div
                className="relative mx-auto w-full overflow-hidden rounded-lg bg-[#EDE3D1]"
                style={{ aspectRatio: item.ratio, maxHeight: 340, maxWidth: `calc(340px * ${item.ratio})` }}
            >
                {shown ? (
                    <img src={shown} alt="" className="absolute inset-0 size-full object-cover" />
                ) : (
                    <div
                        className="absolute inset-0 grid place-items-center p-4 text-center text-xs font-medium text-[#5A4E44]"
                        style={{ background: 'linear-gradient(135deg, #e6d7be 0%, #d9c3a0 45%, #c79e73 100%)' }}
                    >
                        Aucune photo : le motif Tiébélé s'affiche à cet endroit.
                    </div>
                )}
                {picked && (
                    <span className="absolute top-2 left-2 rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                        Non enregistrée
                    </span>
                )}
            </div>

            <p className="text-xs text-muted-foreground">
                {picked
                    ? `Prête à l'envoi : ${picked.width} × ${picked.height} px, ${kilo(picked.file.size)}.`
                    : item.updated_at
                      ? `En ligne depuis le ${formatDateTime(item.updated_at)}.`
                      : 'Le cadre du site recadre la photo automatiquement.'}
            </p>

            <div className="flex flex-wrap gap-2">
                <input
                    ref={input}
                    id={`file-${item.slot}`}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(e) => void choose(e.target.files?.[0])}
                />
                <Button type="button" variant="outline" disabled={busy} onClick={() => input.current?.click()}>
                    <ImageUp className="size-4" />
                    {preparing ? 'Préparation…' : item.url || picked ? 'Changer la photo' : 'Choisir une photo'}
                </Button>
                {picked && (
                    <Button type="button" variant="ghost" disabled={busy} onClick={() => setPicked(null)}>
                        Annuler
                    </Button>
                )}
                {item.url && !picked && (
                    <Button type="button" variant="ghost" className="text-destructive" disabled={busy} onClick={() => void remove()}>
                        <Trash2 className="size-4" />
                        Retirer
                    </Button>
                )}
            </div>
            <InputError message={errors.photo} />

            <TranslatedField
                id={`alt-${item.slot}`}
                name="alt"
                label="Description de la photo"
                hint="Une phrase courte sur ce qu'on voit. Lue par les malvoyants et par Google."
                value={alt}
                onChange={setAlt}
                errors={errorsOf(errors)}
            />

            <div>
                <Button type="button" disabled={busy || !dirty} onClick={() => void save()}>
                    {saving ? 'Envoi…' : 'Enregistrer'}
                </Button>
            </div>
        </article>
    );
}

export default function Photos() {
    const query = useAdminQuery<{ photos: Slot[] }>('photos');

    return (
        <>
            <Title text="Photos" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Photos du site"
                    description="Choisissez la photo de chaque emplacement. Les images sont réduites automatiquement avant l'envoi ; prenez des photos nettes d'au moins 1 600 pixels de large. Sans photo, le motif Tiébélé occupe la place."
                />
                <Loaded query={query}>
                    {(data) => (
                        <div className="grid gap-4 lg:grid-cols-2">
                            {data.photos.map((item) => (
                                <PhotoCard key={`${item.slot}-${item.updated_at ?? ''}-${item.url ?? ''}`} item={item} />
                            ))}
                        </div>
                    )}
                </Loaded>
            </div>
        </>
    );
}
