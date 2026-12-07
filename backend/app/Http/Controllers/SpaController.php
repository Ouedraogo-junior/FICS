<?php

namespace App\Http\Controllers;

use App\Models\ForumSetting;
use App\Support\Site;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * Sert l'application React compilée (public/app/index.html) pour toutes les adresses du site.
 * Les balises utiles au référencement (titre, description, langues, données « événement »)
 * sont ajoutées ici, côté serveur, pour que les moteurs de recherche les lisent directement.
 */
class SpaController extends Controller
{
    /** @var array<string, array<string, array{title: string, description: string}>> */
    private const META = [
        'fr' => [
            'home' => ['title' => 'FICS - Forum International du Commerce au Sahel', 'description' => "Le rendez-vous d'affaires et de sourcing industriel au cœur du Sahel, à Ouagadougou."],
            'exhibitors' => ['title' => 'Exposer au FICS - Formules de stands', 'description' => 'Réservez votre stand et rencontrez les acheteurs professionnels du Sahel.'],
            'programme' => ['title' => 'Programme du FICS', 'description' => 'Les cinq journées du Forum International du Commerce au Sahel.'],
        ],
        'en' => [
            'home' => ['title' => 'FICS - International Sahel Trade Forum', 'description' => 'The business and industrial sourcing event at the heart of the Sahel, in Ouagadougou.'],
            'exhibitors' => ['title' => 'Exhibit at FICS - Stand packages', 'description' => 'Book your stand and meet professional buyers from the Sahel.'],
            'programme' => ['title' => 'FICS Programme', 'description' => 'The five days of the International Sahel Trade Forum.'],
        ],
        'zh' => [
            'home' => ['title' => 'FICS - 萨赫勒国际贸易论坛', 'description' => '在瓦加杜古举办的萨赫勒地区商务对接与工业采购盛会。'],
            'exhibitors' => ['title' => '参展 FICS - 展位套餐', 'description' => '预订展位，对接萨赫勒地区的专业采购商。'],
            'programme' => ['title' => 'FICS 论坛日程', 'description' => '萨赫勒国际贸易论坛五天日程。'],
        ],
    ];

    public function __invoke(Request $request): Response
    {
        $index = (string) config('site.spa_index');

        if (! is_file($index)) {
            return response("L'application React n'est pas encore compilée : lancez « npm run build » dans le dossier frontend.", 503)
                ->header('Content-Type', 'text/plain; charset=UTF-8');
        }

        [$locale, $page] = $this->match('/'.ltrim($request->path(), '/'));
        $html = (string) file_get_contents($index);
        $html = preg_replace('/<html lang="[^"]*"/', '<html lang="'.e(config("site.locales.$locale.html", 'fr')).'"', $html, 1) ?? $html;

        return response(str_replace('<!--app-head-->', $this->head($locale, $page), $html))
            ->header('Content-Type', 'text/html; charset=UTF-8');
    }

    /**
     * Trouve la langue et la page à partir de l'adresse.
     *
     * @return array{0: string, 1: string|null}
     */
    private function match(string $path): array
    {
        if (str_starts_with($path, '/admin')) {
            return ['fr', null];
        }

        /** @var array<string, array{prefix: string, slugs: array<string, string>}> $locales */
        $locales = config('site.locales');

        foreach ($locales as $locale => $options) {
            $base = $options['prefix'] === '' ? '' : '/'.$options['prefix'];

            if ($path === ($base === '' ? '/' : $base)) {
                return [$locale, 'home'];
            }

            foreach ($options['slugs'] as $page => $slug) {
                if ($path === "$base/$slug") {
                    return [$locale, $page];
                }
            }
        }

        return ['fr', null];
    }

    private function head(string $locale, ?string $page): string
    {
        if ($page === null) {
            return '<title>FICS</title><meta name="robots" content="noindex">';
        }

        $meta = self::META[$locale][$page];
        $tags = [
            '<title>'.e($meta['title']).'</title>',
            '<meta name="description" content="'.e($meta['description']).'">',
            '<meta property="og:type" content="website">',
            '<meta property="og:title" content="'.e($meta['title']).'">',
            '<meta property="og:description" content="'.e($meta['description']).'">',
            '<link rel="canonical" href="'.e($this->url($locale, $page)).'">',
        ];

        foreach (Site::locales() as $code) {
            $tags[] = '<link rel="alternate" hreflang="'.e((string) config("site.locales.$code.html")).'" href="'.e($this->url($code, $page)).'">';
        }

        $tags[] = '<link rel="alternate" hreflang="x-default" href="'.e($this->url('fr', $page)).'">';

        if ($page === 'home') {
            $tags[] = '<script type="application/ld+json">'.json_encode($this->event($locale), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG).'</script>';
        }

        return implode("\n    ", $tags);
    }

    private function url(string $locale, string $page): string
    {
        $prefix = (string) config("site.locales.$locale.prefix");
        $path = $page === 'home' ? '' : (string) config("site.locales.$locale.slugs.$page");

        return url(trim($prefix.'/'.$path, '/'));
    }

    /**
     * Données structurées « événement » (schema.org), lues par les moteurs de recherche.
     *
     * @return array<string, mixed>
     */
    private function event(string $locale): array
    {
        $f = ForumSetting::current();

        return [
            '@context' => 'https://schema.org',
            '@type' => 'BusinessEvent',
            'name' => self::META[$locale]['home']['title'],
            'description' => self::META[$locale]['home']['description'],
            'startDate' => $f->opensAt()->toIso8601String(),
            'endDate' => $f->ends_on->toDateString(),
            'eventStatus' => 'https://schema.org/EventScheduled',
            'eventAttendanceMode' => 'https://schema.org/OfflineEventAttendanceMode',
            'location' => [
                '@type' => 'Place',
                'name' => $f->translate('venue', $locale),
                'address' => [
                    '@type' => 'PostalAddress',
                    'addressLocality' => $f->translate('city', $locale),
                    'addressCountry' => 'BF',
                ],
            ],
            'organizer' => ['@type' => 'Organization', 'name' => $f->organizer],
            'url' => $this->url($locale, 'home'),
        ];
    }
}
