// OpenLingo app engine. Plain script, no build step. Progress is kept in localStorage.
{
'use strict';

const COURSES = window.OL_COURSES;
const ORDER = ['sr', 'ru', 'zh', 'fr', 'es', 'pl', 'uk'];
const DAY = 864e5, HEART_MS = 30 * 60 * 1000, MAXH = 5;
const INT = [0, 1, 2, 4, 8, 16, 32];           // spaced-repetition intervals in days, per box
const KEY = 'openlingo.v1';

// ---------- small helpers
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const rnd = a => a[Math.random() * a.length | 0];
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const PUNCT = /[.,!?;:«»"“”„…()¿¡，。？！、：；—–]/g;

// ---------- transliteration
const SR_LAT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'đ', е: 'e', ж: 'ž', з: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ћ: 'ć', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'č', џ: 'dž', ш: 'š' };
const RU_LAT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: 'ʺ', ы: 'y', ь: 'ʹ', э: 'e', ю: 'yu', я: 'ya' };
const UK_LAT = { ...RU_LAT, г: 'h', ґ: 'g', є: 'ye', и: 'y', і: 'i', ї: 'yi' };
const LAT = { ru: RU_LAT, uk: UK_LAT };   // courses that show a transliteration
const translit = (s, map) => String(s).replace(/[Ѐ-ӿ]/g, ch => {
  const lo = ch.toLowerCase(), m = map[lo];
  if (m === undefined) return ch;
  return ch === lo ? m : m.charAt(0).toUpperCase() + m.slice(1);
});

// ---------- English answer checking
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function numWords(n) {                         // 0–999; larger numbers stay as digits
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[n / 10 | 0] + (n % 10 ? ' ' + ONES[n % 10] : '');
  return ONES[n / 100 | 0] + ' hundred' + (n % 100 ? ' ' + numWords(n % 100) : '');
}
// British and American spellings, and pairs that always mean the same, count as one word.
const SAME = { mum: 'mom', mums: 'moms', okay: 'ok', tv: 'television', grey: 'gray', cheque: 'check', cheques: 'checks', programme: 'program', programmes: 'programs', licence: 'license', defence: 'defense', offence: 'offense', practise: 'practice', practised: 'practiced', practising: 'practicing', catalogue: 'catalog', jewellery: 'jewelry', tyre: 'tire', tyres: 'tires', pyjamas: 'pajamas', sceptical: 'skeptical', sceptic: 'skeptic', ageing: 'aging', enrol: 'enroll', fulfil: 'fulfill', judgement: 'judgment', learnt: 'learned', burnt: 'burned', dreamt: 'dreamed', spelt: 'spelled', spoilt: 'spoiled', whilst: 'while', towards: 'toward', alright: 'all right', everybody: 'everyone', somebody: 'someone', anybody: 'anyone', nobody: 'no one' };
function sameWord(w) {
  return SAME[w] || w
    .replace(/^(dis|mis|un)?(col|fav|neighb|behavi|hon|lab|hum|rum|harb|flav|endeav)our/, '$1$2or')
    .replace(/^(centi|kilo|milli)?(cent|theat|met|lit|fib)re(s?)$/, '$1$2er$3')
    .replace(/^(\w*(?:organ|recogn|real|apolog|critic|memor|emphas|modern|minim|maxim|summar|special|priorit|general|civil|final|util|author|symbol))is(e|ed|es|er|ers|ing|ation|ations)$/, '$1iz$2')
    .replace(/^(anal|paral)ys(e|ed|es|ing)$/, '$1yz$2')
    .replace(/^(travel|cancel|model|label|quarrel|signal)l(ed|ing|er|ers)$/, '$1$2');
}
// Every plain reading of an English answer: "he's" can be "he is" or "he has", "I'd" can be "I would" or "I had".
function readings(s) {
  s = String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`´]/g, "'").replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/%/g, ' percent ')
    .replace(/[^a-z0-9' ]+/g, ' ').replace(/(^| )'+|'+(?= |$)/g, '$1').replace(/\s+/g, ' ').trim();
  let out = [''];
  for (const w of s.split(' ')) {
    let m, v;
    if (w === "can't") v = ['cannot'];
    else if (w === "won't") v = ['will not'];
    else if (w === "let's") v = ['let us'];
    else if ((m = /^(\w+)n't$/.exec(w))) v = [m[1] + ' not'];
    else if ((m = /^(\w+)'(m|re|ve|ll)$/.exec(w))) v = [m[1] + { m: ' am', re: ' are', ve: ' have', ll: ' will' }[m[2]]];
    else if ((m = /^(\w+)'d$/.exec(w))) v = [m[1] + ' would', m[1] + ' had'];
    else if ((m = /^(he|she|it|that|there|here|what|where|who|when|how|why|everything|everyone|someone|nothing)'s$/.exec(w))) v = [m[1] + ' is', m[1] + ' has'];
    else if ((m = /^(\w+)'s$/.exec(w))) v = [m[1] + 's', m[1] + ' is', m[1] + ' has'];
    else v = [/^\d{1,3}$/.test(w) ? numWords(+w) : sameWord(w.replace(/'/g, ''))];
    if (out.length * v.length > 64) v = v.slice(0, 1);
    out = out.flatMap(x => v.map(y => x ? x + ' ' + y : y));
  }
  return out.map(x => x.replace(/\bcan not\b/g, 'cannot').replace(/\bper cent\b/g, 'percent').replace(/\ba (hundred|thousand|million)\b/g, 'one $1').replace(/\bhundred and\b/g, 'hundred').replace(/\s+/g, ' ').trim());
}
const normEn = s => readings(s)[0];
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// Every English word the courses use, so that a slip into another real word ("could" for "would") isn't forgiven as a typo.
let enWords;
function isEnWord(w) {
  if (!enWords) {
    enWords = new Set();
    const add = t => readings(t).forEach(r => r.split(' ').forEach(x => enWords.add(x)));
    ORDER.forEach(id => { const c = COURSES[id]; c.sents.forEach(x => [x.e, ...x.a].forEach(add)); c.words.forEach(x => [x.e, ...x.a].forEach(add)); });
  }
  return enWords.has(w);
}
// Words may differ by one letter only when both are 5+ letters long, so "he"/"she" are never confused.
function typoMatch(a, b) {
  const A = a.split(' '), B = b.split(' ');
  if (A.length !== B.length) return false;
  let t = 0;
  for (let i = 0; i < A.length; i++) {
    if (A[i] === B[i]) continue;
    if (A[i].length < 5 || B[i].length < 5 || lev(A[i], B[i]) > 1 || isEnWord(A[i])) return false;
    t++;
  }
  return t > 0;
}
const noArt = s => s.replace(/\b(a|an|the)\b/g, ' ').replace(/\s+/g, ' ').trim();
function checkEn(ans, accepts) {
  const N = readings(ans);
  if (!N[0]) return { ok: false };
  const all = accepts.map(x => [x, readings(x)]);
  const find = f => all.find(([, R]) => R.some(r => N.some(n => f(n, r))))?.[0];
  let x;
  if (find((n, r) => n === r) !== undefined) return { ok: true };
  if ((x = find(typoMatch)) !== undefined) return { ok: true, typo: x };
  if ((x = find((n, r) => noArt(n) !== '' && noArt(n) === noArt(r))) !== undefined) return { ok: true, art: x };
  if ((x = find((n, r) => typoMatch(noArt(n), noArt(r)))) !== undefined) return { ok: true, typo: x };
  return { ok: false };
}
const enToks = e => e.split(/\s+/).map(w => w.replace(/[.,!?;:"“”]/g, '')).filter(Boolean);
function wordAccepts(w) {
  const out = new Set();
  for (const x of [w.e, ...w.a]) for (const p of x.split(' / ')) {
    const clean = p.replace(/\(.*?\)/g, '').trim();
    [p, clean].forEach(v => { if (v) { out.add(v); if (/^to /.test(v)) out.add(v.slice(3)); } });
  }
  return [...out];
}
const canType = w => !/^\(/.test(w.e);

// ---------- courses
function toks(c, t) {
  return c.id === 'zh'
    ? t.split('|').map(x => x.replace(PUNCT, '').trim()).filter(Boolean)
    : t.replace(PUNCT, ' ').split(/\s+/).filter(Boolean);
}
function prep(c) {
  const zh = c.id === 'zh';
  c.words = []; c.sents = []; c.tokPin = {}; c.wordMap = {};
  c.units.forEach((U, u) => U.lessons.forEach((L, l) => {
    L.words = L.words.map(a => {
      const w = zh ? { t: a[0], r: a[1], e: a[2], a: a.slice(3) } : { t: a[0], r: null, e: a[1], a: a.slice(2) };
      Object.assign(w, { id: 'w:' + w.t, u, l, kind: 'w' });
      c.words.push(w); c.wordMap[w.t.toLowerCase()] = w;
      return w;
    });
    L.sents = L.sents.map((a, i) => {
      const rest = a.slice(zh ? 3 : 2);
      const s = { t: a[0], r: zh ? a[1] : null, e: zh ? a[2] : a[1], id: `s:${u}.${l}.${i}`, u, l, kind: 's' };
      s.a = rest.filter(x => !/^[=~]/.test(x));
      s.toks = toks(c, s.t);
      s.alts = rest.filter(x => x[0] === '=').map(x => toks(c, x.slice(1)));
      s.also = rest.filter(x => x[0] === '~').map(x => x.slice(1));   // other correct sentences, for typed translations only
      if (zh) { s.pins = s.r.split('|'); s.toks.forEach((t, k) => { c.tokPin[t] ??= s.pins[k]; }); }
      c.sents.push(s);
      return s;
    });
  }));
  (c.packs || []).forEach((P, p) => {
    P.words = P.words.map(a => {
      const w = zh ? { t: a[0], r: a[1], e: a[2], a: a.slice(3) } : { t: a[0], r: null, e: a[1], a: a.slice(2) };
      Object.assign(w, { id: 'w:' + w.t, u: P.u, l: 0, kind: 'w', pk: p });
      c.words.push(w); c.wordMap[w.t.toLowerCase()] ??= w;
      return w;
    });
  });
  if (zh) c.words.forEach(w => { c.tokPin[w.t] ??= w.r; });
  c.enPool = [...new Set(c.sents.flatMap(s => enToks(s.e)))];
}
ORDER.forEach(id => prep(COURSES[id]));
const GRAM = window.OL_GRAMMAR || {};
ORDER.forEach(id => { COURSES[id].gram = GRAM[id] || { topics: [], verbs: [], pron: [] }; });
const FR_AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'], FR_ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
const SR_AUX = ['сам', 'си', 'је', 'смо', 'сте', 'су'];

// ---------- state
const DEF = () => ({
  course: null,
  settings: { sound: true, goal: 20, unlimited: false, srLatin: false, roman: true, autoplay: true, rate: 0.9, speechRec: false, theme: 'auto' },
  hearts: MAXH, heartAt: Date.now(), xp: 0, streak: 0, best: 0, last: null, days: {}, ach: {}, noListenUntil: 0, c: {},
});
let S;
// Rebuild saved or pasted progress field by field, so a damaged or hand-edited copy can't break the app or inject markup.
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function sanitize(o) {
  const d = DEF();
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
  const num = (v, def, lo = 0, hi = Number.MAX_SAFE_INTEGER) => (typeof v === 'number' && Number.isFinite(v)) ? Math.min(hi, Math.max(lo, v)) : def;
  const int = (v, def, lo, hi) => Math.round(num(v, def, lo, hi));
  const own = (v, f) => { const out = Object.create(null); for (const k of Object.keys(obj(v))) { if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue; const x = f(k, v[k]); if (x !== undefined) out[k] = x; } return Object.assign({}, out); };
  o = obj(o);
  const st = obj(o.settings), ds = d.settings;
  const bool = k => typeof st[k] === 'boolean' ? st[k] : ds[k];
  const now = Date.now();
  const S2 = {
    course: ORDER.includes(o.course) ? o.course : null,
    settings: {
      sound: bool('sound'), unlimited: bool('unlimited'), srLatin: bool('srLatin'), roman: bool('roman'), autoplay: bool('autoplay'), speechRec: bool('speechRec'),
      goal: [10, 20, 30, 50].includes(st.goal) ? st.goal : ds.goal,
      rate: [0.7, 0.9, 1].includes(st.rate) ? st.rate : ds.rate,
      theme: ['auto', 'light', 'dark'].includes(st.theme) ? st.theme : ds.theme,
    },
    hearts: int(o.hearts, MAXH, 0, MAXH), heartAt: num(o.heartAt, now, 0, now),
    xp: int(o.xp, 0), streak: int(o.streak, 0), best: int(o.best, 0),
    last: typeof o.last === 'string' && DATE_RE.test(o.last) ? o.last : null,
    days: own(o.days, (k, v) => DATE_RE.test(k) ? int(v, undefined) : undefined),
    ach: own(o.ach, (k, v) => /^\w{1,20}$/.test(k) && typeof v === 'string' && DATE_RE.test(v) ? v : undefined),
    noListenUntil: num(o.noListenUntil, 0, 0, now + 3600e3),
    c: {},
  };
  for (const id of ORDER) {
    const c = obj(obj(o.c)[id]);
    if (!Object.keys(c).length) continue;
    S2.c[id] = {
      les: own(c.les, (k, v) => /^\d{1,2}\.\d{1,2}$/.test(k) ? int(v, undefined, 0, 3) : undefined),
      cp: own(c.cp, (k, v) => /^\d{1,2}$/.test(k) && v === true ? true : undefined),
      story: own(c.story, (k, v) => /^\d{1,2}$/.test(k) && v === true ? true : undefined),
      read: own(c.read, (k, v) => /^\d{1,2}$/.test(k) && v === true ? true : undefined),
      lis: own(c.lis, (k, v) => /^[sr]\d{1,2}$/.test(k) && v === true ? true : undefined),
      gram: own(c.gram, (k, v) => /^[a-z]{1,12}$/.test(k) && v === true ? true : undefined),
      srs: own(c.srs, (k, v) => /^[ws]:/.test(k) && k.length < 200 ? (r => ({ b: int(r.b, 0, 0, 6), due: num(r.due, 0), n: int(r.n, 0), w: int(r.w, 0) }))(obj(v)) : undefined),
      acc: own(c.acc, (k, v) => /^s:[\d.]+$/.test(k) && Array.isArray(v) ? v.filter(x => typeof x === 'string').map(x => x.slice(0, 300)).slice(0, 20) : undefined),
      xp: int(c.xp, 0),
    };
  }
  return S2;
}
try { S = sanitize(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEF(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable: keep going */ } };
const CS = id => S.c[id] || (S.c[id] = { les: {}, cp: {}, srs: {}, acc: {}, xp: 0 });
const C = () => COURSES[S.course];

function hearts() {
  if (S.heartAt > Date.now()) S.heartAt = Date.now();
  if (S.hearts >= MAXH) { S.hearts = MAXH; S.heartAt = Date.now(); return MAXH; }
  const n = Math.floor((Date.now() - S.heartAt) / HEART_MS);
  if (n > 0) { S.hearts = Math.min(MAXH, S.hearts + n); S.heartAt += n * HEART_MS; save(); }
  return S.hearts;
}
const heartWait = () => Math.max(0, Math.ceil((S.heartAt + HEART_MS - Date.now()) / 60000));
const curStreak = () => (S.last === dayKey() || S.last === dayKey(daysAgo(1))) ? S.streak : 0;
const todayXp = () => S.days[dayKey()] || 0;

// ---------- display helpers
function show(t, c = C()) {
  t = String(t);
  if (c.id === 'zh') return t.replace(/\|/g, '');
  if (c.id === 'sr' && S.settings.srLatin) return translit(t, SR_LAT);
  return t;
}
function roman(t, r, c = C()) {
  if (!S.settings.roman) return '';
  if (c.id === 'zh') return r ? r.replace(/\|/g, ' ') : (c.tokPin[t] || '');
  if (LAT[c.id]) return translit(t, LAT[c.id]);
  if (c.id === 'sr') return S.settings.srLatin ? t : translit(t, SR_LAT);
  return '';
}
const langName = c => c.name;
function gloss(c, tok) {
  const k = tok.replace(PUNCT, '').toLowerCase();
  return c.gloss[k] || c.wordMap[k]?.e || '';
}
function hinted(s, c = C()) {
  const zh = c.id === 'zh';
  const parts = zh ? s.t.split('|') : s.t.split(' ');
  return parts.map((p, i) => {
    let g = gloss(c, p);
    if (zh && s.pins) g = s.pins[i] + (g ? ' · ' + g : '');
    else if (LAT[c.id] && S.settings.roman) g = translit(p.replace(PUNCT, ''), LAT[c.id]) + (g ? ' · ' + g : '');
    return g ? `<span class="tok" tabindex="0" data-g="${esc(g)}">${esc(show(p, c))}</span>` : esc(show(p, c));
  }).join(zh ? '' : ' ');
}

// ---------- speech
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (view === 'settings' || view === 'letters') render(); }; }
function voiceFor(c) {
  for (const l of c.tts) {
    const L = l.toLowerCase();
    const v = voices.filter(v => v.lang.replace('_', '-').toLowerCase() === L || v.lang.replace('_', '-').toLowerCase().startsWith(L + '-'));
    if (v.length) return v.find(x => /premium|enhanced/i.test(x.name)) || v.find(x => x.localService) || v[0];
  }
  return null;
}
const hasVoice = (c = C()) => !!voiceFor(c);
const canListen = (c = C()) => hasVoice(c) && Date.now() > S.noListenUntil;
function sayText(text, c, v) {
  const t = String(text).replace(/\|/g, '');
  return c && c.id === 'sr' && !/^sr/i.test(v.lang) ? translit(t, SR_LAT) : t;   // Croatian / Bosnian voices read Latin
}
function enVoice() {
  const vs = voices.filter(v => /^en([-_]|$)/i.test(v.lang)), main = vs.filter(v => /^en[-_](us|gb)/i.test(v.lang));
  return main.find(v => /premium|enhanced/i.test(v.name)) || main.find(v => v.localService) || main[0] || vs[0] || null;
}
function speak(text, slow = false, c = C()) {
  const v = voiceFor(c);
  if (!v) return false;
  const t = sayText(text, c, v);
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.voice = v; u.lang = v.lang; u.rate = slow ? 0.55 : S.settings.rate;
    speechSynthesis.speak(u);
  } catch (e) { return false; }
  return true;
}

function sayAll(texts, slow = false, c = C()) {
  const v = voiceFor(c);
  if (!v) return false;
  try {
    speechSynthesis.cancel();
    texts.forEach(text => {
      const u = new SpeechSynthesisUtterance(sayText(text, c, v));
      u.voice = v; u.lang = v.lang; u.rate = slow ? 0.7 : S.settings.rate;
      speechSynthesis.speak(u);
    });
  } catch (e) { return false; }
  return true;
}

// ---------- sound effects
let ac;
function tone(seq, type = 'sine') {
  if (!S.settings.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = ac.currentTime + 0.01;
    seq.forEach(([f, d, st]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + st);
      g.gain.exponentialRampToValueAtTime(0.16, t0 + st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + st + d);
      o.connect(g); g.connect(ac.destination);
      o.start(t0 + st); o.stop(t0 + st + d + 0.05);
    });
  } catch (e) { /* audio unavailable */ }
}
const SFX = {
  ok: () => tone([[660, 0.14, 0], [990, 0.28, 0.1]]),
  bad: () => tone([[196, 0.32, 0], [165, 0.36, 0.1]], 'triangle'),
  done: () => tone([[523, 0.16, 0], [659, 0.16, 0.13], [784, 0.16, 0.26], [1047, 0.5, 0.39]]),
};

// ---------- icons (inline SVG)
const I = {
  flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c1 3.5 5 6 5 11a5 5 0 0 1-10 0c0-2.2 1-3.8 2.3-5 .2 1.6.9 2.8 2 3.4C10.6 8.4 11 5 12 2z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 2 4 14h6.5L9.5 22 20 9.5h-6.6z"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 10.5a2.5 2.5 0 0 1 0 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  crown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  path: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="5" r="2.6" fill="currentColor"/><circle cx="17" cy="12" r="2.6" fill="currentColor"/><circle cx="7" cy="19" r="2.6" fill="currentColor"/><path d="M8.5 7 15 10.5M15 13.5 8.5 17" stroke="currentColor" stroke-width="2"/></svg>',
  letters: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="1" y="18" font-size="15" font-weight="700" fill="currentColor" font-family="sans-serif">Aя</text></svg>',
  dumbbell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 10h2V7h3v10H4v-3H2zm20 0h-2V7h-3v10h3v-3h2zM8 11h8v2H8z"/></svg>',
  cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2" fill="currentColor" opacity=".45"/><rect x="8" y="3" width="13" height="15" rx="2" fill="currentColor"/></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="currentColor"/><path fill="currentColor" d="M4 21a8 8 0 0 1 16 0z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.3 2h3.4l.5 2.6 1.9.8 2.2-1.5 2.4 2.4-1.5 2.2.8 1.9 2.6.5v3.4l-2.6.5-.8 1.9 1.5 2.2-2.4 2.4-2.2-1.5-1.9.8-.5 2.6h-3.4l-.5-2.6-1.9-.8-2.2 1.5-2.4-2.4 1.5-2.2-.8-1.9L2 13.7v-3.4l2.6-.5.8-1.9-1.5-2.2 2.4-2.4 2.2 1.5 1.9-.8zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/></svg>',
  book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4.5C6.5 3.5 9.5 3.6 12 5.2c2.5-1.6 5.5-1.7 8-.7V19c-2.5-1-5.5-.9-8 .7-2.5-1.6-5.5-1.7-8-.7z"/><path d="M12 5.5v14" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/></svg>',
  fish: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.5 12C9 7.8 12.6 6 16 6c3.3 0 5.6 2.4 7 6-1.4 3.6-3.7 6-7 6-3.4 0-7-1.8-9.5-6z"/><path fill="currentColor" d="M1 6.5 7.5 12 1 17.5 2.7 12z"/><path d="M13 8.5c1 1 1.5 2.2 1.5 3.5s-.5 2.5-1.5 3.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/><circle cx="18.7" cy="10.6" r="1.3" fill="#fff"/></svg>',
  chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  grammar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4.5h16v2.6H4zm0 4.8h10v2.6H4zm0 4.8h16v2.6H4zm0 4.8h10v2.6H4z"/></svg>',
  headphones: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15.5V12a8 8 0 0 1 16 0v3.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><rect x="3" y="13.5" width="5.5" height="7.5" rx="2.2" fill="currentColor"/><rect x="15.5" y="13.5" width="5.5" height="7.5" rx="2.2" fill="currentColor"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.8" y="2.5" width="6.4" height="12" rx="3.2" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3.5h11a2 2 0 0 1 2 2V12a2 2 0 0 1-2 2H9l-4 3.2V14H4a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2z"/><path fill="currentColor" opacity=".5" d="M19 8h1a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2h-1v3.2l-4-3.2h-4a2 2 0 0 1-1.8-1.2H15a4 4 0 0 0 4-4z"/></svg>',
  pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.3 3.7a2.2 2.2 0 0 1 3.1 0l1.9 1.9a2.2 2.2 0 0 1 0 3.1L9.2 19.8 3.5 21l1.2-5.7z"/></svg>',
  brush: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.6 3.4a1.3 1.3 0 0 0-1.8 0l-8.6 8.6 1.8 1.8 8.6-8.6a1.3 1.3 0 0 0 0-1.8zM8.7 13.6c-2.1 0-3.7 1.6-3.7 3.7 0 1.2-.8 2.1-2 2.6 1.1 1 2.5 1.6 4.1 1.6 3 0 5.2-2.4 5.2-5.3z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.3v15.4L20 12z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4.5v16H6zm7.5 0H18v16h-4.5z"/></svg>',
  skip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4.5v15l10.5-7.5zM16.5 4.5h3v15h-3z"/></svg>',
  replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 3.8v4.4h4.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const starPts = (cx, cy, r, rot = -90) => Array.from({ length: 10 }, (_, i) => {
  const a = (rot + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.382 : r;
  return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
}).join(' ');
const FLAG = {
  uk: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/></svg>',
  pl: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#DC143C"/><rect width="30" height="10" fill="#fff"/></svg>',
  es: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>',
  fr: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#EF4135"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#0055A4"/></svg>',
  sr: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="13.33" fill="#0C4076"/><rect width="30" height="6.67" fill="#C6363C"/></svg>',
  ru: '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#D52B1E"/><rect width="30" height="13.33" fill="#0039A6"/><rect width="30" height="6.67" fill="#fff"/></svg>',
  zh: `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#EE1C25"/><polygon fill="#FF0" points="${starPts(5, 5, 3)}"/><polygon fill="#FF0" points="${starPts(10, 2, 1, -36)}"/><polygon fill="#FF0" points="${starPts(12, 4, 1, -60)}"/><polygon fill="#FF0" points="${starPts(12, 7, 1, -90)}"/><polygon fill="#FF0" points="${starPts(10, 9, 1, -110)}"/></svg>`,
};

