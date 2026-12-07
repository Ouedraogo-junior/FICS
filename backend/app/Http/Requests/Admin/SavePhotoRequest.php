<?php

namespace App\Http\Requests\Admin;

class SavePhotoRequest extends AdminRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            // 4 Mo : l'administration réduit déjà l'image dans le navigateur avant l'envoi.
            'photo' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            ...$this->translated('alt', required: false, max: 160),
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            ...parent::messages(),
            'photo.image' => 'Le fichier doit être une image.',
            'photo.file' => 'Le fichier doit être une image.',
            'photo.mimes' => 'Formats acceptés : JPG, PNG ou WebP.',
            'photo.max' => 'Image trop lourde (4 Mo maximum).',
            'photo.uploaded' => "L'image n'a pas pu être envoyée : elle dépasse sans doute la taille autorisée par l'hébergeur.",
        ];
    }
}
