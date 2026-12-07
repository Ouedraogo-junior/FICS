<?php

namespace App\Models\Concerns;

/**
 * Champs traduits stockés en JSON : {"fr": "...", "en": "...", "zh": "..."}.
 * Le français sert de valeur de repli quand une traduction manque.
 *
 * Le modèle déclare ses champs dans la propriété $translatable.
 */
trait HasTranslations
{
    public function initializeHasTranslations(): void
    {
        foreach ($this->translatable as $attribute) {
            $this->mergeCasts([$attribute => 'array']);
        }
    }

    /**
     * Valeur d'un champ dans une langue, avec repli sur la langue par défaut.
     */
    public function translate(string $attribute, ?string $locale = null): mixed
    {
        $values = $this->getAttribute($attribute) ?? [];
        $locale ??= app()->getLocale();
        $fallback = config('site.default_locale', 'fr');

        $value = $values[$locale] ?? null;

        if ($value === null || $value === '' || $value === []) {
            $value = $values[$fallback] ?? null;
        }

        return $value;
    }

    /**
     * Tous les champs traduits dans une langue.
     *
     * @return array<string, mixed>
     */
    public function translated(?string $locale = null): array
    {
        $out = [];

        foreach ($this->translatable as $attribute) {
            $out[$attribute] = $this->translate($attribute, $locale);
        }

        return $out;
    }
}
