<?php

namespace App\Http\Requests\Admin;

use App\Enums\RegistrationStatus;
use Illuminate\Validation\Rule;

class UpdateRegistrationRequest extends AdminRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'status' => ['required', Rule::enum(RegistrationStatus::class)],
            'internal_note' => ['nullable', 'string', 'max:2000'],
        ];
    }
}
