# Wireframe : droits d'une personne et message « pas encore accès »

Écrans : `/wireframes/personne` (fiche d'une personne, partie Droits ; UC-1 ; 0.3.1, 0.3.2, 0.3.6, 0.3.8) et `/wireframes/acces` (UC-10, variante ; 0.1.2). Itération 2. Fichiers : `templates/wireframe/personne.html.twig`, `templates/wireframe/acces.html.twig`, `public/css/wireframe-personne.css`.

## Décisions à garder

- **Un arbre, deux colonnes de cases Lecture et Modification** (déjà validé dans l'exemple de la page « Droits et rôles ») : composante › département › formation › pôle › module ; cocher une ligne coche ce qu'elle contient ; Modification coche Lecture ; décocher Lecture décoche Modification ; l'outil enregistre les lignes les plus hautes entièrement cochées.
- **Deux onglets, Planification et Financier** ; Financier affiché mais pas encore disponible (itération 5, 0.3.3), atteignable au clavier avec sa raison (décision du responsable, 22/12/2026).
- **Listes imbriquées natives**, pas de motif ARIA « treegrid » (coût et rendu inégal des lecteurs d'écran, pour un écran ouvert quelques fois par an) ; chaque case a un nom complet : « Lecture, pôle Développement, BUT Informatique ». Le bouton plier ou déplier garde le focus.
- **Droits non modifiables** (hors des droits de la personne qui modifie, année close, sa propre fiche) : pas de case désactivée, un signe lisible (✓ accordé, ½ en partie, — aucun) ; une seule mention « 🔒 hors de vos droits » en tête de chaque branche ; la phrase « Vous modifiez avec vos droits… » au-dessus de l'arbre.
- **Stabilité** : la case garde sa place, « en partie » a une place réservée ; ligne surlignée quand elle a le focus ; retrait de 16 px par niveau ; textes de 12 px au moins.
- **Enregistrement explicite** (UC-1, étape 5) : « Enregistrer les droits » et « Annuler les changements », toujours visibles en bas du panneau, Administrateur compris. Avant d'enregistrer : la liste des ajouts (+) et retraits (−), formulée « département Informatique, sauf module R3.07 SQL » quand une ligne entièrement cochée ne l'est plus qu'en partie ; ⚠ sur la ligne concernée avec « Recocher en entier », et un rappel près des boutons.
- **Prévenir les erreurs** : sa propre fiche en lecture seule (pas d'auto-attribution) ; « Il ou elle n'aura plus accès à la planif » quand il ne reste ni droit ni module, avec « Enregistrer quand même » ; changer d'année avec des changements non enregistrés : « Enregistrer puis changer », « Abandonner et changer », « Rester ».
- **Année** : l'année de travail générale de l'outil, avec le bandeau violet quand ce n'est pas l'année en cours ; année close : lecture seule. Pas de choix d'année propre à la page.
- **Deux personnes modifient la même fiche** : la dernière enregistrée l'emporte ; l'historique des droits permet de corriger (décision du responsable, 22/12/2026).
- **Colonne de droite** : Administrateur (réservé à qui a la modification sur la composante), « Déduit, sans case à cocher » (modules où la personne enseigne, rôles de contact avec lien vers l'objet), historique des droits.
- **Avatar d'identité neutre** : la couleur de présence est réservée aux personnes présentes.
- **Page « pas encore accès »** : page seule (barre de marque sans menu, carte centrée) ; identifiant en chasse fixe ; contact avec un message dont l'objet est déjà rempli ; « Réessayer » (les droits valent dès la prochaine action) et « Se déconnecter » (ferme aussi le CAS).

## Décisions du responsable (22/12/2026)

- Identifiant CAS inconnu : le message liste les responsables de département (nom, adresse, objet du message déjà rempli).
- Accès retiré : pas de variante, le même message « Vous n'avez pas encore accès ».
- On arrive sur la fiche par Administration › « Gérer les droits » (liste des personnes) ou par un lien du tableau de bord d'une formation (0.2.7).

## Autour de cet écran

- La liste des personnes est maquettée (`docs/wireframe-personnes.md`) ; reste à concevoir le tableau de bord d'une formation, qui y mène avec son périmètre.

## Évolutions de la charte proposées (non faites, sur demande seulement)

Variable pour le texte blanc (au lieu des `#fff`) ; nom de `--pl-marque-texte` à lever (deux sens) ; anneau blanc autour des points d'état sur fond de marque ; composant « arbre de droits » ; gabarit de page seule ; avatar d'identité distinct de l'avatar de présence.
