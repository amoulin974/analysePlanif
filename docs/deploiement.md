# Déploiement

Production : hébergement mutualisé o2switch (Apache, PHP 8.4, SQLite), site dans un sous-dossier de gestscol.fr. Le dépôt est cloné dans le dossier du site ; le `.htaccess` racine fait passer toutes les requêtes par `public/`.

## Mise à jour du site

Après un `git push` : sur le serveur (SSH ou terminal de cPanel), dans le dossier du site, `sh outils/deployer.sh` (récupère la version, installe les dépendances, vide le cache, met la base à jour, importe l'analyse). Remarques et validations sont conservées dans `data/analyse.sqlite`, qui n'est jamais dans le dépôt.

## Configuration du serveur

`.env.local` (modèle : `env.serveur.exemple`) : `APP_ENV=prod`, `APP_SECRET`, `APP_CHEMIN` (sous-dossier du site, utilisé par `public/index.php` pour construire les liens), `DATABASE_URL` SQLite, et les mots de passe hachés des comptes.

## Accès

En production tout le site est protégé (authentification HTTP, `config/packages/security.yaml`) : compte `relecteur` (lecture, remarques, validations) et compte `admin` (en plus `/admin/mise-a-jour`). Hachage : `php bin/console security:hash-password`. En local, pas de protection.

## Sans ligne de commande

Solution de secours : `outils/deploiement.yml` (action GitHub, dépôt FTP, à placer dans `.github/workflows/`), puis `/admin/mise-a-jour` avec le compte `admin`. Le fichier `VERSION` écrit par l'action fait vider le cache de la version précédente.
