# SOTUFOMA NEW — Projet modifiable pour Google AI Studio

Cette archive reconstruit un projet **React + Vite** à partir de l'export Next.js fourni.
Elle n'est pas le dépôt source Next.js original, qui était absent de l'export.

## Importer dans Google AI Studio

1. Décompresser le ZIP et ouvrir le dossier `sotufoma-ai-studio`.
2. Créer un dépôt GitHub privé, puis y importer le contenu du dossier (y compris package.json, src, public, scripts, deployment). Ne pas importer node_modules, dist ou une configuration SMTP réelle.
3. Ouvrir https://aistudio.google.com/ dans Build, cliquer sur + (Add files), puis **Import from GitHub**.
4. Autoriser l'accès au dépôt et sélectionner celui que vous venez de créer.
5. Demander les modifications en précisant de conserver le design, les données et l'organisation actuels.
6. Après les changements, vérifier l'aperçu puis télécharger le code modifié. Exécuter `npm install` et `npm run build` pour générer le nouveau dossier dist.

Documentation officielle : https://ai.google.dev/gemini-api/docs/aistudio-build-mode

## Tester sur Windows

Installer Node.js récent compatible Vite (Node 22.12+ ou 24). Ouvrir CMD dans ce dossier :

```bat
npm install
npm run dev
```

L'aperçu local est normalement sur http://localhost:3000/.

Pour compiler :

```bat
npm run build
```

Le dossier dist contient un index HTML pour chaque URL afin de faciliter un hébergement FTP à la racine d'un domaine. Ne pas utiliser l'ancien dossier dist après les modifications. Ne pas importer de contenu PHP sensible dans GitHub.

## Organisation

- `src/pages/` : contenu HTML des 44 pages, éditable, dont les 14 fiches produits dans chaque langue.
- `src/components/header-fr.html`, `header-en.html` : navigation partagée.
- `src/components/footer-fr.html`, `footer-en.html` : pieds de page partagés.
- `src/styles/original.css` : CSS récupéré du site initial.
- `src/styles/reconstructed.css` : styles des interactions reconstruites.
- `src/interactions.js` : menus, changement de langue, slider, effet de révélation au défilement, formulaire.
- `src/routes.json` : routes, métadonnées SEO et correspondances linguistiques.
- `src/slides.json` : les 6 images originales du slider.
- `public/brand/`, `public/uploads/` : images locales.
- `public/_next/static/media/` : polices locales récupérées.
- `deployment/php/` : traitement du formulaire original et exemple de configuration (sans identifiants).
- `scripts/static-pages.mjs` : génération des 44 pages statiques pour FTP.

## Formulaire de contact

Le navigateur envoie les données au fichier /contact.php. Pour un hébergement Apache/PHP, recopier le dossier dist à la racine du site et configurer le SMTP séparément. Le fichier d'exemple doit être complété avec les valeurs réelles et copié sous le nom sotufoma-smtp-config.php hors de la racine web. Ne jamais publier les identifiants SMTP ni les transmettre dans le dépôt Git.

Le formulaire ne peut pas envoyer un e-mail dans la prévisualisation Vite seule, qui n'exécute pas PHP. Le traitement réel n'a pas été testé : ne pas effectuer un envoi réel avant validation.

## Contrôles et limites

- Installation npm et compilation Vite effectuées avec succès.
- Export des 44 pages commerciales (22 FR, 22 EN), 14 produits par langue, 3 familles de produits.
- Comparaison du texte principal normalisé des 44 pages : conforme à l'export fourni.
- Vérification statique des liens locaux, des images référencées et des titres HTML : aucune référence locale manquante.
- 37 images récupérées, 31 fichiers de polices.
- Les menus déroulants, le menu mobile, le sélecteur de langue et les interactions de slider ont été reconstruits : le comportement n'est pas nécessairement identique au Next.js original.
- Le formulaire SMTP dépend de la configuration de l'hébergement.
- Un navigateur Chromium fonctionnel n'était pas disponible pour la recette visuelle et interactive ; ces points doivent être vérifiés dans l'aperçu AI Studio ou sur un navigateur Windows.
- La carte intégrée, les réseaux sociaux, les liens externes conservent leurs dépendances réseau.
- Les données récupérées sont locales, aucune base SQLite n'a été ajoutée car ce projet était un export statique et aucune base n'était fournie.
