<?php

namespace App\Controller;

use App\Entity\Action;
use App\Entity\Iteration;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/** Page « Itérations » : pour chaque itération, son objectif, ses actions et les cas d'utilisation qui les couvrent */
class IterationController extends AbstractController
{
    #[Route('/iterations', name: 'iterations', methods: ['GET'])]
    public function index(EntityManagerInterface $em): Response
    {
        $iterations = $em->createQueryBuilder()
            ->select('i', 'a', 't', 'c')->from(Iteration::class, 'i')
            ->leftJoin('i.actions', 'a')->leftJoin('a.tache', 't')->leftJoin('a.casUtilisation', 'c')
            ->orderBy('i.numero')->addOrderBy('a.code')->getQuery()->getResult();

        // cas d'utilisation qui couvrent au moins une action de l'itération, sans doublon, dans l'ordre de leur numéro
        $cas = [];
        foreach ($iterations as $i) {
            $liste = [];
            foreach ($i->getActions() as $a) {
                foreach ($a->getCasUtilisation() as $c) {
                    $liste[$c->getCode()] = $c;
                }
            }
            uksort($liste, fn ($x, $y) => (int) substr($x, 3) <=> (int) substr($y, 3));
            $cas[$i->getNumero()] = $liste;
        }

        $sansIteration = $em->createQueryBuilder()
            ->select('a', 't')->from(Action::class, 'a')->leftJoin('a.tache', 't')
            ->where('a.iteration IS NULL')->orderBy('a.code')->getQuery()->getResult();

        return $this->render('iteration/index.html.twig', [
            'iterations' => $iterations,
            'cas' => $cas,
            'sansIteration' => $sansIteration,
        ]);
    }
}
