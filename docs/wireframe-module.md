# Écran de saisie d'un module (`/wireframes/module`)

Wireframe cliquable de l'écran le plus important de la v2 (itération 1). Fichiers : `templates/wireframe/module.html.twig` (HTML et JS) et `public/css/wireframe-module.css` (variables de la charte). Il a été revu par un ergonome et un web designer, puis ajusté avec le responsable du projet. Les décisions ci-dessous sont à garder ; tout changement est reporté dans UC-4, UC-21 et les actions 3.4.x et 3.5.x de `analyse.json`, et dans l'inventaire `data/wireframes/test-module.json`.

## Disposition

- L'écran tient dans la fenêtre ; seule la grille défile. En-têtes, colonne Semaine et charge de la promotion restent visibles. La ligne des totaux est en bas de la grille et ne reste pas affichée en permanence : sur un semestre long, la vue d'ensemble des semaines prime (18/12/2026). La grille est centrée quand elle est plus étroite que la page. Une semaine où une promotion du module n'a pas cours reste dans la grille, grisée, en lecture seule, avec « 🔒 S3 A FA sans cours » ; ses séances restent visibles, en italique, « à replacer » (proposition du responsable, 18/12/2026). La ligne propose « Déplacer vers… » une semaine commune, où les séances s'ajoutent, ou « Retirer ces séances » ; l'action est annulable et le curseur va sur la semaine d'arrivée. Chaque couple (type, durée) a sa teinte, la même dans tous les modules : en-têtes de colonne, pastille du détail et de la liste des types de l'entête ; le libellé reste toujours écrit (18/12/2026).
- Barre du module (fond clair depuis le 22/12/2026 : la seule bande de marque est le menu principal ; au-dessus du titre, le fil « Modules › R3.01 ») : titre, formation porteuse, état d'enregistrement, présence des autres, boutons Raccourcis, Salles, Grille seule, Historique ; puis totaux face à la maquette et compteurs d'alertes (« bloque l'export », « à vérifier »), chaque alerte menant à sa case. L'adresse `…/module#alertes` ouvre directement le panneau des alertes (depuis la liste des modules).
- Entête repliable (identité, promotions, types de séance, enseignants). Identité : trois noms (officiel, repris de la maquette ; usuel, pour la liste des modules et le titre ; emploi du temps, pour Hyperplanning) et, pour chaque élément de maquette, le code Apogée à saisir. Types de séance (pleine largeur, 18/12/2026) : un type est un triplet (type, durée, découpage) ; deux TP de 3 h coexistent s'ils n'ont pas le même découpage, et le libellé dit alors « TP 3 h · dangereux » / « TP 3 h · standard » ; ajouter un couple déjà présent lui donne un découpage encore libre ; un doublon complet est refusé. Le tableau montre la pastille teintée du type, la durée, une colonne par promotion où l'on choisit un de ses découpages en groupes (nom de la promotion cliquable vers sa page), « Réunir les promotions » pour un module commun (case par type, cochée d'office pour le CM et le contrôle ; décidé le 18/12/2026), le total de groupes, dépliable en composition (« Groupe 1 : S3A-TP1a ») pour vérifier l'export, et la salle par défaut. Le nombre de groupes ne se saisit plus. Un seul découpage de la nature : choisi d'office ; plusieurs : « à choisir », signalé, et bloquant pour l'export ; aucun : lien « Créer dans la promotion ». Le lien dit « Modifier l'entête », « Réduire l'entête » ouverte, « Voir l'entête » en lecture seule.
- **Détail** juste au-dessus de la grille, à sa largeur, hauteur fixe (la grille ne saute pas), fond de la sélection, pointe sur la colonne active, type de séance rappelé. Pour une case : salle et évaluation. Pour une semaine (colonne Remarques) : ordre entre les types et les deux remarques. Il ne cache aucune case ; il se ferme par une croix (choix mémorisé).
- L'aide clavier n'est pas dans le détail : panneau « Raccourcis » (bouton ou touche `?`), affiché d'office à la première visite.

## Saisie (modèle de tableur)

