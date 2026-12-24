# Contributing to OpenLingo

Thanks for helping. The most valuable contributions are **corrections from native speakers**:
an unnatural sentence, a wrong translation, a missing accepted answer or a mistake in a grammar tip.
Small pull requests are welcome, and so are issues that just quote the line and say what's wrong.

## Running it
No build step. Open `index.html` in a browser.

```sh
npm test                 # check the course data (Node 18+, no install needed)
npm install              # only needed for the browser test
npx playwright install chromium
npm run e2e              # play every lesson, story and checkpoint in a real browser
npm run modes            # play every grammar topic, verb drill and practice mode
```

The browser tests can run in parts, several at once: `COURSE=es UNITS=1-20 npm run e2e`, `COURSE=es npm run modes`.
GitHub runs all of them on every pull request.

Run `npm test` before every pull request. It must report `0 errors`; please fix warnings too.

## Where things are
| Path | What |
| --- | --- |
| `sw.js` | Offline cache. If you add a script or stylesheet to `index.html`, add it to `FILES` here too and bump `V` (`npm test` checks the list) |
| `manifest.webmanifest`, `icons/` | App install info, icons and the link preview image |
| `js/courses/sr.js`, `ru.js`, `zh.js` | Units 1–6, lessons 1–2 of each course |
| `js/courses/*-ext.js` | Third lessons for units 1–6, units 7–10, and the stories |
| `js/courses/fr.js`, `es.js`, `pl.js`, `uk.js` | French, Spanish, Polish and Ukrainian units 1–10 (A1) |
| `js/courses/*-a2.js` | Units 11–20 (A2) of each course, with stories and hints |
| `js/courses/*-b1.js` | Units 21–30 (B1) of each course, with stories and hints |
| `js/courses/*-b2.js` | Units 31–40 (B2) of each course, with longer stories and hints |
| `js/courses/*-c1.js` | Units 41–50 (C1) of each course |
| `js/courses/*-c2.js` | Units 51–60 (C2) of each course |
| `js/courses/*-read.js`, `*-read2.js`, `*-read3.js` | Reading texts (25 per course, A1–C2) and their extra hover hints |
| `js/courses/*-words.js` | Word packs: themed extra vocabulary (20 packs per course) |
| `js/grammar.js` | Grammar topics (A1 and some A2), drills and verb tables |
| `js/grammar-ext.js` | More A2 and B1 grammar topics with drills |
| `js/grammar-b2.js` | B2 grammar topics with drills |
| `js/grammar-c1.js` | C1 and C2 grammar topics with drills |
| `js/grammar-es.js`, `js/grammar-pl.js`, `js/grammar-uk.js` | All Spanish, Polish and Ukrainian grammar topics (A1–C2), drills and verb tables |
| `js/app.js` | The app: exercises, grading, spaced repetition, views |
| `css/style.css`, `css/fonts.css` | Styles and the bundled Rubik font |
| `tests/validate.mjs` | Data checks |
| `tests/e2e.mjs` | Browser playthrough |

## Course data formats
Each course file adds to `window.OL_COURSES.<id>`.

**Words**
```js
['кафа', 'coffee']                                  // every language except Chinese: [target, English, ...more accepted English]
['咖啡', 'kāfēi', 'coffee']                          // Chinese: [characters, pinyin, English, ...]
```
In the English meaning, `a / b` lists alternatives; text in `(brackets)` is a note and is not required when typing.

