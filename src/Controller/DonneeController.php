<?php

namespace App\Controller;

use App\Entity\Donnee;
use App\Entity\Iteration;
use App\Enum\NatureDonnee;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/** Page « Dictionnaire des données », groupé par nature (élémentaire, calculée, paramètre) ; filtre par itération et par fiches à compléter */
class DonneeController extends AbstractController
{
    #[Route('/donnees', name: 'donnees', methods: ['GET'])]
    public function index(Request $request, EntityManagerInterface $em): Response
    {
        $parNature = [];
        foreach (NatureDonnee::cases() as $n) {
            $parNature[$n->value] = ['nature' => $n, 'donnees' => []];
        }
        $donnees = $em->createQueryBuilder()
            ->select('d', 'a', 'i')->from(Donnee::class, 'd')->leftJoin('d.actions', 'a')->leftJoin('a.iteration', 'i')
            ->orderBy('d.code')->addOrderBy('a.code')->getQuery()->getResult();
        // une donnée est d'une itération si l'une de ses actions en est
        $iteration = $request->query->getInt('iteration');
        $aCompleter = $request->query->getBoolean('a-completer');
        $donnees = array_filter($donnees, fn (Donnee $d) => (!$aCompleter || $d->isACompleter())
            && (!$iteration || $d->getActions()->exists(fn ($k, $a) => $a->getIteration()?->getNumero() === $iteration)));
        foreach ($donnees as $d) {
            $parNature[$d->getNature()->value]['donnees'][] = $d;
        }

        return $this->render('donnee/index.html.twig', [
            'parNature' => array_filter($parNature, fn ($g) => $g['donnees']),
            'iterations' => $em->getRepository(Iteration::class)->findBy([], ['numero' => 'ASC']),
            'iteration' => $iteration,
            'aCompleter' => $aCompleter,
            'nb' => count($donnees),
            'nbACompleter' => count(array_filter($donnees, fn (Donnee $d) => $d->isACompleter())),
        ]);
    }
}
