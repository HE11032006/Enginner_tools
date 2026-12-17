# Engineering Tools

Répertoire d'outils pour l'ingénierie logicielle, en une seule page statique. Les liens sont regroupés par catégories, affichés dans une grille à bordures fines, avec un thème clair et un thème sombre.

Le site est écrit en HTML, CSS et JavaScript, sans framework ni étape de build. Il fonctionne en ouvrant `index.html` dans un navigateur.

## Fonctionnalités

- Grille de 4 colonnes sur ordinateur, 2 sur tablette, 1 sur mobile.
- Une catégorie peut occuper 1 ou 2 colonnes.
- Disposition en colonnes libres : chaque carte garde sa propre hauteur, sans cases vides.
- Liens affichés sur deux colonnes à l'intérieur de chaque carte.
- Thème clair et sombre avec un bouton de bascule. Le choix est mémorisé, et `prefers-color-scheme` est respecté à la première visite.
- Contenu défini dans un seul fichier, `data.js`, sans toucher au HTML.
- Éditeur intégré (`editor.html`) pour modifier les données et exporter le résultat.

## Structure du projet

```
.
├── index.html     Page principale
├── editor.html    Éditeur de données
├── style.css      Styles, thèmes, grille, responsive
├── app.js         Rendu de la grille, thème, disposition
├── data.js        Catégories et liens
├── favicon.ico    Icône de l'app
├── icon-32.png
└── icon-180.png
```

## Utilisation

1. Télécharge ou clone le dépôt.
2. Ouvre `index.html` dans un navigateur.

Aucun serveur n'est nécessaire.

## Modifier les données

Tout le contenu se trouve dans `data.js`, sous la forme d'un tableau `CATEGORIES`.

### Ajouter une catégorie

Ajoute un objet dans le tableau, sans oublier la virgule entre deux objets :

```js
{
  name: "Bases de données",
  span: 1,
  links: [
    { name: "Supabase", url: "https://supabase.com", icon: "" }
  ]
}
```

`span` vaut `1` ou `2` (nombre de colonnes occupées sur ordinateur).

### Ajouter un lien

Ajoute une ligne dans le tableau `links` de la catégorie voulue :

```js
{ name: "PostgreSQL", url: "https://www.postgresql.org", icon: "" }
```

### Le champ `icon`

| Valeur | Résultat |
| --- | --- |
| `""` (vide) | Favicon récupéré automatiquement à partir de l'URL du lien |
| `"https://.../logo.png"` | Image distante |
| `"icons/logo.png"` | Fichier local |
| `"data:image/png;base64,..."` | Image intégrée, générée par l'éditeur |
| `"G"` | Une lettre affichée dans un carré |

Si une image ne se charge pas, la première lettre du nom s'affiche à la place.

## Éditeur

`editor.html` permet de :

- créer une catégorie (nom et nombre de colonnes) ;
- ajouter un lien à une catégorie existante, avec une icône (URL, lettre, ou fichier image joint) ;
- supprimer une catégorie ou un lien, et changer l'ordre des catégories ;
- exporter le résultat au format `data.js` ou JSON.

Les modifications sont gardées dans le `localStorage` du navigateur pendant l'édition. Le bouton « Réinitialiser » repart des données de `data.js`.

Flux de travail conseillé : modifier dans l'éditeur, copier l'export, puis remplacer le contenu de `data.js`. Le site lui-même lit uniquement `data.js`.

Les images jointes sont réduites à 64 px maximum et stockées en base64 dans l'export. Pour un `data.js` plus lisible, place plutôt les fichiers dans un dossier `icons/` et indique leur chemin.

## Thème

Le thème est porté par l'attribut `data-theme` de l'élément `<html>`, et les couleurs sont des variables CSS définies en haut de `style.css`. Pour changer la palette, modifie ces variables, une fois pour le thème sombre (`:root`) et une fois pour le thème clair (`:root[data-theme="light"]`).

Le choix de l'utilisateur est enregistré sous la clé `et-theme`. Un petit script dans le `<head>` applique le thème avant l'affichage, ce qui évite un flash de la mauvaise couleur.

## Déploiement

Le projet est entièrement statique et peut être publié sur n'importe quel hébergeur de fichiers : GitHub Pages, Netlify, Vercel, Cloudflare Pages. Il suffit de pointer l'hébergeur vers la racine du dépôt, sans commande de build.

## Limites connues

- Les favicons automatiques viennent du service de Google (`google.com/s2/favicons`) et demandent une connexion internet.
- Le brouillon de l'éditeur est lié au navigateur et au chemin du fichier. Exporte régulièrement vers `data.js`.
- La disposition en colonnes libres est calculée en JavaScript. Sans JavaScript, la page revient à une grille CSS classique.

## Accessibilité

- Le bouton de thème porte un `aria-label`.
- Les icônes en image ont un texte alternatif, et chaque lien a un `aria-label`.
- Le contraste texte et fond respecte le ratio AA dans les deux thèmes.

## Auteur

Euloge HOUESSOU, [euloge.me](https://euloge.me)
