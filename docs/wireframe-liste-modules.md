# Liste des modules (`/wireframes/liste-modules`)

Wireframe cliquable de la liste des modules (itération 1), construit le 18/12/2026 à partir du plan du 16/12, relu par l'ergonome et le web designer, recommandations appliquées à la demande du responsable. Fichiers : `templates/wireframe/liste-modules.html.twig` et `public/css/wireframe-liste-modules.css`, qui reprend les composants de `wireframe-module.css`. Cas UC-34 ; actions 0.2.2, 3.1.1, 3.1.2, 3.1.3. Ouvrir un module mène à `/wireframes/module`.

## Décisions à garder

- **Filtres sur la page** (0.2.2, 3.1.1) : recherche par nom (usuel ou officiel) ou code Apogée ; périmètre (département, formation) ; promotion, parcours, nature, pôle. « Regrouper » (non, par promotion, par pôle) est à droite, séparé des filtres. L'année reste dans la barre d'application.
- **Tous les modules / Mes modules** (3.1.3) : bascule en tête de page ; activée d'office à la première visite d'un enseignant.
- **Filtres actifs** rappelés en jetons neutres (fond d'en-tête, pas la couleur info), retirables un à un, « Tout effacer » en lien. Le nombre de modules est annoncé seul (`role=status`), pas toute la zone. Une promotion filtrée donne un lien vers sa page.
- **Tableau** : première ligne d'en-tête à la couleur de marque (charte du 18/12/2026), figée ; tri par colonne (`aria-sort`, flèche ▲▼ de 12 px sur la colonne triée, ↕ seulement au survol) ; lignes de 36 px sans retour à la ligne (pôle et enseignants tronqués, en entier dans l'infobulle) ; toute la ligne ouvre le module ; nom usuel affiché, nom officiel en infobulle ; codes en chasse fixe.
- **Colonnes** : code Apogée, module, promotions (avec « ⓘ fermée » ou 🔒), nature, pôle, enseignants (deux noms puis « +n »), maquette en heures étudiant (pastille alignée à droite), alertes, lecture seule. Une pastille d'alerte mène aux alertes du module (`#alertes`). « Lecture seule » n'est écrit que quand c'est le cas, avec la raison.
- **Module partagé** : mention « partagé avec » ; en regroupement par promotion, un module commun dit « aussi dans S3 D FI ».
- **Liste vide** : le dit, rappelle les filtres actifs, propose de tout effacer ; texte propre à la personne sans module.
- Les filtres sont mémorisés dans le navigateur, page par page.

## À trancher (la maquette les montre sans les décider)

1. **Mémorisation des filtres** : 3.1.3 dit « mémorisé d'une connexion à l'autre » ; la question tranchée sur les réglages d'affichage dit « pour la session seulement » ; 0.2.2 dit « mémorisé page par page ». À régler par `/trancher`.
2. **Colonnes** : celles ci-dessus restent des hypothèses à valider avec les collègues.

## Simuler

Profils (responsable de formation, enseignant, personne sans module), grosse liste (80 modules), arrivée depuis un bilan avec lien de retour (3.1.2), oubli des filtres mémorisés.
