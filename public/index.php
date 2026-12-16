<?php

use App\Kernel;

require_once dirname(__DIR__).'/vendor/autoload_runtime.php';

return static function (array $context) {
    // Site installé dans un sous-dossier (ex. https://exemple.fr/analyse) dont le .htaccess renvoie tout vers public/ :
    // Symfony doit connaître ce chemin pour construire ses liens. APP_CHEMIN est défini dans .env.local sur le serveur.
    if (!empty($context['APP_CHEMIN'])) {
        $_SERVER['SCRIPT_NAME'] = $_SERVER['PHP_SELF'] = rtrim($context['APP_CHEMIN'], '/').'/index.php';
    }

    // Hébergement sans ligne de commande : à chaque nouvelle version déposée (fichier VERSION),
    // le cache de la version précédente est mis de côté pour être reconstruit ; la page /admin/mise-a-jour le supprime.
    $racine = dirname(__DIR__);
    $version = @file_get_contents($racine.'/VERSION');
    $cache = $racine.'/var/cache/'.$context['APP_ENV'];
    if (false !== $version && is_dir($cache) && @file_get_contents($cache.'/.version') !== $version) {
        @rename($cache, $cache.'_ancien_'.bin2hex(random_bytes(4)));
    }
    if (false !== $version && !is_file($cache.'/.version')) {
        @mkdir($cache, 0775, true);
        @file_put_contents($cache.'/.version', $version);
    }

    return new Kernel($context['APP_ENV'], (bool) $context['APP_DEBUG']);
};
