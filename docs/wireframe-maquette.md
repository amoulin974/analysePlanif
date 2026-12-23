# Wireframe « Remplir une maquette »

Page `/wireframes/maquette` (22/12/2026, itération 3). Cas UC-33, UC-20 et UC-3 ; actions 2.1.2, 2.1.3, 2.1.8, 2.1.9, 2.1.11 et 2.2.1.
Fichiers : `templates/wireframe/maquette.html.twig`, `public/js/wireframe-maquette.js`, `public/css/wireframe-maquette.css`. Codes, effectifs et heures fictifs ; import et génération simulés.

## Décisions du responsable (22/12/2026)

- Le classeur Excel de l'université est trop compliqué et source d'erreurs : la planif le remplace par un formulaire en plusieurs pas, puis le génère.
- On liste d'abord les étapes (VET), puis on remplit chacune, l'une après l'autre : UE, modules, coefficients, heures et partage.
- On peut saisir, ou importer le fichier de l'université.
- Plusieurs personnes remplissent la maquette en même temps.
- Pour un module mutualisé, on indique les types de cours communs (CM, TD, TP, un ou plusieurs) et l'étape qui porte. Les autres types restent à chaque étape.
- D'après le numéro, un module est commun aux parcours s'il a deux numéros de parcours (« R5.A.14 = R5.D.12 ») ou aucun (« R5.03 »).
- Les heures de projet vont sur la ligne « Encadrement pédagogique », présente dans chaque semestre de chaque étape, hors UE ; elles ne sont pas forcément devant les étudiants. Pas d'heures de projet par module.
- Pour chaque module : le type d'enseignement (présentiel par défaut, distanciel, hybride) et un commentaire facultatif, repris dans le fichier (23/12/2026).
- Pour l'instant, toute maquette est considérée comme votée ; ses modifications sont tracées (23/12/2026).
- Le formulaire a aussi les voies d'accès de l'étape, le caractère obligatoire ou optionnel des UE et des modules, les cours qui comptent pour l'obligation légale TEDS, et le code Apogée commun d'un module partagé, facultatif, saisi avec le partage. La colonne « Conférencier » du fichier reste vide ; le surplus de la v1 est abandonné (24/12/2026).
- Chaque étape s'exporte dans un fichier Excel, que l'on modifie puis réimporte ; ses modifications sont prises en compte (23/12/2026).
- Initiaux et alternants sont dans la même étape ou dans des étapes différentes, selon les années : le partage est possible entre toutes les étapes d'une même année.

## Ergonomie (relectures ergonome et webdesigner, recommandations acceptées le 22/12/2026)

- Saisie : la case atteinte est sélectionnée, Entrée et les flèches haut et bas changent de ligne, Échap rétablit la valeur ; un texte qui n'est pas un nombre est refusé avec un message et la valeur précédente est gardée.
- Trois états, jamais mélangés : « à corriger » (faux), « à remplir » (pas encore saisi), « à vérifier » (n'empêche rien). La coche ✓ veut toujours dire « complet », jamais « choisi ».
- Les contrôles tiennent sur une ligne ; « Voir » déplie la liste, dont chaque point mène à sa case.
- Coefficients et heures : en-têtes, colonne Module et totaux restent visibles. Écart voulu avec l'écran d'un module, car ici le total est le but de la saisie.
- Heures portées ailleurs : le nombre et « → A », en lecture seule ; « compté dans… » si l'étape ne compte rien. Quand le porteur change, les heures communes passent au nouveau porteur.
- Groupes : la valeur de l'étape est en gris, sans cadre ; une valeur propre au module est encadrée, en gras.
- Module commun d'après son numéro mais non partagé : on répond « partager » ou « garder séparé ».
- Retrait : confirmation sur place si des données sont perdues, puis « Annuler ». Une étape ou un module qui porte des heures communes ne se retire pas avant d'avoir changé l'étape qui porte.
- Import : chaque point du fichier demande une réponse ; rien n'est importé avant.
- Fichier d'une étape (bouton « Excel ») : un onglet par pas, distinct du fichier de l'université. Au retour, comparaison à trois (copie faite à l'export, planif, fichier) : changements avant et après à cocher ; choix demandé si les deux côtés ont changé, si une ligne manque ou si une valeur est fausse ; heures portées ailleurs non reprises ; import annulable.
- Fichier définitif seulement s'il ne reste rien à corriger ni à remplir ; un brouillon est toujours possible.

## À maquetter plus tard

- Import du fichier de l'université : même détail avant et après, et même annulation, que pour le fichier d'une étape.
- Saisie à plusieurs (présence sur l'étape et la case, conflit) et collage depuis Excel.
- L'état « en projet » et le passage à « votée ».
- Le travail personnel ne figure pas dans le fichier de l'université : gardé dans la planif seulement.
