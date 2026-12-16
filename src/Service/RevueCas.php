<?php

namespace App\Service;

use App\Entity\CasUtilisation;
use App\Entity\Remarque;
use App\Entity\ValidationCas;
use App\Enum\EtatValidation;
use Doctrine\ORM\EntityManagerInterface;

/** Calcule l'état de validation et le nombre de remarques des cas d'utilisation */
class RevueCas
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function etat(CasUtilisation $cas, ?ValidationCas $validation): EtatValidation
    {
        if ($validation === null) {
            return EtatValidation::A_RELIRE;
        }

        return $validation->getEmpreinte() === $cas->getEmpreinte() ? EtatValidation::VALIDE : EtatValidation::MODIFIE;
    }

    /**
     * @param iterable<CasUtilisation> $cas
     * @return array<string, EtatValidation> état par code de cas
     */
    public function etats(iterable $cas): array
    {
        $validations = $this->validations();
        $etats = [];
        foreach ($cas as $c) {
            $etats[$c->getCode()] = $this->etat($c, $validations[$c->getCode()] ?? null);
        }

        return $etats;
    }

    /** @return array<string, ValidationCas> */
    public function validations(): array
    {
        $resultat = [];
        foreach ($this->em->getRepository(ValidationCas::class)->findAll() as $v) {
            $resultat[$v->getCasCode()] = $v;
        }

        return $resultat;
    }

    /** @return array<string, array{total: int, ouvertes: int}> remarques par code de cas */
    public function comptesRemarques(): array
    {
        $lignes = $this->em->createQueryBuilder()
            ->select('r.casCode AS code', 'COUNT(r.id) AS total', 'SUM(CASE WHEN r.traitee = false THEN 1 ELSE 0 END) AS ouvertes')
            ->from(Remarque::class, 'r')
            ->groupBy('r.casCode')
            ->getQuery()->getArrayResult();
        $resultat = [];
        foreach ($lignes as $l) {
            $resultat[$l['code']] = ['total' => (int) $l['total'], 'ouvertes' => (int) $l['ouvertes']];
        }

        return $resultat;
    }
}
