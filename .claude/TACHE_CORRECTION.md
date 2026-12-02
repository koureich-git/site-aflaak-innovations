Passe de correction. Ta livraison précédente contient trois défauts que ton RAPPORT.md n'a pas vus. Travaille en autonomie, personne ne répondra.

1. ACCENTS (défaut bloquant). Tout le texte français visible est écrit sans accents : il n'y a qu'un seul caractère accentué dans tout le HTML construit. Exemples : "metier", "ca", "A propos", "confidentialite", "donnees", "independants", "taches", "legales", "resultat", "deja", "equipe", "etape", "securite", "gagne", "Comment ca marche".
   - Rétablis l'orthographe française complète (é è ê à ç ù â î ô ï, majuscules accentuées É À), y compris les apostrophes typographiques si le reste du site les utilise.
   - Concerne : texte visible, attributs title/alt/aria-label/placeholder, balises <title> et meta description, JSON-LD, messages JS du formulaire et du simulateur, PRODUCT.md, DESIGN.md, README.md, RAPPORT.md.
   - Ne change PAS : slugs d'URL et noms de fichiers (a-propos, mentions-legales, confidentialite, methode, offres, simulateur), identifiants de code, classes CSS, clés JSON.
   - Les marqueurs restent écrits exactement "[À COMPLÉTER]".
2. TIRETS CADRATINS interdits (CLAUDE.md, règle 2). Remplace chaque "—" et "–" : dans les <title>, utilise " | " (ex. "Contact | Aflaak Innovations") ; dans le texte, une virgule, deux-points ou parenthèses selon le sens.
3. DÉTECTEUR. Tu as lancé le détecteur sur src/ en mode regex, qui ne lance pas les règles de mise en page. Sur le HTML construit, `.claude/skills/impeccable/scripts/impeccable detect dist --no-advisory` remonte 38 "cramped-padding" (sections/conteneurs dont les enfants touchent la bordure supérieure, sur toutes les pages). Corrige la cause dans les composants/CSS (padding-top suffisant sur les sections à bordure), sans exceptions ni suppression de règle.

Vérifications obligatoires avant de terminer, avec la sortie réelle dans RAPPORT.md :
- `npm run build` : 0 erreur.
- `.claude/skills/impeccable/scripts/impeccable detect dist --no-advisory` : 0 anti-pattern (sinon explique précisément ce qui reste et pourquoi).
- `grep -rn "—\|–" src` : aucun résultat.
- Comptage des caractères accentués dans le texte visible de dist/**/index.html (script python) : donne le nombre.
- Recalcule les 3 cas du simulateur.

Commit git (Hermes / hermes@localhost). Mêmes interdits qu'avant : aucun déploiement, aucune requête vers aflaakinnovations.com, ne touche pas ../aflaak-site/, pas de .env.
