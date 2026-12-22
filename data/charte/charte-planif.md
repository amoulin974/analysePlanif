# Charte graphique de La planif v2

Version 0.1 du 10/12/2026 : proposition à valider. Les jetons sont dans `charte-planif.tokens.json` ; `charte-planif.css` en donne les variables CSS. La page `demo.html` (captures `demo-*.png`) applique la charte à une portion de grille.

> **Avertissement.** La charte graphique de l'UPPA n'est pas consultable publiquement : elle est réservée aux personnels, derrière l'authentification de l'université (voir section 2). Cette version n'en reprend donc **aucune valeur** (couleur, police, règle du logo). Le groupe de jetons « marque » est **provisoire, à confirmer**. Toutes les autres règles sont fonctionnelles et ne dépendent pas de la marque.

---

## 1. Principes

1. La planif est un outil de travail dense : les données passent avant la décoration, et l'espace horizontal va d'abord à la grille.
2. Une couleur a un seul sens dans toute l'application. La couleur de marque identifie l'outil, l'accent bleu signale ce qui est actionnable, et les quatre couleurs de statut (succès, à vérifier, bloquant, information) sont réservées aux états.
3. Aucune information n'est portée par la couleur seule : chaque état a aussi une icône, un texte, un motif ou une forme.
4. Tout ce qui sert de repère reste à l'écran : noms des enseignants, semaines, état d'enregistrement, présence des autres, totaux.
5. Les nombres s'alignent : chiffres tabulaires, virgule décimale, unité toujours écrite (séances ou heures).
6. Le texte et les éléments porteurs d'information respectent les contrastes du WCAG 2.2 niveau AA, et donc le RGAA 4.1 (critères 3.2 et 3.3).
7. La charte est paramétrable par établissement : La planif doit pouvoir devenir un logiciel libre, et la marque d'un établissement se change sans toucher au reste.

## 2. Lien avec la charte de l'UPPA

