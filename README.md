# PMS Express

Plan de maîtrise sanitaire (hygiène, HACCP, traçabilité) personnalisé pour les restaurants et les métiers de bouche. Le client répond à un questionnaire, voit gratuitement son document se construire, paie une fois (69 €) et télécharge son PDF. Rien n'est envoyé : tout se passe dans le navigateur.

## Lancer en local
    python3 -m http.server 8000
Puis ouvrir http://localhost:8000. Le site est statique, sans dépendance.

## Fichiers
- `config.js` : marque, prix, éditeur, hébergeur. Mêmes offres dans `functions/_lib/offres.js`.
- `assets/data.js` : contenu métier (20 métiers, 30 étapes, zones, produits, durées) et sources vérifiées.
- `assets/doc.js` : fabrication du document. `assets/fiches.js` : carnet de fiches et affiches.
- `assets/creer.js` : questionnaire. `assets/bornes.js` : saisie des appareils froids. `assets/outils.js` : outils gratuits.
- `tools/pages.mjs`, `tools/guides.mjs`, `tools/scenes.mjs` : contenu et illustrations des pages.
- `kit/` : moteur commun (PDF, questionnaire, paiement). Ne pas modifier ici.

Les pages .html à la racine sont générées : modifier les fichiers de `tools/`, puis `node tools/build.mjs`.

## Ouvrir le site
1. Remplir `editeur` dans `config.js` (nom, statut, SIRET, adresse, e-mail, téléphone, directeur). Adapter `hebergeur` si le site quitte GitHub Pages.
2. Publier sur Cloudflare Pages (le dossier `functions/` gère le paiement) et ajouter le secret `STRIPE_SECRET_KEY`.
3. Relier le domaine, puis lancer `node tools/lancer.mjs https://domaine.fr` : la commande retire le noindex, crée le plan du site et ouvre le paiement. À lancer après le dernier `node tools/build.mjs`, qui remet le noindex.
4. Faire un achat de test, puis un remboursement, avant d'annoncer l'ouverture.

## Mettre à jour le droit
Chaque chiffre du document porte un statut (`O` obligation, `R` repère) et une source dans `assets/data.js`. Après relecture des textes, changer `D.VERIF`, relancer le build et relire les guides.
