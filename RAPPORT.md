# Rapport de livraison — site vitrine Aflaak Innovations

Chantier exécuté en autonomie complète par Claude (agent Hermes), sans
validation intermédiaire de l'utilisateur, conformément à la consigne de
délégation. Ce document récapitule les décisions, les résultats et les
points qui demandent encore une décision humaine.

## 1. Pages créées

| Page | Fichier | Contenu |
| :--- | :--- | :--- |
| Accueil | `src/pages/index.astro` | Promesse, douleur (boucle administrative), mécanisme en 3 points, preuve illustrative étiquetée, CTA |
| Offres par métier | `src/pages/offres.astro` | Une section par cible (pharmacie, laboratoire, artisan, agence immobilière, architecte, commerce de bouche, garage) : problème / automatisé / résultat attendu |
| Comment ça marche | `src/pages/methode.astro` | Méthode en 4 étapes : audit, conception, mise en place, suivi |
| Simulateur | `src/pages/simulateur.astro` | Choix du métier, saisie des heures/semaine, calcul et animation heures/mois et heures/an, hypothèse affichée, `aria-live` |
| À propos | `src/pages/a-propos.astro` | Pourquoi l'entreprise existe, approche, engagements, fondateur |
| Contact | `src/pages/contact.astro` | Formulaire (nom, e-mail, métier, message), POST JSON vers `PUBLIC_CONTACT_WEBHOOK`, validation client, honeypot |
| Mentions légales | `src/pages/mentions-legales.astro` | Éditeur (AFLAAK INNOVATIONS LTD, Companies House 17438718), hébergeur (o2switch), propriété intellectuelle |
| Confidentialité | `src/pages/confidentialite.astro` | Données collectées, finalités, sous-traitants, droits RGPD |
| 404 | `src/pages/404.astro` | Page d'erreur, lien retour |

Composants : `src/components/LoopRupture.astro` (boucle + rupture, SVG
animé), `src/components/Dial.astro` (cadran de résultat, utilisé sur
l'accueil en exemple illustratif et sur le simulateur en calcul réel).
Script partagé : `src/scripts/dial.js` (animation du cadran et du compteur
via `requestAnimationFrame`, point d'entrée `animateDialValue` /
`initAutoDials`).

Layout commun : `src/layouts/Layout.astro` — header, navigation (desktop +
menu mobile en `<details>`), pied de page avec liens légaux, meta SEO par
page, Open Graph, JSON-LD `ProfessionalService`.

## 2. Décisions de design

- **Direction** : futuriste sobre — fond carbone (`#12141A`), accent laiton
  unique (`#E3A64C`), typographie IBM Plex Sans/Mono auto-hébergée, grille
  nette à 8px. Aucun dégradé de texte, aucune ombre lumineuse, aucune
  illustration « IA » générique : voir `DESIGN.md` pour la charte complète
  et `PRODUCT.md` pour le produit.
- **Tokens** : toutes les valeurs de couleur, typographie, espacement et
  rayon sont des variables CSS dans `src/styles/global.css`, aucune valeur
  codée en dur dans les composants (vérifié par le détecteur, voir §4).
- **Token ajouté en cours de chantier** : `--text-data-size-lg` (
  `clamp(2rem, 4vw, 2.75rem)`), pour la valeur affichée par le cadran
  (`Dial.astro`) — seul endroit où le chiffre mesuré est aussi le sujet
  principal de l'écran, donc plus grand que le texte de données en ligne
  (`--text-data-size: 1rem`). Documenté dans `DESIGN.md`.
- **Animations** : trois moments prévus par le brief, pas plus — boucle
  administrative (`LoopRupture.astro`), rupture par l'automatisation (même
  composant, transition), compteur d'heures piloté par le simulateur
  (`dial.js`). Techniques : SVG animé, CSS transforms, pas de
  scroll-jacking. `prefers-reduced-motion: reduce` coupe toutes les
  animations (règle non négociable, testée).
- **Aucun chiffre, logo ou témoignage inventé** : le simulateur fait
  calculer le visiteur avec ses propres chiffres ; les scénarios sectoriels
  sont étiquetés « Exemple illustratif, pas un résultat client » ; les
  informations société manquantes sont marquées `[À COMPLÉTER]` plutôt que
  remplies arbitrairement (liste complète en §6).