// ---------- progress model
const lvl = (cid, u, l) => CS(cid).les[`${u}.${l}`] | 0;
const unitOpen = (c, u) => u === 0 || !!CS(c.id).cp[u - 1];
const lessonOpen = (c, u, l) => unitOpen(c, u) && (l === 0 || lvl(c.id, u, l - 1) >= 1);
const cpOpen = (c, u) => unitOpen(c, u) && c.units[u].lessons.every((_, l) => lvl(c.id, u, l) >= 1);
function courseProgress(c) {
  let done = 0, total = 0;
  c.units.forEach((U, u) => { U.lessons.forEach((_, l) => { total += 3; done += lvl(c.id, u, l); }); total += 1; done += CS(c.id).cp[u] ? 1 : 0; });
  return done / total;
}
const learnedWords = c => c.words.filter(w => (CS(c.id).srs[w.id]?.b | 0) >= 1).length;
function strength(c, item) {
  const r = CS(c.id).srs[item.id];
  if (!r || !r.b) return 0;
  let s = Math.min(4, Math.ceil(r.b * 4 / 6));
  if (Date.now() > r.due + INT[r.b] * DAY) s = Math.max(1, s - 1);
  return s;
}
function srsMark(c, item, ok) {
  if (!item) return;
  if (sess) {
    if (ok && sess.marked.has(item.id)) return;
    sess.marked.add(item.id);
  }
  const cs = CS(c.id), r = cs.srs[item.id] || { b: 0, due: 0, n: 0, w: 0 };
  r.n++;
  if (ok) { r.b = Math.min(6, r.b + 1); r.due = Date.now() + INT[r.b] * DAY; }
  else { r.w++; r.b = Math.max(1, r.b - 2); r.due = Date.now(); }
  cs.srs[item.id] = r;
}
function bumpStreak() {
  const t = dayKey();
  if (S.last === t) return false;
  S.streak = S.last === dayKey(daysAgo(1)) ? S.streak + 1 : 1;
  S.last = t; S.best = Math.max(S.best, S.streak);
  return true;
}

const ACH = [
  { id: 'first', name: 'First steps', desc: 'Finish your first lesson', icon: 'star' },
  { id: 'perfect', name: 'Flawless', desc: 'Finish a lesson with no mistakes', icon: 'check' },
  { id: 's3', name: 'On a roll', desc: 'Reach a 3-day streak', icon: 'flame', test: () => S.best >= 3 },
  { id: 's7', name: 'Week strong', desc: 'Reach a 7-day streak', icon: 'flame', test: () => S.best >= 7 },
  { id: 'xp100', name: 'Hundred', desc: 'Earn 100 XP', icon: 'bolt', test: () => S.xp >= 100 },
  { id: 'xp1000', name: 'Scholar', desc: 'Earn 1,000 XP', icon: 'bolt', test: () => S.xp >= 1000 },
  { id: 'unit', name: 'Unit cleared', desc: 'Pass a unit checkpoint', icon: 'trophy' },
  { id: 'gold', name: 'Mastery', desc: 'Take a lesson to level 3', icon: 'crown' },
  { id: 'words50', name: 'Wordsmith', desc: 'Learn 50 words', icon: 'cards', test: () => ORDER.reduce((n, id) => n + learnedWords(COURSES[id]), 0) >= 50 },
  { id: 'poly', name: 'Polyglot', desc: 'Earn XP in three languages', icon: 'book', test: () => ORDER.filter(id => (S.c[id]?.xp | 0) > 0).length >= 3 },
  { id: 'story', name: 'Storyteller', desc: 'Finish a story', icon: 'book' },
];
function award(id, list) { if (!S.ach[id]) { S.ach[id] = dayKey(); list.push(ACH.find(a => a.id === id)); } }

// ================= exercises =================
function distractWords(c, w, n, needPin) {
  const mine = new Set(wordAccepts(w).map(normEn));
  const pool = c.words.filter(x => x.t !== w.t && !wordAccepts(x).some(m => mine.has(normEn(m))) && (!needPin || x.r !== w.r));
  const same = shuffle(pool.filter(x => x.u === w.u)), other = shuffle(pool.filter(x => x.u !== w.u));
  return [...same, ...other].slice(0, n);
}
function targetCard(c, w) {
  const r = roman(w.t, w.r, c);
  return `<span class="tgt">${esc(show(w.t, c))}</span>${r ? `<small class="rom">${esc(r)}</small>` : ''}`;
}
function mkWordMC(c, w, isNew) {
  const opts = shuffle([w, ...distractWords(c, w, 3)]);
  return { k: 'mc', title: isNew ? 'New word: what does it mean?' : 'What does this mean?', isNew, item: w, speak: w.t,
    prompt: `<div class="word-prompt">${targetCard(c, w)}</div>`,
    opts: opts.map(o => ({ html: esc(o.e) })), ans: opts.indexOf(w), sol: esc(w.e) };
}
function mkWordRev(c, w) {
  const opts = shuffle([w, ...distractWords(c, w, 3)]);
  return { k: 'mc', title: `Which one means “${w.e}”?`, item: w, grid: true,
    prompt: '', opts: opts.map(o => ({ html: targetCard(c, o), speak: o.t })), ans: opts.indexOf(w), sol: targetCard(c, w), speakAfter: w.t };
}
function mkPin(c, w) {
  const opts = shuffle([w, ...distractWords(c, w, 3, true)]);
  return { k: 'mc', title: 'Choose the correct pinyin', item: w, speak: w.t,
    prompt: `<div class="word-prompt"><span class="tgt big">${esc(w.t)}</span></div>`,
    opts: opts.map(o => ({ html: `<span class="pin">${esc(o.r)}</span>` })), ans: opts.indexOf(w), sol: `<span class="pin">${esc(w.r)}</span> · ${esc(w.e)}` };
}
function mkMatch(c, words) {
  const pool = shuffle(words), chosen = [], seen = new Set();
  for (const w of pool) {
    const keys = wordAccepts(w).map(normEn);
    if (keys.some(k => seen.has(k))) continue;
    keys.forEach(k => seen.add(k)); chosen.push(w);
    if (chosen.length === 5) break;
  }
  return { k: 'match', title: 'Tap the matching pairs', pairs: chosen, left: shuffle(chosen), right: shuffle(chosen) };
}
function tileDistract(c, s, n) {
  const have = new Set(s.toks.map(t => t.toLowerCase()));
  const pins = new Set(c.id === 'zh' ? s.pins.map(p => p.toLowerCase()) : []);
  const fromSents = list => list.flatMap(x => x.toks);
  let pool = [...new Set([...fromSents(c.sents.filter(x => x.u === s.u)), ...fromSents(c.sents)])];
  pool = pool.filter(t => !have.has(t.toLowerCase()) && !(c.id === 'zh' && pins.has(String(c.tokPin[t]).toLowerCase())));
  const near = pool.slice(0, 18);
  return pick(near.length >= n ? near : pool, n);
}
function mkSent(c, s, type) {
  if (type === 'listen' && !canListen(c)) type = 'toT';
  const accepts = [s.e, ...s.a, ...(CS(c.id).acc[s.id] || [])];
  if (type === 'typeEn') return { k: 'type', title: 'Write this in English', item: s, speak: s.t, accepts, prompt: sentPrompt(c, s), sol: esc(s.e) };
  if (type === 'toEn') {
    const ans = enToks(s.e), have = new Set(ans.map(t => t.toLowerCase()));
    const extra = pick(c.enPool.filter(t => !have.has(t.toLowerCase())), Math.min(4, Math.max(2, 7 - ans.length)));
    return { k: 'bank', mode: 'en', title: 'Translate this sentence', item: s, speak: s.t, accepts, prompt: sentPrompt(c, s),
      tiles: shuffle([...ans, ...extra].map(t => ({ t }))), picked: [], sol: esc(s.e) };
  }
  const extra = tileDistract(c, s, Math.min(4, Math.max(2, 7 - s.toks.length)));
  const tiles = shuffle([...s.toks.map((t, i) => ({ t, p: s.pins?.[i] })), ...extra.map(t => ({ t, p: c.tokPin[t] }))]);
  const solHtml = `${esc(show(s.t, c))}${roman(s.t, s.r, c) ? `<small class="rom">${esc(roman(s.t, s.r, c))}</small>` : ''}`;
  if (type === 'listen') return { k: 'bank', mode: 'listen', title: 'Tap what you hear', item: s, speak: s.t, tiles, picked: [], sol: solHtml, meaning: s.e };
  return { k: 'bank', mode: 'tgt', title: `Write this in ${langName(c)}`, item: s, speakAfter: s.t, tiles, picked: [],
    prompt: `<div class="sent-prompt en"><p>${esc(s.e)}</p></div>`, sol: solHtml };
}
function sentPrompt(c, s) {
  const r = roman(s.t, s.r, c);
  return `<div class="sent-prompt"><button class="say" data-say="${esc(s.t)}" aria-label="Play audio">${I.speaker}</button><div><p class="tgt-line">${hinted(s, c)}</p>${r ? `<small class="rom">${esc(r)}</small>` : ''}</div></div>`;
}
function mkTypeWord(c, w) {
  return { k: 'type', title: 'Type the meaning in English', item: w, speak: w.t, accepts: wordAccepts(w), short: true,
    prompt: `<div class="word-prompt">${targetCard(c, w)}</div>`, sol: esc(w.e) };
}

function interleave(a, b) { const out = []; while (a.length || b.length) { if (a.length) out.push(a.shift()); if (b.length) out.push(b.shift()); } return out; }

function buildLesson(c, u, l) {
  const L = c.units[u].lessons[l], lv = lvl(c.id, u, l), srs = CS(c.id).srs;
  const words = shuffle(L.words), ws = [];
  words.slice(0, lv === 0 ? words.length : 4).forEach((w, i) => {
    if (lv === 0) ws.push(mkWordMC(c, w, !srs[w.id]));
    else if (lv === 1) ws.push(i % 2 ? mkWordRev(c, w) : mkWordMC(c, w));
    else ws.push(i % 2 && canType(w) ? mkTypeWord(c, w) : mkWordRev(c, w));
  });
  if (c.id === 'zh') pick(L.words, 2).forEach(w => ws.push(mkPin(c, w)));
  const plan = [
    ['toEn', 'listen', 'toEn', 'toT', 'toEn', 'listen', 'toT'],
    ['toT', 'toEn', 'listen', 'typeEn', 'toT', 'listen', 'toEn'],
    ['typeEn', 'toT', 'listen', 'typeEn', 'toT', 'listen', 'typeEn'],
  ][Math.min(lv, 2)];
  const ss = shuffle(L.sents).map((s, i) => mkSent(c, s, plan[i % plan.length]));
  const head = ws.splice(0, Math.min(3, ws.length));
  const body = interleave(ws, ss);
  body.splice(Math.floor(body.length / 2), 0, mkMatch(c, L.words));
  return [...head, ...body];
}
function buildMixed(c, words, sents, nW, nS, hard) {
  const ws = pick(words, nW).map((w, i) => (hard && i % 2 && canType(w)) ? mkTypeWord(c, w) : (i % 2 ? mkWordMC(c, w) : mkWordRev(c, w)));
  const types = hard ? ['toT', 'typeEn', 'listen', 'toT', 'typeEn', 'listen', 'toEn'] : ['toEn', 'toT', 'listen', 'typeEn', 'toT'];
  const ss = pick(sents, nS).map((s, i) => mkSent(c, s, types[i % types.length]));
  const out = interleave(ws, ss);
  if (words.length >= 4) out.splice(Math.floor(out.length / 2), 0, mkMatch(c, pick(words, Math.min(words.length, 8))));
  return out;
}
function buildPractice(c) {
  const srs = CS(c.id).srs, now = Date.now();
  const seenItems = [...c.words, ...c.sents].filter(x => srs[x.id] && lessonOpen(c, x.u, x.l));
  if (!seenItems.length) return null;
  const score = x => { const r = srs[x.id]; return (r.due <= now ? 0 : 1e13) + r.b * 1e11 + r.due / 100 + Math.random() * 1e9; };
  const sorted = seenItems.sort((a, b) => score(a) - score(b));
  const words = sorted.filter(x => x.kind === 'w').slice(0, 8), sents = sorted.filter(x => x.kind === 's').slice(0, 6);
  return buildMixed(c, words.length ? words : c.words.filter(w => w.u === 0 && w.pk === undefined), sents.length ? sents : c.sents.filter(s => s.u === 0), 6, Math.min(5, Math.max(3, sents.length)), true);
}
const dueCount = c => { const srs = CS(c.id).srs, now = Date.now(); return Object.values(srs).filter(r => r.due <= now).length; };

function buildStory(c, u) {
  const st = c.units[u].story, zh = c.id === 'zh';
  const lines = st.lines.map(x => zh ? { who: x[0], t: x[1], r: x[2], e: x[3] } : { who: x[0], t: x[1], r: null, e: x[2] });
  const again = `<details class="st-again"><summary>Read the story again</summary>${storyLines(c, lines, lines.length)}</details>`;
  const qs = st.q.map(([q, o]) => {
    const opts = shuffle(o);
    return { k: 'mc', title: q, prompt: again, opts: opts.map(x => ({ html: esc(x) })), ans: opts.indexOf(o[0]), sol: esc(o[0]) };
  });
  return [{ k: 'story', title: show(st.title, c), lines, shown: 1, speak: lines[0].t }, ...qs];
}
function buildReading(c, i) {
  const rd = c.readings[i], zh = c.id === 'zh';
  const lines = rd.lines.map(x => zh ? { who: '', t: x[0], r: x[1], e: x[2] } : { who: '', t: x[0], r: null, e: x[1] });
  const again = `<details class="st-again"><summary>Read the text again</summary>${storyLines(c, lines, lines.length, true)}</details>`;
  const qs = rd.q.map(([q, o]) => {
    const opts = shuffle(o);
    return { k: 'mc', title: q, prompt: again, opts: opts.map(x => ({ html: esc(x) })), ans: opts.indexOf(o[0]), sol: esc(o[0]) };
  });
  return [{ k: 'story', read: true, title: show(rd.title, c), lines, shown: lines.length }, ...qs];
}
function buildPack(c, p) {
  const P = c.packs[p], srs = CS(c.id).srs;
  const fresh = P.words.filter(w => !srs[w.id]);
  const seen = P.words.filter(w => srs[w.id]).sort((a, b) => srs[a.id].b - srs[b.id].b || srs[a.id].due - srs[b.id].due);
  let set = [...shuffle(fresh).slice(0, 6), ...seen].slice(0, 8);
  if (set.length < 5) set = [...set, ...shuffle(P.words.filter(w => !set.includes(w)))].slice(0, 5);
  const out = set.map(w => mkWordMC(c, w, !srs[w.id]));
  out.push(mkMatch(c, set));
  shuffle(set).forEach((w, i) => out.push(i % 2 && canType(w) ? mkTypeWord(c, w) : mkWordRev(c, w)));
  return out;
}
const packLearned = (c, P) => P.words.filter(w => (CS(c.id).srs[w.id]?.b | 0) >= 1).length;
// Listening: a unit dialogue ('s' + unit) or a reading text ('r' + index), heard before it is read.
function listenSrc(c, key) {
  const zh = c.id === 'zh', i = +key.slice(1);
  if (key[0] === 's') {
    const st = c.units[i].story;
    return { title: st.title, q: st.q, dlg: true, lines: st.lines.map(x => zh ? { who: x[0], t: x[1], r: x[2], e: x[3] } : { who: x[0], t: x[1], r: null, e: x[2] }) };
  }
  const rd = c.readings[i];
  return { title: rd.title, q: rd.q, dlg: false, lines: rd.lines.map(x => zh ? { who: '', t: x[0], r: x[1], e: x[2] } : { who: '', t: x[0], r: null, e: x[1] }) };
}
const playBtns = () => `<div class="listen-all"><button class="btn primary" data-sayall>${I.speaker}<span>Play</span></button><button class="btn ghost" data-sayall data-slow="1">${I.slow}<span>Slowly</span></button></div>`;
function buildListen(c, key) {
  const L = listenSrc(c, key);
  const text = `<details class="st-again"><summary>Show the text</summary>${storyLines(c, L.lines, L.lines.length, !L.dlg)}</details>`;
  const qs = L.q.map(([q, o]) => {
    const opts = shuffle(o);
    return { k: 'mc', title: q, prompt: playBtns() + text, opts: opts.map(x => ({ html: esc(x) })), ans: opts.indexOf(o[0]), sol: esc(o[0]), ll: L.lines };
  });
  return [{ k: 'story', read: true, listen: true, dlg: L.dlg, title: show(L.title, c), lines: L.lines, shown: L.lines.length, ll: L.lines }, ...qs];
}
const readWords = (c, rd) => rd.lines.reduce((n, x) => n + (c.id === 'zh' ? [...x[0]].filter(ch => /[\u4e00-\u9fff]/.test(ch)).length : x[0].split(/\s+/).length), 0);
function storyLines(c, lines, n, read) {
  const names = [...new Set(lines.map(x => x.who))];
  return `<div class="story${read ? ' reading' : ''}" lang="${c.id}">${lines.slice(0, n).map((x, i) => {
    const r = roman(x.t, x.r, c);
    return `<div class="st-line ${names.indexOf(x.who) % 2 ? 'b' : 'a'} ${i === n - 1 ? 'last' : ''}">
      <button class="say small" data-say="${esc(x.t)}" aria-label="Play this line">${I.speaker}</button>
      <div class="st-body">${x.who ? `<b class="st-who">${esc(x.who)}</b>` : ''}<p class="tgt-line">${hinted({ t: x.t }, c)}</p>${r ? `<small class="rom">${esc(r)}</small>` : ''}<p class="st-en">${esc(x.e)}</p></div>
      <button class="st-tr" data-line aria-pressed="false" aria-label="Show the English translation">EN</button></div>`;
  }).join('')}</div>`;
}
const hasSounds = c => ['fr', 'es', 'pl'].includes(c.id);      // Latin-script courses get a sound guide instead of an alphabet
function buildLetters(c) {
  if (hasSounds(c)) {
    const L = c.letters, out = [], voice = canListen(c);
    for (let i = 0; i < 10; i++) {
      const x = rnd(L);
      if (i % 2 && voice) {
        const others = shuffle(L.filter(y => y[3] !== x[3])).filter((y, k, a) => a.findIndex(z => z[3] === y[3]) === k).slice(0, 3);
        const opts = shuffle([x, ...others]);
        out.push({ k: 'mc', title: 'Which word do you hear?', speak: x[3], auto: true, prompt: `<div class="listen-big"><button class="say big" data-say="${esc(x[3])}" aria-label="Play">${I.speaker}</button><button class="say slow" data-say="${esc(x[3])}" data-slow="1" aria-label="Play slowly">${I.slow}</button></div>`,
          opts: opts.map(y => ({ html: esc(y[3]) })), ans: opts.indexOf(x), sol: `${esc(x[3])} · ${esc(x[4])}` });
      } else {
        const others = shuffle(L.filter(y => y[1] !== x[1] && y[2] !== x[2])).slice(0, 3);
        const opts = shuffle([x, ...others]);
        out.push({ k: 'mc', title: 'How is this spelling pronounced?', speak: x[3], prompt: `<div class="word-prompt"><span class="tgt big">${esc(x[0])}</span><small class="rom">as in ${esc(x[3])} (${esc(x[4])})</small></div>`,
          opts: opts.map(y => ({ html: esc(y[2]) })), ans: opts.indexOf(x), sol: `${esc(x[1])}: ${esc(x[2])}` });
      }
    }
    return out;
  }
  if (c.id === 'zh') {
    return Array.from({ length: 8 }, () => {
      const [chars, pins, means] = rnd(c.tones), k = Math.random() * 4 | 0;
      return { k: 'mc', title: 'Which tone do you hear?', speak: chars[k], auto: true, prompt: `<div class="listen-big"><button class="say big" data-say="${chars[k]}" aria-label="Play">${I.speaker}</button></div>`,
        opts: pins.map(p => ({ html: `<span class="pin">${esc(p)}</span>` })), ans: k, sol: `<span class="pin">${esc(pins[k])}</span> · ${esc(chars[k])} · ${esc(means[k])}` };
    });
  }
  const L = c.letters, label = x => /^[ʺʹ]$/.test(x[1]) ? x[2].split(':')[0] : x[1];
  const out = [];
  for (let i = 0; i < 10; i++) {
    const x = rnd(L);
    if (i % 3 === 2) {
      // read a whole word
      const others = shuffle(L.filter(y => y !== x)).slice(0, 3);
      const opts = shuffle([x, ...others]);
      const tr = y => c.id === 'sr' ? translit(y[3], SR_LAT) : translit(y[3], LAT[c.id]);
      out.push({ k: 'mc', title: 'How do you read this word?', speak: x[3], prompt: `<div class="word-prompt"><span class="tgt big">${esc(x[3])}</span></div>`,
        opts: opts.map(y => ({ html: esc(tr(y)) })), ans: opts.indexOf(x), sol: `${esc(tr(x))} · ${esc(x[4])}` });
    } else {
      const others = shuffle(L.filter(y => y !== x && label(y) !== label(x))).slice(0, 3);
      const opts = shuffle([x, ...others]);
      out.push({ k: 'mc', title: 'What sound does this letter make?', speak: x[3], prompt: `<div class="word-prompt"><span class="tgt big">${x[0]} ${x[0].toLowerCase()}</span></div>`,
        opts: opts.map(y => ({ html: esc(label(y)) })), ans: opts.indexOf(x), sol: `${esc(label(x))}: ${esc(x[2])}` });
    }
  }
  return out;
}

