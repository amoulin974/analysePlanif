#!/bin/sh
# Mise à jour du site sur le serveur, par SSH ou par le terminal de cPanel (o2switch) :
#   cd ~/www/analyse && sh outils/deployer.sh
# Première fois : git clone https://github.com/amoulin974/analysePlanif.git ~/www/analyse,
# puis créer .env.local d'après env.serveur.exemple, puis lancer ce script.
set -e
cd "$(dirname "$0")/.."
git pull --ff-only
APP_ENV=prod composer install --no-dev --optimize-autoloader --no-interaction
php bin/console cache:clear --env=prod
php bin/console doctrine:schema:update --force --env=prod
php bin/console app:import --env=prod
echo "Site à jour : $(git log -1 --format='%h %s')"
