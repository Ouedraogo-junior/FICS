<?php

namespace App\Support;

/** Prépare les champs traduits pour les formulaires de l'administration. */
class Translations
{
    /**
     * @param  array<string, mixed>|null  $value
     * @return array{fr: string, en: string, zh: string}
     */
    public static function text(?array $value): array
    {
        return [
            'fr' => (string) ($value['fr'] ?? ''),
            'en' => (string) ($value['en'] ?? ''),
            'zh' => (string) ($value['zh'] ?? ''),
        ];
    }

    /**
     * @param  array<string, mixed>|null  $value
     * @return array{fr: list<string>, en: list<string>, zh: list<string>}
     */
    public static function list(?array $value): array
    {
        return [
            'fr' => array_values($value['fr'] ?? []),
            'en' => array_values($value['en'] ?? []),
            'zh' => array_values($value['zh'] ?? []),
        ];
    }
}
