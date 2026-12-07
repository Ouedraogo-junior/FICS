<?php

namespace App\Http\Controllers\Admin;

use App\Enums\RegistrationStatus;
use App\Enums\RegistrationType;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use App\Models\ForumSetting;
use App\Models\Registration;

class DashboardController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $forum = ForumSetting::current();

        return response()->json([
            'counts' => collect(RegistrationType::cases())->map(fn (RegistrationType $t) => [
                'type' => $t->value,
                'label' => $t->label(),
                'total' => Registration::query()->where('type', $t)->count(),
                'new' => Registration::query()->where('type', $t)->where('status', RegistrationStatus::New)->count(),
            ])->all(),
            'latest' => Registration::query()->latest()->limit(6)->get()->map(fn (Registration $r) => [
                'id' => $r->id,
                'name' => $r->name,
                'organization' => $r->organization,
                'type' => $r->type->value,
                'type_label' => $r->type->label(),
                'status' => $r->status->value,
                'status_label' => $r->status->label(),
                'created_at' => $r->created_at?->toIso8601String(),
            ])->all(),
            'forum' => [
                'opens_at' => $forum->opensAt()->toIso8601String(),
                'starts_on' => $forum->starts_on->toDateString(),
                'ends_on' => $forum->ends_on->toDateString(),
                'venue' => $forum->translate('venue', 'fr'),
                'dates_confirmed' => $forum->dates_confirmed,
                'venue_confirmed' => $forum->venue_confirmed,
                'contact_email' => $forum->contact_email,
            ],
        ]);
    }
}
