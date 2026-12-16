<?php

namespace App\Enum;

/** À qui la question est posée */
enum DestinataireQuestion: string
{
    case ANCIEN_DEVELOPPEUR = 'ancien-developpeur';
    case EMPLOI_DU_TEMPS = 'emploi-du-temps';
    case DIRECTION = 'direction';
    case A_TRANCHER = 'a-trancher';

    public function libelle(): string
    {
        return match ($this) {
            self::ANCIEN_DEVELOPPEUR => "ancien développeur",
            self::EMPLOI_DU_TEMPS => "responsable de l'emploi du temps",
            self::DIRECTION => "direction",
            self::A_TRANCHER => "à trancher",
        };
    }
}
