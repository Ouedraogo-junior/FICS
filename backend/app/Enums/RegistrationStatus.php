<?php

namespace App\Enums;

enum RegistrationStatus: string
{
    case New = 'new';
    case InProgress = 'in_progress';
    case Done = 'done';
    case Rejected = 'rejected';

    public function label(): string
    {
        return match ($this) {
            self::New => 'Nouvelle',
            self::InProgress => 'En cours',
            self::Done => 'Traitée',
            self::Rejected => 'Refusée',
        };
    }
}
