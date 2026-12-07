<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;

/**
 * Réglages du forum (une seule ligne) : dates, lieu, contacts, objectifs.
 * Modifiables par l'équipe depuis l'administration.
 */
class ForumSetting extends Model
{
    use HasTranslations;

    /** @var list<string> */
    protected array $translatable = ['edition_label', 'venue', 'city', 'country', 'patronage_text'];

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'starts_on' => 'date',
            'ends_on' => 'date',
            'dates_confirmed' => 'boolean',
            'venue_confirmed' => 'boolean',
            'patronage_enabled' => 'boolean',
            'phones' => 'array',
            'social_links' => 'array',
            'buyers_target' => 'integer',
        ];
    }

    public static function current(): self
    {
        return static::query()->oldest('id')->first()
            ?? static::query()->create([
                'starts_on' => '2027-06-02',
                'ends_on' => '2027-06-06',
            ]);
    }

    /** Ouverture du forum (date + heure) dans le fuseau du forum. */
    public function opensAt(): CarbonImmutable
    {
        return CarbonImmutable::parse(
            $this->starts_on->format('Y-m-d').' '.$this->opening_time,
            $this->timezone,
        );
    }

    public function durationInDays(): int
    {
        return (int) $this->starts_on->diffInDays($this->ends_on) + 1;
    }
}
