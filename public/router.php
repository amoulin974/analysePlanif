<?php

// Routeur du serveur PHP intégré (php -S) : sans lui, une adresse contenant un point
// (ex. /tache/3.5) est prise pour un fichier et renvoie une erreur 404 sans passer par Symfony.
$chemin = __DIR__.parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (is_file($chemin)) {
    return false; // fichier statique (CSS, polices…) servi tel quel
}
$_SERVER['SCRIPT_FILENAME'] = __DIR__.'/index.php';
$_SERVER['SCRIPT_NAME'] = '/index.php';
require __DIR__.'/index.php';
