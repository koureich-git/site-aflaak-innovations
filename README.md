# Aflaak Innovations : site vitrine

Site vitrine statique (Astro 7 + Tailwind CSS 4) pour Aflaak Innovations,
automatisation administrative par IA pour TPE, indépendants et PME
françaises.

Voir `CLAUDE.md` pour les règles du projet, `PRODUCT.md` pour le produit et
`DESIGN.md` pour la charte graphique (tokens, typographie, composants).

## Stack

- Astro 7, sortie 100 % statique (`output: 'static'`). Aucun runtime
  serveur : o2switch ne sert que des fichiers HTML/CSS/JS/assets.
- Tailwind CSS 4 (`src/styles/global.css`) pour les utilitaires, tokens de
  design en variables CSS dans `:root`.
- `@astrojs/sitemap` pour la génération automatique du sitemap.
- JavaScript uniquement en îlots ciblés : simulateur (`src/scripts/`),
  formulaire de contact, animations (boucle, dial, compteur).
- Polices auto-hébergées (IBM Plex Sans / IBM Plex Mono, fichiers dans
  `public/fonts/`), aucun appel à un CDN tiers (RGPD).

## Installation

```sh
npm install
```

Node >= 22.23.4 requis (voir `engines` dans `package.json`).

## Variables d'environnement

Le formulaire de contact (`/contact/`) poste en JSON vers un webhook n8n.
Copier `.env.example` vers `.env` (jamais versionné) et renseigner l'URL
réelle :

```sh
cp .env.example .env
```

```
PUBLIC_CONTACT_WEBHOOK=https://n8n.example.com/webhook/contact
```

Sans cette variable, le formulaire affiche un message d'erreur explicite
côté utilisateur plutôt que d'échouer silencieusement.

## Commandes

| Commande          | Action                                                    |
| :----------------- | :--------------------------------------------------------- |
| `npm run dev`       | Serveur de développement, `http://localhost:4321`           |
| `npm run build`     | Build de production dans `dist/`. Doit passer sans erreur ni warning avant toute livraison |
| `npm run preview`   | Sert `dist/` localement pour vérification avant déploiement |

## Déploiement sur Vercel (production actuelle)

Le projet Vercel est relié à ce dépôt GitHub : chaque push sur `main`
déclenche un déploiement de production, chaque autre branche un déploiement
de prévisualisation. Configuration dans `vercel.json` (framework Astro,
en-têtes de sécurité, cache long des assets).

`PUBLIC_CONTACT_WEBHOOK` se renseigne dans Vercel > Project > Settings >
Environment Variables, puis redéploiement (la valeur est injectée au build).

HTTPS et la redirection vers le domaine principal sont gérés par Vercel
(Settings > Domains) : aucun `.htaccess` n'est utilisé.

## Déploiement alternatif sur o2switch (hébergement mutualisé, cPanel)

Le site est 100 % statique : il suffit de copier le contenu de `dist/` dans
`public_html` (ou un sous-dossier si le domaine est pointé ailleurs).

1. Construire le site :

   ```sh
   npm run build
   ```

2. Transférer le contenu de `dist/` (pas le dossier `dist/` lui-même, son
   contenu) vers `public_html/` via rsync ou FTP :

   ```sh
   # rsync (si accès SSH disponible sur l'offre o2switch)
   rsync -avz --delete dist/ utilisateur@serveur:public_html/
   ```

   Ou via un client FTP (FileZilla, etc.) en glissant le contenu de `dist/`
   dans `public_html/`.

3. Copier aussi `deploy/o2switch/.htaccess` à la racine de `public_html/`
   (il n'est pas dans `public/` pour ne pas être publié sur Vercel). Il force HTTPS,
   force la forme `www.aflaakinnovations.com`, sert `404.html` en page
   d'erreur, ajoute des en-têtes de sécurité de base et configure la mise en
   cache navigateur. Vérifier que les modules Apache `mod_rewrite`,
   `mod_headers`, `mod_deflate` et `mod_expires` sont actifs sur l'offre
   o2switch (actifs par défaut en général).

4. Vérifier après déploiement : `https://www.aflaakinnovations.com` charge
   bien, la redirection HTTP→HTTPS et sans-www→www fonctionne, le formulaire
   de contact poste vers le webhook n8n configuré en production (variable
   d'environnement à renseigner au build, pas après déploiement : Astro
   inline `PUBLIC_CONTACT_WEBHOOK` au build time).

Aucun déploiement n'a été effectué dans le cadre de ce chantier : ni accès
FTP/SSH/cPanel, ni requête vers le domaine de production.

## Structure

```
src/
├── components/   Dial, LoopRupture, compteurs animés
├── layouts/      Layout.astro (header, footer, SEO, JSON-LD)
├── pages/        une route par fichier .astro
├── scripts/      JS des îlots interactifs (dial, simulateur)
└── styles/       global.css — tokens de design, source de vérité DESIGN.md
public/
└── fonts/        IBM Plex Sans/Mono auto-hébergées (.woff2)
deploy/o2switch/
└── .htaccess     HTTPS + www forcés, sécurité, cache (o2switch uniquement)
vercel.json       configuration Vercel
```

## Qualité

- Détecteur de dérive design (`impeccable detect`) : passe propre sur
  `src/` (aucun signalement).
- Contraste WCAG AA vérifié sur toutes les paires de couleurs du système.
- Cibles tactiles ≥ 44×44px sur tous les contrôles interactifs.
- `prefers-reduced-motion: reduce` coupe toutes les animations (boucle,
  dial, compteurs), pas seulement les ralentit.
- Un seul `<h1>` par page, navigation clavier complète, formulaire protégé
  par honeypot (sans captcha).

Détails complets : voir `RAPPORT.md`.
