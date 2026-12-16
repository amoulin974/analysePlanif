---
name: maquette
description: Construit ou fait évoluer un wireframe cliquable de La planif v2 (templates/wireframe), le fait relire en parallèle par les agents ergonome et webdesigner, applique les recommandations retenues et consigne les décisions dans docs/wireframe-<écran>.md.
argument-hint: <écran | UC-n> [ce qu'il faut créer ou changer]
---
Tu construis ou fais évoluer un wireframe de La planif v2 : $ARGUMENTS

Un wireframe avance par petites étapes : une évolution à la fois, relue, puis décidée.

## 1. Lire

- `docs/wireframe-<écran>.md` s'il existe : les décisions déjà prises. Tu les respectes ; pour en changer une, tu le dis et tu demandes l'accord.
- `data/charte/charte-planif.md` et `public/charte/charte-planif.css` (variables `--pl-*`).
- Les cas d'utilisation et les actions que l'écran réalise, dans `data/import/analyse.json` (court script Python en lecture seule), avec les questions ouvertes qui les touchent.
- Les fichiers actuels de l'écran, et `templates/wireframe/module.html.twig` comme modèle de structure.
- `data/wireframes/test-<écran>.json` s'il existe : l'inventaire des fonctionnalités.

## 2. Proposer le plan

Avant de coder, décris en quelques lignes : ce que tu vas construire ou changer, les cas et actions que cela illustre, les décisions existantes touchées, les questions ouvertes que la maquette devra montrer sans les trancher (par exemple sous forme de variante dans la zone « Simuler »). **Attends l'accord** pour un nouvel écran ou pour un changement qui contredit une décision.

## 3. Construire

- Nouvel écran : `templates/wireframe/<écran>.html.twig` (qui étend `base.html.twig`, comme `module.html.twig`), `public/css/wireframe-<écran>.css`, une route `/wireframes/<écran>` nommée `wireframe_<écran>` dans `src/Controller/WireframeController.php`, et un lien dans `templates/wireframe/index.html.twig`.
- Couleurs et styles uniquement par les variables `--pl-*` ; une information n'est jamais portée par la seule couleur.
- Liens par `path()`, fichiers par `{{ app.request.basePath }}/…`, jamais d'adresse commençant par `/` en dur.
- Données fictives, noms fictifs ; rien n'est enregistré. Texte en français, avec une espace insécable (U+00A0) avant `: ; ? ! »` et après `«`.
- Vérifie : `php bin/console lint:twig templates/wireframe` (ou via `docker compose exec app`), puis que la page répond sur le site local si Docker tourne.

## 4. Faire relire

Lance **en parallèle, dans le même message**, les agents `ergonome` et `webdesigner`. Donne à chacun : l'écran et son adresse, les fichiers, les cas et actions concernés, ce qui vient de changer et ce sur quoi tu veux leur avis.

Présente ensuite une synthèse : points sur lesquels ils s'accordent, désaccords, puis la liste numérotée des recommandations par priorité, chacune avec son coût et l'agent qui la porte. Distingue ce qui touche le wireframe de ce qui ferait évoluer la charte. **Demande lesquelles appliquer** ; n'applique rien d'autre.

## 5. Appliquer et consigner

1. Applique les recommandations retenues, puis vérifie à nouveau (étape 3).
2. Mets à jour `docs/wireframe-<écran>.md` (crée-le sur le modèle de `docs/wireframe-module.md`) : les décisions à garder, et pour celles du responsable, qu'elles viennent de lui.
3. Si l'écran change ce que font les cas ou les actions, propose les modifications de `analyse.json` (ou le skill `/cas`) ; si un inventaire `data/wireframes/test-<écran>.json` existe, mets-le à jour.
4. Si une recommandation retenue touche la charte, signale-la : la charte ne se modifie que sur demande explicite.

Termine par un compte rendu de 3 à 6 lignes : ce qui a changé, les décisions consignées, ce qui reste à décider. Ne fais pas de commit.
