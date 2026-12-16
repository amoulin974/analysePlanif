<?php

namespace App\Controller;

use App\Entity\Exigence;
use App\Enum\CategorieExigence;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ExigenceController extends AbstractController
{
    #[Route('/exigences', name: 'exigences')]
    public function index(EntityManagerInterface $em): Response
    {
        $parCategorie = [];
        foreach (CategorieExigence::cases() as $c) {
            $parCategorie[$c->value] = ['categorie' => $c, 'exigences' => []];
        }
        foreach ($em->getRepository(Exigence::class)->findBy([], ['ordre' => 'ASC']) as $e) {
            $parCategorie[$e->getCategorie()->value]['exigences'][] = $e;
        }

        return $this->render('exigences/index.html.twig', ['parCategorie' => $parCategorie]);
    }
}
