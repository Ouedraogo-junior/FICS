<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

/** Base des formulaires d'administration : messages d'erreur en français. */
abstract class AdminRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'required' => 'Ce champ est obligatoire.',
            'email' => 'Adresse e-mail invalide.',
            'max' => 'Texte trop long (:max caractères maximum).',
            'integer' => 'Indiquez un nombre entier.',
            'min' => 'Valeur trop petite.',
            'date' => 'Date invalide.',
            'after_or_equal' => 'Cette date doit être après la date de début.',
            'date_format' => 'Format attendu : HH:MM.',
            'in' => 'Valeur non autorisée.',
            'enum' => 'Valeur non autorisée.',
            'timezone' => 'Fuseau horaire invalide.',
            'array' => 'Format invalide.',
            'url' => 'Adresse web invalide (elle doit commencer par https://).',
            'unique' => 'Cette valeur est déjà utilisée.',
            'boolean' => 'Valeur invalide.',
        ];
    }

    /**
     * Règles pour un champ traduit : français obligatoire ou non, anglais et chinois facultatifs.
     *
     * @return array<string, list<string>>
     */
    protected function translated(string $field, bool $required = true, int $max = 255): array
    {
        return [
            $field => ['array'],
            "{$field}.fr" => [$required ? 'required' : 'nullable', 'string', "max:{$max}"],
            "{$field}.en" => ['nullable', 'string', "max:{$max}"],
            "{$field}.zh" => ['nullable', 'string', "max:{$max}"],
        ];
    }

    /**
     * Règles pour une liste traduite (temps forts, avantages d'une formule…).
     *
     * @return array<string, list<string>>
     */
    protected function translatedList(string $field, int $max = 255): array
    {
        return [
            $field => ['array'],
            "{$field}.fr" => ['array'],
            "{$field}.fr.*" => ['nullable', 'string', "max:{$max}"],
            "{$field}.en" => ['array'],
            "{$field}.en.*" => ['nullable', 'string', "max:{$max}"],
            "{$field}.zh" => ['array'],
            "{$field}.zh.*" => ['nullable', 'string', "max:{$max}"],
        ];
    }

    /**
     * Retire les lignes vides des listes traduites.
     *
     * @param  array<string, mixed>|null  $value
     * @return array<string, list<string>>
     */
    protected static function cleanList(?array $value): array
    {
        $out = [];

        foreach (['fr', 'en', 'zh'] as $locale) {
            $out[$locale] = array_values(array_filter(
                array_map(fn ($v) => trim((string) $v), $value[$locale] ?? []),
                fn (string $v) => $v !== '',
            ));
        }

        return $out;
    }
}
