// OpenLingo app engine. Plain script, no build step. Progress is kept in localStorage.
{
'use strict';

const COURSES = window.OL_COURSES;
const ORDER = ['sr', 'ru', 'zh', 'fr'];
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
const translit = (s, map) => String(s).replace(/[Ѐ-ӿ]/g, ch => {
  const lo = ch.toLowerCase(), m = map[lo];
  if (m === undefined) return ch;
  return ch === lo ? m : m.charAt(0).toUpperCase() + m.slice(1);
});

// ---------- English answer checking
const CONTR = { "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "we're": 'we are', "they're": 'they are', "what's": 'what is', "where's": 'where is', "that's": 'that is', "there's": 'there is', "how's": 'how is', "don't": 'do not', "doesn't": 'does not', "isn't": 'is not', "aren't": 'are not', "can't": 'cannot', "won't": 'will not', "i'd": 'i would', "you'd": 'you would', "we'd": 'we would', "let's": 'let us', "i've": 'i have', "we've": 'we have' };
const NUM = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };
function normEn(s) {
  s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  s = s.split(' ').map(w => CONTR[w] || NUM[w] || w).join(' ');
  return s.replace(/\bcan not\b/g, 'cannot').replace(/\bokay\b/g, 'ok').replace(/\bmum\b/g, 'mom').replace(/'/g, '').replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// Words may differ by one letter only when both are 5+ letters long, so "he"/"she" are never confused.
function typoMatch(a, b) {
  const A = a.split(' '), B = b.split(' ');
  if (A.length !== B.length) return false;
  let t = 0;
  for (let i = 0; i < A.length; i++) {
    if (A[i] === B[i]) continue;
    if (A[i].length < 5 || B[i].length < 5 || lev(A[i], B[i]) > 1) return false;
    t++;
  }
  return t > 0;
}
const noArt = s => s.replace(/\b(a|an|the)\b/g, ' ').replace(/\s+/g, ' ').trim();
function checkEn(ans, accepts) {
  const n = normEn(ans);
  if (!n) return { ok: false };
  for (const x of accepts) if (normEn(x) === n) return { ok: true };
  for (const x of accepts) if (typoMatch(n, normEn(x))) return { ok: true, typo: x };
  for (const x of accepts) if (noArt(n) === noArt(normEn(x))) return { ok: true, art: x };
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
      s.a = rest.filter(x => x[0] !== '=');
      s.toks = toks(c, s.t);
      s.alts = rest.filter(x => x[0] === '=').map(x => toks(c, x.slice(1)));
      if (zh) { s.pins = s.r.split('|'); s.toks.forEach((t, k) => { c.tokPin[t] ??= s.pins[k]; }); }
      c.sents.push(s);
      return s;
    });
  }));
  if (zh) c.words.forEach(w => { c.tokPin[w.t] ??= w.r; });
  c.enPool = [...new Set(c.sents.flatMap(s => enToks(s.e)))];
}
ORDER.forEach(id => prep(COURSES[id]));

