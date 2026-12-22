# Wireframe : gérer les droits, liste des personnes (`/wireframes/personnes`)

Administration › « Gérer les droits » (UC-1, étape 1 ; 0.3.1, 0.3.2, 0.3.6, 0.2.2, 1.4.1). Itération 2. Fichiers : `templates/wireframe/personnes.html.twig`, `public/css/wireframe-personnes.css` ; composants repris de `public/css/wireframe-liste-modules.css`. La fiche ouverte depuis la liste : `docs/wireframe-personne.md`.

## Décisions du responsable (22/12/2026)

- Les recommandations des relectures de l'ergonome et du webdesigner sont appliquées, y compris la suppression de la colonne « Accès ».
- La création d'une personne (1.4.3) reste à l'itération 3 : pas de bouton « Créer » ici pour l'instant.
- Les comptes locaux sont gardés une fois le CAS actif (vacataires sans compte CAS, dépannage) ; avis demandé à l'ancien développeur.

## Décisions à garder

- **Les droits se modifient sur la fiche, pas dans la liste.** Le nom est un lien, toute la ligne se clique ; la fiche a un fil « Gérer les droits › nom » qui ramène à la liste avec ses filtres.
- **Colonnes** : Personne (nom, identifiant), Modification sur, Lecture sur, Enseigne dans. Largeurs fixes, lignes de 36 px. Pas de colonne « Accès » : seules les exceptions sont signalées à côté du nom (« ⚠ aucun accès », « sans identifiant CAS », « ancienne »).
- **« Droit sur » un périmètre** répond à « qui peut modifier cette formation ? » : droits donnés dessus, au-dessus (« hérité du département Informatique ») ou dedans (« seulement le pôle Données »), triés par modification. Les enseignants qui n'y modifient que leurs modules sont comptés à part (« + 2 personnes modifient seulement leurs modules · Les afficher »). « Enseigne dans » compte alors les modules du périmètre.
- **Lecture comprise dans la modification** : écrite en toutes lettres, pas un tiret.
- **Filtre « Accès »** évalué sur le périmètre choisi ; « aucun accès » et « sans identifiant CAS » désactivés quand un périmètre est choisi (toujours vides).
- **Bouton « Voir les 2 personnes sans accès »** : forme de bouton, garde le tri. Année en préparation : sans ⚠, « Voir les 12 personnes sans droit pour 2027-2028 », car les droits ne sont pas encore reconduits (11.1.2).
- **Sans résultat** : dire quel filtre cache la personne, ou qu'une ancienne personne correspond ; sinon seulement, parler de création.
- **Filtres mémorisés** (0.2.2), et périmètre dans l'adresse : `?perimetre=…&de=tableau` est le lien du tableau de bord d'une formation ; le bandeau « Vous venez du tableau de bord » disparaît avec le filtre.
- **Qui voit la page** : qui a la modification en planification sur au moins un périmètre ; toutes les personnes sont listées, y compris leurs droits hors de son périmètre, sans pouvoir les changer.
- Survol des lignes neutre (`--pl-survol`), aussi dans la liste des modules.

## Évolutions de la charte proposées (non faites, sur demande seulement)

Règle du lien de ligne dans une liste cliquable ; distinction entre pastille d'état et bouton d'alerte ; variable `--pl-tableau-ligne` (36 px) ; fond de page de `.pm` (#eef2f7 en dur) à aligner sur la charte (#f6f7f9).
