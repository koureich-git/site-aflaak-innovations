Tu travailles en autonomie complète : l'utilisateur m'a délégué ce chantier, personne ne répondra à tes questions pendant l'exécution. Ne t'arrête pas pour demander une validation : prends des décisions raisonnables et documente-les.

Objectif : construire entièrement le site décrit dans PROMPT.md, en respectant CLAUDE.md (qui fait foi).

Ordre de travail :
1. Lis CLAUDE.md, PROMPT.md, .claude/skills/impeccable/SKILL.md (et les références qu'il indique pour init/craft/audit/polish), .claude/skills/frontend-design/SKILL.md, et ../aflaak-site/BRIEF.md.
2. Source de contenu : docs/site-actuel/*.md est le texte du site WordPress en ligne aujourd'hui. Reprends-en les messages, offres, méthode, engagements et FAQ (en améliorant la forme si utile), et les mentions légales / confidentialité. Ne reprends aucun chiffre non sourcé. N'invente aucun chiffre, client ou témoignage.
3. Fais l'équivalent de `/impeccable init` toi-même : crée PRODUCT.md et DESIGN.md selon la référence init du skill impeccable, à partir du brief et du site actuel. Direction : futuriste sobre, fond sombre, un accent lumineux.
4. Construis toutes les pages, le simulateur, le formulaire (webhook via PUBLIC_CONTACT_WEBHOOK), les 3 animations, le SEO, le .htaccess (HTTPS + www) dans public/.
5. Polices : auto-hébergées uniquement (paquets @fontsource via npm, ou fichiers woff2 dans public/fonts). Aucun CDN.
6. Après chaque page : `npm run build` doit passer. À la fin : fais une passe audit puis polish selon les références impeccable, corrige tout ce que le détecteur signale (`.claude/skills/impeccable/scripts/impeccable detect src` si disponible).
7. Teste le simulateur sur 3 cas chiffrés (calcul à la main vs code) et note les résultats.
8. README.md : installation, variables d'environnement, build, déploiement o2switch.
9. Commits git réguliers et lisibles (git user : Hermes / hermes@localhost).

Interdits : aucun déploiement, aucun accès FTP/SSH/cPanel, aucune requête vers aflaakinnovations.com, ne touche pas ../aflaak-site/, ne crée pas de fichier .env.

Termine par un compte rendu dans RAPPORT.md : pages créées, décisions de design, résultats du build, résultats du détecteur impeccable, tests du simulateur, liste des [À COMPLÉTER] restants, points qui demandent une décision de l'utilisateur.
