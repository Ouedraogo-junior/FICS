<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * Une journée du programme. Les temps forts sont une liste par langue :
 * {"fr": ["…", "…"], "en": ["…"], "zh": ["…"]}.
 */
class ProgramDay extends Model
{
    use HasTranslations;

    /** @var list<string> */
    protected array $translatable = ['title', 'summary', 'highlights'];

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'date' => 'date',
            'is_published' => 'boolean',
        ];
    }

    /** @param Builder<self> $query */
    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true)->orderBy('date');
    }
}
