<?php

namespace App\Http\Requests\Admin;

class SaveStandOfferRequest extends AdminRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'position' => ['required', 'integer', 'min:0'],
            ...$this->translated('name', true, 80),
            ...$this->translated('size', false, 80),
            'price' => ['nullable', 'integer', 'min:0'],
            'currency' => ['required', 'string', 'max:10'],
            ...$this->translatedList('features'),
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
        ];
    }

    /** @return array<string, mixed> */
    public function payload(): array
    {
        $data = $this->validated();
        $data['features'] = self::cleanList($data['features'] ?? []);

        return $data;
    }
}
