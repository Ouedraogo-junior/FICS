<?php

namespace App\Models;

use App\Enums\SectorCategory;
use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/** Filière d'exposition. */
class Sector extends Model
{
    use HasTranslations;

    /** @var list<string> */
    protected array $translatable = ['name', 'description'];

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'category' => SectorCategory::class,
            'is_active' => 'boolean',
            'position' => 'integer',
        ];
    }

    /** @param Builder<self> $query */
    public function scopeActive(Builder $query): void
    {
        $query->where('is_active', true)->orderBy('position')->orderBy('id');
    }
}
