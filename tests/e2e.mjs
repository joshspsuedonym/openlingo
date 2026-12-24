// Plays every lesson, story, checkpoint, practice and drill in every course in a real browser.
// Run: npm install && npx playwright install chromium && npm run e2e
// Screenshots go to tests/screenshots/. Set CHROME_PATH to use a browser you already have.
// The full run is slow. To split it, set COURSE=es (or es,fr) and UNITS=1-15; parts can run at the same time.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const URL = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = path.join(here, 'screenshots');
fs.mkdirSync(SHOTS, { recursive: true });
const ALL = ['sr', 'ru', 'zh', 'fr', 'es', 'pl', 'uk'];
const RUN = process.env.COURSE ? process.env.COURSE.split(',') : ALL;
const [FROM, TO] = (process.env.UNITS || '1-999').split('-').map(Number);
if (!RUN.every(id => ALL.includes(id)) || !(FROM >= 1 && TO >= FROM)) { console.error('Use COURSE=sr,ru,zh,fr,es,pl,uk and UNITS=first-last'); process.exit(2); }

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('request', r => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) errors.push('network request: ' + r.url()); });
page.on('requestfailed', r => errors.push('failed to load: ' + r.url()));
await page.goto(URL);
await page.screenshot({ path: `${SHOTS}/01-welcome.png` });

const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const seenKinds = new Set();
let stats = { ex: 0, wrong: 0, kinds: {} };

