# FICS — Forum International du Commerce au Sahel

Site officiel du FICS (Ouagadougou, 2 – 6 juin 2027) et son administration.

```
fics/
├── backend/    API Laravel 13 (PHP) : base de données, règles, connexion de l'équipe
└── frontend/   Application React 19 (TypeScript) : site public FR / EN / 中文 + administration
```

Le frontend est compilé en fichiers statiques dans `backend/public/app`. En production, **Laravel sert tout, sur un seul domaine** : il n'y a qu'un dossier à envoyer, et un hébergement mutualisé PHP + MySQL suffit (pas de Node.js sur le serveur).

## Développement

Prérequis : PHP 8.3 ou plus, Composer 2, Node.js 22 ou plus.

**Backend** (premier terminal) :

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite        # base SQLite pour le développement
php artisan migrate --seed            # tables + contenus de départ (filières, programme, formules)
php artisan fics:create-admin         # compte de l'équipe (mot de passe de 8 caractères minimum)
php artisan serve                     # http://localhost:8000
```

**Frontend** (second terminal) :

```bash
cd frontend
npm install
npm run dev                           # http://localhost:5173
```

Travaillez sur `http://localhost:5173` : Vite transmet les appels `/api` à Laravel, les cookies de connexion fonctionnent donc comme en production.

| Adresse | Contenu |
| --- | --- |
| `/`, `/en`, `/zh` | Accueil en français, anglais, chinois |
| `/exposants`, `/en/exhibitors`, `/zh/exhibitors` | Page Exposer |
| `/programme`, `/en/programme`, `/zh/programme` | Programme |
| `/admin/connexion` | Connexion de l'équipe, puis `/admin` |

## Tests et contrôles

```bash
cd backend && php artisan test        # tests de l'API, du formulaire, de l'administration et des pages servies
cd backend && composer test           # + style PHP (Pint) et analyse (PHPStan)
cd frontend && npm run types:check    # vérification TypeScript
cd frontend && npm run build          # compilation (vérifie aussi les types)
```

## Mise en ligne sur un hébergement mutualisé

1. **Sur votre ordinateur**, préparer les fichiers :

    ```bash
    cd frontend && npm ci && npm run build          # remplit backend/public/app
    cd ../backend && composer install --no-dev --optimize-autoloader
    ```

2. **Envoyer le dossier `backend/`** (avec `vendor/` et `public/app/`) sur l'hébergement, par exemple dans `~/fics`.
3. **Faire pointer le domaine vers `backend/public`** dans le panneau de l'hébergeur. Si l'hébergeur impose `public_html`, copier le contenu de `backend/public` dans `public_html`, puis corriger les deux chemins `__DIR__.'/../…'` de `public_html/index.php` vers le dossier `fics`. Dans ce cas, ajouter aussi au `.env` (avec le vrai chemin de votre compte) :

    ```dotenv
    SPA_INDEX=/home/votre-compte/public_html/app/index.html
    UPLOADS_PATH=/home/votre-compte/public_html/uploads
    ```

    Le dossier des photos (`public/uploads`, ou `public_html/uploads`) doit être accessible en écriture par PHP : il est créé au premier envoi, sinon créez-le avec les droits 755.
4. **Créer le fichier `.env`** à partir de `.env.example` :

    ```dotenv
    APP_ENV=production
    APP_DEBUG=false
    APP_URL=https://www.fics-sahel.com
    DB_CONNECTION=mysql
    DB_HOST=…
    DB_DATABASE=…
    DB_USERNAME=…
    DB_PASSWORD=…
    SANCTUM_STATEFUL_DOMAINS=fics-sahel.com,www.fics-sahel.com
    SESSION_SECURE_COOKIE=true
    MAIL_MAILER=smtp
    MAIL_HOST=…
    ```

    Remplacez `fics-sahel.com` par le vrai domaine.

