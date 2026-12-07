<?php

namespace App\Http\Requests\Admin;

class SaveProgramDayRequest extends AdminRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'date' => ['required', 'date'],
            ...$this->translated('title', true, 120),
            ...$this->translated('summary', false, 600),
            ...$this->translatedList('highlights'),
            'is_published' => ['boolean'],
        ];
    }

    /** @return array<string, mixed> */
    public function payload(): array
    {
        $data = $this->validated();
        $data['highlights'] = self::cleanList($data['highlights'] ?? []);

        return $data;
    }
}
