import type { ReactNode } from 'react';

export function PageHeader({
    title,
    description,
    actions,
}: {
    title: string;
    description?: string;
    actions?: ReactNode;
}) {
    return (
        <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="grid gap-1">
                <h1 className="text-xl font-semibold tracking-tight">
                    {title}
                </h1>
                {description && (
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
    );
}

export function StatusBadge({
    status,
    label,
}: {
    status: string;
    label: string;
}) {
    const styles: Record<string, string> = {
        new: 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200',
        in_progress:
            'bg-sky-100 text-sky-900 dark:bg-sky-500/20 dark:text-sky-200',
        done: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200',
        rejected:
            'bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200',
    };

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status] ?? styles.rejected}`}
        >
            {label}
        </span>
    );
}

export const formatDateTime = (iso: string | null) =>
    iso
        ? new Intl.DateTimeFormat('fr-FR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
          }).format(new Date(iso))
        : '—';

export const formatDay = (date: string) =>
    new Intl.DateTimeFormat('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(`${date}T00:00:00Z`));
