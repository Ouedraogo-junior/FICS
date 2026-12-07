<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

/** Compte de la personne connectée. */
class AccountController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json(['id' => $user->id, 'name' => $user->name, 'email' => $user->email]);
    }

    public function updateProfile(Request $request): JsonResponse
    {
        $user = $request->user();

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
        ], [
            'required' => 'Ce champ est obligatoire.',
            'email' => 'Adresse e-mail invalide.',
            'unique' => 'Cette adresse est déjà utilisée par un autre compte.',
        ]);

        $user->update($data);

        return response()->json(['message' => 'Profil enregistré.']);
    }

    public function updatePassword(Request $request): JsonResponse
    {
        $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'confirmed', Password::default()],
        ], [
            'required' => 'Ce champ est obligatoire.',
            'current_password' => 'Mot de passe actuel incorrect.',
            'confirmed' => 'Les deux mots de passe ne correspondent pas.',
            'password.min' => 'Au moins 8 caractères.',
        ]);

        $request->user()->update(['password' => Hash::make($request->string('password'))]);

        return response()->json(['message' => 'Mot de passe modifié.']);
    }
}
