# Wireframe : menu principal (`/wireframes/menu`)

Barre d'application de la planif, incluse dans tous les wireframes sauf la page « Pas encore accès ». Fichiers : `templates/wireframe/_menu.html.twig` (à inclure dans `<main>` avec la page courante), `public/js/wireframe-menu.js`, `public/css/wireframe-menu.css`, et la page `templates/wireframe/menu.html.twig` (simulation, pages « à concevoir » des entrées sans écran, tableau « Qui voit quoi »). Itération 2.

## Décisions du responsable (22/12/2026)

- Barre horizontale de 44 px en haut, regroupée par objet, construite selon les droits : un enseignant voit Modules · Mon service · Maquettes ; un responsable voit en plus Promotions, Export EDT, Services (avec le nombre de fiches à revoir), Bilans et Administration (Formations, Calendrier, Gérer les droits, Référentiels, Changer d'année).
- « La planif » mène à la liste des modules, ou au tableau de bord des problèmes à gérer (0.2.7) pour qui a la modification sur au moins une formation.
- Libellé « Export EDT ».
- La fiche d'une personne s'ouvre par Administration › « Gérer les droits » (liste des personnes) ou par le tableau de bord d'une formation.
- Aide générale : « Aide de la planif » dans le menu personnel, sous le nom (avis de l'ergonome) ; le panneau « Raccourcis » de chaque écran se termine par un lien vers elle.
- Toutes les recommandations des relectures sont appliquées.

## Décisions à garder

- Lien d'évitement « Aller au contenu » en premier.
- Navigation à volets : boutons avec `aria-expanded`, pas de rôle `menu` ; sous-menus ouverts au clic, jamais au seul survol ; un seul ouvert ; Échap le ferme et rend le focus au bouton ; un clic ailleurs ou le focus qui quitte le menu le ferme.
- Ordre : les trois entrées de l'enseignant d'abord (mêmes positions pour tous), puis celles du responsable dans l'ordre de l'année.
- Page courante : `aria-current`, trait de 3 px sous l'entrée et gras ; la place du gras est réservée, la barre ne bouge pas. La flèche ▾ pivote quand le volet est ouvert.
- Libellés distincts : « Contrôles à exporter » (Export EDT) et « Calendrier des contrôles » (Bilans).
- Année à droite : simple texte pour l'enseignant ; pour le responsable, une pastille cliquable qui mène à « Changer d'année » (l'entrée reste dans Administration). Autre année que l'année en cours : fond violet, liseré blanc de 2 px, « · autre année » et le bandeau violet ; pas de ⚠, réservé au statut « à vérifier ».
- Menu personnel : le nom (coupé au-delà de 12 caractères environ, nom complet en infobulle), sans avatar (réservé à la présence) ; « Aide de la planif », « Se déconnecter ».
- Sous les 1340 px de large (ou à 200 %) : un bouton « Menu » ouvre la liste, les sous-menus s'ouvrent sur place, le nom se réduit à des initiales dans un cercle vide, le nom complet restant lu.
- Survol des sous-menus neutre (fond d'en-tête) : le fond accent reste celui de la sélection dans la grille ; focus avec l'anneau double de la charte.
- Masqué en « Grille seule ». Sur l'écran d'un module, la barre du module est sur fond clair, avec le fil « Modules › R3.01 ».

## Charte (mise à jour le 22/12/2026, à la demande du responsable)

Nouvelles variables `--pl-marque-survol`, `--pl-marque-trait`, `--pl-marque-texte-2` et `--pl-survol` (plus aucun `rgba` dans le menu) ; section « Barre d'application et menus » de `data/charte/charte-planif.md` : une seule bande de marque par écran, avatar réservé à la présence, ⚠ réservé au statut « à vérifier ».
