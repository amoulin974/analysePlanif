<?php

namespace App\Enum;

/** Colonne de la story map */
enum ColonneAction: string
{
    case V1 = 'v1';
    case V2_MINIMUM = 'v2-minimum';
    case PLUS_TARD = 'plus-tard';

    public function libelle(): string
    {
        return match ($this) {
            self::V1 => "v1 aujourd'hui",
            self::V2_MINIMUM => "v2 minimum",
            self::PLUS_TARD => "Plus tard",
        };
    }
}
