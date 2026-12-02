# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 (sortie statique, `output: 'static'`), Tailwind CSS 4, `@astrojs/sitemap`.
Décidé par l'utilisateur avant ce chantier (voir CLAUDE.md) : aucun adaptateur
serveur, hébergement mutualisé o2switch qui ne sert que des fichiers statiques.

## Users

Dirigeants de TPE/PME et indépendants français qui font eux-mêmes une partie
de leur administratif : artisans, pharmaciens, biologistes de laboratoire,
architectes, agents immobiliers, garagistes, fleuristes, boulangers, et plus
largement dirigeants de PME. Ils viennent sur le site parce que des tâches
répétitives (emails, relances, devis/factures, saisie de commandes) leur
prennent un temps qu'ils voudraient consacrer à leur métier. Peu d'entre eux
ont un vocabulaire technique IA ; ils jugent sur la clarté du résultat et la
compatibilité avec leurs outils existants, pas sur la sophistication
technologique affichée.

## Product Purpose

Aflaak Innovations vend des automatisations par IA (agents IA connectés aux
outils existants du client) qui prennent en charge des tâches administratives
répétitives : réponses clients, prise de rendez-vous, facturation et
relances, saisie de commandes. Le succès pour le visiteur : comprendre en
quelques secondes que le problème qu'il vit (temps perdu sur de
l'administratif à faible valeur) a une solution concrète, compatible avec ses
outils actuels, et obtenir un premier rendez-vous (appel/audit).

## Positioning

Le mécanisme que personne d'autre dans ce marché ne peut revendiquer
honnêtement à l'identique : des agents IA branchés sur les outils que le
client utilise déjà (messagerie, agenda, logiciel métier), sans changement de
logiciel imposé et sans promesse chiffrée non prouvée. Le gain de temps
annoncé vient toujours des chiffres saisis par le visiteur lui-même (le
simulateur), jamais d'une moyenne de marché ou d'un cas client inventé.

## Operating Context

- Le visiteur arrive généralement depuis une recherche ou une recommandation,
  sur mobile dans une bonne partie des cas (cible artisans/commerçants).
- Le point d'entrée commercial est un appel/audit (pas d'achat en ligne, pas
  de panier, pas de compte).
- Le formulaire de contact alimente un workflow n8n externe (webhook) ; le
  site n'a pas de backend propre.
- Les métiers cibles manipulent des documents réglementés ou sensibles
  (dossiers patients en pharmacie/laboratoire, dossiers immobiliers) : la
  confidentialité des données est un sujet de réassurance récurrent, pas un
  détail.

## Capabilities et Constraints

- Site 100% statique, aucune route API, aucun SSR : le simulateur et le
  formulaire tournent entièrement côté client.
- Aucun chiffre, logo client ni témoignage réel disponible à ce jour : toute
  preuve doit venir du simulateur (chiffres saisis par le visiteur),
  d'exemples sectoriels explicitement étiquetés illustratifs, ou d'une
  hypothèse de calcul sourcée et affichée.
- Pas de captcha Google (RGPD) : le honeypot est la seule défense anti-spam du
  formulaire de contact.
- Polices auto-hébergées uniquement, aucune police servie depuis un CDN
  tiers (RGPD : pas d'appel réseau tiers avant action du visiteur).
- Société éditrice (AFLAAK INNOVATIONS LTD, immatriculée au Royaume-Uni) et
  ses coordonnées légales : disponibles dans `docs/site-actuel/mentions-legales.md`
  et `docs/site-actuel/confidentialite.md` (contenu du site WordPress actuel,
  source de référence). Les éléments qui restent à confirmer pour ce nouveau
  site (adresse définitive affichée publiquement, sous-traitants réellement
  utilisés sur le nouveau site puisque Calendly et Google Analytics ne sont
  pas repris ici) sont marqués `[À COMPLÉTER]` dans les pages légales.

## Brand Commitments

- Nom : Aflaak Innovations (anciennement AFLAAK INNOVATIONS LTD dans les
  mentions légales reprises).
- Ton : français, direct, phrases courtes, sans formules creuses ni
  superlatifs vides (règle CLAUDE.md, non négociable).
- Direction visuelle imposée par l'utilisateur (CLAUDE.md) : futuriste sobre,
  fond sombre, un seul accent lumineux. C'est une contrainte liante, pas une
  piste parmi d'autres.
- Promesse formulée par l'utilisateur : faire ressentir en moins de dix
  secondes le contraste entre la charge administrative répétitive et le
  temps rendu au dirigeant.

## Evidence on Hand

- `docs/site-actuel/*.md` : export texte du site WordPress aujourd'hui en
  ligne (accueil, mentions légales, politique de confidentialité). Source de
  messages, offres, méthode, engagements, FAQ à reprendre et améliorer dans
  la forme, jamais dans les chiffres.
- `../aflaak-site/directions/*.html` : trois comps HTML explorés lors d'un
  chantier précédent (non retenu, refonte WordPress abandonnée). Consultés
  comme référence de ton et de contraintes anti-slop déjà validées pour ce
  client, pas copiés tels quels.
- Aucune référence client, aucun chiffre de gain réel, aucun témoignage :
  absence confirmée, à ne jamais combler par une invention.

## Product Principles

1. La preuve vient du visiteur, jamais de nous : tout chiffre affiché sort du
   simulateur ou porte l'étiquette "exemple illustratif" avec son hypothèse
   de calcul visible.
2. Compatibilité avant nouveauté : le message central est que les outils du
   client restent en place ; l'IA s'ajoute, ne remplace rien d'imposé.
3. Sobriété technique : futuriste veut dire précis et maîtrisé, pas saturé
   d'effets ni de vocabulaire IA générique.
4. Un site lisible sans JavaScript et sans animation : les îlots interactifs
   (simulateur, formulaire, animations) améliorent, ne conditionnent jamais
   la compréhension.
5. Accessible par défaut : clavier, lecteur d'écran, contraste AA,
   `prefers-reduced-motion` respecté partout, pas seulement en théorie.

## Accessibility & Inclusion

Standard requis par l'utilisateur (CLAUDE.md) : WCAG AA minimum, navigation
clavier complète, `prefers-reduced-motion: reduce` coupe les animations (pas
seulement ralenties), un seul H1 par page, contenu lisible sans JavaScript.
