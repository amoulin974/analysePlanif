<?php

namespace App\Enum;

/** Catégorie d'exigence */
enum CategorieExigence: string
{
    case TRANSVERSALE = 'transversale';
    case NON_FONCTIONNELLE = 'non-fonctionnelle';
    case REGLE_COMMUNE = 'regle-commune';

    public function libelle(): string
    {
        return match ($this) {
            self::TRANSVERSALE => "exigence transversale",
            self::NON_FONCTIONNELLE => "exigence non fonctionnelle",
            self::REGLE_COMMUNE => "règle commune",
        };
    }
}
