<?php

namespace App\Controller;

use League\CommonMark\GithubFlavoredMarkdownConverter;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Page « Charte graphique » : le document data/charte/charte-planif.md (tableaux compris)
 * et la palette tirée des jetons data/charte/charte-planif.tokens.json.
 */
class CharteController extends AbstractController
{
    #[Route('/charte', name: 'charte', methods: ['GET'])]
    public function index(Request $request): Response
    {
        $base = $request->getBasePath(); // le site peut vivre dans un sous-dossier (ex. /analyse)
        $dossier = $this->getParameter('kernel.project_dir') . '/data/charte';
        $markdown = file_get_contents($dossier . '/charte-planif.md');
        // le document renvoie à des fichiers par leur nom : on les rend cliquables
        $markdown = str_replace(['`charte-planif.tokens.json`', '`charte-planif.css`', '`demo.html`'],
            ["[`charte-planif.tokens.json`]($base/charte/charte-planif.tokens.json)", "[`charte-planif.css`]($base/charte/charte-planif.css)", "[`demo.html`]($base/charte/demo.html)"], $markdown);
        $html = (new GithubFlavoredMarkdownConverter(['html_input' => 'escape', 'allow_unsafe_links' => false]))
            ->convert($markdown)->getContent();

        $jetons = json_decode(file_get_contents($dossier . '/charte-planif.tokens.json'), true, flags: JSON_THROW_ON_ERROR);
        $couleurs = [];
        foreach ($jetons['couleur'] ?? [] as $cle => $j) {
            if (is_array($j) && isset($j['valeur']) && preg_match('/^#[0-9a-f]{3,8}$/i', $j['valeur'])) {
                $couleurs[] = ['cle' => $cle, 'nom' => $j['nom'] ?? $cle, 'valeur' => $j['valeur'], 'role' => $j['role'] ?? ''];
            }
        }

        return $this->render('charte/index.html.twig', ['contenu' => $html, 'couleurs' => $couleurs]);
    }
}
