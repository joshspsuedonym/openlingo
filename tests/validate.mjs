// Checks the course data for structural mistakes. Run: node tests/validate.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['sr', 'sr-ext', 'sr-a2', 'sr-b1', 'sr-b2', 'sr-c1', 'sr-c2', 'sr-read', 'sr-words', 'sr-read2', 'sr-read3', 'ru', 'ru-ext', 'ru-a2', 'ru-b1', 'ru-b2', 'ru-c1', 'ru-c2', 'ru-read', 'ru-words', 'ru-read2', 'ru-read3', 'zh', 'zh-ext', 'zh-a2', 'zh-b1', 'zh-b2', 'zh-c1', 'zh-c2', 'zh-read', 'zh-words', 'zh-read2', 'zh-read3', 'fr', 'fr-a2', 'fr-b1', 'fr-b2', 'fr-c1', 'fr-c2', 'fr-read', 'fr-words', 'fr-read2', 'fr-read3', 'es', 'es-a2', 'es-b1', 'es-b2', 'es-c1', 'es-c2', 'es-read', 'es-words', 'es-read2', 'es-read3', 'pl', 'pl-a2', 'pl-b1', 'pl-b2', 'pl-c1', 'pl-c2', 'pl-read', 'pl-words', 'pl-read2', 'pl-read3', 'uk', 'uk-a2', 'uk-b1', 'uk-b2', 'uk-c1', 'uk-c2', 'uk-read', 'uk-words', 'uk-read2', 'uk-read3']) if (!/-(words|read2|read3|c1)$/.test(f) || fs.existsSync(path.join(root, `js/courses/${f}.js`))) vm.runInContext(fs.readFileSync(path.join(root, `js/courses/${f}.js`), 'utf8'), ctx);
for (const f of ['grammar', 'grammar-ext', 'grammar-b2', 'grammar-c1', 'grammar-es', 'grammar-pl', 'grammar-uk']) vm.runInContext(fs.readFileSync(path.join(root, `js/${f}.js`), 'utf8'), ctx);
const GRAMMAR = ctx.window.OL_GRAMMAR;
const COURSES = ctx.window.OL_COURSES;
const PUNCT = /[.,!?;:«»"“”„…()¿¡，。？！、：；—–]/g;
let errors = 0, warns = 0;
const err = m => { errors++; console.log('ERROR', m); };
const warn = m => { warns++; console.log('warn ', m); };
const TONE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g;

for (const id of ['sr', 'ru', 'zh', 'fr', 'es', 'pl', 'uk']) {
  const c = COURSES[id], zh = id === 'zh', fr = ['fr', 'es', 'pl'].includes(id);     // fr: Latin script (French, Spanish, Polish)
  const words = new Map(), gl = c.gloss;
  const enOf = new Map();
  let nW = 0, nS = 0;
  const allWords = c.units.flatMap(U => U.lessons.flatMap(L => L.words));
  const wordKeys = new Set(allWords.map(w => w[0].toLowerCase()));
  const packKeys = new Set((c.packs || []).flatMap(P => P.words.map(w => w[0].toLowerCase())));
  if (id === 'uk') {   // no Russian or Serbian letters, Latin look-alikes or curly apostrophes in Ukrainian text
    const text = [...allWords.map(w => w[0]), ...c.packs.flatMap(P => P.words.map(w => w[0])), ...c.units.flatMap(U => [...U.lessons.flatMap(L => L.sents.map(s => s[0])), ...U.story.lines.map(x => x[1])]), ...c.readings.flatMap(r => r.lines.map(x => x[0]))];
    text.forEach(t => { if (/[ыэъёјљњћђџ’a-z]/i.test(t)) err(`${id} has a letter Ukrainian does not use: ${t}`); });
  }
  c.units.forEach((U, u) => {
    if (!U.tips || !U.title || !U.desc) err(`${id} unit ${u} missing title/desc/tips`);
    if (U.lessons.length !== 3) err(`${id} unit ${u} has ${U.lessons.length} lessons`);
    if ((U.tips.match(/<h3>/g) || []).length < 2) warn(`${id} unit ${u} tips look thin`);
    if (/<(?!\/?(h3|p|b|i|table|tr|td)>)/.test(U.tips)) err(`${id} unit ${u} tips use an unexpected tag or an attribute`);
    const st = U.story;
    if (!st) err(`${id} unit ${u} has no story`);
    else {
      if (st.lines.length < 4) err(`${id} story ${u} is too short`);
      st.lines.forEach(x => {
        if (x.length !== (zh ? 4 : 3)) err(`${id} story ${u} line has ${x.length} fields: ${x[1]}`);
        if (zh && /[一-鿿]/.test(x[2])) err(`${id} story ${u} pinyin field holds characters: ${x[2]}`);
        if (!fr && !zh && !/[Ѐ-ӿ]/.test(x[1])) err(`${id} story ${u} line not Cyrillic: ${x[1]}`);
        if (!/[.!?…]$/.test(x[x.length - 1])) err(`${id} story ${u} English should end with punctuation: ${x[x.length - 1]}`);
      });
      if (!st.q || st.q.length < 2) err(`${id} story ${u} needs at least 2 questions`);
      (st.q || []).forEach(([q, o]) => { if (o.length !== 3 || new Set(o).size !== 3) err(`${id} story ${u} question options: ${q}`); });
    }
    U.lessons.forEach((L, l) => {
      if (L.words.length < 5) err(`${id} ${u}.${l} has only ${L.words.length} words (match needs 5)`);
      if (L.sents.length < 4) err(`${id} ${u}.${l} has only ${L.sents.length} sentences`);
      L.words.forEach(w => {
        nW++;
        if (words.has(w[0])) err(`${id} duplicate word ${w[0]}`);
        words.set(w[0], w);
        const e = zh ? w[2] : w[1];
        if (enOf.has(e)) warn(`${id} two words share the meaning "${e}": ${enOf.get(e)} / ${w[0]}`);
        enOf.set(e, w[0]);
        if (zh) {
          if (/[一-鿿]/.test(w[1]) || !w[2]) err(`${id} word ${w[0]} bad shape`);
          const syl = [...w[0]].filter(ch => /[一-鿿]/.test(ch)).length;
          const marks = (w[1].match(TONE) || []).length;
          if (marks > syl) err(`${id} ${w[0]} has more tone marks than syllables`);
        } else if (fr) { if (/[Ѐ-ӿ]/.test(w[0]) || /’/.test(w[0])) err(`${id} word ${w[0]} has a bad character`); }
        else if (!/[Ѐ-ӿ]/.test(w[0])) err(`${id} word ${w[0]} not Cyrillic`);
      });
      L.sents.forEach(s => {
        nS++;
        if (zh) {
          const t = s[0].split('|'), r = s[1].split('|');
          if (t.length !== r.length) err(`${id} pinyin count mismatch: ${s[0]} / ${s[1]}`);
          t.forEach((tok, i) => {
            const k = tok.replace(PUNCT, '');
            const hanzi = [...k].filter(ch => /[一-鿿]/.test(ch)).length;
            const marks = (r[i] || '').match(TONE)?.length || 0;
            if (marks > hanzi) err(`${id} ${k} (${r[i]}) more tone marks than characters`);
            if (!gl[k] && !wordKeys.has(k)) warn(`${id} no hint for ${k}`);
          });
        } else {
          if (fr && /’/.test(s[0])) err(`${id} curly apostrophe in ${s[0]}`);
          s[0].replace(PUNCT, ' ').split(/\s+/).filter(Boolean).forEach(tok => {
            const k = tok.toLowerCase();
            if (!gl[k] && !wordKeys.has(k)) warn(`${id} no hint for "${tok}" in "${s[0]}"`);
          });
        }
        const en = zh ? s[2] : s[1];
        if (!/^[A-Z]/.test(en)) err(`${id} English should start with a capital: ${en}`);
        if (!/[.!?]$/.test(en)) err(`${id} English should end with punctuation: ${en}`);
        const alts = s.slice(zh ? 3 : 2);
        const seen = new Set();
        [en, ...alts.filter(a => !/^[=~]/.test(a))].forEach(a => { const k = a.toLowerCase(); if (seen.has(k)) warn(`${id} duplicate alt ${a}`); seen.add(k); });
        alts.filter(a => a[0] === '=').forEach(a => {
          const base = (zh ? s[0].split('|') : s[0].replace(PUNCT, ' ').split(/\s+/)).map(x => x.replace(PUNCT, '').toLowerCase()).filter(Boolean).sort().join(' ');
          const alt = (zh ? a.slice(1).split('|') : a.slice(1).replace(PUNCT, ' ').split(/\s+/)).map(x => x.replace(PUNCT, '').toLowerCase()).filter(Boolean).sort().join(' ');
          if (base !== alt) err(`${id} alternative word order uses different words: ${a}`);
        });
        const tgt = new Set([s[0]]);
        alts.filter(a => /^[=~]/.test(a)).forEach(a => {
          const t = a.slice(1);
          if (tgt.has(t)) warn(`${id} duplicate alternative ${a}`);
          tgt.add(t);
          if (a[0] === '~' && !/[.!?。！？]$/.test(t)) err(`${id} alternative sentence should end with punctuation: ${a}`);
        });
      });
    });
  });
  // reading texts (Practice → Reading)
  const R = c.readings || [];
  if (R.length < 4) err(`${id} has only ${R.length} reading texts`);
  let rTok = 0, rHint = 0;
  R.forEach((rd, i) => {
    if (!rd.title || !rd.en || !['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(rd.lv)) err(`${id} reading ${i} needs title, en and a level`);
    if (!Number.isInteger(rd.u) || rd.u < 0 || rd.u >= c.units.length) err(`${id} reading ${i} opens after a unit that does not exist: ${rd.u}`);
    if (rd.lines.length < 10) err(`${id} reading ${i} has only ${rd.lines.length} sentences`);
    rd.lines.forEach(x => {
      if (x.length !== (zh ? 3 : 2)) err(`${id} reading ${i} line has ${x.length} fields: ${x[0]}`);
      if (zh && /[一-鿿]/.test(x[1])) err(`${id} reading ${i} pinyin field holds characters: ${x[1]}`);
      if (!fr && !zh && (!/[Ѐ-ӿ]/.test(x[0]) || /[A-Za-z]/.test(x[0]))) err(`${id} reading ${i} line not all Cyrillic: ${x[0]}`);
      if (fr && /’/.test(x[0])) err(`${id} curly apostrophe in reading: ${x[0]}`);
      if (!/[.!?…,”]$/.test(x[x.length - 1])) err(`${id} reading ${i} English should end with punctuation: ${x[x.length - 1]}`);
      if (!zh) x[0].replace(PUNCT, ' ').split(/\s+/).filter(Boolean).forEach(tok => { rTok++; const k = tok.toLowerCase(); if (gl[k] || wordKeys.has(k) || packKeys.has(k)) rHint++; });
    });
    if (!rd.q || rd.q.length < 3) err(`${id} reading ${i} needs at least 3 questions`);
    (rd.q || []).forEach(([q, o]) => { if (o.length !== 3 || new Set(o).size !== 3) err(`${id} reading ${i} question options: ${q}`); });
  });
  if (rTok && rHint / rTok < 0.97) warn(`${id} reading hints cover only ${Math.round(rHint / rTok * 100)}% of words`);
  // word packs (Practice → Word packs)
  const P = c.packs || [];
  let nP = 0;
  P.forEach((pk, p) => {
    if (!pk.title || !['A1', 'A2', 'B1', 'B2'].includes(pk.lv) || !Number.isInteger(pk.u) || pk.u < 0 || pk.u >= c.units.length) err(`${id} pack ${p} needs title, level and a unit`);
    if (pk.words.length < 20) err(`${id} pack ${pk.title} has only ${pk.words.length} words`);
    const en = new Map();
    pk.words.forEach(w => {
      nP++;
      if (words.has(w[0])) err(`${id} pack ${pk.title}: ${w[0]} is already a word in ${words.get(w[0]).pk ? 'pack ' + words.get(w[0]).pk : 'the lessons'}`);
      words.set(w[0], Object.assign([...w], { pk: pk.title }));
      const e = zh ? w[2] : w[1];
      if (!e) err(`${id} pack word ${w[0]} has no meaning`);
      if (en.has(e)) warn(`${id} pack ${pk.title}: two words mean "${e}": ${en.get(e)} / ${w[0]}`);
      en.set(e, w[0]);
      if (zh) { if (/[一-鿿]/.test(w[1]) || !/[一-鿿]/.test(w[0])) err(`${id} pack word ${w[0]} bad shape`); if ((w[1].match(TONE) || []).length > [...w[0]].filter(ch => /[一-鿿]/.test(ch)).length) err(`${id} pack ${w[0]} has more tone marks than syllables`); }
      else if (fr) { if (/[Ѐ-ӿ]/.test(w[0]) || /’/.test(w[0])) err(`${id} pack word ${w[0]} has a bad character`); }
      else if (!/^[Ѐ-ӿ][Ѐ-ӿ '-]*$/.test(w[0])) err(`${id} pack word ${w[0]} not Cyrillic`);
    });
  });
  if (P.length) console.log(`${id}: ${P.length} word packs, ${nP} words`);
  console.log(`${id}: ${R.length} reading texts${rTok ? `, hints on ${Math.round(rHint / rTok * 100)}% of their words` : ''}`);
  if (c.letters) c.letters.forEach(x => { if (x.length !== 5) err(`${id} letter row ${x[0]} has ${x.length} fields`); });
  if (!c.sources || !c.sources.length) err(`${id} lists no sources`);
  console.log(`${id}: ${c.units.length} units, ${nW} words, ${nS} sentences`);
}

// grammar topics, drills and verb tables
const LATIN = /[a-zA-Zčćžšđ]/, CYR = /[Ѐ-ӿ]/;
const noHint = t => t.replace(/\([^)]*\)/g, '');      // English hints in brackets are allowed
for (const id of ['sr', 'ru', 'zh', 'fr', 'es', 'pl', 'uk']) {
  const G = GRAMMAR?.[id], zh = id === 'zh', fr = id === 'fr', es = id === 'es', pl = id === 'pl', cyr = ['sr', 'ru', 'uk'].includes(id);
  if (!G) { err(`${id} has no grammar`); continue; }
  const ids = new Set();
  let nd = 0;
  G.topics.forEach(t => {
    if (!/^[a-z]{1,12}$/.test(t.id) || ids.has(t.id)) err(`${id} grammar topic id ${t.id} is not unique and lowercase`);
    ids.add(t.id);
    if (!['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(t.lv)) err(`${id} ${t.id} level ${t.lv}`);
    if (/<(?!\/?(h3|p|b|i|table|tr|td)>)/.test(t.body)) err(`${id} ${t.id} body uses an unexpected tag or an attribute`);
    if ((t.body.match(/<(\w+)>/g) || []).length !== (t.body.match(/<\/(\w+)>/g) || []).length) err(`${id} ${t.id} body has unbalanced tags`);
    if (t.d.length < 4) err(`${id} ${t.id} has only ${t.d.length} drills`);
    t.d.forEach(d => {
      nd++;
      const [s, o, en] = d, where = `${id} ${t.id}: ${s}`;
      if (o.length !== 3) err(`${where} needs 3 options`);
      if (new Set(o.map(x => x.trim())).size !== o.length) err(`${where} repeats an option`);
      if (s !== '___' && s.split('___').length !== 2) err(`${where} needs exactly one gap`);
      if (!en || !/^[A-Za-z]/.test(en)) err(`${where} needs an English meaning`);
      if (zh) {
        if (d.length !== 5 || d[4].length !== o.length) err(`${where} needs pinyin for the sentence and each option`);
        else if ((s === '___') !== (d[3] === '___')) err(`${where} sentence and pinyin gaps don't match`);
        d[4].forEach((p, i) => { if (/[一-鿿]/.test(p)) err(`${where} option pinyin holds characters: ${p}`); if (!/[一-鿿]/.test(o[i])) err(`${where} option is not Chinese: ${o[i]}`); });
      }
      if (cyr) [noHint(s), ...o].forEach(x => { if (LATIN.test(x)) err(`${where} has Latin letters in "${x}"`); });
      if (cyr && !CYR.test(noHint(s) + o[0])) err(`${where} is not Cyrillic`);
      if ((fr || es || pl) && [s, ...o].some(x => /’/.test(x))) err(`${where} uses a curly apostrophe`);
      if (id === 'sr' && [s, ...o].some(x => /[ыэъёщ]/.test(x))) err(`${where} has Russian-only letters`);
      if (id === 'uk' && [s, ...o].some(x => /[ыэъёјљњћђџ’]/i.test(x))) err(`${where} has a letter Ukrainian does not use`);
      if (id === 'ru' && [s, ...o].some(x => /[јљњћђџ]/.test(x))) err(`${where} has Serbian-only letters`);
    });
  });
  (G.verbs || []).forEach(v => {
    if (v[2].length !== 6 || v[2].some(f => !f)) err(`${id} verb ${v[0]} needs 6 present forms`);
    if (fr) { if (!['avoir', 'être'].includes(v[3]) || !v[4]) err(`${id} verb ${v[0]} needs an auxiliary and a participle`); }
    else if (es) { if (!Array.isArray(v[3]) || v[3].length !== 6 || v[3].some(f => !f)) err(`${id} verb ${v[0]} needs 6 past forms`); }
    else if (!Array.isArray(v[3]) || v[3].length !== 3) err(`${id} verb ${v[0]} needs 3 past forms`);
    if (cyr && [v[0], ...v[2], ...v[3]].some(f => LATIN.test(f))) err(`${id} verb ${v[0]} has Latin letters`);
  });
  if (!zh && (G.pron || []).length !== 6) err(`${id} grammar needs 6 pronouns`);
  console.log(`${id} grammar: ${G.topics.length} topics, ${nd} drills, ${(G.verbs || []).length} verbs`);
}
// the service worker must cache every file index.html loads, or the app breaks offline
{
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const need = [...html.matchAll(/(?:href|src)="((?:css|js|icons)\/[^"]+|manifest\.webmanifest)"/g)].map(m => m[1]);
  need.forEach(f => { if (!sw.includes(`'${f}'`)) err(`sw.js does not cache ${f}`); });
  [...sw.matchAll(/^  '([^']+)',$/gm)].map(m => m[1]).filter(f => f !== './').forEach(f => { if (!fs.existsSync(path.join(root, f))) err(`sw.js caches a missing file: ${f}`); });
}
console.log(`\n${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
