/* Questions de « Séparer les mélanges, transformation chimique » (physique-chimie, fiche de révision n° 3).
 * D'après la fiche « Chemin de révision n° 3 » et les feuilles du cahier : « Peut-on toujours mélanger
 * 2 liquides ? », « Miscibilité de deux liquides », « Comment réussir à séparer le sel et le poivre ? »,
 * « La chromatographie » et le texte sur les dangers des mélanges (pictogrammes).
 * Complété d'après des cours en ligne recoupés (voir la page) : règles du schéma, filtrat et résidu,
 * décantation, indices d'une transformation chimique, pourquoi le trait se fait au crayon à papier.
 * Homogène / hétérogène est déjà dans physique-etats-melanges-dissolution.js : la page le reprend de là.
 * La page revisions/physique-separation-transformation.html lit aussi pictos.liste, pictos.dessin,
 * schema.filtration, schema.chromato, chromato.apres et motJuste.liste. */
(function () {
const { esc, shuffle } = Moteur;
const one = a => a[Math.floor(Math.random() * a.length)];
const q = (cat, prompt, options, explain, extra) => Moteur.QCM({ cat, prompt, options: options.map(esc), correct: 0, explain: explain || "", ...extra });
const tirer = fs => one(fs)();
const net = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " ").replace(/\s+/g, " ").trim();
const Maj = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ===== Miscibilité ===== */
const LIQUIDES = [
  { x: "le vinaigre", m: true }, { x: "le sirop de menthe", m: true }, { x: "le sirop d'abricot", m: true },
  { x: "le sirop de framboise", m: true }, { x: "les colorants alimentaires", m: true }, { x: "l'huile", m: false },
];
function miscibilite() {
  return tirer([
    () => { const l = one(LIQUIDES);
      return Moteur.QCM({ cat: "Miscibilité", prompt: `<b>${esc(Maj(l.x))}</b> et l'eau : ce liquide est…`, options: ["miscible avec l'eau", "non miscible avec l'eau"], correct: l.m ? 0 : 1, keep: true, center: true,
        explain: l.m ? `${esc(Maj(l.x))} forme avec l'eau un mélange homogène : on ne voit plus qu'un seul liquide.` : "L'huile forme avec l'eau un mélange hétérogène : on voit deux couches, l'huile au-dessus." }); },
    () => q("Miscibilité", "Un liquide est dit <b>miscible</b> avec l'eau s'il forme avec l'eau…", ["un mélange homogène", "un mélange hétérogène", "deux couches", "un gaz"], "Miscible = on ne distingue plus les deux liquides : le mélange est homogène."),
    () => q("Miscibilité", "Un liquide est dit <b>non miscible</b> avec l'eau s'il forme avec l'eau…", ["un mélange hétérogène", "un mélange homogène", "une solution", "un solide"], "Non miscible = on voit encore les deux liquides, en deux couches : le mélange est hétérogène."),
    () => q("Miscibilité", "On verse de l'eau puis de l'huile dans un tube, ou de l'huile puis de l'eau. Que se passe-t-il ?", ["Dans les deux cas, l'huile remonte à la surface", "Le résultat dépend de l'ordre dans lequel on verse", "L'huile reste toujours au fond", "L'huile se mélange à l'eau"], "Le résultat ne dépend pas de l'ordre : l'huile, plus légère que l'eau, remonte toujours au-dessus."),
    () => q("Miscibilité", "Pourquoi faut-il <b>agiter</b> la vinaigrette avant de s'en servir ?", ["Parce que l'huile et le vinaigre ne sont pas miscibles : au repos, ils se séparent", "Parce que le sel est tombé au fond", "Parce que l'huile s'évapore", "Parce que le vinaigre est un gaz"], "L'huile et le vinaigre forment un mélange hétérogène : au repos, l'huile remonte. En agitant, on les mélange un moment."),
    () => q("Miscibilité", "Dans un verre, avant qu'on mélange, on voit trois couches de sirop. Une fois mélangés, on ne voit plus qu'un seul liquide. Les sirops sont donc…", ["miscibles", "non miscibles", "des solides", "des gaz"], "Les couches venaient seulement de leurs densités différentes. Mélangés, ils forment un mélange homogène : ils sont miscibles."),
    () => q("Miscibilité", "Pour obtenir un mélange homogène avec deux liquides, il faut…", ["des liquides miscibles", "des liquides non miscibles", "de l'huile", "un papier filtre"], "Deux liquides miscibles donnent un mélange homogène. Un solide qui se dissout dans un liquide aussi (l'eau salée)."),
    () => q("Miscibilité", "Comment sépare-t-on deux liquides <b>non miscibles</b>, comme l'eau et l'huile ?", ["Avec une ampoule à décanter", "Avec un papier filtre", "En faisant une chromatographie", "En ajoutant du sel"], "On laisse reposer dans une ampoule à décanter : l'huile remonte. On ouvre le robinet pour faire couler l'eau, en bas, dans un bécher."),
  ]);
}
miscibilite.liste = LIQUIDES;

/* ===== Transformation chimique et dangers ===== */
const SITUATIONS = [
  { x: "On mélange du bicarbonate de sodium et du vinaigre : ça mousse.", t: true, w: "Un gaz nouveau apparaît : le dioxyde de carbone. C'est une transformation chimique." },
  { x: "On mélange de l'eau de javel et un détartrant.", t: true, w: "Un gaz toxique apparaît : le chlore. C'est une transformation chimique, et elle est dangereuse." },
  { x: "On dissout du sucre dans de l'eau.", t: false, w: "Le sucre est toujours là (l'eau est sucrée) : aucune nouvelle substance. C'est une dissolution." },
  { x: "On mélange de l'eau et de l'huile.", t: false, w: "L'eau et l'huile restent de l'eau et de l'huile : c'est un simple mélange (hétérogène)." },
  { x: "Un glaçon fond dans un verre.", t: false, w: "La glace devient de l'eau liquide : c'est toujours de l'eau. C'est un changement d'état." },
  { x: "On mélange du sirop de menthe et de l'eau.", t: false, w: "Le sirop et l'eau forment un mélange homogène, sans nouvelle substance." },
];
function transfo() {
  return tirer([
    () => q("Transformation chimique", "Une transformation chimique, c'est un phénomène au cours duquel…", ["apparaît au moins une nouvelle substance", "un solide se dissout dans un liquide", "deux liquides se mélangent", "un liquide devient solide"], "Définition à savoir par cœur : « une transformation chimique est un phénomène au cours duquel apparaît au moins une nouvelle substance »."),
    () => { const s = one(SITUATIONS);
      return Moteur.QCM({ cat: "Transformation chimique", prompt: `${esc(s.x)}<br>Est-ce une transformation chimique ?`, options: ["Oui", "Non"], correct: s.t ? 0 : 1, keep: true, center: true, grid: true, explain: esc(s.w) }); },
    () => q("Transformation chimique", "Quand on mélange du bicarbonate de sodium et du vinaigre, quel gaz apparaît ?", ["Le dioxyde de carbone", "Le chlore", "La vapeur d'eau", "L'oxygène"], "Les bulles sont du dioxyde de carbone : une nouvelle substance, donc une transformation chimique."),
    () => q("Dangers", "Le mélange d'eau de javel et de détartrant produit un gaz toxique. Lequel ?", ["Le chlore", "Le dioxyde de carbone", "La vapeur d'eau", "L'air"], "Le chlore peut provoquer une gêne respiratoire ou une intoxication. Il ne faut jamais mélanger ces produits."),
    () => q("Dangers", "Pourquoi est-il dangereux de mélanger n'importe quels produits ménagers ?", ["Une transformation chimique peut produire une substance dangereuse", "Les produits deviennent plus lourds", "Le mélange devient homogène", "Les produits s'évaporent"], "La nouvelle substance peut être toxique, corrosive… On ne mélange pas n'importe quoi !"),
    () => q("Dangers", "Que faut-il faire pour éviter les dangers d'un produit ?", ["Lire l'étiquette et regarder les pictogrammes de sécurité", "Le sentir pour savoir ce que c'est", "Le mélanger avec de l'eau de javel", "Le goûter un tout petit peu"], "Les pictogrammes nous préviennent des dangers. En étant informé, on peut bien se protéger."),
    () => q("Transformation chimique", "Quel indice montre souvent qu'une transformation chimique a lieu ?", ["Des bulles de gaz apparaissent", "Le liquide prend la forme du récipient", "Le mélange reste pareil", "On voit deux couches"], "Des bulles (un gaz qui se dégage) ou une couleur qui change : une nouvelle substance est sans doute apparue."),
  ]);
}
transfo.liste = SITUATIONS;

/* ===== Pictogrammes de danger (les cinq de la feuille) ===== */
const ROUGE = "#D7141A";
const OS = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="7" stroke-linecap="round"/>`;
const SYMBOLES = {
  irritant: `<rect x="44" y="24" width="12" height="36" rx="5" fill="#111"/><circle cx="50" cy="72" r="6.5" fill="#111"/>`,
  corrosif: `<g transform="rotate(-35 32 30)"><rect x="26" y="16" width="12" height="26" rx="2" fill="#fff" stroke="#111" stroke-width="3"/></g><g transform="rotate(35 66 30)"><rect x="60" y="16" width="12" height="26" rx="2" fill="#fff" stroke="#111" stroke-width="3"/></g>
    <circle cx="24" cy="50" r="2.6" fill="#111"/><circle cx="28" cy="56" r="2.6" fill="#111"/><circle cx="74" cy="50" r="2.6" fill="#111"/><circle cx="70" cy="56" r="2.6" fill="#111"/>
    <path d="M16 64 H40 V72 H16 Z M22 64 l3 -4 l3 4 M32 64 l2 -3 l2 3" fill="#111" stroke="#111" stroke-width="1.5"/>
    <path d="M56 70 q4 -8 12 -7 l10 1 q4 1 3 4 l-12 1 q-5 6 -13 1 z" fill="#111"/>`,
  toxique: `${OS(30, 62, 70, 80)}${OS(70, 62, 30, 80)}<circle cx="50" cy="42" r="15" fill="#111"/><rect x="42" y="50" width="16" height="12" rx="3" fill="#111"/><circle cx="44" cy="41" r="4" fill="#fff"/><circle cx="56" cy="41" r="4" fill="#fff"/><path d="M50 47 l-2.5 4 h5 z" fill="#fff"/>`,
  inflammable: `<path d="M50 20 C58 34 68 42 64 58 C62 66 57 70 50 70 C42 70 36 64 36 56 C36 48 41 44 43 36 C46 44 49 46 52 48 C54 40 53 30 50 20 Z" fill="#111"/><rect x="30" y="74" width="40" height="5" fill="#111"/>`,
  environnement: `<path d="M30 74 V40 M30 50 l-9 -10 M30 46 l8 -9 M30 58 l-7 -5 M30 40 l-3 -9 M30 40 l4 -8" stroke="#111" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M44 72 q14 -14 30 -4 l6 -6 v14 l-6 -5 q-16 8 -30 1 z" fill="#111"/><circle cx="51" cy="69" r="1.8" fill="#fff"/><path d="M18 78 H84" stroke="#111" stroke-width="4"/>`,
};
const dessinPicto = (k, taille = 120) => `<svg viewBox="0 0 100 100" width="${taille}" height="${taille}" style="width:${taille}px;max-width:100%;height:auto" role="img" aria-label="pictogramme de danger"><polygon points="50,5 95,50 50,95 5,50" fill="#fff" stroke="${ROUGE}" stroke-width="7" stroke-linejoin="round"/><g transform="translate(50 51) scale(.74) translate(-50 -50)">${SYMBOLES[k]}</g></svg>`;
const PICTOS = [
  { k: "irritant", nom: "irritant / nocif", d: "peut irriter la peau ou les yeux, ou être nocif pour la santé", ex: "certains détergents" },
  { k: "corrosif", nom: "corrosif", d: "ronge la peau et les matériaux : il brûle", ex: "un détartrant, un déboucheur" },
  { k: "toxique", nom: "toxique", d: "un poison, même en petite quantité", ex: "certains produits contre les insectes" },
  { k: "inflammable", nom: "inflammable", d: "prend feu facilement", ex: "l'alcool à brûler, une bombe aérosol" },
  { k: "environnement", nom: "danger pour l'environnement", d: "dangereux pour les animaux, les plantes et l'eau", ex: "l'eau de javel" },
];
function pictos() {
  const p = one(PICTOS), autres = shuffle(PICTOS.filter(x => x !== p));
  return tirer([
    () => q("Pictogrammes", "Que signifie ce pictogramme ?", [Maj(p.nom), ...autres.slice(0, 3).map(x => Maj(x.nom))], `${esc(Maj(p.nom))} : ${esc(p.d)}.`, { fig: dessinPicto(p.k) }),
    () => Moteur.QCM({ cat: "Pictogrammes", prompt: `Quel pictogramme veut dire <b>${esc(p.nom)}</b> ?`, options: [p, ...autres.slice(0, 3)].map(x => dessinPicto(x.k, 92)), correct: 0, grid: true, center: true,
      answerText: esc(Maj(p.nom)), explain: `${esc(Maj(p.nom))} : ${esc(p.d)}.` }),
  ]);
}
pictos.liste = PICTOS;
pictos.dessin = dessinPicto;

