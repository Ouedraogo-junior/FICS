<?php

namespace App\Http\Requests\Api;

use App\Enums\RegistrationType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreRegistrationRequest extends FormRequest
{
    public const PARTNERSHIP_TYPES = ['institutional', 'sponsoring', 'delegation', 'media'];

    public function authorize(): bool
    {
        return true;
    }

    /**
     * Les messages d'erreur sont traduits côté site (FR / EN / 中文) à partir du nom du champ.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $type = $this->input('type');

        return [
            'type' => ['required', Rule::enum(RegistrationType::class)],
            'locale' => ['required', Rule::in(array_keys(config('site.locales')))],
            'name' => ['required', 'string', 'max:120'],
            'organization' => [Rule::requiredIf($type !== RegistrationType::Visitor->value), 'nullable', 'string', 'max:160'],
            'job_title' => ['nullable', 'string', 'max:120'],
            'country' => ['required', 'string', 'max:80'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => ['required', 'string', 'max:40', 'regex:/^[0-9+().\s-]{6,40}$/'],
            'sector_id' => [
                Rule::requiredIf($type === RegistrationType::Exhibitor->value),
                'nullable',
                Rule::exists('sectors', 'id')->where('is_active', true),
            ],
            'stand_offer_id' => ['nullable', Rule::exists('stand_offers', 'id')->where('is_active', true)],
            'partnership_type' => [Rule::requiredIf($type === RegistrationType::Partner->value), 'nullable', Rule::in(self::PARTNERSHIP_TYPES)],
            'message' => ['nullable', 'string', 'max:2000'],
            'consent' => ['accepted'],
            // Champ piège invisible : un robot le remplit, un humain non.
            'website' => ['prohibited'],
        ];
    }
}
