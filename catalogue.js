/*
 * Le catalogue des révisions : c'est le seul fichier à modifier pour en ajouter une.
 *
 * 1. Déposer le fichier HTML dans le dossier revisions/
 * 2. Ajouter un bloc dans la liste REVISIONS ci-dessous (copier un bloc existant)
 *
 * Champs d'une révision :
 *   matiere     une des clés de MATIERES (histoire, maths, francais…)
 *   titre       ce qui s'affiche en gros
 *   description une ligne pour dire ce qu'on y travaille
 *   fichier     le nom du fichier dans revisions/
 *   date        jour du contrôle, au format "AAAA-MM-JJ" (laisser "" si inconnu)
 *               après cette date, la révision passe dans « Déjà passés »
 *   score       facultatif : où la page range son meilleur score, et sur combien
 *   exercices   facultatif : le fichier de questions dans exercices/, pour le défi du jour
 */

window.MATIERES = {
  histoire: { nom: "Histoire-géo", couleur: "#A63D22", couleurNuit: "#E0754F" },
  maths:    { nom: "Maths",        couleur: "#2457C5", couleurNuit: "#7FA6F5" },
  francais: { nom: "Français",     couleur: "#7A3FA0", couleurNuit: "#C39AE6" },
  anglais:  { nom: "Anglais",      couleur: "#B0225A", couleurNuit: "#F07AA6" },
  sciences: { nom: "Sciences",     couleur: "#1E7A4C", couleurNuit: "#6BCB97" },
  emc:      { nom: "EMC",          couleur: "#8A6A12", couleurNuit: "#E2C25E" },
  musique:  { nom: "Musique",      couleur: "#0B7A75", couleurNuit: "#5CCFC7" },
  physique: { nom: "Physique-chimie", couleur: "#0369A1", couleurNuit: "#6CC3F0" },
};

window.REVISIONS = [
  {
    matiere: "histoire",
    titre: "Les débuts de l'humanité",
    description: "Dates, définitions, carte, frise, Lascaux",
    fichier: "histoire-debuts-humanite.html",
    date: "2026-10-08",
    score: { cle: "rh6:best", sur: 20 },
    exercices: "histoire-debuts-humanite.js",
  },
  {
    matiere: "maths",
    titre: "Premier DS de maths",
    description: "Nombres décimaux et géométrie",
    fichier: "maths-ds1-decimaux-geometrie.html",
    date: "2026-10-12",
    score: { cle: "m6:best", sur: 20 },
    exercices: "maths-ds1-decimaux-geometrie.js",
  },
  {
    matiere: "musique",
    titre: "Pulsation, tempo et mesure",
    description: "Définitions, extraits écoutés, battre la mesure, orchestre et concerto",
    fichier: "musique-pulsation-tempo-mesure.html",
    date: "2026-10-09",
    score: { cle: "mu6:best", sur: 20 },
    exercices: "musique-pulsation-tempo-mesure.js",
  },
  {
    matiere: "sciences",
    titre: "La cellule et l'écosystème",
    description: "Fiche « Testing » : démarche, cellule, composantes du jardin, outils de mesure, air",
    fichier: "sciences-cellule-ecosysteme.html",
    date: "2026-10-15",
    score: { cle: "sv6:best", sur: 20 },
    exercices: "sciences-cellule-ecosysteme.js",
  },
  {
    matiere: "histoire",
    titre: "Les débuts de l'humanité · pour Mimi",
    description: "Frise de Toumaï à l'agriculture, peuplement de la Terre, vie des premiers humains",
    fichier: "histoire-debuts-humanite-2.html",
    date: "2026-10-31",
    score: { cle: "rh6b:best", sur: 20 },
    exercices: "histoire-debuts-humanite-2.js",
  },
  {
    matiere: "sciences",
    titre: "Le vivant et l'écosystème · toute la leçon",
    description: "Cellules des êtres vivants, biodiversité et clé des arbres, écosystème, méthode",
    fichier: "sciences-lecon-vivant-ecosysteme.html",
    date: "",
    score: { cle: "sv6b:best", sur: 20 },
    exercices: "sciences-lecon-vivant-ecosysteme.js",
  },
  {
    matiere: "maths",
    titre: "Multiplication et calculs astucieux",
    description: "Produit et facteurs, calculs astucieux, multiplier deux décimaux",
    fichier: "maths-multiplication-calcul-astucieux.html",
    date: "2026-11-12",
    score: { cle: "m6b:best", sur: 20 },
    exercices: "maths-multiplication-calcul-astucieux.js",
  },
  {
    matiere: "sciences",
    titre: "Les bilans du thème 1",
    description: "Textes à trous à recopier, schéma de la cellule, mémo avec la biodiversité",
    fichier: "sciences-bilans-unite-biodiversite.html",
    date: "2026-11-12",
    score: { cle: "sv6c:best", sur: 20 },
    exercices: "sciences-bilans-unite-biodiversite.js",
  },
  {
    matiere: "physique",
    titre: "États de la matière, mélanges et dissolution",
    description: "Solide, liquide, gaz · mélanges homogènes et hétérogènes · soluté, solvant, solution",
    fichier: "physique-etats-melanges-dissolution.html",
    date: "2026-11-16",
    score: { cle: "pc6:best", sur: 20 },
    exercices: "physique-etats-melanges-dissolution.js",
  },
  {
    matiere: "physique",
    titre: "Séparer les mélanges, transformation chimique",
    description: "Miscibilité · filtration, évaporation, décantation, chromatographie · pictogrammes · schémas",
    fichier: "physique-separation-transformation.html",
    date: "2026-12-14",
    score: { cle: "pc6b:best", sur: 20 },
    exercices: "physique-separation-transformation.js",
  },
  {
    matiere: "anglais",
    titre: "Middle school is cool",
    description: "Matières, fournitures, lieux du collège, daily routine · présent simple et ordre des mots",
    fichier: "anglais-middle-school.html",
    date: "2026-11-17",
    score: { cle: "an6:best", sur: 20 },
    exercices: "anglais-middle-school.js",
  },
  {
    matiere: "histoire",
    titre: "Repères géo et population mondiale",
    description: "Lignes, continents et océans, points cardinaux · foyers, régions vides, métropoles · Asie de l'Est",
    fichier: "geo-reperes-population-mondiale.html",
    date: "2026-11-19",
    score: { cle: "geo6:best", sur: 20 },
    exercices: "geo-reperes-population-mondiale.js",
  },
  {
    matiere: "anglais",
    titre: "Knights, dragons and legends",
    description: "Vocabulaire : l'histoire du dragon, le corps, les adjectifs, les légendes · prononciation et pièges",
    fichier: "anglais-legends-vocabulaire.html",
    date: "2026-12-09",
    score: { cle: "an6b:best", sur: 20 },
    exercices: "anglais-legends-vocabulaire.js",
  },
  {
    matiere: "maths",
    titre: "Les tables de multiplication",
    description: "De 2 à 9, 5 minutes par jour jusqu'à les savoir par cœur · astuces, carte des tables",
    fichier: "maths-tables-multiplication.html",
    date: "",
    score: { cle: "tm:best", sur: 36 },
    exercices: "maths-tables-multiplication.js",
  },
];
