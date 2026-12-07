<?php

use App\Http\Controllers\Admin\RegistrationController;
use App\Http\Controllers\SpaController;
use Illuminate\Support\Facades\Route;

// Export des demandes : lien de téléchargement direct, protégé par la session de l'équipe.
Route::get('admin/export/demandes', [RegistrationController::class, 'export'])
    ->middleware('auth')
    ->name('admin.registrations.export');

// Toutes les autres adresses affichent l'application React (site public et administration).
Route::get('{path?}', SpaController::class)
    ->where('path', '^(?!api/|sanctum/|storage/|app/|uploads/|up$).*$')
    ->name('spa');
