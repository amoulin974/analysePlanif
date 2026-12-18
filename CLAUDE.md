# Analyse de La planif v2

Site Symfony 7.4 + SQLite qui présente l'analyse de La planif v2, l'outil de planification des enseignements et de suivi des services du Département Informatique de l'IUT de Bayonne Pays Basque. **Dépôt public.**

## Règles à respecter dans tout le dépôt

- Écrire en français. Espace insécable (U+00A0) avant `: ; ? ! »` et après `«` dans tout texte rédigé (JSON, templates, documents).
- Rien de privé : aucun nom de collègue (noms fictifs dans les wireframes), aucun secret (`.env.local`, mots de passe, adresses de flux), aucune mention des failles de sécurité de l'ancienne version (v1).
- Le contenu de l'analyse se modifie dans `data/import/analyse.json`, jamais en base ; puis `php bin/console app:import`. Remarques et validations des cas d'utilisation vivent en base (pas dans le JSON) et survivent à l'import.
- Le site tourne dans un sous-dossier en production : liens par `path()`, fichiers par `{{ app.request.basePath }}/…`, jamais d'adresse commençant par `/` écrite en dur.
- Couleurs et styles : variables `--pl-*` de la charte (`public/charte/charte-planif.css`) ; une information n'est jamais portée par la seule couleur (icône, texte ou forme en plus).

## Commandes

```
docker compose up                                                  # site sur http://localhost:8081
docker compose exec app php bin/console doctrine:schema:update --force   # après une modification d'entité
docker compose exec app php bin/console app:import                 # après une modification du JSON
```

## Documentation à lire selon la tâche

- `docs/projet.md` : contexte, organisation de l'analyse, structure de `analyse.json`, pages et code du site.
- `docs/wireframe-liste-modules.md`, `docs/wireframe-promotion.md` : liste des modules et page d'une promotion (découpages en groupes, identifiants Hyperplanning).
- `docs/wireframe-module.md` : écran de saisie d'un module (`/wireframes/module`) et décisions d'ergonomie à respecter.
- `docs/deploiement.md` : production (o2switch), comptes, mise à jour du site.
- `data/charte/charte-planif.md` : charte graphique.
- `data/wireframes/test-module.json` : inventaire des fonctionnalités de l'écran d'un module et test d'ergonomie (page `/wireframes/test-ergonomie`).
