---
name: trancher
description: Enregistre la réponse à une question de l'analyse de La planif v2 : question passée en tranchée, règle datée dans les actions concernées, et report dans les cas, données, exigences et glossaire. Sans argument, liste les questions ouvertes.
argument-hint: [extrait de la question] [réponse]
disable-model-invocation: true
---
Tu enregistres une décision dans l'analyse de La planif v2 : $ARGUMENTS

## 1. Trouver la question

Les questions de `data/import/analyse.json` n'ont pas de code : cherche-les par un extrait de leur texte, avec un court script Python en lecture seule (`python -X utf8 -c "…"`).

- Sans argument : liste les questions ouvertes, regroupées par destinataire et numérotées, puis demande laquelle trancher.
- Plusieurs questions correspondent : liste-les et demande laquelle.
- La question est déjà tranchée : montre la réponse enregistrée et demande s'il faut la remplacer.

## 2. Obtenir la réponse

Si la réponse n'est pas dans la demande, demande-la. **N'invente jamais une décision** et ne la déduis pas des autres réponses. Si la réponse est partielle, propose de la découper : une partie tranchée, une nouvelle question pour le reste.

## 3. Mesurer l'effet

- Les actions de la question (champ `actions`).
- Les autres éléments qui parlent du même sujet : cherche les mots clés dans les actions (`v1`, `v2`), les cas, les données (`regle`, `contraintes`), les exigences et le glossaire.
- Les maquettes : `docs/wireframe-*.md` et `data/wireframes/*.json`.

## 4. Proposer, puis écrire

Montre toutes les modifications prévues avant d'écrire :

- La question : `statut` `tranchee`, `reponse` (rédigée, en phrases complètes), `dateDecision` du jour au format `aaaa-mm-jj`.
- Chaque action concernée : à la fin de son texte `v2`, la règle datée « Règle (jj/mm/aaaa) : … ». Si une règle précédente est remplacée, dis-le dans la nouvelle règle plutôt que de l'effacer.
- Les cas concernés (scénario, variantes, préconditions) : préviens qu'un cas validé passera en « modifié depuis la validation ».
- Les données (`regle`, `contraintes`), les exigences (une règle commune à plusieurs actions devient une règle R), le glossaire (nouveau terme ou définition à corriger).
- Les documents de maquette, si la décision change un écran.

Tout texte rédigé est en français, avec une espace insécable (U+00A0) avant `: ; ? ! »` et après `«`. **Attends l'accord**, puis modifie `analyse.json` par des remplacements ciblés, jamais en réécrivant tout le fichier.

## 5. Vérifier

1. JSON valide : `python -X utf8 -c "import json; json.load(open('data/import/analyse.json', encoding='utf-8'))"`.
2. Import : `docker compose exec app php bin/console app:import`, ou `php bin/console app:import` si Docker ne tourne pas. Si aucun des deux ne marche, dis-le.

Termine par un compte rendu de 3 à 6 lignes : la décision, les éléments modifiés (codes), les cas qui perdent leur validation, ce qui reste ouvert. Ne fais pas de commit.
