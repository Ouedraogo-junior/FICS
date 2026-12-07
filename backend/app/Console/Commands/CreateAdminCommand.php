<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

/**
 * Crée (ou met à jour) un compte de l'équipe FICS pour l'administration.
 * L'inscription publique est désactivée : c'est le seul moyen de créer un compte.
 */
class CreateAdminCommand extends Command
{
    protected $signature = 'fics:create-admin {--name=} {--email=} {--password=}';

    protected $description = "Créer un compte d'administration pour l'équipe FICS";

    public function handle(): int
    {
        $name = $this->option('name') ?: text('Nom', required: true);
        $email = $this->option('email') ?: text('E-mail', required: true);
        $plain = $this->option('password') ?: password('Mot de passe (8 caractères minimum)', required: true);

        $validator = Validator::make(
            ['name' => $name, 'email' => $email, 'password' => $plain],
            ['name' => 'required|string|max:255', 'email' => 'required|email|max:255', 'password' => 'required|string|min:8'],
        );

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->error($error);
            }

            return self::FAILURE;
        }

        $user = User::query()->updateOrCreate(['email' => $email], [
            'name' => $name,
            'password' => Hash::make($plain),
        ]);

        $user->forceFill(['email_verified_at' => $user->email_verified_at ?? now()])->save();

        $this->info("Compte prêt : {$email}");

        return self::SUCCESS;
    }
}