- Champs texte (pas de champ nombre), virgule acceptée ; valeur non numérique refusée avec message, valeur précédente gardée ; nombre non entier signalé et bloquant pour l'export.
- Flèches pour se déplacer ; taper remplace ; `F2` modifie sans effacer ; `Entrée` valide et descend ; `Tab` passe à droite ; `Échap` annule ; `Suppr` vide ; `Ctrl+Z` annule sa dernière saisie.
- Enregistrement à la sortie de la case, pas à chaque frappe. Croix de surlignage de la ligne et de la colonne actives.
- **Double-clic** : affiche le détail sans déplacer le curseur (décision du responsable). `Alt+Entrée` va dans le détail ; `Échap` revient à la grille.
- Sélection multiple : `Maj` (plage), `Ctrl` (non adjacent), clic sur un en-tête (colonne, enseignant, semaine). Salle et évaluation s'appliquent aux seules cases qui contiennent une séance, en une action annulable. Dans la colonne Remarques, plusieurs semaines se sélectionnent pour l'ordre entre les types ; les remarques restent une semaine à la fois.
- Taper un nombre avec plusieurs cases sélectionnées le met dans toutes (demandé par le responsable le 24/12/2026) ; `Échap` abandonne, `Ctrl+Z` annule l'ensemble.

## Affichage

- Types de séance teintés dans l'en-tête de la grille et dans la pastille du type : une teinte par couple (type, durée), `--pl-type-1` à `--pl-type-8`, attribuée de façon stable dans le catalogue des types (charte du 18/12/2026), toujours avec le libellé.
- Bouton « Salles » : la salle de chaque séance dans sa case (par défaut en gris, changée en gras) ; sinon, une salle changée est marquée d'un coin plié.
- Largeur de la colonne Remarques réglable ; mode « Grille seule ». Ces choix sont mémorisés par navigateur.

## Travail à plusieurs et cas dégradés

- Les saisies des autres s'affichent sans déplacer le curseur ; conflit sur la même case : l'outil montre les deux valeurs et laisse choisir.
- Retrait (type, enseignant, promotion) qui ferait perdre des séances : confirmation à côté de l'élément, avec séances et semaines perdues, « Vider d'abord » / « Retirer quand même » / « Annuler », puis bandeau « Annuler ». Dans toute confirmation, le focus est d'abord sur « Annuler » : un Entrée réflexe n'applique rien (18/12/2026, ergonome). Changer de découpage montre l'effet en heures étudiant face à la maquette. « Remplacer… » change un enseignant en gardant ses séances.
- Lecture seule (pas de droit, promotion fermée, promotion verrouillée, année close) : la raison et à qui s'adresser ; autre année : bandeau violet ; coupure de connexion : saisie suspendue, saisies non confirmées listées et renvoyées.
- Entête et grille ont des droits différents (décidé par le responsable le 24/12/2026) : l'enseignant choisi dans le module modifie la grille et voit l'entête en lecture seule, avec la raison ; l'entête demande un droit donné sur le module ou au-dessus.
- La zone « Simuler » (propre au wireframe) déclenche ces situations, charge un « Gros module » (8 enseignants, septembre à janvier).

## Groupes de chaque séance (décidé le 18/12/2026 par le responsable, tel que maquetté)

