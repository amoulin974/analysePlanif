<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/** Wireframes cliquables des écrans de la v2 (données fictives) */
class WireframeController extends AbstractController
{
    #[Route('/wireframes', name: 'wireframes', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('wireframe/index.html.twig');
    }

    #[Route('/wireframes/module', name: 'wireframe_module', methods: ['GET'])]
    public function module(): Response
    {
        return $this->render('wireframe/module.html.twig');
    }

    #[Route('/wireframes/liste-modules', name: 'wireframe_liste-modules', methods: ['GET'])]
    public function listeModules(): Response
    {
        return $this->render('wireframe/liste-modules.html.twig');
    }

    #[Route('/wireframes/promotion', name: 'wireframe_promotion', methods: ['GET'])]
    public function promotion(): Response
    {
        return $this->render('wireframe/promotion.html.twig');
    }

    /** Protocole du test d'ergonomie et inventaire des fonctionnalités de l'écran d'un module */
    /** Administration › Formations, et Promotions (UC-13, UC-14, UC-15). */
    #[Route('/wireframes/formations', name: 'wireframe_formations', methods: ['GET'])]
    public function formations(): Response
    {
        return $this->render('wireframe/formations.html.twig');
    }

    /** Services › Enseignants d'une formation (UC-17). */
    #[Route('/wireframes/enseignants', name: 'wireframe_enseignants', methods: ['GET'])]
    public function enseignants(): Response
    {
        return $this->render('wireframe/enseignants.html.twig');
    }

    /** Remplir une maquette, étape par étape (UC-33, UC-20, UC-3). */
    #[Route('/wireframes/maquette', name: 'wireframe_maquette', methods: ['GET'])]
    public function maquette(): Response
    {
        return $this->render('wireframe/maquette.html.twig');
    }

    /** Administration › Gérer les droits : liste des personnes (UC-1, étape 1). */
    #[Route('/wireframes/personnes', name: 'wireframe_personnes', methods: ['GET'])]
    public function personnes(): Response
    {
        return $this->render('wireframe/personnes.html.twig');
    }

    #[Route('/wireframes/personne', name: 'wireframe_personne', methods: ['GET'])]
    public function personne(): Response
    {
        return $this->render('wireframe/personne.html.twig');
    }

    #[Route('/wireframes/acces', name: 'wireframe_acces', methods: ['GET'])]
    public function acces(): Response
    {
        return $this->render('wireframe/acces.html.twig');
    }

    /** Menu principal (22/12/2026) ; ?page= donne une page encore à concevoir, pour voir le menu sur chacune de ses entrées. */
    #[Route('/wireframes/menu', name: 'wireframe_menu', methods: ['GET'])]
    public function menu(Request $request): Response
    {
        $page = preg_replace('/[^a-z-]/', '', (string) $request->query->get('page', 'tableau'));

        return $this->render('wireframe/menu.html.twig', ['page' => $page ?: 'tableau']);
    }

    #[Route('/wireframes/test-ergonomie', name: 'wireframe_test', methods: ['GET'])]
    public function test(): Response
    {
        $fichier = $this->getParameter('kernel.project_dir') . '/data/wireframes/test-module.json';
        $donnees = json_decode((string) file_get_contents($fichier), true, 512, JSON_THROW_ON_ERROR);
        $parFonction = [];
        foreach ($donnees['taches'] as $tache) {
            foreach ($tache['fonctions'] as $fonction) {
                $parFonction[$fonction][] = $tache['num'];
            }
        }
        $noms = [];
        foreach ($donnees['groupes'] as $groupe) {
            foreach ($groupe['fonctions'] as $fonction) {
                $noms[$fonction['id']] = $fonction['nom'];
            }
        }

        return $this->render('wireframe/test.html.twig', ['d' => $donnees, 'parFonction' => $parFonction, 'noms' => $noms]);
    }
}
