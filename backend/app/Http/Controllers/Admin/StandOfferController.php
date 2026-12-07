<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveStandOfferRequest;
use App\Models\StandOffer;
use App\Support\Translations;
use Illuminate\Http\JsonResponse;

class StandOfferController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'offers' => StandOffer::query()->orderBy('position')->orderBy('id')->get()->map(fn (StandOffer $o) => [
                'id' => $o->id,
                'position' => $o->position,
                'name' => $o->translate('name', 'fr'),
                'size' => $o->translate('size', 'fr'),
                'price' => $o->price,
                'currency' => $o->currency,
                'is_featured' => $o->is_featured,
                'is_active' => $o->is_active,
            ])->all(),
        ]);
    }

    public function create(): JsonResponse
    {
        return $this->form(new StandOffer([
            'position' => (int) StandOffer::query()->max('position') + 1,
            'currency' => 'FCFA',
            'is_active' => true,
            'is_featured' => false,
        ]));
    }

    public function store(SaveStandOfferRequest $request): JsonResponse
    {
        $item = StandOffer::query()->create($request->payload());

        return response()->json(['message' => 'Formule ajoutée.', 'id' => $item->id], 201);
    }

    public function edit(StandOffer $standOffer): JsonResponse
    {
        return $this->form($standOffer);
    }

    public function update(SaveStandOfferRequest $request, StandOffer $standOffer): JsonResponse
    {
        $standOffer->update($request->payload());

        return response()->json(['message' => 'Formule enregistrée.']);
    }

    public function destroy(StandOffer $standOffer): JsonResponse
    {
        $standOffer->delete();

        return response()->json(['message' => 'Formule supprimée.']);
    }

    private function form(StandOffer $offer): JsonResponse
    {
        return response()->json([
            'offer' => [
                'id' => $offer->id,
                'position' => $offer->position,
                'name' => Translations::text($offer->name),
                'size' => Translations::text($offer->size),
                'price' => $offer->price,
                'currency' => $offer->currency,
                'features' => Translations::list($offer->features),
                'is_featured' => (bool) $offer->is_featured,
                'is_active' => (bool) $offer->is_active,
            ],
        ]);
    }
}