/* ===== Les schémas (filtration et chromatographie) =====
 * mode "noms" : légendes écrites ; "nums" : des numéros à la place ; "rien" : sans légende ; hl : numéro à surligner. */
const INK = "var(--ink, #222)", SOFT = "var(--ink-soft, #666)";
function legendes(L, mode, hl) {
  if (mode === "rien") return "";
  return L.map((l, i) => { const n = i + 1, on = hl === n;
    return `<line x1="${l.px}" y1="${l.y}" x2="214" y2="${l.y}" stroke="${on ? "#E8590C" : SOFT}" stroke-width="${on ? 2.5 : 1.3}"/><circle cx="${l.px}" cy="${l.y}" r="2.2" fill="${on ? "#E8590C" : SOFT}"/>
      ${mode === "noms" ? `<text x="220" y="${l.y + 5}" font-size="14" fill="${INK}" font-family="Lexend,sans-serif">${esc(l.n)}</text>`
        : `<rect x="218" y="${l.y - 11}" width="24" height="22" rx="6" fill="${on ? "#E8590C" : "var(--card, #fff)"}" stroke="${on ? "#E8590C" : SOFT}" stroke-width="1.5"/><text x="230" y="${l.y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${on ? "#fff" : INK}" font-family="Lexend,sans-serif">${n}</text>`}`; }).join("");
}
const FILTRATION = [
  { n: "Bécher", px: 82, y: 40, w: "Le bécher contient le mélange (eau + sel + poivre) qu'on verse." },
  { n: "Papier filtre", px: 178, y: 96, w: "Le papier filtre se place dans l'entonnoir. Il retient les grains de poivre." },
  { n: "Poivre (résidu)", px: 150, y: 124, w: "Le solide retenu par le papier filtre s'appelle le résidu : ici, le poivre." },
  { n: "Entonnoir", px: 156, y: 158, w: "L'entonnoir tient le papier filtre et guide le liquide." },
  { n: "Erlenmeyer", px: 171, y: 210, w: "L'erlenmeyer recueille le liquide filtré." },
  { n: "Filtrat", px: 150, y: 242, w: "Le liquide qui a traversé le filtre s'appelle le filtrat : ici, de l'eau salée (le sel dissous passe à travers le filtre)." },
];
function schemaFiltration(mode = "noms", hl = 0) {
  const poivre = [[142, 122], [150, 126], [157, 121], [147, 117], [154, 113], [146, 128], [152, 119]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${INK}"/>`).join("");
  return `<svg viewBox="0 0 340 262" style="width:100%;max-width:420px;height:auto" role="img" aria-label="Schéma de la filtration">
  <rect x="0" y="0" width="340" height="262" fill="var(--card, #fff)"/>
  <g transform="rotate(-50 82 46)"><path d="M58 18 V70 Q58 76 64 76 H100 Q106 76 106 70 V18" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M60 52 H104 V70 Q104 74 100 74 H64 Q60 74 60 70 Z" fill="#8a6d3b" fill-opacity=".35"/></g>
  <path d="M116 66 Q138 70 146 88" fill="none" stroke="#3b82f6" stroke-width="3" stroke-opacity=".7"/>
  <path d="M108 82 H192 L156 140 H144 Z" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M144 140 V186 M156 140 V186" stroke="${INK}" stroke-width="2.5"/>
  <path d="M116 85 H184 L150 136 Z" fill="none" stroke="${SOFT}" stroke-width="2" stroke-dasharray="5 3"/>
  ${poivre}
  <path d="M138 172 V196 L104 252 H196 L162 196 V172" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M114 236 H186 L196 252 H104 Z" fill="#3b82f6" fill-opacity=".3"/><line x1="114" y1="236" x2="186" y2="236" stroke="#3b82f6" stroke-width="2"/>
  <line x1="150" y1="188" x2="150" y2="232" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3 5"/>
  ${legendes(FILTRATION, mode, hl)}</svg>`;
}
const CHROMATO = [
  { n: "Couvercle", px: 158, y: 50, w: "Le papier est accroché au couvercle, posé sur le pot." },
  { n: "Papier filtre", px: 120, y: 96, w: "Le papier filtre (papier à chromatographie) : l'eau salée y monte peu à peu." },
  { n: "Pot", px: 154, y: 136, w: "Le pot (ou verre en plastique) doit rester immobile, sur un plan horizontal." },
  { n: "Ligne de dépôt", px: 120, y: 176, w: "Le trait est tracé au crayon à papier, à 2 cm du bas. On y dépose la goutte de sirop avec le cure-dent." },
  { n: "Eau salée", px: 148, y: 206, w: "La pointe du papier touche l'eau salée, mais la goutte de sirop reste au-dessus." },
];
function schemaChromato(mode = "noms", hl = 0) {
  return `<svg viewBox="0 0 340 236" style="width:100%;max-width:420px;height:auto" role="img" aria-label="Schéma de la chromatographie">
  <rect x="0" y="0" width="340" height="236" fill="var(--card, #fff)"/>
  <path d="M42 52 L56 222 H144 L158 52" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="30" y="42" width="140" height="9" rx="2" fill="none" stroke="${INK}" stroke-width="2.5"/>
  <path d="M53 192 H147 L144 222 H56 Z" fill="#3b82f6" fill-opacity=".3"/><line x1="53" y1="192" x2="147" y2="192" stroke="#3b82f6" stroke-width="2"/>
  <path d="M80 51 V188 L100 200 L120 188 V51" fill="var(--card, #fff)" stroke="${INK}" stroke-width="2"/>
  <line x1="80" y1="176" x2="120" y2="176" stroke="${SOFT}" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="100" cy="176" r="5" fill="#16a34a"/>
  ${legendes(CHROMATO, mode, hl)}</svg>`;
}
/* Le papier après quelques minutes : le vert s'est séparé en jaune (plus haut) et bleu, comme sur le dessin du cahier. */
function chromatoApres() {
  return `<svg viewBox="0 0 200 200" style="width:100%;max-width:220px;height:auto" role="img" aria-label="Le papier après quelques minutes">
  <rect x="0" y="0" width="200" height="200" fill="var(--card, #fff)"/>
  <rect x="60" y="10" width="80" height="180" fill="#fff" stroke="${INK}" stroke-width="2"/>
  <rect x="60" y="150" width="80" height="40" fill="#3b82f6" fill-opacity=".15"/>
  <line x1="60" y1="150" x2="140" y2="150" stroke="${SOFT}" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="100" cy="150" r="4" fill="#16a34a" fill-opacity=".5"/>
  <ellipse cx="100" cy="112" rx="8" ry="12" fill="#2563eb"/>
  <ellipse cx="100" cy="62" rx="9" ry="13" fill="#eab308"/>
  <text x="150" y="154" font-size="12" fill="${SOFT}" font-family="Lexend,sans-serif">dépôt</text></svg>`;
}

function schema() {
  return tirer([
    () => { const i = Math.floor(Math.random() * FILTRATION.length), l = FILTRATION[i], autres = shuffle(FILTRATION.filter(x => x !== l)).slice(0, 3);
      return q("Schéma", `Schéma de la filtration : comment s'appelle l'élément n° ${i + 1} ?`, [l.n, ...autres.map(x => x.n)], esc(l.w), { fig: schemaFiltration("nums", i + 1), grid: true }); },
    () => { const i = Math.floor(Math.random() * CHROMATO.length), l = CHROMATO[i], autres = shuffle(CHROMATO.filter(x => x !== l)).slice(0, 3);
      return q("Schéma", `Schéma de la chromatographie : comment s'appelle l'élément n° ${i + 1} ?`, [l.n, ...autres.map(x => x.n)], esc(l.w), { fig: schemaChromato("nums", i + 1), grid: true }); },
    () => q("Schéma", "Avec quoi fait-on un schéma d'expérience ?", ["Au crayon à papier et à la règle", "Au stylo, en couleurs", "Au feutre, à main levée", "Au stylo rouge"], "Crayon à papier bien taillé, et la règle pour tous les traits droits."),
    () => q("Schéma", "Comment trace-t-on les traits des légendes ?", ["À la règle, bien droits, sans qu'ils se croisent", "À main levée, en vagues", "En couleur, et ils peuvent se croiser", "On n'en met pas"], "Les traits de légende sont tracés à la règle, à l'horizontale, et ne se croisent jamais. Le nom est écrit au bout, sur le côté."),
    () => q("Schéma", "Que faut-il ajouter à un schéma pour qu'il soit complet ?", ["Un titre et des légendes", "Des couleurs", "Des ombres", "La date de naissance"], "Un titre (« Schéma de la filtration ») et le nom de chaque élément (les légendes)."),
    () => q("Schéma", "Comment dessine-t-on la surface d'un liquide dans un récipient ?", ["Par un trait horizontal", "Par un trait penché", "Par des vagues", "On ne la dessine pas"], "Au repos, la surface d'un liquide est plane et horizontale : un trait droit, à la règle."),
  ]);
}
schema.filtration = schemaFiltration;
schema.chromato = schemaChromato;
schema.legendesFiltration = FILTRATION;
schema.legendesChromato = CHROMATO;

/* ===== Filtration et évaporation ===== */
function filtration() {
  return tirer([
    () => q("Filtration", "Pour faire une filtration, on fait passer le mélange…", ["à travers un papier filtre placé dans un entonnoir", "dans une ampoule à décanter", "sur une plaque chauffante", "dans un congélateur"], "Le papier filtre est placé dans l'entonnoir, au-dessus d'un erlenmeyer. Les particules solides sont retenues par le papier filtre."),
    () => q("Filtration", "On filtre de l'eau salée et poivrée. Que reste-t-il dans le papier filtre ?", ["Le poivre", "Le sel", "L'eau", "Rien du tout"], "Le poivre ne se dissout pas : ses grains sont retenus par le papier filtre. Le sel, dissous, passe avec l'eau."),
    () => q("Filtration", "On filtre de l'eau salée et poivrée. Qu'y a-t-il dans l'erlenmeyer ?", ["De l'eau salée, sans poivre", "De l'eau pure, sans sel", "Du poivre", "De l'eau poivrée"], "Le sel est dissous : il traverse le papier filtre. Dans l'erlenmeyer, il n'y a aucun grain de poivre, mais l'eau est toujours salée."),
    () => q("Filtration", "Une filtration sert à séparer…", ["un solide qu'on voit (non dissous) d'un liquide", "deux liquides miscibles", "le sel dissous dans l'eau", "les colorants d'une encre"], "On filtre un mélange hétérogène : le filtre retient les grains qu'on voit. Un solide dissous passe à travers."),
    () => q("Filtration", "Comment appelle-t-on le liquide qui a traversé le filtre ?", ["Le filtrat", "Le résidu", "Le soluté", "Le dépôt"], "Le filtrat est le liquide recueilli sous le filtre. Le résidu est le solide qui reste dans le filtre."),
    () => q("Filtration", "Comment appelle-t-on le solide qui reste dans le papier filtre ?", ["Le résidu", "Le filtrat", "Le solvant", "La solution"], "Le résidu, c'est ce que le filtre retient (le poivre). Le filtrat, c'est le liquide qui passe."),
    () => q("Évaporation", "Comment récupérer le sel de l'eau salée ?", ["On chauffe l'eau salée jusqu'à ce que toute l'eau s'évapore", "On la filtre avec un papier filtre", "On la met dans une ampoule à décanter", "On la laisse reposer une minute"], "Le sel dissous passe à travers le filtre. On fait évaporer toute l'eau : le sel reste au fond."),
    () => q("Évaporation", "On chauffe de l'eau salée jusqu'à ce qu'il n'y ait plus d'eau. Que reste-t-il ?", ["Du sel", "Rien", "Du poivre", "De l'huile"], "L'eau est partie sous forme de vapeur : le sel reste. Évaporation et chromatographie séparent les constituants d'un mélange homogène."),
  ]);
}

/* ===== Quelle technique pour séparer ? ===== */
const TECHNIQUES = ["la filtration", "l'évaporation", "la décantation (ampoule à décanter)", "la chromatographie"];
const CAS = [
  { x: "récupérer le poivre mélangé à de l'eau", t: 0, w: "Le poivre ne se dissout pas : le papier filtre le retient." },
  { x: "enlever le sable d'une eau boueuse", t: 0, w: "Le sable ne se dissout pas : on filtre." },
  { x: "récupérer le sel dissous dans l'eau salée", t: 1, w: "Le sel dissous passe à travers un filtre : il faut faire évaporer l'eau." },
  { x: "récupérer le sucre dissous dans l'eau sucrée", t: 1, w: "Le sucre est dissous : on fait évaporer l'eau, le sucre reste." },
  { x: "séparer l'eau et l'huile", t: 2, w: "Deux liquides non miscibles : l'ampoule à décanter. L'huile remonte, on fait couler l'eau par le robinet." },
  { x: "séparer le vinaigre et l'huile d'une vinaigrette", t: 2, w: "L'huile et le vinaigre ne sont pas miscibles : on décante." },
  { x: "savoir si le sirop de menthe contient plusieurs colorants", t: 3, w: "La chromatographie sépare les colorants d'un mélange homogène coloré." },
  { x: "savoir si l'encre d'un feutre est un mélange", t: 3, w: "La chromatographie montre les différents colorants de l'encre." },
];
function separer() {
  const c = one(CAS);
  return Moteur.QCM({ cat: "Quelle technique ?", prompt: `Pour <b>${esc(c.x)}</b>, quelle technique utilise-t-on ?`, options: TECHNIQUES.map(t => esc(Maj(t))), correct: c.t, keep: true, explain: esc(c.w) });
}
separer.cas = CAS;
separer.techniques = TECHNIQUES;

/* ===== Chromatographie ===== */
function chromato() {
  return tirer([
    () => q("Chromatographie", "Une chromatographie permet…", ["d'identifier les constituants d'un mélange homogène coloré", "de séparer l'eau et l'huile", "de récupérer le poivre", "de faire fondre la glace"], "La chromatographie sépare les colorants d'un mélange coloré, par exemple le sirop de menthe ou l'encre d'un feutre."),
    () => q("Chromatographie", "Après la chromatographie du sirop de menthe, on voit une tache jaune et une tache bleue. Le sirop de menthe contient…", ["un mélange de 2 colorants : jaune et bleu", "un seul colorant vert", "3 colorants : vert, jaune et bleu", "aucun colorant"], "Le vert du sirop est un mélange de jaune et de bleu : la chromatographie les a séparés.", { fig: chromatoApres() }),
    () => q("Chromatographie", "Avec quoi trace-t-on la ligne de dépôt sur le papier ?", ["Un crayon à papier", "Un stylo bille", "Un feutre vert", "Un surligneur"], "L'encre d'un stylo contient des colorants : ils monteraient eux aussi avec l'eau et fausseraient le résultat. Le crayon à papier ne bouge pas."),
    () => q("Chromatographie", "Avec quoi dépose-t-on la goutte de sirop de menthe sur le trait ?", ["Un cure-dent", "Une ampoule à décanter", "Un entonnoir", "Un erlenmeyer"], "Une toute petite goutte, déposée au cure-dent sur la ligne de dépôt."),
    () => q("Chromatographie", "Dans quoi trempe la pointe du papier ?", ["Dans de l'eau salée", "Dans du sirop de menthe", "Dans de l'huile", "Dans rien : le papier reste sec"], "La pointe du papier touche l'eau salée, qui monte dans le papier et entraîne les colorants."),
    () => q("Chromatographie", "Où doit se trouver la goutte de sirop par rapport à l'eau salée ?", ["Au-dessus de l'eau salée", "Dans l'eau salée", "Sous le pot", "Sur le couvercle"], "Le trait est à 2 cm du bas : la goutte reste au-dessus de l'eau. Sinon, le sirop se dissoudrait dans l'eau du pot."),
    () => q("Chromatographie", "Pendant l'expérience, le pot doit…", ["rester immobile sur un plan horizontal", "être secoué", "être chauffé", "être penché"], "C'est une consigne du protocole : on ne bouge pas le pot pendant que l'eau monte."),
    () => q("Chromatographie", "Si on ne voyait qu'une seule tache verte qui monte, on conclurait que le sirop contient…", ["un seul colorant vert", "deux colorants", "de l'huile", "du sel"], "Une seule tache = un seul colorant. Deux taches = un mélange de deux colorants."),
  ]);
}
chromato.apres = chromatoApres;

/* ===== Le mot juste (à écrire) ===== */
const MOTS = [
  { d: "Un liquide qui forme un mélange homogène avec l'eau est dit …", a: "miscible", r: ["miscible", "miscibles"] },
  { d: "Un liquide qui forme un mélange hétérogène avec l'eau est dit …", a: "non miscible", r: ["non miscible", "non miscibles", "non-miscible", "nonmiscible"] },
  { d: "Faire passer un mélange à travers un papier filtre, c'est faire une …", a: "filtration", r: ["filtration", "une filtration"] },
  { d: "Le liquide qui a traversé le filtre s'appelle le …", a: "filtrat", r: ["filtrat", "le filtrat"] },
  { d: "Le solide retenu par le filtre s'appelle le …", a: "résidu", r: ["residu", "le residu"] },
  { d: "Pour séparer l'eau et l'huile, on utilise une ampoule à …", a: "décanter", r: ["decanter"] },
  { d: "Chauffer l'eau salée jusqu'à ce que toute l'eau parte, c'est une …", a: "évaporation", r: ["evaporation", "une evaporation"] },
  { d: "La technique qui sépare les colorants du sirop de menthe s'appelle la …", a: "chromatographie", r: ["chromatographie", "la chromatographie"] },
  { d: "Un phénomène au cours duquel apparaît au moins une nouvelle substance est une transformation …", a: "chimique", r: ["chimique"] },
  { d: "Le bicarbonate de sodium et le vinaigre produisent un gaz : le dioxyde de …", a: "carbone", r: ["carbone"] },
  { d: "L'eau de javel et le détartrant produisent un gaz toxique : le …", a: "chlore", r: ["chlore"] },
  { d: "Un produit qui prend feu facilement est …", a: "inflammable", r: ["inflammable"] },
  { d: "Un produit qui ronge la peau et les matériaux est …", a: "corrosif", r: ["corrosif"] },
  { d: "Un produit qui est un poison est …", a: "toxique", r: ["toxique"] },
];
function motJuste() {
  const x = one(MOTS);
  return Moteur.INPUT({ cat: "Mot juste", prompt: `Quel est le mot ?<br><span style="font-weight:500">${esc(x.d)}</span>`, fields: [{ mode: "text", w: "14em" }], answer: esc(x.a),
    check: v => x.r.includes(net(v[0]).replace(/^(le |la |l |une |un )/, "")) || x.r.includes(net(v[0])),
    explain: " Les majuscules et les accents ne comptent pas ici, mais soigne l'orthographe le jour de l'éval." });
}
motJuste.liste = MOTS;

Moteur.banque("physique-separation-transformation", { miscibilite, transfo, pictos, filtration, separer, chromato, schema, motJuste });
})();
