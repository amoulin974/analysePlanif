<?php

namespace App\Controller;

use App\Entity\Terme;
use App\Service\Ancre;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class GlossaireController extends AbstractController
{
    #[Route('/glossaire', name: 'glossaire')]
    public function index(EntityManagerInterface $em): Response
    {
        $termes = $em->getRepository(Terme::class)->findAll();
        // tri alphabétique à la française (accents ignorés)
        $collator = new \Collator('fr_FR');
        usort($termes, fn (Terme $a, Terme $b) => $collator->compare($a->getTerme(), $b->getTerme()));

        // regroupement par initiale, sans accent
        $parLettre = [];
        foreach ($termes as $t) {
            $lettre = strtoupper(substr(Ancre::de($t->getTerme()), 0, 1));
            $parLettre[$lettre][] = ['terme' => $t, 'ancre' => Ancre::de($t->getTerme())];
        }

        return $this->render('glossaire/index.html.twig', ['parLettre' => $parLettre, 'total' => count($termes)]);
    }
}
