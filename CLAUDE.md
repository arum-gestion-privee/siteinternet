# ARUM Gestion Privée — refonte du site (mémoire du projet pour Claude)

Ce fichier est lu automatiquement par Claude Code au démarrage, quel que soit le compte : il remplace
l'historique de la conversation d'origine (octobre 2026). Mettre à jour « En suspens » après chaque chantier.
Aucun secret ici.

## Le projet
Refonte de https://www.arumgestionprivee.com (cabinet de conseil en gestion de patrimoine, Paris 8e,
SAS, ORIAS 14003105, CIF adhérent CNCGP) dans l'esprit du site ERNEST 1895 (`~/Desktop/Pharma`).
Site statique : **Vite 8 + React 19 + react-router + vite-react-ssg** (pages prérendues), CSS maison.
**En ligne depuis le 11 décembre 2026** sur https://www.arumgestionprivee.com (Cloudflare Worker `siteinternet`,
DNS chez Cloudflare, domaine enregistré chez Gandi). Chaque envoi sur `main` met le site à jour automatiquement.

## Règles fixées avec l'utilisateur (à respecter)
- **Français**, messages courts ; l'utilisateur dirige par petites demandes visuelles. Vérifier avant de livrer
  (build + aperçu), puis dire simplement ce qui a changé. Ne jamais publier ni envoyer sans demande explicite.
- **100 % du contenu du site actuel, mot pour mot** ; on ne modernise que l'organisation et les composants.
  Ne pas inventer de textes (pas de faux témoignages, pas de chiffres non sourcés).
