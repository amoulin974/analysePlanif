---
name: iteration
description: Fait le point sur une itération de La planif v2 à partir de data/import/analyse.json : actions, cas d'utilisation, données, questions ouvertes et maquettes ; signale les manques et propose la suite. Lecture seule. À utiliser pour savoir où en est une itération ou quoi faire ensuite.
argument-hint: <numéro d'itération>
---
Tu fais le point sur l'itération $ARGUMENTS de l'analyse de La planif v2. Tu ne modifies aucun fichier du dépôt.

## 1. Lire

- `docs/projet.md` : organisation de l'analyse et structure de `data/import/analyse.json`.
- Si l'itération a un écran : `docs/wireframe-*.md` et `templates/wireframe/`.
- Les remarques et validations des cas sont en base : exporte-les par `docker compose exec app php bin/console app:export-revue` (ou `php bin/console app:export-revue` si Docker ne tourne pas), puis lis `data/export/revue.json`, dossier hors dépôt ; si l'export échoue, dis-le et continue. Retiens : les remarques et validations des cas concernés.

## 2. Extraire

`analyse.json` est gros : extrais ce qu'il faut avec un court script Python en lecture seule (`python -X utf8 -c "…"`), plutôt que de lire le fichier en entier.

- L'itération : nom et objectif.
- Ses actions (champ `iteration`), groupées par tâche, avec `colonne` et `pictos`.
- Les cas d'utilisation dont au moins une action est dans l'itération.
- Les données dont au moins une action est dans l'itération.
- Les questions dont au moins une action est dans l'itération, les ouvertes d'abord, avec leur destinataire.
- Les exigences citées dans le texte `v2` de ces actions (T1…, R1…, NF1…).

## 3. Repérer les manques

- Action sans cas d'utilisation qui la couvre.
- Cas dont un champ est vide (acteurs, déclencheur, préconditions, scénario, variantes, résultat) ou qui cite une action d'une autre itération sans le dire.
- Action qui saisit ou affiche une information, sans donnée dans le dictionnaire ; donnée liée à aucune action.
- Question ouverte qui bloque un cas ou une maquette de l'itération.
- Action en colonne `plus-tard` rattachée à l'itération ; picto `echange` sans question correspondante.
- Écran de l'itération sans maquette, ou maquette sans document de décisions `docs/wireframe-<écran>.md`. Les écrans sont nommés dans l'objectif de l'itération et se déduisent des tâches de ses actions : compare-les à `templates/wireframe/`.
- Remarques des relecteurs non traitées.

## 4. Répondre

En français, avec une espace insécable avant `: ; ? ! »` et après `«`. Court : 400 mots au plus, hors tableau.

1. Où en est l'itération, en trois lignes.
2. Un tableau d'avancement : actions, cas (dont validés), données, questions ouvertes, maquettes.
3. Les manques, du plus bloquant au moins bloquant, avec les codes concernés.
4. Les questions à trancher en priorité, regroupées par destinataire.
5. De 3 à 5 prochaines étapes, chacune avec le skill à lancer, par exemple `/cas UC-4`, `/trancher …` ou `/maquette module`.

Termine en demandant quelle étape lancer. Si l'humain choisit une maquette, lance toi-même le skill `maquette` avec l'écran, les cas et les actions concernés, par exemple `liste-modules UC-34 (3.1.1)` : il proposera son plan avant de construire. Les skills `/cas` et `/trancher` ne se lancent que par l'humain : donne-lui la commande à taper.
