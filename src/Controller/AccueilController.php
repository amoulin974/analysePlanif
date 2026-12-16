<?php

namespace App\Controller;

use App\Entity\CasUtilisation;
use App\Entity\Iteration;
use App\Entity\Phase;
use App\Entity\Role;
use App\Service\RevueCas;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class AccueilController extends AbstractController
{
    #[Route('/', name: 'accueil')]
    public function index(EntityManagerInterface $em, RevueCas $revue): Response
    {
        // toute la story map en une requête : phases > étapes > tâches > actions (+ rôles, itération)
        $phases = $em->createQueryBuilder()
            ->select('p', 'e', 't', 'a', 'r', 'i', 'c')
            ->from(Phase::class, 'p')
            ->leftJoin('p.etapes', 'e')
            ->leftJoin('e.taches', 't')
            ->leftJoin('t.actions', 'a')
            ->leftJoin('a.roles', 'r')
            ->leftJoin('a.iteration', 'i')
            ->leftJoin('a.casUtilisation', 'c')
            ->orderBy('p.ordre')->addOrderBy('e.numero')->addOrderBy('t.ordre')->addOrderBy('a.ordre')
            ->getQuery()->getResult();

        // cas d'utilisation triés par numéro (UC-2 avant UC-10), pour le filtre
        $cas = $em->getRepository(CasUtilisation::class)->findAll();
        usort($cas, fn ($x, $y) => (int) substr($x->getCode(), 3) <=> (int) substr($y->getCode(), 3));

        return $this->render('accueil/index.html.twig', [
            'cas' => $cas,
            'etats' => $revue->etats($cas),
            'phases' => $phases,
            'roles' => $em->getRepository(Role::class)->findBy([], ['libelle' => 'ASC']),
            'intro' => CadreController::textes($em)['accueil-intro'] ?? null,
            'iterations' => $em->getRepository(Iteration::class)->findBy([], ['numero' => 'ASC']),
        ]);
    }
}
