# Aflaak Innovations : site vitrine (Astro)

Lis ce fichier en entier avant toute modification.

## Projet
- Site vitrine d'Aflaak Innovations : automatisation administrative par IA
  pour TPE, indépendants et PME françaises.
- Cibles : artisans, pharmaciens, biologistes de laboratoire, architectes,
  agents immobiliers, dirigeants de PME, garagistes, fleuristes, boulangers.
- Promesse à faire ressentir en moins de dix secondes : le contraste entre la
  charge administrative répétitive et le temps rendu au dirigeant.
- Domaine cible : https://www.aflaakinnovations.com (hébergement mutualisé
  o2switch, cPanel).

## Stack (ne pas changer sans accord)
- Astro 7, sortie 100 % statique (`output: 'static'`), Tailwind CSS 4
  (`src/styles/global.css`), `@astrojs/sitemap`.
- Aucun runtime serveur : o2switch ne sert que des fichiers. Pas d'adaptateur
  Node, pas de route API, pas de SSR.
- JavaScript côté client uniquement en îlots ciblés (simulateur, formulaire,
  animations). Pas de framework UI tant qu'un composant `.astro` + un script
  suffit.
- Formulaire de contact : POST vers le webhook n8n lu dans
  `import.meta.env.PUBLIC_CONTACT_WEBHOOK` (voir `.env.example`).

## Commandes
- `npm run dev` : serveur de développement (port 4321).
- `npm run build` : build dans `dist/`. Doit passer sans erreur ni warning
  avant toute livraison.
- `npm run preview` : sert `dist/` pour vérification.

## Skills disponibles dans ce projet
- `impeccable` (`.claude/skills/impeccable`) : commandes `/impeccable init`,
  `shape`, `craft`, `critique`, `audit`, `polish`, `animate`, `typeset`...
  Son hook analyse chaque fichier d'interface modifié : traiter chaque
  remarque, ne jamais ajouter d'exception pour contourner un vrai problème.
- `frontend-design` (`.claude/skills/frontend-design`) : direction
  artistique affirmée, éviter les choix par défaut.
- Le contexte de design produit par `/impeccable init` (PRODUCT.md,
  DESIGN.md) fait foi pour la charte.

## Règles non négociables
1. **Aucun chiffre, logo client ni témoignage inventé.** Aucune référence
   client réelle n'existe à ce jour. Utiliser à la place :
   - le simulateur de temps gagné (le visiteur saisit ses propres chiffres) ;
   - des scénarios sectoriels étiquetés « Exemple illustratif » ;
   - un marqueur `[À COMPLÉTER]` partout où une donnée réelle manque.
   (Pratique commerciale trompeuse sinon, art. L121-2 code de la consommation.)
2. **Rédaction** : français, ton direct, phrases courtes. Pas de tiret
   cadratin. Pas de formules creuses (« révolutionner », « dans un monde en
   constante évolution », « solutions innovantes »). Le texte ne doit pas
   sembler généré par une IA.
3. **RGPD** : polices auto-hébergées (pas de Google Fonts en CDN), aucun
   cookie ni traceur non essentiel avant consentement, mentions légales et
   politique de confidentialité liées depuis le pied de page.
4. **Accessibilité** : contraste WCAG AA minimum, navigation clavier
   complète, un seul H1 par page, contenu lisible sans JavaScript,
   `prefers-reduced-motion: reduce` coupe les animations (pas seulement
   ralenties).
5. **Performance** : LCP < 2,5 s et CLS < 0,1 en 4G mobile simulée,
   Lighthouse mobile performance >= 90 et accessibilité >= 95. Images via
   `astro:assets`. Aucune librairie d'animation > 30 ko gzip sans
   justification écrite.
6. **Sécurité** : aucun secret dans le dépôt. `.env` n'est jamais versionné.
   Formulaire protégé par honeypot, sans captcha Google.
7. Mobile d'abord.

## Format de compte rendu attendu
À chaque livraison : fichiers modifiés, commandes réellement exécutées et leur
sortie, mesures obtenues, points ouverts et décisions à prendre. Pas de
« devrait fonctionner ».