async function answer(makeMistake) {
  const info = await page.evaluate(() => {
    const s = window.__OL.sess, e = s.cur;
    const enToks = t => t.split(/\s+/).map(w => w.replace(/[.,!?;:"“”]/g, '')).filter(Boolean);
    let want = null;
    if (e.k === 'bank') want = e.mode === 'en' ? enToks(e.item.e) : e.item.toks;
    return { k: e.k, mode: e.mode, ans: e.ans, n: e.opts?.length, want, tiles: e.tiles?.map(t => t.t), accepts: e.accepts, pairs: e.pairs?.map(p => p.id), title: e.title };
  });
  const kk = (await page.evaluate(() => window.__OL.S().course)) + '-' + info.k + (info.mode ? '-' + info.mode : '') + (info.title.startsWith('Choose') ? '-pin' : '');
  if (!seenKinds.has(kk)) { seenKinds.add(kk); await shot('k-' + kk); }
  stats.ex++; stats.kinds[info.k + (info.mode ? ':' + info.mode : '')] = (stats.kinds[info.k + (info.mode ? ':' + info.mode : '')] || 0) + 1;
  if (info.k === 'match') {
    for (const id of info.pairs) {
      await page.click(`.mt[data-m="l"][data-id="${id}"]`);
      await page.click(`.mt[data-m="r"][data-id="${id}"]`);
    }
  } else if (makeMistake) {
    stats.wrong++;
    await page.click('#sx-skip, #sx-nolisten');
    if (info.k === 'bank' && info.mode === 'listen') return 'switched';
  } else if (info.k === 'mc') {
    await page.click(`.opt[data-opt="${info.ans}"]`);
    await page.click('#sx-check');
  } else if (info.k === 'type') {
    await page.fill('#sx-text', info.accepts[0]);
    await page.click('#sx-check');
  } else if (info.k === 'bank') {
    const used = new Set();
    for (const w of info.want) {
      const i = info.tiles.findIndex((t, j) => !used.has(j) && t.toLowerCase() === w.toLowerCase());
      if (i < 0) throw new Error('tile missing ' + w + ' in ' + JSON.stringify(info));
      used.add(i);
      await page.click(`.bank .tile[data-tile="${i}"]`);
    }
    await page.click('#sx-check');
  }
  const good = await page.$('.sx-foot.good');
  if (!makeMistake && !good) throw new Error('expected correct: ' + JSON.stringify(info) + ' foot=' + await page.textContent('#sx-foot'));
  return good ? 'ok' : 'bad';
}

async function playSession(mistakeAt = -1, shotPrefix) {
  let i = 0;
  while (true) {
    if (await page.$('.end')) break;
    if (shotPrefix && i === 1) await shot(shotPrefix + '-q');
    if (await page.evaluate(() => window.__OL.sess.cur.k === 'story')) {
      const cid = await page.evaluate(() => window.__OL.S().course);
      let n = 0;
      while (await page.evaluate(() => window.__OL.sess.cur.k === 'story')) {
        if (n === 2) { await page.click('.st-line.last .st-tr'); if (shotPrefix) await shot(shotPrefix + '-story'); }
        await page.click('#sx-story'); n++; if (n > 20) throw new Error('story stuck');
      }
      stats.ex++; stats.kinds.story = (stats.kinds.story || 0) + 1;
      if (!seenKinds.has(cid + '-story')) seenKinds.add(cid + '-story');
      i++; continue;
    }
    const r = await answer(i === mistakeAt);
    if (r !== 'switched') {
      if (shotPrefix && i === mistakeAt) await shot(shotPrefix + '-wrong');
      if (shotPrefix && i === 2) await shot(shotPrefix + '-right');
      await page.click('#sx-next');
    }
    i++;
    if (i > 80) throw new Error('session too long');
  }
  const txt = await page.textContent('.end');
  if (shotPrefix) await shot(shotPrefix + '-end');
  await page.click('#end-close');
  return txt;
}

for (const cid of RUN) {
  await page.evaluate(() => { location.hash = 'learn'; });
  if (await page.$(`.wel-card[data-course="${cid}"]`)) await page.click(`.wel-card[data-course="${cid}"]`);
  else { await page.click('#course-btn'); await page.click(`#menu [data-course="${cid}"]`); }
  await page.waitForSelector('.path');
  if (cid === 'sr') await shot('02-learn');
  const units = await page.evaluate(id => window.__OL.COURSES[id].units.map(U => U.lessons.length), cid);
  if (FROM > units.length) throw new Error(`${cid} has only ${units.length} units`);
  if (FROM > 1) {          // starting part way: mark the earlier units as passed
    await page.evaluate(n => {
      const c = window.__OL.S().c, id = window.__OL.S().course;
      const cs = c[id] ||= { les: {}, cp: {}, srs: {}, acc: {}, xp: 0 };
      for (let u = 0; u < n; u++) { cs.cp[u] = true; window.__OL.COURSES[id].units[u].lessons.forEach((_, l) => { cs.les[`${u}.${l}`] = 1; }); }
      location.hash = 'profile';
    }, FROM - 1);
    await page.waitForSelector('.tiles');
    await page.evaluate(() => { location.hash = 'learn'; });
    await page.waitForSelector('.path');
  }
  for (let u = FROM - 1; u < Math.min(TO, units.length); u++) {
    for (let l = 0; l < units[u]; l++) {
      await page.click(`[data-node="${u}.${l}"]`);
      if (cid === 'sr' && u === 0 && l === 0) await shot('03-sheet');
      await page.click(`[data-start="${u}.${l}"]`);
      await playSession(u === 0 && l === 0 ? 3 : -1, u === 0 && l === 0 ? `10-${cid}` : null);
    }
    await page.click(`[data-story="${u}"]`);
    if (u === 0 && cid === 'fr') await shot('35-fr-story-sheet');
    await page.click(`[data-start-story="${u}"]`);
    await playSession(u === 0 ? 2 : -1, u === 0 && (cid === 'fr' || cid === 'zh') ? `36-${cid}` : null);
    await page.click(`[data-cp="${u}"]`);
    await page.click(`[data-start-cp="${u}"]`);
    await playSession(-1);
  }
  // level a lesson to 3
  for (let k = 0; k < 2; k++) { await page.click('[data-node="0.0"]'); await page.click('[data-start="0.0"]'); await playSession(-1, cid === 'zh' && k === 1 ? '20-zh-l3' : null); }
  await page.evaluate(() => { location.hash = 'practice'; });
  await page.click('.prac[data-go-practice]');
  await playSession(-1, cid === 'ru' ? '30-ru-practice' : null);
  await page.evaluate(() => { location.hash = 'letters'; });
  await shot('40-' + cid + '-letters');
  const disabled = await page.$eval('[data-letters-quiz]', b => b.disabled);
  if (!disabled) { await page.click('[data-letters-quiz]'); await playSession(-1); }
  await page.evaluate(() => { location.hash = 'learn'; });
  const st = await page.evaluate(id => { const S = window.__OL.S(); return { les: Object.keys(S.c[id].les).length, cp: Object.keys(S.c[id].cp).length, story: Object.keys(S.c[id].story || {}).length, xp: S.c[id].xp }; }, cid);
  console.log(cid, JSON.stringify(st));
}
await page.evaluate(() => { location.hash = 'learn'; }); await page.click('[data-tips="1"]'); await shot('55-tips'); await page.click('[data-close]');
for (const v of ['words', 'profile', 'settings']) { await page.evaluate(h => { location.hash = h; }, v); await shot('50-' + v); }
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.$eval('.src', el => el.scrollIntoView()); await shot('51-sources');
await page.emulateMedia({ colorScheme: 'dark' });
await page.evaluate(() => { location.hash = 'learn'; });
await shot('60-dark-learn');
await page.setViewportSize({ width: 390, height: 844 });
await page.emulateMedia({ colorScheme: 'light' });
await shot('70-mobile-learn');
await page.click('[data-node="1.0"]'); await page.click('[data-start="1.0"]');
await shot('71-mobile-q');
await answer(false); await shot('72-mobile-fb');
await page.click('#sx-quit'); await page.click('#qd-quit');
await page.click('[data-story="1"]'); await page.click('[data-start-story="1"]');
await page.click('#sx-story'); await page.click('#sx-story'); await shot('73-mobile-story');

// answer-checking unit checks
const checks = await page.evaluate(() => {
  const { checkEn } = window.__OL;
  const T = (a, acc, exp) => ({ a, ok: checkEn(a, acc).ok === exp });
  return [
    T("I'm fine.", ['I am fine.'], true),
    T('i am fien', ['I am fine.'], false),       // typos are forgiven only in words of 5+ letters
    T('She is my friend', ['He is my friend.'], false),
    T('He does not eat meat', ['He doesn\'t eat meat.'], true),
    T("He doesn't eat meat", ['He does not eat meat.'], true),
    T('I have 5 apples', ['I have five apples.'], true),
    T('This is my mum', ['This is my mom.'], true),
    T('Where is hotel', ['Where is the hotel?'], true),
    T('Tomorow is Saturday', ['Tomorrow is Saturday.'], true),
    T('Tomorrow is Sunday', ['Tomorrow is Saturday.'], false),
    T('I could go', ['I would go.'], false),          // another real word is a mistake, not a typo
    T('These are my books', ['Those are my books.'], false),
    T('I have two apple', ['I have two apples.'], false),
    T("He's eaten", ['He has eaten.'], true),
    T("He's tired", ['He is tired.'], true),
    T("He's tired", ['He was tired.'], false),
    T("She'd like tea", ['She would like tea.'], true),
    T("They'll come", ['They will come.'], true),
    T("Ana's here", ['Ana is here.'], true),
    T("Ana's book", ["Ana's book."], true),
    T('I am 21', ['I am twenty-one.'], true),
    T('It costs 1,000 dinars', ['It costs 1000 dinars.'], true),
    T('It costs a hundred dinars', ['It costs one hundred dinars.'], true),
    T('The cat is gray', ['The cat is grey.'], true),
    T('My favorite color', ['My favourite colour.'], true),
    T('We met at the cafe', ['We met at the café.'], true),
    T('Tomorow I go to school', ['Tomorrow I go to the school.'], true),
    T('the', ['a'], false),
  ];
});
const bad = checks.filter(c => !c.ok);
console.log(bad.length ? 'answer checks FAILED ' + JSON.stringify(bad) : `answer checks: all ${checks.length} passed`);

// progress restore must ignore anything that isn't valid progress
const san = await page.evaluate(() => {
  const { sanitize } = window.__OL;
  const x = sanitize({ course: 'xx', settings: { goal: '<img src=x onerror=alert(1)>', rate: 'fast', sound: 'yes' }, hearts: 99, xp: -5, last: '<b>', days: { '2026-01-01': 10, evil: 5 }, ach: { first: '2026-01-01', __proto__: { polluted: 1 } }, c: { sr: { les: { '0.0': 7, bad: 1 }, acc: { 's:0.0.0': ['ok', 5] } }, evil: {} } });
  return { course: x.course, goal: x.settings.goal, rate: x.settings.rate, sound: x.settings.sound, hearts: x.hearts, xp: x.xp, last: x.last, days: Object.keys(x.days), lvl: x.c.sr.les['0.0'], badKey: 'bad' in x.c.sr.les, acc: x.c.sr.acc['s:0.0.0'], evil: 'evil' in x.c, polluted: ({}).polluted };
});
const sanOk = san.course === null && san.goal === 20 && san.rate === 0.9 && san.sound === true && san.hearts === 5 && san.xp === 0 && san.last === null
  && san.days.length === 1 && san.lvl === 3 && !san.badKey && san.acc.length === 1 && !san.evil && san.polluted === undefined;
console.log(sanOk ? 'progress sanitizing: passed' : 'progress sanitizing FAILED ' + JSON.stringify(san));
console.log('stats', JSON.stringify(stats));
console.log('page errors', errors.length ? errors : 'none');
await browser.close();
process.exit(errors.length || bad.length || !sanOk ? 1 : 0);
