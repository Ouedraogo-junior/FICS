<?php

namespace App\Http\Controllers\Admin;

use App\Enums\SectorCategory;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveSectorRequest;
use App\Models\Sector;
use App\Support\Translations;
use Illuminate\Http\JsonResponse;

class SectorController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'sectors' => Sector::query()->orderBy('position')->orderBy('id')->get()->map(fn (Sector $s) => [
                'id' => $s->id,
                'position' => $s->position,
                'name' => $s->translate('name', 'fr'),
                'category' => $s->category->label('fr'),
                'is_active' => $s->is_active,
                'missing' => $this->missing($s),
            ])->all(),
        ]);
    }

    public function create(): JsonResponse
    {
        return $this->form(new Sector([
            'position' => (int) Sector::query()->max('position') + 1,
            'category' => SectorCategory::Infrastructure,
            'is_active' => true,
        ]));
    }

    public function store(SaveSectorRequest $request): JsonResponse
    {
        $item = Sector::query()->create($request->validated());

        return response()->json(['message' => 'Filière ajoutée.', 'id' => $item->id], 201);
    }

    public function edit(Sector $sector): JsonResponse
    {
        return $this->form($sector);
    }

    public function update(SaveSectorRequest $request, Sector $sector): JsonResponse
    {
        $sector->update($request->validated());

        return response()->json(['message' => 'Filière enregistrée.']);
    }

    public function destroy(Sector $sector): JsonResponse
    {
        $sector->delete();

        return response()->json(['message' => 'Filière supprimée.']);
    }

    private function form(Sector $sector): JsonResponse
    {
        return response()->json([
            'sector' => [
                'id' => $sector->id,
                'position' => $sector->position,
                'name' => Translations::text($sector->name),
                'description' => Translations::text($sector->description),
                'category' => $sector->category->value,
                'is_active' => (bool) $sector->is_active,
            ],
            'categories' => collect(SectorCategory::cases())
                ->map(fn (SectorCategory $c) => ['value' => $c->value, 'label' => $c->label('fr')])->all(),
        ]);
    }

    /** @return list<string> */
    private function missing(Sector $s): array
    {
        return array_values(array_filter(['en', 'zh'], fn ($l) => empty($s->name[$l] ?? null)));
    }
}
