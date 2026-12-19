// OpenLingo grammar: reference topics, gap-fill drills and verb tables for each course.
// Topic: { id, t: title, lv: CEFR level, body: HTML (tags without attributes only), d: drills }
// Drill (sr, ru, fr): [sentence with ___, [right answer, wrong, wrong], English meaning]
// Drill (zh): [sentence with ___, [right, wrong, wrong], English, pinyin with ___, [pinyin of each option]]
//   A sentence of just '___' means the options are whole sentences ("which is correct?").
// Verbs (sr, ru): [infinitive, English, [6 present forms: I, you, he/she, we, you pl., they], [past m, past f, past pl]]
// Verbs (fr): [infinitive, English, [6 present forms], auxiliary 'avoir' | 'être', past participle]
window.OL_GRAMMAR = {
  sr: {
    pron: ['ја', 'ти', 'он / она', 'ми', 'ви', 'они'],
    topics: [
      { id: 'biti', t: 'To be: бити', lv: 'A1',
        body: `<p>Short forms of <b>бити</b> are used in most sentences. They never start a sentence.</p>
<table><tr><td>ја сам</td><td>ми смо</td></tr><tr><td>ти си</td><td>ви сте</td></tr><tr><td>он, она, оно је</td><td>они су</td></tr></table>
<h3>Negative</h3><p>The negative is one word: <b>нисам, ниси, није, нисмо, нисте, нису</b>. <b>Ја нисам уморан.</b> = I am not tired.</p>
<h3>Questions</h3><p>Use <b>Да ли</b> with the short form: <b>Да ли си ти студент?</b> Or start with the long form: <b>Јеси ли студент?</b></p>`,
        d: [
          ['Ја ___ студент.', ['сам', 'си', 'је'], 'I am a student.'],
          ['Ми ___ код куће.', ['смо', 'сте', 'су'], 'We are at home.'],
          ['Они ___ из Београда.', ['су', 'смо', 'је'], 'They are from Belgrade.'],
          ['Он ___ овде.', ['није', 'нисам', 'нису'], 'He is not here.'],
          ['Ви ___ у школи.', ['нисте', 'нисмо', 'ниси'], 'You are not at school.'],
          ['Да ли ___ ти уморна?', ['си', 'сам', 'је'], 'Are you tired?'],
          ['Ана ___ лекарка.', ['је', 'су', 'си'], 'Ana is a doctor.'],
        ] },
      { id: 'pres', t: 'Present tense', lv: 'A1',
        body: `<p>Verbs change their ending for each person. Most follow one of three patterns, shown by the <b>ја</b> form: <b>-ам</b>, <b>-им</b> or <b>-ем</b>.</p>
<table><tr><td></td><td>читати</td><td>говорити</td><td>писати</td></tr><tr><td>ја</td><td>читам</td><td>говорим</td><td>пишем</td></tr><tr><td>ти</td><td>читаш</td><td>говориш</td><td>пишеш</td></tr><tr><td>он, она</td><td>чита</td><td>говори</td><td>пише</td></tr><tr><td>ми</td><td>читамо</td><td>говоримо</td><td>пишемо</td></tr><tr><td>ви</td><td>читате</td><td>говорите</td><td>пишете</td></tr><tr><td>они</td><td>читају</td><td>говоре</td><td>пишу</td></tr></table>
<p>Pronouns are usually dropped, because the ending already shows the person: <b>Говорим српски.</b> = I speak Serbian. <b>Хтети</b> and <b>моћи</b> are irregular: <b>хоћу</b>, <b>могу</b>. See every form in the verb tables.</p>`,
        d: [
          ['Ја ___ српски. (говорити)', ['говорим', 'говори', 'говоре'], 'I speak Serbian.'],
          ['Ми ___ књигу. (читати)', ['читамо', 'читате', 'читају'], 'We are reading a book.'],
          ['Они ___ у Новом Саду. (живети)', ['живе', 'живи', 'живимо'], 'They live in Novi Sad.'],
          ['Ти ___ кафу. (пити)', ['пијеш', 'пијем', 'пије'], 'You drink coffee.'],
          ['Она ___ много. (радити)', ['ради', 'раде', 'радим'], 'She works a lot.'],
          ['Да ли ___ енглески? (знати, ви)', ['знате', 'знамо', 'знају'], 'Do you know English?'],
          ['Ја ___ у град. (ићи)', ['идем', 'иде', 'иду'], 'I am going to town.'],
          ['Они ___ хлеб. (јести)', ['једу', 'једе', 'једемо'], 'They eat bread.'],
        ] },
      { id: 'gender', t: 'Noun gender and adjectives', lv: 'A1',
        body: `<p>Every noun is masculine, feminine or neuter, and the ending usually tells you which:</p>
<table><tr><td>masculine</td><td>consonant</td><td>град, брат, хлеб</td></tr><tr><td>feminine</td><td>-а</td><td>кућа, жена, књига</td></tr><tr><td>neuter</td><td>-о, -е</td><td>село, море, дете</td></tr></table>
<p>Adjectives take a matching ending: <b>велики град</b>, <b>велика кућа</b>, <b>велико село</b>. Some masculine adjectives have a short form: <b>добар брат</b>, <b>добра сестра</b>, <b>добро дете</b>.</p>`,
        d: [
          ['___ кућа (велики)', ['велика', 'велики', 'велико'], 'a big house'],
          ['___ град (леп)', ['леп', 'лепа', 'лепо'], 'a beautiful city'],
          ['___ море (плав)', ['плаво', 'плава', 'плав'], 'the blue sea'],
          ['___ жена (стар)', ['стара', 'стари', 'старо'], 'an old woman'],
          ['___ дете (мали)', ['мало', 'мала', 'мали'], 'a small child'],
          ['___ брат (добар)', ['добар', 'добра', 'добро'], 'a good brother'],
        ] },
      { id: 'acc', t: 'Accusative: the object', lv: 'A1',
        body: `<p>The thing you see, eat, buy or love is in the accusative case.</p>
<table><tr><td>feminine: -а becomes -у</td><td>кућа → Видим кућу.</td></tr><tr><td>masculine thing: no change</td><td>хлеб → Купујем хлеб.</td></tr><tr><td>masculine person or animal: add -а</td><td>брат → Имам брата.</td></tr><tr><td>neuter: no change</td><td>море → Волим море.</td></tr></table>`,
        d: [
          ['Видим ___. (кућа)', ['кућу', 'кућа', 'куће'], 'I see the house.'],
          ['Пијем ___. (вода)', ['воду', 'вода', 'води'], 'I am drinking water.'],
          ['Имам ___. (брат)', ['брата', 'брат', 'брату'], 'I have a brother.'],
          ['Читам ___. (књига)', ['књигу', 'књига', 'књиге'], 'I am reading a book.'],
          ['Купујем ___. (хлеб)', ['хлеб', 'хлеба', 'хлебу'], 'I am buying bread.'],
          ['Знам ___. (Марко)', ['Марка', 'Марко', 'Марку'], 'I know Marko.'],
          ['Волим ___. (море)', ['море', 'мора', 'мору'], 'I love the sea.'],
        ] },
      { id: 'loc', t: 'Locative: где? with у and на', lv: 'A1',
        body: `<p>After <b>у</b> (in) and <b>на</b> (on, at), a place takes the locative ending.</p>
<table><tr><td>masculine and neuter: add -у</td><td>Београд → у Београду, село → у селу</td></tr><tr><td>feminine: -а becomes -и</td><td>школа → у школи, соба → у соби</td></tr></table>
<p>Some words change their last consonant before <b>-и</b>: <b>банка → у банци</b>, <b>Америка → у Америци</b>. <b>Сто</b> (table) becomes <b>на столу</b>.</p>`,
        d: [
          ['Живим у ___. (Београд)', ['Београду', 'Београд', 'Београда'], 'I live in Belgrade.'],
          ['Он је у ___. (школа)', ['школи', 'школа', 'школу'], 'He is at school.'],
          ['Књига је на ___. (сто)', ['столу', 'сто', 'стола'], 'The book is on the table.'],
          ['Седимо у ___. (парк)', ['парку', 'парк', 'парка'], 'We are sitting in the park.'],
          ['Мачка је у ___. (соба)', ['соби', 'соба', 'собу'], 'The cat is in the room.'],
          ['Они живе у ___. (село)', ['селу', 'село', 'села'], 'They live in a village.'],
          ['Радим у ___. (банка)', ['банци', 'банки', 'банка'], 'I work at a bank.'],
        ] },
      { id: 'q', t: 'Asking questions', lv: 'A1',
        body: `<p>Turn a statement into a yes/no question with <b>Да ли</b>: <b>Да ли говориш српски?</b></p>
<table><tr><td>ко</td><td>who</td><td>шта</td><td>what</td></tr><tr><td>где</td><td>where</td><td>када</td><td>when</td></tr><tr><td>како</td><td>how</td><td>зашто</td><td>why</td></tr><tr><td>колико</td><td>how much, how many</td><td></td><td></td></tr></table>`,
        d: [
          ['___ живиш? — У Нишу.', ['Где', 'Ко', 'Када'], 'Where do you live? — In Niš.'],
          ['___ је то? — То је мој брат.', ['Ко', 'Шта', 'Где'], 'Who is that? — That is my brother.'],
          ['___ кошта? — Сто динара.', ['Колико', 'Како', 'Зашто'], 'How much does it cost? — A hundred dinars.'],
          ['___ си? — Добро сам.', ['Како', 'Где', 'Шта'], 'How are you? — I am well.'],
          ['___ долазиш? — Сутра.', ['Када', 'Ко', 'Колико'], 'When are you coming? — Tomorrow.'],
          ['___ ли говориш српски?', ['Да', 'Не', 'Шта'], 'Do you speak Serbian?'],
          ['___ радиш? — Читам.', ['Шта', 'Ко', 'Колико'], 'What are you doing? — I am reading.'],
        ] },
      { id: 'past', t: 'Past tense', lv: 'A1',
        body: `<p>The past tense is a short form of <b>бити</b> plus a word ending in <b>-о</b>, <b>-ла</b> or <b>-ли</b> that agrees with the gender of the subject.</p>
<table><tr><td>he</td><td>Он је читао.</td></tr><tr><td>she</td><td>Она је читала.</td></tr><tr><td>they</td><td>Они су читали.</td></tr><tr><td>I (a man / a woman)</td><td>Читао сам. / Читала сам.</td></tr></table>
<p>Without a pronoun the short form comes second: <b>Јуче сам радио.</b> Irregular: <b>ићи → ишао, ишла</b>, <b>јести → јео</b>, <b>моћи → могао</b>.</p>`,
        d: [
          ['Марко је ___ књигу. (читати)', ['читао', 'читала', 'читали'], 'Marko read a book.'],
          ['Ана је ___ кафу. (пити)', ['пила', 'пио', 'пили'], 'Ana drank coffee.'],
          ['Ми смо ___ у парк. (ићи)', ['ишли', 'ишао', 'ишла'], 'We went to the park.'],
          ['Они ___ радили цео дан.', ['су', 'смо', 'је'], 'They worked all day.'],
          ['Јелена је ___ код куће. (бити)', ['била', 'био', 'били'], 'Jelena was at home.'],
          ['Јуче ___ гледао филм. (ја)', ['сам', 'си', 'је'], 'Yesterday I watched a film.'],
          ['Да ли си ___? (јести, to a man)', ['јео', 'јела', 'јели'], 'Have you eaten?'],
        ] },
      { id: 'fut', t: 'Future tense', lv: 'A1',
        body: `<p>The future uses short forms of <b>хтети</b> with the infinitive:</p>
<table><tr><td>ја ћу</td><td>ми ћемо</td></tr><tr><td>ти ћеш</td><td>ви ћете</td></tr><tr><td>он, она ће</td><td>они ће</td></tr></table>
<p><b>Ја ћу радити.</b> = I will work. Without a pronoun the two join up: <b>Радићу.</b> The negative is <b>нећу, нећеш, неће, нећемо, нећете, неће</b>: <b>Нећу доћи.</b> = I won’t come.</p>`,
        d: [
          ['Сутра ___ радити. (ја)', ['ћу', 'ћеш', 'ће'], 'Tomorrow I will work.'],
          ['Ми ___ ићи у биоскоп.', ['ћемо', 'ћете', 'ће'], 'We will go to the cinema.'],
          ['Да ли ___ доћи? (ти)', ['ћеш', 'ћу', 'ћемо'], 'Will you come?'],
          ['Они ___ путовати у Грчку.', ['ће', 'ћемо', 'ћу'], 'They will travel to Greece.'],
          ['Ја ___ доћи. (won’t)', ['нећу', 'неће', 'нисам'], 'I won’t come.'],
          ['Ви ___ видети.', ['ћете', 'ћемо', 'ћеш'], 'You will see.'],
        ] },
      { id: 'poss', t: 'My, your, our', lv: 'A1',
        body: `<p>Possessive words agree with the thing owned, like adjectives:</p>
<table><tr><td></td><td>masc.</td><td>fem.</td><td>neut.</td></tr><tr><td>my</td><td>мој</td><td>моја</td><td>моје</td></tr><tr><td>your (ти)</td><td>твој</td><td>твоја</td><td>твоје</td></tr><tr><td>his</td><td>његов</td><td>његова</td><td>његово</td></tr><tr><td>her</td><td>њен</td><td>њена</td><td>њено</td></tr><tr><td>our</td><td>наш</td><td>наша</td><td>наше</td></tr><tr><td>your (ви)</td><td>ваш</td><td>ваша</td><td>ваше</td></tr><tr><td>their</td><td>њихов</td><td>њихова</td><td>њихово</td></tr></table>
<p><b>Ауто</b> (car) ends in -о but is masculine: <b>мој ауто</b>.</p>`,
        d: [
          ['То је ___ мајка. (my)', ['моја', 'мој', 'моје'], 'That is my mother.'],
          ['Ово је ___ брат. (my)', ['мој', 'моја', 'моје'], 'This is my brother.'],
          ['___ кућа је велика. (our)', ['Наша', 'Наш', 'Наше'], 'Our house is big.'],
          ['Где је ___ ауто? (your, ти)', ['твој', 'твоја', 'твоје'], 'Where is your car?'],
          ['То је ___ дете. (his)', ['његово', 'његов', 'његова'], 'That is his child.'],
          ['___ сестра је лекарка. (their)', ['Њихова', 'Њихов', 'Њихово'], 'Their sister is a doctor.'],
        ] },
      { id: 'num', t: 'Numbers and nouns', lv: 'A2',
        body: `<p>After a number the noun changes its ending:</p>
<table><tr><td>1</td><td>један сат, једна кућа</td></tr><tr><td>2, 3, 4</td><td>два сата, три куће</td></tr><tr><td>5 and up</td><td>пет сати, пет кућа</td></tr></table>
<p>“Two” is <b>два</b> with masculine and neuter nouns and <b>две</b> with feminine ones: <b>два брата</b>, <b>две сестре</b>. Numbers ending in 1 (21, 31…) work like 1 and those ending in 2 to 4 work like 2 to 4, except 11 to 14.</p>`,
        d: [
          ['три ___ (кућа)', ['куће', 'кућа', 'кућу'], 'three houses'],
          ['шест ___ (кућа)', ['кућа', 'куће', 'кућу'], 'six houses'],
          ['две ___ (жена)', ['жене', 'жена', 'жену'], 'two women'],
          ['пет ___ (жена)', ['жена', 'жене', 'жени'], 'five women'],
          ['два ___ (сат)', ['сата', 'сат', 'сати'], 'two hours'],
          ['десет ___ (сат)', ['сати', 'сата', 'сат'], 'ten hours'],
          ['___ сестре (2)', ['две', 'два', 'двоје'], 'two sisters'],
        ] },
    ],
    verbs: [
      ['бити', 'to be', ['сам', 'си', 'је', 'смо', 'сте', 'су'], ['био', 'била', 'били']],
      ['имати', 'to have', ['имам', 'имаш', 'има', 'имамо', 'имате', 'имају'], ['имао', 'имала', 'имали']],
      ['хтети', 'to want', ['хоћу', 'хоћеш', 'хоће', 'хоћемо', 'хоћете', 'хоће'], ['хтео', 'хтела', 'хтели']],
      ['ићи', 'to go', ['идем', 'идеш', 'иде', 'идемо', 'идете', 'иду'], ['ишао', 'ишла', 'ишли']],
      ['говорити', 'to speak', ['говорим', 'говориш', 'говори', 'говоримо', 'говорите', 'говоре'], ['говорио', 'говорила', 'говорили']],
      ['читати', 'to read', ['читам', 'читаш', 'чита', 'читамо', 'читате', 'читају'], ['читао', 'читала', 'читали']],
      ['радити', 'to work', ['радим', 'радиш', 'ради', 'радимо', 'радите', 'раде'], ['радио', 'радила', 'радили']],
      ['знати', 'to know', ['знам', 'знаш', 'зна', 'знамо', 'знате', 'знају'], ['знао', 'знала', 'знали']],
      ['пити', 'to drink', ['пијем', 'пијеш', 'пије', 'пијемо', 'пијете', 'пију'], ['пио', 'пила', 'пили']],
      ['јести', 'to eat', ['једем', 'једеш', 'једе', 'једемо', 'једете', 'једу'], ['јео', 'јела', 'јели']],
      ['волети', 'to love, to like', ['волим', 'волиш', 'воли', 'волимо', 'волите', 'воле'], ['волео', 'волела', 'волели']],
      ['живети', 'to live', ['живим', 'живиш', 'живи', 'живимо', 'живите', 'живе'], ['живео', 'живела', 'живели']],
      ['моћи', 'to be able to', ['могу', 'можеш', 'може', 'можемо', 'можете', 'могу'], ['могао', 'могла', 'могли']],
      ['писати', 'to write', ['пишем', 'пишеш', 'пише', 'пишемо', 'пишете', 'пишу'], ['писао', 'писала', 'писали']],
    ],
  },

  ru: {
    pron: ['я', 'ты', 'он / она', 'мы', 'вы', 'они'],
    topics: [
      { id: 'gender', t: 'Gender: он, она, оно', lv: 'A1',
        body: `<p>Russian nouns are masculine, feminine or neuter, and the ending usually tells you which:</p>
<table><tr><td>masculine</td><td>consonant, -й</td><td>дом, чай</td></tr><tr><td>feminine</td><td>-а, -я</td><td>мама, неделя</td></tr><tr><td>neuter</td><td>-о, -е</td><td>окно, море</td></tr></table>
<p>Nouns ending in <b>-ь</b> can be either: <b>день</b> is masculine, <b>ночь</b> is feminine. <b>Папа</b> and <b>дедушка</b> end in -а but are masculine. “My” agrees: <b>мой дом, моя мама, моё окно, мои книги</b>.</p>`,
        d: [
          ['___ брат (my)', ['мой', 'моя', 'моё'], 'my brother'],
          ['___ мама (my)', ['моя', 'мой', 'моё'], 'my mum'],
          ['___ окно (my)', ['моё', 'мой', 'моя'], 'my window'],
          ['Это мой дом. ___ большой.', ['Он', 'Она', 'Оно'], 'This is my house. It is big.'],
          ['Это моя книга. ___ интересная.', ['Она', 'Он', 'Оно'], 'This is my book. It is interesting.'],
          ['___ сумка (your, ты)', ['твоя', 'твой', 'твоё'], 'your bag'],
          ['___ папа (my)', ['мой', 'моя', 'моё'], 'my dad'],
        ] },
      { id: 'pres', t: 'Present tense', lv: 'A1',
        body: `<p>Russian verbs follow two main patterns. Learn the <b>я</b>, <b>ты</b> and <b>они</b> forms and the rest follows.</p>
<table><tr><td></td><td>читать (1st)</td><td>говорить (2nd)</td></tr><tr><td>я</td><td>читаю</td><td>говорю</td></tr><tr><td>ты</td><td>читаешь</td><td>говоришь</td></tr><tr><td>он, она</td><td>читает</td><td>говорит</td></tr><tr><td>мы</td><td>читаем</td><td>говорим</td></tr><tr><td>вы</td><td>читаете</td><td>говорите</td></tr><tr><td>они</td><td>читают</td><td>говорят</td></tr></table>
<p>Watch for stem changes: <b>писать → пишу, пишешь</b>, <b>любить → люблю, любишь</b>, <b>жить → живу, живёшь</b>.</p>`,
        d: [
          ['Я ___ по-русски. (говорить)', ['говорю', 'говорит', 'говорят'], 'I speak Russian.'],
          ['Ты ___ книгу? (читать)', ['читаешь', 'читаю', 'читает'], 'Are you reading a book?'],
          ['Мы ___ в Москве. (жить)', ['живём', 'живут', 'живёт'], 'We live in Moscow.'],
          ['Они ___ чай. (пить)', ['пьют', 'пьёт', 'пью'], 'They drink tea.'],
          ['Вы ___ кофе? (хотеть)', ['хотите', 'хотят', 'хочет'], 'Would you like coffee?'],
          ['Она ___ письмо. (писать)', ['пишет', 'пишут', 'писает'], 'She is writing a letter.'],
          ['Я ___ музыку. (любить)', ['люблю', 'любю', 'любит'], 'I love music.'],
        ] },
      { id: 'acc', t: 'Accusative: the object', lv: 'A1',
        body: `<p>The direct object goes into the accusative case.</p>
<table><tr><td>feminine: -а becomes -у, -я becomes -ю</td><td>книга → Я читаю книгу.</td></tr><tr><td>masculine thing, neuter: no change</td><td>хлеб → Я покупаю хлеб.</td></tr><tr><td>masculine person or animal: add -а (-я)</td><td>брат → Я люблю брата.</td></tr></table>`,
        d: [
          ['Я читаю ___. (книга)', ['книгу', 'книга', 'книге'], 'I am reading a book.'],
          ['Я люблю ___. (мама)', ['маму', 'мама', 'маме'], 'I love Mum.'],
          ['Он пьёт ___. (вода)', ['воду', 'вода', 'воды'], 'He is drinking water.'],
          ['Я знаю ___. (Иван)', ['Ивана', 'Иван', 'Ивану'], 'I know Ivan.'],
          ['Она покупает ___. (хлеб)', ['хлеб', 'хлеба', 'хлебу'], 'She is buying bread.'],
          ['Ты слушаешь ___? (музыка)', ['музыку', 'музыка', 'музыке'], 'Are you listening to music?'],
          ['Мы смотрим ___. (фильм)', ['фильм', 'фильма', 'фильму'], 'We are watching a film.'],
        ] },
      { id: 'prep', t: 'Prepositional: в and на', lv: 'A1',
        body: `<p>To say where something is, use <b>в</b> (in) or <b>на</b> (on, at) and end the noun in <b>-е</b>.</p>
<table><tr><td>стол → на столе</td><td>Москва → в Москве</td></tr><tr><td>парк → в парке</td><td>школа → в школе</td></tr></table>
<p>Nouns in <b>-ия</b> take <b>-ии</b>: <b>Россия → в России</b>. Borrowed words such as <b>кафе</b>, <b>метро</b> and <b>кино</b> never change: <b>в кафе</b>. Some places take <b>на</b>: <b>на работе, на почте, на вокзале</b>. The same ending follows <b>о</b> (about): <b>о фильме</b>.</p>`,
        d: [
          ['Я живу в ___. (Москва)', ['Москве', 'Москва', 'Москву'], 'I live in Moscow.'],
          ['Книга на ___. (стол)', ['столе', 'стол', 'стола'], 'The book is on the table.'],
          ['Она работает в ___. (школа)', ['школе', 'школа', 'школу'], 'She works at a school.'],
          ['Они на ___. (работа)', ['работе', 'работа', 'работу'], 'They are at work.'],
          ['Мы говорим о ___. (фильм)', ['фильме', 'фильм', 'фильма'], 'We are talking about the film.'],
          ['Я сижу в ___. (кафе)', ['кафе', 'кафу', 'кафи'], 'I am sitting in a café.'],
          ['Он живёт в ___. (Россия)', ['России', 'Россие', 'Россию'], 'He lives in Russia.'],
        ] },
      { id: 'gen', t: 'У меня есть and у меня нет', lv: 'A1',
        body: `<p>“I have” is <b>у меня есть</b>, literally “by me there is”. The owner goes into the genitive after <b>у</b>:</p>
<table><tr><td>я → у меня</td><td>мы → у нас</td></tr><tr><td>ты → у тебя</td><td>вы → у вас</td></tr><tr><td>он → у него</td><td>они → у них</td></tr><tr><td>она → у неё</td><td></td></tr></table>
<p>“I don’t have” is <b>у меня нет</b> plus the genitive: <b>-а</b> becomes <b>-ы</b> (or -и), and masculine nouns add <b>-а</b>. <b>У меня нет машины. У меня нет брата.</b> The genitive also means “of”: <b>книга Анны</b> = Anna’s book.</p>`,
        d: [
          ['У меня нет ___. (машина)', ['машины', 'машина', 'машину'], 'I don’t have a car.'],
          ['У меня нет ___. (брат)', ['брата', 'брат', 'брату'], 'I don’t have a brother.'],
          ['У ___ есть кошка. (я)', ['меня', 'мне', 'мной'], 'I have a cat.'],
          ['У ___ есть сестра? (ты)', ['тебя', 'тебе', 'ты'], 'Do you have a sister?'],
          ['У него нет ___. (время)', ['времени', 'время', 'временя'], 'He has no time.'],
          ['Это книга ___. (Анна)', ['Анны', 'Анна', 'Анну'], 'This is Anna’s book.'],
          ['У ___ есть дети? (вы)', ['вас', 'вам', 'вы'], 'Do you have children?'],
        ] },
      { id: 'past', t: 'Past tense', lv: 'A1',
        body: `<p>Drop <b>-ть</b> from the infinitive and add <b>-л</b> (he), <b>-ла</b> (she), <b>-ло</b> (it) or <b>-ли</b> (we, you plural, they). The ending shows gender, not person: <b>я читал</b> (a man), <b>я читала</b> (a woman).</p>
<table><tr><td>он читал</td><td>она читала</td><td>они читали</td></tr><tr><td>он был</td><td>она была</td><td>они были</td></tr></table>
<p>Irregular: <b>идти → шёл, шла, шли</b>, <b>мочь → мог, могла</b>, <b>есть → ел, ела</b>.</p>`,
        d: [
          ['Вчера Иван ___ книгу. (читать)', ['читал', 'читала', 'читали'], 'Yesterday Ivan read a book.'],
          ['Анна ___ в Москве. (жить)', ['жила', 'жил', 'жили'], 'Anna lived in Moscow.'],
          ['Мы ___ в кино. (ходить)', ['ходили', 'ходил', 'ходила'], 'We went to the cinema.'],
          ['Она ___ дома. (быть)', ['была', 'был', 'были'], 'She was at home.'],
          ['Они ___ кофе. (пить)', ['пили', 'пил', 'пила'], 'They drank coffee.'],
          ['Он ___ домой. (идти)', ['шёл', 'идил', 'шла'], 'He was walking home.'],
          ['Где ты ___ вчера? (быть, to a man)', ['был', 'была', 'были'], 'Where were you yesterday?'],
        ] },
      { id: 'fut', t: 'Future with буду', lv: 'A1',
        body: `<p>For ongoing or repeated actions in the future, use the future of <b>быть</b> with an infinitive:</p>
<table><tr><td>я буду</td><td>мы будем</td></tr><tr><td>ты будешь</td><td>вы будете</td></tr><tr><td>он, она будет</td><td>они будут</td></tr></table>
<p><b>Я буду работать.</b> = I will work. On its own, <b>будет</b> means “it will be” or “there will be”: <b>Завтра будет холодно.</b></p>`,
        d: [
          ['Я ___ работать.', ['буду', 'будешь', 'будет'], 'I will work.'],
          ['Мы ___ смотреть фильм.', ['будем', 'будете', 'будут'], 'We will watch a film.'],
          ['Ты ___ читать?', ['будешь', 'буду', 'будем'], 'Will you read?'],
          ['Они ___ отдыхать.', ['будут', 'будет', 'будем'], 'They will rest.'],
          ['Завтра ___ холодно.', ['будет', 'будут', 'буду'], 'It will be cold tomorrow.'],
          ['Вы ___ дома?', ['будете', 'будем', 'будешь'], 'Will you be at home?'],
        ] },
      { id: 'q', t: 'Question words', lv: 'A1',
        body: `<p>A yes/no question is a statement said with a rising voice: <b>Ты студент?</b></p>
<table><tr><td>кто</td><td>who</td><td>что</td><td>what</td></tr><tr><td>где</td><td>where (at)</td><td>куда</td><td>where to</td></tr><tr><td>откуда</td><td>where from</td><td>когда</td><td>when</td></tr><tr><td>как</td><td>how</td><td>сколько</td><td>how much, how many</td></tr><tr><td>почему</td><td>why</td><td></td><td></td></tr></table>`,
        d: [
          ['___ ты живёшь? — В Казани.', ['Где', 'Куда', 'Откуда'], 'Where do you live? — In Kazan.'],
          ['___ ты идёшь? — В магазин.', ['Куда', 'Где', 'Откуда'], 'Where are you going? — To the shop.'],
          ['___ вы? — Из Франции.', ['Откуда', 'Куда', 'Где'], 'Where are you from? — From France.'],
          ['___ стоит кофе? — Сто рублей.', ['Сколько', 'Как', 'Где'], 'How much is the coffee? — A hundred roubles.'],
          ['___ тебя зовут? — Маша.', ['Как', 'Что', 'Кто'], 'What is your name? — Masha.'],
          ['___ это? — Это мой друг.', ['Кто', 'Что', 'Где'], 'Who is that? — That is my friend.'],
          ['___ ты делаешь? — Читаю.', ['Что', 'Кто', 'Куда'], 'What are you doing? — Reading.'],
        ] },
      { id: 'adj', t: 'Adjectives', lv: 'A1',
        body: `<p>Adjectives agree with the noun:</p>
<table><tr><td>masculine</td><td>новый дом</td></tr><tr><td>feminine</td><td>новая машина</td></tr><tr><td>neuter</td><td>новое окно</td></tr><tr><td>plural</td><td>новые книги</td></tr></table>
<p>Stressed endings and spelling rules change some forms: <b>большой</b> (big) and <b>хороший, хорошая, хорошее, хорошие</b> (good).</p>`,
        d: [
          ['___ дом (новый)', ['новый', 'новая', 'новое'], 'a new house'],
          ['___ машина (красный)', ['красная', 'красный', 'красное'], 'a red car'],
          ['___ окно (большой)', ['большое', 'большой', 'большая'], 'a big window'],
          ['___ книги (интересный)', ['интересные', 'интересная', 'интересный'], 'interesting books'],
          ['___ погода (хороший)', ['хорошая', 'хороший', 'хорошее'], 'good weather'],
          ['___ друг (хороший)', ['хороший', 'хорошая', 'хорошое'], 'a good friend'],
        ] },
      { id: 'motion', t: 'Going: идти or ходить', lv: 'A2',
        body: `<p>Russian has two verbs for “to go on foot”: <b>идти</b> for one trip in one direction, usually happening now, and <b>ходить</b> for repeated or round trips. By transport they are <b>ехать</b> and <b>ездить</b>.</p>
<table><tr><td>now, one way</td><td>Я иду в школу.</td><td>Я еду на работу.</td></tr><tr><td>regularly</td><td>Я хожу в школу.</td><td>Я езжу на работу.</td></tr></table>`,
        d: [
          ['Сейчас я ___ в магазин. (on foot)', ['иду', 'хожу', 'ходил'], 'I am going to the shop now.'],
          ['Каждый день я ___ в школу. (on foot)', ['хожу', 'иду', 'еду'], 'I go to school every day.'],
          ['Завтра мы ___ в Петербург на поезде.', ['едем', 'идём', 'ходим'], 'Tomorrow we are going to St Petersburg by train.'],
          ['Летом мы часто ___ на море. (by car)', ['ездим', 'едем', 'ходим'], 'In summer we often go to the seaside.'],
          ['Куда ты ___? (now, on foot)', ['идёшь', 'ходишь', 'ездишь'], 'Where are you going?'],
        ] },
    ],
    verbs: [
      ['говорить', 'to speak', ['говорю', 'говоришь', 'говорит', 'говорим', 'говорите', 'говорят'], ['говорил', 'говорила', 'говорили']],
      ['читать', 'to read', ['читаю', 'читаешь', 'читает', 'читаем', 'читаете', 'читают'], ['читал', 'читала', 'читали']],
      ['жить', 'to live', ['живу', 'живёшь', 'живёт', 'живём', 'живёте', 'живут'], ['жил', 'жила', 'жили']],
      ['хотеть', 'to want', ['хочу', 'хочешь', 'хочет', 'хотим', 'хотите', 'хотят'], ['хотел', 'хотела', 'хотели']],
      ['идти', 'to go (on foot)', ['иду', 'идёшь', 'идёт', 'идём', 'идёте', 'идут'], ['шёл', 'шла', 'шли']],
      ['ехать', 'to go (by transport)', ['еду', 'едешь', 'едет', 'едем', 'едете', 'едут'], ['ехал', 'ехала', 'ехали']],
      ['делать', 'to do, to make', ['делаю', 'делаешь', 'делает', 'делаем', 'делаете', 'делают'], ['делал', 'делала', 'делали']],
      ['любить', 'to love', ['люблю', 'любишь', 'любит', 'любим', 'любите', 'любят'], ['любил', 'любила', 'любили']],
      ['знать', 'to know', ['знаю', 'знаешь', 'знает', 'знаем', 'знаете', 'знают'], ['знал', 'знала', 'знали']],
      ['писать', 'to write', ['пишу', 'пишешь', 'пишет', 'пишем', 'пишете', 'пишут'], ['писал', 'писала', 'писали']],
      ['мочь', 'to be able to', ['могу', 'можешь', 'может', 'можем', 'можете', 'могут'], ['мог', 'могла', 'могли']],
      ['пить', 'to drink', ['пью', 'пьёшь', 'пьёт', 'пьём', 'пьёте', 'пьют'], ['пил', 'пила', 'пили']],
      ['есть', 'to eat', ['ем', 'ешь', 'ест', 'едим', 'едите', 'едят'], ['ел', 'ела', 'ели']],
      ['работать', 'to work', ['работаю', 'работаешь', 'работает', 'работаем', 'работаете', 'работают'], ['работал', 'работала', 'работали']],
      ['смотреть', 'to watch', ['смотрю', 'смотришь', 'смотрит', 'смотрим', 'смотрите', 'смотрят'], ['смотрел', 'смотрела', 'смотрели']],
    ],
  },

  zh: {
    topics: [
      { id: 'shi', t: '是 and adjectives with 很', lv: 'A1',
        body: `<p><b>是</b> (shì) links two nouns: <b>我是学生。</b> But adjectives don’t take 是. “I am busy” is <b>我很忙。</b> (Wǒ hěn máng.) Here <b>很</b> usually doesn’t mean “very”; it just links the adjective.</p>
<p>Negate 是 with <b>不是</b>: <b>他不是老师。</b> Negate an adjective with <b>不</b> alone: <b>我不忙。</b></p>`,
        d: [
          ['我___学生。', ['是', '很', '有'], 'I am a student.', 'Wǒ ___ xuésheng.', ['shì', 'hěn', 'yǒu']],
          ['他___高。', ['很', '是', '的'], 'He is tall.', 'Tā ___ gāo.', ['hěn', 'shì', 'de']],
          ['今天___冷。', ['很', '是', '在'], 'It is cold today.', 'Jīntiān ___ lěng.', ['hěn', 'shì', 'zài']],
          ['她___老师。', ['是', '很', '在'], 'She is a teacher.', 'Tā ___ lǎoshī.', ['shì', 'hěn', 'zài']],
          ['我们___忙。', ['很', '是', '吗'], 'We are busy.', 'Wǒmen ___ máng.', ['hěn', 'shì', 'ma']],
          ['他___是医生。', ['不', '没', '很'], 'He is not a doctor.', 'Tā ___ shì yīshēng.', ['bú', 'méi', 'hěn']],
        ] },
      { id: 'ma', t: 'Questions with 吗 and 呢', lv: 'A1',
        body: `<p>Add <b>吗</b> (ma) to the end of a statement to make a yes/no question: <b>你是老师吗？</b> Answer by repeating the verb: <b>是。</b> or <b>不是。</b></p>
<p><b>呢</b> (ne) bounces a question back: <b>我很好，你呢？</b> = I’m fine, and you? Don’t add 吗 when the question already has a question word such as 什么 (what) or 哪儿 (where).</p>`,
        d: [
          ['你好___？', ['吗', '呢', '的'], 'How are you?', 'Nǐ hǎo ___?', ['ma', 'ne', 'de']],
          ['我很好，你___？', ['呢', '吗', '了'], 'I’m fine, and you?', 'Wǒ hěn hǎo, nǐ ___?', ['ne', 'ma', 'le']],
          ['你是中国人___？', ['吗', '呢', '很'], 'Are you Chinese?', 'Nǐ shì Zhōngguó rén ___?', ['ma', 'ne', 'hěn']],
          ['我叫小明，你___？', ['呢', '吗', '的'], 'I’m Xiaoming, and you?', 'Wǒ jiào Xiǎomíng, nǐ ___?', ['ne', 'ma', 'de']],
          ['你喝咖啡___？', ['吗', '呢', '了'], 'Do you drink coffee?', 'Nǐ hē kāfēi ___?', ['ma', 'ne', 'le']],
          ['___', ['你叫什么名字？', '你叫什么名字吗？', '你叫吗什么名字？'], 'What is your name?', '___', ['Nǐ jiào shénme míngzi?', 'Nǐ jiào shénme míngzi ma?', 'Nǐ jiào ma shénme míngzi?']],
        ] },
      { id: 'de', t: '的 for possession', lv: 'A1',
        body: `<p><b>的</b> (de) works like English ’s: <b>我的书</b> = my book, <b>老师的手机</b> = the teacher’s phone. With close family and friends it is often left out: <b>我妈妈</b>, <b>我朋友</b>.</p>
<p>的 also joins a description to a noun: <b>红色的衣服</b> = red clothes.</p>`,
        d: [
          ['这是我___书。', ['的', '是', '了'], 'This is my book.', 'Zhè shì wǒ ___ shū.', ['de', 'shì', 'le']],
          ['这是谁___手机？', ['的', '吗', '呢'], 'Whose phone is this?', 'Zhè shì shéi ___ shǒujī?', ['de', 'ma', 'ne']],
          ['他是我___朋友。', ['的', '了', '吗'], 'He is my friend.', 'Tā shì wǒ ___ péngyou.', ['de', 'le', 'ma']],
          ['我喜欢红色___衣服。', ['的', '了', '很'], 'I like red clothes.', 'Wǒ xǐhuan hóngsè ___ yīfu.', ['de', 'le', 'hěn']],
          ['老师___名字是什么？', ['的', '是', '在'], 'What is the teacher’s name?', 'Lǎoshī ___ míngzi shì shénme?', ['de', 'shì', 'zài']],
        ] },
      { id: 'mw', t: 'Measure words', lv: 'A1',
        body: `<p>Between a number (or 这 this, 那 that) and a noun you need a measure word. <b>个</b> (gè) is the general one; others depend on the noun:</p>
<table><tr><td>个 gè</td><td>people, many things</td><td>一个人, 一个苹果</td></tr><tr><td>本 běn</td><td>books</td><td>两本书</td></tr><tr><td>杯 bēi</td><td>cups of</td><td>一杯咖啡</td></tr><tr><td>只 zhī</td><td>animals</td><td>三只猫</td></tr><tr><td>张 zhāng</td><td>flat things</td><td>一张票</td></tr></table>
<p>Before a measure word, “two” is <b>两</b> (liǎng), not 二: <b>两个人</b>.</p>`,
        d: [
          ['一___苹果', ['个', '本', '杯'], 'an apple', 'yí ___ píngguǒ', ['gè', 'běn', 'bēi']],
          ['两___书', ['本', '个', '张'], 'two books', 'liǎng ___ shū', ['běn', 'gè', 'zhāng']],
          ['一___咖啡', ['杯', '本', '只'], 'a cup of coffee', 'yì ___ kāfēi', ['bēi', 'běn', 'zhī']],
          ['三___猫', ['只', '本', '杯'], 'three cats', 'sān ___ māo', ['zhī', 'běn', 'bēi']],
          ['一___票', ['张', '本', '只'], 'a ticket', 'yì ___ piào', ['zhāng', 'běn', 'zhī']],
          ['我有___个哥哥。', ['两', '二', '双'], 'I have two older brothers.', 'Wǒ yǒu ___ ge gēge.', ['liǎng', 'èr', 'shuāng']],
        ] },
      { id: 'bu', t: '不 or 没', lv: 'A1',
        body: `<p><b>不</b> (bù) negates the present, habits and the future: <b>我不喝咖啡。</b> = I don’t drink coffee. <b>没</b> (méi) negates the past and the verb <b>有</b>: <b>我没去。</b> = I didn’t go. <b>我没有钱。</b> = I have no money. 有 is never negated with 不.</p>
<p>不 is said <b>bú</b> before a fourth tone: <b>不是</b> búshì.</p>`,
        d: [
          ['我___是老师。', ['不', '没', '很'], 'I am not a teacher.', 'Wǒ ___ shì lǎoshī.', ['bú', 'méi', 'hěn']],
          ['我___有钱。', ['没', '不', '很'], 'I have no money.', 'Wǒ ___ yǒu qián.', ['méi', 'bù', 'hěn']],
          ['他昨天___来。', ['没', '不', '很'], 'He didn’t come yesterday.', 'Tā zuótiān ___ lái.', ['méi', 'bù', 'hěn']],
          ['我___喝咖啡。', ['不', '没', '了'], 'I don’t drink coffee.', 'Wǒ ___ hē kāfēi.', ['bù', 'méi', 'le']],
          ['我们___有车。', ['没', '不', '是'], 'We don’t have a car.', 'Wǒmen ___ yǒu chē.', ['méi', 'bù', 'shì']],
          ['明天我___去。', ['不', '没', '了'], 'I am not going tomorrow.', 'Míngtiān wǒ ___ qù.', ['bú', 'méi', 'le']],
        ] },
      { id: 'order', t: 'Word order: time and place come first', lv: 'A1',
        body: `<p>The usual order is subject, time, place, verb, object. Time and place go <b>before</b> the verb, never at the end as in English.</p>
<p><b>我明天去北京。</b> = I’m going to Beijing tomorrow.</p><p><b>我在家吃饭。</b> = I eat at home.</p><p>The time word can also start the sentence: <b>明天我去北京。</b></p>`,
        d: [
          ['___', ['我明天去北京。', '我去北京明天。', '明天去我北京。'], 'I’m going to Beijing tomorrow.', '___', ['Wǒ míngtiān qù Běijīng.', 'Wǒ qù Běijīng míngtiān.', 'Míngtiān qù wǒ Běijīng.']],
          ['___', ['我在家吃饭。', '我吃饭在家。', '在家我饭吃。'], 'I eat at home.', '___', ['Wǒ zài jiā chī fàn.', 'Wǒ chī fàn zài jiā.', 'Zài jiā wǒ fàn chī.']],
          ['___', ['他每天七点起床。', '他起床七点每天。', '他每天起床七点。'], 'He gets up at seven every day.', '___', ['Tā měitiān qī diǎn qǐchuáng.', 'Tā qǐchuáng qī diǎn měitiān.', 'Tā měitiān qǐchuáng qī diǎn.']],
          ['___', ['我们在学校学习中文。', '我们学习中文在学校。', '我们学习在学校中文。'], 'We study Chinese at school.', '___', ['Wǒmen zài xuéxiào xuéxí Zhōngwén.', 'Wǒmen xuéxí Zhōngwén zài xuéxiào.', 'Wǒmen xuéxí zài xuéxiào Zhōngwén.']],
        ] },
      { id: 'le', t: '了 for completed actions', lv: 'A1',
        body: `<p>Put <b>了</b> (le) after a verb to show the action is complete: <b>我买了一本书。</b> = I bought a book. At the end of a sentence 了 can also mark a change: <b>下雨了。</b> = It’s started raining.</p>
<p>The negative uses <b>没</b> and drops 了: <b>我没买书。</b> = I didn’t buy a book.</p>`,
        d: [
          ['我昨天买___一本书。', ['了', '的', '吗'], 'I bought a book yesterday.', 'Wǒ zuótiān mǎi ___ yì běn shū.', ['le', 'de', 'ma']],
          ['你吃饭___吗？', ['了', '的', '很'], 'Have you eaten?', 'Nǐ chī fàn ___ ma?', ['le', 'de', 'hěn']],
          ['我___吃早饭。', ['没', '不', '了'], 'I didn’t eat breakfast.', 'Wǒ ___ chī zǎofàn.', ['méi', 'bù', 'le']],
          ['下雨___。', ['了', '的', '吗'], 'It’s started raining.', 'Xià yǔ ___.', ['le', 'de', 'ma']],
          ['他去___北京。', ['了', '的', '呢'], 'He went to Beijing.', 'Tā qù ___ Běijīng.', ['le', 'de', 'ne']],
        ] },
      { id: 'zai', t: '在: at, and doing right now', lv: 'A1',
        body: `<p>As a verb, <b>在</b> (zài) means “to be at”: <b>我在家。</b> = I’m at home. Before another verb it says where: <b>我在家看书。</b> = I read at home. Before a verb on its own it means the action is happening now: <b>他在看书呢。</b> = He is reading.</p>
<p>To say “there is”, use <b>有</b>: <b>桌子上有一本书。</b> = There is a book on the table.</p>`,
        d: [
          ['我___家。', ['在', '是', '有'], 'I am at home.', 'Wǒ ___ jiā.', ['zài', 'shì', 'yǒu']],
          ['书___桌子上。', ['在', '是', '有'], 'The book is on the table.', 'Shū ___ zhuōzi shang.', ['zài', 'shì', 'yǒu']],
          ['他___看书呢。', ['在', '是', '有'], 'He is reading.', 'Tā ___ kàn shū ne.', ['zài', 'shì', 'yǒu']],
          ['桌子上___一本书。', ['有', '在', '很'], 'There is a book on the table.', 'Zhuōzi shang ___ yì běn shū.', ['yǒu', 'zài', 'hěn']],
          ['你___哪儿？', ['在', '很', '有'], 'Where are you?', 'Nǐ ___ nǎr?', ['zài', 'hěn', 'yǒu']],
        ] },
      { id: 'modal', t: '想, 要 and 会', lv: 'A1',
        body: `<p>These go before the verb. <b>想</b> (xiǎng) = would like to, <b>要</b> (yào) = want to, be going to, <b>会</b> (huì) = can (a skill you learned), or will.</p>
<table><tr><td>我想喝水。</td><td>I’d like to drink some water.</td></tr><tr><td>我要去商店。</td><td>I’m going to the shop.</td></tr><tr><td>我会说中文。</td><td>I can speak Chinese.</td></tr><tr><td>明天会下雨。</td><td>It will rain tomorrow.</td></tr></table>`,
        d: [
          ['我___喝水。', ['想', '会', '在'], 'I would like to drink water.', 'Wǒ ___ hē shuǐ.', ['xiǎng', 'huì', 'zài']],
          ['你___说中文吗？', ['会', '想', '在'], 'Can you speak Chinese?', 'Nǐ ___ shuō Zhōngwén ma?', ['huì', 'xiǎng', 'zài']],
          ['我___开车。', ['会', '是', '很'], 'I can drive.', 'Wǒ ___ kāichē.', ['huì', 'shì', 'hěn']],
          ['明天___下雨。', ['会', '想', '在'], 'It will rain tomorrow.', 'Míngtiān ___ xià yǔ.', ['huì', 'xiǎng', 'zài']],
        ] },
      { id: 'bi', t: 'Comparing with 比', lv: 'A2',
        body: `<p>A <b>比</b> B + adjective = A is more … than B: <b>我比他高。</b> = I am taller than him. Don’t add 很: <b>我比他很高</b> is wrong. To say “much more”, add <b>多了</b> after the adjective: <b>今天比昨天冷多了。</b></p>`,
        d: [
          ['我___他高。', ['比', '很', '的'], 'I am taller than him.', 'Wǒ ___ tā gāo.', ['bǐ', 'hěn', 'de']],
          ['今天比昨天___。', ['冷', '很冷', '是冷'], 'Today is colder than yesterday.', 'Jīntiān bǐ zuótiān ___.', ['lěng', 'hěn lěng', 'shì lěng']],
          ['火车比汽车___。', ['快', '很快', '太快'], 'The train is faster than the car.', 'Huǒchē bǐ qìchē ___.', ['kuài', 'hěn kuài', 'tài kuài']],
          ['他___我大两岁。', ['比', '跟', '的'], 'He is two years older than me.', 'Tā ___ wǒ dà liǎng suì.', ['bǐ', 'gēn', 'de']],
          ['今天比昨天冷___。', ['多了', '很', '太'], 'Today is much colder than yesterday.', 'Jīntiān bǐ zuótiān lěng ___.', ['duō le', 'hěn', 'tài']],
        ] },
    ],
    verbs: [],
  },

  fr: {
    pron: ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'],
    topics: [
      { id: 'art', t: 'Articles: le, la, les, un, une, des', lv: 'A1',
        body: `<p>Every noun is masculine or feminine, and the article shows which.</p>
<table><tr><td></td><td>the</td><td>a, some</td></tr><tr><td>masculine</td><td>le livre</td><td>un livre</td></tr><tr><td>feminine</td><td>la maison</td><td>une maison</td></tr><tr><td>before a vowel or silent h</td><td>l'ami, l'heure</td><td>un ami, une heure</td></tr><tr><td>plural</td><td>les livres</td><td>des livres</td></tr></table>
<p>Learn each noun with its article: <b>le</b> or <b>un</b> tells you it is masculine.</p>`,
        d: [
          ["___ livre (the)", ["le", "la", "les"], "the book"],
          ["___ maison (the)", ["la", "le", "les"], "the house"],
          ["___ami (the)", ["l'", "le ", "la "], "the friend"],
          ["___ enfants (the)", ["les", "le", "la"], "the children"],
          ["J'ai ___ chat.", ["un", "une", "des"], "I have a cat."],
          ["C'est ___ voiture rouge.", ["une", "un", "des"], "It's a red car."],
          ["Il y a ___ pommes.", ["des", "un", "une"], "There are some apples."],
        ] },
      { id: 'etre', t: 'Être and avoir', lv: 'A1',
        body: `<table><tr><td></td><td>être (to be)</td><td>avoir (to have)</td></tr><tr><td>je, j'</td><td>suis</td><td>ai</td></tr><tr><td>tu</td><td>es</td><td>as</td></tr><tr><td>il, elle</td><td>est</td><td>a</td></tr><tr><td>nous</td><td>sommes</td><td>avons</td></tr><tr><td>vous</td><td>êtes</td><td>avez</td></tr><tr><td>ils, elles</td><td>sont</td><td>ont</td></tr></table>
<p>French uses <b>avoir</b> for age, hunger and being cold: <b>J'ai vingt ans.</b> = I am twenty. <b>J'ai faim.</b> = I am hungry.</p>`,
        d: [
          ["Je ___ étudiant.", ["suis", "es", "est"], "I am a student."],
          ["Nous ___ français.", ["sommes", "êtes", "sont"], "We are French."],
          ["Tu ___ un frère ?", ["as", "a", "ai"], "Do you have a brother?"],
          ["Ils ___ deux enfants.", ["ont", "sont", "avons"], "They have two children."],
          ["Elle ___ fatiguée.", ["est", "a", "et"], "She is tired."],
          ["J'___ vingt ans.", ["ai", "suis", "as"], "I am twenty."],
          ["Vous ___ faim ?", ["avez", "êtes", "avons"], "Are you hungry?"],
        ] },
      { id: 'er', t: '-er verbs in the present', lv: 'A1',
        body: `<p>Most French verbs end in <b>-er</b> and follow one pattern: drop -er and add the ending.</p>
<table><tr><td>je parle</td><td>nous parlons</td></tr><tr><td>tu parles</td><td>vous parlez</td></tr><tr><td>il, elle parle</td><td>ils, elles parlent</td></tr></table>
<p>The endings -e, -es and -ent are silent, so <b>parle</b>, <b>parles</b> and <b>parlent</b> sound the same. Verbs in -ger keep an e before -ons: <b>nous mangeons</b>.</p>`,
        d: [
          ["Je ___ français. (parler)", ["parle", "parles", "parlent"], "I speak French."],
          ["Nous ___ à Paris. (habiter)", ["habitons", "habitez", "habitent"], "We live in Paris."],
          ["Vous ___ le café ? (aimer)", ["aimez", "aimons", "aiment"], "Do you like coffee?"],
          ["Ils ___ beaucoup. (travailler)", ["travaillent", "travaillons", "travaillez"], "They work a lot."],
          ["Tu ___ la télé. (regarder)", ["regardes", "regardez", "regardons"], "You are watching TV."],
          ["Nous ___ une pomme. (manger)", ["mangeons", "mangons", "mangez"], "We are eating an apple."],
        ] },
      { id: 'neg', t: 'Ne … pas', lv: 'A1',
        body: `<p>Put <b>ne</b> before the verb and <b>pas</b> after it: <b>Je ne parle pas anglais.</b> Ne becomes <b>n'</b> before a vowel: <b>Elle n'aime pas le thé.</b> In everyday speech ne is often dropped: <b>Je sais pas.</b></p>
<p>After pas, <b>un, une, des, du</b> and <b>de la</b> become <b>de</b> (d'): <b>Je n'ai pas de voiture.</b></p>`,
        d: [
          ["Je ___ parle pas anglais.", ["ne", "n'", "pas"], "I don't speak English."],
          ["Elle ___aime pas le thé.", ["n'", "ne ", "pas "], "She doesn't like tea."],
          ["Nous ne sommes ___ en retard.", ["pas", "de", "ne"], "We are not late."],
          ["Je n'ai pas ___ voiture.", ["de", "une", "la"], "I don't have a car."],
          ["Il n'y a pas ___ pain.", ["de", "du", "le"], "There is no bread."],
          ["Tu ne manges ___ ?", ["pas", "de", "ne"], "Aren't you eating?"],
        ] },
      { id: 'adj', t: 'Adjective agreement', lv: 'A1',
        body: `<p>Adjectives agree with the noun. Add <b>-e</b> for feminine and <b>-s</b> for plural: <b>petit, petite, petits, petites</b>. Adjectives that already end in -e stay the same in the feminine: <b>rouge</b>. Some change more: <b>heureux → heureuse</b>, <b>beau → belle</b>, <b>bon → bonne</b>.</p>
<p>Most adjectives come after the noun (<b>une voiture rouge</b>), but a few short, common ones come before it: <b>petit, grand, bon, beau, jeune, vieux</b>.</p>`,
        d: [
          ["Elle est ___. (petit)", ["petite", "petit", "petits"], "She is small."],
          ["Ils sont ___. (français)", ["français", "françaises", "française"], "They are French."],
          ["Les fleurs sont ___. (beau)", ["belles", "beaux", "beau"], "The flowers are beautiful."],
          ["Ma sœur est ___. (heureux)", ["heureuse", "heureux", "heureuses"], "My sister is happy."],
          ["C'est une ___ idée. (bon)", ["bonne", "bon", "bonnes"], "It's a good idea."],
          ["une voiture ___ (rouge)", ["rouge", "rougee", "rouges"], "a red car"],
        ] },
      { id: 'q', t: 'Asking questions', lv: 'A1',
        body: `<p>There are three ways to ask a yes/no question, from casual to formal: <b>Tu parles français ?</b> (with a rising voice), <b>Est-ce que tu parles français ?</b> and <b>Parles-tu français ?</b></p>
<table><tr><td>qui</td><td>who</td><td>quand</td><td>when</td></tr><tr><td>qu'est-ce que</td><td>what</td><td>comment</td><td>how</td></tr><tr><td>où</td><td>where</td><td>combien</td><td>how much</td></tr><tr><td>pourquoi</td><td>why</td><td></td><td></td></tr></table>`,
        d: [
          ["Tu habites ___ ? — À Lyon.", ["où", "quand", "qui"], "Where do you live? — In Lyon."],
          ["___ ça coûte ? — Dix euros.", ["Combien", "Comment", "Où"], "How much is it? — Ten euros."],
          ["___ tu t'appelles ? — Léa.", ["Comment", "Qui", "Quand"], "What's your name? — Léa."],
          ["___ tu parles français ? — Oui.", ["Est-ce que", "Qu'est-ce que", "Où"], "Do you speak French? — Yes."],
          ["___ est-ce ? — C'est mon frère.", ["Qui", "Que", "Où"], "Who is it? — It's my brother."],
          ["Tu pars ___ ? — Demain.", ["quand", "où", "comment"], "When are you leaving? — Tomorrow."],
          ["___ tu fais ? — Je lis.", ["Qu'est-ce que", "Est-ce que", "Qui"], "What are you doing? — I'm reading."],
        ] },
      { id: 'pc', t: 'Passé composé', lv: 'A1',
        body: `<p>For finished past actions, use <b>avoir</b> (or <b>être</b>) in the present plus a past participle: <b>J'ai mangé.</b> = I ate, I have eaten.</p>
<table><tr><td>-er → -é</td><td>manger → mangé</td></tr><tr><td>-ir → -i</td><td>finir → fini</td></tr><tr><td>irregular</td><td>faire → fait, prendre → pris, voir → vu, boire → bu, avoir → eu, être → été</td></tr></table>
<p>About fifteen verbs, mostly of movement, use <b>être</b>, and then the participle agrees with the subject: <b>Elle est allée</b>, <b>Ils sont arrivés</b>. Common ones: aller, venir, arriver, partir, entrer, sortir, rester, naître, mourir.</p>`,
        d: [
          ["Hier, j'___ mangé une pizza.", ["ai", "suis", "as"], "Yesterday I ate a pizza."],
          ["Elle ___ allée au cinéma.", ["est", "a", "ai"], "She went to the cinema."],
          ["Nous avons ___ un film. (voir)", ["vu", "voir", "voyé"], "We saw a film."],
          ["Ils ___ arrivés hier.", ["sont", "ont", "avons"], "They arrived yesterday."],
          ["Tu as ___ ton café ? (boire)", ["bu", "boivé", "buvé"], "Did you drink your coffee?"],
          ["J'ai ___ mes devoirs. (finir)", ["fini", "finé", "finis"], "I finished my homework."],
          ["Il a ___ le train. (prendre)", ["pris", "prendu", "prené"], "He took the train."],
        ] },
      { id: 'proche', t: 'Near future: aller + verb', lv: 'A1',
        body: `<p>To say what is going to happen, use <b>aller</b> in the present plus an infinitive: <b>Je vais manger.</b> = I'm going to eat.</p>
<table><tr><td>je vais</td><td>nous allons</td></tr><tr><td>tu vas</td><td>vous allez</td></tr><tr><td>il, elle va</td><td>ils, elles vont</td></tr></table>`,
        d: [
          ["Je ___ manger.", ["vais", "vas", "va"], "I'm going to eat."],
          ["Nous ___ partir demain.", ["allons", "allez", "vont"], "We are going to leave tomorrow."],
          ["Ils ___ visiter Paris.", ["vont", "vais", "allons"], "They are going to visit Paris."],
          ["Tu ___ venir ?", ["vas", "va", "vais"], "Are you going to come?"],
          ["Elle va ___ une robe. (acheter)", ["acheter", "achète", "acheté"], "She is going to buy a dress."],
          ["Vous ___ voir.", ["allez", "allons", "vont"], "You'll see."],
        ] },
      { id: 'poss', t: 'Possessives: mon, ma, mes', lv: 'A1',
        body: `<p>The possessive agrees with the thing owned, not with the owner: <b>son père</b> = his or her father, <b>sa mère</b> = his or her mother.</p>
<table><tr><td></td><td>masc.</td><td>fem.</td><td>plural</td></tr><tr><td>my</td><td>mon</td><td>ma</td><td>mes</td></tr><tr><td>your (tu)</td><td>ton</td><td>ta</td><td>tes</td></tr><tr><td>his, her</td><td>son</td><td>sa</td><td>ses</td></tr><tr><td>our</td><td>notre</td><td>notre</td><td>nos</td></tr><tr><td>your (vous)</td><td>votre</td><td>votre</td><td>vos</td></tr><tr><td>their</td><td>leur</td><td>leur</td><td>leurs</td></tr></table>
<p>Before a feminine word starting with a vowel, use <b>mon, ton, son</b>: <b>mon amie</b>.</p>`,
        d: [
          ["___ père (my)", ["mon", "ma", "mes"], "my father"],
          ["___ mère (my)", ["ma", "mon", "mes"], "my mother"],
          ["___ amie (my)", ["mon", "ma", "mes"], "my friend (a woman)"],
          ["___ parents (my)", ["mes", "mon", "ma"], "my parents"],
          ["C'est ___ voiture. (his)", ["sa", "son", "ses"], "It's his car."],
          ["___ frères (her)", ["ses", "son", "sa"], "her brothers"],
          ["___ maison (our)", ["notre", "nos", "nous"], "our house"],
        ] },
      { id: 'part', t: 'Du, de la, au: articles that combine', lv: 'A2',
        body: `<p>For an unspecified amount, “some”, use <b>du</b> (masculine), <b>de la</b> (feminine), <b>de l'</b> (before a vowel) or <b>des</b> (plural): <b>Je bois du café.</b></p>
<p><b>À</b> and <b>de</b> merge with le and les: <b>à + le = au</b>, <b>à + les = aux</b>, <b>de + le = du</b>, <b>de + les = des</b>. La and l' never merge: <b>à la plage</b>, <b>à l'école</b>.</p>`,
        d: [
          ["Je bois ___ café.", ["du", "de la", "des"], "I drink coffee."],
          ["Tu veux ___eau ?", ["de l'", "du ", "de la "], "Do you want some water?"],
          ["Elle mange ___ salade.", ["de la", "du", "des"], "She is eating salad."],
          ["Nous achetons ___ pommes.", ["des", "du", "de la"], "We are buying apples."],
          ["Je vais ___ cinéma.", ["au", "à le", "à la"], "I'm going to the cinema."],
          ["Il va ___école.", ["à l'", "au ", "à la "], "He is going to school."],
          ["Elle parle ___ enfants.", ["aux", "à les", "au"], "She is talking to the children."],
        ] },
    ],
    verbs: [
      ['être', 'to be', ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], 'avoir', 'été'],
      ['avoir', 'to have', ['ai', 'as', 'a', 'avons', 'avez', 'ont'], 'avoir', 'eu'],
      ['aller', 'to go', ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], 'être', 'allé'],
      ['faire', 'to do, to make', ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], 'avoir', 'fait'],
      ['parler', 'to speak', ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], 'avoir', 'parlé'],
      ['manger', 'to eat', ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'], 'avoir', 'mangé'],
      ['habiter', 'to live', ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'], 'avoir', 'habité'],
      ['aimer', 'to like, to love', ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], 'avoir', 'aimé'],
      ['finir', 'to finish', ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'], 'avoir', 'fini'],
      ['prendre', 'to take', ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], 'avoir', 'pris'],
      ['vouloir', 'to want', ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], 'avoir', 'voulu'],
      ['pouvoir', 'to be able to', ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], 'avoir', 'pu'],
      ['venir', 'to come', ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], 'être', 'venu'],
      ['boire', 'to drink', ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], 'avoir', 'bu'],
      ['savoir', 'to know', ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], 'avoir', 'su'],
    ],
  },
};
