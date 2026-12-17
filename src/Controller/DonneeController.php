<?php

namespace App\Controller;

use App\Entity\Donnee;
use App\Enum\NatureDonnee;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/** Page « Dictionnaire des données », groupé par nature (élémentaire, calculée, paramètre) */
class DonneeController extends AbstractController
{
    #[Route('/donnees', name: 'donnees', methods: ['GET'])]
    public function index(EntityManagerInterface $em): Response
    {
        $parNature = [];
        foreach (NatureDonnee::cases() as $n) {
            $parNature[$n->value] = ['nature' => $n, 'donnees' => []];
        }
        $donnees = $em->createQueryBuilder()
            ->select('d', 'a')->from(Donnee::class, 'd')->leftJoin('d.actions', 'a')
            ->orderBy('d.code')->addOrderBy('a.code')->getQuery()->getResult();
        foreach ($donnees as $d) {
            $parNature[$d->getNature()->value]['donnees'][] = $d;
        }

        return $this->render('donnee/index.html.twig', [
            'parNature' => array_filter($parNature, fn ($g) => $g['donnees']),
            'nb' => count($donnees),
            'nbACompleter' => count(array_filter($donnees, fn (Donnee $d) => $d->isACompleter())),
        ]);
    }
}
