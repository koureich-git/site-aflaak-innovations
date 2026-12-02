# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 (sortie statique, `output: 'static'`), Tailwind CSS 4, `@astrojs/sitemap`.
Decide par l'utilisateur avant ce chantier (voir CLAUDE.md) : aucun adaptateur
serveur, hebergement mutualise o2switch qui ne sert que des fichiers statiques.

## Users

Dirigeants de TPE/PME et independants francais qui font eux-memes une partie
de leur administratif : artisans, pharmaciens, biologistes de laboratoire,
architectes, agents immobiliers, garagistes, fleuristes, boulangers, et plus
largement dirigeants de PME. Ils viennent sur le site parce que des taches
repetitives (emails, relances, devis/factures, saisie de commandes) leur
prennent un temps qu'ils voudraient consacrer a leur metier. Peu d'entre eux
ont un vocabulaire technique IA ; ils jugent sur la clarte du resultat et la
compatibilite avec leurs outils existants, pas sur la sophistication
technologique affichee.

## Product Purpose

Aflaak Innovations vend des automatisations par IA (agents IA connectes aux
outils existants du client) qui prennent en charge des taches administratives
repetitives : reponses clients, prise de rendez-vous, facturation et
relances, saisie de commandes. Le succes pour le visiteur : comprendre en
quelques secondes que le probleme qu'il vit (temps perdu sur de
l'administratif a faible valeur) a une solution concrete, compatible avec ses
outils actuels, et obtenir un premier rendez-vous (appel/audit).

## Positioning

Le mecanisme que personne d'autre dans ce marche ne peut revendiquer
honnetement a l'identique : des agents IA branches sur les outils que le
client utilise deja (messagerie, agenda, logiciel metier), sans changement de
logiciel impose et sans promesse chiffree non prouvee. Le gain de temps
annonce vient toujours des chiffres saisis par le visiteur lui-meme (le
simulateur), jamais d'une moyenne de marche ou d'un cas client invente.

## Operating Context

- Le visiteur arrive generalement depuis une recherche ou une recommandation,
  sur mobile dans une bonne partie des cas (cible artisans/commercants).
- Le point d'entree commercial est un appel/audit (pas d'achat en ligne, pas
  de panier, pas de compte).
- Le formulaire de contact alimente un workflow n8n externe (webhook) ; le
  site n'a pas de backend propre.
- Les metiers cibles manipulent des documents reglementes ou sensibles
  (dossiers patients en pharmacie/laboratoire, dossiers immobiliers) : la
  confidentialite des donnees est un sujet de reassurance recurrent, pas un
  detail.

## Capabilities et Constraints

- Site 100% statique, aucune route API, aucun SSR : le simulateur et le
  formulaire tournent entierement cote client.
- Aucun chiffre, logo client ni temoignage reel disponible a ce jour : toute
  preuve doit venir du simulateur (chiffres saisis par le visiteur),
  d'exemples sectoriels explicitement etiquetes illustratifs, ou d'une
  hypothese de calcul sourcee et affichee.
- Pas de captcha Google (RGPD) : le honeypot est la seule defense anti-spam du
  formulaire de contact.
- Polices auto-hebergees uniquement, aucune police servie depuis un CDN
  tiers (RGPD : pas d'appel reseau tiers avant action du visiteur).
- Societe editrice (AFLAAK INNOVATIONS LTD, immatriculee au Royaume-Uni) et
  ses coordonnees legales : disponibles dans `docs/site-actuel/mentions-legales.md`
  et `docs/site-actuel/confidentialite.md` (contenu du site WordPress actuel,
  source de reference). Les elements qui restent a confirmer pour ce nouveau
  site (adresse definitive affichee publiquement, sous-traitants reellement
  utilises sur le nouveau site puisque Calendly et Google Analytics ne sont
  pas repris ici) sont marques `[A COMPLETER]` dans les pages legales.

## Brand Commitments

- Nom : Aflaak Innovations (anciennement AFLAAK INNOVATIONS LTD dans les
  mentions legales reprises).
- Ton : francais, direct, phrases courtes, sans formules creuses ni
  superlatifs vides (regle CLAUDE.md, non negociable).
- Direction visuelle imposee par l'utilisateur (CLAUDE.md) : futuriste sobre,
  fond sombre, un seul accent lumineux. C'est une contrainte liante, pas une
  piste parmi d'autres.
- Promesse formulee par l'utilisateur : faire ressentir en moins de dix
  secondes le contraste entre la charge administrative repetitive et le
  temps rendu au dirigeant.

## Evidence on Hand

- `docs/site-actuel/*.md` : export texte du site WordPress aujourd'hui en
  ligne (accueil, mentions legales, politique de confidentialite). Source de
  messages, offres, methode, engagements, FAQ a reprendre et ameliorer dans
  la forme, jamais dans les chiffres.
- `../aflaak-site/directions/*.html` : trois comps HTML explores lors d'un
  chantier precedent (non retenu, refonte WordPress abandonnee). Consultes
  comme reference de ton et de contraintes anti-slop deja validees pour ce
  client, pas copies tels quels.
- Aucune reference client, aucun chiffre de gain reel, aucun temoignage :
  absence confirmee, a ne jamais combler par une invention.

## Product Principles

1. La preuve vient du visiteur, jamais de nous : tout chiffre affiche sort du
   simulateur ou porte l'etiquette "exemple illustratif" avec son hypothese
   de calcul visible.
2. Compatibilite avant nouveaute : le message central est que les outils du
   client restent en place ; l'IA s'ajoute, ne remplace rien d'impose.
3. Sobriete technique : futuriste veut dire precis et maitrise, pas sature
   d'effets ni de vocabulaire IA generique.
4. Un site lisible sans JavaScript et sans animation : les ilots interactifs
   (simulateur, formulaire, animations) ameliorent, ne conditionnent jamais
   la comprehension.
5. Accessible par defaut : clavier, lecteur d'ecran, contraste AA,
   `prefers-reduced-motion` respecte partout, pas seulement en theorie.

## Accessibility & Inclusion

Standard requis par l'utilisateur (CLAUDE.md) : WCAG AA minimum, navigation
clavier complete, `prefers-reduced-motion: reduce` coupe les animations (pas
seulement ralenties), un seul H1 par page, contenu lisible sans JavaScript.