// ================= more ways to learn =================
// Items the learner has met, most overdue and weakest first. Before any lesson, the first unit.
// With fewer than `min` met, it adds unmet items from open lessons, in course order.
function metItems(c, kind, min = 1) {
  const srs = CS(c.id).srs, now = Date.now(), all = kind === 'w' ? c.words : c.sents;
  const met = all.filter(x => srs[x.id] && lessonOpen(c, x.u, x.l));
  const score = x => { const r = srs[x.id]; return (r.due <= now ? 0 : 1e13) + r.b * 1e11 + Math.random() * 1.5e11; };
  met.sort((a, b) => score(a) - score(b));
  if (met.length >= min) return met;
  const fresh = all.filter(x => !srs[x.id] && x.pk === undefined && lessonOpen(c, x.u, x.l));
  const out = [...met, ...fresh].slice(0, Math.max(min, met.length));
  return out.length ? out : shuffle(all.filter(x => x.u === 0 && x.pk === undefined));
}
function solHtml(c, s) {
  const r = roman(s.t, s.r, c);
  return `${esc(show(s.t, c))}${r ? `<small class="rom">${esc(r)}</small>` : ''}`;
}
const listenBig = t => `<div class="listen-big"><button class="say big" data-say="${esc(t)}" aria-label="Play">${I.speaker}</button><button class="say slow" data-say="${esc(t)}" data-slow="1" aria-label="Play slowly">${I.slow}</button></div>`;

