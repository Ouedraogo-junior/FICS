import type { FormEvent } from 'react';
import { toast } from 'sonner';
import { errorsOf, Field, Section } from '@/admin/components/form';
import { PageHeader } from '@/admin/components/page-header';
import { useMe } from '@/admin/layout';
import type { Me } from '@/admin/layout';
import { Title, useRefresh } from '@/admin/lib';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApiForm } from '@/lib/use-api-form';

export default function Account() {
    const me = useMe();

    return (
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
            <Title text="Mon compte" />
            <PageHeader title="Mon compte" description="Les autres membres de l'équipe se créent avec la commande fics:create-admin (voir le README)." />
            {me.data && <ProfileForm me={me.data} />}
            <PasswordForm />
        </div>
    );
}

function ProfileForm({ me }: { me: Me }) {
    const form = useApiForm({ name: me.name, email: me.email });
    const errors = errorsOf(form.errors);
    const refresh = useRefresh();

    const submit = (e: FormEvent) => {
        e.preventDefault();
        void form.submit<{ message: string }>('PUT', '/api/admin/me', {
            onSuccess: (r) => {
                toast.success(r.message);
                void refresh();
            },
        });
    };

    return (
        <form onSubmit={submit}>
            <Section title="Profil">
                <Field label="Nom" htmlFor="name" error={errors.name}>
                    <Input id="name" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
                </Field>
                <Field label="E-mail" htmlFor="email" error={errors.email}>
                    <Input id="email" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} />
                </Field>
                <div>
                    <Button type="submit" disabled={form.processing}>
                        Enregistrer
                    </Button>
                </div>
            </Section>
        </form>
    );
}

function PasswordForm() {
    const form = useApiForm({ current_password: '', password: '', password_confirmation: '' });
    const errors = errorsOf(form.errors);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        void form.submit<{ message: string }>('PUT', '/api/admin/me/password', {
            onSuccess: (r) => {
                toast.success(r.message);
                form.reset();
            },
        });
    };

    return (
        <form onSubmit={submit}>
            <Section title="Mot de passe" description="8 caractères minimum.">
                <Field label="Mot de passe actuel" htmlFor="current_password" error={errors.current_password}>
                    <Input id="current_password" type="password" autoComplete="current-password" value={form.data.current_password} onChange={(e) => form.setData('current_password', e.target.value)} />
                </Field>
                <Field label="Nouveau mot de passe" htmlFor="password" error={errors.password}>
                    <Input id="password" type="password" autoComplete="new-password" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} />
                </Field>
                <Field label="Confirmer" htmlFor="password_confirmation">
                    <Input id="password_confirmation" type="password" autoComplete="new-password" value={form.data.password_confirmation} onChange={(e) => form.setData('password_confirmation', e.target.value)} />
                </Field>
                <div>
                    <Button type="submit" disabled={form.processing}>
                        Modifier le mot de passe
                    </Button>
                </div>
            </Section>
        </form>
    );
}
