<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateForumSettingRequest;
use App\Models\ForumSetting;
use App\Support\Translations;
use Illuminate\Http\JsonResponse;

class ForumSettingController extends Controller
{
    public function edit(): JsonResponse
    {
        $f = ForumSetting::current();

        return response()->json([
            'forum' => [
                'edition_label' => Translations::text($f->edition_label),
                'starts_on' => $f->starts_on->toDateString(),
                'ends_on' => $f->ends_on->toDateString(),
                'opening_time' => substr((string) $f->opening_time, 0, 5),
                'timezone' => $f->timezone,
                'dates_confirmed' => $f->dates_confirmed,
                'venue' => Translations::text($f->venue),
                'city' => Translations::text($f->city),
                'country' => Translations::text($f->country),
                'venue_confirmed' => $f->venue_confirmed,
                'organizer' => $f->organizer,
                'contact_email' => $f->contact_email ?? '',
                'notification_email' => $f->notification_email ?? '',
                'phones' => array_pad(array_values($f->phones ?? []), 2, ''),
                'whatsapp' => $f->whatsapp ?? '',
                'exhibitors_target' => $f->exhibitors_target ?? '',
                'buyers_target' => $f->buyers_target,
                'patronage_enabled' => $f->patronage_enabled,
                'patronage_text' => Translations::text($f->patronage_text),
                'social_links' => [
                    'facebook' => $f->social_links['facebook'] ?? '',
                    'linkedin' => $f->social_links['linkedin'] ?? '',
                    'youtube' => $f->social_links['youtube'] ?? '',
                ],
            ],
        ]);
    }

    public function update(UpdateForumSettingRequest $request): JsonResponse
    {
        ForumSetting::current()->update($request->payload());

        return response()->json(['message' => 'Réglages du forum enregistrés.']);
    }
}