// ---- grammar drills
const gFill = (s, a) => (s === '___' ? a : s.replace('___', a)).replace(/ {2,}/g, ' ');
function mkGram(c, d) {
  const zh = c.id === 'zh', [s, opts, en] = d, whole = s === '___';
  const order = shuffle(opts.map((o, i) => i)), right = gFill(s, opts[0]);
  const pinOn = zh && S.settings.roman;
  const rom = whole ? '' : zh ? (pinOn ? d[3] : '') : roman(s, null, c);
  const line = whole ? '' : `<p class="tgt-line gram-line">${esc(show(s, c)).replace('___', '<span class="gap">?</span>')}</p>`;
  return { k: 'mc', title: whole ? 'Which sentence is correct?' : 'Fill in the gap', grid: false, auto: false,
    prompt: `<div class="gram-q">${line}${rom ? `<small class="rom">${esc(rom).replace('___', '?')}</small>` : ''}<p class="muted gram-en">${esc(en)}</p></div>`,
    opts: order.map(i => ({ html: `${esc(show(opts[i], c).trim())}${pinOn ? `<small class="pin">${esc(d[4][i])}</small>` : ''}` })),
    ans: order.indexOf(0), speakAfter: right,
    sol: `${esc(show(right, c))}${pinOn ? `<small class="rom">${esc(gFill(d[3], d[4][0]))}</small>` : ''}` };
}
function buildGrammar(c, id) {
  const G = c.gram.topics;
  if (id === 'all') return pick(G.flatMap(t => t.d), 12).map(d => mkGram(c, d));
  const t = G.find(x => x.id === id);
  return t ? shuffle(t.d).map(d => mkGram(c, d)) : null;
}
// ---- verbs
const frJe = (p, f) => p === 'je' && /^[aeiouéèêh]/i.test(f) ? "j'" : p + ' ';
const pronSay = p => p.split(' / ')[0];
// Polish past forms of person i for [a man, a woman] or, in the plural, [a group with men, any other group]
function plPast(v, i) {
  const [m, f, pl] = v[3], base = m === 'mógł' ? 'mogł' : m, fpl = f.slice(0, -1) + 'y';
  return [[base + 'em', f + 'm'], [base + 'eś', f + 'ś'], [m, f], [pl + 'śmy', fpl + 'śmy'], [pl + 'ście', fpl + 'ście'], [pl, fpl]][i];
}
function pastCell(c, v, i) {
  if (c.id === 'fr') {
    const etre = v[3] === 'être', aux = (etre ? FR_ETRE : FR_AVOIR)[i];
    return frJe(c.gram.pron[i], aux) + aux + ' ' + v[4] + (etre ? ['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'][i] : '');
  }
  if (c.id === 'es') return c.gram.pron[i] + ' ' + v[3][i];
  if (c.id === 'pl') return c.gram.pron[i] + ' ' + plPast(v, i).join(' / ');
  const [m, f, pl] = v[3], form = i < 3 ? `${m} / ${f}` : pl;
  return `${c.gram.pron[i]} ${c.id === 'sr' ? SR_AUX[i] + ' ' : ''}${form}`;
}
function verbTableHtml(c, v) {
  const P = c.gram.pron;
  const rows = P.map((p, i) => {
    const pres = (c.id === 'fr' ? frJe(p, v[2][i]) : p + ' ') + v[2][i], past = pastCell(c, v, i);
    const r1 = roman(pres, null, c), r2 = roman(past, null, c);
    return `<tr><td><button class="say small" data-say="${esc(c.id === 'fr' ? frJe(pronSay(p), v[2][i]) + v[2][i] : pronSay(p) + ' ' + v[2][i])}" aria-label="Play ${esc(pres)}">${I.speaker}</button></td>
      <td>${esc(show(pres, c))}${r1 ? `<small class="rom">${esc(r1)}</small>` : ''}</td><td>${esc(show(past, c))}${r2 ? `<small class="rom">${esc(r2)}</small>` : ''}</td></tr>`;
  }).join('');
  const note = c.id === 'fr' && v[3] === 'être' ? 'This verb forms its past with être, so the participle agrees: add -e for a woman and -s for more than one person.'
    : c.id === 'fr' ? 'The past here is the passé composé: avoir plus the past participle.'
    : c.id === 'es' ? 'The past here is the pretérito, for finished actions. Usted takes the él / ella form, and ustedes takes the ellos / ellas form. Vosotros is used in Spain.'
    : c.id === 'pl' ? 'In the past, the first form is for a man and the second for a woman. In the plural, the first is for a group with at least one man. Pan and pani take the on / ona form.'
    : c.id === 'uk' ? 'In the past, the ending shows gender: usually -в for a man, -ла for a woman, -ли for more than one person and for polite ви.'
    : c.id === 'ru' ? 'In the past, the ending shows gender: -л for a man, -ла for a woman, -ли for more than one person.'
    : 'In the past, the ending shows gender: -о for a man, -ла for a woman, -ли for more than one person.';
  return `<table class="verb-table"><thead><tr><th><span class="sr-only">Listen</span></th><th>Present</th><th>Past</th></tr></thead><tbody>${rows}</tbody></table><p class="muted small">${esc(show(note, c))}</p>`;
}
function mkConj(c, v, i, typed) {
  const form = v[2][i], p = c.gram.pron[i], lead = c.id === 'fr' ? frJe(p, form) : p + ' ';
  const say = (c.id === 'fr' ? frJe(pronSay(p), form) : pronSay(p) + ' ') + form;
  const prompt = `<div class="conj-q"><span class="tgt">${esc(show(lead.trim(), c))}</span><span class="gap">?</span></div><p class="muted center">${esc(show(v[0], c))} · ${esc(v[1])} · present tense</p>`;
  const sol = esc(show(lead + form, c));
  if (typed) return { k: 'write', mode: 'conj', title: 'Type the right form', prompt, answers: [form], sol, speakAfter: say };
  const opts = shuffle([form, ...pick([...new Set(v[2].filter(f => f !== form))], 3)]);
  return { k: 'mc', title: 'Choose the right form', prompt, opts: opts.map(o => ({ html: esc(show(o, c)) })), ans: opts.indexOf(form), sol, speakAfter: say };
}
const TYPES_PAST = ['es', 'pl', 'uk'];   // courses whose verb practice also types past forms
function mkPast(c, v, typed) {
  const g = Math.random() * 3 | 0, i = g === 2 ? 5 : 2;
  let pron, right, wrong;
  if (TYPES_PAST.includes(c.id)) {
    if (c.id === 'uk') {
      pron = ['він', 'вона', 'вони'][g]; right = v[3][g];
      wrong = v[3].filter(f => f !== right);
    } else if (c.id === 'es') {
      const k = Math.random() * 6 | 0;
      pron = c.gram.pron[k]; right = v[3][k];
      wrong = shuffle([...v[3], v[2][k]].filter(f => f !== right));
    } else {
      const k = Math.random() * 4 | 0, forms = [...plPast(v, 2), ...plPast(v, 5)];
      pron = ['on', 'ona', 'oni', 'one'][k]; right = forms[k];
      wrong = forms.filter(f => f !== right);
    }
    if (typed) return { k: 'write', mode: 'conj', title: 'Type the past form',
      prompt: `<div class="conj-q"><span class="tgt">${esc(pron)}</span><span class="gap">?</span></div><p class="muted center">${esc(v[0])} · ${esc(v[1])} · past tense</p>`,
      answers: [right], sol: esc(pron + ' ' + right), speakAfter: pronSay(pron) + ' ' + right };
  } else if (c.id === 'fr') {
    pron = ['il', 'elle', 'ils'][g];
    const etre = v[3] === 'être', aux = (etre ? FR_ETRE : FR_AVOIR)[i], auxW = (etre ? FR_AVOIR : FR_ETRE)[i];
    right = `${aux} ${v[4]}${etre ? ['', 'e', 's'][g] : ''}`;
    wrong = [`${auxW} ${v[4]}`, `${aux} ${v[0]}`, ...(etre && g ? [`${aux} ${v[4]}`] : [])];
  } else {
    pron = ['он', 'она', 'они'][g];
    const aux = c.id === 'sr' ? (g === 2 ? 'су ' : 'је ') : '';
    right = aux + v[3][g];
    wrong = [0, 1, 2].filter(k => k !== g).map(k => aux + v[3][k]);
  }
  const opts = shuffle([right, ...[...new Set(wrong)].filter(x => x !== right).slice(0, 3)]);
  return { k: 'mc', title: 'Past tense: choose the right form',
    prompt: `<div class="conj-q"><span class="tgt">${esc(show(pron, c))}</span><span class="gap">?</span></div><p class="muted center">${esc(show(v[0], c))} · ${esc(v[1])} · past tense</p>`,
    opts: opts.map(o => ({ html: esc(show(o, c)) })), ans: opts.indexOf(right), sol: esc(show(pron + ' ' + right, c)), speakAfter: pron + ' ' + right };
}
function buildConj(c, vi) {
  const vs = c.gram.verbs;
  if (!vs.length) return null;
  return Array.from({ length: 10 }, (_, k) => {
    const v = vi != null ? vs[vi] : rnd(vs);
    return k % 3 === 2 ? mkPast(c, v, TYPES_PAST.includes(c.id) && k > 2) : mkConj(c, v, Math.random() * 6 | 0, k % 3 === 1);
  });
}
// ---- writing in the target language
function mkWrite(c, s, mode) {
  if (mode === 'dict' && !canListen(c)) mode = 'tr';
  const answers = [s.t, ...s.alts.map(a => a.join(c.id === 'zh' ? '' : ' '))];
  return mode === 'dict'
    ? { k: 'write', mode, title: 'Type what you hear', item: s, speak: s.t, answers, sol: solHtml(c, s), meaning: s.e }
    : { k: 'write', mode, title: `Write this in ${c.name}`, item: s, speakAfter: s.t, answers: [...answers, ...s.also], prompt: `<div class="sent-prompt en"><p>${esc(s.e)}</p></div>`, sol: solHtml(c, s) };
}
const buildWriting = c => metItems(c, 's', 8).slice(0, 8).map((s, i) => mkWrite(c, s, i % 2 ? 'tr' : 'dict'));
const bare = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/dj/g, 'd').replace(/ł/g, 'l');
// Every form of the target language that appears in the course. A wrong ending or a different word is a mistake, not a typo.
const formSets = {};
function knownForms(c) {
  if (formSets[c.id]) return formSets[c.id];
  const set = formSets[c.id] = new Set();
  const add = t => { const l = looseT(c, t); [l, String(t).toLowerCase()].forEach(v => looseWords(c, v).forEach(w => set.add(w))); };
  c.words.forEach(w => add(w.t)); c.sents.forEach(x => add(x.t)); Object.keys(c.gloss).forEach(add);
  c.units.forEach(U => U.story?.lines.forEach(x => add(x[1]))); (c.readings || []).forEach(rd => rd.lines.forEach(x => add(x[0])));
  c.gram.verbs.forEach(v => [v[0], v[2], v[3], v[4]].flat().forEach(f => f && add(f)));
  c.gram.topics.forEach(t => t.d.forEach(d => d[1].forEach(add)));
  return set;
}
const looseWords = (c, t) => bare(looseT(c, c.id === 'ru' ? translit(t, RU_LAT) : t)).split(' ').filter(Boolean);
// The same forms in Latin letters, for Ukrainian typed without a Cyrillic keyboard.
const latinSets = {};
const latinForms = (c, plain) => latinSets[c.id] ||= new Set([...knownForms(c)].map(w => plain(translit(w, UK_LAT))));
// Compares word by word. A slip is one letter in a word of 4+ letters that doesn't make another known form; a missing space is fine too.
function nearWords(A, B, known) {
  if (A.length !== B.length) return A.join('') === B.join('');
  let slips = 0;
  for (let i = 0; i < A.length; i++) {
    if (A[i] === B[i]) continue;
    if (B[i].length < 4 || lev(A[i], B[i]) > 1 || known(A[i])) return false;
    slips++;
  }
  return slips <= 2;
}
const nearT = (c, typed, want) => nearWords(looseWords(c, typed), looseWords(c, want), w => knownForms(c).has(w));
// Which subject a Spanish verb form goes with, as places in c.gram.pron: soy → 0, leo → 0, come → 2. Empty when the course can't tell.
let esPersons;
function esPerson(c, form) {
  if (!esPersons) {
    esPersons = {};
    const add = (f, i) => (esPersons[f] ||= new Set()).add(i);
    c.gram.verbs.forEach(v => [v[2], v[3]].forEach(forms => forms.forEach(add)));
    const ends = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
    [...Object.keys(c.gloss), ...c.words.map(w => w.t.toLowerCase())].forEach(w => {
      const m = w.match(/^([^ ]{2,})(ar|er|ir)$/);
      if (m) ends[m[2]].forEach((e, i) => add(m[1] + e, i));
    });
  }
  return esPersons[form] || new Set();
}
function looseT(c, t, keepSubject) {
  t = String(t).normalize('NFC').replace(/\|/g, '').toLowerCase().replace(/[’`]/g, "'").replace(PUNCT, ' ').replace(/-/g, ' ').replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ').trim();
  if (c.id === 'ru') t = t.replace(/ё/g, 'е');
  if (c.id === 'sr') t = translit(t, SR_LAT);
  // yo, tú, nosotros and usted are optional in Spanish, unless the verb clearly belongs to someone else: tú soy
  if (c.id === 'es' && !keepSubject) {
    const person = { yo: 0, tú: 1, usted: 2, nosotros: 3, nosotras: 3, ustedes: 5 };
    t = t.replace(/(^| )(yo|tú|nosotros|nosotras|usted|ustedes) (?=(?:no )?(?:(?:me|te|se|nos|lo|la|los|las|le|les) )*([^ ]+))/g,
      (match, space, subject, verb) => { const p = esPerson(c, verb); return !p.size || p.has(person[subject]) ? space : match; });
  }
  // Polish subjects ja, ty, my and wy are optional
  if (c.id === 'pl') { const u = t.replace(/(^| )(ja|ty|my|wy)(?= )/g, '$1').replace(/\s+/g, ' ').trim(); if (u) t = u; }
  // я, ти, ми and ви can go too, and small Ukrainian words change shape with their neighbours: у/в, і/й, з/із/зі, вчора/учора, йти/іти
  if (c.id === 'uk') {
    t = t.replace(/(^| )(?:із|зі)(?= )/g, '$1з').replace(/(^| )в(?= |[бвгґджзйклмнпрстфхцчшщ])/g, '$1у').replace(/(^| )й(?= |[дтш])/g, '$1і');
    const u = t.replace(/(^| )(я|ти|ми|ви)(?= )/g, '$1').replace(/\s+/g, ' ').trim(); if (u) t = u;
  }
  return t;
}
// ї typed as і is a slip (Украіна), unless it makes another word of the course: іду (I walk) is not їду (I ride)
const yiForms = {};
function yiWords(c) {
  if (yiForms.cyr) return yiForms;
  const set = yiForms.cyr = new Set(), add = t => looseT(c, t).split(' ').forEach(w => set.add(w));
  c.words.forEach(w => add(w.t)); c.sents.forEach(x => add(x.t)); Object.keys(c.gloss).forEach(add);
  c.gram.verbs.forEach(v => [v[0], v[2], v[3]].flat().forEach(f => f && add(f)));
  return yiForms;
}
function yiSwap(typed, want, known) {
  const T = typed.split(' '), W = want.split(' '), flat = w => w.replace(/[їi]/g, 'і');
  if (T.length !== W.length) return typed.split('ї').length !== want.split('ї').length;
  return T.some((w, i) => w !== W[i] && flat(w) === flat(W[i]) && known.has(w));
}
function checkTarget(c, text, answers, item, strict) {
  if (c.id === 'zh') {
    const strip = t => String(t).replace(/\|/g, '').replace(PUNCT, '').replace(/\s+/g, '');
    if (/[㐀-鿿]/.test(text)) {
      const A = answers.map(strip), t = strip(text);
      if (A.includes(t)) return { ok: true };
      // he, she and it sound the same, so dictation can't tell them apart; otherwise only a small particle may be missing or extra
      const he = x => x.replace(/[她它]/g, '他'), small = x => x.replace(/[的了儿]/g, '');
      const k = A.findIndex(a => (item?.heard && he(a) === he(t)) || (a.length >= 6 && lev(a, t) <= 1 && small(a) === small(t)));
      return k >= 0 ? { ok: true, typo: show(answers[k], c) } : { ok: false };
    }
    if (!item?.pins) return { ok: false };
    const pz = t => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/v/g, 'u').replace(/[^a-z]/g, '');
    const want = item.pins.join(' ');
    if (pz(text) !== pz(want)) return { ok: false };
    // The letters match, so compare the tones vowel group by vowel group: xué and xue2, shèng and sheng4.
    // The groups come from the answer, because typed pinyin may leave out spaces and apostrophes: nǚér.
    const groups = [];
    want.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[aeiou]+|[^aeiou]/g, x => {
      if (/[aeiou]/.test(x)) { const g = (groups.at(-1) ?? 0) + 1; for (const _ of x) groups.push(g); }
      else if (/[a-z]/.test(x)) groups.push(groups.at(-1) ?? 0);
      return x;
    });
    const tones = t => {
      const out = {}; let n = 0, g = 0;
      for (const ch of t.toLowerCase().normalize('NFD')) {
        const k = '\u0304\u0301\u030c\u0300'.indexOf(ch);
        if (/[a-z]/.test(ch)) g = groups[n++];
        else if (k >= 0 || /[1-46-9]/.test(ch)) out[g] = (out[g] || '') + (k >= 0 ? k + 1 : ch);
      }
      return JSON.stringify(out);
    };
    const toned = /[0-9\u0304\u0301\u030c\u0300]/.test(text.normalize('NFD'));
    if (toned && tones(text) !== tones(want)) return { ok: true, note: 'Check the tones:', fix: want };
    return toned ? { ok: true } : { ok: true, note: 'Correct. With tones it is', fix: want };
  }
  const t = looseT(c, text), A = answers.map(a => looseT(c, a));
  if (A.includes(t)) return { ok: true };
  if (c.id === 'ru' && !/[а-я]/.test(t)) {
    const lat = A.map(a => bare(translit(a, RU_LAT)));
    if (lat.some(a => a === bare(t)) || (!strict && A.some(a => nearT(c, t, a)))) return { ok: true, note: 'Accepted. Next time try the Cyrillic keys below the box:', fix: answers[0] };
  }
  if (c.id === 'uk' && !/[а-яіїєґ]/.test(t)) {
    // Keep word-initial yi (ї) distinct from i (і), even in relaxed spelling.
    const plain = s => bare(s).replace(/(^| )yi/g, '$1ї').replace(/[ʹ']/g, '').replace(/y/g, 'i').replace(/ii/g, 'i');
    const raw = plain(t).replace(/(^| )(?:iz|zi)(?= )/g, '$1z').replace(/(^| )v(?= |[bcdfghjklmnpqrstvwxz])/g, '$1u'), me = raw.replace(/(^| )(ia|ti|mi|vi)(?= )/g, '$1').replace(/\s+/g, ' ').trim() || raw;   // spellings vary: Kyiv, yisty, ia or ya
    const known = yiWords(c).lat ||= new Set([...yiWords(c).cyr].map(w => plain(translit(w, UK_LAT)))), noYi = x => x.replace(/ї/g, 'i').split(' ');
    if (me && A.some(a => { const w = plain(translit(a, UK_LAT)); return w === me || (!strict && !yiSwap(me, w, known) && nearWords(noYi(me), noYi(w), x => latinForms(c, plain).has(x))); })) return { ok: true, note: 'Accepted. Next time try the Cyrillic keys below the box:', fix: answers[0] };
  }
  if (strict && TYPES_PAST.includes(c.id)) return { ok: false };   // verb forms need their exact letters here: esta is not está, pije is not piję, їм is not ім
  const comparable = a => c.id !== 'uk' || !yiSwap(t, a, yiWords(c).cyr);
  const whole = x => bare(looseT(c, x, true));   // tú hermano for tu hermano is an accent slip, not a subject
  const m = A.findIndex((a, i) => comparable(a) && (bare(a) === bare(t) || (c.id === 'es' && whole(answers[i]) === whole(text))));
  if (m >= 0) return { ok: true, note: hasSounds(c) ? 'Watch the accents:' : 'Watch the letters:', fix: show(answers[m], c) };
  const k = strict ? -1 : A.findIndex(a => comparable(a) && nearT(c, t, a));   // verb forms must be exact: one letter is the point
  return k >= 0 ? { ok: true, typo: show(answers[k], c) } : { ok: false };
}
const KEYS = {
  ru: 'а б в г д е ё ж з и й к л м н о п р с т у ф х ц ч ш щ ъ ы ь э ю я'.split(' '),
  srC: 'а б в г д ђ е ж з и ј к л љ м н њ о п р с т ћ у ф х ц ч џ ш'.split(' '),
  srL: 'č ć ž š đ'.split(' '),
  fr: 'é è ê à â ç ù û î ï ô ë œ'.split(' '),
  es: 'á é í ó ú ü ñ ¿ ¡'.split(' '),
  pl: 'ą ć ę ł ń ó ś ź ż'.split(' '),
  uk: "а б в г ґ д е є ж з и і ї й к л м н о п р с т у ф х ц ч ш щ ь ю я '".split(' '),
};
function writeKeys(c) {
  const k = c.id === 'ru' ? KEYS.ru : c.id === 'fr' ? KEYS.fr : c.id === 'es' ? KEYS.es : c.id === 'pl' ? KEYS.pl : c.id === 'uk' ? KEYS.uk : c.id === 'sr' ? (S.settings.srLatin ? KEYS.srL : KEYS.srC) : null;
  if (!k) return '<p class="muted small center">Type Chinese characters, or pinyin with or without tone marks.</p>';
  return `<div class="keys" role="group" aria-label="Special letters">${k.map(x => `<button class="key" data-key="${x}" lang="${c.id}">${x}</button>`).join('')}</div>${c.id === 'sr' ? '<p class="muted small center">Cyrillic or Latin both count.</p>' : ''}`;
}
// ---- speaking
const SRec = window.SpeechRecognition || window.webkitSpeechRecognition;
const REC_LANG = { sr: 'sr-RS', ru: 'ru-RU', zh: 'zh-CN', fr: 'fr-FR', es: 'es-MX', pl: 'pl-PL', uk: 'uk-UA' };
const mkSpeak = (c, s) => ({ k: 'speak', title: 'Say this out loud', item: s, speak: s.t, prompt: `${sentPrompt(c, s)}<p class="muted center">${esc(s.e)}</p>`, sol: solHtml(c, s) });
let recog = null, mediaRec = null, recStream = null;
function stopMic() {
  try { recog?.abort(); } catch (e) { /* ignore */ }
  recog = null;
  try { if (mediaRec && mediaRec.state !== 'inactive') mediaRec.stop(); } catch (e) { /* ignore */ }
  recStream?.getTracks().forEach(t => t.stop()); recStream = null;
}
function setSp(e, sp, msg) {
  e.sp = sp; if (msg != null) e.msg = msg;
  if (sess && sess.cur === e && sess.state === 'answer') { $('#sx-body').innerHTML = renderBody(e, sess.c); drawFoot(); }
}
function micTap() {
  const e = sess.cur, c = sess.c;
  if (sess.state !== 'answer') return;
  if (e.sp === 'rec') { stopMic(); return; }
  try { speechSynthesis.cancel(); } catch (err) { /* ignore */ }
  if (S.settings.speechRec && SRec) return startRecog(e, c);
  return startRecord(e);
}
function startRecog(e, c) {
  const r = new SRec(); recog = r;
  let got = false;
  r.lang = REC_LANG[c.id]; r.interimResults = false; r.maxAlternatives = 5;
  r.onresult = ev => { got = true; const alts = [...ev.results[0]].map(a => a.transcript); recog = null; judgeSpeech(e, c, alts); };
  r.onerror = ev => {
    if (got) return;
    recog = null;
    setSp(e, 'idle', ev.error === 'aborted' ? 'Tap the microphone to try again.' : /not-allowed/.test(ev.error) ? 'Microphone access was blocked. Allow it in your browser, or turn off automatic checking in Settings to record yourself instead.'
      : ev.error === 'no-speech' ? 'I didn’t hear anything. Tap the microphone and try again.' : 'Speech recognition isn’t working right now. Try again, or turn it off in Settings.');
  };
  r.onend = () => { if (!got && e.sp === 'rec') { recog = null; setSp(e, 'idle', 'I didn’t catch that. Tap the microphone and try again.'); } };
  try { r.start(); setSp(e, 'rec', 'Listening… say the sentence.'); } catch (err) { recog = null; setSp(e, 'idle', 'Speech recognition couldn’t start. Turn it off in Settings to record yourself instead.'); }
}
function judgeSpeech(e, c, alts) {
  if (!sess || sess.cur !== e || sess.state !== 'answer') return;
  const norm = t => c.id === 'zh' ? String(t).replace(/\|/g, '').replace(PUNCT, '').replace(/\s+/g, '') : bare(looseT(c, t)).replace(/'/g, '');
  const targets = [e.item.t, ...e.item.alts.map(a => a.join(c.id === 'zh' ? '' : ' '))].map(norm);
  const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
  const best = Math.max(...alts.flatMap(a => targets.map(t => sim(norm(a), t))));
  result(best >= (c.id === 'zh' ? 0.75 : 0.8), { heard: alts[0], title: best >= 0.95 ? 'Perfect!' : null });
}
async function startRecord(e) {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return setSp(e, 'nomic', 'Recording isn’t available here. Say the sentence out loud, play the original, and judge for yourself.');
  setSp(e, 'wait', 'Waiting for the microphone… allow access to record yourself.');
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!sess || sess.cur !== e) { st.getTracks().forEach(t => t.stop()); return; }
    recStream = st;
    const chunks = [], mr = new MediaRecorder(st);
    mediaRec = mr;
    mr.ondataavailable = ev => { if (ev.data.size) chunks.push(ev.data); };
    mr.onstop = () => {
      clearTimeout(e.recT); recStream?.getTracks().forEach(t => t.stop()); recStream = null; mediaRec = null;
      if (e.recUrl) URL.revokeObjectURL(e.recUrl);
      e.recUrl = chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })) : null;
      setSp(e, 'done', 'Play your recording and the original. Did you say it right?');
    };
    mr.start();
    setSp(e, 'rec', 'Recording… tap the microphone again to stop.');
    e.recT = setTimeout(() => { if (mr.state === 'recording') mr.stop(); }, 12000);
  } catch (err) {
    setSp(e, 'nomic', 'No microphone is available. Say the sentence out loud, play the original, and judge for yourself.');
  }
}
// ---- handwriting
function mkDraw(c, w, guide) {
  return { k: 'draw', title: guide ? 'Trace it' : 'Now write it from memory', item: w, speak: w.t, guide, glyph: show(w.t, c) };
}
function buildDraw(c) {
  const ok = w => c.id === 'zh' ? [...w.t].length <= 3 : w.t.length <= 10 && !/\s/.test(w.t);
  return metItems(c, 'w', 10).filter(ok).slice(0, 5).flatMap(w => [mkDraw(c, w, true), mkDraw(c, w, false)]);
}
function setupDraw(e) {
  const pad = $('#dp'), gd = $('#dg');
  if (!pad) return;
  const wrap = pad.parentElement, W = wrap.clientWidth, H = wrap.clientHeight, dpr = window.devicePixelRatio || 1;
  [pad, gd].forEach(cv => { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); });
  const ink = getComputedStyle(pad.parentElement).color || '#222', line = ink;   // resolved colour, so light-dark() themes work
  const g = gd.getContext('2d'), zh = sess.c.id === 'zh', chars = [...e.glyph];
  g.strokeStyle = line; g.lineWidth = 1.5; g.globalAlpha = 0.22;
  if (zh) {
    const cw = W / chars.length;
    chars.forEach((ch, i) => {
      const x = i * cw;
      g.setLineDash([]); g.strokeRect(x + 1, 1, cw - 2, H - 2);
      g.setLineDash([6, 6]); g.beginPath(); g.moveTo(x, H / 2); g.lineTo(x + cw, H / 2); g.moveTo(x + cw / 2, 0); g.lineTo(x + cw / 2, H);
      g.moveTo(x, 0); g.lineTo(x + cw, H); g.moveTo(x + cw, 0); g.lineTo(x, H); g.stroke();
    });
    g.setLineDash([]); g.globalAlpha = 1;
    if (e.guide || e.peek || e.rev) {
      g.fillStyle = ink; g.globalAlpha = e.rev && !e.guide && !e.peek ? 0.35 : 0.16; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `${Math.floor(Math.min(cw, H) * 0.8)}px "Kaiti SC", STKaiti, KaiTi, "Songti SC", "Noto Serif SC", serif`;
      chars.forEach((ch, i) => g.fillText(ch, i * cw + cw / 2, H / 2 + 2));
      g.globalAlpha = 1;
    }
  } else {
    const base = H * 0.72, xh = H * 0.42;
    g.beginPath(); g.moveTo(0, base); g.lineTo(W, base); g.stroke();
    g.setLineDash([6, 6]); g.beginPath(); g.moveTo(0, base - xh * 0.62); g.lineTo(W, base - xh * 0.62); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    if (e.guide || e.peek || e.rev) {
      g.fillStyle = ink; g.globalAlpha = e.rev && !e.guide && !e.peek ? 0.35 : 0.16; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      let size = H * 0.6; g.font = `${size}px Rubik, system-ui, sans-serif`;
      const wd = g.measureText(e.glyph).width; if (wd > W * 0.92) { size *= W * 0.92 / wd; g.font = `${size}px Rubik, system-ui, sans-serif`; }
      g.fillText(e.glyph, W / 2, base); g.globalAlpha = 1;
    }
  }
  const p = pad.getContext('2d');
  const drawAll = () => {
    p.clearRect(0, 0, W, H); p.strokeStyle = ink; p.lineCap = 'round'; p.lineJoin = 'round';
    p.lineWidth = zh ? Math.max(5, Math.min(W / chars.length, H) / 26) : 5;
    for (const st of e.strokes) { p.beginPath(); st.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); if (st.length === 1) p.lineTo(st[0][0] + 0.1, st[0][1]); p.stroke(); }
  };
  drawAll();
  let cur = null;
  const pt = ev => { const r = pad.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  pad.onpointerdown = ev => { if (!sess || sess.state !== 'answer' || e.rev) return; ev.preventDefault(); pad.setPointerCapture?.(ev.pointerId); cur = [pt(ev)]; e.strokes.push(cur); drawAll(); };
  pad.onpointermove = ev => { if (!cur) return; cur.push(pt(ev)); drawAll(); };
  pad.onpointerup = pad.onpointercancel = () => { if (!cur) return; cur = null; const b = $('#sx-check'); if (b) b.disabled = false; };
}
// ---- flashcards
const mkCard = (c, w, dir) => ({ k: 'card', dir, item: w, title: dir === 'tgt' ? 'Do you remember what this means?' : `How do you say this in ${c.name}?`, speak: dir === 'tgt' ? w.t : null });
const buildCards = c => metItems(c, 'w', 10).slice(0, 12).map((w, i) => mkCard(c, w, i % 2 ? 'en' : 'tgt'));
function rateCard(q) {
  const e = sess.cur, c = sess.c;
  sess.answered++;
  if (q === 0) {
    srsMark(c, e.item, false); sess.mistakes++; sess.combo = 0; e.tries++;
    if (e.tries < 2) sess.queue.push(Object.assign({}, e, { flip: false })); else sess.done.add(e.uid);
  } else {
    srsMark(c, e.item, true);
    if (q === 2) { const r = CS(c.id).srs[e.item.id]; r.b = Math.min(6, r.b + 1); r.due = Date.now() + INT[r.b] * DAY; }
    if (e.tries === 0) sess.rightFirst++;
    sess.combo++; sess.done.add(e.uid);
  }
  save(); nextEx();
}
// ---- conversations: play one part of a unit dialogue
function buildRoleplay(c, u) {
  const zh = c.id === 'zh', mk = x => zh ? { who: x[0], t: x[1], r: x[2], e: x[3] } : { who: x[0], t: x[1], r: null, e: x[2] };
  const lines = c.units[u].story.lines.map(mk), names = [...new Set(lines.map(x => x.who))], me = names[1] || names[0];
  const allLines = c.units.flatMap(U => U.story ? U.story.lines.map(mk) : []), pinOf = {};
  allLines.forEach(x => { pinOf[x.t] = x.r; });
  const out = [];
  lines.forEach((ln, i) => {
    if (ln.who !== me) return;
    const same = shuffle(lines.filter(x => x.t !== ln.t).map(x => x.t)), other = shuffle(allLines.filter(x => x.t !== ln.t).map(x => x.t));
    const opts = shuffle([ln.t, ...[...new Set([...same, ...other])].slice(0, 2)]);
    const hist = lines.slice(Math.max(0, i - 3), i), last = hist[hist.length - 1];
    const rom = t => zh ? (S.settings.roman && pinOf[t] ? pinOf[t].replace(/\|/g, ' ') : '') : roman(t, null, c);
    out.push({ k: 'mc', title: `You are ${me}. What do you say?`, auto: true, speak: last && last.who !== me ? last.t : null,
      prompt: `${hist.length ? storyLines(c, hist, hist.length) : `<p class="muted">You start the conversation.</p>`}<details class="rp-hint"><summary>Hint</summary><p>${esc(ln.e)}</p></details>`,
      opts: opts.map(t => ({ html: `<span>${esc(show(t, c))}</span>${rom(t) ? `<small class="rom">${esc(rom(t))}</small>` : ''}` })),
      ans: opts.indexOf(ln.t), sol: solHtml(c, ln), speakAfter: ln.t, meaning: ln.e });
  });
  return out;
}
// ---- audio lessons: hear English, answer out loud, hear the answer (graduated interval recall)
const canAudio = c => hasVoice(c) && !!enVoice();
function audioPlan(c) {
  const short = s => c.id === 'zh' ? show(s.t, c).length <= 10 : s.toks.length <= 6;
  const pool = metItems(c, 's', 10).slice(0, 30);
  let items = pool.filter(short);
  if (items.length < 6) items = pool;
  items = items.slice(0, 8);
  const tl = [], place = (p, st) => { while (tl[p]) p++; tl[p] = st; };
  let pos = 0;
  items.forEach(it => { while (tl[pos]) pos++; tl[pos] = { t: 'intro', it }; [2, 5, 11].forEach(gap => place(pos + gap, { t: 'recall', it })); pos++; });
  return { items, steps: tl.filter(Boolean) };
}
let au = null;
const AB = { abort: true };
function sayP(text, v, rate, c) {
  return new Promise(res => {
    if (!v) return res();
    const t = sayText(text, c, v);
    let done = false;
    const fin = () => { if (!done) { done = true; clearTimeout(tm); res(); } };
    const tm = setTimeout(fin, 2500 + t.length * 160);
    try {
      const u = new SpeechSynthesisUtterance(t);
      u.voice = v; u.lang = v.lang; u.rate = rate; u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
    } catch (e) { fin(); }
  });
}
const pauseFor = (c, it) => Math.min(8000, 1800 + show(it.t, c).length * (c.id === 'zh' ? 380 : 75));
function startAudio() {
  const c = C();
  if (!canAudio(c)) { toast(`Audio lessons need ${hasVoice(c) ? 'an English' : `a ${c.name}`} voice. See Settings › Audio.`); return; }
  const plan = audioPlan(c), n = plan.steps.length;
  sess = { kind: 'audio', o: {}, c, queue: [], total: n, done: new Set(), mistakes: 0, answered: n, rightFirst: n, combo: 0, best: 0,
    start: Date.now(), marked: new Set(), costsHearts: false, lives: null, state: 'audio', cur: null };
  au = { c, steps: plan.steps, i: 0, tok: 0, timers: [], paused: false, showText: false, reveal: false, phase: '' };
  closeSheet();
  document.body.classList.add('in-session');
  $('#sess').hidden = false;
  $('#sess').innerHTML = `
    <div class="sx-top"><button class="icon-btn" id="sx-quit" aria-label="End the audio lesson">${I.x}</button>
      <div class="bar" role="progressbar" aria-label="Audio lesson progress" aria-valuemin="0" aria-valuemax="100" id="au-bar"><i id="au-fill"></i></div><span class="au-count" id="au-count"></span></div>
    <div class="sx-main"><div class="sx-inner au">
      <span class="au-ic">${I.headphones}</span>
      <h2 class="sx-title">Audio lesson</h2>
      <p class="au-phase" id="au-phase" aria-live="polite"></p>
      <div class="au-text" id="au-text"></div>
      <div class="au-ctrl"><button class="icon-btn big" id="au-replay" aria-label="Repeat this step">${I.replay}</button><button class="au-play" id="au-play" aria-label="Pause">${I.pause}</button><button class="icon-btn big" id="au-skip" aria-label="Skip this step">${I.skip}</button></div>
      <label class="au-show"><input type="checkbox" class="switch" id="au-showtext"><span>Show the words</span></label>
      <p class="muted small center">Hear a phrase in English, say it out loud in ${esc(c.name)} during the pause, then hear the right answer. Phrases come back at growing intervals so they stick. You can do it hands-free; space pauses.</p>
    </div></div>`;
  auUI(); runAudio();
}
function auUI() {
  if (!au || !$('#au-fill')) return;
  const n = au.steps.length, st = au.steps[Math.min(au.i, n - 1)], c = au.c, it = st.it, r = roman(it.t, it.r, c);
  $('#au-fill').style.width = Math.round(au.i / n * 100) + '%';
  $('#au-bar').setAttribute('aria-valuenow', Math.round(au.i / n * 100));
  $('#au-count').textContent = `${Math.min(au.i + 1, n)} / ${n}`;
  $('#au-phase').textContent = au.paused ? 'Paused' : au.phase;
  $('#au-play').innerHTML = au.paused ? I.play : I.pause;
  $('#au-play').setAttribute('aria-label', au.paused ? 'Play' : 'Pause');
  $('#au-text').innerHTML = au.showText ? `<p class="au-en">${esc(it.e)}</p>${au.reveal ? `<p class="tgt-line">${esc(show(it.t, c))}</p>${r ? `<small class="rom">${esc(r)}</small>` : ''}` : '<p class="muted">…</p>'}` : '';
}
function auStop() { if (!au) return; au.tok++; au.timers.forEach(clearTimeout); au.timers = []; try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
function auPause() { if (!au) return; auStop(); au.paused = true; auUI(); }
async function runAudio() {
  if (!au) return;
  auStop();
  const tok = ++au.tok, a = au, c = a.c;
  a.paused = false;
  const chk = () => { if (au !== a || tok !== a.tok) throw AB; };
  const wait = ms => new Promise(res => { a.timers.push(setTimeout(res, ms)); }).then(chk);
  const en = t => sayP(t, enVoice(), 0.95, null).then(chk);
  const tg = (t, slow) => sayP(t, voiceFor(c), slow ? 0.6 : S.settings.rate, c).then(chk);
  const phase = (p, rev) => { a.phase = p; a.reveal = rev; auUI(); };
  try {
    while (a.i < a.steps.length) {
      const st = a.steps[a.i], it = st.it, gap = pauseFor(c, it);
      if (st.t === 'intro') {
        phase('Listen', true);
        await en(`Here's how to say: ${it.e}`); await wait(350);
        await tg(it.t); await wait(800); await tg(it.t, true); await wait(400);
        phase('Your turn: repeat it out loud', true); await en('Repeat.'); await wait(gap);
        phase('Listen again', true); await tg(it.t); await wait(900);
      } else {
        phase('How do you say it?', false);
        await en(rnd(['How do you say: ', 'Now say: ', 'Try to say: ']) + it.e);
        phase('Your turn: answer out loud', false); await wait(Math.round(gap * 1.3));
        phase('Check yourself', true); await tg(it.t); await wait(600); await tg(it.t); await wait(900);
      }
      a.i++; auUI();
    }
    au = null; finish();
  } catch (err) { if (err !== AB) throw err; }
}

