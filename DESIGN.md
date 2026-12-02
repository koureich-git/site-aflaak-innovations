---
name: Aflaak Innovations
description: Site vitrine d'automatisation administrative par IA pour TPE et independants francais
colors:
  carbon: "#12141A"
  carbon-raised: "#1A1D24"
  carbon-overlay: "#20242B"
  carbon-line: "#2B2F38"
  paper: "#ECEDEF"
  paper-dim: "#9299A3"
  brass: "#E3A64C"
  brass-text: "#12141A"
  signal-error: "#E8604A"
  signal-success: "#6FBE8F"
typography:
  display:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0.01em"
  data:
    fontFamily: "'IBM Plex Mono', monospace"
    fontSize: "1rem"
    fontWeight: 500
    letterSpacing: "0em"
rounded:
  none: "0px"
  field: "2px"
  dial: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
  4xl: "96px"
  5xl: "128px"
components:
  button-primary:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.brass-text}"
    rounded: "{rounded.none}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.brass-text}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "14px 28px"
  field-input:
    backgroundColor: "{colors.carbon-raised}"
    textColor: "{colors.paper}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
---

# Design System: Aflaak Innovations

## Overview

**Creative North Star : « Le cadran de precision »**

Aflaak automatise des gestes que des artisans, pharmaciens, biologistes,
architectes, agents immobiliers ou garagistes connaissent tous : mesurer
juste, au bon moment, sans a peu pres. Le monde visuel ne cite pas un
terminal ni un tableau de bord logiciel ; il cite l'instrument de precision
physique que ces metiers respectent deja : le cadran gradue d'un pied a
coulisse, d'une balance de precision ou d'un comparateur. Fond carbone
profond, graduations fines qui structurent sans décorer, et une seule
aiguille lumineuse (l'accent laiton) qui désigne ce qui compte à cet
instant : l'action a faire, le chiffre qui vient d'être mesuré.

Le systeme est volontairement austere : pas de dégradés, pas de verre, pas
de grille de fond façon terminal. La précision vient de l'alignement, de la
graduation et de la rareté de l'accent, jamais de l'empilement d'effets.
Densité moyenne-haute sur desktop (l'instrument est dense), respirante sur
mobile (une mesure a la fois).

**Key Characteristics :**
- Fond carbone quasi noir a dominante bleu-gris froid, jamais pur noir.
- Un seul accent lumineux (laiton chaud) : rare, jamais décoratif, toujours
  porteur de sens (action, mesure, etat actif).
- Graduations fines (traits 1px) comme seul ornement : elles structurent
  des sections ou une echelle reelle, jamais un quadrillage de fond.
- Typographie unique (IBM Plex Sans) portée par le poids et l'echelle, pas
  par une deuxieme police display ; le mono (IBM Plex Mono) reserve aux
  donnees chiffrees reelles (simulateur, dates), jamais en costume
  "technique".
- Zéro ombre portée : la profondeur vient de la superposition de tons
  (carbone → carbone releve) et des graduations, jamais d'un flou.
- Angles droits partout, sauf le disque du cadran lui-même (motif
  signature, geometrie volontaire, pas une carte arrondie générique).

## Colors

Palette resserree a deux roles : le fond carbone (froid, profond, en trois
tons) et l'accent laiton (chaud, rare). Aucun degrade, aucune couleur de
decoration ajoutee pour "faire futuriste".

### Primary
- **Laiton** (`#E3A64C`) : l'aiguille du cadran. Boutons primaires, liens
  actifs, focus visible, valeur mise en avant dans le simulateur, element
  anime de la rupture. Jamais applique a plus d'un element par vue ; sa
  rarete est ce qui lui donne du poids.

### Neutral
- **Carbone** (`#12141A`) : fond de page, le plus sombre.
- **Carbone releve** (`#1A1D24`) : panneaux, champs de formulaire, cartes de
  contenu — un ton au-dessus du fond, jamais une bordure colorée pour
  signaler l'elevation.
- **Carbone overlay** (`#20242B`) : survol, etat actif des elements
  interactifs sur carbone releve.
- **Graduation** (`#2B2F38`) : traits de separation, bordures de champs,
  graduations du cadran. Un ton, un seul usage : tracer, jamais remplir.
- **Papier** (`#ECEDEF`) : texte principal. Un blanc cassé choisi pour
  réduire l'éblouissement sur fond tres sombre.
- **Papier attenue** (`#9299A3`) : texte secondaire, légendes, placeholder.
  Toujours teinté depuis la meme famille froide que le papier, jamais un
  gris neutre plaqué.

### Named Rules
**La regle de l'aiguille unique.** Le laiton n'apparait jamais deux fois
dans la meme zone de lecture pour deux significations differentes : s'il
marque le CTA principal, rien d'autre dans le meme champ visuel n'emprunte
sa couleur a titre decoratif.

## Typography

**Police unique :** IBM Plex Sans (texte, titres, labels), portee par le
poids (400 a 700) et l'echelle, pas par une seconde famille display.
**Police de donnee :** IBM Plex Mono — strictement reservee aux chiffres
mesures (resultats du simulateur, dates des pages legales, references de
dossier). Jamais utilisee comme ornement "tech" sur un libelle ordinaire.

**Caractere :** Plex Sans a une geometrie legerement technique (dessinee
pour IBM comme police d'ingenierie) qui sert la metaphore du cadran sans
jouer la carte du gothique futuriste. Le mono reprend la meme famille :
continuite, pas de rupture de voix entre texte et donnee.

### Hierarchie
- **Display** (600, `clamp(2.75rem, 6vw, 4.75rem)`, line-height 1.05,
  tracking -0.02em) : H1 de chaque page, un seul par page.
- **Headline** (600, `clamp(1.75rem, 3vw, 2.5rem)`, line-height 1.15,
  tracking -0.01em) : H2 de section.
- **Title** (600, 1.25rem, line-height 1.3) : H3, intitules de bloc.
- **Body** (400, 1.0625rem, line-height 1.6, mesure 65-75ch) : paragraphes.
- **Label** (500, 0.8125rem, tracking 0.01em, casse de phrase — jamais tout
  capitales) : navigation, labels de formulaire, legendes.
- **Data** (mono 500, taille contextuelle, chiffres tabulaires) : resultats
  du simulateur, dates, references. Deux pas documentes : `1rem` en ligne
  dans un texte ; `clamp(2rem, 4vw, 2.75rem)` (`--text-data-size-lg`) pour
  la valeur affichee par le cadran (`Dial.astro`), seul lieu ou le chiffre
  mesure est aussi le sujet principal de l'ecran.

### Named Rules
**La regle du chiffre mesure.** Le mono n'habille jamais un mot ; il
n'apparait que devant un chiffre ou une donnee effectivement mesuree ou
calculee. Un libelle en mono sans chiffre a cote est une erreur de systeme.

## Layout

Grille asymetrique, alignement a gauche par defaut (jamais de bloc de texte
centre sur desktop ; le centrage reste reserve aux etats courts sans
hierarchie, comme un message de confirmation isole). Conteneur principal
`max-width: 72rem`, marges fluides (`clamp` base sur `1rem`-`2.5rem`).

Rythme vertical sur une echelle de 8px (`--space-xs` a `--space-5xl`,
4/8/16/24/32/48/64/96/128px). Plus d'espace au-dessus d'un titre de section
qu'en dessous, systematiquement. Les sections majeures sont separees par un
trait de graduation pleine largeur (1px, `--carbon-line`) plutot que par un
fond de couleur alterne.

Sur les pages a donnees (simulateur, panneau de resultat), une **rampe de
mesure** verticale (traits de graduation espaces regulierement) borde le
panneau de resultat a gauche sur desktop : c'est une echelle reelle, pas un
quadrillage decoratif, et elle disparait sur mobile faute de place pour
rester lisible.

Breakpoints : 480px (mobile large), 768px (tablette), 1024px (desktop
etroit), 1280px (desktop). Mobile d'abord : chaque page se concoit en une
colonne avant d'etre etendue.

## Elevation & Depth

Systeme plat par tonalite : aucune ombre portee nulle part dans le site. La
profondeur vient uniquement de la superposition de tons neutres (carbone →
carbone releve → carbone overlay) et des traits de graduation. Le seul
halo lumineux autorise est fonctionnel : l'anneau de focus clavier (contour
2px laiton, decale de 3px, jamais un flou).

### Named Rules
**La regle du plat.** Si un element semble "flotter", c'est par contraste
de ton ou par un trait, jamais par une ombre. Une ombre apparue dans le
code est une erreur a corriger, pas une variante a documenter.

## Shapes

Angles droits par defaut sur toute l'interface (boutons, champs, panneaux,
images) — un pied a coulisse ne arrondit pas sa regle. Seule exception,
volontaire et signature : le disque du cadran (motif circulaire utilise
dans les animations et le compteur du simulateur), `border-radius: 50%`.
Les champs de formulaire tolerent un radius minimal de 2px pour rester
confortables au toucher sans evoquer une carte SaaS.

### Named Rules
**La regle de l'equerre.** Un radius superieur a 2px sur un element qui
n'est pas le disque du cadran est une derive a corriger immediatement.

## Components

### Boutons
- **Forme :** angles droits (0px), hauteur minimale 44px (cible tactile).
- **Primaire :** fond laiton (`#E3A64C`), texte carbone (`#12141A`),
  padding `14px 28px`, poids 600. Pas de degrade, pas d'ombre.
- **Survol/Focus :** le bouton primaire s'eclaircit legerement (overlay
  blanc 8%) ; le focus clavier ajoute le contour laiton 2px/offset 3px sur
  tous les boutons, y compris au survol souris.
