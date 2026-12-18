# Page d'une promotion (`/wireframes/promotion`)

Wireframe cliquable créé le 18/12/2026 pour la décision sur les groupes (actions 1.2.3, 3.4.6, 6.1.1), relu par l'ergonome et le web designer, recommandations appliquées à la demande du responsable. Fichiers : `templates/wireframe/promotion.html.twig` et `public/css/wireframe-promotion.css`, qui reprend les composants de `wireframe-module.css`. Cas UC-15 et UC-12 ; actions 1.2.1 à 1.2.9, 1.6.4.

## Décision de fond (18/12/2026, demandée par l'ancien développeur)

Les groupes se définissent dans la promotion, par **découpages** : un nom, une nature (CM, TD, TP, contrôle), des groupes. Chaque groupe a un libellé, un effectif et un ou plusieurs **identifiants de groupe Hyperplanning**, vers lesquels partent ses séances à l'export. Dans un module, chaque type de séance choisit un découpage dans chacune de ses promotions ; il ne saisit plus de nombre de groupes.

## Décisions à garder

- **Barre de la promotion** (couleur de marque) : libellé, formation, maquette suivie, état d'enregistrement, état de la promotion (ouverte, fermée, verrouillée) ; verrouiller ou déverrouiller demande un motif, sur une ligne à part sous le titre. Compteur : « ⛔ n sans identifiant », « ⚠ identifiants à revoir » ou « ✓ prête pour l'export ».
- **Onglets** Identité, Groupes, Calendrier, Modules (flèches, Début, Fin) ; l'onglet ouvert est gardé pour la session.
- **Groupes** : un texte court explique le découpage ; les groupes sans identifiant sont listés en tête, chacun menant à son champ.
- **Une carte par découpage, sur une colonne** : en tête, le nom (modifiable), la nature, le nombre de groupes, la somme des effectifs face à l'effectif de la promotion (⚠ si elle le dépasse ; « partie de la promotion » pour une option), « Utilisé dans n modules » dépliable. « Supprimer » est rangé dans un menu « … » et désactivé tant que le découpage est utilisé, avec la raison.
- **Identifiants Hyperplanning** en jetons neutres (fond d'en-tête), croix de 24 px. Un identifiant s'ajoute sur Entrée ou sur un choix dans la liste des groupes Hyperplanning, jamais en quittant le champ. Un identifiant inconnu d'Hyperplanning reste marqué (bordure pointillée, « ? », texte pour les lecteurs d'écran) ; un doublon dans le même découpage est refusé avec un message. Après une reconduction, les jetons « à revoir » sont marqués jusqu'à « Tout est vérifié ».
- **Effectif** en champ texte aligné à droite (pas de champ nombre).
- **Changer le nombre de groupes** d'un découpage utilisé : confirmation dans la carte, focus sur « Annuler », avec l'effet par module en heures étudiant face à la maquette, et l'avertissement si les groupes n'auront pas tous le même nombre de séances ; annulable ensuite.
- **Calendrier** : semaines cochées, plafond hérité (33 h) modifiable par semaine, férié signalé.
- **Modules** : la liste des modules de la promotion et les découpages qu'ils utilisent.

## À trancher

- Module commun à plusieurs promotions : additionner ou réunir les groupes (question ouverte du 18/12/2026, montrée dans le wireframe du module).

## Simuler

Lecture seule (pas de droit, promotion verrouillée), promotion reconduite de l'an dernier (identifiants à revoir), références de l'analyse, retour aux données d'origine.
