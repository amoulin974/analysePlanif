<?php

namespace App\Controller;

use App\Entity\Action;
use App\Service\RevueCas;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ActionController extends AbstractController
{
    #[Route('/action/{code}', name: 'action', requirements: ['code' => '\d+\.\d+\.\d+'])]
    public function show(string $code, EntityManagerInterface $em, RevueCas $revue): Response
    {
        $action = $em->createQueryBuilder()
            ->select('a', 't', 'e', 'p', 'r', 'i', 'c', 'd', 'q')
            ->from(Action::class, 'a')
            ->join('a.tache', 't')
            ->join('t.etape', 'e')
            ->join('e.phase', 'p')
            ->leftJoin('a.roles', 'r')
            ->leftJoin('a.iteration', 'i')
            ->leftJoin('a.casUtilisation', 'c')
            ->leftJoin('a.donnees', 'd')
            ->leftJoin('a.questions', 'q')
            ->where('a.code = :code')->setParameter('code', $code)
            ->getQuery()->getOneOrNullResult();
        if (!$action) {
            throw $this->createNotFoundException("Action $code inconnue");
        }

        // actions précédente et suivante dans la même tâche
        $voisines = $action->getTache()->getActions()->toArray();
        $pos = array_search($action, $voisines, true);

        return $this->render('action/show.html.twig', [
            'action' => $action,
            'etats' => $revue->etats($action->getCasUtilisation()),
            'remarques' => $revue->comptesRemarques(),
            'precedente' => $pos > 0 ? $voisines[$pos - 1] : null,
            'suivante' => $pos < count($voisines) - 1 ? $voisines[$pos + 1] : null,
        ]);
    }
}