// ---------- state
const DEF = () => ({
  course: null,
  settings: { sound: true, goal: 20, unlimited: false, srLatin: false, roman: true, autoplay: true, rate: 0.9 },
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
      sound: bool('sound'), unlimited: bool('unlimited'), srLatin: bool('srLatin'), roman: bool('roman'), autoplay: bool('autoplay'),
      goal: [10, 20, 30, 50].includes(st.goal) ? st.goal : ds.goal,
      rate: [0.7, 0.9, 1].includes(st.rate) ? st.rate : ds.rate,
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
  if (c.id === 'ru') return translit(t, RU_LAT);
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
    else if (c.id === 'ru' && S.settings.roman) g = translit(p.replace(PUNCT, ''), RU_LAT) + (g ? ' · ' + g : '');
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
function speak(text, slow = false, c = C()) {
  const v = voiceFor(c);
  if (!v) return false;
  let t = String(text).replace(/\|/g, '');
  if (c.id === 'sr' && !/^sr/i.test(v.lang)) t = translit(t, SR_LAT);   // Croatian / Bosnian voices read Latin
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.voice = v; u.lang = v.lang; u.rate = slow ? 0.55 : S.settings.rate;
    speechSynthesis.speak(u);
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
};
const starPts = (cx, cy, r, rot = -90) => Array.from({ length: 10 }, (_, i) => {
  const a = (rot + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.382 : r;
  return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
}).join(' ');
const FLAG = {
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
  return buildMixed(c, words.length ? words : c.words.filter(w => w.u === 0), sents.length ? sents : c.sents.filter(s => s.u === 0), 6, Math.min(5, Math.max(3, sents.length)), true);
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
function storyLines(c, lines, n) {
  const names = [...new Set(lines.map(x => x.who))];
  return `<div class="story">${lines.slice(0, n).map((x, i) => {
    const r = roman(x.t, x.r, c);
    return `<div class="st-line ${names.indexOf(x.who) % 2 ? 'b' : 'a'} ${i === n - 1 ? 'last' : ''}">
      <button class="say small" data-say="${esc(x.t)}" aria-label="Play this line">${I.speaker}</button>
      <div class="st-body"><b class="st-who">${esc(x.who)}</b><p class="tgt-line">${hinted({ t: x.t }, c)}</p>${r ? `<small class="rom">${esc(r)}</small>` : ''}<p class="st-en">${esc(x.e)}</p></div>
      <button class="st-tr" data-line aria-pressed="false" aria-label="Show the English translation">EN</button></div>`;
  }).join('')}</div>`;
}
function buildLetters(c) {
  if (c.id === 'fr') {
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
      const tr = y => c.id === 'sr' ? translit(y[3], SR_LAT) : translit(y[3], RU_LAT);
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
  const e = sess.queue.shift();
  sess.cur = Object.assign(e, { picked: [], sel: null, text: '', matched: new Set(), lsel: null, rsel: null });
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
      <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i>${sess.combo >= 3 ? `<b class="combo">${sess.combo} in a row</b>` : ''}</div>
      ${lifeHtml}
    </div>
    <div class="sx-main"><div class="sx-inner">
      ${e.isNew ? '<span class="badge-new">New word</span>' : ''}
      <h2 class="sx-title">${esc(e.title)}</h2>
      <div id="sx-body">${renderBody(e, c)}</div>
    </div></div>
    <div class="sx-foot" id="sx-foot"></div>`;
  drawFoot();
  if (e.k === 'type') { const t = $('#sx-text'); t.value = e.text; setTimeout(() => t.focus(), 30); }
}
function renderBody(e, c) {
  if (e.k === 'story') return `<p class="muted st-help">${c.id === 'zh' ? 'Listen and read along with the pinyin. Tap EN for a translation.' : 'Listen and read. Hover a word for its meaning; tap EN for a translation.'}</p>${storyLines(c, e.lines, e.shown)}`;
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
  if (e.k === 'type') {
    return `${e.prompt}<textarea id="sx-text" class="type-box ${e.short ? 'short' : ''}" rows="${e.short ? 1 : 3}" placeholder="Type in English" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer in English"></textarea>`;
  }
  return '';
}
const hasAnswer = e => e.k === 'mc' ? e.sel != null : e.k === 'bank' ? e.picked.length > 0 : e.k === 'type' ? e.text.trim().length > 0 : false;
function drawFoot(res) {
  const f = $('#sx-foot'), e = sess.cur;
  f.className = 'sx-foot';
  if (sess.state === 'answer') {
    if (e.k === 'match') { f.innerHTML = '<div class="foot-in"><span class="muted">Match all five pairs</span></div>'; return; }
    if (e.k === 'story') { f.innerHTML = `<div class="foot-in"><span class="muted">Line ${e.shown} of ${e.lines.length}</span><button class="btn primary" id="sx-story">${e.shown < e.lines.length ? 'Continue' : 'Answer questions'}</button></div>`; setTimeout(() => $('#sx-story')?.focus(), 30); return; }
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
    if (e.meaning) msg += `<p>Meaning: ${esc(e.meaning)}</p>`;
  } else {
    msg = `<b class="fb-title">Correct solution:</b><p class="sol">${e.sol}</p>${e.meaning ? `<p>Meaning: ${esc(e.meaning)}</p>` : ''}`;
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
  $$('#sx-body .opt, #sx-body .tile, #sx-body .mt, #sx-text').forEach(b => { b.disabled = true; });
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
  } else if (s.kind === 'letters') { xp = 5; headline = 'Nice reading!'; }
  else if (s.kind === 'story') { (cs.story ||= {})[s.o.u] = true; xp = 15; headline = 'Story complete!'; award('story', newAch); }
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
      <div><small>Total XP</small><b>${xp}</b></div>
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
  if (t.dataset.line !== undefined) { const ln = t.closest('.st-line'); ln.classList.toggle('show-en'); t.setAttribute('aria-pressed', ln.classList.contains('show-en')); return; }
  switch (t.id) {
    case 'sx-quit': return quitAsk();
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
  if (ev.key === 'Escape') { closeSheet(); $('#menu')?.remove(); }
}

// ================= main views =================
let view = 'learn';
const VIEWS = [
  ['learn', 'Learn', 'path'], ['letters', 'Letters', 'letters'], ['practice', 'Practice', 'dumbbell'],
  ['words', 'Words', 'cards'], ['profile', 'Profile', 'user'], ['settings', 'Settings', 'gear'],
];
function render() {
  hearts();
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
      <main class="main" id="main">${({ learn: viewLearn, letters: viewLetters, practice: viewPractice, words: viewWords, profile: viewProfile, settings: viewSettings })[view]()}</main>
    </div>`;
  if (view === 'learn') { const cur = $('.node.current'); if (cur && !render.scrolled) { cur.scrollIntoView({ block: 'center' }); render.scrolled = true; } }
}

const lettersLabel = c => c.id === 'zh' ? 'Tones' : c.id === 'fr' ? 'Sounds' : 'Letters';
function viewWelcome() {
  return `<div class="welcome">
    <div class="wel-hero">
      <div class="logo big">${I.fish}<span>OpenLingo</span></div>
      <h1>Learn Serbian, Russian, Chinese or French, a few minutes a day.</h1>
      <p>Ten units per course, from greetings to talking about the past, following the CEFR A1 level. Short lessons, grammar tips, stories, spaced review and audio. Free and open, with no account: your progress stays on this computer.</p>
      <p class="note">This app and its courses were vibe-coded with AI and have not yet been checked by native speakers, so mistakes are likely. Double-check anything important.</p>
    </div>
    <h2 class="wel-h">I want to learn</h2>
    <div class="wel-courses">${ORDER.map(id => { const c = COURSES[id]; return `<button class="wel-card" data-course="${id}" style="--cc:${c.color}">${FLAG[id]}<b>${esc(c.name)}</b><span lang="${id}">${esc(c.native)}</span><small>${c.units.length} units · ${c.words.length} words · ${c.sents.length} sentences</small></button>`; }).join('')}</div>
    <h2 class="wel-h">Daily goal</h2>
    <div class="goal-pick">${[[10, 'Casual'], [20, 'Regular'], [30, 'Serious'], [50, 'Intense']].map(([g, n]) => `<button class="goal-opt ${S.settings.goal === g ? 'on' : ''}" data-goal="${g}"><b>${n}</b><span>${g} XP a day</span></button>`).join('')}</div>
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
        <div><small>Unit ${u + 1}</small><h2>${esc(U.title)}</h2><p>${esc(U.desc)}</p></div>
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
  if (c.id === 'fr') {
    return `<div class="page"><header class="page-h"><div><h1>French sounds</h1><p class="muted">French spelling follows patterns. Learn these and you can read most words aloud. Tap a card to hear an example.</p></div><button class="btn primary" data-letters-quiz>Practice sounds</button></header>${voiceNote}
      <div class="letters">${c.letters.map(x => `<button class="letter" data-say="${esc(x[3])}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small>${esc(x[2])}</small><small class="ex">${esc(x[3])} · ${esc(x[4])}</small></button>`).join('')}</div>
      <h2 class="sec-h">Rules to remember</h2>
      <div class="tips card">${FR_RULES}</div></div>`;
  }
  const lat = c.id === 'sr';
  return `<div class="page"><header class="page-h"><div><h1>${lat ? 'Serbian Cyrillic' : 'The Russian alphabet'}</h1><p class="muted">${lat ? 'Thirty letters, one sound each. Tap a letter to hear its example word.' : 'Thirty-three letters. Tap a letter to hear its example word.'}</p></div><button class="btn primary" data-letters-quiz>Practice letters</button></header>${voiceNote}
    <div class="letters">${c.letters.map(x => `<button class="letter" data-say="${esc(x[3])}"><b>${x[0]}<em>${x[0].toLowerCase()}</em></b><span>${esc(x[1])}</span><small>${esc(x[2])}</small><small class="ex">${esc(x[3])}${lat ? ` · ${esc(translit(x[3], SR_LAT))}` : ''} · ${esc(x[4])}</small></button>`).join('')}</div></div>`;
}

const FR_RULES = `
  <h3>Silent endings</h3><p>Final <b>-e</b>, <b>-s</b>, <b>-t</b>, <b>-d</b>, <b>-x</b> and <b>-z</b> are usually silent: <b>petit</b> “p’ti”, <b>deux</b> “deu”. The verb ending <b>-ent</b> is silent too: <b>ils parlent</b> sounds like <b>il parle</b>.</p>
  <h3>Careful with C, R, F, L</h3><p>These final consonants are usually pronounced: <b>avec, bonjour, neuf, il</b>. The big exception is <b>-er</b> at the end of verbs, said like é: <b>parler</b>.</p>
  <h3>Liaison</h3><p>A silent final consonant is pronounced when the next word starts with a vowel or silent h: <b>vous avez</b> “vou-za-vé”, <b>les amis</b> “lé-za-mi”. S and X link with a <b>z</b> sound.</p>
  <h3>Elision</h3><p>Short words drop their vowel before a vowel and take an apostrophe: <b>le + eau → l'eau</b>, <b>je + ai → j'ai</b>, <b>ne + aime → n'aime</b>.</p>
  <h3>Accents</h3><p><b>é</b> is a closed “ay”, <b>è</b> and <b>ê</b> an open “eh”, <b>ç</b> is always “s”. A diaeresis splits two vowels: <b>Noël</b>. Accents are part of the spelling.</p>
  <h3>Rhythm</h3><p>Syllables are even, with a light stress on the last syllable of a phrase: <b>je voudrais un café</b>.</p>`;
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
  return `<div class="page"><header class="page-h"><div><h1>Practice</h1><p class="muted">Practice never costs hearts, and each session earns 10 XP and one heart.</p></div></header>
    <div class="prac-grid">
      <button class="prac" data-go-practice><span class="prac-ic">${I.dumbbell}</span><b>Smart review</b><span>${due ? `${due} item${due === 1 ? '' : 's'} due for review` : 'Strengthen what you have learned'}</span></button>
      <button class="prac" data-letters-quiz ${c.id === 'zh' && !hasVoice(c) ? 'disabled' : ''}><span class="prac-ic">${I.letters}</span><b>${c.id === 'zh' ? 'Tone training' : c.id === 'fr' ? 'Sound drill' : 'Alphabet drill'}</b><span>${c.id === 'zh' ? 'Hear a syllable, pick the tone' : c.id === 'fr' ? 'Spelling patterns and words you hear' : 'Read letters and whole words'}</span></button>
    </div>
    <h2 class="sec-h">Weakest words</h2>
    ${weak.length ? `<div class="word-list">${weak.map(w => wordRow(c, w, true)).join('')}</div>` : `<p class="muted">Words appear here after your first lesson. You have learned ${learned} so far.</p>`}</div>`;
}
function bars(n) { return `<span class="bars" aria-label="Strength ${n} of 4">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`; }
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
  }).join('');
  return `<div class="page"><header class="page-h"><div><h1>Words</h1><p class="muted">${learnedWords(c)} of ${c.words.length} words learned. The bars show how well you know each one.</p></div></header>
    <input type="search" id="word-search" class="search" placeholder="Search in ${esc(c.name)} or English" value="${esc(wordQuery)}" aria-label="Search words">
    <div id="word-groups">${groups || '<p class="muted">No words match.</p>'}</div></div>`;
}
function viewProfile() {
  const week = Array.from({ length: 7 }, (_, i) => { const d = daysAgo(6 - i); return { l: d.toLocaleDateString(undefined, { weekday: 'short' }), xp: S.days[dayKey(d)] || 0 }; });
  const max = Math.max(S.settings.goal, ...week.map(d => d.xp));
  const totalWords = ORDER.reduce((n, id) => n + learnedWords(COURSES[id]), 0);
  return `<div class="page"><header class="page-h"><div><h1>Your progress</h1><p class="muted">Everything is saved in this browser on this computer.</p></div></header>
    <div class="tiles">
      <div class="tile-stat">${I.flame}<b>${curStreak()}</b><span>Day streak</span></div>
      <div class="tile-stat">${I.star}<b>${S.best}</b><span>Best streak</span></div>
      <div class="tile-stat">${I.bolt}<b>${S.xp}</b><span>Total XP</span></div>
      <div class="tile-stat">${I.cards}<b>${totalWords}</b><span>Words learned</span></div>
    </div>
    <h2 class="sec-h">This week</h2>
    <div class="weekchart">${week.map(d => `<div class="wc-col"><span class="wc-v">${d.xp}</span><div class="wc-bar"><i style="height:${d.xp / max * 100}%"></i></div><small>${esc(d.l)}</small></div>`).join('')}<div class="wc-goal" style="bottom:calc(${S.settings.goal / max} * var(--wc-h) + 40px)"><span>Goal ${S.settings.goal}</span></div></div>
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
      <div class="row-set"><span><b>Daily goal</b></span><select id="set-goal">${[10, 20, 30, 50].map(g => `<option value="${g}" ${st.goal === g ? 'selected' : ''}>${g} XP</option>`).join('')}</select></div>
      ${sw('set-sound', st.sound, 'Sound effects')}
      ${sw('set-autoplay', st.autoplay, 'Play audio automatically')}
      ${sw('set-unlimited', st.unlimited, 'Unlimited hearts', 'Mistakes never stop a lesson')}
    </section>
    <section class="set-group"><h2>Writing</h2>
      ${sw('set-srlatin', st.srLatin, 'Serbian in Latin script', 'Show Serbian as latinica instead of ћирилица')}
      ${sw('set-roman', st.roman, 'Show pronunciation help', 'Pinyin for Chinese, transliteration for Russian, the other script for Serbian')}
    </section>
    <section class="set-group"><h2>Audio</h2>
      <div class="row-set"><span><b>Speech speed</b></span><select id="set-rate">${[[0.7, 'Slow'], [0.9, 'Normal'], [1, 'Fast']].map(([r, n]) => `<option value="${r}" ${st.rate === r ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      ${voiceRows}
      <p class="muted small">Voices come from your system. On a Mac: System Settings › Accessibility › Spoken Content › System voice › Manage Voices, then add Russian, Chinese (China mainland), French and Serbian or Croatian. Reload OpenLingo afterwards.</p>
    </section>
    <section class="set-group"><h2>Your data</h2>
      <p class="muted small">Copy your progress to move it to another browser, or paste a copy here to restore it.</p>
      <textarea id="data-box" rows="3" placeholder="Paste a progress copy here" aria-label="Progress data"></textarea>
      <div class="end-btns left"><button class="btn light" id="data-copy">Copy my progress</button><button class="btn light" id="data-load">Restore from box</button><button class="btn ghost danger-text" id="data-reset">Reset all progress</button></div>
    </section>
    <section class="set-group"><h2>How the courses are built</h2>
      <p class="muted small">Each course has ten units covering the CEFR A1 topics: introductions, family, food, numbers and time, the city, daily life, shopping, home and routine, weather and hobbies, and the past and future. Grammar is introduced in the order used by the syllabi below. Review uses spaced retrieval: items you miss come back the same day, and items you know return after 1, 2, 4, 8, 16 and 32 days. OpenLingo is vibe-coded: the app and all course content were written with an AI model (Claude), and no native speaker has checked them yet, so mistakes are likely. Please <a href="https://github.com/joshspsuedonym/openlingo/issues" target="_blank" rel="noopener">report anything that looks wrong</a>.</p>
      <h3 class="src-h">${esc(C().name)} sources</h3>${srcList(SOURCES[C().id] || [])}
      <h3 class="src-h">Method</h3>${srcList(SOURCES.all)}
    </section>
    <p class="muted small center">OpenLingo · free and open language courses · ${ORDER.map(id => COURSES[id].words.length).reduce((a, b) => a + b)} words, ${ORDER.map(id => COURSES[id].sents.length).reduce((a, b) => a + b)} sentences</p></div>`;
}

// ---------- sheets, menus, toasts
function closeSheet() { $('#sheet')?.remove(); }
function sheet(html) {
  closeSheet();
  const d = document.createElement('div');
  d.id = 'sheet'; d.className = 'dlg';
  d.innerHTML = `<div class="dlg-box" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(d);
  setTimeout(() => d.querySelector('.btn.primary, .btn')?.focus(), 30);
}
function openNode(u, l) {
  const c = C(), L = c.units[u].lessons[l], lv = lvl(c.id, u, l), open = lessonOpen(c, u, l);
  if (!open) return sheet(`<h3>${esc(L.title)}</h3><p class="muted">Finish the lessons before this one to unlock it.</p><div class="end-btns"><button class="btn ghost" data-close>OK</button></div>`);
  const words = L.words.map(w => `<span class="chip">${esc(show(w.t, c))}</span>`).join('');
  sheet(`<small class="muted">Unit ${u + 1} · Lesson ${l + 1}</small><h3>${esc(L.title)}</h3>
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
  if (d.close !== undefined) return closeSheet();
  if (t.id === 'course-btn') return courseMenu();
  if (t.id === 'data-copy') {
    const txt = JSON.stringify(S);
    $('#data-box').value = txt;
    (navigator.clipboard?.writeText(txt) || Promise.reject()).then(() => toast('Progress copied.'), () => { $('#data-box').select(); toast('Select the text in the box and copy it.'); });
    return;
  }
  if (t.id === 'data-load') {
    try {
      const o = JSON.parse($('#data-box').value);
      if (!o || typeof o !== 'object' || !o.settings || !o.c) throw new Error('bad');
      S = sanitize(o); save(); render(); toast('Progress restored.');
    } catch (e) { toast('That does not look like an OpenLingo progress copy.'); }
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
  const map = { 'set-sound': 'sound', 'set-autoplay': 'autoplay', 'set-unlimited': 'unlimited', 'set-srlatin': 'srLatin', 'set-roman': 'roman' };
  if (map[t.id]) { st[map[t.id]] = t.checked; save(); render(); return; }
  if (t.id === 'set-goal') { st.goal = +t.value; save(); render(); }
  if (t.id === 'set-rate') { st.rate = +t.value; save(); speak(C().units[0].lessons[0].words[0].t); }
});
document.addEventListener('keydown', onKey);
function route() {
  const h = location.hash.slice(1);
  if (VIEWS.some(v => v[0] === h)) view = h;
  closeSheet();
  render();
  $('#main')?.focus?.();
}
window.addEventListener('hashchange', route);
setInterval(() => { if (!sess && view === 'learn' && S.course && !$('#sheet')) { const before = S.hearts; hearts(); if (S.hearts !== before) render(); } }, 60000);

route();
// test hook (used by the automated checks in tests/)
window.__OL = { S: () => S, sanitize, normEn, checkEn, wordAccepts, translit, SR_LAT, RU_LAT, COURSES, startSession, get sess() { return sess; }, grade };
}