// ================= session =================
let sess = null;
function startSession(kind, o = {}) {
  const c = C();
  let list;
  if (kind === 'lesson') list = buildLesson(c, o.u, o.l);
  else if (kind === 'checkpoint') { const U = c.units[o.u]; list = buildMixed(c, U.lessons.flatMap(L => L.words), U.lessons.flatMap(L => L.sents), 5, 8, true); }
  else if (kind === 'jump') { const us = c.units.slice(0, o.u); list = buildMixed(c, us.flatMap(U => U.lessons.flatMap(L => L.words)), us.flatMap(U => U.lessons.flatMap(L => L.sents)), 5, 9, true); }
  else if (kind === 'practice') { list = buildPractice(c); if (!list) { toast('Finish a lesson first, then practice what you learned.'); return; } }
  else if (kind === 'letters') list = buildLetters(c);
  else if (kind === 'story') list = buildStory(c, o.u);
  else if (kind === 'reading') list = buildReading(c, o.i);
  else if (kind === 'pack') list = buildPack(c, o.p);
  else if (kind === 'listen') list = buildListen(c, o.key);
  else if (kind === 'grammar') list = buildGrammar(c, o.id);
  else if (kind === 'conj') list = buildConj(c, o.v);
  else if (kind === 'writing') list = buildWriting(c);
  else if (kind === 'speaking') list = metItems(c, 's', 8).slice(0, 14).sort((a, b) => a.t.length - b.t.length).slice(0, 8).map(s => mkSpeak(c, s));
  else if (kind === 'draw') list = buildDraw(c);
  else if (kind === 'cards') list = buildCards(c);
  else if (kind === 'roleplay') list = buildRoleplay(c, o.u);
  if (!list || !list.length) return;
  const costsHearts = (kind === 'lesson' || kind === 'checkpoint') && !S.settings.unlimited;
  if (costsHearts && hearts() <= 0) { openHeartsSheet(); return; }
  list.forEach((e, i) => { e.uid = i; e.tries = 0; });
  sess = { kind, o, c, queue: list, total: list.length, done: new Set(), mistakes: 0, answered: 0, rightFirst: 0, combo: 0, best: 0,
    start: Date.now(), marked: new Set(), costsHearts, lives: kind === 'jump' ? 3 : null, state: 'answer', cur: null };
  closeSheet();
  document.body.classList.add('in-session');
  $('#sess').hidden = false;
  nextEx();
}
function nextEx() {
  if (!sess.queue.length) return finish();
  stopMic();
  if (sess.cur?.recUrl) { URL.revokeObjectURL(sess.cur.recUrl); sess.cur.recUrl = null; }
  const e = sess.queue.shift();
  sess.cur = Object.assign(e, { picked: [], sel: null, text: '', matched: new Set(), lsel: null, rsel: null, flip: false, sp: 'idle', msg: '', strokes: [], rev: false, peek: false, recUrl: null });
  sess.state = 'answer';
  drawSession();
  if (e.speak && S.settings.autoplay && (e.k !== 'mc' || e.isNew || e.auto || e.title.startsWith('What does') || e.title.startsWith('Choose'))) setTimeout(() => speak(e.speak), 250);
}
function drawSession() {
  const e = sess.cur, c = sess.c;
  const pct = Math.round(sess.done.size / sess.total * 100);
  const lifeHtml = sess.lives != null
    ? `<span class="hearts-pill">${I.heart}${sess.lives}</span>`
    : sess.costsHearts ? `<span class="hearts-pill">${I.heart}${S.hearts}</span>` : '<span class="hearts-pill free">' + I.heart + '∞</span>';
  $('#sess').innerHTML = `
    <div class="sx-top">
      <button class="icon-btn" id="sx-quit" aria-label="Quit">${I.x}</button>
      <div class="bar" role="progressbar" aria-label="Lesson progress" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i>${sess.combo >= 3 ? `<b class="combo">${sess.combo} in a row</b>` : ''}</div>
      ${lifeHtml}
    </div>
    <div class="sx-main"><div class="sx-inner">
      ${e.isNew ? '<span class="badge-new">New word</span>' : ''}
      <h2 class="sx-title">${esc(e.title)}</h2>
      <div id="sx-body">${renderBody(e, c)}</div>
    </div></div>
    <div class="sx-foot" id="sx-foot"></div>`;
  drawFoot();
  if (e.k === 'type' || e.k === 'write') { const t = $('#sx-text'); t.value = e.text; if (sess.state === 'answer') setTimeout(() => t.focus(), 30); }
  if (e.k === 'draw') setupDraw(e);
}
function renderBody(e, c) {
  if (e.k === 'story' && e.listen) return `<p class="muted st-help">Listen to the whole ${e.dlg ? 'conversation' : 'text'} first, without reading. Play it as often as you like. Then answer the questions; you can still listen, and open the text if you get stuck.</p>${playBtns()}<details class="st-again"><summary>Show the text</summary>${storyLines(c, e.lines, e.lines.length, !e.dlg)}</details>`;
  if (e.k === 'story') return `<p class="muted st-help">${e.read ? `Read the whole text, then answer the questions. ${c.id === 'zh' ? 'The pinyin is under each sentence.' : 'Hover a word for its meaning.'} Tap a speaker to hear a sentence, or EN for its translation.` : c.id === 'zh' ? 'Listen and read along with the pinyin. Tap EN for a translation.' : 'Listen and read. Hover a word for its meaning; tap EN for a translation.'}</p>${storyLines(c, e.lines, e.shown, e.read)}`;
  if (e.k === 'mc') {
    return `${e.prompt || ''}${e.speak && !e.prompt.includes('data-say') && e.prompt ? `<div class="say-row"><button class="say" data-say="${esc(e.speak)}" aria-label="Play audio">${I.speaker}</button></div>` : ''}
      <div class="opts ${e.grid ? 'grid' : ''}">${e.opts.map((o, i) => `<button class="opt ${e.sel === i ? 'sel' : ''}" data-opt="${i}"><kbd>${i + 1}</kbd><span>${o.html}</span></button>`).join('')}</div>`;
  }
  if (e.k === 'match') {
    const side = (list, s) => list.map(w => {
      const done = e.matched.has(w.id), sel = (s === 'l' ? e.lsel : e.rsel) === w.id;
      return `<button class="mt ${done ? 'done' : ''} ${sel ? 'sel' : ''}" data-m="${s}" data-id="${esc(w.id)}" ${done ? 'disabled' : ''}>${s === 'l' ? targetCard(c, w) : esc(w.e)}</button>`;
    }).join('');
    return `<div class="match"><div>${side(e.left, 'l')}</div><div>${side(e.right, 'r')}</div></div>`;
  }
  if (e.k === 'bank') {
    const tileHtml = (t, i, inAns) => {
      const label = e.mode === 'en' ? esc(t.t) : esc(show(t.t, c));
      const p = e.mode !== 'en' && c.id === 'zh' && S.settings.roman && e.mode !== 'listen' ? `<small>${esc(t.p || '')}</small>` : '';
      return `<button class="tile" data-tile="${i}" data-in="${inAns ? 1 : 0}">${label}${p}</button>`;
    };
    const top = e.mode === 'listen'
      ? `<div class="listen-big"><button class="say big" data-say="${esc(e.speak)}" aria-label="Play">${I.speaker}</button><button class="say slow" data-say="${esc(e.speak)}" data-slow="1" aria-label="Play slowly">${I.slow}</button></div>`
      : e.prompt;
    return `${top}
      <div class="answer-line ${e.mode === 'en' ? '' : 'tgt-lang'}" aria-label="Your answer">${e.picked.map(i => tileHtml(e.tiles[i], i, true)).join('')}</div>
      <div class="bank">${e.tiles.map((t, i) => e.picked.includes(i) ? `<span class="tile ghost">${e.mode === 'en' ? esc(t.t) : esc(show(t.t, c))}</span>` : tileHtml(t, i, false)).join('')}</div>`;
  }
  if (e.k === 'write') {
    const top = e.mode === 'dict' ? listenBig(e.speak) : e.prompt, short = e.mode === 'conj';
    return `${top}<textarea id="sx-text" class="type-box ${short ? 'short' : ''}" rows="${short ? 1 : 3}" lang="${c.id}" placeholder="${c.id === 'zh' ? 'Type characters or pinyin' : `Type in ${esc(c.name)}`}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer in ${esc(c.name)}"></textarea>${writeKeys(c)}`;
  }
  if (e.k === 'speak') {
    const auto = S.settings.speechRec && SRec;
    const msg = e.msg || (auto ? 'Tap the microphone and say the sentence.' : 'Tap the microphone, say the sentence, then tap again to stop. Then compare with the original.');
    return `${e.prompt}<div class="speak-box"><button class="mic ${e.sp === 'rec' ? 'on' : ''}" id="sp-mic" aria-label="${e.sp === 'rec' ? 'Stop' : 'Start speaking'}" aria-pressed="${e.sp === 'rec'}">${I.mic}</button>
      <p class="sp-status" aria-live="polite">${esc(msg)}</p>${e.recUrl ? '<button class="btn light" id="sp-play">Play my recording</button>' : ''}</div>`;
  }
  if (e.k === 'draw') {
    const w = e.item, r = roman(w.t, w.r, c), n = c.id === 'zh' ? [...e.glyph].length : 0;
    return `<div class="draw-meta"><button class="say" data-say="${esc(w.t)}" aria-label="Play audio">${I.speaker}</button><div><b>${esc(w.e)}</b>${r && (e.guide || e.rev || c.id === 'zh') ? `<small class="rom">${esc(r)}</small>` : ''}</div></div>
      <div class="draw-wrap ${n ? 'zh' : ''}" style="--n:${n || 1}"><canvas class="draw-guide" id="dg" aria-hidden="true"></canvas><canvas class="draw-pad" id="dp" role="img" aria-label="Writing area: draw with your finger, pen or mouse"></canvas></div>
      <div class="draw-tools"><button class="btn light" id="dr-clear">Clear</button>${!e.guide && !e.rev ? `<button class="btn light" id="dr-peek" aria-pressed="${e.peek}">${e.peek ? 'Hide the model' : 'Peek'}</button>` : ''}</div>
      ${e.rev ? `<p class="draw-model">Model: <span class="tgt">${esc(e.glyph)}</span></p>` : ''}`;
  }
  if (e.k === 'card') {
    const w = e.item, tgt = `<div class="word-prompt">${targetCard(c, w)}</div><div class="say-row"><button class="say" data-say="${esc(w.t)}" aria-label="Play audio">${I.speaker}</button></div>`;
    const en = `<p class="fc-en">${esc(w.e)}</p>`;
    return `<div class="fcard"><div class="fc-face">${e.dir === 'tgt' ? tgt : en}</div>${e.flip ? `<div class="fc-face back">${e.dir === 'tgt' ? en : tgt}</div>` : ''}</div>`;
  }
  if (e.k === 'type') {
    return `${e.prompt}<textarea id="sx-text" class="type-box ${e.short ? 'short' : ''}" rows="${e.short ? 1 : 3}" placeholder="Type in English" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer in English"></textarea>`;
  }
  return '';
}
const hasAnswer = e => e.k === 'mc' ? e.sel != null : e.k === 'bank' ? e.picked.length > 0 : e.k === 'type' || e.k === 'write' ? e.text.trim().length > 0 : e.k === 'draw' ? e.strokes.length > 0 : false;
function drawFoot(res) {
  const f = $('#sx-foot'), e = sess.cur;
  f.className = 'sx-foot';
  if (sess.state === 'answer') {
    if (e.k === 'match') { f.innerHTML = '<div class="foot-in"><span class="muted">Match all five pairs</span></div>'; return; }
    if (e.k === 'card') {
      f.innerHTML = e.flip
        ? '<div class="foot-in rate"><button class="btn ghost" id="sx-again">Again</button><button class="btn primary" id="sx-good">Good</button><button class="btn ghost" id="sx-easy">Easy</button></div>'
        : '<div class="foot-in"><span class="muted">Answer in your head first</span><button class="btn primary" id="sx-flip">Show answer</button></div>';
      setTimeout(() => $(e.flip ? '#sx-good' : '#sx-flip')?.focus(), 30); return;
    }
    if (e.k === 'speak') {
      const self = !(S.settings.speechRec && SRec) || e.sp === 'nomic';   // judging yourself never needs the microphone
      f.innerHTML = `<div class="foot-in"><button class="btn ghost" id="sx-nospeak">Can’t speak now</button>${self ? '<span class="foot-pair"><button class="btn ghost" id="sx-selfbad">Not quite</button><button class="btn primary" id="sx-selfok">I said it right</button></span>' : ''}</div>`;
      return;
    }
    if (e.k === 'draw' && e.rev) {
      f.innerHTML = '<div class="foot-in"><span class="muted">Compare with the model</span><span class="foot-pair"><button class="btn ghost" id="sx-selfbad">Not yet</button><button class="btn primary" id="sx-selfok">Looks right</button></span></div>';
      setTimeout(() => $('#sx-selfok')?.focus(), 30); return;
    }
    if (e.k === 'story') { f.innerHTML = `<div class="foot-in"><span class="muted">${e.listen ? `${e.lines.length} ${e.dlg ? 'lines' : 'sentences'}` : e.read ? `${e.lines.length} sentences` : `Line ${e.shown} of ${e.lines.length}`}</span><button class="btn primary" id="sx-story">${e.shown < e.lines.length ? 'Continue' : 'Answer questions'}</button></div>`; setTimeout(() => $('#sx-story')?.focus(), 30); return; }
    const skipListen = e.k === 'bank' && e.mode === 'listen' ? '<button class="btn ghost" id="sx-nolisten">Can’t listen now</button>' : '<button class="btn ghost" id="sx-skip">Skip</button>';
    f.innerHTML = `<div class="foot-in">${skipListen}<button class="btn primary" id="sx-check" ${hasAnswer(e) ? '' : 'disabled'}>Check</button></div>`;
    return;
  }
  const ok = sess.state === 'ok';
  f.classList.add(ok ? 'good' : 'bad');
  let msg;
  if (ok) {
    msg = `<b class="fb-title">${esc(res?.title || rnd(['Nice!', 'Correct!', 'Great job!', 'Well done!', 'Excellent!']))}</b>`;
    if (res?.typo) msg += `<p>You have a typo. Correct: <span class="sol">${esc(res.typo)}</span></p>`;
    else if (res?.art) msg += `<p>Watch the little words. Correct: <span class="sol">${esc(res.art)}</span></p>`;
    else if (e.k === 'type' && normEn(e.text) !== normEn(e.accepts[0])) msg += `<p>Another translation: <span class="sol">${esc(e.accepts[0])}</span></p>`;
    if (res?.note) msg += `<p>${esc(res.note)} <span class="sol">${esc(res.fix)}</span></p>`;
    if (res?.heard) msg += `<p>We heard: “${esc(res.heard)}”</p>`;
    if (e.meaning) msg += `<p>Meaning: ${esc(e.meaning)}</p>`;
  } else {
    msg = `<b class="fb-title">Correct solution:</b><p class="sol">${e.sol}</p>${res?.heard ? `<p>We heard: “${esc(res.heard)}”</p>` : ''}${e.meaning ? `<p>Meaning: ${esc(e.meaning)}</p>` : ''}`;
  }
  const say = e.item?.t || e.speak ? `<button class="say small" data-say="${esc(e.item?.t || e.speak)}" aria-label="Play audio">${I.speaker}</button>` : '';
  const accept = !ok && e.k === 'type' && e.item?.kind === 's' ? '<button class="link" id="sx-accept">My answer should be accepted</button>' : '';
  f.innerHTML = `<div class="foot-in"><div class="fb"><span class="fb-icon">${ok ? I.check : I.x}</span><div>${msg}${accept}</div>${say}</div><button class="btn ${ok ? 'primary' : 'danger'}" id="sx-next">Continue</button></div>`;
  setTimeout(() => $('#sx-next')?.focus(), 30);
}
function grade(e) {
  const c = sess.c;
  if (e.k === 'mc') return { ok: e.sel === e.ans };
  if (e.k === 'type') return checkEn(e.text, e.accepts);
  if (e.k === 'write') return checkTarget(c, e.text, e.answers, e.mode === 'dict' ? { ...e.item, heard: true } : e.item, e.mode === 'conj');
  if (e.k === 'bank') {
    const got = e.picked.map(i => e.tiles[i].t);
    if (e.mode === 'en') return checkEn(got.join(' '), e.accepts);
    const norm = a => a.map(t => t.toLowerCase()).join(' ');
    if ([e.item.toks, ...e.item.alts].some(a => norm(a) === norm(got))) return { ok: true };
    if (c.id === 'zh' && e.mode === 'listen') {          // homophones sound the same, so accept them
      const p = a => a.map(t => String(c.tokPin[t] || t).toLowerCase()).join(' ');
      if (p(got) === e.item.pins.join(' ').toLowerCase()) return { ok: true };
    }
    return { ok: false };
  }
  return { ok: false };
}
function storyNext() {
  const e = sess.cur;
  if (e.shown < e.lines.length) {
    e.shown++;
    $('#sx-body').innerHTML = renderBody(e, sess.c);
    drawFoot();
    $('#sx-body .st-line.last')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (S.settings.autoplay) speak(e.lines[e.shown - 1].t, false, sess.c);
    return;
  }
  sess.done.add(e.uid); sess.rightFirst++;
  nextEx();
}
function submit() {
  const e = sess.cur;
  if (sess.state !== 'answer' || !hasAnswer(e)) return;
  if (e.k === 'draw') { e.rev = true; drawSession(); return; }
  const res = grade(e);
  result(res.ok, res);
}
function result(ok, res = {}) {
  const e = sess.cur, c = sess.c;
  sess.answered++;
  if (ok) {
    sess.state = 'ok'; sess.done.add(e.uid); sess.combo++; sess.best = Math.max(sess.best, sess.combo);
    if (e.tries === 0) sess.rightFirst++;
    SFX.ok();
    if (e.speakAfter && S.settings.autoplay) setTimeout(() => speak(e.speakAfter), 200);
  } else {
    sess.state = 'bad'; sess.mistakes++; sess.combo = 0;
    SFX.bad();
    if (sess.lives != null) sess.lives--;
    else if (sess.costsHearts) { if (S.hearts >= MAXH) S.heartAt = Date.now(); S.hearts = Math.max(0, S.hearts - 1); }
    e.tries++;
    if (e.tries < 3) sess.queue.push(Object.assign({}, e, { picked: [], sel: null, text: '' }));
    else sess.done.add(e.uid);
  }
  srsMark(c, e.item, ok);
  save();
  drawSession();
  drawFoot(res);
  $$('#sx-body .opt, #sx-body .tile, #sx-body .mt, #sx-text, #sx-body .key, #sp-mic').forEach(b => { b.disabled = true; });
  if (e.k === 'mc') {
    $(`.opt[data-opt="${e.ans}"]`)?.classList.add('right');
    if (!ok) $(`.opt[data-opt="${e.sel}"]`)?.classList.add('wrong');
  }
}
function cont() {
  if (sess.state === 'answer') return;
  if (sess.lives != null && sess.lives <= 0) return failSession('You ran out of tries. Keep practicing and try again.');
  if (sess.costsHearts && S.hearts <= 0) return failSession('You ran out of hearts.', true);
  nextEx();
}
function failSession(text, heartsOut) {
  const s = sess;
  $('#sess').innerHTML = `<div class="end"><div class="end-in">
    <div class="end-art sad">${I.heart}</div>
    <h2>${esc(text)}</h2>
    <p class="muted">${heartsOut ? `Hearts refill by one every 30 minutes (next in ${heartWait()} min). Practice earns one right away.` : 'Review the unit tips and the lessons, then come back.'}</p>
    <div class="end-btns">${heartsOut ? '<button class="btn primary" id="end-practice">Practice to earn a heart</button>' : ''}<button class="btn ghost" id="end-close">Back to the path</button></div>
  </div></div>`;
  sess = { ...s, ended: true };
}
const EXTRA = {
  grammar: [10, 'Grammar practice complete!'], conj: [10, 'Verb practice complete!'], writing: [10, 'Writing practice complete!'],
  speaking: [10, 'Speaking practice complete!'], draw: [10, 'Handwriting practice complete!'], cards: [10, 'Flashcards complete!'],
  roleplay: [15, 'Conversation complete!'], audio: [15, 'Audio lesson complete!'], reading: [15, 'Reading complete!'],
  pack: [10, 'Word pack practice complete!'], listen: [15, 'Listening complete!'],
};
function finish() {
  const s = sess, c = s.c, cs = CS(c.id), newAch = [];
  const acc = s.answered ? Math.round(s.rightFirst / s.total * 100) : 100;
  let xp = 0, headline = 'Lesson complete!';
  if (s.kind === 'lesson') {
    const k = `${s.o.u}.${s.o.l}`, before = cs.les[k] | 0;
    cs.les[k] = Math.min(3, before + 1);
    xp = 10 + (s.mistakes === 0 ? 5 : 0);
    award('first', newAch);
    if (s.mistakes === 0) award('perfect', newAch);
    if (cs.les[k] === 3) award('gold', newAch);
    headline = cs.les[k] > before ? `Level ${cs.les[k]} reached!` : 'Lesson complete!';
  } else if (s.kind === 'checkpoint') {
    cs.cp[s.o.u] = true; xp = 20; headline = `Unit ${s.o.u + 1} cleared!`; award('unit', newAch);
  } else if (s.kind === 'jump') {
    for (let u = 0; u < s.o.u; u++) { cs.cp[u] = true; c.units[u].lessons.forEach((_, l) => { const k = `${u}.${l}`; cs.les[k] = Math.max(cs.les[k] | 0, 1); }); }
    xp = 20; headline = `Welcome to unit ${s.o.u + 1}!`; award('unit', newAch);
  } else if (s.kind === 'practice') {
    xp = 10; headline = 'Practice complete!';
    if (hearts() < MAXH) { S.hearts++; if (S.hearts >= MAXH) S.heartAt = Date.now(); }
  } else if (s.kind === 'letters') { xp = 5; headline = c.id === 'zh' ? 'Tone training complete!' : hasSounds(c) ? 'Sound drill complete!' : 'Alphabet drill complete!'; }
  else if (s.kind === 'story') { (cs.story ||= {})[s.o.u] = true; xp = 15; headline = 'Story complete!'; award('story', newAch); }
  else if (EXTRA[s.kind]) {
    [xp, headline] = EXTRA[s.kind];
    if (s.kind === 'grammar' && s.o.id !== 'all') (cs.gram ||= {})[s.o.id] = true;
    if (s.kind === 'reading') (cs.read ||= {})[s.o.i] = true;
    if (s.kind === 'listen') (cs.lis ||= {})[s.o.key] = true;
    if (hearts() < MAXH) { S.hearts++; if (S.hearts >= MAXH) S.heartAt = Date.now(); }
  }
  S.xp += xp; cs.xp += xp; S.days[dayKey()] = (S.days[dayKey()] || 0) + xp;
  const streakUp = bumpStreak();
  ACH.forEach(a => { if (a.test && a.test()) award(a.id, newAch); });
  save();
  SFX.done();
  const secs = Math.round((Date.now() - s.start) / 1000);
  const goalHit = todayXp() >= S.settings.goal && todayXp() - xp < S.settings.goal;
  $('#sess').innerHTML = `<div class="end"><div class="end-in">
    <div class="end-art">${I.trophy}</div>
    <h2>${esc(headline)}</h2>
    ${streakUp ? `<p class="streak-up">${I.flame}<span>${curStreak()} day streak</span></p>` : ''}
    ${goalHit ? '<p class="goal-hit">Daily goal reached</p>' : ''}
    <div class="stats3">
      <div><small>XP earned</small><b>+${xp}</b></div>
      <div><small>Accuracy</small><b>${acc}%</b></div>
      <div><small>Time</small><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b></div>
    </div>
    ${newAch.length ? `<div class="new-ach"><small>Achievement unlocked</small>${newAch.map(a => `<div class="ach got">${I[a.icon]}<div><b>${esc(a.name)}</b><span>${esc(a.desc)}</span></div></div>`).join('')}</div>` : ''}
    <div class="end-btns"><button class="btn primary" id="end-close">Continue</button></div>
  </div></div>`;
  sess = { ...s, ended: true };
  setTimeout(() => $('#end-close')?.focus(), 50);
}
function closeSession() {
  auStop(); au = null; stopMic();
  if (sess?.cur?.recUrl) URL.revokeObjectURL(sess.cur.recUrl);
  sess = null;
  $('#sess').hidden = true; $('#sess').innerHTML = '';
  document.body.classList.remove('in-session');
  try { speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  render();
}
function quitAsk() {
  if (!sess || sess.ended) return closeSession();
  if ($('#quit-dlg')) return;
  const d = document.createElement('div');
  d.id = 'quit-dlg'; d.className = 'dlg';
  d.innerHTML = `<div class="dlg-box" role="dialog" aria-modal="true" aria-labelledby="qd-t"><h3 id="qd-t">Quit this session?</h3><p class="muted">Your progress in this lesson will be lost. Words you already answered still count for review.</p><div class="end-btns"><button class="btn primary" id="qd-stay">Keep learning</button><button class="btn ghost danger-text" id="qd-quit">Quit</button></div></div>`;
  $('#sess').appendChild(d);
  $('#qd-stay').focus();
}

// session events
function onSessClick(ev) {
  const t = ev.target.closest('button');
  if (!t || !sess) return;
  const e = sess.cur;
  if (t.dataset.say !== undefined) { speak(t.dataset.say, !!t.dataset.slow, sess.c); return; }
  if (t.dataset.key !== undefined) {
    const ta = $('#sx-text');
    if (ta && sess.state === 'answer') {
      const a = ta.selectionStart ?? ta.value.length, b = ta.selectionEnd ?? a, k = t.dataset.key;
      ta.value = ta.value.slice(0, a) + k + ta.value.slice(b); ta.focus(); ta.setSelectionRange(a + k.length, a + k.length);
      e.text = ta.value; $('#sx-check').disabled = !hasAnswer(e);
    }
    return;
  }
  if (t.dataset.sayall !== undefined) { if (sess?.cur?.ll && !sayAll(sess.cur.ll.map(x => x.t), !!t.dataset.slow, sess.c)) toast(`No ${sess.c.name} voice on this device. See Settings.`); return; }
  if (t.dataset.line !== undefined) { const ln = t.closest('.st-line'); ln.classList.toggle('show-en'); t.setAttribute('aria-pressed', ln.classList.contains('show-en')); return; }
  switch (t.id) {
    case 'sx-quit': if (au) auPause(); return quitAsk();
    case 'au-play': if (au) { if (au.paused) runAudio(); else auPause(); } return;
    case 'au-replay': if (au) runAudio(); return;
    case 'au-skip': if (au) { auStop(); au.i++; if (au.i >= au.steps.length) { au = null; finish(); } else runAudio(); } return;
    case 'sx-flip': e.flip = true; $('#sx-body').innerHTML = renderBody(e, sess.c); drawFoot(); if (e.dir === 'en' && S.settings.autoplay) speak(e.item.t, false, sess.c); return;
    case 'sx-again': return rateCard(0);
    case 'sx-good': return rateCard(1);
    case 'sx-easy': return rateCard(2);
    case 'sp-mic': return micTap();
    case 'sp-play': if (e.recUrl) { try { speechSynthesis.cancel(); } catch (err) { /* ignore */ } new Audio(e.recUrl).play().catch(() => {}); } return;
    case 'sx-nospeak': stopMic(); sess.queue = sess.queue.filter(x => x.k !== 'speak'); sess.done.add(e.uid); return nextEx();
    case 'sx-selfok': if (sess.state === 'answer') { stopMic(); result(true, { title: rnd(['Nice!', 'Well done!', 'Great!']) }); } return;
    case 'sx-selfbad': if (sess.state === 'answer') { stopMic(); result(false); } return;
    case 'dr-clear': if (sess.state === 'answer' && !e.rev) { e.strokes = []; setupDraw(e); $('#sx-check').disabled = true; } return;
    case 'dr-peek': e.peek = !e.peek; $('#sx-body').innerHTML = renderBody(e, sess.c); setupDraw(e); return;
    case 'qd-stay': return $('#quit-dlg')?.remove();
    case 'qd-quit': return closeSession();
    case 'sx-check': return submit();
    case 'sx-story': return storyNext();
    case 'sx-skip': if (sess.state === 'answer') result(false); return;
    case 'sx-nolisten': S.noListenUntil = Date.now() + 3600e3; save(); toast('Listening exercises are off for one hour.'); sess.cur = mkSent(sess.c, e.item, 'toT'); Object.assign(sess.cur, { uid: e.uid, tries: e.tries, picked: [], sel: null }); drawSession(); return;
    case 'sx-next': return cont();
    case 'sx-accept': {
      const cs = CS(sess.c.id);
      (cs.acc[e.item.id] ||= []).push(e.text.trim());
      if (sess.costsHearts && S.hearts < MAXH) S.hearts++;
      if (sess.lives != null) sess.lives++;
      sess.mistakes = Math.max(0, sess.mistakes - 1);
      sess.done.add(e.uid);
      sess.queue = sess.queue.filter(x => x.uid !== e.uid);
      save();
      t.replaceWith(Object.assign(document.createElement('p'), { textContent: 'Thanks. Your answer will be accepted from now on.' }));
      return;
    }
    case 'end-close': return closeSession();
    case 'end-practice': closeSession(); return startSession('practice');
  }
  if (sess.state !== 'answer') return;
  if (t.dataset.opt !== undefined) {
    e.sel = +t.dataset.opt;
    if (e.opts[e.sel].speak) speak(e.opts[e.sel].speak, false, sess.c);
    $$('.opt').forEach(b => b.classList.toggle('sel', +b.dataset.opt === e.sel));
    $('#sx-check').disabled = false;
    return;
  }
  if (t.dataset.tile !== undefined) {
    const i = +t.dataset.tile;
    if (t.dataset.in === '1') e.picked = e.picked.filter(x => x !== i);
    else { e.picked.push(i); if (e.mode !== 'en' && S.settings.autoplay) speak(e.tiles[i].t, false, sess.c); }
    $('#sx-body').innerHTML = renderBody(e, sess.c);
    $('#sx-check').disabled = !hasAnswer(e);
    return;
  }
  if (t.dataset.m) {
    const id = t.dataset.id;
    if (t.dataset.m === 'l') { e.lsel = id; const w = e.pairs.find(p => p.id === id); speak(w.t, false, sess.c); }
    else e.rsel = id;
    if (e.lsel && e.rsel) {
      const a = e.lsel, b = e.rsel;
      e.lsel = e.rsel = null;
      if (a === b) { e.matched.add(a); srsMark(sess.c, e.pairs.find(p => p.id === a), true); tone([[740, 0.1, 0]]); }
      else {
        srsMark(sess.c, e.pairs.find(p => p.id === a), false);
        SFX.bad();
        $('#sx-body').innerHTML = renderBody(e, sess.c);
        $$(`.mt[data-id="${CSS.escape(a)}"][data-m="l"], .mt[data-id="${CSS.escape(b)}"][data-m="r"]`).forEach(x => x.classList.add('wrong'));
        return;
      }
    }
    $('#sx-body').innerHTML = renderBody(e, sess.c);
    if (e.matched.size === e.pairs.length) { e.item = null; result(true, { title: 'All pairs matched!' }); }
  }
}
function onSessInput(ev) {
  if (ev.target.id === 'sx-text' && sess?.cur) { sess.cur.text = ev.target.value; const b = $('#sx-check'); if (b) b.disabled = !hasAnswer(sess.cur); }
}
function onKey(ev) {
  if (sess && !sess.ended && !$('#sess').hidden) {
    if ($('#quit-dlg')) { if (ev.key === 'Escape') $('#quit-dlg').remove(); return; }
    if (sess.kind === 'audio') {
      if (ev.key === 'Escape') { auPause(); quitAsk(); }
      else if (ev.key === ' ' && !/BUTTON|INPUT/.test(ev.target.tagName) && au) { ev.preventDefault(); if (au.paused) runAudio(); else auPause(); }
      return;
    }
    if (sess.cur?.k === 'card' && sess.state === 'answer' && !/TEXTAREA/.test(ev.target.tagName)) {
      const e = sess.cur;
      if (!e.flip && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); $('#sx-flip')?.click(); return; }
      if (e.flip && /^[123]$/.test(ev.key)) { ev.preventDefault(); rateCard(+ev.key - 1); return; }
      if (ev.key === 'Escape') quitAsk();
      return;
    }
    const e = sess.cur, inText = ev.target.id === 'sx-text';
    if (ev.key === 'Enter' && !ev.shiftKey && e.k === 'story' && sess.state === 'answer') {
      if (!/BUTTON|SUMMARY/.test(ev.target.tagName) || ev.target.id === 'sx-story') { ev.preventDefault(); storyNext(); }
      return;
    }
    if (ev.key === 'Enter' && !ev.shiftKey) {
      if (inText || !/BUTTON/.test(ev.target.tagName) || ev.target.id === 'sx-check' || ev.target.id === 'sx-next') {
        ev.preventDefault();
        if (sess.state === 'answer') submit(); else cont();
      }
      return;
    }
    if (ev.key === 'Escape') return quitAsk();
    if (inText || sess.state !== 'answer') return;
    if (e.k === 'mc' && /^[1-9]$/.test(ev.key)) { const b = $(`.opt[data-opt="${+ev.key - 1}"]`); if (b) b.click(); }
    if (e.k === 'bank' && ev.key === 'Backspace' && e.picked.length) { ev.preventDefault(); e.picked.pop(); $('#sx-body').innerHTML = renderBody(e, sess.c); $('#sx-check').disabled = !hasAnswer(e); }
    return;
  }
  if (sess && sess.ended && ev.key === 'Enter') { if (ev.target.tagName === 'BUTTON') return; ev.preventDefault(); closeSession(); return; }
  if (ev.key === 'Escape') { closeSheet(); if ($('#menu')) { $('#menu').remove(); $('#course-btn')?.focus(); } }
}

