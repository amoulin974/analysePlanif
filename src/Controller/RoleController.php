<?php

namespace App\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/** Page « Droits et rôles » : la différence entre droit et rôle, et le modèle des autorisations */
class RoleController extends AbstractController
{
    #[Route('/droits', name: 'roles', methods: ['GET'])]
    public function index(EntityManagerInterface $em): Response
    {
        $textes = CadreController::textes($em);

        return $this->render('role/index.html.twig', [
            'intro' => $textes['droits-intro'] ?? null,
            'roles' => $textes['droits-roles'] ?? null,
            'autorisations' => $textes['droits-autorisations'] ?? null,
        ]);
    }

    /** Ancienne adresse de la page */
    #[Route('/roles', name: 'roles_ancien', methods: ['GET'])]
    public function ancien(): Response
    {
        return $this->redirectToRoute('roles', [], Response::HTTP_MOVED_PERMANENTLY);
    }
}
