<?php

namespace App\Enum;

/** État de relecture d'un cas d'utilisation (calculé, non stocké) */
enum EtatValidation: string
{
    case A_RELIRE = 'a-relire';
    case VALIDE = 'valide';
    case MODIFIE = 'modifie';

    public function libelle(): string
    {
        return match ($this) {
            self::A_RELIRE => 'À relire',
            self::VALIDE => 'Validé',
            self::MODIFIE => 'Modifié depuis la validation',
        };
    }
}
