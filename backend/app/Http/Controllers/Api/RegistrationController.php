<?php

namespace App\Http\Controllers\Api;

use App\Enums\RegistrationStatus;
use App\Enums\RegistrationType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreRegistrationRequest;
use App\Models\Registration;
use Illuminate\Http\JsonResponse;

class RegistrationController extends Controller
{
    /** Inscription envoyée depuis le site : POST /api/registrations */
    public function store(StoreRegistrationRequest $request): JsonResponse
    {
        $data = $request->validated();
        $type = RegistrationType::from($data['type']);

        $registration = Registration::query()->create([
            'type' => $type,
            'status' => RegistrationStatus::New,
            'locale' => $data['locale'],
            'name' => $data['name'],
            'organization' => $data['organization'] ?? null,
            'job_title' => $data['job_title'] ?? null,
            'country' => $data['country'],
            'email' => $data['email'],
            'phone' => $data['phone'],
            'sector_id' => $data['sector_id'] ?? null,
            'stand_offer_id' => $type === RegistrationType::Exhibitor ? ($data['stand_offer_id'] ?? null) : null,
            'partnership_type' => $type === RegistrationType::Partner ? ($data['partnership_type'] ?? null) : null,
            'message' => $data['message'] ?? null,
            'consent_at' => now(),
        ]);

        // Étape 2 : e-mail de confirmation au demandeur et notification à l'équipe.

        return response()->json(['id' => $registration->id], 201);
    }
}
