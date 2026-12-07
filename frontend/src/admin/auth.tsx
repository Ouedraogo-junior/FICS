import { useQueryClient } from '@tanstack/react-query';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { Field } from '@/admin/components/form';
import { Title } from '@/admin/lib';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api, ApiError } from '@/lib/api';
import { Mark } from '@/site/components/icons';

function AuthCard({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F6F1E7] p-4">
            <Title text={title} />
            <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5">
                <div className="mb-6 flex flex-col items-center gap-3 text-center">
                    <Mark style={{ width: 48, height: 48 }} />
                    <h1 className="text-xl font-semibold">{title}</h1>
                    {description && <p className="text-sm text-muted-foreground">{description}</p>}
                </div>
                {children}
            </div>
        </div>
    );
}

function message(e: unknown): string {
    if (e instanceof ApiError) {
        if (e.status === 422) {
            return 'E-mail ou mot de passe incorrect.';
        }

        if (e.status === 429) {
            return 'Trop de tentatives. Réessayez dans une minute.';
        }
    }

    return 'La connexion a échoué. Réessayez.';
}

export function Login() {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const client = useQueryClient();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setError('');

        try {
            await api('POST', '/api/auth/login', { email, password, remember });
            await client.invalidateQueries({ queryKey: ['admin'] });
            const redirect = params.get('redirect');
            navigate(redirect?.startsWith('/admin') ? redirect : '/admin', { replace: true });
        } catch (err) {
            setError(message(err));
        } finally {
            setBusy(false);
        }
    };

    return (
        <AuthCard title="Administration du FICS" description="Connectez-vous avec votre compte de l'équipe.">
            <form onSubmit={submit} className="grid gap-4">
                {error && (
                    <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                        {error}
                    </p>
                )}
                <Field label="E-mail" htmlFor="email">
                    <Input id="email" type="email" autoComplete="username" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
                <Field label="Mot de passe" htmlFor="password">
                    <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </Field>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Checkbox id="remember" checked={remember} onCheckedChange={(v) => setRemember(v === true)} />
                        <Label htmlFor="remember">Rester connecté</Label>
                    </div>
                    <Link to="/admin/mot-de-passe-oublie" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
                        Mot de passe oublié ?
                    </Link>
                </div>
                <Button type="submit" disabled={busy}>
                    {busy ? 'Connexion…' : 'Se connecter'}
                </Button>
            </form>
        </AuthCard>
    );
}

export function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setError('');

        try {
            await api('POST', '/api/auth/forgot-password', { email });
            setSent(true);
        } catch (err) {
            // Même message qu'un succès si l'adresse est inconnue : on ne révèle pas quels comptes existent.
            if (err instanceof ApiError && err.status === 422) {
                setSent(true);
            } else {
                setError(err instanceof ApiError && err.status === 429 ? 'Trop de demandes. Réessayez dans une minute.' : "L'envoi a échoué. Réessayez.");
            }
        } finally {
            setBusy(false);
        }
    };

    return (
        <AuthCard title="Mot de passe oublié" description="Recevez par e-mail un lien pour choisir un nouveau mot de passe.">
            {sent ? (
                <div className="grid gap-4 text-center text-sm">
                    <p>Si un compte existe pour cette adresse, un e-mail vient d'être envoyé. Pensez à vérifier les courriers indésirables.</p>
                    <Link to="/admin/connexion" className="underline underline-offset-4">
                        Retour à la connexion
                    </Link>
                </div>
            ) : (
                <form onSubmit={submit} className="grid gap-4">
                    {error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
                    <Field label="E-mail" htmlFor="email">
                        <Input id="email" type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
                    </Field>
                    <Button type="submit" disabled={busy}>
                        Envoyer le lien
                    </Button>
                    <Link to="/admin/connexion" className="text-center text-sm text-muted-foreground underline-offset-4 hover:underline">
                        Retour à la connexion
                    </Link>
                </form>
            )}
        </AuthCard>
    );
}

export function ResetPassword() {
    const [params] = useSearchParams();
    const [password, setPassword] = useState('');
    const [confirmation, setConfirmation] = useState('');
    const [done, setDone] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setError('');

        try {
            await api('POST', '/api/auth/reset-password', { token: params.get('token'), email: params.get('email'), password, password_confirmation: confirmation });
            setDone(true);
        } catch (err) {
            const errors = err instanceof ApiError ? err.errors : {};
            setError(
                errors.password
                    ? 'Mot de passe refusé : au moins 8 caractères, identique dans les deux champs.'
                    : errors.email
                      ? 'Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.'
                      : 'La modification a échoué. Réessayez.',
            );
        } finally {
            setBusy(false);
        }
    };

    return (
        <AuthCard title="Nouveau mot de passe">
            {done ? (
                <div className="grid gap-4 text-center text-sm">
                    <p>Votre mot de passe a été modifié.</p>
                    <Link to="/admin/connexion" className="underline underline-offset-4">
                        Se connecter
                    </Link>
                </div>
            ) : (
                <form onSubmit={submit} className="grid gap-4">
                    {error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
                    <p className="text-sm text-muted-foreground">Compte : {params.get('email')}</p>
                    <Field label="Nouveau mot de passe" htmlFor="password">
                        <Input id="password" type="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </Field>
                    <Field label="Confirmer le mot de passe" htmlFor="password_confirmation">
                        <Input id="password_confirmation" type="password" autoComplete="new-password" required value={confirmation} onChange={(e) => setConfirmation(e.target.value)} />
                    </Field>
                    <Button type="submit" disabled={busy}>
                        Enregistrer
                    </Button>
                </form>
            )}
        </AuthCard>
    );
}
