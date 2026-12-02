# Prompt de lancement

Mode d'emploi, dans ce dossier :

1. `claude`
2. Taper `/impeccable init` et répondre à ses questions (charte, ton, cibles).
3. Coller le prompt ci-dessous.

---

Construis le site vitrine d'Aflaak Innovations en suivant CLAUDE.md, qui fait
foi en cas de conflit avec ce message. Utilise les skills `impeccable` et
`frontend-design` du projet.

## Pages
1. **Accueil** : promesse en une phrase, la douleur (l'administratif qui
   tourne en rond), le mécanisme (comment l'automatisation le règle), une
   preuve illustrative étiquetée comme telle, appel à l'action
   « Réserver un appel ».
2. **Offres par métier** : une section par cible (pharmacie, laboratoire,
   artisan, agence immobilière, architecte, commerce de bouche, garage),
   chacune avec problème / ce qui est automatisé / résultat attendu. Les
   tâches phares : réponses clients, prise de rendez-vous, facturation et
   relances, saisie de commandes.
3. **Comment ça marche** : méthode en 4 étapes (audit, conception, mise en
   place, suivi).
4. **Simulateur de temps gagné** : le visiteur choisit son métier et saisit
   ses heures d'administratif par semaine ; le site calcule et anime les
   heures rendues par mois et par an. Hypothèse de calcul affichée sous le
   résultat. Fonctionne au clavier, résultat annoncé aux lecteurs d'écran
   (`aria-live`).
5. **À propos** : qui je suis et pourquoi, sans chiffre inventé.
6. **Contact** : formulaire (nom, e-mail, métier, message) envoyé en POST
   JSON vers `PUBLIC_CONTACT_WEBHOOK`, validation côté client, honeypot,
   message de confirmation et message d'erreur clair.
7. **Mentions légales** et **Politique de confidentialité** : structure
   complète, données de la société en `[À COMPLÉTER]`.

## Direction artistique
Futuriste mais sobre : fond sombre, un accent lumineux, typographie
affirmée, grille nette, profondeur maîtrisée. Tokens en variables CSS dans
`global.css`, aucune valeur codée en dur dans les composants.

Interdits : texte en dégradé, ombres lumineuses partout, emojis décoratifs,
grille générique de 3 cartes à icône, illustrations « IA » violettes,
fausses captures d'écran de tableau de bord.

## Animations : trois moments, pas plus
1. **La boucle de l'administratif** : documents, relances et saisies qui
   tournent en rond, rythme oppressant.
2. **La rupture** : l'automatisation interrompt la boucle, le flux se
   réorganise.
3. **Le temps rendu** : compteur d'heures animé, piloté par le simulateur.

Techniques : CSS transforms, SVG animé, `IntersectionObserver`,
`requestAnimationFrame` pour le compteur. Pas de scroll-jacking. Tout est
coupé avec `prefers-reduced-motion: reduce`, et le site reste
compréhensible sans animation.

## SEO
Title et meta description uniques par page, Open Graph, données structurées
`ProfessionalService` (adresse en `[À COMPLÉTER]`), sitemap (déjà configuré),
robots.txt (déjà présent).

## Déroulé
1. Propose l'arborescence, la charte (palette, typographies, échelle) et le
   texte de l'accueil. **Attends ma validation.**
2. Construis page par page. Après chaque page : `npm run build` sans erreur,
   puis `/impeccable critique` sur la page.
3. À la fin : `/impeccable audit` puis `/impeccable polish` sur tout le site,
   et teste le simulateur sur trois cas que tu me montres.
4. Écris le README : installation, variables d'environnement, build, et
   déploiement sur o2switch (contenu de `dist/` vers `public_html` par rsync
   ou FTP, plus un `.htaccess` qui force HTTPS et la forme `www`).