## 3. Résultats du build

```
npm run build
```

Dernière exécution : succès, 9 pages générées, aucune erreur ni warning.

```
21:51:39 [build] output: "static"
21:51:39   ├─ /404.html
21:51:39   ├─ /a-propos/index.html
21:51:39   ├─ /confidentialite/index.html
21:51:39   ├─ /contact/index.html
21:51:39   ├─ /mentions-legales/index.html
21:51:39   ├─ /methode/index.html
21:51:39   ├─ /offres/index.html
21:51:39   ├─ /simulateur/index.html
21:51:39   ├─ /index.html
21:51:39 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
21:51:39 [build] 9 page(s) built in 656ms
21:51:39 [build] Complete!
```

Build systématiquement relancé après chaque page et après les corrections
du §4 ; aucune régression constatée.

## 4. Résultats du détecteur et audit impeccable

### Détecteur (`impeccable detect src --json`)

Première passe sur l'ensemble de `src/` (au-delà du hook par fichier déjà
actif à chaque modification) : **2 signalements**, tous deux corrigés :

1. `design-system-font-size` — `src/components/Dial.astro:98`, taille de
   police littérale `clamp(2rem, 4vw, 2.75rem)` hors de l'échelle
   documentée. **Correction** : création du token `--text-data-size-lg`
   dans `global.css`, utilisation dans `Dial.astro`, documentation ajoutée
   dans `DESIGN.md`.
2. `design-system-font-size` — `src/pages/index.astro:159`, `.hero-lead`
   avec un `font-size: 1.1875rem` littéral. Vérification croisée : seule
   page du site avec cette surcharge (les 7 autres pages héritent de la
   taille de corps par défaut). **Correction** : suppression de la
   surcharge.

Deuxième passe après corrections : **0 signalement** (`[]`).

### Audit manuel des 5 dimensions (`reference/audit.md`)

| Dimension | Résultat |
| :--- | :--- |
| Implementation Integrity | Détecteur propre après corrections ci-dessus. |
| Theming | Couvert par le détecteur (police) ; couleurs et espacements 100 % en tokens, vérifié par lecture de tous les fichiers de style. |
| Accessibilité — contraste | Calcul WCAG (luminance relative) sur toutes les paires de couleurs utilisées : paper/carbon 15,72:1, paper-dim/carbon 6,41:1, paper/carbon-raised 14,40:1, paper-dim/carbon-raised 5,87:1, brass/carbon 8,61:1, brass-text/brass (bouton) 8,61:1, signal-error/carbon 5,44:1, signal-success/carbon 8,27:1, paper/carbon-overlay 13,29:1. Toutes ≥ 4,5:1 (AA), la plupart ≥ 7:1 (AAA). |
| Accessibilité — structure | Un seul `<h1>` par page (9/9 vérifiées). ARIA présent sur la navigation (`aria-label`, `aria-current`), les régions dynamiques (`aria-live` sur le statut du formulaire et le résultat du simulateur), le SVG décoratif (`aria-hidden`) et le SVG porteur de sens (`role="img"` + `aria-label`). |
| Accessibilité — clavier et focus | `:focus-visible` avec anneau laiton visible (`global.css`, repris sur les champs personnalisés de `contact.astro` et `simulateur.astro`). Aucun piège clavier (pas de `tabindex` positif, menu mobile en `<details>` natif). |
| Responsive — cibles tactiles | `min-height: 44px` vérifié sur tous les boutons et champs de formulaire (grep exhaustif). Les liens de navigation desktop/pied de page sont des liens texte en ligne avec espacement suffisant : exception documentée par la grille WCAG 2.5.8, le menu mobile équivalent fournit déjà des cibles de 44px sous 768px. |
| Performance — images | Aucune image matricielle dans tout le site (`<img>`/`astro:assets` : 0 résultat) — langage visuel 100 % SVG/CSS, donc rien à optimiser ou charger en différé. |
| Performance — code | Aucun `console.log`, `debugger`, `TODO`/`FIXME` résiduel dans `src/`. Build sans warning. |
| Mouvement | `prefers-reduced-motion: reduce` présent et coupe (pas seulement ralentit) dans `global.css`, `LoopRupture.astro`, `dial.js`. |