- **Secondaire :** fond transparent, bordure 1px `--carbon-line`, texte
  papier ; au survol, bordure laiton.

### Champs (formulaire contact, simulateur)
- **Style :** fond carbone releve, bordure 1px `--carbon-line`, radius 2px,
  texte papier, placeholder en papier attenue.
- **Focus :** bordure laiton 2px, pas de glow flou.
- **Erreur :** bordure `signal-error` (`#E8604A`) + message texte sous le
  champ, jamais une icone seule.

### Panneaux / Conteneurs
- **Angles :** droits.
- **Fond :** carbone releve sur fond carbone ; pas d'empilement de cartes
  identiques — un panneau porte un contenu qui le justifie (resultat du
  simulateur, formulaire), jamais une grille de trois blocs icone+titre.
- **Bordure :** 1px `--carbon-line` quand une separation nette est utile ;
  sinon le contraste de ton suffit.

### Navigation
- Label en casse de phrase, jamais tout capitales. Etat actif marque par un
  trait laiton de 2px sous le lien, pas par un fond colore. Sur mobile, menu
  plein ecran carbone avec liste verticale, cible tactile 44px minimum.

### Le cadran (motif signature)
Disque fin (anneau 1-2px `--carbon-line`) avec graduations courtes
peripheriques et une aiguille laiton. Utilise dans l'animation "le temps
rendu" (le compteur d'heures) et, en version statique simplifiee, comme
repere visuel du simulateur. Jamais duplique en decoration gratuite ailleurs
sur le site : un seul cadran vivant par page qui en contient un.

