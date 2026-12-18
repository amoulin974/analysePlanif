# Liste des modules (`/wireframes/liste-modules`) — plan, à construire

**État : plan proposé par le skill `/maquette` le 16/12/2026, pas encore validé ni construit.** Une fois la maquette construite et relue (ergonome, web designer), ce document deviendra celui des décisions, sur le modèle de `docs/wireframe-module.md`.

Itération 1. Cas UC-34 « Trouver et ouvrir un module » ; actions 3.1.1 (itération 1), 0.2.2 et 3.1.3 (itération 2), 3.1.2 (itération 4). Ouvrir un module mène à la maquette de l'écran d'un module (`/wireframes/module`).

## Ce qui est prévu

- **Filtres sur la page** (0.2.2, 3.1.1, 3.1.3) : périmètre (composante, département, formation) ; promotion, parcours, nature (ressource, SAÉ…), pôle ; recherche par nom ou code Apogée ; « Tous les modules / Mes modules ». Les filtres actifs sont rappelés en pastilles qu'on peut retirer une à une. L'année reste dans la barre d'application (bandeau violet pour une autre année).
- **Tableau** selon la charte : en-tête figé, lignes de 36 px, ligne entière cliquable pour ouvrir, actions secondaires dans un menu « … », codes en chasse fixe. Colonnes proposées : code Apogée, nom usuel du module (nom officiel en infobulle ; décision du 18/12/2026), promotions, nature, pôle, enseignants (résumé), avancement face à la maquette (« ✓ 42 / 42 h », « ⚠ 27 / 24 h »), compteurs d'alertes (« ⛔ 1 bloque l'export »), état de la promotion (ouverte, fermée, verrouillée).
- **Variantes d'UC-34** : module partagé avec la mention « partagé avec » sa formation porteuse ; ligne en lecture seule avec une pastille ⓘ qui dit pourquoi ; aucun résultat, avec le rappel des filtres actifs.
- **Zone « Simuler »** : profils (enseignant, responsable de formation, personne sans module), liste vide, grosse liste (80 modules), arrivée depuis un bilan avec lien de retour (3.1.2).
- **Fichiers** : `templates/wireframe/liste-modules.html.twig`, `public/css/wireframe-liste-modules.css`, route `wireframe_liste-modules` dans `WireframeController`, lien dans `templates/wireframe/index.html.twig`.

## À trancher (la maquette les montre sans les décider)

1. **Mémorisation des filtres, contradiction dans l'analyse** : 3.1.3 dit « mémorisé d'une connexion à l'autre » ; la question tranchée sur les réglages d'affichage dit « pour la session seulement » ; 0.2.2 dit « mémorisé page par page ». La maquette mémorise dans le navigateur ; à régler par `/trancher`.
2. **Colonnes du tableau** : non décrites dans l'analyse ; celles ci-dessus sont des hypothèses.
3. **Tri et regroupement** (par promotion, par pôle ou à plat) : non décidés ; tri par colonne et regroupement au choix dans « Simuler ».

## Suite

Valider ce plan, puis relancer `/maquette liste-modules UC-34` : construction, relecture en parallèle par les agents `ergonome` et `webdesigner`, choix des recommandations, puis mise à jour de ce document.
