---
name: nouvelle-revision
description: Crée une nouvelle révision (page + questions du défi + ligne du catalogue) à partir des photos ou scans déposés dans a-traiter/, la teste et propose le commit. À utiliser quand on demande d'ajouter une révision, une leçon ou un contrôle.
---

# Nouvelle révision

Entrée : les photos ou scans dans `a-traiter/` (feuille du professeur, pages du cahier), et ce
que dit l'utilisateur (matière, date du contrôle). Lire aussi le `CLAUDE.md` du dépôt.

## 1. Lire et cadrer

- Lire **toutes** les images de `a-traiter/` (pas celles de `a-traiter/traite/`, déjà utilisées).
  Un PDF ne se lit pas toujours directement (il faut `pdftoppm`, absent) : rendre les pages en PNG avec le script `swift` décrit plus bas. Une photo de travers se redresse dans le scratchpad (`sips -r 90`) ;
  un passage petit ou flou s'agrandit en le recadrant (`sips -c`, puis `sips -Z`). Pour agrandir une page
  de PDF (il n'y a ni `pdftoppm` ni `magick`) : la rendre en PNG avec un petit script `swift` et PDFKit
  (`PDFDocument`, `page(at:)`, `draw(with:to:)`) dans le scratchpad, puis la recadrer de la même façon.
- **Une photo de téléphone** garde souvent son sens dans ses métadonnées, et `sips -c` la recadre alors de travers :
  la convertir d'abord en PNG (`sips -s format png`), la tourner (`sips -r 90`), puis recadrer.
- **Un cahier de vocabulaire, sans feuille du professeur** : un mot peut être mal recopié (« trick » pour « tricky »).
  Le vérifier dans deux dictionnaires, enseigner le mot juste, le dire au parent et sur la page. À la saisie, la faute
  attendue est refusée avec un mot d'explication (`presque` dans `exercices/anglais-legends-vocabulaire.js`).
- **Une leçon complète qui reprend une révision déjà faite** (le classeur entier après la fiche d'un
  contrôle) : la nouvelle page charge aussi l'ancien fichier de questions pour les parties communes, et le
  nouveau fichier ne contient que ce qui est nouveau. Le défi du jour ne pose ainsi pas deux fois la même chose.
- **Pas de feuille du tout** (le parent décrit le chapitre de vive voix) : partir de sa description,
  compléter en ligne comme ci-dessous, et dire sur l'accueil de la page qu'elle a été faite sans la leçon.
- **Une nouvelle version d'un classeur déjà traité** : en extraire le texte (`PDFDocument`, `page(at:).string`, dans un
  petit script `swift`) et le comparer avec l'ancienne version de `a-traiter/traite/` pour ne lire en image que les
  pages nouvelles. Les pages sans texte sont des photocopies : les regarder quand même.
