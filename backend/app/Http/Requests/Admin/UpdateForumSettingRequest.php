<?php

namespace App\Http\Requests\Admin;

class UpdateForumSettingRequest extends AdminRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            ...$this->translated('edition_label', false, 60),
            'starts_on' => ['required', 'date'],
            'ends_on' => ['required', 'date', 'after_or_equal:starts_on'],
            'opening_time' => ['required', 'date_format:H:i'],
            'timezone' => ['required', 'timezone'],
            'dates_confirmed' => ['boolean'],
            ...$this->translated('venue', true, 160),
            ...$this->translated('city', true, 80),
            ...$this->translated('country', true, 80),
            'venue_confirmed' => ['boolean'],
            'organizer' => ['required', 'string', 'max:120'],
            'contact_email' => ['nullable', 'email', 'max:160'],
            'notification_email' => ['nullable', 'email', 'max:160'],
            'phones' => ['array', 'max:4'],
            'phones.*' => ['nullable', 'string', 'max:40'],
            'whatsapp' => ['nullable', 'string', 'max:40'],
            'exhibitors_target' => ['nullable', 'string', 'max:40'],
            'buyers_target' => ['nullable', 'integer', 'min:0'],
            'patronage_enabled' => ['boolean'],
            ...$this->translated('patronage_text', false, 255),
            'social_links' => ['array'],
            'social_links.facebook' => ['nullable', 'url', 'max:255'],
            'social_links.linkedin' => ['nullable', 'url', 'max:255'],
            'social_links.youtube' => ['nullable', 'url', 'max:255'],
        ];
    }

    /** @return array<string, mixed> */
    public function payload(): array
    {
        $data = $this->validated();
        $data['phones'] = array_values(array_filter($data['phones'] ?? []));
        $data['opening_time'] = $data['opening_time'].':00';

        return $data;
    }
}
