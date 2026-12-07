import type { ComponentProps, ReactNode } from 'react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export type Locale = 'fr' | 'en' | 'zh';
export type Translated = Record<Locale, string>;
export type TranslatedList = Record<Locale, string[]>;
export type Errors = Record<string, string | undefined>;

const LOCALES: { code: Locale; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'zh', label: '中文' },
];

const fieldClass =
    'border-input placeholder:text-muted-foreground flex w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm';

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
    return (
        <textarea
            className={cn(fieldClass, 'min-h-20', className)}
            {...props}
        />
    );
}

export function NativeSelect({
    className,
    ...props
}: ComponentProps<'select'>) {
    return (
        <select className={cn(fieldClass, 'h-9 py-1', className)} {...props} />
    );
}

/** Libellé + champ + aide + erreur. */
export function Field({
    label,
    htmlFor,
    hint,
    error,
    children,
    className,
}: {
    label: string;
    htmlFor?: string;
    hint?: ReactNode;
    error?: string;
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('grid gap-2', className)}>
            <Label htmlFor={htmlFor}>{label}</Label>
            {children}
            {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
            <InputError message={error} />
        </div>
    );
}

/** Case à cocher avec son libellé. */
export function Toggle({
    id,
    label,
    checked,
    onChange,
    hint,
}: {
    id: string;
    label: string;
    checked: boolean;
    onChange: (v: boolean) => void;
    hint?: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <Checkbox
                id={id}
                checked={checked}
                onCheckedChange={(v) => onChange(v === true)}
                className="mt-0.5"
            />
            <div className="grid gap-1">
                <Label htmlFor={id}>{label}</Label>
                {hint && (
                    <p className="text-xs text-muted-foreground">{hint}</p>
                )}
            </div>
        </div>
    );
}

/** Bloc de formulaire avec titre. */
export function Section({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: ReactNode;
}) {
    return (
        <section className="grid gap-6 rounded-xl border border-sidebar-border/70 p-6 md:grid-cols-[240px_1fr] dark:border-sidebar-border">
            <div className="grid content-start gap-1">
                <h2 className="text-base font-semibold">{title}</h2>
                {description && (
                    <p className="text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            <div className="grid gap-5">{children}</div>
        </section>
    );
}

function LocaleTabs({
    value,
    active,
    onPick,
    required,
}: {
    value: Record<Locale, unknown>;
    active: Locale;
    onPick: (l: Locale) => void;
    required?: boolean;
}) {
    const filled = (l: Locale) => {
        const v = value[l];

        return Array.isArray(v)
            ? v.length > 0
            : typeof v === 'string' && v.trim() !== '';
    };

    return (
        <div className="flex gap-1" role="tablist">
            {LOCALES.map((l) => (
                <button
                    key={l.code}
                    type="button"
                    role="tab"
                    aria-selected={active === l.code}
                    onClick={() => onPick(l.code)}
                    className={cn(
                        'flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                        active === l.code
                            ? 'bg-foreground text-background'
                            : 'bg-muted text-muted-foreground hover:text-foreground',
                    )}
                >
                    {l.label}
                    {!filled(l.code) && (l.code !== 'fr' || required) && (
                        <span
                            className="size-1.5 rounded-full bg-amber-500"
                            title="À traduire"
                        />
                    )}
                </button>
            ))}
        </div>
    );
}

/** Champ traduit en français, anglais et chinois (onglets). Le point orange signale une traduction manquante. */
export function TranslatedField({
    id,
    label,
    value,
    onChange,
    errors,
    name,
    multiline = false,
    required = false,
    hint,
    rows = 3,
}: {
    id: string;
    label: string;
    value: Translated;
    onChange: (v: Translated) => void;
    errors: Errors;
    name: string;
    multiline?: boolean;
    required?: boolean;
    hint?: string;
    rows?: number;
}) {
    const [active, setActive] = useState<Locale>('fr');
    const error =
        errors[`${name}.fr`] ??
        errors[`${name}.en`] ??
        errors[`${name}.zh`] ??
        errors[name];
    const inputId = `${id}-${active}`;
    const props = {
        id: inputId,
        value: value[active] ?? '',
        lang: active === 'zh' ? 'zh-Hans' : active,
        'aria-invalid': errors[`${name}.${active}`] ? true : undefined,
        onChange: (e: { target: { value: string } }) =>
            onChange({ ...value, [active]: e.target.value }),
    };

    return (
        <div className="grid gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor={inputId}>
                    {label}
                    {required && ' *'}
                </Label>
                <LocaleTabs
                    value={value}
                    active={active}
                    onPick={setActive}
                    required={required}
                />
            </div>
            {multiline ? (
                <Textarea rows={rows} {...props} />
            ) : (
                <Input {...props} />
            )}
            {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
            <InputError message={error} />
        </div>
    );
}

/** Liste traduite : une ligne par élément (temps forts, avantages…). */
export function TranslatedLines({
    id,
    label,
    value,
    onChange,
    errors,
    name,
    hint,
}: {
    id: string;
    label: string;
    value: TranslatedList;
    onChange: (v: TranslatedList) => void;
    errors: Errors;
    name: string;
    hint?: string;
}) {
    const [active, setActive] = useState<Locale>('fr');
    const error = Object.entries(errors).find(([k]) =>
        k.startsWith(`${name}.`),
    )?.[1];

    return (
        <div className="grid gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor={`${id}-${active}`}>{label}</Label>
                <LocaleTabs value={value} active={active} onPick={setActive} />
            </div>
            <Textarea
                id={`${id}-${active}`}
                rows={5}
                lang={active === 'zh' ? 'zh-Hans' : active}
                value={(value[active] ?? []).join('\n')}
                onChange={(e) =>
                    onChange({ ...value, [active]: e.target.value.split('\n') })
                }
            />
            <p className="text-xs text-muted-foreground">
                {hint ?? 'Un élément par ligne.'}
            </p>
            <InputError message={error} />
        </div>
    );
}

export const errorsOf = (errors: unknown) => errors as Errors;
