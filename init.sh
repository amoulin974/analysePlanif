#!/bin/sh
# Création du squelette Symfony, à lancer une seule fois :
#   docker compose run --rm app sh init.sh
set -e
if [ -f composer.json ]; then
  echo "Le projet existe déjà (composer.json présent) : rien à faire."
  exit 0
fi
composer create-project symfony/skeleton:"7.4.*" /tmp/squelette --no-interaction
# on recopie le squelette dans /app sans écraser ce qui existe déjà (Dockerfile, README…)
cp -rn /tmp/squelette/. /app/
cd /app
# pas de fichiers Docker ajoutés par les recettes Flex : on a déjà les nôtres
composer config extra.symfony.docker false
composer require --no-interaction symfony/twig-bundle symfony/orm-pack easycorp/easyadmin-bundle league/commonmark twig/markdown-extra twig/extra-bundle
composer require --dev --no-interaction symfony/maker-bundle
# base SQLite dans data/ (versionnée sous forme d'export SQL, pas en binaire)
echo 'DATABASE_URL="sqlite:///%kernel.project_dir%/data/analyse.sqlite"' > .env.local
echo "Squelette prêt. Lancez : docker compose up"