- **Un texte à trous à recopier sur une feuille** : trois façons de le travailler sur la page (compléter avec la liste de
  mots, recopier phrase par phrase avec les mots surlignés, vérifier avec le texte corrigé). Des trous interchangeables
  (« la présence, l'abondance, la variabilité ») ne doivent jamais bloquer le texte : tester en le remplissant jusqu'au bout.
- **Des exercices déjà faits par l'élève** : ses réponses (entourées, écrites à la main, même en rouge)
  peuvent être fausses. Les vérifier, les signaler au parent et en faire un onglet « Pièges » sur la page.
- Demander ce qui manque, en une seule question : la date du contrôle si elle n'est pas donnée
  (format `AAAA-MM-JJ` ; une date relative se calcule depuis aujourd'hui).
- Lister à l'utilisateur, en quelques lignes, les points relevés sur la feuille, et ce qui était
  illisible. **Ne rien inventer** : un point illisible se demande, il ne se devine pas. Le niveau,
  le vocabulaire et les exemples sont ceux de la feuille et du cahier, pas ceux d'un manuel.
- **Il manque des données** (une définition absente, un passage coupé entre deux photos, un
  événement sans date sur la frise…) : chercher d'abord un équivalent en ligne pour compléter, sans
  attendre qu'on le demande. Ça ne vaut pas pour un mot illisible : on ne peut pas savoir ce qui était
  écrit, donc on le demande.
  - **Recouper** sur plusieurs sources fiables : fiches d'enseignants, sites éducatifs ou
    institutionnels de préférence. Une info trouvée sur une seule source ne se garde pas.
  - L'**écrire pour une élève de 6e** : phrase courte, mots simples, un exemple concret.
  - Si une source contredit la feuille, c'est la feuille qui compte.
  - Dans la liste montrée à l'utilisateur, séparer ce qui vient de la feuille de ce qui a été complété,
    avec les sources. Le dire aussi sur la page, pour qu'elle compare avec son cahier.
- Attendre son accord sur cette liste avant d'écrire les fichiers.

## 2. Écrire les fichiers

Nom commun : `<matiere>-<sujet-court>` sans accents ni espaces (ex. `francais-conjugaison-present`).
Préfixe `localStorage` : court et absent du catalogue (ex. `fr6:`).

**Le dépôt est public** : aucun prénom, nom de collège ou de professeur, ni dans les fichiers, ni
dans les messages de commit. Les images de `a-traiter/` ne sont jamais commitées.

1. **`exercices/<nom>.js`** : les questions, écrites une seule fois. Modèle : les fichiers
   existants, et le format décrit en tête de `exercices/moteur.js`.
   - Tout le code dans `(function () { … })();`, puis `Moteur.banque("<nom>", { … })`.
   - 4 à 8 générateurs qui couvrent toute la feuille ; chacun tire au hasard une question d'un
     même type, avec une `cat` courte et une correction expliquée (`explain`).
   - Les options sont du HTML : passer les textes par `Moteur.esc`.
   - Saisie de texte : `fields: [{ mode: "text" }]`, et un `check` tolérant (casse, espaces,
     accents si la matière le permet).
   - Saisie en anglais : couper la correction automatique du champ (`autocorrect`, `autocapitalize`, `spellcheck`),
     sinon le clavier français change les mots (`saisie` dans `exercices/anglais-legends-vocabulaire.js`).
   - Dessin en SVG dans une question (`fig`) : pas de `color-mix` dans ses couleurs, il manque sur les vieux
     téléphones et la forme devient noire. Un fond opaque, puis la couleur avec `fill-opacity`.
2. **`revisions/<nom>.html`** : la page de révision, dans l'esprit des deux pages existantes
   (accueil avec menu d'activités, cours en fiches, exercices par thème, examen blanc de 20 questions).
   - Elle **réutilise** les questions au lieu de les recopier : elle charge
     `../exercices/moteur.css`, `../exercices/moteur.js` et `../exercices/<nom>.js`, et tire
     ses exercices et son examen blanc de `Moteur.banques["<nom>"]`. Les activités vraiment
     propres à la page (carte à cliquer, frise…) restent dans la page.
   - Meilleur score de l'examen blanc dans `<préfixe>:best`, lien `<a href="../">← Toutes les révisions</a>`
     sur l'accueil de la page, et les trois lignes manifest / apple-touch-icon /
     apple-mobile-web-app-title dans le `<head>` (copier celles d'une page existante).
   - Une couleur de matière cohérente avec `MATIERES` dans `catalogue.js`.
3. **`catalogue.js`** : un bloc dans `REVISIONS` (matière, titre, description, fichier, date,
   score, exercices). Nouvelle matière : une ligne dans `MATIERES` (couleur + couleur de nuit).

## 3. Tester

Depuis la racine du dépôt :

```sh
python3 -m http.server 8765 &   # si le port est pris, en choisir un autre
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
O=http://localhost:8765/.claude/skills/nouvelle-revision/outils
"$CH" --headless=new --disable-gpu --virtual-time-budget=5000 --dump-dom $O/test-questions.html 2>/dev/null | grep -o '<title>.*</title>'
"$CH" --headless=new --disable-gpu --window-size=500,900 --virtual-time-budget=60000 --dump-dom $O/test-defi.html 2>/dev/null | grep -o '<title>.*</title>'
```

- `test-questions.html` doit dire `"ok":true` : chaque générateur tourne 30 fois, sans variable globale.
  Il ne teste que les fichiers du catalogue : pour une page à part (hors catalogue), ajouter un bloc
  le temps du test, puis remettre `catalogue.js` comme avant.
- `test-defi.html` doit finir sur `TERMINÉ`. S'il dit `BLOQUÉ`, c'est souvent une question d'un
  type que le test ne sait pas jouer : compléter la fonction `joue` du test plutôt que la question.
- Captures en clair et en sombre (`--blink-settings=preferredColorScheme=1`, puis `=0`) :
  `"$CH" --headless=new --disable-gpu --hide-scrollbars --window-size=1222,780 --virtual-time-budget=5000 --screenshot=<scratchpad>/x.png "$O/captures.html?page=revisions/<nom>.html"`
  puis les regarder. Ouvrir aussi la page elle-même et faire un tour des activités.
- Un tirage au hasard sous conditions (`do … while`, `for (;;)`) doit avoir des solutions : sinon la page
  se fige, et Chrome sans fenêtre ne rend jamais la main. En maths, tester chaque générateur quelques
  milliers de fois dans `node` (en remplaçant `Moteur` par un objet simple) : doublons d'options, réponses fausses.
- Une animation (`requestAnimationFrame`) ne tourne presque pas dans Chrome sans fenêtre, et l'horloge
  du son (`AudioContext`) n'y avance pas : pour tester, remplacer `requestAnimationFrame` de l'iframe
  par un `setTimeout`. Une animation calée sur le son doit suivre `performance.now()`, sinon elle reste
  figée quand le son est en pause (téléphone).
- Pour cliquer dans la page pendant un test (finir une activité, vérifier des zones à toucher) : servir depuis le
  scratchpad un dossier qui contient un lien (`ln -s`) vers le dépôt et une page de test avec des `<iframe>` de
  390 px. Même origine, donc le script de la page de test peut cliquer dans la révision.
- Arrêter le serveur à la fin.

## 4. Montrer et publier

- Donner à l'utilisateur la commande `! open <chemin des captures>` et l'adresse locale pour essayer.
  C'est lui qui valide le rendu : les captures aident, elles ne décident pas.
- Proposer le commit : la liste des fichiers et le message (`Révision de <matière> : <sujet>`),
  puis **attendre son accord**. Jamais `a-traiter/` (il est dans `.gitignore`, ne pas forcer).
- Après l'envoi, attendre que `https://maximebreham.github.io/revisions-college/revisions/<nom>.html`
  réponde 200, puis le dire.
- Déplacer les images utilisées dans `a-traiter/traite/`.
- Si la révision apprend quelque chose sur la façon de faire (format, piège, test), mettre à jour
  ce fichier ou le `CLAUDE.md`.