Question posée : comment affecter les groupes aux enseignants (en v1, l'ordre des colonnes décide). Le responsable a fait maquetter la proposition « groupes choisis case par case », puis l'a retenue telle quelle (règle dans 3.4.6).

- Par défaut, les groupes d'une semaine sont répartis dans l'ordre des colonnes (règle de la v1), visible au survol d'une case.
- Le détail d'une case montre un bouton par groupe (identifiant Hyperplanning, ou G1, G2… si les promotions sont réunies) ; voir « Revu après essai » plus bas. Avec plusieurs cases sélectionnées (une colonne entière, des cases non adjacentes avec Ctrl), le clic s'applique à toutes : le bouton est coché si le groupe est dans toutes les cases, en pointillé s'il n'est que dans certaines.
- Une case aux groupes choisis a son nombre souligné en pointillé. « ↺ Réinitialiser » remet les cases sélectionnées dans l'ordre des colonnes, sans changer le nombre de séances ; taper un autre nombre dans une case fait de même.
- Alerte « à vérifier » quand un groupe a plus de séances qu'un autre dans la semaine.

## Menu du clic droit (18/12/2026, demandé par le responsable)

- Sur une case ou une sélection : Groupes ▸ (cocher, réinitialiser), Salle ▸, Évaluation, Déplacer vers la semaine ▸ (sélection d'une seule semaine ; les séances s'ajoutent), Copier, Coller, Vider. Un clic droit hors de la sélection sélectionne d'abord la case cliquée.
- Sur la colonne Semaine ou Remarques : remarque de planification ou pédagogique (ouvre le détail sur le champ), Ordre dans la semaine ▸, Copier la semaine vers ▸ (remplace les cases de la semaine choisie), Vider la semaine.
- Ouvrable au clavier (touche Menu, Maj+F10) ; flèches, Entrée, Échap ; chaque action reste disponible ailleurs (détail, raccourcis). Les actions de plusieurs cases sont annulables.
- Copier et coller : aussi par Ctrl+C et Ctrl+V dans la grille (valeurs, salles, évaluations et groupes choisis).
- L'historique d'une case s'ajoutera au menu quand l'historique sera traité.

## Revu après essai (18/12/2026, demandes du responsable)

- Sélection de plusieurs cases : bordure pointillée épaisse, pour ne pas la confondre avec la croix.
- Types de séance : libellé type, sous-type, durée (« TP dangereux 3 h »). À côté de « Réunir les promotions », une liste « promotion qui porte » (tranché le 21/12/2026 : choisie dans le module).
- Ligne repliée de l'entête : les promotions, puis chaque découpage utilisé et son nombre de groupes (« S3 A FI, S3 D FI · CM 1 · TD 3 · TP dangereux 6 »).
- Groupes d'une case : un tableau dans le détail, une ligne par séance par groupe de la semaine (1re séance, 2e séance…) et une colonne par groupe ; désactivé quand les séances de la semaine ne font pas un nombre entier par groupe. Cocher ne change jamais le nombre de séances ; un nombre de groupes cochés différent est signalé dans la case (⚠), dans le détail et dans les alertes, comme un groupe pris deux fois ou sans séance. Taper un autre nombre garde les groupes cochés et signale l'incohérence.

## Détail de la maquette (21/12/2026, proposition de l'ergonome retenue par le responsable)

- Les pastilles de la barre (élément porteur) sont des boutons : un clic ouvre, sous la barre, le panneau « Maquette », qui pousse la grille (hauteur bornée, défilement interne). Un seul panneau à la fois : il ferme celui des alertes, et inversement. `Échap` le ferme et rend le focus à la pastille.
- Un tableau par élément de maquette et code Apogée (les modules d'un même élément ont normalement le même code ; les alternants, sous un autre code, ne s'additionnent pas aux initiaux), l'élément porteur en premier : une ligne par module (ce module en premier, repéré par le texte « ce module » et ses promotions ; les autres modules sont des liens), puis Planifié, Maquette et Reste ; « – » quand l'élément n'a pas ce type ; ✓ et ⚠ en plus de la teinte, reste rédigé pour le lecteur d'écran.
- Règle du responsable : un type aux promotions réunies compte sur l'élément de la promotion qui porte ; sinon, chaque promotion compte ses heures sur l'élément de sa maquette. Un type dont le découpage n'est pas choisi n'est pas compté (signalé sous le tableau).
- Autre élément (module commun BUT + LP) : une pastille « ⚠ UE2 LP : écart » seulement en cas de dépassement ; les alertes de maquette mènent au panneau (« voir le détail par module »). Pour l'essayer : ajouter la promotion LP DW dans l'entête.
- Plus d'infobulle porteuse d'information sur ces pastilles.

## Entête en onglets (21/12/2026, proposition du responsable, avis de l'ergonome retenu sauf l'ordre)

- Quatre onglets, dans cet ordre en création comme en modification (on repère un onglet à sa place ; WCAG 3.2.3) : « Noms et maquette · Quoi ? » (identité, pôle, couleur, hors présence, éléments et codes Apogée), « Promotions · Qui étudie ? », « Types de séance · Comment ? » (dont « Réunir » et la promotion qui porte, sur la ligne de chaque type), « Enseignants · Avec qui ? ». L'ordre suit la création (les noms d'abord) et les dépendances (les types dépendent des promotions, les enseignants des types). Choix du responsable ; l'ergonome proposait les noms en dernier.
- En modification, l'entête s'ouvre sur le dernier onglet utilisé, retenu par navigateur (« Enseignants » à la première visite). En création (hors itération 1) : sur « Noms et maquette », avec « Suivant → » d'un onglet au suivant.
- Corps à hauteur fixe (min(40vh, 360 px)), défilement interne : la grille ne bouge pas quand on change d'onglet.
- Motif d'onglets ARIA : un seul arrêt de tabulation, ← → Début Fin, activation immédiate ; onglets désactivés pendant une confirmation de retrait ; navigables en lecture seule.
- Blocages visibles hors de l'onglet : « ⛔ n » sur l'onglet (nom accessible complet), « ⛔ n découpages à choisir » dans le résumé replié ; l'alerte « découpage à choisir » a un lien « choisir dans l'entête » qui ouvre l'onglet Types de séance avec le focus sur la liste « — à choisir — » (aussi par l'adresse `#entete-types`).
- Liens d'un onglet à l'autre : après l'ajout d'un type, « → Le cocher pour les enseignants qui l'assurent » ; après l'ajout d'une promotion qui laisse des découpages à choisir, « → Choisir dans Types de séance ». Le bandeau « Annuler » d'un type retiré nomme les enseignants pour qui il était coché.