// ================= main views =================
let view = 'learn';
const VIEWS = [
  ['learn', 'Learn', 'path'], ['letters', 'Letters', 'letters'], ['grammar', 'Grammar', 'grammar'], ['practice', 'Practice', 'dumbbell'],
  ['words', 'Words', 'cards'], ['profile', 'Profile', 'user'], ['settings', 'Settings', 'gear'],
];
function applyTheme() {
  const t = S.settings.theme, r = document.documentElement;
  if (t === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', t);
}
function render() {
  hearts(); applyTheme();
  const app = $('#app');
  if (!S.course || !COURSES[S.course]) { app.innerHTML = viewWelcome(); document.documentElement.style.removeProperty('--cc'); return; }
  const c = C();
  document.documentElement.style.setProperty('--cc', c.color);
  if (!VIEWS.some(v => v[0] === view)) view = 'learn';
  app.innerHTML = `
    <header class="top">
      <div class="top-in">
        <a class="logo" href="#learn" aria-label="OpenLingo home">${I.fish}<span>OpenLingo</span></a>
        <button class="course-btn" id="course-btn" aria-haspopup="true" aria-label="Change course">${FLAG[c.id]}<span>${esc(c.name)}</span>${I.chev}</button>
        <div class="stats">
          <span class="stat streak ${S.last === dayKey() ? 'on' : ''}" title="Day streak">${I.flame}<b>${curStreak()}</b></span>
          <span class="stat xp" title="Total XP">${I.bolt}<b>${S.xp}</b></span>
          <span class="stat hearts" title="Hearts">${I.heart}<b>${S.settings.unlimited ? '∞' : S.hearts}</b></span>
        </div>
      </div>
    </header>
    <div class="shell">
      <nav class="nav" aria-label="Main">${VIEWS.map(([id, label, ic]) => (label = id === 'letters' ? lettersLabel(c) : label, `<a href="#${id}" class="${view === id ? 'on' : ''}" ${view === id ? 'aria-current="page"' : ''}>${I[ic]}<span>${label}</span></a>`)).join('')}</nav>
      <main class="main" id="main" tabindex="-1">${({ learn: viewLearn, letters: viewLetters, grammar: viewGrammar, practice: viewPractice, words: viewWords, profile: viewProfile, settings: viewSettings })[view]()}</main>
    </div>`;
  if (view === 'learn') { const cur = $('.node.current'); if (cur && !render.scrolled) { window.scrollTo(0, 0); if (cur.getBoundingClientRect().bottom > innerHeight - 140) cur.scrollIntoView({ block: 'center' }); render.scrolled = true; } }
}

const lettersLabel = c => c.id === 'zh' ? 'Tones' : hasSounds(c) ? 'Sounds' : 'Letters';
function viewWelcome() {
  return `<div class="welcome">
    <div class="wel-hero">
      <div class="logo big">${I.fish}<span>OpenLingo</span></div>
      <h1>Learn Serbian, Russian, Chinese, French, Spanish, Polish or Ukrainian, a few minutes a day.</h1>
      <p>Free, open and without an account. Pick a language and start.</p>
    </div>
    <h2 class="wel-h">I want to learn</h2>
    <div class="wel-courses">${ORDER.map(id => { const c = COURSES[id]; return `<button class="wel-card" data-course="${id}" style="--cc:${c.color}">${FLAG[id]}<b>${esc(c.name)}</b><span lang="${id}">${esc(c.native)}</span><small>${c.units.length} units · ${c.words.length} words · ${c.sents.length} sentences</small></button>`; }).join('')}</div>
    <p class="note">This app and its courses were vibe-coded with AI and have not yet been checked by native speakers, so mistakes are likely. Double-check anything important.</p>
    <h2 class="wel-h">Daily goal</h2>
    <div class="goal-pick">${[[10, 'Casual'], [20, 'Regular'], [30, 'Serious'], [50, 'Intense']].map(([g, n]) => `<button class="goal-opt ${S.settings.goal === g ? 'on' : ''}" data-goal="${g}"><b>${n}</b><span>${g} XP a day</span></button>`).join('')}</div>
    <h2 class="wel-h">What’s inside</h2>
    <p class="wel-more">Sixty units per course, from greetings to poetry, covering the CEFR A1, A2, B1, B2, C1 and C2 levels. Short lessons, grammar with drills and verb tables, stories, conversations, hands-free audio lessons, speaking, writing, flashcards and spaced review. Your progress stays on this device.</p>
  </div>`;
}

function viewLearn() {
  const c = C(), cs = CS(c.id);
  let curFound = false, idx = 0;
  const OFF = [0, 46, 72, 46, 0, -46, -72, -46];
  const units = c.units.map((U, u) => {
    const open = unitOpen(c, u);
    const nodes = U.lessons.map((L, l) => {
      const lv = lvl(c.id, u, l), avail = lessonOpen(c, u, l);
      let cls = !avail ? 'locked' : lv >= 3 ? 'gold' : lv > 0 ? 'started' : 'fresh';
      const isCur = avail && lv === 0 && !curFound;
      if (isCur) { curFound = true; cls += ' current'; }
      const off = OFF[idx++ % OFF.length];
      return `<div class="node-wrap" style="--off:${off}px">${isCur ? '<span class="start-tag">Start</span>' : ''}
        <button class="node ${cls}" data-node="${u}.${l}" style="--p:${lv / 3}" aria-label="${esc(L.title)}, level ${lv} of 3${avail ? '' : ', locked'}">
          <span class="node-face">${!avail ? I.lock : lv >= 3 ? I.crown : lv > 0 ? I.check : I.star}</span>
        </button><span class="node-label">${esc(L.title)}</span></div>`;
    }).join('');
    const cpo = cpOpen(c, u), cpd = !!cs.cp[u];
    const so = cpo || cpd, sd = !!cs.story?.[u], soff = OFF[idx++ % OFF.length];
    const storyNode = U.story ? `<div class="node-wrap" style="--off:${soff}px">
          <button class="node story ${sd ? 'gold' : so ? 'fresh' : 'locked'}" data-story="${u}" aria-label="Unit ${u + 1} story: ${esc(U.story.title)}${so ? '' : ', locked'}${sd ? ', finished' : ''}"><span class="node-face">${so ? I.book : I.lock}</span></button>
          <span class="node-label">Story</span></div>` : '';
    const cpCur = cpo && !cpd && !curFound;
    if (cpCur) curFound = true;
    const off = OFF[idx++ % OFF.length];
    return `<section class="unit ${open ? '' : 'locked'}">
      <header class="ubar">
        <div><h2>${esc(U.title)}</h2><p>${esc(U.desc)}</p><small>Unit ${u + 1} · ${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'][Math.min(5, Math.floor(u / 10))]}</small></div>
        <div class="ubar-btns"><button class="btn light" data-tips="${u}">${I.book}<span>Tips</span></button>${!open ? `<button class="btn light" data-jump="${u}">Jump here</button>` : ''}</div>
      </header>
      <div class="nodes">${nodes}${storyNode}
        <div class="node-wrap" style="--off:${off}px">${cpCur ? '<span class="start-tag">Checkpoint</span>' : ''}
          <button class="node chest ${cpd ? 'gold' : cpo ? 'fresh' : 'locked'} ${cpCur ? 'current' : ''}" data-cp="${u}" aria-label="Unit ${u + 1} checkpoint${cpo || cpd ? '' : ', locked'}"><span class="node-face">${I.trophy}</span></button>
          <span class="node-label">Checkpoint</span></div>
      </div>
    </section>`;
  }).join('');
  return `<div class="learn"><div class="path">${units}<p class="path-end muted">More units are on the way. Keep your streak going with practice.</p></div><aside class="side">${sidePanel(c)}</aside></div>`;
}
function sidePanel(c) {
  const g = S.settings.goal, t = todayXp(), h = hearts(), due = dueCount(c);
  const week = Array.from({ length: 7 }, (_, i) => { const d = daysAgo(6 - i); return { l: d.toLocaleDateString(undefined, { weekday: 'narrow' }), on: (S.days[dayKey(d)] || 0) > 0, today: i === 6 }; });
  return `
    <div class="card goal-card"><div class="card-h"><b>Daily goal</b><span>${Math.min(t, g)} / ${g} XP</span></div><div class="meter"><i style="width:${Math.min(100, t / g * 100)}%"></i></div>${t >= g ? '<p class="ok-text">Goal reached. Nice work!</p>' : `<p class="muted">${g - t} XP to go today</p>`}</div>
    <div class="card"><div class="card-h"><b>${curStreak()} day streak</b><span class="flame-ic">${I.flame}</span></div><div class="week">${week.map(d => `<span class="${d.on ? 'on' : ''} ${d.today ? 'today' : ''}"><i></i>${esc(d.l)}</span>`).join('')}</div><p class="muted">${S.last === dayKey() ? 'You practised today.' : 'Finish a lesson today to keep your streak.'}</p></div>
    <div class="card"><div class="card-h"><b>Hearts</b><span class="hearts-row">${S.settings.unlimited ? 'Unlimited' : Array.from({ length: MAXH }, (_, i) => `<i class="${i < h ? 'on' : ''}">${I.heart}</i>`).join('')}</span></div>${!S.settings.unlimited && h < MAXH ? `<p class="muted">Next heart in ${heartWait()} min, or practice to earn one now.</p>` : '<p class="muted">A wrong answer in a lesson costs a heart. Practice is always free.</p>'}</div>
    <div class="card"><div class="card-h"><b>Review</b><span>${due} due</span></div><p class="muted">Spaced repetition brings back words just before you would forget them.</p><button class="btn primary wide" data-go-practice>Practice now</button></div>`;
}

function viewLetters() {
  const c = C();
  const voiceNote = hasVoice(c) ? '' : `<p class="note">No ${esc(c.name)} voice is installed, so audio is silent. See Settings for how to add one.</p>`;
  if (c.id === 'zh') {
    return `<div class="page"><header class="page-h"><div><h1>Pinyin and tones</h1><p class="muted">Tap a syllable to hear it. The tone mark shows how the pitch moves.</p></div><button class="btn primary" data-letters-quiz ${hasVoice(c) ? '' : 'disabled'}>Practice tones</button></header>${voiceNote}
      <div class="tone-key">${[['ā', '1st', 'high and level'], ['á', '2nd', 'rising, like a question'], ['ǎ', '3rd', 'low, dipping'], ['à', '4th', 'sharp falling'], ['a', 'neutral', 'short and light']].map(([m, n, d]) => `<div><b>${m}</b><span>${n} tone</span><small>${d}</small></div>`).join('')}</div>
      <div class="tones">${c.tones.map(([chars, pins, means]) => `<div class="tone-set">${[...chars].map((ch, i) => `<button class="tone-btn" data-say="${ch}"><b lang="zh">${ch}</b><span>${esc(pins[i])}</span><small>${esc(means[i])}</small></button>`).join('')}</div>`).join('')}</div>
      <h2 class="sec-h">Sounds to watch</h2>
      <div class="letters">${c.letters.map(x => `<button class="letter" data-say="${esc(x[2])}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small><span lang="zh">${esc(x[2])}</span> ${esc(x[3])} · ${esc(x[4])}</small></button>`).join('')}</div></div>`;
  }
  if (hasSounds(c)) {
    return `<div class="page"><header class="page-h"><div><h1>${esc(c.name)} sounds</h1><p class="muted">${c.id === 'es' ? 'Spanish is spelled almost exactly as it sounds. Learn these and you can read any word aloud.' : c.id === 'pl' ? 'Polish looks harder than it is: the spelling is regular. Learn these and you can read any word aloud.' : 'French spelling follows patterns. Learn these and you can read most words aloud.'} Tap a card to hear an example.</p></div><button class="btn primary" data-letters-quiz>Practice sounds</button></header>${voiceNote}
      <div class="letters">${c.letters.map(x => `<button class="letter" data-say="${esc(x[3])}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small>${esc(x[2])}</small><small class="ex">${esc(x[3])} · ${esc(x[4])}</small></button>`).join('')}</div>
      <h2 class="sec-h">Rules to remember</h2>
      <div class="tips card">${{ es: ES_RULES, pl: PL_RULES }[c.id] || FR_RULES}</div></div>`;
  }
  const lat = c.id === 'sr';
  return `<div class="page"><header class="page-h"><div><h1>${lat ? 'Serbian Cyrillic' : `The ${esc(c.name)} alphabet`}</h1><p class="muted">${lat ? 'Thirty letters, one sound each. Tap a letter to hear its example word.' : 'Thirty-three letters. Tap a letter to hear its example word.'}</p></div><button class="btn primary" data-letters-quiz>Practice letters</button></header>${voiceNote}
    <div class="letters">${c.letters.map(x => `<button class="letter" data-say="${esc(x[3])}"><b>${x[0]}<em>${x[0].toLowerCase()}</em></b><span>${esc(x[1])}</span><small>${esc(x[2])}</small><small class="ex">${esc(x[3])}${lat ? ` · ${esc(translit(x[3], SR_LAT))}` : ''} · ${esc(x[4])}</small></button>`).join('')}</div>${c.id === 'uk' ? `<div class="tips card letter-tips">${UK_RULES}</div>` : ''}</div>`;
}

const FR_RULES = `
  <h3>Silent endings</h3><p>Final <b>-e</b>, <b>-s</b>, <b>-t</b>, <b>-d</b>, <b>-x</b> and <b>-z</b> are usually silent: <b>petit</b> “p’ti”, <b>deux</b> “deu”. The verb ending <b>-ent</b> is silent too: <b>ils parlent</b> sounds like <b>il parle</b>.</p>
  <h3>Careful with C, R, F, L</h3><p>These final consonants are usually pronounced: <b>avec, bonjour, neuf, il</b>. The big exception is <b>-er</b> at the end of verbs, said like é: <b>parler</b>.</p>
  <h3>Liaison</h3><p>A silent final consonant is pronounced when the next word starts with a vowel or silent h: <b>vous avez</b> “vou-za-vé”, <b>les amis</b> “lé-za-mi”. S and X link with a <b>z</b> sound.</p>
  <h3>Elision</h3><p>Short words drop their vowel before a vowel and take an apostrophe: <b>le + eau → l'eau</b>, <b>je + ai → j'ai</b>, <b>ne + aime → n'aime</b>.</p>
  <h3>Accents</h3><p><b>é</b> is a closed “ay”, <b>è</b> and <b>ê</b> an open “eh”, <b>ç</b> is always “s”. A diaeresis splits two vowels: <b>Noël</b>. Accents are part of the spelling.</p>
  <h3>Rhythm</h3><p>Syllables are even, with a light stress on the last syllable of a phrase: <b>je voudrais un café</b>.</p>`;
const ES_RULES = `
  <h3>Five pure vowels</h3><p><b>a, e, i, o, u</b> always sound the same, short and clear, even when unstressed: <b>banana</b> has three equal “a” sounds.</p>
  <h3>Where the stress goes</h3><p>Words ending in a vowel, <b>-n</b> or <b>-s</b> are stressed on the second-last syllable: <b>casa</b>, <b>hablan</b>. Other words are stressed on the last: <b>hotel</b>, <b>hablar</b>. A written accent marks every exception: <b>café</b>, <b>médico</b>, <b>canción</b>.</p>
  <h3>Accents that change meaning</h3><p><b>tú</b> (you) and <b>tu</b> (your), <b>sí</b> (yes) and <b>si</b> (if), <b>él</b> (he) and <b>el</b> (the), <b>hablo</b> (I speak) and <b>habló</b> (he spoke). The accent on question words, as in <b>qué</b> and <b>dónde</b>, does not change the sound.</p>
  <h3>Silent letters</h3><p><b>H</b> is always silent: <b>hola</b>. The <b>u</b> is silent in <b>que, qui, gue, gui</b>: <b>queso</b>, <b>guitarra</b>.</p>
  <h3>Linking</h3><p>Words run together. A final consonant joins the next vowel, and equal vowels merge: <b>los amigos</b> “lo-sa-mi-gos”, <b>la abuela</b> “la-bue-la”.</p>
  <h3>Regional differences</h3><p>In most of Spain, <b>z</b> and <b>c</b> before e or i sound like “th” in “think”. In Argentina and Uruguay, <b>ll</b> and <b>y</b> sound like “sh”. In the Caribbean and on many coasts, a final <b>-s</b> is often dropped.</p>`;
const PL_RULES = `
  <h3>Stress the second-last syllable</h3><p>Nearly every word follows this: <b>ka-WIAR-nia</b>, <b>ro-DZI-na</b>. When an ending is added, the stress moves: <b>LE-karz</b>, <b>le-KA-rza</b>. Exceptions are a few loanwords (<b>MU-zy-ka</b>) and “we” and “you all” in the past (<b>BY-li-śmy</b>).</p>
  <h3>Two letters, one sound</h3><p><b>sz, cz, rz, dż, dz, dź, ch</b> are single sounds. <b>rz</b> sounds like <b>ż</b>, <b>ó</b> like <b>u</b>, and <b>ch</b> like <b>h</b>: only the spelling differs.</p>
  <h3>Hard and soft</h3><p><b>sz, cz, ż</b> are said with the tongue further back. <b>ś, ć, ź</b> are light, with the tongue near the front teeth, as if saying “yes” at once. Before a vowel the soft sounds are written with <b>i</b>: <b>siostra, ciocia, zima</b>.</p>
  <h3>ą and ę change</h3><p>Before <b>b</b> and <b>p</b> they sound like “om” and “em” (<b>ząb</b>), before <b>t, d, c</b> and <b>k</b> like “on” and “en” (<b>ręka, pieniądze</b>). At the end of a word <b>ę</b> is simply “e”: <b>proszę</b>.</p>
  <h3>Consonants lose their voice</h3><p>At the end of a word <b>b, d, g, w, z, ż, rz</b> sound like <b>p, t, k, f, s, sz, sz</b>: <b>chleb</b> “hlep”, <b>lekarz</b> “lekash”. After <b>p, t, k, ch</b>, <b>rz</b> also sounds like <b>sz</b>: <b>przepraszam</b>.</p>
  <h3>Every vowel counts</h3><p>Vowels stay short and clear, even when unstressed. <b>i</b> before another vowel only softens the consonant: <b>nie</b> is one syllable.</p>`;
const UK_RULES = `
  <h3>What you see is what you say</h3><p>Every vowel keeps its full sound, even when unstressed: <b>молоко</b> is “moloko”, with three clear o's.</p>
  <h3>Г and Ґ</h3><p><b>Г</b> is a breathy, voiced “h”, as in <b>гарно</b>. The hard “g” is the rare letter <b>Ґ</b>: <b>ґудзик, ґанок</b>.</p>
  <h3>И, І and Ї</h3><p><b>И</b> is close to the i in “bit”, <b>І</b> is “ee”, and <b>Ї</b> is always “yee”: <b>дим</b> (smoke), <b>дім</b> (house), <b>їм</b> (I eat).</p>
  <h3>В after a vowel</h3><p>At the end of a syllable <b>В</b> sounds like the w in “cow”, never like f: <b>любов, був, Львів</b>.</p>
  <h3>The soft sign and the apostrophe</h3><p><b>Ь</b> softens the consonant before it: <b>день, сіль</b>. The apostrophe does the opposite and keeps the consonant hard before a clear “y”: <b>п'ять, м'ясо, ім'я</b>.</p>
  <h3>Endings stay voiced</h3><p>Consonants keep their voice at the end of a word: <b>дуб</b> ends in b and <b>ніж</b> in zh.</p>
  <h3>Stress</h3><p>Stress can fall on any syllable, is not written, and may move between forms: <b>рука́</b>, <b>ру́ки</b>. Listen and copy.</p>`;
const SOURCES = {
  all: [
    ['Council of Europe: CEFR descriptors (A1 can-do statements)', 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search'],
    ['King’s College London: CEFR can-do statements', 'https://www.kcl.ac.uk/language-centre/assets/can-do-statements-cefr.pdf'],
    ['Studies in Second Language Acquisition: repeated retrieval and L2 vocabulary learning', 'https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-repeated-practice-make-perfect-the-effects-of-withinsession-repeated-retrieval-on-second-language-vocabulary-learning/F14BA8A576CD2563D14CEA46E35D842E'],
    ['Psychonomic Bulletin & Review (2014): spaced retrieval schedules', 'https://www.doi.org/10.3758/s13423-014-0636-z'],
    ['Duolingo research report: reading and listening outcomes', 'https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_language_read_listen_2021.pdf'],
  ],
  sr: [
    ['University of Belgrade: Serbian A1 level description', 'https://learnserbian.fil.bg.ac.rs/files/description/A1%20level%20description%20-%20Serbian.pdf'],
    ['Danilović, “Korak po korak” (Serbian step by step)', 'https://is.muni.cz/el/1421/podzim2016/SB_01/um/Mira_Danilovic_-_Korak_po_korak_-_srpski-_Step_by_Step.pdf'],
    ['Elon.io: Serbian A1 grammar path', 'https://elon.io/grammar/serbian/learner-paths/a1'],
  ],
  ru: [
    ['St Petersburg State University: TORFL A1 (via LSE)', 'https://www.lse.ac.uk/language-centre/assets/Documents/PDF/TORFL-St-Petersburg.pdf.pdf'],
    ['Open Education: TORFL A1 course (SPbU)', 'https://openedu.ru/course/spbu/TORFL_A1/'],
    ['Tokyo University of Foreign Studies: Russian A1 word list', 'https://www.tufs.ac.jp/documents/collaboration/intlaffairs/sgu/Russian_WL_A1.pdf'],
    ['Klett: “Poekhali! A1” textbook', 'https://www.klett-sprachen.de/pojechali-a1-auf-geht-s/t-1/9783125274150'],
  ],
  zh: [
    ['MandarinBean: new HSK level 1 vocabulary', 'https://mandarinbean.com/?p=9610'],
    ['Mandarin HQ: new HSK 1', 'https://mandarinhq.com/2022/07/new-hsk-1/'],
    ['StudyCLI: HSK 1 vocabulary', 'https://studycli.org/chinese-tools/hsk-1-vocabulary/'],
    ['RIT: Integrated Chinese Level 1 lessons', 'https://www.rit.edu/liberalarts/mltc/integrated-chinese-level-1-english-subtitles'],
  ],
  pl: [
    ['PWN: Słownik języka polskiego (Polish dictionary, to look up any word)', 'https://sjp.pwn.pl/'],
    ['LibreOffice: Polish spelling dictionary (used to spell-check this course)', 'https://github.com/LibreOffice/dictionaries/tree/master/pl_PL'],
  ],
  uk: [
    ['Slovnyk.ua (Ukrainian dictionary, to look up any word)', 'https://slovnyk.ua/'],
    ['Goroh (Ukrainian word forms and stress)', 'https://goroh.pp.ua/'],
    ['LibreOffice: Ukrainian spelling dictionary (used to spell-check this course)', 'https://github.com/LibreOffice/dictionaries/tree/master/uk_UA'],
  ],
  es: [
    ['Instituto Cervantes: Plan curricular (Spanish A1 to C2)', 'https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/'],
  ],
  fr: [
    ['France Éducation International: DELF A1', 'https://www.france-education-international.fr/en/diplome/delf-tout-public/niveau-a1'],
    ['italki: DELF A1 vocabulary list', 'https://www.italki.com/en/blog/delf-a1-vocabulary-list'],
    ['Elon.io: French pronunciation overview', 'https://elon.io/grammar/french/pronunciation/overview'],
    ['Lingvist: French pronunciation', 'https://lingvist.com/course/learn-french-online/resources/french-pronunciation/'],
    ['Introduction to French (Pressbooks): pronunciation', 'https://pressbooks.pub/introductiontofrench1/?p=1416'],
  ],
};
const srcList = list => `<ul class="src">${list.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join('')}</ul>`;
function viewPractice() {
  const c = C(), due = dueCount(c), learned = learnedWords(c);
  const weak = [...c.words].filter(w => CS(c.id).srs[w.id]).sort((a, b) => strength(c, a) - strength(c, b)).slice(0, 8);
  const card = (attr, ic, title, sub, off) => `<button class="prac" ${attr} ${off ? 'disabled' : ''}><span class="prac-ic">${I[ic]}</span><b>${title}</b><span>${sub}</span></button>`;
  const audioOk = canAudio(c), autoSpeak = S.settings.speechRec && SRec;
  return `<div class="page"><header class="page-h"><div><h1>Practice</h1><p class="muted">Practice never costs hearts, and each session earns XP and one heart. Every mode uses the words and sentences you have met, weakest first.</p></div></header>
    <h2 class="sec-h">Review</h2>
    <div class="prac-grid">
      ${card('data-go-practice', 'dumbbell', 'Smart review', due ? `${due} item${due === 1 ? '' : 's'} due for review` : 'Strengthen what you have learned')}
      ${card('data-start-kind="cards"', 'cards', 'Flashcards', 'Recall each word, then rate how well you knew it')}
      ${(c.packs || []).length ? card('data-packs', 'cards', 'Word packs', `${c.packs.length} themed packs, ${c.packs.reduce((n, P) => n + P.words.length, 0)} extra words`) : ''}
      ${card('data-letters-quiz', 'letters', c.id === 'zh' ? 'Tone training' : hasSounds(c) ? 'Sound drill' : 'Alphabet drill', c.id === 'zh' ? 'Hear a syllable, pick the tone' : hasSounds(c) ? 'Spelling patterns and words you hear' : 'Read letters and whole words', c.id === 'zh' && !hasVoice(c))}
    </div>
    <h2 class="sec-h">Listening and speaking</h2>
    <div class="prac-grid">
      ${card('data-audio', 'headphones', 'Audio lesson', audioOk ? 'Hands-free, about 8 minutes: hear English, answer out loud, hear the answer' : `Needs ${hasVoice(c) ? 'an English' : `a ${esc(c.name)}`} voice on this device (see Settings)`, !audioOk)}
      ${card('data-start-kind="speaking"', 'mic', 'Speaking', autoSpeak ? 'Say sentences and have them checked' : 'Say sentences, record yourself and compare')}
      ${card('data-roleplay', 'chat', 'Conversations', 'Play one part in a unit dialogue')}
      ${card('data-listening', 'headphones', 'Listening', hasVoice(c) ? 'Hear a dialogue or text first, answer, then read it' : `Needs a ${esc(c.name)} voice on this device (see Settings)`, !hasVoice(c))}
    </div>
    <h2 class="sec-h">Reading and writing</h2>
    <div class="prac-grid">
      ${(c.readings || []).length ? card('data-reading', 'book', 'Reading', `${c.readings.length} longer texts with questions, A1 to C2`) : ''}
      ${card('data-start-kind="writing"', 'pen', 'Writing', `${canListen(c) ? 'Dictation and translation' : 'Translation'}, typed in ${esc(c.name)}`)}
      ${!hasSounds(c) ? card('data-start-kind="draw"', 'brush', 'Handwriting', c.id === 'zh' ? 'Trace characters, then write them from memory' : 'Write Cyrillic words by hand') : ''}
      ${card('data-go-grammar', 'grammar', 'Grammar', 'Explanations, tables and drills')}
    </div>
    <h2 class="sec-h">Weakest words</h2>
    ${weak.length ? `<div class="word-list">${weak.map(w => wordRow(c, w, true)).join('')}</div>` : `<p class="muted">Words appear here after your first lesson. You have learned ${learned} so far.</p>`}</div>`;
}
let verbSel = 0;
function viewGrammar() {
  const c = C(), G = c.gram, done = CS(c.id).gram || {};
  const topics = G.topics.map(t => `<details class="gtopic"><summary><span class="g-t">${esc(show(t.t, c))}</span><span class="g-lv">${t.lv}</span>${done[t.id] ? `<span class="g-done" aria-label="Practised">${I.check}</span>` : ''}</summary>
      <div class="g-body">${c.id === 'sr' ? show(t.body, c) : t.body}</div>
      <button class="btn primary" data-gram="${t.id}">Practice this · ${t.d.length} questions</button></details>`).join('');
  const vs = G.verbs;
  if (verbSel >= vs.length) verbSel = 0;
  const verbs = vs.length
    ? `<h2 class="sec-h">Verb tables</h2>
      <div class="verb-pick"><label for="verb-sel">Verb</label><select id="verb-sel">${vs.map((v, i) => `<option value="${i}" ${i === verbSel ? 'selected' : ''}>${esc(show(v[0], c))} · ${esc(v[1])}</option>`).join('')}</select></div>
      ${verbTableHtml(c, vs[verbSel])}
      <div class="end-btns left"><button class="btn primary" data-conj="${verbSel}">Drill this verb</button><button class="btn light" data-conj="all">Drill all ${vs.length} verbs</button></div>`
    : `<h2 class="sec-h">Verbs</h2><p class="muted">Chinese verbs never change their form. Time words, 了 and 在 do the job that verb endings do in other languages.</p>`;
  return `<div class="page narrow"><header class="page-h"><div><h1>Grammar</h1><p class="muted">Short explanations with tables, then practice. The unit tips on the Learn path cover the same points as they come up.</p></div><button class="btn primary" data-gram="all">Mixed practice</button></header>
    <div class="gtopics">${topics}</div>${verbs}</div>`;
}
function openRoleplay() {
  const c = C(), cs = CS(c.id);
  const rows = c.units.map((U, u) => {
    if (!U.story) return '';
    const open = cpOpen(c, u) || !!cs.cp[u];
    return `<button class="rp-row" data-start-rp="${u}" ${open ? '' : 'disabled'}><b>${esc(show(U.story.title, c))}</b><span>Unit ${u + 1} · ${esc(U.title)}${open ? '' : ' · finish the unit’s lessons to unlock'}</span></button>`;
  }).join('');
  sheet(`<h3>Conversations</h3><p class="muted">Take one part in a unit dialogue: listen to the other person, then choose what you say.</p><div class="rp-list">${rows}</div><div class="end-btns"><button class="btn ghost" data-close>Close</button></div>`);
}
function openPacks() {
  const c = C();
  const rows = c.packs.map((P, p) => [P, p]).sort((a, b) => a[0].u - b[0].u).map(([P, p]) => {
    const open = unitOpen(c, P.u), n = packLearned(c, P);
    return `<button class="rp-row" data-start-pack="${p}" ${open ? '' : 'disabled'}><b>${esc(P.title)}${n === P.words.length ? ` <span class="g-done" aria-label="All learned">${I.check}</span>` : ''}</b><span>${P.lv} · ${n} of ${P.words.length} learned${open ? '' : ` · opens with unit ${P.u + 1}`}</span></button>`;
  }).join('');
  sheet(`<h3>Word packs</h3><p class="muted">Extra vocabulary by theme, on top of the lessons. Each session teaches a few new words from the pack and reviews the ones you know; after that they come back in Smart review and Flashcards.</p><div class="rp-list">${rows}</div><div class="end-btns"><button class="btn ghost" data-close>Close</button></div>`);
}
function openListening() {
  const c = C(), cs = CS(c.id);
  const row = (key, title, sub, open, lock) => `<button class="rp-row" data-start-listen="${key}" ${open ? '' : 'disabled'}><b lang="${c.id}">${esc(show(title, c))}${cs.lis?.[key] ? ` <span class="g-done" aria-label="Done">${I.check}</span>` : ''}</b><span>${sub}${open ? '' : ` · ${lock}`}</span></button>`;
  const dlg = c.units.map((U, u) => U.story ? row('s' + u, U.story.title, `Unit ${u + 1} · ${esc(U.title)} · ${U.story.lines.length} lines`, cpOpen(c, u) || !!cs.cp[u], 'finish the unit’s lessons to unlock') : '').join('');
  const txt = (c.readings || []).map((rd, i) => [rd, i]).sort((a, b) => a[0].u - b[0].u).map(([rd, i]) => row('r' + i, rd.title, `${rd.lv} · ${esc(rd.en)} · ${rd.lines.length} sentences`, !!cs.cp[rd.u], `opens after the unit ${rd.u + 1} checkpoint`)).join('');
  sheet(`<h3>Listening</h3><p class="muted">Hear a whole dialogue or text before you see it, answer questions, then check with the text.</p><h4 class="sh-sub">Longer texts</h4><div class="rp-list">${txt}</div><h4 class="sh-sub">Dialogues</h4><div class="rp-list">${dlg}</div><div class="end-btns"><button class="btn ghost" data-close>Close</button></div>`);
}
function openReading() {
  const c = C(), cs = CS(c.id);
  const rows = c.readings.map((rd, i) => [rd, i]).sort((a, b) => a[0].u - b[0].u).map(([rd, i]) => {
    const open = !!cs.cp[rd.u];
    return `<button class="rp-row" data-start-read="${i}" ${open ? '' : 'disabled'}><b lang="${c.id}">${esc(show(rd.title, c))}${cs.read?.[i] ? ` <span class="g-done" aria-label="Read">${I.check}</span>` : ''}</b><span>${rd.lv} · ${esc(rd.en)} · about ${readWords(c, rd)} ${c.id === 'zh' ? 'characters' : 'words'}${open ? '' : ` · opens after the unit ${rd.u + 1} checkpoint`}</span></button>`;
  }).join('');
  sheet(`<h3>Reading</h3><p class="muted">Longer texts at your level. Read the whole text, then answer questions about it. Each one opens when you pass the checkpoint of the unit it builds on.</p><div class="rp-list">${rows}</div><div class="end-btns"><button class="btn ghost" data-close>Close</button></div>`);
}
function bars(n) { return `<span class="bars" role="img" aria-label="Strength ${n} of 4">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`; }
function wordRow(c, w, open) {
  const r = roman(w.t, w.r, c);
  return `<div class="wrow ${open ? '' : 'dim'}"><button class="say small" data-say="${esc(w.t)}" aria-label="Play ${esc(w.t)}">${I.speaker}</button><div class="wt"><b>${esc(show(w.t, c))}</b>${r ? `<small>${esc(r)}</small>` : ''}</div><div class="we">${esc(w.e)}</div>${bars(strength(c, w))}</div>`;
}
let wordQuery = '';
function viewWords() {
  const c = C(), q = wordQuery.trim().toLowerCase();
  const match = w => !q || [w.t, show(w.t, c), w.e, w.r || '', roman(w.t, w.r, c)].some(x => String(x).toLowerCase().includes(q));
  const groups = c.units.map((U, u) => {
    const ws = U.lessons.flatMap(L => L.words).filter(match);
    if (!ws.length) return '';
    return `<h2 class="sec-h">Unit ${u + 1} · ${esc(U.title)}</h2><div class="word-list">${ws.map(w => wordRow(c, w, lessonOpen(c, w.u, w.l))).join('')}</div>`;
  }).join('') + (c.packs || []).map(P => {
    const ws = P.words.filter(match);
    if (!ws.length) return '';
    return `<h2 class="sec-h">Word pack · ${esc(P.title)}</h2><div class="word-list">${ws.map(w => wordRow(c, w, unitOpen(c, P.u))).join('')}</div>`;
  }).join('');
  return `<div class="page"><header class="page-h"><div><h1>Words</h1><p class="muted">${learnedWords(c)} of ${c.words.length} words learned. The bars show how well you know each one.</p></div></header>
    <input type="search" id="word-search" class="search" placeholder="Search in ${esc(c.name)} or English" value="${esc(wordQuery)}" aria-label="Search words">
    <div id="word-groups">${groups || '<p class="muted">No words match.</p>'}</div></div>`;
}
function viewProfile() {
  const week = Array.from({ length: 7 }, (_, i) => { const d = daysAgo(6 - i); return { l: d.toLocaleDateString(undefined, { weekday: 'short' }), xp: S.days[dayKey(d)] || 0 }; });
  const max = Math.max(S.settings.goal, ...week.map(d => d.xp)) * 1.15;      // headroom, so the goal line stays clear of the numbers
  const totalWords = ORDER.reduce((n, id) => n + learnedWords(COURSES[id]), 0);
  return `<div class="page"><header class="page-h"><div><h1>Your progress</h1><p class="muted">Everything is saved in this browser, on this device only.</p></div></header>
    <div class="tiles">
      <div class="tile-stat">${I.flame}<b>${curStreak()}</b><span>Day streak</span></div>
      <div class="tile-stat">${I.star}<b>${S.best}</b><span>Best streak</span></div>
      <div class="tile-stat">${I.bolt}<b>${S.xp}</b><span>Total XP</span></div>
      <div class="tile-stat">${I.cards}<b>${totalWords}</b><span>Words learned</span></div>
    </div>
    <h2 class="sec-h">This week <small class="muted">Goal: ${S.settings.goal} XP a day</small></h2>
    <div class="weekchart">${week.map(d => `<div class="wc-col"><span class="wc-v">${d.xp || ''}</span><div class="wc-bar"><i style="height:${d.xp / max * 100}%"></i></div><small>${esc(d.l)}</small></div>`).join('')}<div class="wc-goal" style="bottom:calc(${S.settings.goal / max} * var(--wc-h) + 40px)"></div></div>
    <h2 class="sec-h">Courses</h2>
    <div class="course-prog">${ORDER.map(id => { const c = COURSES[id], p = Math.round(courseProgress(c) * 100); return `<button class="cp-row" data-course="${id}" style="--cc:${c.color}">${FLAG[id]}<div><b>${esc(c.name)}</b><small>${learnedWords(c)} words · ${S.c[id]?.xp | 0} XP</small></div><div class="meter"><i style="width:${p}%"></i></div><span>${p}%</span></button>`; }).join('')}</div>
    <h2 class="sec-h">Achievements</h2>
    <div class="achs">${ACH.map(a => `<div class="ach ${S.ach[a.id] ? 'got' : ''}">${I[a.icon]}<div><b>${esc(a.name)}</b><span>${esc(a.desc)}</span>${S.ach[a.id] ? `<small>Earned ${esc(S.ach[a.id])}</small>` : ''}</div></div>`).join('')}</div></div>`;
}
function viewSettings() {
  const st = S.settings;
  const sw = (id, on, label, hint) => `<label class="row-set"><span><b>${label}</b>${hint ? `<small>${hint}</small>` : ''}</span><input type="checkbox" class="switch" id="${id}" ${on ? 'checked' : ''}></label>`;
  const voiceRows = ORDER.map(id => { const c = COURSES[id], v = voiceFor(c); return `<div class="row-set"><span><b>${esc(c.name)}</b><small>${v ? `${esc(v.name)} (${esc(v.lang)})${id === 'sr' && !/^sr/i.test(v.lang) ? ': reads Serbian in Latin script' : ''}` : 'No voice installed: listening exercises are replaced'}</small></span><button class="btn light" data-say-test="${id}" ${v ? '' : 'disabled'}>Test</button></div>`; }).join('');
  return `<div class="page narrow"><header class="page-h"><div><h1>Settings</h1></div></header>
    <section class="set-group"><h2>Lessons</h2>
      <div class="row-set"><span><b>Daily goal</b></span><select id="set-goal" aria-label="Daily goal">${[10, 20, 30, 50].map(g => `<option value="${g}" ${st.goal === g ? 'selected' : ''}>${g} XP</option>`).join('')}</select></div>
      ${sw('set-sound', st.sound, 'Sound effects')}
      ${sw('set-autoplay', st.autoplay, 'Play audio automatically')}
      ${sw('set-unlimited', st.unlimited, 'Unlimited hearts', 'Mistakes never stop a lesson')}
    </section>
    <section class="set-group"><h2>Appearance</h2>
      <div class="row-set"><span><b>Theme</b></span><select id="set-theme" aria-label="Theme">${[['auto', 'Same as device'], ['light', 'Light'], ['dark', 'Dark']].map(([v, n]) => `<option value="${v}" ${st.theme === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
    </section>
    <section class="set-group"><h2>Writing</h2>
      ${sw('set-srlatin', st.srLatin, 'Serbian in Latin script', 'Show Serbian as latinica instead of ћирилица')}
      ${sw('set-roman', st.roman, 'Show pronunciation help', 'Pinyin for Chinese, transliteration for Russian and Ukrainian, the other script for Serbian')}
    </section>
    <section class="set-group"><h2>Speaking</h2>
      ${SRec ? sw('set-speechrec', st.speechRec, 'Check my pronunciation automatically', 'Uses your browser’s speech recognition. In Chrome and Edge, your recording is sent to Google or Microsoft to be transcribed; Safari uses Apple. When this is off, you record yourself and compare, and nothing leaves your device.')
        : '<p class="muted small">This browser has no speech recognition, so speaking practice uses recording and comparing instead. Nothing leaves your device.</p>'}
    </section>
    <section class="set-group"><h2>Audio</h2>
      <div class="row-set"><span><b>Speech speed</b></span><select id="set-rate" aria-label="Speech speed">${[[0.7, 'Slow'], [0.9, 'Normal'], [1, 'Fast']].map(([r, n]) => `<option value="${r}" ${st.rate === r ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      ${voiceRows}
      <p class="muted small">Voices come from your system. On a Mac: System Settings › Accessibility › Spoken Content › System voice › Manage Voices, then add Russian, Chinese (China mainland), French, Spanish (Mexico), Polish, Ukrainian and Serbian or Croatian. Reload OpenLingo afterwards.</p>
    </section>
    <section class="set-group"><h2>Your data</h2>
      <p class="muted small">Your progress is only in this browser, so clearing its data erases it. Save a backup now and then, or use one to move to another device.</p>
      <div class="end-btns left"><button class="btn primary" id="data-save">Save a backup file</button><button class="btn light" id="data-open">Restore from a file</button><input type="file" id="data-file" accept=".json,application/json" aria-label="Backup file" hidden></div>
      <p class="muted small">You can also copy your progress as text and paste it in the other browser.</p>
      <textarea id="data-box" rows="3" placeholder="Paste a progress copy here" aria-label="Progress data"></textarea>
      <div class="end-btns left"><button class="btn light" id="data-copy">Copy my progress</button><button class="btn light" id="data-load">Restore from box</button><button class="btn ghost danger-text" id="data-reset">Reset all progress</button></div>
    </section>
    <section class="set-group"><h2>How the courses are built</h2>
      <p class="muted small">Each course has sixty units. Units 1–10 cover the CEFR A1 topics: introductions, family, food, numbers and time, the city, daily life, shopping, home and routine, weather and hobbies, and the past and future. Units 11–20 cover A2: health, travel, work, services, cooking, feelings and opinions, comparisons, nature, technology and the news, and life stories. Units 21–30 cover B1: housing, education, complaints, relationships, culture, community, money, dreams, telling stories and giving advice. Units 31–40 cover B2: careers, the media, science and health, climate and energy, society, rights and justice, the economy, arts and criticism, history and identity, and debate. Units 41–50 cover C1: leadership, persuasion, law and official language, the mind, international relations, technology and ethics, language and literature, medicine and bioethics, cities and architecture, and values and ideas. Units 51–60 cover C2: nuance and irony, academic writing, negotiation and diplomacy, the courtroom, science and knowledge, proverbs and idioms (chengyu in Chinese), everyday slang, poetry and style, memory and legacy, and fine distinctions between near-synonyms and registers. Grammar is introduced in the order used by the syllabi below. Review uses spaced retrieval: items you miss come back the same day, and items you know return after 1, 2, 4, 8, 16 and 32 days. OpenLingo is vibe-coded: the app and all course content were written with an AI model (Claude), and no native speaker has checked them yet, so mistakes are likely. Please <a href="https://github.com/joshspsuedonym/openlingo/issues" target="_blank" rel="noopener">report anything that looks wrong</a>.</p>
      <h3 class="src-h">${esc(C().name)} sources</h3>${srcList(SOURCES[C().id] || [])}
      <h3 class="src-h">Method</h3>${srcList(SOURCES.all)}
    </section>
    <p class="muted small center">OpenLingo · free and open language courses · ${ORDER.map(id => COURSES[id].words.length).reduce((a, b) => a + b)} words, ${ORDER.map(id => COURSES[id].sents.length).reduce((a, b) => a + b)} sentences</p></div>`;
}

// ---------- sheets, menus, toasts
let sheetFrom = null;       // the control that opened the dialog gets the focus back
function closeSheet() {
  if (!$('#sheet')) return;
  $('#sheet').remove();
  if (sheetFrom?.isConnected) sheetFrom.focus({ preventScroll: true });
  sheetFrom = null;
}
function trapTab(ev) {      // Tab stays inside an open dialog
  const box = $('#quit-dlg') || $('#sheet');
  if (ev.key !== 'Tab' || !box) return;
  const f = $$('button:not(:disabled), a[href], input, select, textarea, summary', box);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1], out = !box.contains(document.activeElement);
  if (ev.shiftKey ? out || document.activeElement === first : out || document.activeElement === last) { ev.preventDefault(); (ev.shiftKey ? last : first).focus(); }
}
function sheet(html) {
  const from = $('#sheet') ? sheetFrom : document.activeElement;
  closeSheet();
  sheetFrom = from;
  const d = document.createElement('div');
  d.id = 'sheet'; d.className = 'dlg';
  d.innerHTML = `<div class="dlg-box" role="dialog" aria-modal="true" aria-labelledby="sheet-t">${html}</div>`;
  const h = d.querySelector('h3');
  if (h) h.id = 'sheet-t';
  document.body.appendChild(d);
  setTimeout(() => d.querySelector('.btn.primary, .btn')?.focus(), 30);
}
function openNode(u, l) {
  const c = C(), L = c.units[u].lessons[l], lv = lvl(c.id, u, l), open = lessonOpen(c, u, l);
  if (!open) return sheet(`<h3>${esc(L.title)}</h3><p class="muted">Finish the lessons before this one to unlock it.</p><div class="end-btns"><button class="btn ghost" data-close>OK</button></div>`);
  const words = L.words.map(w => `<span class="chip">${esc(show(w.t, c))}</span>`).join('');
  sheet(`<h3>${esc(L.title)}</h3><small class="muted sheet-meta">Unit ${u + 1} · Lesson ${l + 1}</small>
    <div class="lv-dots">${[1, 2, 3].map(i => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}<span>${lv >= 3 ? 'Mastered' : `Level ${lv} of 3`}</span></div>
    <p class="muted">${lv === 0 ? 'New words in this lesson:' : lv >= 3 ? 'You have mastered this lesson. Replay it any time for review.' : 'Each level asks for more: building sentences, then typing them.'}</p>
    <div class="chips">${words}</div>
    <div class="end-btns"><button class="btn primary" data-start="${u}.${l}">${lv >= 3 ? 'Review' : lv ? 'Continue' : 'Start'} · +10 XP</button><button class="btn ghost" data-close>Not now</button></div>`);
}
function openCheckpoint(u) {
  const c = C(), cs = CS(c.id);
  if (!cpOpen(c, u) && !cs.cp[u]) return sheet(`<h3>Unit ${u + 1} checkpoint</h3><p class="muted">Finish every lesson in this unit to unlock the checkpoint.</p><div class="end-btns"><button class="btn ghost" data-close>OK</button></div>`);
  sheet(`<h3>Unit ${u + 1} checkpoint</h3><p class="muted">${cs.cp[u] ? 'You passed this checkpoint. Take it again to keep the unit fresh.' : 'A mixed test of the whole unit. Pass it to unlock the next unit.'}</p><div class="end-btns"><button class="btn primary" data-start-cp="${u}">Start · +20 XP</button><button class="btn ghost" data-close>Not now</button></div>`);
}
function openStory(u) {
  const c = C(), U = c.units[u], st = U.story, cs = CS(c.id);
  if (!cpOpen(c, u) && !cs.cp[u]) return sheet(`<h3>Unit ${u + 1} story</h3><p class="muted">Finish every lesson in this unit to unlock its story.</p><div class="end-btns"><button class="btn ghost" data-close>OK</button></div>`);
  sheet(`<small class="muted">Unit ${u + 1} story</small><h3 lang="${c.id}">${esc(show(st.title, c))}</h3><p class="muted">A short conversation using this unit's words. Listen and read line by line, then answer ${st.q.length} questions. Stories never cost hearts.</p><div class="end-btns"><button class="btn primary" data-start-story="${u}">${cs.story?.[u] ? 'Read again' : 'Start'} · +15 XP</button><button class="btn ghost" data-close>Not now</button></div>`);
}
function openTips(u) {
  const c = C(), U = c.units[u];
  sheet(`<small class="muted">Unit ${u + 1} tips</small><h3>${esc(U.title)}</h3><div class="tips" lang="en">${U.tips}</div><div class="end-btns"><button class="btn primary" data-close>Got it</button></div>`);
  $('#sheet .dlg-box').classList.add('wide');
}
function openHeartsSheet() {
  sheet(`<h3>Out of hearts</h3><p class="muted">Hearts refill by one every 30 minutes (next in ${heartWait()} min). A practice session earns one right away, or turn on unlimited hearts in Settings.</p><div class="end-btns"><button class="btn primary" data-go-practice>Practice to earn a heart</button><button class="btn ghost" data-close>Later</button></div>`);
}
function courseMenu() {
  if ($('#menu')) return $('#menu').remove();
  const b = $('#course-btn').getBoundingClientRect();
  const m = document.createElement('div');
  m.id = 'menu'; m.className = 'menu';
  m.style.top = `${b.bottom + 8}px`; m.style.left = `${Math.max(8, b.left)}px`;
  m.innerHTML = ORDER.map(id => { const c = COURSES[id]; return `<button data-course="${id}" class="${id === S.course ? 'on' : ''}">${FLAG[id]}<span><b>${esc(c.name)}</b><small>${Math.round(courseProgress(c) * 100)}% complete</small></span></button>`; }).join('');
  document.body.appendChild(m);
  m.querySelector('button').focus();
}
let toastT;
function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}

// ---------- backup
function restore(text) {
  let o;
  try { o = JSON.parse(text); } catch (e) { o = null; }
  if (!o || typeof o !== 'object' || !o.settings || !o.c) return toast('That does not look like an OpenLingo progress copy.');
  const next = sanitize(o);
  const go = () => { S = next; save(); closeSheet(); render(); toast('Progress restored.'); };
  if (!S.xp) return go();
  sheet(`<h3>Replace your progress?</h3><p class="muted">The backup has ${next.xp} XP and this browser has ${S.xp} XP. Restoring replaces everything saved here.</p><div class="end-btns"><button class="btn primary" id="restore-go">Replace</button><button class="btn ghost" data-close>Cancel</button></div>`);
  $('#restore-go').onclick = ev => { ev.stopPropagation(); go(); };
}

// ---------- global events
document.addEventListener('click', ev => {
  if ($('#sess') && !$('#sess').hidden && $('#sess').contains(ev.target)) return onSessClick(ev);
  const t = ev.target.closest('button, a');
  if (!ev.target.closest('#menu') && !ev.target.closest('#course-btn')) $('#menu')?.remove();
  if ($('#sheet') && ev.target.id === 'sheet') return closeSheet();
  if (!t) return;
  const d = t.dataset;
  if (d.say !== undefined) return void speak(d.say);
  if (d.sayTest) { const c = COURSES[d.sayTest]; return void speak(c.units[0].lessons[0].words[0].t, false, c); }
  if (d.course) { S.course = d.course; save(); $('#menu')?.remove(); view = 'learn'; render.scrolled = false; if (location.hash !== '#learn') location.hash = 'learn'; render(); return; }
  if (d.goal) { S.settings.goal = +d.goal; save(); render(); return; }
  if (d.node) { const [u, l] = d.node.split('.').map(Number); return openNode(u, l); }
  if (d.cp !== undefined) return openCheckpoint(+d.cp);
  if (d.tips !== undefined) return openTips(+d.tips);
  if (d.story !== undefined) return openStory(+d.story);
  if (d.startStory !== undefined) return startSession('story', { u: +d.startStory });
  if (d.jump !== undefined) { const u = +d.jump; return sheet(`<h3>Jump to unit ${u + 1}?</h3><p class="muted">Pass a test of everything before it and the earlier units will be marked complete. The test ends at the third mistake.</p><div class="end-btns"><button class="btn primary" data-start-jump="${u}">Start test</button><button class="btn ghost" data-close>Not now</button></div>`); }
  if (d.start) { const [u, l] = d.start.split('.').map(Number); return startSession('lesson', { u, l }); }
  if (d.startCp !== undefined) return startSession('checkpoint', { u: +d.startCp });
  if (d.startJump !== undefined) return startSession('jump', { u: +d.startJump });
  if (d.goPractice !== undefined) return startSession('practice');
  if (d.lettersQuiz !== undefined) return startSession('letters');
  if (d.startKind) return startSession(d.startKind);
  if (d.audio !== undefined) return startAudio();
  if (d.roleplay !== undefined) return openRoleplay();
  if (d.reading !== undefined) return openReading();
  if (d.packs !== undefined) return openPacks();
  if (d.startPack !== undefined) return startSession('pack', { p: +d.startPack });
  if (d.listening !== undefined) return openListening();
  if (d.startListen !== undefined) return startSession('listen', { key: d.startListen });
  if (d.startRead !== undefined) return startSession('reading', { i: +d.startRead });
  if (d.startRp !== undefined) return startSession('roleplay', { u: +d.startRp });
  if (d.goGrammar !== undefined) { location.hash = 'grammar'; return; }
  if (d.gram) return startSession('grammar', { id: d.gram });
  if (d.conj) return startSession('conj', { v: d.conj === 'all' ? null : +d.conj });
  if (d.close !== undefined) return closeSheet();
  if (t.id === 'course-btn') return courseMenu();
  if (t.id === 'data-copy') {
    const txt = JSON.stringify(S);
    $('#data-box').value = txt;
    (navigator.clipboard?.writeText(txt) || Promise.reject()).then(() => toast('Progress copied.'), () => { $('#data-box').select(); toast('Select the text in the box and copy it.'); });
    return;
  }
  if (t.id === 'data-load') return restore($('#data-box').value);
  if (t.id === 'data-open') return $('#data-file').click();
  if (t.id === 'data-save') {
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
    a.href = url; a.download = `openlingo-${dayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast('Backup file saved.');
    return;
  }
  if (t.id === 'data-reset') {
    if (t.dataset.armed) { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } S = DEF(); save(); view = 'learn'; render(); toast('Progress reset.'); }
    else { t.dataset.armed = '1'; t.textContent = 'Tap again to erase everything'; setTimeout(() => { if (t.isConnected) { delete t.dataset.armed; t.textContent = 'Reset all progress'; } }, 4000); }
  }
});
document.addEventListener('input', ev => {
  if (ev.target.closest('#sess')) return onSessInput(ev);
  if (ev.target.id === 'word-search') {
    wordQuery = ev.target.value;
    const pos = ev.target.selectionStart;
    render();
    const s = $('#word-search'); s.focus(); s.setSelectionRange(pos, pos);
  }
});
document.addEventListener('change', ev => {
  const t = ev.target, st = S.settings;
  if (t.id === 'data-file') { const f = t.files[0]; t.value = ''; if (f) f.text().then(restore, () => toast('That file could not be read.')); return; }
  if (t.id === 'set-theme') { st.theme = t.value; save(); applyTheme(); return; }
  if (t.id === 'au-showtext') { if (au) { au.showText = t.checked; auUI(); } return; }
  if (t.id === 'verb-sel') { verbSel = +t.value; render(); $('#verb-sel')?.focus(); return; }
  const map = { 'set-sound': 'sound', 'set-autoplay': 'autoplay', 'set-unlimited': 'unlimited', 'set-srlatin': 'srLatin', 'set-roman': 'roman', 'set-speechrec': 'speechRec' };
  if (map[t.id]) { st[map[t.id]] = t.checked; save(); render(); return; }
  if (t.id === 'set-goal') { st.goal = +t.value; save(); render(); }
  if (t.id === 'set-rate') { st.rate = +t.value; save(); speak(C().units[0].lessons[0].words[0].t); }
});
document.addEventListener('keydown', trapTab);
document.addEventListener('keydown', onKey);
function route() {
  const h = location.hash.slice(1), from = view;
  if (VIEWS.some(v => v[0] === h)) view = h;
  closeSheet();
  if (view !== from) { window.scrollTo(0, 0); render.scrolled = false; }       // a new page starts at its top; Learn opens at your next lesson
  render();
  if (view !== from) $('#main')?.focus({ preventScroll: true });
}
window.addEventListener('hashchange', route);
setInterval(() => { if (!sess && view === 'learn' && S.course && !$('#sheet')) { const before = S.hearts; hearts(); if (S.hearts !== before) render(); } }, 60000);

route();
// test hook (used by the automated checks in tests/)
window.__OL = { checkTarget, audioPlan, buildGrammar, buildConj, get au() { return au; }, S: () => S, sanitize, normEn, checkEn, wordAccepts, translit, SR_LAT, RU_LAT, UK_LAT, COURSES, startSession, get sess() { return sess; }, grade };
}
