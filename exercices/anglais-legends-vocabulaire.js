/* Questions de « Knights, dragons and legends » (anglais) : quatre listes de vocabulaire du cahier
 * (l'histoire du dragon, the body, les adjectifs, legends).
 * Ajouts vérifiés dans des dictionnaires, signalés sur la page : tricky (le cahier dit « trick »),
 * late = en retard, les lettres muettes de knight, sword et castle, breathe avec un e.
 * La page revisions/anglais-legends-vocabulaire.html lit aussi ecrire.themes, ecrire.tous et
 * ecrire.question (listes, cartes, paires, dictée), corps.figure et corps.parties (le monstre). */
(function () {
const { esc, shuffle } = Moteur;
const one = a => a[Math.floor(Math.random() * a.length)];
const tirer = fs => one(fs)();
const q = (cat, prompt, options, explain, extra) => Moteur.QCM({ cat, prompt, options: options.map(esc), correct: 0, explain: explain || "", ...extra });
/* saisie en anglais : sans majuscules ni ponctuation, sans petit mot devant (a, the, to, two…) */
const net = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[.\-!?,]/g, " ").replace(/\s+/g, " ").trim()
  .replace(/^(a|an|the|to|one|two|1|2) /, "");
/* champ de saisie sans correction automatique : le clavier français « corrige » les mots anglais */
const saisie = o => { const Q = Moteur.INPUT(o), run = Q.run;
  Q.run = (el, sub, done) => { run(el, sub, done); el.querySelectorAll("input").forEach(i => { i.setAttribute("autocapitalize", "none"); i.setAttribute("autocorrect", "off"); i.setAttribute("spellcheck", "false"); i.setAttribute("lang", "en"); }); };
  return Q; };

/* ===== Le vocabulaire du cahier =====
 * en : le mot anglais ; fr : la traduction ; ok : autres façons justes de l'écrire ;
 * presque : une faute attendue, expliquée par la note */
const THEMES = {
  histoire: { nom: "L'histoire du dragon", en: "The dragon story", mots: [
    { en: "rescue", fr: "sauver" },
    { en: "late", fr: "en retard", note: "I am late = je suis en retard." },
    { en: "beat his wings", fr: "battre des ailes", ok: ["beat its wings", "beat her wings", "beat the wings", "beat wings"], note: "wings = des ailes." },
    { en: "belly", fr: "le ventre" },
    { en: "breathe fire", fr: "cracher du feu", presque: ["breath fire"], note: "breathe (le verbe) s'écrit avec un e à la fin. fire = le feu." },
    { en: "fall", fr: "tomber" },
    { en: "roar", fr: "rugir" },
  ] },
  corps: { nom: "Le corps", en: "The body", mots: [
    { en: "head", fr: "la tête" },
    { en: "eye", fr: "l'œil" },
    { en: "ear", fr: "l'oreille" },
    { en: "nose", fr: "le nez" },
    { en: "mouth", fr: "la bouche" },
    { en: "tooth", fr: "une dent", note: "Pluriel irrégulier : 1 tooth, 2 teeth." },
    { en: "teeth", fr: "des dents", presque: ["tooths", "teeths"], note: "Pluriel irrégulier : 1 tooth, 2 teeth (pas de -s)." },
    { en: "tongue", fr: "la langue" },
    { en: "finger", fr: "le doigt" },
    { en: "arm", fr: "le bras" },
    { en: "hand", fr: "la main" },
    { en: "leg", fr: "la jambe" },
    { en: "foot", fr: "un pied", note: "Pluriel irrégulier : 1 foot, 2 feet." },
    { en: "feet", fr: "des pieds", presque: ["foots", "feets"], note: "Pluriel irrégulier : 1 foot, 2 feet (pas de -s)." },
  ] },
  adjectifs: { nom: "Les adjectifs", en: "Adjectives", mots: [
    { en: "brave", fr: "courageux / courageuse" },
    { en: "crazy", fr: "fou / folle" },
    { en: "cute", fr: "mignon / mignonne" },
    { en: "funny", fr: "drôle" },
    { en: "happy", fr: "heureux / heureuse" },
    { en: "invisible", fr: "invisible", note: "Le même mot qu'en français." },
    { en: "scary", fr: "effrayant / effrayante" },
    { en: "strong", fr: "fort / forte" },
    { en: "tricky", fr: "malin / maligne", presque: ["trick"], note: "Dans ton cahier, il est écrit trick : il manque le y. trick tout seul est un nom (un tour, une ruse)." },
  ] },
  legendes: { nom: "Les légendes", en: "Legends", mots: [
    { en: "attack", fr: "attaquer" },
    { en: "castle", fr: "un château", note: "Le t ne se prononce pas." },
    { en: "die", fr: "mourir" },
    { en: "fight", fr: "se battre" },
    { en: "hero", fr: "un héros" },
    { en: "kill", fr: "tuer" },
    { en: "king", fr: "un roi" },
    { en: "knight", fr: "un chevalier", presque: ["knigt", "night"], note: "Le k ne se prononce pas. Attention : night (sans k) = la nuit." },
    { en: "lake", fr: "un lac" },
    { en: "monster", fr: "un monstre" },
    { en: "prince", fr: "un prince" },
    { en: "princess", fr: "une princesse" },
    { en: "rescue", fr: "sauver" },
    { en: "story", fr: "une histoire" },
    { en: "sword", fr: "une épée", note: "Le w ne se prononce pas." },
  ] },
};
/* tous les mots, une seule fois (rescue est dans deux listes du cahier) */
const TOUS = Object.values(THEMES).flatMap(t => t.mots).filter((m, i, a) => a.findIndex(x => x.en === m.en) === i);

/* QCM de vocabulaire dans une liste : français → anglais ou anglais → français */
function vocabQ(cle) {
  const t = THEMES[cle], m = one(t.mots), autres = shuffle(t.mots.filter(x => x !== m)).slice(0, 3);
  const note = m.note ? " " + esc(m.note) : "";
  return Math.random() < .5
    ? Moteur.QCM({ cat: t.nom, prompt: `Comment dit-on <b>${esc(m.fr)}</b> en anglais ?`, options: [m, ...autres].map(x => esc(x.en)), correct: 0, explain: `${esc(m.fr)} = <b>${esc(m.en)}</b>.${note}` })
    : Moteur.QCM({ cat: t.nom, prompt: `Que veut dire <b>${esc(m.en)}</b> ?`, options: [m, ...autres].map(x => esc(x.fr)), correct: 0, explain: `${esc(m.en)} = <b>${esc(m.fr)}</b>.${note}` });
}

/* ===== 1. L'histoire du dragon ===== */
function histoire() {
  const c = "L'histoire du dragon";
  return tirer([
    () => vocabQ("histoire"), () => vocabQ("histoire"), () => vocabQ("histoire"),
    () => q(c, "Le dragon crache du feu. The dragon can…", ["breathe fire", "beat his wings", "roar", "fall"], "breathe fire = cracher du feu."),
    () => q(c, "Le dragon bat des ailes. The dragon can…", ["beat his wings", "breathe fire", "rescue", "fall"], "beat his wings = battre des ailes."),
    () => q(c, "Le dragon et le lion font ce cri. They can…", ["roar", "fall", "rescue", "beat"], "roar = rugir."),
    () => q(c, "« Le chevalier tombe sur le ventre du dragon. » Comment dit-on « le ventre » ?", ["belly", "body", "head", "leg"], "belly = le ventre. the body = le corps."),
    () => q(c, "Que veut dire « I am late » ?", ["Je suis en retard.", "Je suis en avance.", "Je suis tombée.", "Je suis sauvée."], "late = en retard."),
    () => q(c, "Le héros arrive pour sauver la princesse. He can ___ the princess.", ["rescue", "roar", "fall", "beat"], "rescue = sauver."),
  ]);
}

/* ===== 2. Le corps : le petit monstre =====
 * figure(p) dessine le monstre, avec la partie p en jaune ; chaque partie est un <g data-p="…">
 * que la page rend cliquable. */
const PARTIES = [
  { p: "head", en: "head", fr: "la tête" },
  { p: "eye", en: "eye", fr: "l'œil", alt: ["eyes"] },
  { p: "ear", en: "ear", fr: "l'oreille", alt: ["ears"] },
  { p: "nose", en: "nose", fr: "le nez" },
  { p: "mouth", en: "mouth", fr: "la bouche", pasAvec: ["teeth", "tongue"] },
  { p: "teeth", en: "teeth", fr: "les dents", alt: ["tooth"], long: "1 tooth, 2 teeth", pasAvec: ["mouth"] },
  { p: "tongue", en: "tongue", fr: "la langue", pasAvec: ["mouth"] },
  { p: "finger", en: "finger", fr: "le doigt", alt: ["fingers"], pasAvec: ["hand"] },
  { p: "arm", en: "arm", fr: "le bras", alt: ["arms"] },
  { p: "hand", en: "hand", fr: "la main", alt: ["hands"], pasAvec: ["finger"] },
  { p: "leg", en: "leg", fr: "la jambe", alt: ["legs"] },
  { p: "foot", en: "foot", fr: "le pied", alt: ["feet"], long: "1 foot, 2 feet" },
  { p: "belly", en: "belly", fr: "le ventre" },
];
/* pointillés rouges autour des petites parties, pour les repérer quand elles sont en jaune */
const REPERES = { eye: [[118, 74, 26, 26], [182, 74, 26, 26]], ear: [[53, 58, 30, 35], [247, 58, 30, 35]], nose: [[150, 104, 20, 17]], teeth: [[150, 126, 48, 16]], tongue: [[150, 157, 33, 16]],
  finger: [[21, 258, 28, 28], [279, 258, 28, 28]], hand: [[42, 238, 25, 25], [258, 238, 25, 25]], foot: [[102, 306, 40, 21], [198, 306, 40, 21]] };
function figure(hl, haut) {
  /* une forme : en jaune si c'est la partie montrée, sinon sa couleur, sinon la peau du monstre.
   * La peau = un fond opaque puis la couleur de la matière en transparence (pas de color-mix : il manque sur les vieux téléphones). */
  const s = (p, geo, def, w = 3) => { const T = `stroke="var(--ink)" stroke-width="${w}" stroke-linejoin="round"`;
    return p && p === hl ? `<${geo} class="peau" fill="var(--hl)" ${T}/>` : def ? `<${geo} class="peau" fill="${def}" ${T}/>`
      : `<${geo} fill="var(--card)"/><${geo} class="peau" fill="var(--blue)" fill-opacity=".4" ${T}/>`; };
  const doigts = (cx, cy, d) => [15, 55, 95].map(a => s("finger", `rect x="${cx - 6}" y="${cy + 6}" width="12" height="34" rx="6" transform="rotate(${d * a} ${cx} ${cy})"`) + `<rect x="${cx - 11}" y="${cy + 16}" width="22" height="28" transform="rotate(${d * a} ${cx} ${cy})" fill="transparent"/>`).join("");
  const oeil = (x, d) => s("eye", `circle cx="${x}" cy="74" r="18"`, "#FFFFFF") + `<circle cx="${x + d}" cy="77" r="8" fill="#1E2740"/><circle cx="${x + d + 3}" cy="74" r="2.5" fill="#FFFFFF"/>`;
  const reperes = (REPERES[hl] || []).map(r => `<ellipse cx="${r[0]}" cy="${r[1]}" rx="${r[2]}" ry="${r[3]}" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round" pointer-events="none"/>`).join("");
  return `<svg viewBox="0 0 300 326"${haut ? ` style="max-height:${haut}px"` : ""} role="img" aria-label="Un petit monstre">
<g data-p="ear">${s("ear", 'ellipse cx="56" cy="60" rx="20" ry="27" transform="rotate(-20 56 60)"')}${s("ear", 'ellipse cx="244" cy="60" rx="20" ry="27" transform="rotate(20 244 60)"')}</g>
<g data-p="leg">${s("leg", 'rect x="108" y="240" width="30" height="62" rx="15"')}${s("leg", 'rect x="162" y="240" width="30" height="62" rx="15"')}</g>
<g data-p="foot">${s("foot", 'ellipse cx="104" cy="306" rx="32" ry="14"')}${s("foot", 'ellipse cx="196" cy="306" rx="32" ry="14"')}</g>
<g data-p="arm">${s("arm", 'rect x="34" y="204" width="80" height="24" rx="12" transform="rotate(-33.7 74 216)"')}${s("arm", 'rect x="186" y="204" width="80" height="24" rx="12" transform="rotate(33.7 226 216)"')}</g>
${s("", 'rect x="92" y="158" width="116" height="102" rx="42"')}
<g data-p="belly">${s("belly", 'ellipse cx="150" cy="218" rx="36" ry="30"', "var(--card)")}</g>
<g data-p="finger">${doigts(42, 238, 1)}${doigts(258, 238, -1)}</g>
<g data-p="hand">${s("hand", 'circle cx="42" cy="238" r="17"')}${s("hand", 'circle cx="258" cy="238" r="17"')}</g>
<g data-p="head">${s("head", 'ellipse cx="150" cy="92" rx="84" ry="78"')}</g>
<g data-p="eye">${oeil(118, 3)}${oeil(182, -3)}</g>
<g data-p="nose">${s("nose", 'ellipse cx="150" cy="104" rx="11" ry="8"', "var(--blue)")}<circle cx="150" cy="104" r="16" fill="transparent"/></g>
<g data-p="mouth">${s("mouth", 'path d="M100 122 Q150 114 200 122 Q202 168 150 168 Q98 168 100 122 Z"', "#4A1D2C")}</g>
<g data-p="teeth">${[114, 133, 152, 171].map(x => s("teeth", `rect x="${x}" y="119" width="16" height="14" rx="4"`, "#FFFFFF", 2)).join("")}<rect x="108" y="114" width="84" height="24" fill="transparent"/></g>
<g data-p="tongue">${s("tongue", 'ellipse cx="150" cy="157" rx="24" ry="9"', "#E96C8E")}<ellipse cx="150" cy="156" rx="30" ry="12" fill="transparent"/></g>
${reperes}</svg>`;
}
function figureQ() {
  return tirer([
    () => { const p = one(PARTIES), autres = shuffle(PARTIES.filter(x => x !== p && !(p.pasAvec || []).includes(x.p))).slice(0, 3);
      return Moteur.QCM({ cat: "Le corps", fig: figure(p.p, 230), prompt: "Comment s'appelle la partie en jaune ?", options: [p, ...autres].map(x => esc(x.en)), correct: 0, center: true, grid: true, explain: `${esc(p.long || p.en)} = <b>${esc(p.fr)}</b>.` }); },
    () => { const p = one(PARTIES), bons = [p.en, ...(p.alt || [])];
      return saisie({ cat: "Le corps", fig: figure(p.p, 230), prompt: "Écris en anglais la partie en jaune.", fields: [{ mode: "text", w: "12em" }], answer: esc(p.en), check: v => bons.includes(net(v[0])), explain: ` ${esc(p.long || p.en)} = ${esc(p.fr)}.` }); },
  ]);
}
function corps() {
  const c = "Le corps";
  return tirer([
    () => vocabQ("corps"), () => vocabQ("corps"), figureQ, figureQ,
    () => q(c, "On entend avec…", ["the ears", "the eyes", "the nose", "the mouth"], "ear = l'oreille."),
    () => q(c, "On voit avec…", ["the eyes", "the ears", "the nose", "the hands"], "eye = l'œil, eyes = les yeux."),
    () => q(c, "On sent les odeurs avec…", ["the nose", "the mouth", "the ears", "the tongue"], "nose = le nez."),
    () => q(c, "On marche avec…", ["the feet", "the hands", "the ears", "the teeth"], "1 foot, 2 feet = 1 pied, 2 pieds."),
    () => q(c, "Au bout de la main, il y a cinq…", ["fingers", "legs", "noses", "tongues"], "finger = le doigt, hand = la main."),
    () => q(c, "Dans la bouche, il y a la langue et les…", ["teeth", "feet", "ears", "arms"], "1 tooth, 2 teeth = 1 dent, 2 dents. tongue = la langue."),
    () => q(c, "Le casque du chevalier protège…", ["his head", "his feet", "his hands", "his legs"], "head = la tête."),
    () => q(c, "La main est au bout du…", ["arm", "leg", "nose", "ear"], "arm = le bras, hand = la main."),
    () => q(c, "Le pied est au bout de la…", ["leg", "arm", "head", "tongue"], "leg = la jambe, foot = le pied."),
  ]);
}
corps.figure = figure; corps.parties = PARTIES; corps.figureQ = figureQ;

/* ===== 3. Les adjectifs ===== */
function adjectifs() {
  const c = "Les adjectifs";
  return tirer([
    () => vocabQ("adjectifs"), () => vocabQ("adjectifs"), () => vocabQ("adjectifs"), () => vocabQ("adjectifs"),
    () => q(c, "Le chevalier n'a peur de rien. He is…", ["brave", "scary", "cute", "invisible"], "brave = courageux."),
    () => q(c, "Le dragon fait très peur. He is…", ["scary", "cute", "funny", "happy"], "scary = effrayant."),
    () => q(c, "Le clown fait rire tout le monde. He is…", ["funny", "scary", "strong", "invisible"], "funny = drôle."),
    () => q(c, "On ne peut pas le voir. He is…", ["invisible", "strong", "brave", "cute"], "invisible = invisible : c'est le même mot."),
    () => q(c, "Le chaton est trop mignon. It is…", ["cute", "scary", "strong", "crazy"], "cute = mignon."),
    () => q(c, "Elle soulève un énorme rocher. She is…", ["strong", "cute", "funny", "late"], "strong = fort, forte."),
    () => q(c, "Elle sourit, elle est heureuse. She is…", ["happy", "scary", "crazy", "invisible"], "happy = heureux, heureuse."),
    () => q(c, "Le renard trouve toujours une ruse. He is…", ["tricky", "strong", "cute", "happy"], "tricky = malin. Dans ton cahier, il manque le y."),
    () => q(c, "Il fait n'importe quoi, il est fou ! He is…", ["crazy", "brave", "cute", "late"], "crazy = fou, folle."),
    () => q(c, "« un chevalier courageux » se dit…", ["a brave knight", "a knight brave", "a braves knight", "brave a knight"], "En anglais, l'adjectif se place <b>avant</b> le nom."),
    () => q(c, "« deux dragons effrayants » se dit…", ["two scary dragons", "two scarys dragons", "two dragons scary", "two dragons scarys"], "L'adjectif se place avant le nom et ne prend <b>jamais de -s</b>."),
    () => q(c, "« une princesse courageuse » se dit…", ["a brave princess", "a bravess princess", "a princess brave", "a bravee princess"], "courageux ou courageuse : en anglais c'est toujours <b>brave</b>. L'adjectif ne change jamais."),
  ]);
}

/* ===== 4. Les légendes ===== */
function legendes() {
  const c = "Les légendes";
  return tirer([
    () => vocabQ("legendes"), () => vocabQ("legendes"), () => vocabQ("legendes"), () => vocabQ("legendes"),
    () => q(c, "Il porte une couronne et dirige le royaume :", ["the king", "the knight", "the hero", "the monster"], "king = le roi."),
    () => q(c, "La fille du roi, c'est…", ["the princess", "the prince", "the knight", "the king"], "princess = la princesse, prince = le prince."),
    () => q(c, "Le fils du roi, c'est…", ["the prince", "the princess", "the knight", "the hero"], "prince = le prince, princess = la princesse."),
    () => q(c, "Il porte une armure et se bat à l'épée :", ["the knight", "the princess", "the monster", "the lake"], "knight = le chevalier. Le k ne se prononce pas."),
    () => q(c, "L'arme du chevalier, c'est…", ["a sword", "a story", "a castle", "a lake"], "sword = une épée. Le w ne se prononce pas."),
    () => q(c, "Le roi et la princesse habitent dans…", ["a castle", "a lake", "a sword", "a story"], "castle = un château."),
    () => q(c, "Une grande étendue d'eau entourée de terre, c'est…", ["a lake", "a castle", "a sword", "a king"], "lake = un lac."),
    () => q(c, "Celui qui sauve tout le monde à la fin de l'histoire, c'est…", ["the hero", "the monster", "the lake", "the sword"], "hero = le héros."),
    () => q(c, "Une légende, c'est une…", ["story", "sword", "lake", "castle"], "story = une histoire."),
    () => q(c, "Le monstre attaque le château. Quel est le verbe ?", ["attack", "rescue", "die", "fall"], "attack = attaquer."),
    () => q(c, "Le chevalier et le dragon se battent. Quel est le verbe ?", ["fight", "die", "rescue", "roar"], "fight = se battre."),
  ]);
}

/* ===== 5. Écrire le mot (tous les mots) ===== */
const bons = m => [m.en, ...(m.ok || [])].map(net);
const verifie = m => v => { const x = net(v[0]); return bons(m).includes(x) ? true : (m.presque || []).includes(x) ? { ok: false, note: "Presque ! " } : false; };
function question(m, prompt) {
  return saisie({ cat: "Écrire le mot", prompt: prompt || `Écris en anglais :<br><span style="font-weight:500">${esc(m.fr)}</span>`,
    fields: [{ mode: "text", w: "14em" }], answer: esc(m.en), check: verifie(m), explain: m.note ? " " + esc(m.note) : "" });
}
function ecrire() { return question(one(TOUS)); }
ecrire.themes = THEMES; ecrire.tous = TOUS; ecrire.question = question;

/* ===== 6. Lettres manquantes : une lettre sur deux est cachée, jamais la première d'un mot ===== */
function lettres() {
  const m = one(TOUS), L = [...m.en];
  const cand = L.map((c, i) => i).filter(i => i > 0 && L[i] !== " " && L[i - 1] !== " ");
  const caches = new Set(shuffle(cand).slice(0, Math.max(1, Math.round(cand.length / 2))));
  const cases = m.en.split(" ").map((mot, k, mots) => { const debut = mots.slice(0, k).join(" ").length + (k ? 1 : 0);
    return `<span style="white-space:nowrap">${[...mot].map((c, i) => caches.has(debut + i)
      ? '<span style="display:inline-block;min-width:.75em;margin:0 2px;border-bottom:3px solid currentColor">&nbsp;</span>'
      : `<span style="display:inline-block;min-width:.75em;margin:0 2px;text-align:center">${esc(c)}</span>`).join("")}</span>`; }).join('<span style="display:inline-block;width:.7em"></span>');
  return saisie({ cat: "Lettres manquantes", prompt: `Complète le mot, puis écris-le en entier :<br><span style="font-weight:500">${esc(m.fr)}</span><br>${cases}`,
    fields: [{ mode: "text", w: "14em" }], answer: esc(m.en), check: verifie(m), explain: m.note ? " " + esc(m.note) : "" });
}

/* ===== 7. Compléter la phrase (des phrases simples, avec « can » pour garder le verbe sans -s) ===== */
const PHRASES = [
  { en: "A dragon can breathe ___.", ok: "fire", faux: ["wings", "sword", "lake"], fr: "Un dragon peut cracher du feu." },
  { en: "A dragon can ___ fire.", ok: "breathe", faux: ["roar", "fall", "rescue"], fr: "Un dragon peut cracher du feu." },
  { en: "The dragon can beat his ___.", ok: "wings", faux: ["story", "lake", "castle"], fr: "Le dragon peut battre des ailes." },
  { en: "The dragon is angry: he can ___ and breathe fire.", ok: "roar", faux: ["rescue", "die", "late"], fr: "Le dragon est en colère : il peut rugir et cracher du feu." },
  { en: "The knight has a ___ to fight the monster.", ok: "sword", faux: ["lake", "story", "tongue"], fr: "Le chevalier a une épée pour combattre le monstre." },
  { en: "The king and the princess are in the ___.", ok: "castle", faux: ["sword", "tongue", "finger"], fr: "Le roi et la princesse sont dans le château." },
  { en: "The hero can ___ the princess: she is happy!", ok: "rescue", faux: ["die", "fall", "roar"], fr: "Le héros peut sauver la princesse : elle est heureuse !" },
  { en: "A legend is a ___ with a king, a knight and a dragon.", ok: "story", faux: ["sword", "lake", "finger"], fr: "Une légende est une histoire avec un roi, un chevalier et un dragon." },
  { en: "The knight can fight a dragon: he is very ___.", ok: "brave", faux: ["cute", "late", "invisible"], fr: "Le chevalier peut combattre un dragon : il est très courageux." },
  { en: "I can't see the monster: it is ___.", ok: "invisible", faux: ["funny", "happy", "strong"], fr: "Je ne peux pas voir le monstre : il est invisible." },
  { en: "I have ten ___ on my hands.", ok: "fingers", faux: ["feet", "heads", "noses"], fr: "J'ai dix doigts aux mains." },
  { en: "The dragon has big teeth in his ___.", ok: "mouth", faux: ["nose", "ear", "foot"], fr: "Le dragon a de grandes dents dans la bouche." },
  { en: "The monster can ___ the castle.", ok: "attack", faux: ["die", "fall", "roar"], fr: "Le monstre peut attaquer le château." },
  { en: "The clown is very ___: ha ha ha!", ok: "funny", faux: ["scary", "late", "strong"], fr: "Le clown est très drôle : ha ha ha !" },
  { en: "The baby dragon is small and ___.", ok: "cute", faux: ["late", "king", "fall"], fr: "Le bébé dragon est petit et mignon." },
  { en: "Sorry, I am ___!", ok: "late", faux: ["lake", "leg", "belly"], fr: "Désolée, je suis en retard !" },
  { en: "The knight can ___ the monster with his sword.", ok: "kill", faux: ["die", "fall", "roar"], fr: "Le chevalier peut tuer le monstre avec son épée." },
  { en: "I can see with my ___.", ok: "eyes", faux: ["ears", "nose", "feet"], fr: "Je vois avec mes yeux." },
  { en: "I have two arms and two ___.", ok: "legs", faux: ["heads", "noses", "mouths"], fr: "J'ai deux bras et deux jambes." },
  { en: "The monster is big and ___: I am not happy!", ok: "scary", faux: ["cute", "funny", "late"], fr: "Le monstre est grand et effrayant : je ne suis pas contente !" },
];
function phrases() {
  const p = one(PHRASES);
  return Moteur.QCM({ cat: "Compléter la phrase", prompt: `Complète : <b>${esc(p.en)}</b>`, options: [p.ok, ...p.faux].map(esc), correct: 0, center: true, grid: true,
    explain: `<b>${esc(p.en.replace("___", p.ok))}</b><br>${esc(p.fr)}` });
}
phrases.liste = PHRASES;

/* ===== 8. Pièges : pluriels irréguliers, orthographe, lettres muettes, fautes du cahier ===== */
function pieges() {
  const c = "Pièges";
  const ortho = (fr, bon, faux, pourquoi) => () => q("Orthographe", `Comment s'écrit <b>${esc(fr)}</b> en anglais ?`, [bon, ...faux], pourquoi, { center: true, grid: true });
  return tirer([
    () => q("Pluriels", "Complète : 1 tooth, 2 ___", ["teeth", "tooths", "teeths", "toothes"], "Pluriel irrégulier : 1 tooth, 2 <b>teeth</b>. Pas de -s.", { center: true, grid: true }),
    () => q("Pluriels", "Complète : 1 foot, 2 ___", ["feet", "foots", "feets", "footes"], "Pluriel irrégulier : 1 foot, 2 <b>feet</b>. Pas de -s.", { center: true, grid: true }),
    () => q("Pluriels", "Complète : I have two arms and two ___.", ["feet", "foot", "foots", "feets"], "Deux pieds : two <b>feet</b>."),
    ortho("un chevalier", "knight", ["knigt", "night", "kniht"], "k-n-i-g-h-t. Sans le k, night = la nuit."),
    ortho("le ventre", "belly", ["blly", "bely", "bellie"], "b-e-l-l-y, avec deux l."),
    ortho("une épée", "sword", ["sord", "swored", "sowrd"], "s-w-o-r-d : le w s'écrit mais ne se prononce pas."),
    ortho("la langue", "tongue", ["tong", "tounge", "tongu"], "t-o-n-g-u-e."),
    ortho("un château", "castle", ["casle", "castel", "cassel"], "c-a-s-t-l-e : le t s'écrit mais ne se prononce pas."),
    ortho("cracher du feu", "breathe fire", ["breath fire", "brethe fire", "breathe fier"], "breathe (le verbe) prend un e à la fin."),
    ortho("la bouche", "mouth", ["mouht", "mouse", "mooth"], "m-o-u-t-h. Attention : a mouse = une souris."),
    () => q("Prononciation", "Dans <b>knight</b>, quelle lettre ne se prononce pas au début ?", ["k", "n", "i", "t"], "On dit « naït », comme night (la nuit). Le k est muet, et gh aussi.", { center: true, grid: true }),
    () => q("Prononciation", "Dans <b>sword</b>, quelle lettre ne se prononce pas ?", ["w", "s", "o", "d"], "On dit « sôd » : le w est muet.", { center: true, grid: true }),
    () => q("Prononciation", "Dans <b>castle</b>, quelle lettre ne se prononce pas ?", ["t", "c", "s", "l"], "On dit « kâ-seul » : le t est muet.", { center: true, grid: true }),
    () => q("Prononciation", "Quel mot se prononce exactement comme <b>knight</b> ?", ["night", "king", "kite", "neat"], "knight (chevalier) et night (nuit) se prononcent pareil : « naït »."),
    () => q(c, "Complète la date : Tuesday, December 1___", ["st", "th", "nd", "rd"], "1<b>st</b>, 2nd, 3rd, puis 4th, 5th… Dans ton cahier, il est écrit 1th.", { center: true, grid: true }),
    () => q(c, "« malin » se dit…", ["tricky", "trick", "tricks", "trickly"], "L'adjectif est <b>tricky</b>. Dans ton cahier, il manque le y : trick tout seul = un tour, une ruse.", { center: true, grid: true }),
    () => q(c, "« Je suis en retard » se dit…", ["I am late.", "I am lake.", "I have late.", "I late."], "late = en retard. a lake = un lac."),
    () => q(c, "Complète : The dragon ___ fire.", ["breathes", "is breathe", "breathe", "breathing"], "Avec he / she / it, le verbe prend un <b>-s</b> : the dragon breathes. Et pas de « is » devant le verbe."),
    () => q(c, "Complète : The dragon beats his wings ___ roars.", ["and", "an", "on", "end"], "<b>and</b> = et. an (sans d), c'est « un / une » devant une voyelle : an eye."),
    () => q(c, "Quelle phrase est juste ?", ["The knight falls on the dragon's belly.", "The knight fall sur le belly the dragon.", "The knigt falls on the dragon's belly.", "The knight falls on the dragon's blly."], "knight avec gh, belly avec un e, et pas de mots français : sur = <b>on</b>."),
    () => q(c, "Complète : a brave knight, a ___ princess", ["brave", "braves", "bravee", "bravess"], "En anglais, l'adjectif ne change jamais : courageux et courageuse = <b>brave</b>.", { center: true, grid: true }),
  ]);
}

Moteur.banque("anglais-legends-vocabulaire", { histoire, corps, adjectifs, legendes, ecrire, lettres, phrases, pieges });
})();
