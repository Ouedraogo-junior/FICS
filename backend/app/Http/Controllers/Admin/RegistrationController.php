<?php

namespace App\Http\Controllers\Admin;

use App\Enums\RegistrationStatus;
use App\Enums\RegistrationType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateRegistrationRequest;
use App\Models\Registration;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class RegistrationController extends Controller
{
    public const PARTNERSHIP_LABELS = [
        'institutional' => 'Institutionnel',
        'sponsoring' => 'Sponsoring',
        'delegation' => 'Délégation / ambassade',
        'media' => 'Média',
    ];

    public function index(Request $request): JsonResponse
    {
        $filters = $this->filters($request);

        $page = $this->query($filters)->with(['sector', 'standOffer'])->latest()->paginate(20)->withQueryString();

        return response()->json([
            'filters' => $filters,
            'registrations' => [
                'data' => collect($page->items())->map(fn (Registration $r) => $this->row($r))->all(),
                'current_page' => $page->currentPage(),
                'last_page' => $page->lastPage(),
                'total' => $page->total(),
            ],
            'types' => collect(RegistrationType::cases())->map(fn ($t) => ['value' => $t->value, 'label' => $t->label()])->all(),
            'statuses' => collect(RegistrationStatus::cases())->map(fn ($s) => ['value' => $s->value, 'label' => $s->label()])->all(),
        ]);
    }

    public function show(Registration $registration): JsonResponse
    {
        $registration->load(['sector', 'standOffer']);

        return response()->json([
            'registration' => [
                ...$this->row($registration),
                'job_title' => $registration->job_title,
                'message' => $registration->message,
                'internal_note' => $registration->internal_note ?? '',
                'consent_at' => $registration->consent_at?->toIso8601String(),
                'updated_at' => $registration->updated_at?->toIso8601String(),
            ],
            'statuses' => collect(RegistrationStatus::cases())->map(fn ($s) => ['value' => $s->value, 'label' => $s->label()])->all(),
        ]);
    }

    public function update(UpdateRegistrationRequest $request, Registration $registration): JsonResponse
    {
        $registration->update($request->validated());

        return response()->json(['message' => 'Demande mise à jour.']);
    }

    public function destroy(Registration $registration): JsonResponse
    {
        $registration->delete();

        return response()->json(['message' => 'Demande supprimée.']);
    }

    /** Export CSV (séparateur « ; » et encodage UTF-8 avec BOM pour Excel). */
    public function export(Request $request): StreamedResponse
    {
        $query = $this->query($this->filters($request))->with(['sector', 'standOffer'])->oldest();

        return response()->streamDownload(function () use ($query) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF");
            fputcsv($out, ['N°', 'Date', 'Type', 'Statut', 'Nom', 'Organisation', 'Fonction', 'Pays', 'E-mail', 'Téléphone', 'Filière', 'Formule de stand', 'Partenariat', 'Langue', 'Message'], ';');

            $query->chunk(200, function ($rows) use ($out) {
                foreach ($rows as $r) {
                    /** @var Registration $r */
                    fputcsv($out, [
                        $r->id,
                        $r->created_at?->format('d/m/Y H:i'),
                        $r->type->label(),
                        $r->status->label(),
                        $r->name,
                        $r->organization,
                        $r->job_title,
                        $r->country,
                        $r->email,
                        $r->phone,
                        $r->sector?->translate('name', 'fr'),
                        $r->standOffer?->translate('name', 'fr'),
                        self::PARTNERSHIP_LABELS[$r->partnership_type] ?? $r->partnership_type,
                        strtoupper($r->locale),
                        $r->message,
                    ], ';');
                }
            });

            fclose($out);
        }, 'fics-demandes-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /** @return array{type: string, status: string, search: string} */
    private function filters(Request $request): array
    {
        $type = (string) $request->query('type', '');
        $status = (string) $request->query('status', '');

        return [
            'type' => RegistrationType::tryFrom($type) ? $type : '',
            'status' => RegistrationStatus::tryFrom($status) ? $status : '',
            'search' => mb_substr(trim((string) $request->query('search', '')), 0, 80),
        ];
    }

    /**
     * @param  array{type: string, status: string, search: string}  $filters
     * @return Builder<Registration>
     */
    private function query(array $filters): Builder
    {
        return Registration::query()
            ->when($filters['type'] !== '', fn (Builder $q) => $q->where('type', $filters['type']))
            ->when($filters['status'] !== '', fn (Builder $q) => $q->where('status', $filters['status']))
            ->when($filters['search'] !== '', function (Builder $q) use ($filters) {
                $term = '%'.str_replace(['%', '_'], ['\%', '\_'], $filters['search']).'%';
                $q->where(fn (Builder $w) => $w->where('name', 'like', $term)
                    ->orWhere('organization', 'like', $term)
                    ->orWhere('email', 'like', $term)
                    ->orWhere('country', 'like', $term));
            });
    }

    /** @return array<string, mixed> */
    private function row(Registration $r): array
    {
        return [
            'id' => $r->id,
            'type' => $r->type->value,
            'type_label' => $r->type->label(),
            'status' => $r->status->value,
            'status_label' => $r->status->label(),
            'name' => $r->name,
            'organization' => $r->organization,
            'country' => $r->country,
            'email' => $r->email,
            'phone' => $r->phone,
            'locale' => $r->locale,
            'sector' => $r->sector?->translate('name', 'fr'),
            'stand_offer' => $r->standOffer?->translate('name', 'fr'),
            'partnership' => self::PARTNERSHIP_LABELS[$r->partnership_type] ?? $r->partnership_type,
            'created_at' => $r->created_at?->toIso8601String(),
        ];
    }
}
