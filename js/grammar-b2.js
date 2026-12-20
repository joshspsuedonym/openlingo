// OpenLingo grammar, part 3: B2 topics with drills. Same formats as grammar.js; loads after grammar-ext.js.
// Topic ids never change: progress refers to them.
(() => {
const G = window.OL_GRAMMAR;

G.sr.topics.push(
  { id: 'gerund', t: 'While doing: радећи', lv: 'B2',
    body: `<p>The present verbal adverb means “while / by doing”. Take the <b>они</b> form of the present and add <b>-ћи</b>: <b>раде → радећи</b>, <b>читају → читајући</b>, <b>иду → идући</b>.</p>
<p>It never changes and only works when both actions have the same subject: <b>Радећи на пројекту, много сам научио.</b></p>`,
    d: [
      ['___ на пројекту, много сам научио.', ['Радећи', 'Радио', 'Ради'], 'Working on the project, I learned a lot.'],
      ['___ сваки дан пола сата, осећам се боље.', ['Шетајући', 'Шетао', 'Шета'], 'By walking half an hour every day, I feel better.'],
      ['Слушала је музику ___ књигу.', ['читајући', 'читала', 'чита'], 'She listened to music while reading a book.'],
      ['___ кући, срео сам старог пријатеља.', ['Идући', 'Ишао', 'Иде'], 'On my way home, I met an old friend.'],
      ['Научио сам језик ___ филмове.', ['гледајући', 'гледао', 'гледа'], 'I learned the language by watching films.'],
    ] },
  { id: 'passive', t: 'The passive: је написан', lv: 'B2',
    body: `<p>The passive is <b>бити</b> + passive participle, which agrees with the subject like an adjective: <b>Закон је усвојен.</b> <b>Пут је затворен.</b> <b>Књиге су продате.</b></p>
<p>News often uses <b>се</b> instead: <b>Очекује се да …</b> = it is expected that …</p>`,
    d: [
      ['Лопов је ___ после два дана.', ['ухапшен', 'ухапшена', 'ухапшено'], 'The thief was arrested two days later.'],
      ['Пут је ___ због снега.', ['затворен', 'затворена', 'затворени'], 'The road is closed because of the snow.'],
      ['Вакцина је ___ за мање од годину дана.', ['развијена', 'развијен', 'развијено'], 'The vaccine was developed in less than a year.'],
      ['Сви билети су ___.', ['продати', 'продат', 'продата'], 'All the tickets have been sold.'],
      ['Писмо је ___ на ћирилици.', ['написано', 'написан', 'написана'], 'The letter is written in Cyrillic.'],
    ] },
  { id: 'although', t: 'Although and despite: иако, упркос', lv: 'B2',
    body: `<p><b>иако</b> and <b>мада</b> = although, followed by a full clause: <b>Иако је богат, живи скромно.</b></p>
<p><b>упркос</b> + dative = despite: <b>упркос свему</b>, <b>упркос киши</b>. <b>без обзира на</b> + accusative = regardless of.</p>`,
    d: [
      ['___ је богат, живи веома скромно.', ['Иако', 'Упркос', 'Зато'], 'Although he is rich, he lives very modestly.'],
      ['Изашли смо ___ киши.', ['упркос', 'иако', 'зато'], 'We went out despite the rain.'],
      ['Остали смо пријатељи упркос ___.', ['свему', 'све', 'свега'], 'We stayed friends despite everything.'],
      ['Без обзира ___ цену, купићу га.', ['на', 'у', 'за'], 'Regardless of the price, I will buy it.'],
      ['___ сам уморна, идем на тренинг.', ['Мада', 'Упркос', 'Пошто'], 'Although I am tired, I am going to training.'],
    ] },
);

G.ru.topics.push(
  { id: 'gerund', t: 'While doing: работая, закончив', lv: 'B2',
    body: `<p>The imperfective verbal adverb means “while / by doing”: take the <b>они</b> form, drop the ending, add <b>-я</b> (<b>-а</b> after ж, ш, ч, щ): <b>читают → читая</b>, <b>работают → работая</b>, <b>слышат → слыша</b>.</p>
<p>The perfective one means “having done” and ends in <b>-в</b>: <b>закончить → закончив</b>, <b>прочитать → прочитав</b>. Both need the same subject as the main verb.</p>`,
    d: [
      ['___ над этим проектом, я многому научился.', ['Работая', 'Работал', 'Работает'], 'Working on this project, I learned a lot.'],
      ['___ полчаса каждый день, я чувствую себя лучше.', ['Гуляя', 'Гулял', 'Гуляет'], 'By walking half an hour every day, I feel better.'],
      ['___ работу, он пошёл домой.', ['Закончив', 'Заканчивая', 'Закончил'], 'Having finished work, he went home.'],
      ['Она слушала музыку, ___ книгу.', ['читая', 'читала', 'читает'], 'She listened to music while reading a book.'],
      ['___ письмо, я сразу ответил.', ['Прочитав', 'Читая', 'Прочитал'], 'Having read the letter, I replied at once.'],
    ] },
  { id: 'passive', t: 'The passive: написан, закрыт', lv: 'B2',
    body: `<p>Short passive participles agree with the subject: <b>Бюджет потрачен.</b> <b>Дорога закрыта.</b> <b>Письмо написано.</b> <b>Билеты проданы.</b> Past and future use <b>был</b> / <b>будет</b>: <b>Кремль был построен …</b></p>
<p>News also uses the <b>они</b> form with no subject: <b>Его арестовали</b> = he was arrested.</p>`,
    d: [
      ['Дорога ___ из-за снега.', ['закрыта', 'закрыт', 'закрыто'], 'The road is closed because of the snow.'],
      ['Бюджет на этот год уже ___.', ['потрачен', 'потрачена', 'потрачено'], 'The budget for this year has already been spent.'],
      ['Все билеты ___.', ['проданы', 'продан', 'продана'], 'All the tickets have been sold.'],
      ['Письмо ___ от руки.', ['написано', 'написан', 'написана'], 'The letter is written by hand.'],
      ['Кремль был ___ в пятнадцатом веке.', ['построен', 'построена', 'построено'], 'The Kremlin was built in the fifteenth century.'],
    ] },
  { id: 'despite', t: 'Although and despite: хотя, несмотря на', lv: 'B2',
    body: `<p><b>хотя</b> = although, followed by a full clause: <b>Хотя он богатый, он живёт скромно.</b></p>
<p><b>несмотря на</b> + accusative = despite: <b>несмотря на дождь</b>, <b>несмотря ни на что</b> (whatever happens). With a clause: <b>несмотря на то, что …</b></p>`,
    d: [
      ['___ он богатый, он живёт очень скромно.', ['Хотя', 'Несмотря', 'Потому что'], 'Although he is rich, he lives very modestly.'],
      ['Мы пошли гулять несмотря ___ дождь.', ['на', 'в', 'за'], 'We went for a walk despite the rain.'],
      ['Несмотря ни на ___, мы остались друзьями.', ['что', 'чего', 'чём'], 'Despite everything, we stayed friends.'],
      ['Несмотря на ___, что я устала, я пошла на тренировку.', ['то', 'это', 'того'], 'Despite being tired, I went to training.'],
      ['___ я его просила, он не пришёл.', ['Хотя', 'Несмотря на', 'Поэтому'], 'Although I asked him, he did not come.'],
    ] },
);

G.zh.topics.push(
  { id: 'zaozhidao', t: 'Had I known: 早知道……就……', lv: 'B2',
    body: `<p><b>早知道</b> (had I known earlier) + <b>就</b> + verb expresses regret about the past: <b>早知道这样，我就不来了。</b> = Had I known it would be like this, I would not have come.</p>
<p>The verb after <b>就</b> is often negated and ends with <b>了</b>.</p>`,
    d: [
      ['早知道这样，我___不把自行车放在外面了。', ['就', '才', '都'], 'If I had known, I would not have left my bike outside.', 'Zǎo zhīdào zhèyàng, wǒ ___ bù bǎ zìxíngchē fàng zài wàimiàn le.', ['jiù', 'cái', 'dōu']],
      ['___知道会下雨，我就带伞了。', ['早', '才', '先'], 'Had I known it would rain, I would have brought an umbrella.', '___ zhīdào huì xià yǔ, wǒ jiù dài sǎn le.', ['zǎo', 'cái', 'xiān']],
      ['早知道他不来，我就不等___。', ['了', '过', '着'], 'Had I known he would not come, I would not have waited.', 'Zǎo zhīdào tā bù lái, wǒ jiù bù děng ___.', ['le', 'guo', 'zhe']],
      ['早知道这么贵，我就不___了。', ['买', '买过', '在买'], 'Had I known it was so expensive, I would not have bought it.', 'Zǎo zhīdào zhème guì, wǒ jiù bù ___ le.', ['mǎi', 'mǎiguo', 'zài mǎi']],
      ['早知道考试这么难，我___多复习了。', ['就', '也', '还'], 'Had I known the exam was so hard, I would have revised more.', 'Zǎo zhīdào kǎoshì zhème nán, wǒ ___ duō fùxí le.', ['jiù', 'yě', 'hái']],
    ] },
  { id: 'zhiyao', t: 'As long as and only if: 只要 and 只有', lv: 'B2',
    body: `<p><b>只要……就……</b> = as long as … then …: one condition is enough. <b>只要你努力，就能学会。</b></p>
<p><b>只有……才……</b> = only if … then …: the condition is the only way. <b>只有改变习惯，才能解决问题。</b> Do not mix the pairs: <b>只要</b> goes with <b>就</b>, <b>只有</b> with <b>才</b>.</p>`,
    d: [
      ['只要大家都节约用电，___能减少污染。', ['就', '才', '都'], 'As long as everyone saves electricity, we can reduce pollution.', 'Zhǐyào dàjiā dōu jiéyuē yòngdiàn, ___ néng jiǎnshǎo wūrǎn.', ['jiù', 'cái', 'dōu']],
      ['只有改变习惯，___能解决问题。', ['才', '就', '也'], 'Only by changing our habits can we solve the problem.', 'Zhǐyǒu gǎibiàn xíguàn, ___ néng jiějué wèntí.', ['cái', 'jiù', 'yě']],
      ['___你努力，就能学会。', ['只要', '只有', '虽然'], 'As long as you work hard, you can learn it.', '___ nǐ nǔlì, jiù néng xuéhuì.', ['zhǐyào', 'zhǐyǒu', 'suīrán']],
      ['___多练习，才能说得流利。', ['只有', '只要', '因为'], 'Only by practising a lot can you speak fluently.', '___ duō liànxí, cái néng shuō de liúlì.', ['zhǐyǒu', 'zhǐyào', 'yīnwèi']],
      ['只要不下雨，我们___去爬山。', ['就', '才', '还'], 'As long as it does not rain, we will go hiking.', 'Zhǐyào bú xià yǔ, wǒmen ___ qù páshān.', ['jiù', 'cái', 'hái']],
    ] },
  { id: 'jinguan', t: 'Although and no matter: 尽管, 不管', lv: 'B2',
    body: `<p><b>尽管……但是……</b> = although …, (still) …: more formal than <b>虽然</b>. <b>尽管他很有钱，但是生活很简单。</b></p>
<p><b>不管</b> + question word or choice + <b>都</b> = no matter …: <b>不管去哪儿，我都想你。</b> = wherever I go, I miss you.</p>`,
    d: [
      ['___他很有钱，但是生活很简单。', ['尽管', '不管', '只要'], 'Although he is very rich, he lives very simply.', '___ tā hěn yǒuqián, dànshì shēnghuó hěn jiǎndān.', ['jǐnguǎn', 'bùguǎn', 'zhǐyào']],
      ['不管去哪儿，家乡___只有一个。', ['都', '就', '才'], 'Wherever you go, you only have one hometown.', 'Bùguǎn qù nǎr, jiāxiāng ___ zhǐyǒu yí ge.', ['dōu', 'jiù', 'cái']],
      ['___天气怎么样，他每天都跑步。', ['不管', '尽管', '虽然'], 'Whatever the weather, he runs every day.', '___ tiānqì zěnmeyàng, tā měi tiān dōu pǎobù.', ['bùguǎn', 'jǐnguǎn', 'suīrán']],
      ['尽管很累，她___去上课了。', ['还是', '就是', '不是'], 'Although she was very tired, she still went to class.', 'Jǐnguǎn hěn lèi, tā ___ qù shàngkè le.', ['háishi', 'jiùshì', 'bú shì']],
      ['不管你说什么，我___不同意。', ['都', '才', '就'], 'Whatever you say, I do not agree.', 'Bùguǎn nǐ shuō shénme, wǒ ___ bù tóngyì.', ['dōu', 'cái', 'jiù']],
    ] },
);

G.fr.topics.push(
  { id: 'gerondif', t: 'While doing: the gérondif', lv: 'B2',
    body: `<p><b>en</b> + present participle = while / by doing. Take the <b>nous</b> form, drop <b>-ons</b>, add <b>-ant</b>: <b>nous marchons → en marchant</b>, <b>nous finissons → en finissant</b>.</p>
<p>Three are irregular: <b>être → en étant</b>, <b>avoir → en ayant</b>, <b>savoir → en sachant</b>.</p>`,
    d: [
      ["J'ai beaucoup appris en ___ sur ce projet.", ['travaillant', 'travaillé', 'travaille'], 'I learned a lot while working on this project.'],
      ['En ___ une demi-heure par jour, je me sens mieux.', ['marchant', 'marché', 'marche'], 'By walking half an hour a day, I feel better.'],
      ["Elle écoute de la musique en ___.", ['lisant', 'lire', 'lit'], 'She listens to music while reading.'],
      ['En ___ patient, tu réussiras.', ['étant', 'été', 'être'], 'By being patient, you will succeed.'],
      ['On peut faire des économies en ___ les appareils.', ['éteignant', 'éteindre', 'éteint'], 'You can save money by switching off appliances.'],
    ] },
  { id: 'condpast', t: 'If I had known: si + plus-que-parfait', lv: 'B2',
    body: `<p>For an unreal past: <b>si</b> + plus-que-parfait (imparfait of <b>avoir</b>/<b>être</b> + participle), then the past conditional (conditional of <b>avoir</b>/<b>être</b> + participle).</p>
<p><b>Si j'avais su, je ne serais pas venu.</b> = If I had known, I would not have come. <b>Si tu étais parti plus tôt, tu aurais eu le train.</b></p>`,
    d: [
      ["Si j'avais su, je n'___ pas laissé mon vélo dehors.", ['aurais', 'avais', 'aurai'], 'If I had known, I would not have left my bike outside.'],
      ['Si tu ___ parti plus tôt, tu aurais eu le train.', ['étais', 'serais', 'es'], 'If you had left earlier, you would have caught the train.'],
      ["Si nous ___ réservé, nous aurions eu une table.", ['avions', 'aurions', 'avons'], 'If we had booked, we would have had a table.'],
      ['Si elle avait étudié, elle ___ réussi.', ['aurait', 'avait', 'aura'], 'If she had studied, she would have passed.'],
      ["Si j'avais eu le temps, je ___ venu.", ['serais', 'étais', 'suis'], 'If I had had the time, I would have come.'],
    ] },
  { id: 'subjconj', t: 'Bien que, pour que, à condition que', lv: 'B2',
    body: `<p>Some conjunctions always take the subjunctive: <b>bien que</b> (although), <b>pour que</b> (so that), <b>à condition que</b> (provided that), <b>avant que</b> (before), <b>à moins que</b> (unless).</p>
<p><b>même si</b>, <b>parce que</b> and <b>après que</b> take the ordinary indicative: <b>Bien qu'il soit riche …</b> but <b>Même s'il est riche …</b></p>`,
    d: [
      ["Bien qu'il ___ riche, il vit simplement.", ['soit', 'est', 'sera'], 'Although he is rich, he lives simply.'],
      ["Je soutiendrai le projet, à condition qu'il ___ durable.", ['soit', 'est', 'était'], 'I will support the project, provided that it is sustainable.'],
      ["Je t'explique pour que tu ___.", ['comprennes', 'comprends', 'comprendras'], 'I am explaining so that you understand.'],
      ["Même s'il ___ riche, il vit simplement.", ['est', 'soit', 'serait'], 'Even if he is rich, he lives simply.'],
      ["Rentrons avant qu'il ne ___ nuit.", ['fasse', 'fait', 'fera'], 'Let us go home before it gets dark.'],
    ] },
);
})();
