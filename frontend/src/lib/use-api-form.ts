import { useCallback, useRef, useState } from 'react';
import { api, ApiError } from './api';

type Errors = Record<string, string | undefined>;

/**
 * Formulaire branché sur l'API : données, erreurs de validation (clés « name.fr »…) et envoi.
 */
export function useApiForm<T extends Record<string, unknown>>(initial: T) {
    const initialRef = useRef(initial);
    const [data, setDataState] = useState<T>(initial);
    const [errors, setErrors] = useState<Errors>({});
    const [processing, setProcessing] = useState(false);

    const setData = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
        setDataState((d) => ({ ...d, [key]: value }));
    }, []);

    const submit = useCallback(
        async <R = unknown>(method: 'POST' | 'PUT' | 'DELETE', url: string, options: { onSuccess?: (response: R) => void; onError?: (error: ApiError) => void } = {}) => {
            setProcessing(true);
            setErrors({});

            try {
                const response = await api<R>(method, url, data);
                options.onSuccess?.(response);

                return response;
            } catch (e) {
                const error = e instanceof ApiError ? e : new ApiError(0, String(e));
                setErrors(Object.fromEntries(Object.entries(error.errors).map(([k, v]) => [k, v[0]])));
                options.onError?.(error);

                return undefined;
            } finally {
                setProcessing(false);
            }
        },
        [data],
    );

    return {
        data,
        setData,
        errors,
        setErrors,
        processing,
        submit,
        reset: () => setDataState(initialRef.current),
        clearErrors: () => setErrors({}),
    };
}
