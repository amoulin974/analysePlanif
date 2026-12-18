# Déploiement

Production : hébergement mutualisé o2switch (Apache, PHP 8.4, SQLite), site dans un sous-dossier de gestscol.fr. Le dépôt est cloné dans le dossier du site ; le `.htaccess` racine fait passer toutes les requêtes par `public/`.

## Mise à jour du site

Après un `git push` : sur le serveur (SSH ou terminal de cPanel), dans le dossier du site, `sh outils/deployer.sh` (récupère la version, installe les dépendances, vide le cache, met la base à jour, importe l'analyse). Remarques et validations sont conservées dans `data/analyse.sqlite`, qui n'est jamais dans le dépôt.

## Sans SSH (réseau qui bloque le port 22)

Avec le compte `admin`, ouvrir `/admin/mise-a-jour` (en production : `https://gestscol.fr/adminPlanif/admin/mise-a-jour`) puis « Mettre le site à jour depuis GitHub ». La page fait la même chose que `deployer.sh`, en deux requêtes enchaînées : `git pull --ff-only`, `composer install --no-dev` seulement si `composer.lock` a changé (composer cherché dans `~/bin`), écriture du fichier `VERSION` (le cache de la version précédente est mis de côté par `public/index.php`), puis mise à jour de la base et import de l'analyse. Conditions : le site est un clone git dont l'origine est en HTTPS, et l'hébergement autorise `proc_open` (c'est le cas chez o2switch). En cas d'échec, la page affiche la sortie des commandes.

## Configuration du serveur

`.env.local` (modèle : `env.serveur.exemple`) : `APP_ENV=prod`, `APP_SECRET`, `APP_CHEMIN` (sous-dossier du site, utilisé par `public/index.php` pour construire les liens), `DATABASE_URL` SQLite, et les mots de passe hachés des comptes.

## Accès

En production tout le site est protégé (authentification HTTP, `config/packages/security.yaml`) : compte `relecteur` (lecture, remarques, validations) et compte `admin` (en plus `/admin/mise-a-jour`). Hachage : `php bin/console security:hash-password`. En local, pas de protection.

## Sans ligne de commande

Solution de secours : `outils/deploiement.yml` (action GitHub, dépôt FTP, à placer dans `.github/workflows/`), puis `/admin/mise-a-jour` avec le compte `admin`. Le fichier `VERSION` écrit par l'action fait vider le cache de la version précédente.
