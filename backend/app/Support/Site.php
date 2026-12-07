<?php

namespace App\Support;

use App\Enums\SectorCategory;
use App\Models\ForumSetting;
use App\Models\ProgramDay;
use App\Models\Sector;
use App\Models\SitePhoto;
use App\Models\StandOffer;

/**
 * Contenus du site public dans une langue donnée.
 */
class Site
{
    /** @return list<string> */
    public static function locales(): array
    {
        /** @var array<string, mixed> $locales */
        $locales = config('site.locales');

        return array_keys($locales);
    }

    public static function resolveLocale(?string $locale): string
    {
        return in_array($locale, self::locales(), true) ? (string) $locale : (string) config('site.default_locale', 'fr');
    }

    /**
     * Tout ce dont le site public a besoin, en une seule réponse.
     *
     * @return array<string, mixed>
     */
    public static function content(string $locale): array
    {
        return [
            'locale' => $locale,
            'forum' => self::forum($locale),
            'sectors' => self::sectors($locale),
            'categories' => collect(SectorCategory::cases())->map(fn (SectorCategory $c) => [
                'key' => $c->value,
                'label' => $c->label($locale),
            ])->all(),
            'offers' => StandOffer::query()->active()->get()->map(fn (StandOffer $o) => [
                'id' => $o->id,
                'name' => $o->translate('name', $locale),
                'size' => $o->translate('size', $locale),
                'features' => $o->translate('features', $locale) ?? [],
                'price' => $o->price,
                'currency' => $o->currency,
                'featured' => $o->is_featured,
            ])->values()->all(),
            'days' => ProgramDay::query()->published()->get()->map(fn (ProgramDay $d) => [
                'id' => $d->id,
                'date' => $d->date->toDateString(),
                'title' => $d->translate('title', $locale),
                'summary' => $d->translate('summary', $locale),
                'highlights' => $d->translate('highlights', $locale) ?? [],
            ])->values()->all(),
            'photos' => self::photos($locale),
        ];
    }

    /**
     * Photos des emplacements remplis, par emplacement : {"home_hero": {"url": …, "alt": …}}.
     */
    public static function photos(string $locale): object
    {
        return (object) SitePhoto::query()
            ->whereNotNull('path')
            ->get()
            ->filter(fn (SitePhoto $p) => SitePhoto::isSlot($p->slot))
            ->mapWithKeys(fn (SitePhoto $p) => [$p->slot => [
                'url' => $p->url(),
                'alt' => (string) ($p->translate('alt', $locale) ?? ''),
            ]])
            ->all();
    }

    /**
     * @return array<string, mixed>
     */
    public static function forum(string $locale): array
    {
        $f = ForumSetting::current();

        return [
            'edition' => $f->translate('edition_label', $locale),
            'starts_on' => $f->starts_on->toDateString(),
            'ends_on' => $f->ends_on->toDateString(),
            'opens_at' => $f->opensAt()->toIso8601String(),
            'opening_time' => substr((string) $f->opening_time, 0, 5),
            'timezone' => $f->timezone,
            'duration_days' => $f->durationInDays(),
            'dates_confirmed' => $f->dates_confirmed,
            'venue' => $f->translate('venue', $locale),
            'city' => $f->translate('city', $locale),
            'country' => $f->translate('country', $locale),
            'venue_confirmed' => $f->venue_confirmed,
            'organizer' => $f->organizer,
            'contact_email' => $f->contact_email,
            'phones' => array_values(array_filter($f->phones ?? [])),
            'whatsapp' => $f->whatsapp,
            'exhibitors_target' => $f->exhibitors_target,
            'buyers_target' => $f->buyers_target,
            'patronage' => $f->patronage_enabled ? $f->translate('patronage_text', $locale) : null,
            'social' => (object) array_filter($f->social_links ?? []),
        ];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public static function sectors(string $locale): array
    {
        return Sector::query()->active()->get()->map(fn (Sector $s) => [
            'id' => $s->id,
            'position' => $s->position,
            'name' => $s->translate('name', $locale),
            'description' => $s->translate('description', $locale),
            'category' => $s->category->value,
        ])->values()->all();
    }
}
