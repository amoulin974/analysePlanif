# Analyse de La planif v2

Site de consultation de l'analyse de **La planif v2**, l'outil de planification des enseignements et de suivi des services du Département Informatique de l'IUT de Bayonne Pays Basque : story map, tâches et actions, cas d'utilisation, exigences, droits et rôles, wireframes, charte graphique, questions et glossaire.

Le contenu de l'analyse vient d'un seul fichier, `data/import/analyse.json`, importé dans une base SQLite. Les remarques et validations des cas d'utilisation sont saisies sur le site et conservées à chaque import ; elles ne sont pas dans le dépôt.

Symfony 7.4 (LTS), PHP 8.2 ou plus, SQLite.

## En local, avec Docker

```
docker compose build
docker compose up
docker compose exec app php bin/console doctrine:schema:update --force
docker compose exec app php bin/console app:import
```

Le site répond sur http://localhost:8081. Après une modification de `data/import/analyse.json`, relancer `app:import` ; après une modification des entités, `doctrine:schema:update --force` d'abord.

En local, le site n'est pas protégé. En production, il l'est par mot de passe (voir ci-dessous).

## En production, sur un hébergement mutualisé (Apache, PHP, FTP)

Le site est déposé tel quel dans un dossier du serveur (ex. `www/analyse`) : le `.htaccess` à la racine fait passer toutes les requêtes par `public/`, le reste du projet n'est jamais servi.

**Première installation**

1. Hacher deux mots de passe, en local : `docker compose exec app php bin/console security:hash-password`. Le compte `relecteur` lit et fait des remarques ; le compte `admin` peut en plus mettre le site à jour.
2. Créer sur le serveur, à la racine du site, un fichier `.env.local` d'après `env.serveur.exemple` (secret, chemin `/analyse`, mots de passe hachés).
3. Déposer les fichiers : action GitHub « Déploiement » (lancée à la main ; le fichier est dans `outils/deploiement.yml`, à placer dans `.github/workflows/`, avec les secrets FTP qu'il indique), ou FTP à la main après `composer install --no-dev --optimize-autoloader` ; dans ce cas, changer le contenu du fichier `VERSION` à chaque dépôt.
4. Rendre `var/` et `data/` inscriptibles par le serveur web.
5. Ouvrir `/analyse/admin/mise-a-jour` avec le compte `admin` et cliquer « Mettre à jour la base et importer l'analyse ».

**Mises à jour suivantes** : étapes 3 et 5. Le fichier `.env.local` et la base (`data/analyse.sqlite`) restent sur le serveur.

**Avec un accès SSH ou le terminal de cPanel** (cas d'o2switch), plus simple : cloner le dépôt dans le dossier du site (`git clone https://github.com/amoulin974/analysePlanif.git ~/www/analyse`), créer `.env.local` (étapes 1 et 2), puis lancer `sh outils/deployer.sh` à chaque mise à jour : il récupère la dernière version, installe les dépendances, vide le cache, met la base à jour et importe l'analyse. Le fichier `VERSION` et la page de mise à jour ne servent alors plus.