### Ce qui a été trouvé
- Le livret d'accueil des personnels de l'UPPA (2025-2026) range la charte graphique dans les « kits de com ». Elle y couvre le **logo de l'UPPA et ses déclinaisons par collège**, les **polices de caractères** et les **codes couleurs**, ainsi que des modèles (courrier, affiche, diaporama) et un générateur de signature. Le livret ne donne aucune valeur. Il renvoie à la page « Communiquer » de l'intranet. Source : <https://www.iutbayonne.univ-pau.fr/sites/default/files/2025-09/livret_accueil-personnels-uppa-web-25-26.pdf>
- La page « Charte graphique » du site public (<https://www.univ-pau.fr/fr/charte-graphique.html>, en lien depuis la page d'accueil) et la page de l'intranet (<https://intranet.univ-pau.fr/fr/mes-outils/communiquer.html>) **redirigent toutes deux vers l'authentification de l'université** (CAS). Je ne les ai pas consultées et n'ai pas cherché à contourner cette protection.
- La page d'accueil du site public sert le logo depuis un thème nommé `uppa_cms_2023` (fichier `logoUPPA-RepFr.png`). Le nom du fichier laisse penser à une version du logo associée à la mention « République française ». **À confirmer** : c'est une déduction tirée du nom du fichier. Source : <https://www.univ-pau.fr>
- Un article sur le logo de l'ENSGTI le décrit en « grande cohérence avec la charte graphique de l'Université » et confirme qu'il existe des déclinaisons propres aux composantes, sans donner de valeurs. Source : <https://www.univ-pau.fr/_content/nouveaulogoensgti-article.pdf>
- La déclaration d'accessibilité de l'UPPA indique un site « partiellement conforme » au RGAA 4.1.2, avec un schéma pluriannuel 2025-2027. Parmi les non-conformités relevées : information donnée par la seule couleur (3.1), contrastes insuffisants (3.2 et 3.3), couleurs mal déclarées en CSS (10.5). Source : <https://www.univ-pau.fr/fr/accessibilite-partiellement-conforme.html>

### Ce qui n'a pas pu être relevé
- **Couleurs officielles, polices, règles du logo, consignes pour le numérique** : rien de public. J'ai voulu lire la feuille de style du site public pour en tirer des couleurs (à confirmer), mais le réseau de cette session a refusé l'accès à `www.univ-pau.fr`, et l'extraction de la page d'accueil ne contenait aucune couleur ni police. **Aucune valeur de la charte UPPA n'apparaît donc dans ce document.**

### Ce qui est repris, adapté, et la marche à suivre
- **Repris** : l'objectif d'accessibilité de l'université (RGAA), avec une attention particulière aux trois points où son site est en défaut (couleur seule, contrastes, déclaration des couleurs en CSS : ici, toutes les couleurs passent par des variables).
- **En attente** : la couleur de marque (`--pl-marque`, aujourd'hui un bleu nuit **provisoire** #14365c), la police de titre éventuelle et les règles du logo.
- **Pour finir cette section**, il faut se procurer la charte auprès du service communication (accès intranet), puis :
  1. reporter la ou les couleurs principales dans le groupe « marque » ;
  2. calculer leur contraste avec du blanc et avec l'encre ;
  3. appliquer les règles d'adaptation ci-dessous ;
  4. noter dans cette section les valeurs exactes et la date de la charte.

### Règles d'adaptation prévues (écarts volontaires, quelle que soit la charte)
- **Couleur de marque trop claire pour du texte** (contraste inférieur à 4,5:1 sur blanc) : elle ne sert qu'en aplat décoratif (barre d'application, filet), avec un texte dont le contraste est vérifié. Pour un texte ou une icône, on utilise une variante assombrie notée « marque-texte ».
- **Couleur de marque rouge, orange, verte ou proche d'une couleur de statut** : elle reste limitée à la barre d'application et au logo. Les statuts gardent leurs propres couleurs, pour qu'aucune alerte ne puisse être confondue avec la marque.
- **Police de marque** : on ne l'adopte que si elle a une licence d'usage web compatible avec un logiciel libre, des chiffres tabulaires et une bonne lisibilité à 12-14 px. Sinon, elle se limite au nom de l'outil ou aux titres, et l'interface garde la pile système.
- **Couleurs des collèges ou des composantes** : elles ne servent pas dans l'interface, où elles entreraient en conflit avec les statuts et la couleur des modules ou des pôles. On peut les utiliser sur une page d'accueil ou un écran de connexion.

## 3. Couleurs

Contrastes calculés avec la formule du WCAG 2.x (`contrastes.py`, résultats dans `contrastes.json`). Seuils : 4,5:1 pour un texte de moins de 18,66 px gras ou 24 px normal, 3:1 pour un élément graphique porteur d'information (bordure de champ, icône, trait qui sépare des groupes).

| Nom (jeton) | Valeur | Rôle | Contraste | Usages autorisés | Usages interdits |
|---|---|---|---|---|---|
| marque | #14365c **(provisoire)** | Identité de l'outil | blanc sur marque : 12,27:1 | Fond de la barre d'application et de la première ligne d'en-tête des tableaux, avec texte blanc | Statuts, boutons d'action, grille |
| marque-survol | #304e70 | Survol sur la marque (22/12/2026) | blanc dessus : 8,57:1 | Survol et volet ouvert dans la barre d'application | Texte |
| marque-trait | #8a9bae | Trait sur la marque (22/12/2026) | 4,31:1 sur la marque | Liserés, séparateurs, bordures sur la barre d'application ou l'en-tête de marque | Texte |
| marque-texte-2 | #c9d6e3 | Texte secondaire sur la marque (22/12/2026) | 8,30:1 sur la marque | Unités, précisions dans l'en-tête de marque | Fond |
| texte | #1f2933 | Texte principal, nombres | 14,76:1 sur blanc ; 13,76:1 sur fond de page | Tout texte | — |
| texte-2 | #52606d | Texte secondaire | 6,46:1 sur blanc ; 5,70:1 sur fond d'en-tête | Libellés, dates, aides (≥ 12 px) | Valeurs saisies |
| texte-lecture-seule | #3e4c59 | Valeur non modifiable | 8,01:1 sur fond lecture seule | Cases et champs en lecture seule | — |
| fond-page | #f6f7f9 | Fond derrière les surfaces | — | Page | Cases de la grille |
| survol | #eef1f5 | Survol neutre (22/12/2026) | texte dessus : 13,02:1 | Survol des entrées de menus et de listes | Sélection (fond accent) |
| surface | #ffffff | Cartes, tableaux, grille | — | — | — |
| fond-entete / texte-entete | #eef1f5 / #334e68 | En-têtes de tableau | 7,63:1 | En-têtes figés, ligne de totaux | — |
| fond-calcule | #f3f5f8 | Valeurs calculées | texte : 13,51:1 | Colonnes « séances par groupe », charge | Cases saisissables |
| fond-lecture-seule | #f3f4f6 | Lecture seule | voir texte-lecture-seule | Toute la case, pas seulement le champ | — |
| trait-fin | #dde2e7 | Traits entre cases | 1,30:1 (décoratif) | Séparation des cases | Seul moyen de distinguer des groupes |
| trait-bloc | #7b8794 | Séparateur porteur de sens | 3,66:1 | Entre blocs d'enseignants, bordure des champs | Texte |
| accent | #1d4ed8 | Action, focus, sélection | 6,70:1 sur blanc ; blanc sur accent 6,70:1 | Bouton principal, lien, anneau de focus, case sélectionnée | Statut, décor |
| accent-survol | #1e40af | Survol | blanc : 8,72:1 | Survol et appui | — |
| accent-fond | #e8efff | Croix de sélection | accent sur ce fond : 5,82:1 | Ligne et colonne de la case active | Alerte |
| succes / -fond / -bord | #1b6b31 / #e6f4ea / #4f9a63 | Objectif atteint | 5,79:1 ; bordure 3,42:1 | Pastille ✓, promotion ouverte | Bouton d'action |
| attention / -fond / -bord | #7a4b00 / #fff4d6 / #b7791f | À vérifier | 6,76:1 ; bordure 3,64:1 | ⚠ surplus, plafond de 33 h, groupes inégaux, confirmation de retrait | État normal (« reste à planifier ») |
| bloquant / -fond / -bord | #a4221a / #fde8e7 / #d0453b | Empêche une suite | 6,33:1 ; bordure 4,57:1 | ⛔ non entier (bloque l'export), conflit, connexion perdue, bouton de suppression | Simple information |
| info / -fond / -bord | #1f4e79 / #eaf2fb / #7fa6d1 | Information | 7,67:1 ; bordure 2,54:1 (décorative : l'icône et le texte portent le sens) | ⓘ lecture seule, modifié depuis l'export, évaluation | Erreur |
| annee-defaut | #ffffff | Année par défaut | — | Aucun bandeau particulier | — |
| annee-autre / -fond | #6b21a8 / #f5edfc | Toute autre année | blanc sur violet : 8,72:1 ; violet sur fond clair : 7,64:1 | Bandeau d'année avec sa phrase | Statut, présence |
| presence-1 à 5 | #0f766e, #4338ca, #be185d, #4d7c0f, #475569 | Une couleur par personne présente | blanc dessus : 5,47 / 7,90 / 6,04 / 4,99 / 7,58:1 | Avatar, cadre de la case, étiquette au nom | Statut, marque |

Notes :
- **Neutre en cours** : « reste 1,5 h » s'affiche en texte-2 sur fond-calcule. Ce n'est pas une alerte : c'était une erreur du wireframe de le mettre en orange.
- **Couleur des modules et des pôles** (choisie par les utilisateurs) : elle ne s'affiche qu'en pastille de 12 px à côté d'un nom, jamais en fond de case ni de texte. Son contraste n'est pas garanti.
- **Types de séance** (revu le 18/12/2026) : huit teintes claires, `--pl-type-1` à `--pl-type-8` (#dbeafe, #dcfce7, #ccfbf1, #e0f2fe, #fae8d4, #ede9fe, #ecfccb, #f1f5f9), choisies loin des fonds de statut (à vérifier, bloquant, autre année). Chaque couple (type, durée) reçoit une teinte de façon stable, dans le catalogue des types et non selon son ordre dans le module : un TP de 3 h a la même teinte dans tous les modules. Texte (#1f2933) sur ces teintes : de 12,09 à 13,60:1. La teinte ne sert qu'au fond des en-têtes de colonne de la grille et à la pastille du type (« TP 3 h » sur fond teinté, rayon arrondi, 12 px, graisse 600) ; jamais dans les cases saisies ni en petit carré isolé ; le libellé est toujours écrit.
- **Présence** : au-delà de cinq personnes, la couleur ardoise sert à toutes et les initiales départagent. L'olive (4,99:1) et la framboise restent distinctes des statuts parce qu'elles s'accompagnent toujours d'un nom.
- **Violet « autre année » et indigo de présence** : ces deux teintes sont proches, mais elles ne servent jamais au même endroit (bandeau de page contre case).

## 4. Typographie

- **Police** : pile système (`system-ui`, Segoe UI, Roboto, Noto Sans, Liberation Sans, Arial). Elle se charge sans délai, porte une licence libre ou système et a des chiffres lisibles. Une police de la charte UPPA pourra la remplacer pour le nom de l'outil et les titres, aux conditions de la section 2.
- **Codes** (Apogée, identifiants) : police à chasse fixe de 13 px, en texte-2.
- **Échelle** : 12 px (minimum absolu : aides, marqueurs, étiquettes de présence), 13 px (tableaux, libellés, en-têtes de grille), 14 px (texte courant, **nombres de la grille**), 16 px (titres de section), 20 px (titre de l'écran). Interligne 1,4. Rien en dessous de 12 px.
- **Graisses** : 400 pour le texte ; 600 pour les en-têtes, pastilles et totaux ; 700 pour les titres et une valeur en alerte.
- **Chiffres** : `font-variant-numeric: tabular-nums` partout où l'on compare des nombres. Les nombres saisis sont centrés ; les totaux, heures et charges sont alignés à droite. Virgule décimale partout, en saisie comme en affichage ; une décimale au plus pour les heures (« 16,5 h »).
- **Unités** : toujours écrites, comme « TP 3 h », « 9 / 9 h », « Total séances », « h / 33 ». Pas de majuscules d'ornement ni de texte souligné qui ne soit pas un lien.

## 5. Espacements et grille

- **Base de 4 px** : pas de 4, 8, 12, 16, 24 et 32 px.
- **Marges** : 24 px pour la page ; 8 px entre éléments d'un groupe ; 16 px entre groupes ; 32 px entre sections.
- **Mise en page de l'écran d'un module** : barre d'application (44 px), bandeau d'année si nécessaire, titre, barre de module collante, barre de cellule, puis la grille, qui occupe toute la largeur et toute la hauteur restante. Pas de colonne latérale permanente.
- **Grille de planification** : lignes de 28 px en densité compacte, 34 px en densité confortable ; colonnes de saisie de 44 à 56 px ; colonne Semaine de 96 px ; colonne de remarques unique de 140 px.
- **Cibles cliquables** : au moins 24 × 24 px (WCAG 2.2, critère 2.5.8). Les boutons font 32 px de haut.
- **Rayons** : 4 px pour les champs et boutons, 8 px pour les cartes et bandeaux, arrondi complet pour les pastilles et avatars, 0 pour les cases.
- **Ombres** : aucune par défaut. Une ombre « flottant » pour les menus et fenêtres ancrées, un liseré pour la colonne figée.

## 6. Composants

- **Boutons**
  - Principal : fond accent, texte blanc ; un seul par zone.
  - Secondaire : fond blanc, bordure trait-bloc.
  - Destructeur : texte et bordure « bloquant » sur fond blanc, avec un libellé explicite (« Retirer quand même », « Supprimer le module »), jamais placé à côté de l'action courante sans séparation.
  - Désactivé : il garde sa forme ; une infobulle ou un texte voisin dit pourquoi.
- **Champs** : bordure trait-bloc (3,66:1), 32 px de haut (`--pl-champ-hauteur`), 28 px dans un tableau (`--pl-champ-hauteur-compacte`, 18/12/2026), libellé visible au-dessus ou à gauche (pas seulement un texte indicatif dans le champ). En lecture seule : fond lecture seule, pas de bordure, texte lecture seule. Erreur : bordure et message « bloquant » sous le champ.
- **Tableaux** (liste des modules, bilans) : en-tête figé ; la première ligne d'en-tête peut être à la couleur de marque, texte blanc (12,27:1), comme dans la grille (décidé le 18/12/2026) ; lignes de regroupement et en-têtes secondaires sur fond d'en-tête ; lignes de 36 px ; une ligne entière cliquable pour ouvrir ; actions secondaires dans un menu « … » ; codes en chasse fixe.
- **Bandeaux** (pleine largeur, sous la barre du module) : icône, texte qui dit quoi et pourquoi, action si elle existe. Quatre variantes : bloquant ⛔, à vérifier ⚠, information ⓘ, succès ✓. Un bandeau bloquant reste visible tant que la cause dure.
- **Pastilles d'état** : forme arrondie, icône et texte, couleur de statut. Exemples : promotion « ✓ ouverte », « ⓘ fermée », « 🔒 verrouillée » ; totaux « ✓ CM 9 / 9 h », « ⚠ TP 27 / 24 h · +3 h » ; compteurs d'alertes « ⛔ 1 bloque l'export », « ⚠ 2 à vérifier ».
- **Jetons de valeur** (identifiants Hyperplanning d'un groupe, filtres actifs d'une liste) : neutres, fond d'en-tête, bordure trait-bloc, texte d'en-tête (7,63:1), croix de retrait de 24 px ; jamais la couleur info, réservée aux informations ⓘ (18/12/2026).
- **Badges** (petits marqueurs dans un texte ou une case) : « É » (évaluation) en blanc sur info, « partagé avec … » en texte d'en-tête sur fond d'en-tête.
- **Avatars de présence** : cercle de 26 px, initiales en blanc, couleur de présence, nom complet en infobulle et dans la liste des présents. Le cercle plein à initiales est réservé à la présence : ailleurs (menu personnel), le nom en texte, ou des initiales dans un cercle vide en fenêtre étroite (22/12/2026).
- **Barre d'application et menus** (22/12/2026, menu principal) :
  - **Une seule bande de marque par écran** : la barre d'application (44 px). Les barres d'écran (barre du module, d'une promotion) sont sur fond clair ; l'en-tête des tableaux garde sa première ligne de marque.
  - Entrées en texte blanc ; survol et volet ouvert `marque-survol` ; page courante : `aria-current`, trait blanc de 3 px dessous et gras, la place du gras étant réservée (la barre ne bouge pas).
  - Sous-menus : surface blanche, rayon 8 px, ombre « flottant », lignes d'environ 36 px, survol `survol`, focus avec l'anneau double ; ouverts au clic, jamais au seul survol ; la flèche ▾ pivote à l'ouverture.
  - Compteur (« Fiches à revoir ») : pastille ronde, texte « attention » sur fond « attention » (6,76:1), chiffre doublé d'un texte pour les lecteurs d'écran.
  - Année : simple texte, ou pastille blanche cliquable pour qui peut la changer ; autre année : fond `annee-autre`, liseré blanc de 2 px et « · autre année », avec le bandeau violet.
  - **⚠ est réservé au statut « à vérifier »** : il ne sert pas à signaler l'année ni autre chose.
- **Barre de cellule** : au-dessus de la grille, 40 px de haut. Elle donne la position (« S39 · B. Martin · TP 3 h »), le type de salle, l'évaluation, l'ordre des types de la semaine et un accès aux remarques. C'est le seul endroit où l'on règle le détail d'une case ; le double-clic n'en est qu'un raccourci.
- **Icônes** : un seul jeu cohérent, en SVG, avec un texte alternatif. Les symboles de ce document (✓ ⚠ ⛔ ⓘ É) sont indicatifs.

## 7. La grille de planification

### Structure
- **En-tête à deux niveaux**, figé en haut : enseignant (13 px, 600, tronqué avec infobulle), puis type et durée (« TP 3 h », 13 px, 400). Les colonnes particulières, en fin de grille et en italique : « ⛔ À pourvoir » (enseignant à trouver, bloque l'export) et « Autonomie » (séances sans enseignant).
- **Colonne Semaine figée à gauche** : « S45 » en 600, date du lundi en texte-2, note éventuelle sur une seconde ligne (« ⓘ 11/11 férié »).
- **Ligne de totaux figée en bas.** Les semaines sans cours apparaissent comme une bande hachurée de 18 px qui porte le texte « Vacances — S44 ».
- **Blocs d'enseignants** séparés par un trait de 2 px (trait-bloc). Les colonnes calculées (séances par groupe, charge en h / 33) sont à droite, sur fond calculé et non focalisables. Elles sont suivies de la colonne de remarques, tronquée.

### États d'une case

| État | Rendu | Signe autre que la couleur |
|---|---|---|
| Vide | Rien ; trait fin | — |
| Saisie (valeur) | Nombre de 14 px, chiffres tabulaires, centré | — |
| Sélectionnée | Cadre intérieur de 2 px accent ; ligne et colonne en accent-fond ; en-tête de la colonne en accent | Cadre et position annoncés (« S39, B. Martin, TP 3 h ») |
| En cours chez un autre | Cadre de 2 px à la couleur de la personne ; étiquette de 11-12 px à son nom au-dessus de la case | Nom écrit |
| Modifiée à l'instant par un autre | Éclair de 1 s (supprimé si l'utilisateur réduit les animations), puis point de couleur pendant 10 s | Annonce discrète au lecteur d'écran |
| Non entière | Fond et texte « bloquant », 700, soulignement pointillé, icône ⛔ | Icône, soulignement, message dans la barre de cellule |
| En alerte (colonnes calculées : groupes inégaux, plafond dépassé) | Fond et texte « attention », 700 | Icône ⚠ devant la valeur, infobulle |
| Lecture seule | Fond lecture seule sur toute la case, texte lecture seule, curseur par défaut, aucun cadre de champ | Bandeau qui donne la raison ; la case est annoncée comme non modifiable |
| Salle par défaut | Rien d'affiché | — |
| Salle changée | Coin supérieur gauche plié (triangle de 7 px en texte-2) ; nom de la salle dans la barre de cellule et en infobulle | Forme du coin, texte |
| Évaluation | Badge « É » en haut à droite | Lettre, infobulle « Évaluation pendant la séance » |
| En attente d'enregistrement | Petit point gris (moins d'une seconde) | — |
| Non enregistrée (échec) | Icône ⛔ et infobulle « Non enregistrée » ; la barre de module passe à « Non enregistré » | Texte |

### Saisie
- Champ texte avec `inputmode="decimal"`, jamais `type=number`. La virgule est acceptée.
- Flèches : déplacement d'une case à l'autre ; Entrée : case du dessous ; Tab : case de droite ; Échap : annule la saisie en cours ; la molette fait défiler la page.

## 8. États de l'application

| État | Où | Rendu |
|---|---|---|
| Enregistré | Barre de module collante | Point vert et texte « Enregistré » |
| Enregistrement en cours | idem | Point gris et texte « Enregistrement… » |
| Connexion coupée | Bandeau bloquant collant + barre de module | « ⛔ Connexion perdue : vos prochaines saisies ne seront pas enregistrées. Reconnexion en cours… » ; cases désactivées |
| Lecture seule (droits, promotion fermée) | Bandeau d'information | « ⓘ Lecture seule : la promotion S3 D FI est fermée à la modification. Les responsables gardent la main. » Consignes de saisie, boutons d'ajout et de retrait masqués |
| Promotion verrouillée | Bandeau d'information + pastille « 🔒 verrouillée » | « Lecture seule pour tous : la promotion … est verrouillée. » |
| Année par défaut | Barre d'application | Année en pastille ; pas de bandeau |
| Autre année | Bandeau violet sous la barre d'application, présent sur tous les écrans | « Vous travaillez sur 2027-2028, pas sur l'année en cours. » (règle du 10/12/2026 : deux couleurs seulement, toujours avec ce texte) |
| Année close | Même bandeau violet | « Année close : lecture seule. » ; tous les écrans en lecture seule |
| Modifié depuis l'export | Pastille d'information dans la barre de module | « ⓘ Modifié depuis l'export » |

## 9. Accessibilité

- Cible : RGAA 4.1 et WCAG 2.2 niveau AA. Les contrastes de la section 3 sont calculés ; tout nouveau jeton doit passer par `contrastes.py`.
- Jamais la couleur seule (critère 3.1) : icône, texte, motif ou forme pour chaque état. Le site de l'UPPA est justement en défaut sur ce point.
- **Focus** toujours visible : anneau double blanc et accent, lisible sur tous les fonds. Ordre de tabulation : barre de module, barre de cellule, grille, puis bas de page.
- **Grille** :
  - tableau de données avec en-têtes associés (`th`, `scope`), ou motif ARIA « grid » avec navigation aux flèches ;
  - chaque case annonce sa semaine, son enseignant, son type et sa valeur ;
  - le détail d'une case s'atteint au clavier par la barre de cellule ;
  - les changements faits par les autres sont annoncés de façon discrète (zone `aria-live="polite"` résumée, sans annoncer chaque frappe).
- **Agrandissement** : utilisable à 200 % ; la barre de module passe sur deux lignes et la grille défile dans son cadre (critère 1.4.10 : défilement à deux dimensions admis pour un tableau de données).
- **Animations** : respect de `prefers-reduced-motion` (pas d'éclair).
- **Couleurs déclarées en CSS uniquement par des variables**, toujours par paire fond et texte (critère 10.5).

## 10. Logo et mentions

- **Ce document n'intègre pas le logo de l'UPPA** et n'en décrit pas les règles détaillées : elles ne sont pas publiques (section 2). Avant toute utilisation, il faut se procurer la charte (versions du logo, zone de protection, taille minimale, fonds autorisés, déclinaisons par collège ou composante) et demander l'accord du service communication.
- **Usage interne à l'UPPA** [proposition, à valider avec le service communication] : le logo de l'université (ou de l'IUT, s'il en a une déclinaison) peut apparaître dans la barre d'application et sur l'écran de connexion, à côté du nom « La planif ». Ce nom reste l'identité de l'outil, et l'application n'imite pas le site de l'université.
- **Logiciel libre réutilisable par d'autres établissements** :
  - le code publié ne contient **aucun logo ni aucune marque de l'UPPA** ;
  - la marque est un thème : logo, nom de l'établissement et groupe de jetons « marque », fournis par chaque établissement dans sa configuration ;
  - le thème par défaut est neutre ;
  - la licence du logiciel ne s'étend pas aux marques ; il faut le préciser dans le README (« les logos et marques des établissements restent la propriété de leurs titulaires »).
- **Mentions** : dans le pied de page ou la page « À propos », indiquer le nom de l'outil, sa version, l'établissement qui l'exploite, la licence, le lien vers la déclaration d'accessibilité et un contact.
