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
 * Mise à jour du site depuis un navigateur, sans SSH (réseau qui bloque le port 22, hébergement sans ligne de commande).
 *
 * Deux étapes, dans deux requêtes, pour que la seconde tourne avec le code qui vient d'arriver :
 *  1. « recuperer » : git pull --ff-only, composer install si composer.lock a changé, puis écriture du fichier VERSION ;
 *     public/index.php met alors de côté le cache de la version précédente à la requête suivante ;
 *  2. « base » : doctrine:schema:update --force puis app:import, comme outils/deployer.sh.
 * Les remarques et validations sont conservées par l'import.
 * En production, la page est réservée au compte admin (config/packages/security.yaml) et protégée par un jeton CSRF.
 */
class AdminController extends AbstractController
{
    #[Route('/admin/mise-a-jour', name: 'admin_mise_a_jour', methods: ['GET', 'POST'])]
    public function miseAJour(Request $request, KernelInterface $kernel): Response
    {
        $racine = $kernel->getProjectDir();
        $sortie = null;
        $reussi = null;
        $etape = null;
        $suite = false; // enchaîner automatiquement sur l'étape « base »

        if ($request->isMethod('POST')) {
            if (!$this->isCsrfTokenValid('admin', (string) $request->request->get('_jeton'))) {
                throw $this->createAccessDeniedException('Jeton de formulaire invalide : rechargez la page et recommencez.');
            }
            $etape = (string) $request->request->get('etape', 'base');
            if ('recuperer' === $etape) {
                [$reussi, $sortie] = $this->recuperer($racine);
                $suite = $reussi;
            } else {
                $console = new Application($kernel);
                $console->setAutoExit(false);
                $tampon = new BufferedOutput();
                $reussi = 0 === $console->run(new ArrayInput(['command' => 'doctrine:schema:update', '--force' => true, '--no-interaction' => true]), $tampon)
                    && 0 === $console->run(new ArrayInput(['command' => 'app:import', '--no-interaction' => true]), $tampon);
                $sortie = $tampon->fetch();
                $this->purgerAnciensCaches($kernel);
            }
        }

        $json = $racine . '/data/import/analyse.json';
        $version = @file_get_contents($racine . '/VERSION');

        return $this->render('admin/mise_a_jour.html.twig', [
            'sortie' => $sortie,
            'reussi' => $reussi,
            'etape' => $etape,
            'suite' => $suite,
            'git' => is_dir($racine . '/.git') && function_exists('proc_open'),
            'json_modifie' => is_file($json) ? (new \DateTimeImmutable())->setTimestamp(filemtime($json)) : null,
            'version' => $version !== false ? trim($version) : null,
        ]);
    }

    /** @return array{0: bool, 1: string} */
    private function recuperer(string $racine): array
    {
        if (!function_exists('proc_open')) {
            return [false, "L'hébergement n'autorise pas l'exécution de commandes (proc_open) : passez par SSH ou par le terminal de cPanel."];
        }
        if (!is_dir($racine . '/.git')) {
            return [false, "Le site n'est pas un clone git : passez par l'action GitHub de secours (outils/deploiement.yml)."];
        }
        @set_time_limit(600);
        $journal = '';
        $lock = $racine . '/composer.lock';
        $avant = is_file($lock) ? md5_file($lock) : null;

        [$ok, $txt] = $this->executer(['git', 'pull', '--ff-only'], $racine);
        $journal .= "$ git pull --ff-only\n" . $txt;
        if (!$ok) {
            return [false, $journal];
        }

        if ((is_file($lock) ? md5_file($lock) : null) !== $avant) {
            $composer = $this->trouverComposer();
            if (null === $composer) {
                return [false, $journal . "\ncomposer.lock a changé mais composer est introuvable sur le serveur : lancez « composer install --no-dev » par SSH."];
            }
            [$ok, $txt] = $this->executer(['php', $composer, 'install', '--no-dev', '--optimize-autoloader', '--no-interaction'], $racine, ['APP_ENV' => 'prod']);
            $journal .= "\n$ composer install --no-dev --optimize-autoloader\n" . $txt;
            if (!$ok) {
                return [false, $journal];
            }
        } else {
            $journal .= "\nDépendances inchangées : composer n'est pas relancé.\n";
        }

        [, $commit] = $this->executer(['git', 'log', '-1', '--format=%h %s'], $racine);
        // le cache de la version précédente sera mis de côté par public/index.php à la prochaine requête
        file_put_contents($racine . '/VERSION', trim($commit) . "\n");
        $journal .= "\nVersion récupérée : " . trim($commit) . "\n";

        return [true, $journal];
    }

    /** @return array{0: bool, 1: string} */
    private function executer(array $commande, string $dossier, array $env = []): array
    {
        $maison = getenv('HOME') ?: (function_exists('posix_getpwuid') ? (posix_getpwuid(posix_geteuid())['dir'] ?? null) : null) ?: dirname($dossier);
        $env += ['HOME' => $maison, 'PATH' => getenv('PATH') ?: '/usr/local/bin:/usr/bin:/bin', 'COMPOSER_HOME' => $maison . '/.composer', 'GIT_TERMINAL_PROMPT' => '0'];
        $p = proc_open($commande, [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $tubes, $dossier, $env);
        if (!\is_resource($p)) {
            return [false, 'Impossible de lancer : ' . implode(' ', $commande) . "\n"];
        }
        $sortie = stream_get_contents($tubes[1]) . stream_get_contents($tubes[2]);
        fclose($tubes[1]);
        fclose($tubes[2]);

        return [0 === proc_close($p), $sortie];
    }

    private function trouverComposer(): ?string
    {
        $maison = getenv('HOME') ?: (function_exists('posix_getpwuid') ? (posix_getpwuid(posix_geteuid())['dir'] ?? '') : '');
        foreach ([$maison . '/bin/composer', $maison . '/bin/composer.phar', '/usr/local/bin/composer', '/usr/bin/composer'] as $chemin) {
            if ($chemin && is_file($chemin)) {
                return $chemin;
            }
        }

        return null;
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
