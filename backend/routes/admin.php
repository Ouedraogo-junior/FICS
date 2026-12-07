<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ForumSettingController;
use App\Http\Controllers\Admin\ProgramDayController;
use App\Http\Controllers\Admin\RegistrationController;
use App\Http\Controllers\Admin\SectorController;
use App\Http\Controllers\Admin\StandOfferController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->prefix('admin')->group(function () {
    // Le nom « dashboard » est celui attendu par le kit Laravel après connexion.
    Route::get('/', DashboardController::class)->name('dashboard');

    Route::name('admin.')->group(function () {
        Route::get('forum', [ForumSettingController::class, 'edit'])->name('forum.edit');
        Route::put('forum', [ForumSettingController::class, 'update'])->name('forum.update');

        Route::resource('filieres', SectorController::class)
            ->except('show')->parameters(['filieres' => 'sector'])->names('sectors');
        Route::resource('programme', ProgramDayController::class)
            ->except('show')->parameters(['programme' => 'programDay'])->names('program-days');
        Route::resource('stands', StandOfferController::class)
            ->except('show')->parameters(['stands' => 'standOffer'])->names('stand-offers');

        Route::get('demandes/export', [RegistrationController::class, 'export'])->name('registrations.export');
        Route::resource('demandes', RegistrationController::class)
            ->only(['index', 'show', 'update', 'destroy'])->parameters(['demandes' => 'registration'])->names('registrations');
    });
});

Route::redirect('dashboard', 'admin');
