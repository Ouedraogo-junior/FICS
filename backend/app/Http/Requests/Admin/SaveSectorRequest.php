<?php

namespace App\Http\Requests\Admin;

use App\Enums\SectorCategory;
use Illuminate\Validation\Rule;

class SaveSectorRequest extends AdminRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'position' => ['required', 'integer', 'min:0'],
            ...$this->translated('name', true, 120),
            ...$this->translated('description', false, 300),
            'category' => ['required', Rule::enum(SectorCategory::class)],
            'is_active' => ['boolean'],
        ];
    }
}
