<?php

namespace App\Controller;

use App\Entity\Tache;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class TacheController extends AbstractController
{
    #[Route('/tache/{code}', name: 'tache', requirements: ['code' => '\d+\.\d+'])]
    public function show(string $code, EntityManagerInterface $em): Response
    {
        $tache = $em->createQueryBuilder()
            ->select('t', 'e', 'p', 'a', 'r', 'i', 'c')
            ->from(Tache::class, 't')
            ->join('t.etape', 'e')
            ->join('e.phase', 'p')
            ->leftJoin('t.actions', 'a')
            ->leftJoin('a.roles', 'r')
            ->leftJoin('a.iteration', 'i')
            ->leftJoin('a.casUtilisation', 'c')
            ->where('t.code = :code')->setParameter('code', $code)
            ->orderBy('a.ordre')
            ->getQuery()->getOneOrNullResult();
        if (!$tache) {
            throw $this->createNotFoundException("Tâche $code inconnue");
        }

        // cas d'utilisation rattachés à au moins une action de la tâche, sans doublon
        $cas = [];
        foreach ($tache->getActions() as $a) {
            foreach ($a->getCasUtilisation() as $c) {
                $cas[$c->getCode()] = $c;
            }
        }

        // tâches précédente et suivante, dans l'ordre de la story map
        $codes = array_column($em->createQuery('SELECT t.code FROM '.Tache::class.' t ORDER BY t.ordre')->getScalarResult(), 'code');
        $pos = array_search($code, $codes, true);

        return $this->render('tache/show.html.twig', [
            'tache' => $tache,
            'cas' => $cas,
            'precedente' => $pos > 0 ? $codes[$pos - 1] : null,
            'suivante' => $pos < count($codes) - 1 ? $codes[$pos + 1] : null,
        ]);
    }
}