- **Charte officielle** (`~/Downloads/CHARTE ARUM.pdf`, agence People of Verso) : bleu nuit `#121C40`,
  brique `#9A4C37`, **éclaircie en `#B85C42` sur le site** (seul orange pour les textes et boutons), fond clair `#F6F9FC`,
  dégradé `#D29965 → #FB190A` fondu dans le bleu nuit (`--orange-grad`).
  Polices de la charte : Playfair Display + Montserrat ; le site utilise **Playfair pour tous les titres et
  sous-titres et le menu mobile ; Inter pour le texte et la liquid bar** (choix de l'utilisateur).
- **Toutes les pages sur fond bleu nuit** ; blocs en verre translucide (`.panel`) ; dégradé orange réservé aux
  cartes objectifs, étapes, colonne ARUM du comparatif et cadres des portraits. Pas de cartes blanches.
- Boutons translucides = **même verre que la liquid bar** : `rgba(255,255,255,.14)`, bordure `.32`, `blur(18px)`.
- Typographie française (`fr()` dans `src/content/site.js`), **deux-points à la place des tirets séparateurs**.
- **Pages intérieures construites comme celles de Hottinger Gaultier** (hottinger-gaultier.ch) : ouverture en deux
  colonnes (rubrique en italique + grand titre | logo + introduction), sections « titre | texte » (`.edito`),
  clôture « Initions un échange » (`CtaBand`). Pas de tuiles de renvoi (retirées à la demande de l'utilisateur).
  **Vocabulaire** : « Initions un échange » (jamais « Nous contacter »), « Nous écrire », « Notre approche »,
  « Découvrir… ». Les textes d'ARUM restent mot pour mot ; ne pas copier les phrases de Hottinger Gaultier.
- Page « Se connaître » (`/nous-connaitre`, entièrement sur fond bleu) ; anciennes adresses redirigées.

## Commandes
```bash
npm install
npm run dev       # développement
npm run build     # dist/ + sitemap, robots (robots IA autorisés), llms.txt, empreintes CSP
npm run serve     # aperçu de dist/ avec les en-têtes de sécurité : http://localhost:4174
npm run images    # convertit les photos PNG de public/img/equipe en WebP
node scripts/logo.mjs "<LOGO VERTICAL FOND BLANC.jpg>"   # régénère les logos détourés (public/brand)
node scripts/favicon.mjs   # régénère favicon.ico + PNG (puis changer ?v=… dans index.html)
```
Node ≥ 22.12. Aperçu dans l'app Claude : configuration `arum-dist` (port 4174).

## Code sur GitHub
Dépôt privé **https://github.com/arum-gestion-privee/siteinternet** (branche `main`), compte GitHub `arum-gestion-privee`.
Envoyer les modifications : `git add -A && git commit -m "…" && git push`.
La clé d'accès (jeton « fine-grained », droit *Contents : Read and write* sur `siteinternet` uniquement) est enregistrée
dans le trousseau macOS pour ce dossier seulement (`git config credential.helper osxkeychain`).
Sur un autre poste : `git clone https://github.com/arum-gestion-privee/siteinternet.git && npm install`.
Ne jamais coller la clé dans une commande visible ni la transmettre à Claude.
**Aperçu en ligne** (public, non indexé) : https://arum-gestion-privee.github.io/siteinternet/ — republié
automatiquement à chaque envoi sur `main` (`.github/workflows/pages.yml`, `BASE_PATH=/siteinternet/`, `scripts/pages.mjs`).
Réglage GitHub requis : Settings → Pages → Source = « GitHub Actions ». L'utilisateur a demandé que chaque
modification validée y parte directement.

## Hébergement Cloudflare (Worker)
Le projet Cloudflare est un **Worker** (Workers Builds : `npm run build` puis `npx wrangler deploy`), configuré par
`wrangler.jsonc` : `dist/` servi en fichiers statiques (`_headers`, `_redirects` appliqués), `worker/index.js` reprend
les fonctions de `functions/` (formulaires `/api/*`, sans www → www, noindex sur *.workers.dev / *.pages.dev).
Variables à régler dans Worker → Settings → Variables and Secrets (`keep_vars` : un déploiement ne les efface pas).
Les scripts en ligne de vite-react-ssg sont sortis en fichiers `/assets/i-*.js` (postbuild) : CSP `script-src 'self'`.

## Formulaires (contact, candidature, « Recevez notre actualité »)
`src/components/Forms.jsx` → fonctions Cloudflare Pages `functions/api/{contact,candidature,actualites}.js` → Brevo.
**À configurer avant la mise en ligne** (Cloudflare Pages → Settings → Environment variables) : `BREVO_API_KEY`
(secret), `MAIL_FROM` (expéditeur validé dans Brevo), `MAIL_TO` facultatif (par défaut contact@arumgestionprivee.com), `BREVO_LIST_ID` (liste « Actualités »).
Newsletter : si `NEWSLETTER.brevoFormUrl` (`src/content/site.js`) contient l'adresse du formulaire Brevo (sibforms.com),
l'inscription part directement chez Brevo, aussi sur l'aperçu GitHub (CSP : `connect-src` autorise `*.sibforms.com`).
Sur l'adresse provisoire Cloudflare (….pages.dev), `functions/_middleware.js` ajoute `X-Robots-Tag: noindex`.
Sur l'aperçu GitHub Pages les fonctions n'existent pas : l'envoi échoue proprement (message + courriel).
Bas de toutes les pages : `LicencesBand` (Nos agréments, dans `App.jsx`) puis le pied de page, qui contient « Recevez notre actualité » (`NewsSignup`, version compacte).

## Où modifier quoi
| Sujet | Fichier |
|---|---|
| Tous les textes, équipe, objectifs, chiffres, partenaires | `src/content/site.js` |
| Articles « Nos décryptages » (83, repris de l'ancien site) | `src/content/news.js` |
| FAQ du pied de page | `src/content/faq.js` |
| Mentions légales, confidentialité | `src/content/legal.js` |
| Accueil | `src/pages/Home.jsx` + `Home.css` |
| Composants partagés (objectifs en onglets, chiffres, portraits, agréments…) | `src/components/Sections.jsx` |
| Apparitions au défilement (`useArrive`) et éclairage au passage (`useLight`) | `src/components/useArrive.js` |
| Fil de lecture à gauche (un point par élément `data-step`, absent de Nos décryptages) | `src/components/ReadingRail.jsx` |
| Couleurs, styles communs | `src/styles/global.css` (variables en tête) |
| Sécurité (CSP stricte, HSTS…), redirections | `public/_headers`, `public/_redirects` |
| SEO / données structurées | `src/components/Seo.jsx`, `index.html`, `scripts/postbuild.mjs` |

## En suspens / à confirmer
1. Articles : les 83 articles de l'ancien site sont repris (décembre 2026) dans `src/content/news.js` (texte mot pour
   mot, dates, résumés, même adresse `/articles/<slug>`) ; les 6 fournis à la main (`NEWS_EDITED`, `site.js`) priment.
   Images : les photos d'origine (cdn.prod.website-files.com, bloqué depuis la session) sont remplacées par les
   5 photos de `public/img/articles`, réparties automatiquement : à remplacer si l'utilisateur fournit les originales.
2. Confirmé (décembre 2026) : conseil en investissement **indépendant** (mention ajoutée aux mentions légales),
   n° de TVA FR46801559576, siège 82 avenue Marceau 75008 Paris (Kbis), hébergeur Cloudflare.
4. Chiffre « 6 » (site actuel) ou « 7 » personnes (page équipe) : 7 retenu.
5. « Recevez notre actualité » (lettre d'information) non reprise : à brancher (ex. Brevo, comme Ernest).
6. Formulaires internes (Typeform abandonné) : brancher Brevo (voir « Formulaires »), relire la mention
   « Confidentialité » mise à jour.
8. Partenaires : Rohan Invest retiré ; BNP Paribas Cardif, Generali Luxembourg, Wealins, AG2R La Mondiale France, Swissquote
   ajoutés avec leurs logos (convertis en blanc sur fond transparent, comme les autres).
10. Accueil refait comme celui de Hottinger Gaultier : vue des bureaux (Arc de Triomphe, `public/img/accueil`) en fond
    fixe teinté bleu nuit, symbole ARUM seul au centre, puis un écran par page (rubrique, titre, résumé, lien) qui
    apparaît/repart au défilement (`Home.jsx`). Retirés de l'accueil : film, comparatif, chiffres clés, citations
    de Marie et Sandrine, objectifs. Photo de l'équipe déplacée sur Se connaître, film sur Des valeurs de famille.
9. Contraste : le brique `#9A4C37` en petit texte sur bleu nuit est faible (≈ 2,7:1) ; alternative de la charte : `#D29965`.
