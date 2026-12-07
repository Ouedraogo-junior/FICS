<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Langues du site public
    |--------------------------------------------------------------------------
    |
    | Le français est la langue par défaut (sans préfixe d'URL). Chaque langue
    | a son propre préfixe et ses propres adresses de pages.
    |
    */

    'default_locale' => 'fr',

    /*
    | Fichier d'entrée de l'application React compilée (frontend/ → npm run build).
    */
    'spa_index' => env('SPA_INDEX', public_path('app/index.html')),

    'locales' => [
        'fr' => [
            'label' => 'Français',
            'short' => 'FR',
            'html' => 'fr',
            'prefix' => '',
            'slugs' => ['exhibitors' => 'exposants', 'programme' => 'programme'],
        ],
        'en' => [
            'label' => 'English',
            'short' => 'EN',
            'html' => 'en',
            'prefix' => 'en',
            'slugs' => ['exhibitors' => 'exhibitors', 'programme' => 'programme'],
        ],
        'zh' => [
            'label' => '中文',
            'short' => '中文',
            'html' => 'zh-Hans',
            'prefix' => 'zh',
            'slugs' => ['exhibitors' => 'exhibitors', 'programme' => 'programme'],
        ],
    ],


    /*
    |--------------------------------------------------------------------------
    | Emplacements photo du site public
    |--------------------------------------------------------------------------
    |
    | Chaque emplacement est rempli depuis l'administration (page « Photos »).
    | Sans photo, le motif Tiébélé occupe la place. Pour ajouter un emplacement :
    | le déclarer ici, puis l'afficher avec <Photo slot="…" /> dans le frontend.
    |
    | ratio : forme du cadre affiché dans l'administration (largeur / hauteur).
    |
    */

    'photos' => [
        'home_hero' => [
            'label' => 'Accueil — grande photo',
            'hint' => "En haut de la page d'accueil, à droite du titre. Choisissez une photo verticale.",
            'ratio' => '3/5',
        ],
        'home_forum_1' => [
            'label' => 'Accueil — « Le forum », photo 1',
            'hint' => 'La plus large des trois photos sous la présentation du forum.',
            'ratio' => '4/3',
        ],
        'home_forum_2' => [
            'label' => 'Accueil — « Le forum », photo 2',
            'hint' => 'Photo du milieu, sous la présentation du forum.',
            'ratio' => '1/1',
        ],
        'home_forum_3' => [
            'label' => 'Accueil — « Le forum », photo 3',
            'hint' => 'Photo de droite, sous la présentation du forum.',
            'ratio' => '1/1',
        ],
        'exhibitors_form' => [
            'label' => 'Exposer — à côté du formulaire',
            'hint' => 'Page Exposer, sous les étapes de réservation, à gauche du formulaire de demande de stand.',
            'ratio' => '16/9',
        ],
    ],

    /*
    | Dossier des photos envoyées depuis l'administration. Par défaut : public/uploads.
    | Sur un mutualisé qui impose public_html, indiquer le chemin complet de
    | public_html/uploads dans UPLOADS_PATH (voir le README).
    */
    'uploads_path' => env('UPLOADS_PATH', public_path('uploads')),

];
