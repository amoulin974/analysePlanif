<?php

namespace App\Enum;

/** Nature d'une donnée du dictionnaire */
enum NatureDonnee: string
{
    case ELEMENTAIRE = 'elementaire';
    case CALCULEE = 'calculee';
    case PARAMETRE = 'parametre';

    public function libelle(): string
    {
        return match ($this) {
            self::ELEMENTAIRE => "élémentaire",
            self::CALCULEE => "calculée",
            self::PARAMETRE => "paramètre",
        };
    }
}
