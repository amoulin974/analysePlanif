# Wireframe « Années » et « Calendrier »

Pages `/wireframes/calendrier?vue=annees` et `/wireframes/calendrier` (23/12/2026, itération 3). Cas UC-30, UC-11 et UC-16 ; actions 1.2.5, 1.3.1, 1.3.2, 1.3.5, 11.1.1, 11.1.3, 11.1.5.
Fichiers : `templates/wireframe/calendrier.html.twig`, `public/js/wireframe-calendrier.js`, et les fichiers communs de l'itération 3.

## Décisions du responsable (23/12/2026)

- On peut prolonger une année, et deux années peuvent se chevaucher : l'année suivante ne bouge pas.
- Semaine entre deux années : l'outil demande de commencer plus tôt ou de prolonger l'année précédente.

## Décisions à garder

- **Prolonger** : de 1 à 4 semaines à la fin. Les semaines communes sont signalées dans les deux années (« aussi dans 2027-2028 »). Une semaine ajoutée se retire, sauf si cela laissait une semaine hors de toute année.
- **Vocabulaire** : « Travailler sur 2027-2028 (moi seulement) » et « Définir par défaut pour tous ».
- **Premier lundi** : validé en quittant le champ ou par Entrée ; un autre jour est refusé. Les corrections de fériés restent.
- **Fériés** : modifiables pour toute la composante seulement ; en couleur neutre, ce n'est pas une anomalie. Un pont est une fermeture.
- **Volume maximal** : valeur héritée en gris, valeur propre en gras ; vider le champ reprend l'héritage.
- **Mois** : une semaine est rangée dans le mois de son jeudi.

## Plus tard

- Fermetures et jours d'ouverture (1.3.3, 1.3.4, itération 8), clôture (11.1.4) et reconduction (itération 7).
