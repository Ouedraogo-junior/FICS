<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SavePhotoRequest;
use App\Models\SitePhoto;
use App\Support\Translations;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class PhotoController extends Controller
{
    public function index(): JsonResponse
    {
        $photos = SitePhoto::query()->get()->keyBy('slot');

        return response()->json([
            'photos' => collect(SitePhoto::slots())->map(function (array $slot, string $key) use ($photos) {
                /** @var SitePhoto|null $photo */
                $photo = $photos->get($key);

                return [
                    'slot' => $key,
                    'label' => $slot['label'],
                    'hint' => $slot['hint'],
                    'ratio' => $slot['ratio'],
                    'url' => $photo?->url(),
                    'alt' => Translations::text($photo?->alt),
                    'updated_at' => $photo?->path ? $photo->updated_at?->toIso8601String() : null,
                ];
            })->values()->all(),
        ]);
    }

    public function update(SavePhotoRequest $request, string $slot): JsonResponse
    {
        abort_unless(SitePhoto::isSlot($slot), 404);

        $photo = SitePhoto::query()->firstOrNew(['slot' => $slot]);
        $photo->alt = $request->validated('alt') ?? $photo->alt;

        $file = $request->file('photo');

        if ($file instanceof UploadedFile) {
            // Nouveau nom à chaque envoi : les navigateurs ne gardent pas l'ancienne image en cache.
            $name = $slot.'-'.Str::lower(Str::random(8)).'.'.($file->guessExtension() ?? 'jpg');
            $path = $file->storeAs('photos', $name, SitePhoto::DISK);

            if ($path === false) {
                return response()->json(['message' => "L'image n'a pas pu être enregistrée sur le serveur (droits d'écriture du dossier uploads ?)."], 500);
            }

            $photo->deleteFile();
            $photo->path = $path;
        }

        $photo->save();

        return response()->json(['message' => $file ? 'Photo enregistrée.' : 'Description enregistrée.']);
    }

    public function destroy(string $slot): JsonResponse
    {
        abort_unless(SitePhoto::isSlot($slot), 404);

        $photo = SitePhoto::query()->where('slot', $slot)->first();

        if ($photo) {
            $photo->deleteFile();
            $photo->save();
        }

        return response()->json(['message' => 'Photo retirée. Le motif Tiébélé reprend sa place.']);
    }
}
