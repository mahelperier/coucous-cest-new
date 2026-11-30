# Site des Coucous c'est New

Site vitrine de la fanfare **Les Coucous c'est New**. Une seule page,
tout en HTML / CSS / JavaScript simples, sans logiciel compliqué à
installer. Ce guide est écrit pour être suivi **sans être développeur**.

> L'idée générale : **le contenu qui change souvent (dates, reportages,
> musiciens) se modifie dans le dossier `data/`**, sans jamais toucher au
> reste. Chaque fichier de `data/` contient un mode d'emploi en haut.

---

## Sommaire

1. [Voir le site sur mon ordinateur](#1-voir-le-site-sur-mon-ordinateur)
2. [Ajouter ou modifier un concert](#2-ajouter-ou-modifier-un-concert)
3. [Ajouter un reportage (photos et vidéos)](#3-ajouter-un-reportage-photos-et-vidéos)
4. [Remplacer une photo de musicien ou la photo de fond](#4-remplacer-une-photo-de-musicien-ou-la-photo-de-fond)
5. [Changer l'adresse mail](#5-changer-ladresse-mail)
6. [Changer les couleurs ou les polices](#6-changer-les-couleurs-ou-les-polices)
7. [Publier le site sur Internet (GitHub Pages)](#7-publier-le-site-sur-internet-github-pages)
8. [Bon à savoir sur les vidéos](#8-bon-à-savoir-sur-les-vidéos)

---

## 1. Voir le site sur mon ordinateur

Le plus simple : **double-clique sur le fichier `index.html`**. Il s'ouvre
dans ton navigateur (Chrome, Safari, Firefox…) et le site s'affiche. C'est
tout — pas besoin de serveur ni d'installation.

> Le site a été fait exprès pour fonctionner comme ça, en ouvrant le
> fichier directement. Modifie un fichier, enregistre, puis actualise la
> page (touche `F5`) pour voir le résultat.

---

## 2. Ajouter ou modifier un concert

Ouvre le fichier **`data/concerts.js`** avec un éditeur de texte (par
exemple l'app « TextEdit » sur Mac, ou mieux : [VS Code](https://code.visualstudio.com/),
gratuit).

Tu y verras des blocs comme celui-ci :

```js
{
  date:    "2027-04-03",
  heure:   "18h00",
  lieu:    "Place du Marché",
  ville:   "Sète",
  adresse: "Place du Marché, 34200 Sète",
  prix:    "Gratuit",
  note:    "année à confirmer"
}
```

**Pour ajouter une date**, copie un bloc entier (de `{` à `}`), colle-le
juste après, et change les infos. Mets une **virgule** entre deux blocs.

- `date` : toujours au format `"AAAA-MM-JJ"` (ex. 3 avril 2027 → `"2027-04-03"`).
  C'est grâce à cette date que le concert **disparaît tout seul** une fois
  qu'il est passé.
- `adresse` : si tu la remplis, un lien **« Voir sur la carte »** apparaît.
  Laisse `""` (vide) si tu ne l'as pas.
- `note` : petit texte optionnel entre parenthèses (ex. `"année à confirmer"`).

> S'il n'y a aucune date à venir, le site affiche automatiquement
> « Pas de date prévue pour l'instant, revenez bientôt ! ».

---

## 3. Ajouter un reportage (photos et vidéos)

Un reportage = un événement passé, avec ses photos (et parfois une vidéo).

### a) Déposer les photos

Crée un dossier à l'intérieur de `assets/images/reportages/`, portant un
nom simple sans accent ni espace, par exemple `fete-village-2027/`.
Mets-y tes photos avec des noms courts : `01.jpg`, `02.jpg`, `03.jpg`…

### b) Déclarer le reportage

Ouvre **`data/reportages.js`** et copie un bloc :

```js
{
  titre: "Fête du village",
  date: "2027-08-15",
  dateTexte: "15 août 2027",
  dossier: "fete-village-2027",
  photos: ["01.jpg", "02.jpg"],
  videos: []
}
```

- `dossier` : le nom **exact** du dossier créé à l'étape a.
- `photos` : la liste des noms de fichiers, entre guillemets, séparés par
  des virgules. Peut rester vide `[]` (le reportage s'affiche quand même).
- Les reportages se classent **du plus récent au plus ancien** tout seuls,
  grâce au champ `date`.

### c) Ajouter une vidéo (optionnel)

Dans `videos`, tu peux mettre **soit un fichier, soit un lien YouTube** :

```js
videos: [
  { youtube: "https://youtu.be/ABCDEFGHIJK" },        // lien YouTube
  { fichier: "concert.mp4", apercu: "apercu.jpg" }    // fichier déposé dans assets/videos/
]
```

- Pour un fichier : dépose-le dans `assets/videos/`, et l'image d'aperçu
  (`apercu`) dans le dossier du reportage.
- Pour YouTube : colle simplement le lien de la vidéo.

> ⚠️ Voir la section **8. Bon à savoir sur les vidéos** avant de mettre de
> gros fichiers.

---

## 4. Remplacer une photo de musicien ou la photo de fond

### Une photo de musicien

Les photos sont dans `assets/images/musiciens/`, nommées d'après le prénom
(`michel.jpg`, `bruno.jpg`…). **Pour remplacer une photo, dépose la
nouvelle avec exactement le même nom de fichier** : elle écrase l'ancienne,
rien d'autre à faire.

Pour ajouter un nouveau musicien, ouvre `data/musiciens.js` et copie un
bloc (le fichier explique tout en haut). Le champ `phrase` est optionnel :
laisse `""` si le musicien n'a pas encore de petite phrase.

> Tant qu'une photo n'existe pas, le site affiche une jolie vignette
> colorée avec l'initiale du prénom. Rien ne casse.

### La photo de groupe

C'est le fichier `assets/images/musiciens/groupe.jpg`. Remplace-le par ta
photo en gardant ce nom.

### La photo de fond (accueil)

C'est le fichier `assets/images/fond/hero.jpg`. Remplace-le par ta photo en
gardant ce nom. Un **voile de couleur** est posé automatiquement par-dessus
pour que le texte reste lisible, quelle que soit la photo.

> **Conseil format** : idéalement des images `.jpg` pas trop lourdes
> (moins de 500 Ko chacune, c'est très bien). Une photo de fond en paysage
> (horizontale) rend mieux.

---

## 5. Changer l'adresse mail

L'adresse mail de contact est centralisée **à un seul endroit** : le
fichier **`data/infos.js`**, tout en haut :

```js
const EMAIL = "";   // mets ici l'adresse, entre les guillemets
```

Écris l'adresse entre les guillemets, par exemple :

```js
const EMAIL = "michel.bordenet@exemple.fr";
```

Tant que c'est vide, le site affiche bien en évidence
**« [Adresse mail à compléter] »** pour ne pas oublier.

Dans le même fichier, tu peux aussi modifier le **texte de présentation**
du groupe et, plus tard, ajouter les liens **Facebook / Instagram**
(les icônes n'apparaissent que si un lien est renseigné).

---

## 6. Changer les couleurs ou les polices

Tout est regroupé **au même endroit** : en haut du fichier
**`css/style.css`**, dans le bloc `:root`. Chaque couleur a un nom clair :

```css
--couleur-fond-clair:  #FFECD1;   /* crème */
--couleur-accent:      #AD2B00;   /* rouge des boutons */
--couleur-cuivre:      #E09F3E;   /* cuivre */
...
```

Change juste le code couleur (le `#xxxxxx`) et **toute** la page se met à
jour. Pas besoin de chercher ailleurs.

---

## 7. Publier le site sur Internet (GitHub Pages)

Le site est « statique » : il peut être hébergé **gratuitement** sur
GitHub Pages. Une fois pour toutes :

1. Crée un compte sur [github.com](https://github.com) (gratuit).
2. Crée un nouveau dépôt (bouton **New**), par exemple `coucous-cest-new`.
3. Envoie-y le contenu de ce dossier (glisser-déposer des fichiers via le
   bouton **Add file → Upload files**, ou avec l'app GitHub Desktop).
4. Dans le dépôt, va dans **Settings → Pages**.
5. À « Source », choisis la branche **`main`** et le dossier **`/ (root)`**,
   puis **Save**.
6. Patiente une minute : GitHub affiche l'adresse de ton site (du type
   `https://ton-pseudo.github.io/coucous-cest-new/`).

Ensuite, à chaque fois que tu modifies un fichier et que tu l'envoies sur
GitHub, le site se met à jour tout seul.

> Le site utilise des **chemins relatifs** partout : il fonctionnera aussi
> bien sur GitHub Pages que sur n'importe quel autre hébergement, ou même
> ouvert directement depuis l'ordinateur.

---

## 8. Bon à savoir sur les vidéos

- **GitHub refuse les fichiers de plus de 100 Mo.** Les vidéos de téléphone
  dépassent vite cette taille.
- Deux solutions :
  1. **Compresser** la vidéo avant de l'envoyer (il existe des outils
     gratuits, ou l'app « Photos » qui réduit la taille à l'export).
  2. **La mettre sur YouTube** (même en « non répertoriée ») et utiliser le
     lien dans `data/reportages.js` (voir section 3c). C'est souvent le plus
     simple pour les vidéos un peu longues ou lourdes.
- Les vidéos ne se chargent **que si on clique dessus** (`preload="none"`),
  donc elles ne ralentissent pas le site.

---

## Structure des dossiers (pour info)

```
index.html          → la page
css/style.css       → l'apparence (couleurs, polices tout en haut)
js/main.js          → la mécanique (à ne pas toucher en principe)
data/               → LE CONTENU À MODIFIER
  infos.js          → mail, présentation, réseaux
  concerts.js       → les dates à venir
  musiciens.js      → les musiciens
  reportages.js     → les événements passés
assets/
  images/fond/      → photo d'accueil (hero.jpg)
  images/musiciens/ → photos des musiciens + groupe.jpg
  images/reportages/→ un dossier par événement
  images/logo/      → le logo (plus tard)
  videos/           → les vidéos
```

Bonne mise à jour, et vive la fanfare ! 🎺
