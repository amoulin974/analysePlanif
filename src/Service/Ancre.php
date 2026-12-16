<?php

namespace App\Service;

/** Identifiant d'ancre stable pour un mot : « Élément pédagogique » → « element-pedagogique ». */
final class Ancre
{
    public static function de(string $texte): string
    {
        $ascii = \Transliterator::create('Any-Latin; Latin-ASCII; Lower()')->transliterate($texte);

        return trim(preg_replace('/[^a-z0-9]+/', '-', $ascii), '-');
    }
}
