# Cartes éducatives de Bordeaux Métropole

Application React présentant deux cartes interactives distinctes :

- accueil : `https://jeremialab.github.io/cartes-education-bordeaux-metropole/`
- collèges : `https://jeremialab.github.io/cartes-education-bordeaux-metropole/colleges/`
- lycées GT : `https://jeremialab.github.io/cartes-education-bordeaux-metropole/lycees/`

Les classements sont indicatifs et non officiels. Les données 2025 proviennent des indicateurs DEPP et de l’annuaire du ministère de l’Éducation nationale.

## Développement local

Prérequis : Node.js 22 ou une version compatible avec Vite 6.

```bash
npm install
npm run dev
```

Commandes utiles :

```bash
npm run build
npm run preview
```

## Structure

- `index.html` : page d’accueil ;
- `colleges/index.html` : point d’entrée de la carte des collèges ;
- `lycees/index.html` : point d’entrée de la carte des lycées ;
- `src/CollegesApp.jsx` : composant et données des collèges ;
- `src/LyceesApp.jsx` : composant et données des lycées ;
- `src/main.jsx` : navigation et sélection de la page ;
- `.github/workflows/deploy-pages.yml` : construction et déploiement sur GitHub Pages.

Les trois points d’entrée HTML permettent d’ouvrir directement les URL `/colleges/` et `/lycees/` sans erreur 404 sur GitHub Pages.

## Publication sur GitHub Pages

Le workflow se déclenche à chaque push sur `main` et manuellement avec `workflow_dispatch`.

Une seule configuration manuelle est nécessaire dans le dépôt :

1. ouvrir **Settings** ;
2. ouvrir **Pages** dans la section **Code, planning, and automation** ;
3. sous **Build and deployment**, sélectionner **Source : GitHub Actions** ;
4. revenir dans **Actions** et relancer le workflow si nécessaire.

Le site sera publié à l’adresse :

`https://jeremialab.github.io/cartes-education-bordeaux-metropole/`

Ce dépôt est public. Ne pas y ajouter de secrets, de jetons ou de données privées. Les runners GitHub Actions standard sont gratuits pour les dépôts publics.

## Sources

- [IVAC collèges, DEPP](https://www.data.gouv.fr/datasets/indicateurs-de-valeur-ajoutee-des-colleges)
- [IVAL lycées GT, DEPP](https://www.data.gouv.fr/datasets/indicateurs-de-valeur-ajoutee-des-lycees-denseignement-general-et-technologique-2)
- [Annuaire de l’éducation](https://www.data.gouv.fr/datasets/annuaire-de-leducation)
- [Bordeaux Métropole, 28 communes](https://www.bordeaux-metropole.fr/metropole/linstitution-territoire/28-communes-metropole)
- [Contours communaux, geo.api.gouv.fr](https://geo.api.gouv.fr/)
