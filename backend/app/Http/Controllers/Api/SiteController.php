<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Site;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SiteController extends Controller
{
    /** Contenus du site public : GET /api/site?locale=fr|en|zh */
    public function __invoke(Request $request): JsonResponse
    {
        $locale = Site::resolveLocale($request->query('locale'));
        app()->setLocale($locale);

        return response()->json(Site::content($locale));
    }
}
