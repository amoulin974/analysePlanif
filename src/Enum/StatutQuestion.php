<?php

namespace App\Enum;

/** État d'une question */
enum StatutQuestion: string
{
    case OUVERTE = 'ouverte';
    case TRANCHEE = 'tranchee';

    public function libelle(): string
    {
        return match ($this) {
            self::OUVERTE => "ouverte",
            self::TRANCHEE => "tranchée",
        };
    }
}
