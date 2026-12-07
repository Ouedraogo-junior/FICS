<?php

namespace App\Models;

use App\Enums\RegistrationStatus;
use App\Enums\RegistrationType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** Demande reçue depuis le site : visiteur, exposant ou partenaire. */
class Registration extends Model
{
    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'type' => RegistrationType::class,
            'status' => RegistrationStatus::class,
            'consent_at' => 'datetime',
        ];
    }

    /** @return BelongsTo<Sector, $this> */
    public function sector(): BelongsTo
    {
        return $this->belongsTo(Sector::class);
    }

    /** @return BelongsTo<StandOffer, $this> */
    public function standOffer(): BelongsTo
    {
        return $this->belongsTo(StandOffer::class);
    }
}
