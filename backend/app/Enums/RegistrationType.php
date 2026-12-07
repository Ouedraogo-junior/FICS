<?php

namespace App\Enums;

enum RegistrationType: string
{
    case Visitor = 'visitor';
    case Exhibitor = 'exhibitor';
    case Partner = 'partner';

    public function label(): string
    {
        return match ($this) {
            self::Visitor => 'Visiteur',
            self::Exhibitor => 'Exposant',
            self::Partner => 'Partenaire',
        };
    }
}