## Un seul ascenseur (21/12/2026, demande du responsable)

- L'écran tient dans la fenêtre : seule la grille défile (en-têtes et colonne Semaine figés, barre, entête et détail visibles au-dessus). Rien n'est placé sous la grille.
- La légende de la grille passe dans le panneau d'aide (« Raccourcis clavier et légende », bouton « Raccourcis » ou touche « ? »).
- La zone « Simuler », propre au wireframe, devient un panneau flottant ouvert par « Simuler… » dans le fil d'Ariane (Échap le ferme).
- La hauteur de la grille se recalcule quand ce qui est au-dessus change de hauteur (entête ouverte, onglet, panneau Maquette, bandeaux, détail). Sur un petit écran (1366 × 768), avec l'entête ouverte ou le panneau Maquette, la grille garde au moins 240 px et la page défile alors un peu : « Réduire l'entête », « Grille seule » ou la fermeture du détail rendent la place.

## Colonnes « Autonomie » et « À pourvoir » (22/12/2026, demande du responsable)

- « Sans enseignant » devient « Autonomie » (séances sans enseignant, 3.5.3) ; l'en-tête affiche le mot plutôt que « — ».
- Nouvelle colonne « À pourvoir » (3.5.11) pour un enseignant à trouver : ajoutée depuis la liste des enseignants, une seule, toujours en fin de liste avant « Autonomie » ; en-tête « ⛔ À pourvoir » en italique ; ses séances comptent dans la maquette, sont signalées dans les alertes et bloquent l'export.
- « Attribuer… » donne d'un coup ses séances à la personne trouvée, qui prend sa place parmi les enseignants.

## Menu principal au-dessus de l'écran (22/12/2026, relectures de l'ergonome et du webdesigner retenues par le responsable)

- Le menu principal (voir `docs/wireframe-menu.md`) est en haut de l'écran et disparaît en « Grille seule ».
- La barre du module passe sur fond clair, titre en couleur de texte : une seule bande de marque par écran ; la marge sous le menu est réduite pour garder la hauteur de la grille.
- Le fil « Modules › R3.01 », au-dessus du titre, remplace « ← Modules » et rouvre la liste des modules avec ses filtres.
- Le panneau « Raccourcis » se termine par un lien vers l'aide complète de la planif (dans le menu personnel).