**Sentences**
```js
['Ја пијем воду.', 'I drink water.', 'I am drinking water.', '=Воду пијем.']
['我|喝|水。', 'wǒ|hē|shuǐ', 'I drink water.', 'I am drinking water.']
```
- After the English, list **every natural English translation** a learner might give. Missing ones are the most common bug.
  Don't list variants the app already treats as equal: contractions (`I'm` / `I am`), digits (`10` / `ten`), British and American spelling, and missing articles.
- A typed answer with a one-letter slip is accepted as a typo only if the slip doesn't make another word the course uses, so `could` never passes for `would` or `кафа` for `кафу`.
- `=` marks another correct word order in the target language. It must use exactly the same words.
- `~` marks another correct sentence that uses different words, such as the form a woman would use (`'~Jestem głodna.'` for `Jestem głodny.`) or a common synonym. It is accepted only when the learner types a translation.
- Chinese splits words with `|`, and the pinyin must have the same number of `|` parts.
- Serbian is written in Cyrillic; the Latin version is generated automatically.
- French uses straight apostrophes (`'`) and a space before `? ! :` as in French typography.
- Spanish is Latin American by default (`ustedes`, `carro`, `computadora`); `vosotros` appears only in tips and verb tables. Questions and exclamations open with `¿` and `¡`.
- Polish quotations use `„` and `”`. Strangers are addressed as `pan` or `pani`, friends as `ty`.
- Ukrainian uses straight apostrophes (`п'ять`), `«` and `»` for quotations, and no Russian-only letters. Names take the vocative when somebody is addressed (`Олю!`). Typed answers may swap `у`/`в`, `і`/`й` and `з`/`із`/`зі`.

**Hover hints**: every word in a sentence needs a hint, either as a lesson word or in the course's `gloss` map
(`'воду': 'water (object form)'`). The validator lists any that are missing.

**Stories**: `story: { title, lines: [[speaker, text, English]], q: [[question, [right, wrong, wrong]]] }`.
Chinese lines are `[speaker, characters, pinyin, English]`.

**Readings**: `C.readings.push({ title, en, lv, u, lines: [[text, English]], q: [[question, [right, wrong, wrong]]] })`.
`u` is the 0-based unit whose checkpoint unlocks the text. Only ever add texts at the end and never reorder them (progress is stored by position); the app sorts the list by unit for display.
Chinese lines are `[characters, pinyin, English]`.

**Word packs**: `C.packs = [{ title, lv, u, words: [[word, English, ...alternatives]] }]` (Chinese: `[characters, pinyin, English, ...]`).
A pack opens when unit `u` opens. A word may appear only once across all lessons and packs. Add new packs at the end.

**Grammar** (`js/grammar.js`, `window.OL_GRAMMAR.<id>`)
```js
pron: ['ја', 'ти', 'он / она', 'ми', 'ви', 'они'],           // six persons, used by the verb tables
topics: [{ id: 'acc', t: 'Accusative: the object', lv: 'A1', body: '<p>…</p>', d: [
  ['Пијем ___.', ['воду', 'вода', 'води'], 'I drink water.'],  // sentence with one ___, right answer first, English
  ['___', ['Ја сам гладан.', 'Ја гладан.', 'Ја је гладан.'], 'I am hungry.'],   // '___' alone: choose the correct sentence
] }],
verbs: [['говорити', 'to speak', [6 present forms], [past m, past f, past pl]]],
```
- Topic `id`s are short lowercase words and must never change (progress refers to them).
- Every wrong option must be really wrong, not just less common. When in doubt, leave it out.
- Chinese drills add the sentence's pinyin and each option's pinyin: `[s, opts, en, pinyin, [optPinyin]]`.
- Spanish verbs are `[inf, en, [6 present forms], [6 preterite forms]]`.
- Polish verbs are `[inf, en, [6 present forms], [he, she, they (with men)]]`; the app builds the other past forms from those three.
- French verbs are `[inf, en, [6 forms], 'avoir' | 'être', participle]`. A gap may attach to the next word (`"___ami"` with `"l'"`).
- Serbian, Russian and Ukrainian drills must contain no Latin letters except English hints in brackets.

## Rules
- **Never reorder or delete existing lessons.** Saved progress refers to lessons by position
  (`unit.lesson`) and to words by their text. Add new lessons at the end of a unit, and new units at the end of a course.
- Keep sentences short and built from words the learner has already met in that unit or earlier.
- Write original sentences. Don't copy exercises from textbooks or other apps.
- Grammar tips are small HTML snippets: only `<h3> <p> <b> <i> <table> <tr> <td>`.

## Adding a language
Copy `js/courses/fr.js` as a template, add the script tag in `index.html`, add the course id to
`ORDER` in `js/app.js` (and a flag in `FLAG`), and add the id to the list in `tests/validate.mjs`.