**Verdict** : aucun défaut P0/P1 constaté. Les deux signalements du
détecteur étaient des dérives P2 (cohérence du système de tokens), corrigés
à la source plutôt que contournés.

### Polish

Passe de vérification finale (`reference/polish.md`) : code et styles
relus page par page, aucune duplication ni style mort trouvé, terminologie
cohérente entre pages, aucun changement cosmétique nécessaire au-delà des
deux corrections du détecteur déjà appliquées.

## 5. Tests du simulateur

Logique (`src/pages/simulateur.astro`) : `heuresMois = heuresSemaine * 4`,
`heuresAn = heuresMois * 12`. Trois cas calculés à la main et vérifiés
contre le calcul :

| Cas | Heures/semaine saisies | Heures/mois (calcul) | Heures/an (calcul) | Conforme |
| :--- | :--- | :--- | :--- | :--- |
| Artisan | 6 | 24 | 288 | Oui |
| Pharmacie | 3,5 | 14 | 168 | Oui |
| Garage automobile | 10 | 40 | 480 | Oui |

Le cas à 3,5 h teste un nombre décimal : le résultat reste un entier exact
(14 et 168), pas d'arrêt sur un arrondi flottant (`toLocaleString` avec
`maximumFractionDigits: 1` affiche proprement `3,5` en entrée sans jamais
produire d'artefact comme `13.999999`). Le résultat est annoncé aux
lecteurs d'écran via `aria-live="polite"` sur `#resultat-texte`, et le champ
numérique comme le select sont utilisables au clavier seul.

## 6. `[À COMPLÉTER]` restants

| Emplacement | Donnée manquante |
| :--- | :--- |
| `src/layouts/Layout.astro` (JSON-LD `ProfessionalService`) | Adresse postale complète (rue, ville, code postal, pays) |
| `src/pages/a-propos.astro` | Parcours et motivation personnelle de Koureich Akbaraly |
| `src/pages/confidentialite.astro` | Nom et lieu d'hébergement du prestataire d'automatisation (si distinct d'o2switch) ; précision sur un éventuel traitement de données par ce prestataire |

Toutes les autres données légales (raison sociale, numéro Companies House,
siège social, hébergeur, SIRET o2switch) sont déjà renseignées avec des
informations réelles et vérifiables, pas des placeholders.

## 7. Points demandant une décision utilisateur

1. **Adresse postale réelle** à renseigner dans le JSON-LD et, le cas
   échéant, dans les mentions légales — actuellement absente du site WordPress
   source, donc non reprise.
2. **Prestataire d'hébergement de l'automatisation** (n8n ou équivalent) :
   à nommer explicitement dans la politique de confidentialité une fois
   l'infrastructure de production choisie.
3. **URL du webhook de production** (`PUBLIC_CONTACT_WEBHOOK`) : à définir
   dans l'environnement de build avant tout déploiement ; aucune valeur
   productive n'a été utilisée ni testée dans ce chantier.
4. **Déploiement** : non effectué (interdit pour ce chantier). Le README
   documente la procédure (rsync/FTP vers `public_html`, `.htaccess` déjà
   prêt dans `public/`) pour quand la décision de déployer sera prise.
5. **Texte « Pourquoi Aflaak Innovations existe »** (à-propos) : rédigé de
   façon générique faute du parcours réel du fondateur ; à relire et
   enrichir une fois le `[À COMPLÉTER]` du §6 levé.

## 8. Commandes réellement exécutées

- `npm run build` : exécuté après chaque page et après chaque correction du
  détecteur. Dernier résultat : succès, 9 pages, 656 ms.
- `.claude/skills/impeccable/scripts/impeccable detect src --json` :
  exécuté deux fois. Avant correction : 2 signalements. Après : `[]`.
- `.claude/skills/impeccable/scripts/impeccable context` : exécuté une fois
  en début de passe d'audit pour charger PRODUCT.md/DESIGN.md.
- Vérifications manuelles par `grep`/script Python ad hoc : contraste WCAG,
  cibles tactiles, présence d'images, présence de `focus-visible`, absence
  de code mort — détaillées au §4.

Aucune commande de déploiement, aucun accès réseau vers
`aflaakinnovations.com`, aucune modification de `../aflaak-site/`.
