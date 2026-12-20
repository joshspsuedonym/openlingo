// OpenLingo grammar, part 2: A2 and B1 topics with drills. Same formats as grammar.js; loads after it.
// Topic ids never change: progress refers to them.
(() => {
const G = window.OL_GRAMMAR;

G.sr.topics.push(
  { id: 'dat', t: 'Dative: to and for someone', lv: 'A2',
    body: `<p>The dative answers “to whom?” or “for whom?”. Masculine and neuter nouns end in <b>-у</b>: <b>брату</b>, <b>детету</b>. Feminine nouns end in <b>-и</b>: <b>сестри</b>, <b>мајци</b>.</p>
<p>Short pronouns: <b>ми, ти, му, јој, нам, вам, им</b>. They also make feelings: <b>Хладно ми је</b> = I am cold, <b>Свиђа ми се</b> = I like it.</p>`,
    d: [
      ['Дајем књигу ___.', ['брату', 'брат', 'брата'], 'I am giving the book to my brother.'],
      ['Купила сам поклон ___.', ['сестри', 'сестра', 'сестру'], 'I bought a present for my sister.'],
      ['Хладно ___ је.', ['ми', 'мене', 'ја'], 'I am cold.'],
      ['Шта ___ се свиђа?', ['ти', 'те', 'тебе'], 'What do you like?'],
      ['Пишем писмо ___.', ['мајци', 'мајка', 'мајку'], 'I am writing a letter to my mother.'],
    ] },
  { id: 'instr', t: 'Instrumental: with and by', lv: 'A2',
    body: `<p>The instrumental says “with” (after <b>са</b>) and “by means of” (no preposition). Masculine and neuter nouns end in <b>-ом</b> or <b>-ем</b>: <b>са братом</b>, <b>возом</b>, <b>са млеком</b>. Feminine nouns end in <b>-ом</b>: <b>са мамом</b>, <b>оловком</b>.</p>`,
    d: [
      ['Путујем ___.', ['возом', 'воз', 'возу'], 'I travel by train.'],
      ['Идем у биоскоп са ___.', ['другом', 'друг', 'друга'], 'I am going to the cinema with a friend.'],
      ['Пијем кафу са ___.', ['млеком', 'млеко', 'млека'], 'I drink coffee with milk.'],
      ['Разговарам са ___.', ['мамом', 'мама', 'маму'], 'I am talking with my mum.'],
      ['Пишем ___.', ['оловком', 'оловка', 'оловку'], 'I am writing with a pencil.'],
    ] },
  { id: 'aspect', t: 'Aspect: doing or done', lv: 'A2',
    body: `<p>Most verbs come in pairs. The <b>imperfective</b> (<b>читати</b>) is for a process or a habit; the <b>perfective</b> (<b>прочитати</b>) is for one finished action with a result.</p>
<p><b>Сваки дан читам новине</b> (habit), <b>Јуче сам прочитао целу књигу</b> (finished). After <b>да</b> and <b>када</b>, the perfective present often looks to the future: <b>Морам да напишем писмо.</b></p>`,
    d: [
      ['Јуче сам ___ целу књигу.', ['прочитао', 'читао', 'читам'], 'Yesterday I read the whole book.'],
      ['Сваки дан ___ новине.', ['читам', 'прочитам', 'прочитао'], 'I read the newspaper every day.'],
      ['Када ___ домаћи, идем напоље.', ['завршим', 'завршавам', 'завршио'], 'When I finish my homework, I go out.'],
      ['Цело вече смо ___ телевизију.', ['гледали', 'погледали', 'гледамо'], 'We watched television all evening.'],
      ['Морам да ___ писмо до сутра.', ['напишем', 'пишем', 'написао'], 'I have to write the letter by tomorrow.'],
    ] },
  { id: 'comp', t: 'Comparing: већи, бољи, најбољи', lv: 'A2',
    body: `<p>Comparatives often end in <b>-ији</b> or <b>-ји</b>: <b>старији</b>, <b>већи</b>, <b>бољи</b>, <b>гори</b>. “Than” is <b>од</b> + genitive (<b>од мене</b>) or <b>него</b> + the same case (<b>него оно</b>).</p>
<p>Put <b>нај-</b> in front for “the most”: <b>најбољи</b>, <b>највећи</b>.</p>`,
    d: [
      ['Београд је ___ од Новог Сада.', ['већи', 'велики', 'највећи'], 'Belgrade is bigger than Novi Sad.'],
      ['Ово вино је ___ него оно.', ['боље', 'добро', 'најбоље'], 'This wine is better than that one.'],
      ['Он је ___ од мене.', ['старији', 'стар', 'најстарији'], 'He is older than me.'],
      ['То је ___ ресторан у граду.', ['најбољи', 'бољи', 'добар'], 'That is the best restaurant in town.'],
      ['Мој брат је виши ___ мене.', ['од', 'него', 'са'], 'My brother is taller than me.'],
    ] },
  { id: 'imp', t: 'Commands: читај, дођите, немој', lv: 'A2',
    body: `<p>The command form usually ends in <b>-ј</b> or <b>-и</b> for one friend and <b>-јте</b> or <b>-ите</b> for several people or to be polite: <b>читај / читајте</b>, <b>седи / седите</b>, <b>помози / помозите</b>.</p>
<p>“Don’t” is <b>немој</b> (<b>немојте</b>) + <b>да</b> + present: <b>Немој да касниш!</b> “Let’s” is <b>хајде да</b> + the <b>ми</b> form: <b>Хајде да идемо!</b></p>`,
    d: [
      ['___ ми, молим те!', ['Помози', 'Помоћи', 'Помажем'], 'Help me, please!'],
      ['___ овде, молим вас.', ['Седите', 'Седи', 'Седети'], 'Sit here, please. (polite)'],
      ['Немој да ___!', ['касниш', 'каснити', 'касни'], 'Do not be late!'],
      ['___ мало спорије, молим вас.', ['Говорите', 'Говори', 'Говорити'], 'Speak a little more slowly, please. (polite)'],
      ['Хајде да ___ у парк!', ['идемо', 'идите', 'ићи'], 'Let us go to the park!'],
    ] },
  { id: 'cond', t: 'Would: бих, би, бисмо', lv: 'B1',
    body: `<p>The conditional is a form of <b>бити</b> plus the past form of the verb: <b>бих, би, би, бисмо, бисте, би</b>. <b>Волео бих да путујем</b> = I would like to travel. <b>Да ли бисте могли …?</b> = Could you …?</p>
<p>For an unreal “if”, use <b>да</b> + present, then the conditional: <b>Да имам новца, купио бих кућу.</b></p>`,
    d: [
      ['Ја ___ волео да путујем.', ['бих', 'би', 'бисмо'], 'I would like to travel.'],
      ['Да ли ___ могли да ми помогнете?', ['бисте', 'бих', 'бисмо'], 'Could you help me? (polite)'],
      ['Ми ___ дошли, али немамо времена.', ['бисмо', 'бисте', 'бих'], 'We would come, but we do not have time.'],
      ['Да имам новца, ___ кућу.', ['купио бих', 'купим', 'купићу'], 'If I had money, I would buy a house.'],
      ['Шта ___ ти урадио?', ['би', 'бих', 'бисте'], 'What would you do?'],
    ] },
  { id: 'rel', t: 'Who, which, that: који', lv: 'B1',
    body: `<p><b>који</b> joins two sentences. It takes the gender and number of the noun it refers to, and the case of its own role: <b>човек који ради</b>, <b>жена која живи</b>, <b>књига коју читам</b>, <b>град у којем живим</b>.</p>`,
    d: [
      ['Ово је човек ___ ради са мном.', ['који', 'која', 'које'], 'This is the man who works with me.'],
      ['Видела сам жену ___ живи поред нас.', ['која', 'који', 'које'], 'I saw the woman who lives next to us.'],
      ['Купио сам књигу ___ си ми препоручио.', ['коју', 'која', 'који'], 'I bought the book you recommended to me.'],
      ['Град у ___ живим је мали.', ['којем', 'који', 'коју'], 'The town I live in is small.'],
      ['Деца ___ се играју су моја.', ['која', 'који', 'коју'], 'The children who are playing are mine.'],
    ] },
  { id: 'rep', t: 'Reported speech: рекао је да', lv: 'B1',
    body: `<p>Report statements with <b>да</b> and yes-or-no questions with <b>да ли</b>. Serbian keeps the tense the speaker used: <b>„Доћи ћу.“ → Рекао је да ће доћи.</b> <b>„Где живиш?“ → Питао сам га где живи.</b></p>`,
    d: [
      ['Рекао је ___ ће доћи.', ['да', 'што', 'ако'], 'He said that he would come.'],
      ['Питала ме је ___ имам времена.', ['да ли', 'да', 'што'], 'She asked me if I had time.'],
      ['Рекла је да ___ уморна.', ['је', 'била', 'буде'], 'She said that she was tired.'],
      ['Питао сам га где ___.', ['живи', 'живео', 'живети'], 'I asked him where he lived.'],
      ['Обећао је да ___ позвати.', ['ће', 'би', 'је'], 'He promised that he would call.'],
    ] },
);

G.ru.topics.push(
  { id: 'dat', t: 'Dative: to and for someone', lv: 'A2',
    body: `<p>The dative answers “to whom?”. Masculine nouns add <b>-у</b>: <b>брату</b>, <b>другу</b>. Most feminine nouns end in <b>-е</b>: <b>маме</b>, <b>сестре</b>.</p>
<p>Pronouns: <b>мне, тебе, ему, ей, нам, вам, им</b>. The dative also says how someone feels: <b>Мне холодно</b>, <b>Сколько тебе лет?</b></p>`,
    d: [
      ['Я дарю книгу ___.', ['брату', 'брат', 'брата'], 'I am giving my brother a book.'],
      ['Позвони ___!', ['маме', 'мама', 'маму'], 'Call your mum!'],
      ['___ холодно.', ['Мне', 'Я', 'Меня'], 'I am cold.'],
      ['Сколько ___ лет?', ['тебе', 'ты', 'тебя'], 'How old are you?'],
      ['Я пишу письмо ___.', ['другу', 'друг', 'друга'], 'I am writing a letter to a friend.'],
    ] },
  { id: 'instr', t: 'Instrumental: with, by and as', lv: 'A2',
    body: `<p>The instrumental says “with” (after <b>с</b>), “by means of” and “as”. Masculine and neuter nouns end in <b>-ом</b> or <b>-ем</b>: <b>с молоком</b>, <b>врачом</b>. Feminine nouns end in <b>-ой</b> or <b>-ей</b>: <b>с собакой</b>, <b>ручкой</b>.</p>
<p>Some verbs always take it: <b>работать врачом</b>, <b>заниматься спортом</b>.</p>`,
    d: [
      ['Я пью кофе с ___.', ['молоком', 'молоко', 'молока'], 'I drink coffee with milk.'],
      ['Он работает ___.', ['врачом', 'врач', 'врача'], 'He works as a doctor.'],
      ['Мы гуляем с ___.', ['собакой', 'собака', 'собаку'], 'We are walking with the dog.'],
      ['Я пишу ___.', ['ручкой', 'ручка', 'ручку'], 'I am writing with a pen.'],
      ['Она занимается ___.', ['спортом', 'спорт', 'спорта'], 'She does sport.'],
    ] },
  { id: 'aspect', t: 'Aspect: process or result', lv: 'A2',
    body: `<p>The <b>imperfective</b> (<b>читать</b>) describes a process, a habit or how long something went on. The <b>perfective</b> (<b>прочитать</b>) describes one finished action and its result.</p>
<p>The perfective has no present tense: its present forms mean the future. <b>Я позвоню</b> = I will call.</p>`,
    d: [
      ['Вчера я ___ всю книгу.', ['прочитал', 'читал', 'читаю'], 'Yesterday I read the whole book.'],
      ['Каждый день я ___ газету.', ['читаю', 'прочитаю', 'прочитал'], 'I read the newspaper every day.'],
      ['Весь вечер мы ___ телевизор.', ['смотрели', 'посмотрели', 'смотрим'], 'We watched TV all evening.'],
      ['Завтра я ___ тебе.', ['позвоню', 'звоню', 'звонил'], 'I will call you tomorrow.'],
      ['Я уже ___ ужин, иди есть!', ['приготовила', 'готовила', 'готовлю'], 'I have already made dinner, come and eat!'],
    ] },
  { id: 'comp', t: 'Comparing: больше, лучше, самый', lv: 'A2',
    body: `<p>Short comparatives end in <b>-ее</b> (<b>быстрее</b>, <b>интереснее</b>), with some irregular ones: <b>больше</b>, <b>меньше</b>, <b>лучше</b>, <b>хуже</b>, <b>старше</b>. “Than” is <b>чем</b>, or just the genitive: <b>старше меня</b>.</p>
<p>“The most” is <b>самый</b>, which agrees like an adjective: <b>самый красивый город</b>.</p>`,
    d: [
      ['Москва ___ Петербурга.', ['больше', 'большая', 'самая большая'], 'Moscow is bigger than St Petersburg.'],
      ['Этот ресторан ___, чем тот.', ['лучше', 'хороший', 'хорошее'], 'This restaurant is better than that one.'],
      ['Он старше ___.', ['меня', 'я', 'мне'], 'He is older than me.'],
      ['Это ___ красивый город в мире.', ['самый', 'самая', 'самое'], 'This is the most beautiful city in the world.'],
      ['Поезд идёт быстрее, ___ автобус.', ['чем', 'как', 'что'], 'The train goes faster than the bus.'],
    ] },
  { id: 'imp', t: 'Commands: говори, говорите, давай', lv: 'A2',
    body: `<p>The command form ends in <b>-й</b> or <b>-и</b> for one friend and adds <b>-те</b> for several people or to be polite: <b>читай / читайте</b>, <b>говори / говорите</b>, <b>помоги / помогите</b>.</p>
<p>With <b>не</b>, use the imperfective: <b>Не волнуйся!</b> “Let’s” is <b>давай</b> (<b>давайте</b>) + the <b>мы</b> form: <b>Давай пойдём!</b></p>`,
    d: [
      ['___, пожалуйста, медленнее.', ['Говорите', 'Говорить', 'Говорят'], 'Please speak more slowly. (polite)'],
      ['___ сюда!', ['Иди', 'Идти', 'Идёт'], 'Come here!'],
      ['Не ___!', ['волнуйся', 'волноваться', 'волнуется'], 'Do not worry!'],
      ['___ мне, пожалуйста.', ['Помогите', 'Помочь', 'Помогают'], 'Help me, please. (polite)'],
      ['Давай ___ в кино!', ['пойдём', 'пойти', 'идёте'], 'Let us go to the cinema!'],
    ] },
  { id: 'cond', t: 'Would: the past tense + бы', lv: 'B1',
    body: `<p>Russian makes the conditional with the past tense and <b>бы</b>, which never changes: <b>я бы хотел</b> (I would like), <b>она бы купила</b> (she would buy).</p>
<p>For an unreal “if”, both halves take <b>бы</b>: <b>Если бы у меня были деньги, я бы купил машину.</b> <b>Не могли бы вы …?</b> = Could you …?</p>`,
    d: [
      ['Я ___ хотел поехать в Италию.', ['бы', 'был', 'будет'], 'I would like to go to Italy.'],
      ['Если бы у меня были деньги, я бы ___ машину.', ['купил', 'куплю', 'покупаю'], 'If I had money, I would buy a car.'],
      ['Что бы ты ___ на моём месте?', ['сделал', 'сделаешь', 'делаешь'], 'What would you do in my place?'],
      ['___ бы я знал!', ['Если', 'Когда', 'Чтобы'], 'If only I knew!'],
      ['Не могли ___ вы мне помочь?', ['бы', 'был', 'будет'], 'Could you help me?'],
    ] },
  { id: 'rel', t: 'Who, which, that: который', lv: 'B1',
    body: `<p><b>который</b> joins two sentences. Its gender and number come from the noun it refers to, its case from its role in the new clause: <b>человек, который работает</b>; <b>книга, которую я читаю</b>; <b>город, в котором я живу</b>.</p>`,
    d: [
      ['Это человек, ___ работает со мной.', ['который', 'которая', 'которое'], 'This is the man who works with me.'],
      ['Я видел женщину, ___ живёт рядом.', ['которая', 'который', 'которую'], 'I saw the woman who lives nearby.'],
      ['Я купил книгу, ___ ты мне посоветовал.', ['которую', 'которая', 'который'], 'I bought the book you recommended to me.'],
      ['Город, в ___ я живу, маленький.', ['котором', 'который', 'которой'], 'The town I live in is small.'],
      ['Друзья, ___ мы ждали, пришли.', ['которых', 'которые', 'которым'], 'The friends we were waiting for have arrived.'],
    ] },
  { id: 'rep', t: 'Reported speech: что, ли, чтобы', lv: 'B1',
    body: `<p>Report statements with <b>что</b> and keep the speaker’s tense: <b>«Я приду».</b> → <b>Он сказал, что придёт.</b> Yes-or-no questions use <b>ли</b> after the key word: <b>Она спросила, есть ли у меня время.</b> Requests use <b>чтобы</b> + past: <b>Мама просит, чтобы я позвонил.</b></p>`,
    d: [
      ['Он сказал, ___ придёт.', ['что', 'чтобы', 'ли'], 'He said that he would come.'],
      ['Она спросила, есть ___ у меня время.', ['ли', 'что', 'бы'], 'She asked if I had time.'],
      ['Он спросил, где я ___.', ['живу', 'жил', 'жить'], 'He asked where I lived.'],
      ['Мама просит, ___ я позвонил.', ['чтобы', 'что', 'ли'], 'Mum is asking me to call.'],
      ['Он обещал, что ___.', ['позвонит', 'позвонил бы', 'звонить'], 'He promised that he would call.'],
    ] },
);

G.zh.topics.push(
  { id: 'guo', t: 'Have you ever: 过', lv: 'A2',
    body: `<p><b>过</b> after a verb means you have done it at some time in the past: <b>我去过中国。</b> = I have been to China. The negative is <b>没</b> + verb + <b>过</b>: <b>我没去过日本。</b></p>`,
    d: [
      ['我去___中国。', ['过', '了', '的'], 'I have been to China.', 'Wǒ qù ___ Zhōngguó.', ['guo', 'le', 'de']],
      ['你吃___北京烤鸭吗？', ['过', '着', '在'], 'Have you ever eaten Peking duck?', 'Nǐ chī ___ Běijīng kǎoyā ma?', ['guo', 'zhe', 'zài']],
      ['我___去过日本。', ['没', '不', '别'], 'I have never been to Japan.', 'Wǒ ___ qù guo Rìběn.', ['méi', 'bù', 'bié']],
      ['他学过中文___？', ['吗', '呢', '吧'], 'Has he studied Chinese?', 'Tā xué guo Zhōngwén ___?', ['ma', 'ne', 'ba']],
      ['这个电影我看___两次。', ['过', '着', '在'], 'I have seen this film twice.', 'Zhège diànyǐng wǒ kàn ___ liǎng cì.', ['guo', 'zhe', 'zài']],
    ] },
  { id: 'ba', t: 'Doing something to it: 把', lv: 'A2',
    body: `<p><b>把</b> moves the object in front of the verb when something happens to it: subject + <b>把</b> + object + verb + result. <b>请把门关上。</b> = Please close the door. The verb never stands alone: it needs a result such as <b>完</b>, <b>在……</b> or <b>了</b>.</p>
<p>Negatives go before <b>把</b>: <b>我没把手机带来。</b></p>`,
    d: [
      ['请___门关上。', ['把', '被', '比'], 'Please close the door.', 'Qǐng ___ mén guānshang.', ['bǎ', 'bèi', 'bǐ']],
      ['我把作业___了。', ['做完', '做', '完做'], 'I have finished my homework.', 'Wǒ bǎ zuòyè ___ le.', ['zuòwán', 'zuò', 'wán zuò']],
      ['他把钥匙___家里了。', ['忘在', '忘', '在忘'], 'He left the keys at home.', 'Tā bǎ yàoshi ___ jiā li le.', ['wàng zài', 'wàng', 'zài wàng']],
      ['你___书放在桌子上吧。', ['把', '被', '给'], 'Put the book on the table.', 'Nǐ ___ shū fàng zài zhuōzi shang ba.', ['bǎ', 'bèi', 'gěi']],
      ['我___把手机带来。', ['没', '不', '别'], 'I did not bring my phone.', 'Wǒ ___ bǎ shǒujī dài lái.', ['méi', 'bù', 'bié']],
    ] },
  { id: 'shide', t: 'When, where, how: 是……的', lv: 'A2',
    body: `<p>For something that already happened, <b>是……的</b> puts the spotlight on a detail: when, where, how or with whom. <b>是</b> goes before the detail and <b>的</b> at the end: <b>我是坐飞机来的。</b> = I came by plane.</p>`,
    d: [
      ['你是什么时候来___？', ['的', '了', '过'], 'When did you come?', 'Nǐ shì shénme shíhou lái ___?', ['de', 'le', 'guo']],
      ['我___坐飞机来的。', ['是', '在', '有'], 'I came by plane.', 'Wǒ ___ zuò fēijī lái de.', ['shì', 'zài', 'yǒu']],
      ['他是在北京出生___。', ['的', '了', '过'], 'He was born in Beijing.', 'Tā shì zài Běijīng chūshēng ___.', ['de', 'le', 'guo']],
      ['我们是在大学___的。', ['认识', '认识了', '认识过'], 'We met at university.', 'Wǒmen shì zài dàxué ___ de.', ['rènshi', 'rènshi le', 'rènshi guo']],
      ['你是跟谁一起___的？', ['去', '去了', '去过'], 'Who did you go with?', 'Nǐ shì gēn shéi yìqǐ ___ de?', ['qù', 'qù le', 'qù guo']],
    ] },
  { id: 'yinwei', t: 'Because, so, although', lv: 'A2',
    body: `<p>Chinese links clauses in pairs: <b>因为……所以……</b> (because … so …), <b>虽然……但是……</b> (although … but …), <b>如果……就……</b> (if … then …). Unlike English, both halves get their word.</p>`,
    d: [
      ['___下雨，所以我们不去了。', ['因为', '虽然', '如果'], 'Because it is raining, we are not going.', '___ xiàyǔ, suǒyǐ wǒmen bú qù le.', ['yīnwèi', 'suīrán', 'rúguǒ']],
      ['因为他病了，___没来上班。', ['所以', '但是', '而且'], 'Because he is ill, he did not come to work.', 'Yīnwèi tā bìng le, ___ méi lái shàngbān.', ['suǒyǐ', 'dànshì', 'érqiě']],
      ['___很贵，但是很好吃。', ['虽然', '因为', '所以'], 'Although it is expensive, it is very tasty.', '___ hěn guì, dànshì hěn hǎochī.', ['suīrán', 'yīnwèi', 'suǒyǐ']],
      ['如果明天下雨，我们___不去公园。', ['就', '才', '也'], 'If it rains tomorrow, we will not go to the park.', 'Rúguǒ míngtiān xiàyǔ, wǒmen ___ bú qù gōngyuán.', ['jiù', 'cái', 'yě']],
      ['你为什么学中文？___我想去中国工作。', ['因为', '所以', '虽然'], 'Why are you learning Chinese? Because I want to work in China.', 'Nǐ wèishénme xué Zhōngwén? ___ wǒ xiǎng qù Zhōngguó gōngzuò.', ['yīnwèi', 'suǒyǐ', 'suīrán']],
    ] },
  { id: 'dec', t: 'How well: 得', lv: 'A2',
    body: `<p>To say how well something is done, put <b>得</b> after the verb and then the description: <b>她跑得很快。</b> = She runs fast. If the verb has an object, say the verb twice: <b>他说中文说得很好。</b></p>`,
    d: [
      ['她跑得___快。', ['很', '得', '了'], 'She runs very fast.', 'Tā pǎo de ___ kuài.', ['hěn', 'de', 'le']],
      ['你唱得真___！', ['好', '好的', '很好的'], 'You sing really well!', 'Nǐ chàng de zhēn ___!', ['hǎo', 'hǎo de', 'hěn hǎo de']],
      ['他说中文说___很好。', ['得', '很', '了'], 'He speaks Chinese very well.', 'Tā shuō Zhōngwén shuō ___ hěn hǎo.', ['de', 'hěn', 'le']],
      ['他写汉字写得不___。', ['好', '得', '很'], 'He does not write characters well.', 'Tā xiě Hànzì xiě de bù ___.', ['hǎo', 'de', 'hěn']],
      ['我起得___早。', ['很', '得', '了'], 'I get up very early.', 'Wǒ qǐ de ___ zǎo.', ['hěn', 'de', 'le']],
    ] },
  { id: 'bei', t: 'Things done to you: 被', lv: 'B1',
    body: `<p><b>被</b> makes a passive: the thing affected comes first, then <b>被</b>, the doer (which can be left out), and the verb with a result. It is used mostly for unwelcome events: <b>我的自行车被偷了。</b> = My bike was stolen.</p>`,
    d: [
      ['我的自行车___偷了。', ['被', '把', '比'], 'My bike was stolen.', 'Wǒ de zìxíngchē ___ tōu le.', ['bèi', 'bǎ', 'bǐ']],
      ['蛋糕被弟弟___了。', ['吃完', '吃', '在吃'], 'The cake was eaten up by my little brother.', 'Dàngāo bèi dìdi ___ le.', ['chīwán', 'chī', 'zài chī']],
      ['他被罚款___。', ['了', '过', '着'], 'He was fined.', 'Tā bèi fákuǎn ___.', ['le', 'guo', 'zhe']],
      ['手机___我弄坏了。', ['被', '把', '比'], 'The phone was broken by me.', 'Shǒujī ___ wǒ nònghuài le.', ['bèi', 'bǎ', 'bǐ']],
      ['我的钱包___人偷了。', ['被', '给我', '比'], 'My wallet was stolen by someone.', 'Wǒ de qiánbāo ___ rén tōu le.', ['bèi', 'gěi wǒ', 'bǐ']],
    ] },
  { id: 'yaoshi', t: 'If … then: 要是……就……', lv: 'B1',
    body: `<p><b>要是</b> (spoken) or <b>如果</b> starts a condition and <b>就</b> starts the result: <b>要是你有时间，就来我家吧。</b> Chinese uses the same pattern for unreal conditions: <b>要是我是你，我会去。</b> = If I were you, I would go.</p>
<p><b>只要……就……</b> = as long as … then …</p>`,
    d: [
      ['___你有时间，就来我家吧。', ['要是', '因为', '虽然'], 'If you have time, come to my place.', '___ nǐ yǒu shíjiān, jiù lái wǒ jiā ba.', ['yàoshi', 'yīnwèi', 'suīrán']],
      ['要是明天不下雨，我们___去爬山。', ['就', '才', '都'], 'If it does not rain tomorrow, we will go hiking.', 'Yàoshi míngtiān bú xiàyǔ, wǒmen ___ qù páshān.', ['jiù', 'cái', 'dōu']],
      ['___我是你，我会去。', ['要是', '所以', '但是'], 'If I were you, I would go.', '___ wǒ shì nǐ, wǒ huì qù.', ['yàoshi', 'suǒyǐ', 'dànshì']],
      ['只要你努力，___能学好。', ['就', '才', '还'], 'As long as you work hard, you can learn it well.', 'Zhǐyào nǐ nǔlì, ___ néng xuéhǎo.', ['jiù', 'cái', 'hái']],
      ['要是我中了彩票，我___环游世界。', ['会', '过', '了'], 'If I won the lottery, I would travel the world.', 'Yàoshi wǒ zhòngle cǎipiào, wǒ ___ huányóu shìjiè.', ['huì', 'guo', 'le']],
    ] },
  { id: 'yue', t: 'More and more: 越来越', lv: 'B1',
    body: `<p><b>越来越</b> + adjective = more and more: <b>天气越来越冷了。</b> Do not add <b>很</b>. With two clauses, <b>越 A 越 B</b> = the more A, the more B: <b>人越多越好。</b> <b>我越看越喜欢。</b></p>`,
    d: [
      ['天气___冷了。', ['越来越', '越越', '更更'], 'The weather is getting colder and colder.', 'Tiānqì ___ lěng le.', ['yuè lái yuè', 'yuè yuè', 'gèng gèng']],
      ['他的中文越来越___了。', ['好', '很好', '好的'], 'His Chinese is getting better and better.', 'Tā de Zhōngwén yuè lái yuè ___ le.', ['hǎo', 'hěn hǎo', 'hǎo de']],
      ['人越多___好。', ['越', '更', '很'], 'The more people, the better.', 'Rén yuè duō ___ hǎo.', ['yuè', 'gèng', 'hěn']],
      ['我越看___喜欢。', ['越', '很', '就'], 'The more I watch it, the more I like it.', 'Wǒ yuè kàn ___ xǐhuan.', ['yuè', 'hěn', 'jiù']],
      ['房租越来越___。', ['贵', '很贵', '太贵'], 'Rent is getting more and more expensive.', 'Fángzū yuè lái yuè ___.', ['guì', 'hěn guì', 'tài guì']],
    ] },
);

G.fr.topics.push(
  { id: 'imparf', t: 'Imparfait or passé composé', lv: 'A2',
    body: `<p>The <b>imparfait</b> describes the background, habits and how things were: <b>il pleuvait</b>, <b>nous allions à la mer</b>. Take the <b>nous</b> form of the present, drop <b>-ons</b> and add <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p>
<p>The <b>passé composé</b> tells a single completed event: <b>le téléphone a sonné</b>. Together: <b>Je lisais quand le téléphone a sonné.</b></p>`,
    d: [
      ["Quand j'étais petit, je ___ à la campagne.", ['vivais', 'ai vécu', 'vis'], 'When I was little, I lived in the countryside.'],
      ["Hier, j'___ un film.", ['ai vu', 'voyais', 'vois'], 'Yesterday I saw a film.'],
      ['Il ___ quand je suis sorti.', ['pleuvait', 'a plu', 'pleut'], 'It was raining when I went out.'],
      ['Tous les étés, nous ___ à la mer.', ['allions', 'sommes allés', 'allons'], 'Every summer we used to go to the seaside.'],
      ['Je lisais quand le téléphone ___.', ['a sonné', 'sonnait', 'sonne'], 'I was reading when the phone rang.'],
    ] },
  { id: 'comp', t: 'Comparing: plus, moins, aussi … que', lv: 'A2',
    body: `<p><b>plus … que</b> (more … than), <b>moins … que</b> (less … than), <b>aussi … que</b> (as … as). <b>Paris est plus grand que Lyon.</b></p>
<p>Irregular: <b>bon → meilleur</b> (better, adjective), <b>bien → mieux</b> (better, adverb). The best: <b>le meilleur</b>, <b>le mieux</b>.</p>`,
    d: [
      ['Paris est ___ grand que Lyon.', ['plus', 'très', 'le plus'], 'Paris is bigger than Lyon.'],
      ["Ce vin est ___ que l'autre.", ['meilleur', 'plus bon', 'bon'], 'This wine is better than the other one.'],
      ['Elle chante ___ que moi.', ['mieux', 'meilleur', 'plus bien'], 'She sings better than me.'],
      ["C'est ___ restaurant de la ville.", ['le meilleur', 'meilleur', 'le mieux'], 'It is the best restaurant in town.'],
      ['Il est aussi grand ___ son frère.', ['que', 'comme', 'de'], 'He is as tall as his brother.'],
    ] },
  { id: 'obj', t: 'Object pronouns: le, la, lui, leur', lv: 'A2',
    body: `<p>Direct objects: <b>le</b> (him, it), <b>la</b> (her, it), <b>les</b> (them); <b>l'</b> before a vowel. Indirect objects, after <b>à</b>: <b>lui</b> (to him, to her), <b>leur</b> (to them).</p>
<p>They go before the verb: <b>Je la vois.</b> <b>Je lui écris.</b> In the passé composé, before <b>avoir</b>: <b>Je l'ai appelé.</b></p>`,
    d: [
      ['Tu vois Marie ? Oui, je ___ vois.', ['la', 'lui', 'le'], 'Do you see Marie? Yes, I see her.'],
      ['Tu as appelé Paul ? Oui, je ___ai appelé.', ["l'", 'lui ', 'le '], 'Did you call Paul? Yes, I called him.'],
      ['Je parle à mes parents. Je ___ parle souvent.', ['leur', 'les', 'lui'], 'I talk to my parents. I often talk to them.'],
      ['Tu écris à ta sœur ? Oui, je ___ écris.', ['lui', 'la', 'leur'], 'Are you writing to your sister? Yes, I am writing to her.'],
      ['Ces chaussures ? Je ___ achète.', ['les', 'leur', 'lui'], 'These shoes? I am buying them.'],
    ] },
  { id: 'fut', t: 'The future tense', lv: 'A2',
    body: `<p>Add <b>-ai, -as, -a, -ons, -ez, -ont</b> to the infinitive (drop the final <b>-e</b> of <b>-re</b> verbs): <b>je parlerai</b>, <b>tu réussiras</b>, <b>ils prendront</b>.</p>
<p>Common irregular stems: <b>être → ser-</b>, <b>avoir → aur-</b>, <b>aller → ir-</b>, <b>faire → fer-</b>, <b>voir → verr-</b>, <b>venir → viendr-</b>. After <b>si</b>, use the present: <b>Si tu révises, tu réussiras.</b></p>`,
    d: [
      ['Demain, je ___ mes amis.', ['verrai', 'voirai', 'vois'], 'Tomorrow I will see my friends.'],
      ["L'année prochaine, nous ___ en Espagne.", ['irons', 'allerons', 'allons'], 'Next year we will go to Spain.'],
      ['Si tu révises, tu ___.', ['réussiras', 'réussirais', 'réussis'], 'If you revise, you will pass.'],
      ['Il ___ beau ce week-end.', ['fera', 'faira', 'fait'], 'The weather will be nice this weekend.'],
      ['Vous ___ le temps ?', ['aurez', 'avrez', 'avez'], 'Will you have the time?'],
    ] },
  { id: 'refl', t: 'Reflexive verbs: se lever, se reposer', lv: 'A2',
    body: `<p>Reflexive verbs have a pronoun that matches the subject: <b>je me</b>, <b>tu te</b>, <b>il se</b>, <b>nous nous</b>, <b>vous vous</b>, <b>ils se</b>. <b>Je me lève à sept heures.</b> Before a vowel: <b>m'</b>, <b>t'</b>, <b>s'</b>.</p>
<p>In the passé composé they take <b>être</b>, and the participle agrees: <b>Elle s'est levée tôt.</b></p>`,
    d: [
      ['Je ___ lève à sept heures.', ['me', 'se', 'te'], 'I get up at seven.'],
      ['Nous ___ couchons tard.', ['nous', 'se', 'vous'], 'We go to bed late.'],
      ["Elle s'est ___ tôt.", ['levée', 'levé', 'lever'], 'She got up early.'],
      ['Tu ___appelles comment ?', ["t'", 'te ', 'se '], 'What is your name?'],
      ['Ils se ___ le dimanche.', ['reposent', 'repose', 'reposer'], 'They rest on Sundays.'],
    ] },
  { id: 'cond', t: 'Would: the conditional and si', lv: 'B1',
    body: `<p>The conditional uses the future stem with the imparfait endings: <b>je voudrais</b>, <b>tu pourrais</b>, <b>nous achèterions</b>. It makes requests polite: <b>Pourriez-vous m'aider ?</b></p>
<p>Unreal “if”: <b>si</b> + imparfait, then the conditional. <b>Si j'avais de l'argent, j'achèterais une maison.</b> Never put the conditional right after <b>si</b>.</p>`,
    d: [
      ["Si j'avais de l'argent, j'___ une maison.", ['achèterais', 'achèterai', 'achète'], 'If I had money, I would buy a house.'],
      ['Si tu ___ plus, tu réussirais.', ['travaillais', 'travaillerais', 'travailles'], 'If you worked more, you would succeed.'],
      ['Je ___ venir, mais je suis malade.', ['voudrais', 'voudrai', 'voulais'], 'I would like to come, but I am ill.'],
      ['À ta place, je ___ au médecin.', ['parlerais', 'parlerai', 'parle'], 'If I were you, I would talk to the doctor.'],
      ["___-vous m'aider ?", ['Pourriez', 'Pourrez', 'Pouviez'], 'Could you help me?'],
    ] },
  { id: 'subj', t: 'The subjunctive after il faut que', lv: 'B1',
    body: `<p>After <b>il faut que</b>, <b>je veux que</b>, <b>pour que</b> and expressions of feeling, French uses the subjunctive. Take the <b>ils</b> form of the present, drop <b>-ent</b>, and add <b>-e, -es, -e, -ions, -iez, -ent</b>: <b>ils lisent → qu'il lise</b>.</p>
<p>Irregular: <b>être → que je sois, nous soyons</b>; <b>avoir → que j'aie</b>; <b>faire → que je fasse</b>; <b>venir → que tu viennes</b>.</p>`,
    d: [
      ['Il faut que tu ___ tes devoirs.', ['fasses', 'fais', 'feras'], 'You have to do your homework.'],
      ["Il faut que nous ___ à l'heure.", ['soyons', 'sommes', 'serons'], 'We have to be on time.'],
      ['Je veux que tu ___ avec moi.', ['viennes', 'viens', 'viendras'], 'I want you to come with me.'],
      ["Il faut que j'___ de la patience.", ['aie', 'ai', 'aurai'], 'I need to be patient.'],
      ["Il faut qu'il ___ ce livre.", ['lise', 'lit', 'lira'], 'He has to read this book.'],
    ] },
  { id: 'rel', t: 'Qui, que, dont, où', lv: 'B1',
    body: `<p><b>qui</b> is the subject of the next verb: <b>l'homme qui habite à côté</b>. <b>que</b> is its object: <b>le livre que je lis</b>. <b>dont</b> replaces <b>de</b> + noun: <b>le film dont je t'ai parlé</b> (parler de). <b>où</b> is for places and times: <b>la ville où je suis né</b>.</p>`,
    d: [
      ["C'est l'homme ___ habite à côté.", ['qui', 'que', 'dont'], 'That is the man who lives next door.'],
      ['Le livre ___ je lis est passionnant.', ['que', 'qui', 'dont'], 'The book I am reading is fascinating.'],
      ["C'est la ville ___ je suis né.", ['où', 'que', 'dont'], 'That is the town where I was born.'],
      ["Voici le film ___ je t'ai parlé.", ['dont', 'que', 'où'], 'Here is the film I told you about.'],
      ['La femme ___ tu as vue est ma mère.', ['que', 'qui', 'dont'], 'The woman you saw is my mother.'],
    ] },
);
})();
