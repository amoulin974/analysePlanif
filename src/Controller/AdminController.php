<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Console\Application;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Console\Input\ArrayInput;
use Symfony\Component\Console\Output\BufferedOutput;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Routing\Attribute\Route;

/**
 * Mise à jour du site sur un hébergement sans ligne de commande (FTP seulement) :
 * met le schéma de la base à jour puis importe data/import/analyse.json,
 * comme `doctrine:schema:update --force` et `app:import` en local.
 * Les remarques et validations sont conservées par l'import.
 * En production, la page est réservée au compte admin (config/packages/security.yaml).
 */
class AdminController extends AbstractController
{
    #[Route('/admin/mise-a-jour', name: 'admin_mise_a_jour', methods: ['GET', 'POST'])]
    public function miseAJour(Request $request, KernelInterface $kernel): Response
    {
        $sortie = null;
        $reussi = null;
        if ($request->isMethod('POST')) {
            if (!$this->isCsrfTokenValid('admin', (string) $request->request->get('_jeton'))) {
                throw $this->createAccessDeniedException('Jeton de formulaire invalide : rechargez la page et recommencez.');
            }
            $console = new Application($kernel);
            $console->setAutoExit(false);
            $tampon = new BufferedOutput();
            $reussi = 0 === $console->run(new ArrayInput(['command' => 'doctrine:schema:update', '--force' => true, '--no-interaction' => true]), $tampon)
                && 0 === $console->run(new ArrayInput(['command' => 'app:import', '--no-interaction' => true]), $tampon);
            $sortie = $tampon->fetch();
            $this->purgerAnciensCaches($kernel);
        }

        $json = $kernel->getProjectDir() . '/data/import/analyse.json';
        $version = @file_get_contents($kernel->getProjectDir() . '/VERSION');

        return $this->render('admin/mise_a_jour.html.twig', [
            'sortie' => $sortie,
            'reussi' => $reussi,
            'json_modifie' => is_file($json) ? (new \DateTimeImmutable())->setTimestamp(filemtime($json)) : null,
            'version' => $version !== false ? trim($version) : null,
        ]);
    }

    /** public/index.php met de côté le cache d'une version précédente (var/cache/prod_*) : on le supprime ici */
    private function purgerAnciensCaches(KernelInterface $kernel): void
    {
        $fs = new Filesystem();
        foreach (glob($kernel->getProjectDir() . '/var/cache/' . $kernel->getEnvironment() . '_ancien_*', GLOB_ONLYDIR) ?: [] as $dossier) {
            try {
                $fs->remove($dossier);
            } catch (\Throwable) {
                // un fichier encore ouvert : le dossier partira à la prochaine mise à jour
            }
        }
    }
}
