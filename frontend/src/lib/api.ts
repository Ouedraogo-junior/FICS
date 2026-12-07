/**
 * Client de l'API Laravel (même domaine, cookies de session via Sanctum).
 */

export class ApiError extends Error {
    constructor(
        public status: number,
        message: string,
        public errors: Record<string, string[]> = {},
    ) {
        super(message);
    }
}

function xsrfToken(): string {
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);

    return match ? decodeURIComponent(match[1]) : '';
}

async function ensureCsrfCookie(force = false): Promise<void> {
    if (force || !xsrfToken()) {
        await fetch('/sanctum/csrf-cookie', { credentials: 'same-origin', headers: { Accept: 'application/json' } });
    }
}

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

export async function api<T = unknown>(method: Method, url: string, body?: unknown, retry = true): Promise<T> {
    if (method !== 'GET') {
        await ensureCsrfCookie();
    }

    // FormData (envoi de fichiers) : le navigateur fixe lui-même l'en-tête multipart.
    const isForm = body instanceof FormData;
    const headers: Record<string, string> = {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        'X-XSRF-TOKEN': xsrfToken(),
    };

    if (!isForm) {
        headers['Content-Type'] = 'application/json';
    }

    const res = await fetch(url, {
        method,
        credentials: 'same-origin',
        headers,
        body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    });

    // Jeton CSRF expiré : on en redemande un et on réessaie une fois.
    if (res.status === 419 && retry) {
        await ensureCsrfCookie(true);

        return api<T>(method, url, body, false);
    }

    // Fichier refusé par le serveur web avant d'atteindre Laravel (limite de l'hébergeur).
    if (res.status === 413) {
        throw new ApiError(413, "Fichier trop lourd pour le serveur.", { photo: ["Image trop lourde pour l'hébergeur. Essayez une image plus légère."] });
    }

    if (res.status === 204) {
        return undefined as T;
    }

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new ApiError(res.status, data?.message ?? res.statusText, data?.errors ?? {});
    }

    return data as T;
}

export const get = <T>(url: string) => api<T>('GET', url);