## Do's and Don'ts

### Do :
- **Do** garder le laiton pour un seul element porteur de sens par ecran.
- **Do** utiliser les traits de graduation pour structurer (separateurs de
  section, rampe de mesure), jamais pour decorer en fond de page entier.
- **Do** aligner les blocs de texte a gauche ; reserver le centrage aux
  etats courts et isoles (confirmation, erreur globale).
- **Do** reserver le mono IBM Plex Mono aux chiffres reellement mesures ou
  calcules.
- **Do** garder les angles droits partout sauf le disque du cadran.

### Don't :
- **Don't** utiliser dégradé de texte, violet/indigo, vert acide ou
  vermillon comme accent : la palette est carbone + laiton, point.
- **Don't** empiler trois cartes identiques icone+titre+texte comme
  structure de page.
- **Don't** ajouter un libelle "eyebrow"/kicker au-dessus d'un titre : le
  titre porte seul l'information.
- **Don't** utiliser le mono, un fond en grille de pixels ou un statut
  clignotant "systeme operationnel" comme costume "technologique" — ce sont
  des decors, pas des donnees.
- **Don't** ajouter une ombre portee, un glassmorphism ou un flou
  decoratif : le systeme est plat par tonalite.
- **Don't** utiliser un emoji ou un glyphe Unicode a la place d'une icone :
  toute icone est un trait SVG dessine, poids et style constants.
