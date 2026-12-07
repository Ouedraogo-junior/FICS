<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveProgramDayRequest;
use App\Models\ForumSetting;
use App\Models\ProgramDay;
use App\Support\Translations;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;

class ProgramDayController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'days' => ProgramDay::query()->orderBy('date')->get()->map(fn (ProgramDay $d) => [
                'id' => $d->id,
                'date' => $d->date->toDateString(),
                'title' => $d->translate('title', 'fr'),
                'highlights' => count($d->highlights['fr'] ?? []),
                'is_published' => $d->is_published,
            ])->all(),
        ]);
    }

    public function create(): JsonResponse
    {
        $last = ProgramDay::query()->max('date');

        return $this->form(new ProgramDay([
            'date' => $last ? Carbon::parse($last)->addDay() : ForumSetting::current()->starts_on,
            'is_published' => true,
        ]));
    }

    public function store(SaveProgramDayRequest $request): JsonResponse
    {
        $item = ProgramDay::query()->create($request->payload());

        return response()->json(['message' => 'Journée ajoutée.', 'id' => $item->id], 201);
    }

    public function edit(ProgramDay $programDay): JsonResponse
    {
        return $this->form($programDay);
    }

    public function update(SaveProgramDayRequest $request, ProgramDay $programDay): JsonResponse
    {
        $programDay->update($request->payload());

        return response()->json(['message' => 'Journée enregistrée.']);
    }

    public function destroy(ProgramDay $programDay): JsonResponse
    {
        $programDay->delete();

        return response()->json(['message' => 'Journée supprimée.']);
    }

    private function form(ProgramDay $day): JsonResponse
    {
        return response()->json([
            'day' => [
                'id' => $day->id,
                'date' => $day->date?->toDateString() ?? '',
                'title' => Translations::text($day->title),
                'summary' => Translations::text($day->summary),
                'highlights' => Translations::list($day->highlights),
                'is_published' => (bool) $day->is_published,
            ],
        ]);
    }
}
