# Wireframe « Formations et promotions »

Pages `/wireframes/formations` (Formations › Liste des formations) et `/wireframes/formations?vue=promotions` (Promotions), 23/12/2026, itération 3. Cas UC-13, UC-14 et UC-15 ; actions 1.1.1 à 1.1.3, 1.1.6, 1.2.1 à 1.2.3, 1.2.6, 1.2.8.
Fichiers : `templates/wireframe/formations.html.twig`, `public/js/wireframe-formations.js`, `public/css/wireframe-formations.css`, qui complète `wireframe-enseignants.css`. La page d'une promotion : `docs/wireframe-promotion.md`.

## Décisions du responsable (23/12/2026)

- Un arbre part de la composante : départements, formations, semestres ; un clic montre le détail à côté.
- La largeur de l'arbre et du détail se règle.
- Les semestres ont leur place : dans l'arbre, dans le tableau des promotions et dans la création.
- Une seule promotion par semestre et par étape, même si l'étape réunit initiaux et alternants.
- Les promotions se créent depuis la maquette, avec leurs groupes.
- La maquette ne s'applique jamais automatiquement : on la choisit pour chaque semestre de la formation et pour l'année. Les promotions en héritent ; une exception se règle dans leur menu « … ». Un semestre sans maquette est signalé et ne propose aucune promotion.
- Les deux semestres d'une même année d'études se choisissent séparément, sans alerte : pas de notion d'année d'études dans l'outil, le risque est limité.
- En début d'année, « Reprendre les choix » de l'année précédente, sur demande.
- L'entrée « Promotions » du menu montre toutes les promotions de l'année.

## Décisions à garder

- **Détail à côté, pas dessous** (avis de l'ergonome) : l'arbre ne bouge pas, la sélection et son détail se voient ensemble. Sous 1000 px de large, l'arbre passe au-dessus.
- **Promotions dans le tableau, pas dans l'arbre** : jusqu'à 14 par an, à comparer et à cocher. Le nom ouvre la page de la promotion.
- **Séparateur** : souris, flèches au clavier, double-clic pour revenir ; la largeur est mémorisée.
- **Créer depuis le niveau au-dessus** : un département depuis la composante, une formation depuis le département, des promotions depuis la formation ou un semestre. Rien n'est créé avant que le nom soit saisi.
- **Un semestre sans promotion** reste visible, avec « aucune promotion » et « Créer… ».
- **Création en lot** : elle remplace le tableau pendant la saisie. Entrée change de ligne et ne crée jamais le lot. Quitter une saisie commencée demande confirmation.
- **Public qui se recouvre** : signalé, non coché.
- **Cocher un semestre entier** pour ouvrir ou fermer ses promotions ; le message dit combien l'étaient déjà.
- **États normaux en texte simple** ; la couleur est réservée à ce qui manque. Effectif et code Hyperplanning se saisissent dans le tableau.
- **Menu « … »** pour supprimer une promotion vide, ou archiver un département ou une composante ; la raison est donnée si c'est impossible.
- **Adresse** : la sélection est dans l'adresse (`?sel=f:…`), le bouton Précédent fonctionne.

## Plus tard

- Archiver une formation (1.1.4, itération 8).
- État « verrouillée » (1.2.9, itération 7), exclu des actions en lot.
- Changer de promotion depuis la page d'une promotion.
