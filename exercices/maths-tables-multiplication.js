/* Questions de « Les tables de multiplication » (maths, travail de fond, sans date).
 * Pas de feuille du professeur : les tables de 2 à 9 et des astuces de calcul classiques
 * (doubles, × 5 = moitié de × 10, × 9 = × 10 moins une fois), recoupées en ligne.
 * La page revisions/maths-tables-multiplication.html lit produit.outils (les 36 calculs,
 * l'ordre d'apprentissage, les astuces) et range sa progression sous « tm: ».
 * Le défi du jour pose de préférence les calculs que l'élève ne sait pas encore par cœur. */
(function () {
const { esc, shuffle } = Moteur;
const one = a => a[Math.floor(Math.random() * a.length)];
const N = n => `<span class="num">${n}</span>`;

/* ===== Les 36 calculs =====
 * 3 × 7 et 7 × 3 sont le même calcul : on les range sous la clé "3x7" (le plus petit d'abord). */
const cle = (a, b) => Math.min(a, b) + "x" + Math.max(a, b);
const FAITS = [];
for (let a = 2; a <= 9; a++) for (let b = a; b <= 9; b++) FAITS.push({ k: cle(a, b), a, b, p: a * b });

/* Ordre d'apprentissage : on commence par les tables qui ont une astuce simple.
 * Chaque calcul se range d'après sa table la plus facile, puis d'après l'autre facteur. */
const RANG = { 2: 0, 5: 1, 9: 2, 4: 3, 3: 4, 6: 5, 8: 6, 7: 7 };
const facile = f => RANG[f.a] <= RANG[f.b] ? [f.a, f.b] : [f.b, f.a]; // [table de l'astuce, l'autre nombre]
const ORDRE = [...FAITS].sort((x, y) => { const [p, q] = facile(x), [r, s] = facile(y); return RANG[p] - RANG[r] || RANG[q] - RANG[s] });

/* Une astuce pour retrouver le résultat, écrite pour une élève de 6e. */
function astuce(a, b) {
  const f = FAITS.find(x => x.k === cle(a, b)); const [t, n] = facile(f); const p = f.p;
  let s;
  if (t === 2) s = `× 2, c'est le double : ${n} + ${n} = ${p}.`;
  else if (t === 5) s = `× 5, c'est la moitié de × 10 : ${n} × 10 = ${n * 10}, et la moitié de ${n * 10}, c'est ${p}.`;
  else if (t === 9) s = `× 9, c'est × 10 moins une fois : ${n * 10} − ${n} = ${p}. Vérifie : ${Math.floor(p / 10)} + ${p % 10} = 9.`;
  else if (t === 4) s = `× 4, c'est le double du double : ${n} → ${2 * n} → ${p}.`;
  else if (t === 3) s = `× 3, c'est le double plus une fois : ${2 * n} + ${n} = ${p}.`;
  else if (t === 6) s = `× 6, c'est × 5 plus une fois : ${5 * n} + ${n} = ${p}.`;
  else if (t === 8) s = `× 8, c'est trois fois le double : ${n} → ${2 * n} → ${4 * n} → ${p}.` + (n === 7 ? " Et regarde : 56 = 7 × 8, les chiffres 5, 6, 7, 8 se suivent." : "");
  else s = `7 × 7 = 7 × 5 + 7 × 2 = 35 + 14 = 49.`;
  if (a !== b) s += ` Et ${b} × ${a}, c'est pareil que ${a} × ${b}.`;
  return s;
}

/* La progression rangée par la page (niveau 0 à 6 pour chaque calcul). */
function niveaux() { try { return JSON.parse(localStorage.getItem("tm:faits")) || {} } catch (e) { return {} } }
// Un calcul au hasard, trois fois plus souvent un calcul qui n'est pas encore su par cœur.
function unFait() {
  const nv = niveaux(); const sac = [];
  FAITS.forEach(f => { const n = (nv[f.k] || {}).n || 0; for (let i = 0; i < (n >= 5 ? 1 : 3); i++) sac.push(f) });
  const f = one(sac); return Math.random() < .5 ? f : { ...f, a: f.b, b: f.a };
}
const entier = v => { const s = String(v).replace(/\s/g, ""); return /^\d+$/.test(s) ? Number(s) : NaN };

/* ===== 1. Le résultat ===== */
function produit() {
  const f = unFait();
  return Moteur.INPUT({ cat: "Tables", prompt: `${N(f.a)} × ${N(f.b)} = ?`, fields: [{ mode: "numeric", w: "5em" }],
    check: v => entier(v[0]) === f.p, answer: `${f.a} × ${f.b} = ${f.p}`, explain: astuce(f.a, f.b) });
}

/* ===== 2. Le facteur qui manque ===== */
function facteur() {
  const f = unFait();
  return Moteur.INPUT({ cat: "Tables", prompt: `${N(f.a)} × ? = ${N(f.p)}`, fields: [{ mode: "numeric", w: "4em" }],
    check: v => entier(v[0]) === f.b, answer: `${f.a} × ${f.b} = ${f.p}`, explain: `Dans la table de ${f.a}, c'est ${f.a} × ${f.b} qui donne ${f.p}. ` + astuce(f.a, f.b) });
}

/* ===== 3. Quelle multiplication donne ce nombre ? ===== */
function decompose() {
  const f = unFait();
  // Trois pièges aux résultats proches, et tous différents (24 = 3 × 8 = 4 × 6 ne compte qu'une fois).
  const autres = [], vus = new Set([f.p]);
  shuffle(FAITS).sort((x, y) => Math.abs(x.p - f.p) - Math.abs(y.p - f.p))
    .forEach(x => { if (autres.length < 3 && !vus.has(x.p)) { vus.add(x.p); autres.push(x) } });
  const ecrit = x => Math.random() < .5 ? `${x.a} × ${x.b}` : `${x.b} × ${x.a}`;
  return Moteur.QCM({ cat: "Tables", prompt: `Quelle multiplication donne ${N(f.p)} ?`, grid: true, center: true,
    options: [ecrit(f), ...autres.map(ecrit)].map(esc), correct: 0, explain: `${f.a} × ${f.b} = ${f.p}. ` + astuce(f.a, f.b) });
}

produit.outils = { FAITS, ORDRE, cle, astuce };
Moteur.banque("maths-tables-multiplication", { produit, facteur, decompose });
})();