5. **En SSH** (ou avec le terminal du panneau de l'hébergeur), dans `~/fics` :

    ```bash
    php artisan key:generate              # la première fois seulement
    php artisan migrate --force
    php artisan db:seed --force           # la première fois seulement : contenus de départ
    php artisan fics:create-admin
    php artisan config:cache && php artisan route:cache
    ```

Pour les mises à jour suivantes : recompiler le frontend, renvoyer les fichiers modifiés, puis `php artisan migrate --force && php artisan config:cache && php artisan route:cache`.

**Ne pas écraser le dossier `uploads`** lors des mises à jour : il contient les photos envoyées depuis l'administration. Sauvegardez-le avec la base de données.

## Photos du site

Les cinq emplacements photo (accueil et page Exposer) se remplissent depuis l'administration, page **Photos**. L'image est réduite dans le navigateur avant l'envoi (2 000 px au plus, format WebP), ce qui passe sous la limite d'envoi des mutualisés. Elle est enregistrée dans `public/uploads/photos` et servie directement par le serveur web, sans `storage:link`. Sans photo, le motif Tiébélé occupe la place.

Pour ajouter un emplacement : le déclarer dans `backend/config/site.php` (clé `photos`), l'ajouter au type `PhotoSlot` de `frontend/src/site/types.ts`, puis l'afficher avec `<Photo slot="…" />`.

## Comment les deux parties communiquent

| Côté | Rôle |
| --- | --- |
| `GET /api/site?locale=fr` | Tous les contenus publics d'une langue (forum, filières, programme, formules) |
| `POST /api/registrations` | Inscription visiteur / exposant / partenaire (6 envois par minute au maximum, champ anti-robot) |
| `/api/auth/login`, `/logout`, `/forgot-password`, `/reset-password` | Connexion de l'équipe (Fortify), par cookie de session |
| `/api/admin/…` | Administration : tableau de bord, réglages, filières, programme, formules, photos, demandes, compte |
| `GET /admin/export/demandes` | Export Excel / CSV des demandes |
| Toute autre adresse | `SpaController` renvoie l'application React avec le titre, la description, les langues et les données « événement » de la page, pour le référencement |

Les langues et adresses des pages sont définies à deux endroits qui doivent rester identiques : `backend/config/site.php` et `frontend/src/site/config.ts`.

## Organisation du code

| Fichier / dossier | Rôle |
| --- | --- |
| `backend/app/Models/` | `ForumSetting` (réglages), `Sector` (filières), `ProgramDay`, `StandOffer`, `Registration` (demandes) |
| `backend/app/Models/Concerns/HasTranslations.php` | Champs traduits FR / EN / ZH, avec repli sur le français |
| `backend/app/Http/Controllers/Api/` | API publique |
| `backend/app/Http/Controllers/Admin/` | API de l'administration |
| `backend/database/seeders/ForumContentSeeder.php` | Contenus de départ |
| `frontend/src/site/` | Site public : pages, composants animés, styles, textes traduits (`i18n.ts`) |
| `frontend/src/admin/` | Administration : connexion, mise en page, pages |
| `frontend/src/lib/api.ts` | Appels à l'API (cookies et jeton CSRF gérés automatiquement) |

### Textes et traductions

- Les **contenus modifiables** (dates, lieu, filières, programme, formules) se gèrent dans l'administration, langue par langue. Un point orange signale une traduction manquante ; le site affiche alors le français.
- Les **textes fixes** du site (menus, boutons, formulaire) sont dans `frontend/src/site/i18n.ts`.
- Les traductions anglaise et chinoise sont à faire relire par un traducteur.

## Prochaine étape

- E-mails de confirmation au demandeur et de notification à l'équipe.
- Pages À propos, Partenaires, Actualités et galerie, Contact et infos pratiques, Mentions légales et confidentialité.
- Photos et logos des partenaires gérés depuis l'administration.
- Plan du site (sitemap).
