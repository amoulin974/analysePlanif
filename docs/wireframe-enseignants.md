# Wireframe « Enseignants d'une formation »

Page `/wireframes/enseignants`, menu Services › Enseignants (23/12/2026, itération 3). Cas UC-17 ; actions 1.4.1 à 1.4.5.
Fichiers : `templates/wireframe/enseignants.html.twig`, `public/js/wireframe-enseignants.js`, `public/css/wireframe-enseignants.css` ; composants repris de `wireframe-liste-modules.css`. Personnes et codes fictifs.

## Décisions du responsable (23/12/2026)

- Accès par Services › Enseignants ; plus tard, un lien depuis le tableau de bord d'une formation.
- « Reprendre les enseignants de l'an dernier », avec une liste à cocher.
- Choix de la formation en haut, avec « Toutes mes formations » en lecture seule.
- Quand une autre formation change le rattachement, l'ancien et le nouveau département sont prévenus.
- Les dix recommandations des relectures sont appliquées.

## Décisions à garder

- **Saisie dans la ligne**, enregistrée case par case ; seule la ligne change, sans être redessinée. Entrée et les flèches changent de ligne, Échap remet la valeur enregistrée.
- **Erreur sous la ligne** : la valeur tapée reste visible, elle n'est pas enregistrée.
- **« À compléter »** : statut, rattachement, motif d'une décharge, code Hyperplanning ; le compteur dit combien de chaque. Une ligne complétée reste affichée jusqu'au prochain changement de filtre.
- **Chercher avant de créer.** La création n'est proposée qu'après une recherche. Identifiant, mail ou code Hyperplanning déjà pris : refus, sans tenir compte des majuscules. Nom proche : « C'est elle » ou « Créer une autre personne », rien d'autre.
- **Ajouter et reprendre** suivent la même règle : l'année précédente remplit ce qui n'est pas saisi. Une décharge à 0 n'est pas une décharge « non saisie ».
- **Autre département** : la ligne dit avant toute saisie qu'il sera prévenu.
- **Fiche** : nom, prénom, identifiant RH, mail, téléphone s'ouvrent par le nom. L'identifiant CAS ne se modifie pas.
- **Retrait** : immédiat et annulable ; refusé si la personne enseigne dans un module, avec la liste des modules.
- **Aucun droit** ne vient de cette liste (1.4.2).
