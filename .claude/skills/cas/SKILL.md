---
name: cas
description: Rédige ou complète un cas d'utilisation (UC-n) de La planif v2 dans data/import/analyse.json, à partir de ses actions, des questions et des remarques des relecteurs. Montre le projet de texte et attend l'accord avant d'écrire.
argument-hint: <UC-n | code d'action | nouveau : description>
disable-model-invocation: true
---
Tu rédiges ou complètes un cas d'utilisation de l'analyse de La planif v2 : $ARGUMENTS

## 1. Lire

- `docs/projet.md` : organisation de l'analyse (droits sans rôles qui donnent des droits, codes d'action stables) et structure de `data/import/analyse.json`.
- Dans `analyse.json`, avec un court script Python en lecture seule (`python -X utf8 -c "…"`) :
  - le cas, s'il existe ; sinon les cas qui citent la même action ;
  - chacune de ses actions : `v1`, `v2` (règles datées), `colonne`, `droit`, `roles`, `iteration` ;
  - les questions liées à ces actions, les données liées, les exigences citées ;
  - deux cas voisins déjà rédigés, pour garder le même style.
- Si l'écran du cas a une maquette : `docs/wireframe-<écran>.md`.

## 2. Vérifier la validation et les remarques

Le cas a pu être validé par un relecteur, et des remarques ont pu être faites sur le site : elles sont en base, pas dans le JSON. Exporte-les :

```
docker compose exec app php bin/console app:export-revue
```

ou, si Docker ne tourne pas, `php bin/console app:export-revue`. Lis ensuite `data/export/revue.json`. Si aucun des deux ne marche, dis-le et continue.

- Si le cas est validé, préviens que toute modification le fera passer en « modifié depuis la validation ».
- Tiens compte de ses remarques, et dis lesquelles ton projet traite.

## 3. Rédiger le projet

Champs : `acteurs`, `declencheur`, `preconditions`, `scenario`, `variantes`, `resultat`, `actions`.

- Les acteurs se définissent par leurs droits (domaine, niveau, périmètre), pas par un rôle.
- Le scénario est une liste numérotée (`1. …`) ; chaque pas cite entre parenthèses le code de l'action qu'il réalise, par exemple `(3.4.2)`. Les variantes sont une liste à tirets.
- Les préconditions citent les actions ou cas dont elles dépendent.
- N'invente aucune règle. Si un point n'est pas décidé, ne le tranche pas : propose une question (texte, destinataire, `statut` `ouverte`, `actions`) et écris dans le cas ce qui est certain.
- Nouveau cas : code `UC-` suivi du plus grand numéro existant plus un. Ne renumérote jamais un cas.
- Écris en français, avec une espace insécable (U+00A0) avant `: ; ? ! »` et après `«`.

Montre le projet champ par champ (et pour une modification, ce qui change), les questions proposées et les hypothèses faites. **Attends l'accord avant d'écrire.**

## 4. Écrire et vérifier

1. Modifie `data/import/analyse.json` par des remplacements ciblés, jamais en réécrivant tout le fichier.
2. Vérifie que le JSON est valide : `python -X utf8 -c "import json; json.load(open('data/import/analyse.json', encoding='utf-8'))"`.
3. Importe : `docker compose exec app php bin/console app:import`, ou `php bin/console app:import` si Docker ne tourne pas. Si aucun des deux ne marche, dis-le.
4. Si le cas change ce qu'un écran doit faire, signale les maquettes et les documents `docs/wireframe-*.md` à reprendre.

Termine par un compte rendu de 3 à 6 lignes : ce qui a été écrit, les questions ajoutées, ce qui reste à trancher. Ne fais pas de commit.
