// Plays every grammar topic, verb drill and practice mode (writing, speaking, handwriting,
// flashcards, conversations, reading) in every course, and checks the target-language answer checker.
// Run: npm run modes  (set CHROME_PATH to use a browser you already have)
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const URL = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = path.join(here, 'screenshots');
fs.mkdirSync(SHOTS, { recursive: true });
const ALL = ['sr', 'ru', 'zh', 'fr', 'es', 'pl', 'uk'];
const RUN = process.env.COURSE ? process.env.COURSE.split(',') : ALL;       // COURSE=es runs one course
if (!RUN.every(id => ALL.includes(id))) { console.error('Use COURSE=sr,ru,zh,fr,es,pl,uk'); process.exit(2); }

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errors.push('network request: ' + r.url()); });
await page.goto(URL);
const shot = n => page.screenshot({ path: `${SHOTS}/${n}.png` });
const shotted = new Set();
const counts = {};

// answers the current exercise correctly (or wrongly once, to see the feedback)
async function step(wrong, tag) {
  const k = await page.evaluate(() => { const s = window.__OL.sess; return s.cur ? s.cur.k : null; });
  counts[k] = (counts[k] || 0) + 1;
  const key = tag + '-' + k;
  if (!shotted.has(key)) { shotted.add(key); await shot('m-' + key); }
  if (k === 'mc') {
    const ans = await page.evaluate(() => window.__OL.sess.cur.ans);
    const pickI = wrong ? (ans + 1) % (await page.$$('.opt')).length : ans;
    await page.click(`.opt[data-opt="${pickI}"]`); await page.click('#sx-check');
  } else if (k === 'match') {
    const ids = await page.evaluate(() => window.__OL.sess.cur.pairs.map(p => p.id));
    for (const id of ids) { await page.click(`.mt[data-m="l"][data-id="${id}"]`); await page.click(`.mt[data-m="r"][data-id="${id}"]`); }
  } else if (k === 'type') {
    const a = await page.evaluate(() => window.__OL.sess.cur.accepts[0]);
    await page.fill('#sx-text', wrong ? 'xyz' : a); await page.click('#sx-check');
  } else if (k === 'write') {
    const a = await page.evaluate(() => window.__OL.sess.cur.answers[0].replace(/\|/g, ''));
    await page.fill('#sx-text', wrong ? 'xyz' : a); await page.click('#sx-check');
  } else if (k === 'speak') {
    // Real recording needs the operating system's microphone permission, which a test browser
    // can't grant; check that the self-check buttons work while the microphone is pending.
    await page.click('#sp-mic');
    await page.waitForFunction(() => /microphone|Recording|record/i.test(document.querySelector('.sp-status')?.textContent || ''), null, { timeout: 5000 });
    if (!shotted.has(key + '2')) { shotted.add(key + '2'); await shot('m-' + key + '-after'); }
    await page.click(wrong ? '#sx-selfbad' : '#sx-selfok');
  } else if (k === 'draw') {
    const b = await page.$eval('#dp', el => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
    await page.mouse.move(b[0] + b[2] * 0.3, b[1] + b[3] * 0.3); await page.mouse.down();
    await page.mouse.move(b[0] + b[2] * 0.6, b[1] + b[3] * 0.7, { steps: 6 }); await page.mouse.up();
    await page.click('#sx-check');
    if (!shotted.has(key + '2')) { shotted.add(key + '2'); await shot('m-' + key + '-reveal'); }
    await page.click(wrong ? '#sx-selfbad' : '#sx-selfok');
  } else if (k === 'story') {
    if (!shotted.has(key + 'en')) {
      shotted.add(key + 'en');
      if (await page.evaluate(() => window.__OL.sess.cur.listen)) await page.click('#sx-body .st-again summary');   // listening hides the text
      await page.click('.st-line .st-tr'); await shot('m-' + key + '-en');
    }
    await page.click('#sx-story');
    return 'next';
  } else if (k === 'card') {
    await page.click('#sx-flip');
    if (!shotted.has(key + '2')) { shotted.add(key + '2'); await shot('m-' + key + '-back'); }
    await page.click(wrong ? '#sx-again' : '#sx-good');
    return 'next';
  } else throw new Error('unexpected exercise ' + k);
  const good = await page.$('.sx-foot.good');
  if (!wrong && !good) throw new Error(`${tag} expected correct, foot: ` + (await page.textContent('#sx-foot')).slice(0, 200));
  if (wrong && good) throw new Error(`${tag} expected wrong`);
  if (wrong && !shotted.has(key + 'w')) { shotted.add(key + 'w'); await shot('m-' + key + '-wrong'); }
  await page.click('#sx-next');
  return 'next';
}
async function play(tag, wrongAt = -1) {
  for (let i = 0; i < 60; i++) {
    if (await page.$('.end')) { const t = await page.textContent('.end h2'); await page.click('#end-close'); return t; }
    await step(i === wrongAt, tag);
  }
  throw new Error(tag + ' never ended');
}

for (const cid of RUN) {
  await page.evaluate(() => { location.hash = 'learn'; });
  if (await page.$(`.wel-card[data-course="${cid}"]`)) await page.click(`.wel-card[data-course="${cid}"]`);
  else { await page.click('#course-btn'); await page.click(`#menu [data-course="${cid}"]`); }
  await page.waitForSelector('.path');
  // unlock unit 1's conversation as if its lessons were done
  await page.evaluate(id => { const S = window.__OL.S(); S.c[id] ||= { les: {}, cp: {}, srs: {}, acc: {}, xp: 0 }; S.c[id].cp[0] = true; }, cid);

  await page.evaluate(() => { location.hash = 'grammar'; });
  await page.waitForSelector('.gtopic');
  const topics = await page.$$eval('.gtopic [data-gram]', b => b.map(x => x.dataset.gram));
  await page.click('.gtopic summary');
  await shot(`m-${cid}-grammar`);
  if (await page.$('.verb-table')) { await page.$eval('.verb-table', el => el.scrollIntoView()); await shot(`m-${cid}-verbs`); }
  for (const [n, id] of topics.entries()) {
    await page.evaluate(() => { location.hash = 'grammar'; });
    await page.$eval(`.gtopic [data-gram="${id}"]`, b => b.click());
    await play(`${cid}-gram`, n === 0 ? 1 : -1);
  }
  await page.click('[data-gram="all"]'); console.log(cid, 'mixed grammar:', await play(`${cid}-gramall`));
  if (await page.$('[data-conj="all"]')) {
    await page.click('[data-conj="all"]'); console.log(cid, 'verbs:', await play(`${cid}-conj`, 2));
    await page.selectOption('#verb-sel', '2'); await page.click('[data-conj="2"]'); await play(`${cid}-conj1`);
  }
  await page.evaluate(() => { location.hash = 'practice'; });
  await page.waitForSelector('.prac-grid');
  await shot(`m-${cid}-practice`);
  for (const kind of ['writing', 'speaking', 'draw', 'cards']) {
    if (!await page.$(`[data-start-kind="${kind}"]`)) continue;
    await page.click(`[data-start-kind="${kind}"]`);
    console.log(cid, kind + ':', await play(`${cid}-${kind}`, 1));
    await page.evaluate(() => { location.hash = 'practice'; });
  }
  await page.click('[data-roleplay]'); await shot(`m-${cid}-rp-sheet`);
  await page.click('[data-start-rp="0"]'); console.log(cid, 'conversation:', await play(`${cid}-rp`, 0));
  const audioOff = await page.$eval('[data-audio]', b => b.disabled);
  const plan = await page.evaluate(id => { const c = window.__OL.COURSES[id], p = window.__OL.audioPlan(c);
    const ok = p.items.every(it => { const idx = p.steps.map((s, i) => s.it === it ? [s.t, i] : null).filter(Boolean); return idx.length === 4 && idx[0][0] === 'intro'; });
    return { items: p.items.length, steps: p.steps.length, ok }; }, cid);
  console.log(cid, 'audio plan:', JSON.stringify(plan), audioOff ? '(no voices here, so the button is disabled)' : '');
  if (!plan.ok || plan.items < 4) errors.push(cid + ' audio plan is wrong');
  // reading texts: locked until their unit's checkpoint, then playable
  await page.evaluate(() => { location.hash = 'practice'; });
  await page.click('[data-reading]'); await shot(`m-${cid}-read-sheet`);
  const nRead = await page.$$eval('[data-start-read]', b => b.length);
  if (!await page.$('[data-start-read]:disabled')) errors.push(cid + ' readings should start locked');
  await page.evaluate(id => { const S = window.__OL.S(); for (let u = 0; u < window.OL_COURSES[id].units.length; u++) S.c[id].cp[u] = true; }, cid);
  for (let i = 0; i < nRead; i++) {
    await page.evaluate(() => { location.hash = 'learn'; }); await page.evaluate(() => { location.hash = 'practice'; });
    await page.click('[data-reading]');
    await page.click(`[data-start-read="${i}"]`);
    const r = await play(`${cid}-read`, i === 0 ? 2 : -1);
    if (i === 0) console.log(cid, 'reading:', r);
  }
  const nDone = await page.evaluate(id => Object.keys(window.__OL.S().c[id].read || {}).length, cid);
  console.log(cid, `readings: ${nDone} of ${nRead} done`);
  if (nDone !== nRead || nRead < 4) errors.push(cid + ' readings not all marked done');
  // word packs: the sheet lists them, and a session puts pack words into spaced repetition
  await page.evaluate(() => { location.hash = 'learn'; }); await page.evaluate(() => { location.hash = 'practice'; });
  await page.click('[data-packs]'); await shot(`m-${cid}-packs-sheet`);
  const nPack = await page.$$eval('[data-start-pack]', b => b.length);
  const p0 = await page.$eval('[data-start-pack]:not([disabled])', b => b.dataset.startPack);
  await page.click(`[data-start-pack="${p0}"]`);
  console.log(cid, `pack (${nPack} packs):`, await play(`${cid}-pack`, 1));
  const packSeen = await page.evaluate(([id, p]) => window.__OL.COURSES[id].packs[p].words.filter(w => window.__OL.S().c[id].srs[w.id]).length, [cid, +p0]);
  if (packSeen < 5) errors.push(cid + ' pack words not added to review');
  // listening: a dialogue and a text, heard first; works without a voice (questions still answerable)
  for (const key of ['s0', 'r0']) {
    await page.evaluate(([k]) => window.__OL.startSession('listen', { key: k }), [key]);
    const r = await play(`${cid}-listen-${key}`, key === 's0' ? 1 : -1);
    if (key === 's0') { console.log(cid, 'listening:', r); }
  }
  const lis = await page.evaluate(id => Object.keys(window.__OL.S().c[id].lis || {}).sort().join(','), cid);
  if (lis !== 'r0,s0') errors.push(cid + ' listening not marked done: ' + lis);
  const st = await page.evaluate(id => window.__OL.S().c[id].gram, cid);
  if (Object.keys(st || {}).length !== topics.length) errors.push(cid + ' grammar topics not all marked done');
}

// target-language answer checking
const checks = await page.evaluate(() => {
  const { checkTarget, COURSES } = window.__OL;
  const zhItem = { pins: ['wǒ', 'shì', 'xuésheng'] };
  const T = (id, text, ans, exp, item, wantNote, strict) => { const r = checkTarget(COURSES[id], text, ans, item, strict); return { id, text, ok: r.ok === exp && (!wantNote || !!(r.note || r.typo)), r }; };
  return [
    T('ru', 'chitaem', ['читает'], false, null, false, true),
    T('ru', 'chitaet', ['читает'], true, null, true, true),
    T('uk', 'idu', ['їду'], false, null, false, true),
    T('uk', 'yidu', ['їду'], true, null, true, true),
    T('uk', 'іду', ['їду'], false),
    T('uk', 'Я їду додому', ['Я іду додому'], false),
    T('es', 'Tú soy Ana.', ['Soy Ana.'], false),
    T('es', 'Yo soy Ana.', ['Soy Ana.'], true),
    T('es', 'Tú eres Luis.', ['Eres Luis.'], true),
    T('zh', 'ma3', ['妈'], true, { pins: ['mā'] }, true),
    T('zh', 'wo3 shi4 xue5sheng2', ['我是学生'], true, zhItem, true),
    ...[['ma1', '妈', ['mā']], ['wo3 shi4 xue2sheng5', '我是学生', zhItem.pins],
        ['zhong1guo2', '中国', ['zhōngguó']]].map(([text, answer, pins]) => {
      const r = checkTarget(COURSES.zh, text, [answer], { pins });
      return { text, ok: r.ok && !r.note, r };
    }),
    // the subject is optional with every verb, not only those in the verb tables
    T('es', 'Yo leo un libro', ['Leo un libro.'], true),
    T('es', 'Yo no entiendo', ['No entiendo.'], true),
    T('es', 'Nosotros cenamos a las ocho', ['Cenamos a las ocho.'], true),
    T('es', 'No renunciaría a mi trabajo', ['Yo no renunciaría a mi trabajo.'], true),
    T('es', 'Tú leo un libro', ['Leo un libro.'], false),
    T('es', 'Tú hermano es alto', ['Tu hermano es alto.'], true, null, true),
    // ї typed as і is a slip unless it makes another word
    T('uk', 'Я з Украіни', ['Я з України.'], true, null, true),
    T('uk', 'Поізд швидкий', ['Поїзд швидкий.'], true, null, true),
    T('uk', 'Ya im khlib', ['Я їм хліб.'], true, null, true),
    T('uk', 'Ya idu dodomu', ['Я їду додому.'], false),
    // pinyin may leave out spaces and apostrophes, with marks or numbers
    ...[['wǒnǚérhěnxiǎo', true], ['wǒ nǚér hěn xiǎo', true], ['wo3nv3er2hen3xiao3', true], ['wǒnǔerhěnxiǎo', false], ['wǒ nǘěr hěn xiǎo', false]].map(([text, clean]) => {
      const r = checkTarget(COURSES.zh, text, ['我女儿很小。'], { pins: ['wǒ', "nǚ'ér", 'hěn', 'xiǎo'] });
      return { text, ok: r.ok && !r.note === clean, r };
    }),
    T('ru', 'Я студент', ['Я студент.'], true),
    T('ru', 'ya student', ['Я студент.'], true, null, true),
    T('ru', 'Мы живем в Москве', ['Мы живём в Москве.'], true),
    T('ru', 'Я студентка', ['Я студент.'], false),
    T('fr', 'Je suis etudiant', ['Je suis étudiant.'], true, null, true),
    T('fr', "j'ai vingt ans", ["J'ai vingt ans."], true),
    T('fr', 'parle', ['parles'], false, null, false, true),
    T('fr', 'etes', ['êtes'], true, null, true, true),
    T('ru', 'говорит', ['говорят'], false, null, false, true),
    T('fr', 'Il est tres fatigue', ['Il est très fatigué.'], true, null, true),
    T('es', 'soy de mexico', ['Soy de México.'], true, null, true),
    T('es', 'Yo soy de México', ['Soy de México.'], true),
    T('es', 'Ella come pan', ['Él come pan.'], false),
    T('es', 'hablo', ['habló'], false, null, false, true),
    T('es', 'esta', ['está'], false, null, false, true),
    T('es', 'está', ['está'], true, null, false, true),
    T('es', 'esta\u0301', ['está'], true, null, false, true),
    T('es', 'yo estoy', ['estoy'], true, null, false, true),
    T('es', 'Ella esta en casa', ['Ella está en casa.'], true, null, true),
    T('es', 'hablas', ['habla'], false, null, false, true),
    T('pl', 'Dziekuje, jestem zmeczony', ['Dziękuję, jestem zmęczony.'], true, null, true),
    T('pl', 'Jestem głodna', COURSES.pl.sents.filter(s => s.t === 'Jestem głodny.').flatMap(s => [s.t, ...s.also]), true),
    T('pl', 'mały dom', ['Mały dom.'], true),
    T('pl', 'Ja mam brata', ['Mam brata.'], true),
    T('pl', 'Mam siostra', ['Mam brata.'], false),
    T('pl', 'pije', ['piję'], false, null, false, true),
    T('pl', 'mogl', ['mógł'], false, null, false, true),
    T('uk', 'dyakuyu, ya vtomlenyi', ['Дякую, я втомлений.'], true, null, true),
    T('uk', 'Ya zhyvu v Kyievi', ['Я живу в Києві.'], true, null, true),
    T('uk', 'Ya lyublyu chai', ['Я люблю каву.'], false),
    T('uk', 'Kava', ['Кава'], true, null, true),
    T('uk', 'Я живу в Києві', ['Я живу у Києві.'], true, null, false),
    T('uk', 'Оля і Марко йдуть зі мною', ['Оля й Марко ідуть із мною.'], true, null, false),
    T('uk', 'Люблю каву', ['Я люблю каву.'], true),
    T('uk', 'п’ять', ["п'ять"], true, null, false),
    T('uk', 'Я люблю чай', ['Я люблю каву.'], false),
    T('uk', 'ім', ['їм'], false, null, false, true),
    T('uk', 'пишет', ['пише'], false, null, false, true),
    T('uk', 'йдеш', ['ідеш'], true, null, false, true),
    T('pl', 'ja piję', ['piję'], true, null, false, true),
    T('sr', 'Ja sam student', ['Ја сам студент.'], true),
    T('sr', 'Zivim u Beogradu', ['Живим у Београду.'], true, null, true),
    T('sr', 'Живим у Београду', ['Живим у Београду.'], true),
    T('sr', 'Ja sam studentkinja', ['Ја сам студент.'], false),
    T('zh', '我是学生', ['我|是|学生。'], true, zhItem),
    T('zh', 'wo shi xuesheng', ['我|是|学生。'], true, zhItem, true),
    T('zh', 'wǒ shì xuésheng', ['我|是|学生。'], true, zhItem),
    T('zh', 'wǒ shí xuésheng', ['我|是|学生。'], true, zhItem, true),
    T('zh', 'ni shi xuesheng', ['我|是|学生。'], false, zhItem),
    // sentences about the speaker accept a man's and a woman's form
    ...[['sr', 'Болестан сам.', 'Болесна сам'], ['ru', 'Я устала после работы.', 'Я устал после работы'], ['fr', 'Je suis étudiant.', 'Je suis étudiante'], ['es', 'Estoy enfermo.', 'Estoy enferma'], ['uk', 'Я голодний.', 'Я голодна']]
      .map(([id, s, typed]) => T(id, typed, COURSES[id].sents.filter(x => x.t === s).flatMap(x => [x.t, ...x.also]), true)),
    // a wrong ending or another real word is a mistake; a slip that makes no word is a typo
    T('sr', 'Пијем кафа', ['Пијем кафу.'], false),
    T('sr', 'Живим Београду', ['Живим у Београду.'], false),
    T('ru', 'Он читает книга каждый день', ['Он читает книгу каждый день.'], false),
    T('ru', 'Она читает книгу каждый день', ['Он читает книгу каждый день.'], false),
    T('ru', 'On chitayet knigu', ['Он читает книгу.'], true, null, true),
    T('fr', 'Je peux un café', ['Je veux un café.'], false),
    T('fr', 'Je voudrias un café', ['Je voudrais un café.'], false),
    T('fr', 'Je voudrais un caffé', ['Je voudrais un café.'], true),
    T('es', 'Quiero uma cervezza', ['Quiero una cerveza.'], false),
    T('es', 'Quiero una cervezza', ['Quiero una cerveza.'], true),
    T('es', 'Quiero unacerveza', ['Quiero una cerveza.'], true),
    T('es', 'Tenga dos hermanos', ['Tengo dos hermanos.'], false),
    T('uk', 'Я живу у великий квартирі', ['Я живу у великій квартирі.'], false),
    T('uk', 'Я працюю в офіссі', ['Я працюю в офісі.'], true),
    T('pl', 'Mam brat', ['Mam brata.'], false),
    T('pl', 'Dziękuję, jestem zmęczomy', ['Dziękuję, jestem zmęczony.'], true),
    T('zh', '他是我的好朋友', ['她|是|我|的|好|朋友。'], false),
    T('zh', '他是我的好朋友', ['她|是|我|的|好|朋友。'], true, { heard: true }),
    T('zh', '我喜欢喝中国茶', ['我|不|喜欢|喝|中国|茶。'], false),
    T('zh', '你是学生', ['我|是|学生。'], false, zhItem),
  ];
});
// a woman's form counts as correct, not as a typo, and accent help shows the form that was typed
const forms = await page.evaluate(() => {
  const { checkTarget, COURSES } = window.__OL, A = ['Jestem zmęczony.', 'Jestem zmęczona.'];
  return { exact: checkTarget(COURSES.pl, 'Jestem zmęczona', A), plain: checkTarget(COURSES.pl, 'Jestem zmeczona', A) };
});
if (forms.exact.typo || forms.exact.note || forms.plain.fix !== 'Jestem zmęczona.') errors.push('typed forms: ' + JSON.stringify(forms));
const bad = checks.filter(c => !c.ok);
console.log(bad.length ? 'target checks FAILED ' + JSON.stringify(bad) : `target-language checks: all ${checks.length} passed`);

// Spanish, Polish and Ukrainian verb practice types some past forms, accents required; other courses only choose them
const past = await page.evaluate(() => {
  const { buildConj, checkTarget, COURSES } = window.__OL, plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const errs = []; let typed = 0, accented = 0;
  for (const id of ['es', 'pl', 'uk', 'fr', 'ru', 'sr']) for (let n = 0; n < 60; n++) {
    const c = COURSES[id], q = buildConj(c, null).filter(e => /past tense/.test(e.prompt)), w = q.filter(e => e.k === 'write');
    if (q.length !== 3 || w.length !== (['es', 'pl', 'uk'].includes(id) ? 2 : 0)) errs.push(`${id}: ${w.length} of ${q.length} past questions typed`);
    for (const e of w) {
      const a = e.answers[0], ok = t => checkTarget(c, t, e.answers, e.item, e.mode === 'conj').ok;
      typed++;
      const known = c.gram.verbs.some(v => v[3].includes(a) || (id === 'pl' && v[3][1].replace(/a$/, 'y') === a));
      if (!known || !ok(a)) errs.push('rejected ' + a);
      if (plain(a) !== a) { accented++; if (ok(plain(a))) errs.push('accepted without accent ' + a); }
    }
  }
  return { typed, accented, errs: [...new Set(errs)] };
});
if (past.errs.length || !past.accented) throw new Error('typed past forms FAILED ' + JSON.stringify(past));
console.log(`typed past forms: ${past.typed} passed, ${past.accented} with accents`);

// navigation, dialogs, theme and backups
{
  const ok = (cond, what) => { if (!cond) errors.push('app check: ' + what); };
  const go = async v => { await page.evaluate(h => { location.hash = h; }, v); await page.waitForSelector(`.nav a.on[href="#${v}"]`); };
  await go('words'); await page.evaluate(() => window.scrollTo(0, 900));
  await go('practice');
  ok(await page.evaluate(() => scrollY === 0), 'a new page opens at its top');
  await page.click('[data-packs]');
  for (let i = 0; i < 30; i++) await page.keyboard.press('Tab');
  ok(await page.evaluate(() => document.querySelector('#sheet').contains(document.activeElement)), 'Tab stays in the dialog');
  await page.keyboard.press('Escape');
  ok(await page.evaluate(() => !document.querySelector('#sheet') && document.activeElement.hasAttribute('data-packs')), 'closing a dialog gives the focus back');
  await go('settings');
  await page.selectOption('#set-theme', 'dark');
  ok(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme === 'dark'), 'dark theme');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#data-save')]);
  const file = path.join(SHOTS, 'backup.json'); await dl.saveAs(file);
  const xp = await page.evaluate(() => window.__OL.S().xp);
  await page.evaluate(() => { window.__OL.S().xp = 7; });
  await page.setInputFiles('#data-file', file);
  await page.click('#restore-go');
  ok(await page.evaluate(n => window.__OL.S().xp === n && window.__OL.S().settings.theme === 'dark', xp), 'a backup file restores progress');
  await page.setInputFiles('#data-file', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('nope') });
  await page.waitForFunction(() => /does not look like/.test(document.querySelector('#toast')?.textContent));
  await page.selectOption('#set-theme', 'auto');
  ok(await page.evaluate(() => !document.documentElement.hasAttribute('data-theme')), 'automatic theme');
}

// mobile and dark screens
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => { location.hash = 'grammar'; }); await shot('m-mobile-grammar');
await page.evaluate(() => { location.hash = 'practice'; }); await shot('m-mobile-practice');
await page.click('[data-start-kind="writing"]'); await shot('m-mobile-writing');
await page.click('#sx-quit'); await page.click('#qd-quit');
await page.emulateMedia({ colorScheme: 'dark' });
await page.click('[data-start-kind="cards"]'); await page.click('#sx-flip'); await shot('m-mobile-dark-card');
await page.click('#sx-quit'); await page.click('#qd-quit');

console.log('exercises played', JSON.stringify(counts));
console.log('page errors', errors.length ? errors : 'none');
await browser.close();
process.exit(errors.length || bad.length ? 1 : 0);
