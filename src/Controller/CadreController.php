<?php

namespace App\Controller;

use App\Entity\Action;
use App\Entity\Objectif;
use App\Entity\Texte;
use App\Enum\ColonneAction;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class CadreController extends AbstractController
{
    #[Route('/cadre', name: 'cadre')]
    public function index(EntityManagerInterface $em): Response
    {
        $actions = $em->getRepository(Action::class);
        // les compteurs du périmètre sont calculés : ils restent justes quand la story map change
        $compte = [];
        foreach (ColonneAction::cases() as $c) {
            $compte[$c->value] = $actions->count(['colonne' => $c]);
        }

        return $this->render('cadre/index.html.twig', [
            'objectifs' => $em->getRepository(Objectif::class)->findBy([], ['ordre' => 'ASC']),
            'textes' => self::textes($em),
            'compte' => $compte,
            'total' => array_sum($compte),
            'plusTard' => $actions->findBy(['colonne' => ColonneAction::PLUS_TARD], ['code' => 'ASC']),
        ]);
    }

    /** @return array<string, string> clé => contenu markdown */
    public static function textes(EntityManagerInterface $em): array
    {
        $textes = [];
        foreach ($em->getRepository(Texte::class)->findAll() as $t) {
            $textes[$t->getCle()] = $t->getContenu();
        }

        return $textes;
    }
}
