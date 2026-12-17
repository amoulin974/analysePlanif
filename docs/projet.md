# Le projet et le site d'analyse

## Contexte

La planif (v1, « planifWAMP ») est une application PHP de l'IUT de Bayonne Pays Basque : planification des séances de chaque module semaine par semaine, calcul des services des enseignants, mises en paiement, exports vers l'emploi du temps (Hyperplanning). La v2 la remplace ; elle doit rester générique (utilisable par d'autres établissements, sur le modèle de ScoDoc) et s'intégrer au système d'information de l'université (CAS, Hyperplanning, ScoDoc).

L'analyse est menée avec la méthode BMAD et un « ancien développeur » de la v1 (cité sans nom) qui répond aux questions. Le développement se fera par itérations ; l'itération 1 est « Lister et planifier un module ».

## Organisation de l'analyse

- **Story map** : phases › étapes › tâches › actions. Chaque action a un code stable `étape.tâche.action` (ex. `3.4.2`) qui ne change jamais, même si l'action est déplacée.
- Pour chaque action : `v1` (écran et fonctionnement actuels) et `v2` (règles, décisions datées, questions). Colonne : `v1` (existe), `v2-minimum`, `plus-tard`. Pictos : `revoir`, `creer`, `vigilance`, `echange`.
- **Droits** (pas de rôles qui donnent des droits) : deux domaines (`planification`, `financier`) × deux niveaux (`lecture`, `modification`), sur un périmètre composante › département › formation › pôle › module (le financier s'arrête à la formation). L'enseignant a des droits sur les modules où il enseigne ; administrateur = drapeau. Les rôles (responsable de composante, de département, de formation, de pôle, de module) sont des contacts.
- **Cas d'utilisation** (UC-n) : acteurs, déclencheur, préconditions, scénario, variantes, résultat, actions couvertes. Un cas peut être validé ; s'il change ensuite, il redevient « modifié depuis la validation » (empreinte).
- **Exigences** : transversales (T1 travail à plusieurs, T2 plusieurs années, T3 pas de compensation entre types, T4 accessibilité, T5 petit écran, T6 générique), règles communes (R1…), non fonctionnelles (NF1…).
- **Questions** : destinataire (ancien développeur, emploi du temps, direction, à trancher), statut, réponse et date de décision.

## Structure de `data/import/analyse.json`

| Clé | Contenu | Champs |
| --- | --- | --- |
| `phases`, `etapes`, `taches` | story map | `code`/`numero`, `nom`, `ordre`, `phase`/`etape`, `presentation` (markdown) |
| `actions` | actions | `code`, `nom`, `tache`, `ordre`, `qui`, `v1`, `v2`, `colonne`, `pictos`, `roles`, `droit` (`domaine`, `niveau`, `perimetre`, `enseignant`), `iteration` |
| `cas` | cas d'utilisation | `code`, `titre`, `acteurs`, `declencheur`, `preconditions`, `scenario`, `variantes`, `resultat`, `actions` |
| `roles` | rôles (contacts) | `code`, `libelle`, `definition` |
| `donnees` | dictionnaire des données | `code`, `libelle`, `nature`, `type`, `taille`, `contraintes`, `regle`, `actions` |
| `exigences` | exigences | `code`, `categorie`, `ordre`, `titre`, `texte` |
| `termes` | glossaire | `terme`, `definition` |
| `questions` | questions et décisions | `texte`, `destinataire`, `statut`, `dateDecision`, `reponse`, `actions` |
| `objectifs` | cadre du produit | `objectif`, `indicateur`, `cible`, `ordre` |
| `iterations` | itérations | `numero`, `nom`, `objectif` |
| `textes` | textes des pages (markdown) | `accueil-intro`, `cadre-intro`, `droits-*`, `perimetre-*`… |

Une décision s'ajoute dans le texte `v2` de l'action, datée : « Règle (jj/mm/aaaa) : … » ; la question correspondante passe en `tranchee` avec sa réponse.

## Le site

- `src/Command/ImportAnalyseCommand.php` (`app:import`) : vide et recrée le contenu de l'analyse depuis le JSON, garde `Remarque` et `ValidationCas`.
- `src/Command/ExportRevueCommand.php` (`app:export-revue`) : exporte remarques et validations en JSON (hors dépôt : `data/export/`).
- Contrôleurs dans `src/Controller`, une page par rubrique : story map (`/`), cadre, droits et rôles, itérations, cas d'utilisation (remarques et validation), dictionnaire des données, exigences, wireframes, charte, questions, glossaire ; `/admin/mise-a-jour` met la base à jour sur un serveur sans ligne de commande.
- Menu (`templates/base.html.twig`, `public/js/menu.js`) : quatre menus déroulants dans l'ordre du travail d'analyse (1. Cadrer : cadre, exigences ; 2. Décrire le besoin : story map, droits et rôles, itérations ; 3. Spécifier : cas d'utilisation, dictionnaire des données ; 4. Concevoir : charte, wireframes), puis Questions (avec le nombre de questions ouvertes, fonction Twig `nb_questions_ouvertes()`) et Glossaire. Une nouvelle page s'ajoute dans la variable `menus` du gabarit. L'accueil reste la story map.
- Le filtre Twig `|glossaire` relie les termes du glossaire ; `|markdown_to_html` rend les textes.
- Les formulaires de revue portent un jeton anti-CSRF (`csrf_token('revue')`, sans session).
- Wireframes : `templates/wireframe/` (HTML, CSS et JS dans la page, données fictives, rien n'est enregistré).
