<?php

use App\Http\Controllers\Admin\AccountController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ForumSettingController;
use App\Http\Controllers\Admin\PhotoController;
use App\Http\Controllers\Admin\ProgramDayController;
use App\Http\Controllers\Admin\RegistrationController as AdminRegistrationController;
use App\Http\Controllers\Admin\SectorController;
use App\Http\Controllers\Admin\StandOfferController;
use App\Http\Controllers\Api\RegistrationController;
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API publique (site)
|--------------------------------------------------------------------------
| Connexion, déconnexion et mot de passe oublié : routes Fortify sous /api/auth.
*/

Route::get('site', SiteController::class)->name('api.site');

Route::post('registrations', [RegistrationController::class, 'store'])
    ->middleware('throttle:6,1')
    ->name('api.registrations.store');

/*
|--------------------------------------------------------------------------
| API de l'administration (équipe FICS connectée)
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->prefix('admin')->name('api.admin.')->group(function () {
    Route::get('me', [AccountController::class, 'show'])->name('me');
    Route::put('me', [AccountController::class, 'updateProfile'])->name('me.update');
    Route::put('me/password', [AccountController::class, 'updatePassword'])->name('me.password');

    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::get('forum', [ForumSettingController::class, 'edit'])->name('forum.edit');
    Route::put('forum', [ForumSettingController::class, 'update'])->name('forum.update');

    Route::resource('sectors', SectorController::class)->except('show');
    Route::resource('program-days', ProgramDayController::class)->except('show')->parameters(['program-days' => 'programDay']);
    Route::resource('stand-offers', StandOfferController::class)->except('show')->parameters(['stand-offers' => 'standOffer']);

    Route::apiResource('registrations', AdminRegistrationController::class)->only(['index', 'show', 'update', 'destroy']);

    // Photos : POST (et non PUT) car l'image est envoyée en multipart/form-data.
    Route::get('photos', [PhotoController::class, 'index'])->name('photos.index');
    Route::post('photos/{slot}', [PhotoController::class, 'update'])->name('photos.update');
    Route::delete('photos/{slot}', [PhotoController::class, 'destroy'])->name('photos.destroy');
});
