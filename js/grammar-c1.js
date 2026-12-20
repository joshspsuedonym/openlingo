// OpenLingo grammar, part 4: C1 and C2 topics with drills. Same formats as grammar.js; loads after grammar-b2.js.
// Topic ids never change: progress refers to them.
(() => {
const G = window.OL_GRAMMAR;

G.sr.topics.push(
  { id: 'aorist', t: 'The aorist in books: рекох, дође', lv: 'C1',
    body: `<p>Stories, chronicles and folk tales tell finished past events in the <b>aorist</b>. It is made from perfective verbs and has no helper verb: <b>рећи → рекох, рече, рекосмо, рекоше</b>; <b>доћи → дођох, дође, дођоше</b>; <b>видети → видех, виде, видеше</b>.</p>
<p>In speech you mostly hear only a few aorists (<b>рекох</b>, <b>одох</b>, <b>видех</b>) used for something that just happened: <b>Одох ја.</b> = I am off.</p>`,
    d: [
      ['Он устаде и ___ ништа.', ['не рече', 'не каже', 'не говори'], 'He stood up and said nothing.'],
      ['Када сунце зађе, они ___ кући.', ['пођоше', 'пођу', 'полазе'], 'When the sun set, they set off for home.'],
      ['Ја ___ и одмах схватих шта се десило.', ['видех', 'видим', 'видео'], 'I saw, and I understood at once what had happened.'],
      ['Касно је, ___ ја кући.', ['одох', 'одем', 'отишао'], 'It is late, I am off home.'],
      ['Ми ___ све што смо могли.', ['урадисмо', 'урадише', 'урадих'], 'We did everything we could.'],
    ] },
  { id: 'pastgerund', t: 'Having done: урадивши, дошавши', lv: 'C1',
    body: `<p>The past verbal adverb means “having done”. Take the past form of a perfective verb and replace <b>-о</b> with <b>-вши</b>: <b>урадио → урадивши</b>, <b>прочитао → прочитавши</b>. Verbs whose past ends in a consonant take <b>-авши</b>: <b>дошао → дошавши</b>, <b>рекао → рекавши</b>.</p>
<p>It belongs to written, formal style. Both actions need the same subject: <b>Завршивши посао, отишао је кући.</b></p>`,
    d: [
      ['___ посао, отишао је кући.', ['Завршивши', 'Завршавајући', 'Завршио'], 'Having finished work, he went home.'],
      ['___ писмо, одмах сам јој одговорила.', ['Прочитавши', 'Читајући', 'Прочитала'], 'Having read the letter, I answered her at once.'],
      ['___ у град, прво је потражио посао.', ['Дошавши', 'Долазећи', 'Дошао'], 'Having arrived in the city, he first looked for work.'],
      ['___ то, изашла је из собе.', ['Рекавши', 'Говорећи', 'Рекла'], 'Having said that, she left the room.'],
      ['___ све могућности, донели смо одлуку.', ['Размотривши', 'Размотрили', 'Размотрити'], 'Having considered all the options, we made a decision.'],
    ] },
  { id: 'makoliko', t: 'No matter how: ма колико, ма ко', lv: 'C1',
    body: `<p><b>ма</b> + question word = “no matter …”: <b>ма ко</b> (whoever), <b>ма шта</b> (whatever), <b>ма где</b> (wherever), <b>ма колико</b> (however much). <b>Ма колико се трудио, није успео.</b></p>
<p>Speech often uses <b>без обзира на то</b> or <b>било ко / било шта</b> instead; <b>ма</b> sounds more literary.</p>`,
    d: [
      ['Ма ___ се трудио, није успео.', ['колико', 'ко', 'где'], 'No matter how hard he tried, he did not succeed.'],
      ['Ма ___ дошао, врата су отворена.', ['ко', 'шта', 'колико'], 'Whoever comes, the door is open.'],
      ['Ма ___ да кажеш, нећу променити мишљење.', ['шта', 'ко', 'где'], 'Whatever you say, I will not change my mind.'],
      ['Ма ___ да живим, увек ћу се враћати овде.', ['где', 'ко', 'шта'], 'Wherever I live, I will always come back here.'],
      ['___ колико скупо било, купићемо га.', ['Ма', 'Иако', 'Пошто'], 'However expensive it is, we will buy it.'],
    ] },
  { id: 'register', t: 'Register: умрети, преминути', lv: 'C2',
    body: `<p>The same idea can sound neutral, formal or slangy. <b>умрети</b> (to die) is neutral, <b>преминути</b> (to pass away) is formal and polite, <b>отегнути папке</b> (to kick the bucket) is slang.</p>
<p>Likewise <b>новац</b> (money, formal), <b>паре</b> (money, everyday), <b>лова</b> (cash, slang); and <b>радити</b> (to work) beside <b>бити запослен</b> (to be employed, official).</p>`,
    d: [
      ['Са тугом јављамо да је наш колега ___ у 82. години.', ['преминуо', 'отегао папке', 'цркао'], 'We announce with sadness that our colleague passed away at the age of 82.'],
      ['Немам ни динара, нула ___!', ['лове', 'новчаних средстава', 'капитала'], 'I have not got a dinar, zero cash!'],
      ['Подносилац захтева мора бити ___.', ['запослен', 'на неком послу', 'у фирми'], 'The applicant must be employed.'],
      ['Ајде да ___ нешто, умирем од глади.', ['клопнемо', 'обедујемо', 'конзумирамо'], 'Let us grab something to eat, I am starving.'],
      ['Министарство је ___ нова средства за школе.', ['одобрило', 'дало лову', 'набацило'], 'The ministry has approved new funds for schools.'],
    ] },
  { id: 'clitics', t: 'Word order of short forms: сам му га', lv: 'C2',
    body: `<p>Short unstressed words come second in the clause, in a fixed order: <b>ли</b> → helper verb (<b>сам, си, смо, сте, су, бих, ћу</b>…) → dative (<b>ми, му, јој</b>) → accusative (<b>га, је, их</b>) → <b>се</b> → <b>је</b> (“is”, always last).</p>
<p><b>Дао сам му га.</b> <b>Јуче сам јој га дао.</b> <b>Да ли си му га дао?</b> <b>Свидела му се.</b> But: <b>Он му га је дао.</b></p>`,
    d: [
      ['Јуче ___ дао.', ['сам му га', 'му сам га', 'га му сам'], 'I gave it to him yesterday.'],
      ['Он ___ дао.', ['му га је', 'је му га', 'га је му'], 'He gave it to him.'],
      ['Да ___ рекла истину?', ['ли си му', 'си ли му', 'му ли си'], 'Did you tell him the truth?'],
      ['Та књига ___ много свидела.', ['ми се', 'се ми', 'ме се'], 'I liked that book a lot.'],
      ['Сутра ___ послати.', ['ћу вам их', 'вам ћу их', 'их ћу вам'], 'I will send them to you tomorrow.'],
    ] },
);

G.ru.topics.push(
  { id: 'particip', t: 'Participles: читающий, прочитавший', lv: 'C1',
    body: `<p>Active participles are adjectives made from verbs, used instead of <b>который</b> in writing. Present: drop <b>-т</b> from the <b>они</b> form and add <b>-щий</b>: <b>читают → читающий</b>, <b>говорят → говорящий</b>. Past: replace <b>-л</b> with <b>-вший</b>: <b>прочитал → прочитавший</b>.</p>
<p><b>студент, читающий книгу</b> = студент, который читает книгу. They agree like adjectives: <b>женщина, работающая в банке</b>.</p>`,
    d: [
      ['Студент, ___ книгу, сидел у окна.', ['читающий', 'читающая', 'читавшая'], 'The student reading a book was sitting by the window.'],
      ['Женщина, ___ в банке, — моя соседка.', ['работающая', 'работающий', 'работающее'], 'The woman working at the bank is my neighbour.'],
      ['Человек, ___ этот роман, получил премию.', ['написавший', 'пишущая', 'написавшая'], 'The man who wrote this novel got a prize.'],
      ['Все ___ на собрание получили документы.', ['пришедшие', 'пришедший', 'приходящая'], 'Everyone who came to the meeting received the documents.'],
      ['Я не знаю людей, ___ по-китайски.', ['говорящих', 'говорящие', 'говорящий'], 'I do not know any people who speak Chinese.'],
    ] },
  { id: 'kakbyni', t: 'No matter how: как бы ни, что бы ни', lv: 'C1',
    body: `<p>Question word + <b>бы ни</b> + past tense = “no matter …”: <b>как бы ни</b> (however), <b>что бы ни</b> (whatever), <b>кто бы ни</b> (whoever), <b>где бы ни</b> (wherever), <b>сколько бы ни</b> (however much).</p>
<p><b>Как бы я ни старался, ничего не получалось.</b> The verb is always past, even for the future: <b>Что бы ты ни сказал, я не передумаю.</b> Do not use <b>не</b> here: it is <b>ни</b>.</p>`,
    d: [
      ['Как бы я ___ старался, ничего не получалось.', ['ни', 'не', 'же'], 'No matter how hard I tried, nothing worked.'],
      ['Что бы ты ни ___, я не передумаю.', ['сказал', 'скажешь', 'говоришь'], 'Whatever you say, I will not change my mind.'],
      ['___ бы ни пришёл, двери открыты.', ['Кто', 'Что', 'Как'], 'Whoever comes, the door is open.'],
      ['Где бы я ни ___, я всегда буду возвращаться сюда.', ['жил', 'живу', 'жить'], 'Wherever I live, I will always come back here.'],
      ['Сколько бы это ни ___, мы это купим.', ['стоило', 'стоит', 'будет стоить'], 'However much it costs, we will buy it.'],
    ] },
  { id: 'particles', t: 'Particles: неужели, разве, ведь, же', lv: 'C1',
    body: `<p>Small words carry attitude. <b>неужели</b> = really? (surprise, often doubt): <b>Неужели ты не знал?</b> <b>разве</b> = surely not? (you expected the opposite): <b>Разве он не приехал?</b></p>
<p><b>ведь</b> = after all, you know (giving a reason both people know): <b>Ведь я тебе говорил!</b> <b>же</b> stresses: <b>Я же сказал!</b> = I did say so!</p>`,
    d: [
      ['___ ты ничего не знал? Я в шоке.', ['Неужели', 'Ведь', 'Же'], 'Did you really know nothing? I am shocked.'],
      ['Не плачь, ___ это не конец света.', ['ведь', 'разве', 'неужели'], 'Do not cry, it is not the end of the world, after all.'],
      ['Я ___ тебе говорил, что так будет!', ['же', 'разве', 'неужели'], 'I did tell you it would turn out like this!'],
      ['___ он не приехал? Я думал, он уже здесь.', ['Разве', 'Ведь', 'Же'], 'Has he not arrived? I thought he was already here.'],
      ['Мы ___ договорились встретиться в шесть!', ['же', 'неужели', 'разве'], 'But we agreed to meet at six!'],
    ] },
  { id: 'register', t: 'Register: умереть, скончаться', lv: 'C2',
    body: `<p>The same idea can sound neutral, official or slangy. <b>умереть</b> (to die) is neutral, <b>скончаться</b> (to pass away) is formal, <b>сыграть в ящик</b> (to kick the bucket) is slang.</p>
<p>Likewise <b>денежные средства</b> (funds, official), <b>деньги</b> (money), <b>бабки</b> (cash, slang); <b>трудоустроен</b> (employed, official) beside <b>работает</b>.</p>`,
    d: [
      ['С прискорбием сообщаем, что наш коллега ___ на 82-м году жизни.', ['скончался', 'сыграл в ящик', 'загнулся'], 'We regret to announce that our colleague passed away in his 82nd year.'],
      ['У меня ни копейки, ноль ___!', ['бабок', 'денежных средств', 'капитала'], 'I have not got a kopeck, zero cash!'],
      ['Заявитель должен быть официально ___.', ['трудоустроен', 'на работе', 'при деле'], 'The applicant must be officially employed.'],
      ['Давай ___ чего-нибудь, я умираю с голоду.', ['перекусим', 'отобедаем', 'употребим пищу'], 'Let us grab something to eat, I am starving.'],
      ['Министерство ___ новые средства для школ.', ['выделило', 'подкинуло бабок', 'отвалило'], 'The ministry has allocated new funds for schools.'],
    ] },
  { id: 'aspectneg', t: 'Aspect after не in commands', lv: 'C2',
    body: `<p>With <b>не</b>, commands normally take the <b>imperfective</b>: <b>Не открывай окно.</b> = Do not open the window. <b>Не звони мне.</b></p>
<p>The <b>perfective</b> after <b>не</b> is a warning against something that could happen by accident: <b>Не упади!</b> = Mind you do not fall! <b>Не забудь ключи!</b> <b>Не опоздай!</b> Also <b>Смотри не простудись.</b></p>`,
    d: [
      ['Пожалуйста, не ___ окно, здесь холодно.', ['открывай', 'открой', 'открыл'], 'Please do not open the window, it is cold here.'],
      ['Осторожно, тут скользко, не ___!', ['упади', 'падай', 'упал'], 'Careful, it is slippery here, mind you do not fall!'],
      ['Не ___ взять паспорт!', ['забудь', 'забывай', 'забыл'], 'Do not forget to take your passport!'],
      ['Не ___ мне больше, я всё решила.', ['звони', 'позвони', 'звонил'], 'Do not call me again, I have made up my mind.'],
      ['Смотри не ___ на поезд!', ['опоздай', 'опаздывай', 'опоздал'], 'Mind you do not miss the train!'],
    ] },
);

G.zh.topics.push(
  { id: 'yuqi', t: 'Rather than: 与其……不如……', lv: 'C1',
    body: `<p><b>与其 A，不如 B</b> = rather than A, (it is better to) B. The speaker prefers B: <b>与其抱怨，不如想办法。</b> = Rather than complain, find a way.</p>
<p><b>宁可 A，也不 B</b> = would rather A than B, even at a cost: <b>我宁可走路，也不坐他的车。</b></p>`,
    d: [
      ['与其抱怨，___想办法。', ['不如', '就是', '而且'], 'Rather than complain, find a way to fix it.', 'Yǔqí bàoyuàn, ___ xiǎng bànfǎ.', ['bùrú', 'jiùshì', 'érqiě']],
      ['___在家等，不如出去找。', ['与其', '只要', '虽然'], 'Rather than wait at home, go out and look.', '___ zài jiā děng, bùrú chūqu zhǎo.', ['yǔqí', 'zhǐyào', 'suīrán']],
      ['我宁可走路，___不坐他的车。', ['也', '就', '才'], 'I would rather walk than ride in his car.', 'Wǒ nìngkě zǒulù, ___ bú zuò tā de chē.', ['yě', 'jiù', 'cái']],
      ['与其花钱买新的，不如把旧的___好。', ['修', '扔', '卖'], 'Rather than spend money on a new one, it is better to repair the old one.', 'Yǔqí huā qián mǎi xīn de, bùrú bǎ jiù de ___ hǎo.', ['xiū', 'rēng', 'mài']],
      ['___输得体面，也不赢得不光彩。', ['宁可', '与其', '不如'], 'Better to lose with dignity than win dishonourably.', '___ shū de tǐmiàn, yě bù yíng de bù guāngcǎi.', ['nìngkě', 'yǔqí', 'bùrú']],
    ] },
  { id: 'yidan', t: 'Once: 一旦……就……', lv: 'C1',
    body: `<p><b>一旦</b> = once / the moment (something happens, often something serious): <b>一旦发现问题，就要马上报告。</b></p>
<p>It is more formal than <b>只要</b> and is common in rules, warnings and news: <b>一旦失去信任，就很难找回来。</b></p>`,
    d: [
      ['___发现问题，就要马上报告。', ['一旦', '与其', '难道'], 'The moment you find a problem, report it at once.', '___ fāxiàn wèntí, jiù yào mǎshàng bàogào.', ['yídàn', 'yǔqí', 'nándào']],
      ['一旦失去信任，___很难找回来。', ['就', '才', '还'], 'Once trust is lost, it is very hard to win back.', 'Yídàn shīqù xìnrèn, ___ hěn nán zhǎo huílai.', ['jiù', 'cái', 'hái']],
      ['一旦合同签了，___不能改了。', ['就', '也', '都'], 'Once the contract is signed, it cannot be changed.', 'Yídàn hétong qiān le, ___ bù néng gǎi le.', ['jiù', 'yě', 'dōu']],
      ['一旦下大雨，这条路就会___。', ['被淹', '被修', '被卖'], 'Once it rains heavily, this road floods.', 'Yídàn xià dàyǔ, zhè tiáo lù jiù huì ___.', ['bèi yān', 'bèi xiū', 'bèi mài']],
      ['一旦养成习惯，就很难___。', ['改掉', '学会', '开始'], 'Once a habit forms, it is very hard to break.', 'Yídàn yǎngchéng xíguàn, jiù hěn nán ___.', ['gǎidiào', 'xuéhuì', 'kāishǐ']],
    ] },
  { id: 'nandao', t: 'Surely not: 难道……吗', lv: 'C1',
    body: `<p><b>难道……吗？</b> turns a statement into a rhetorical question: the speaker means the opposite. <b>难道你不知道吗？</b> = Surely you know? (You must know.)</p>
<p><b>何必</b> = why bother: <b>何必生气呢？</b> <b>岂不是</b> = would that not be (written): <b>那岂不是白跑一趟？</b></p>`,
    d: [
      ['___你不知道吗？大家都知道了。', ['难道', '一旦', '与其'], 'Surely you know? Everyone knows already.', '___ nǐ bù zhīdào ma? Dàjiā dōu zhīdào le.', ['nándào', 'yídàn', 'yǔqí']],
      ['难道这是我的错___？', ['吗', '呢', '吧'], 'Is this really my fault?', 'Nándào zhè shì wǒ de cuò ___?', ['ma', 'ne', 'ba']],
      ['这点小事，___生气呢？', ['何必', '难道', '一旦'], 'Why get angry over something so small?', 'Zhè diǎn xiǎo shì, ___ shēngqì ne?', ['hébì', 'nándào', 'yídàn']],
      ['他不来，那我们岂不是白___一趟？', ['跑', '走', '来过'], 'If he does not come, then would we not have made the trip for nothing?', 'Tā bù lái, nà wǒmen qǐ bú shì bái ___ yí tàng?', ['pǎo', 'zǒu', 'láiguo']],
      ['难道你___不想回家吗？', ['一点儿也', '一旦', '何必'], 'Do you really not want to go home at all?', 'Nándào nǐ ___ bù xiǎng huí jiā ma?', ['yìdiǎnr yě', 'yídàn', 'hébì']],
    ] },
  { id: 'wenyan', t: 'Written Chinese: 之, 其, 与, 于', lv: 'C2',
    body: `<p>News, signs and essays keep words from classical Chinese. <b>之</b> = 的 (<b>城市之间</b>, <b>三分之一</b>), <b>其</b> = 他的 / 它的 (<b>其原因</b> = its reason), <b>与</b> = 和 (<b>中国与世界</b>), <b>于</b> = 在 / 比 (<b>成立于1949年</b>, <b>大于</b> = bigger than).</p>
<p>Also <b>为</b> = 是 (<b>人口为三百万</b>), <b>以</b> = 用 (<b>以人为本</b>), <b>未</b> = 没 (<b>尚未</b> = not yet).</p>`,
    d: [
      ['这家公司成立___二〇〇五年。', ['于', '之', '其'], 'This company was founded in 2005.', 'Zhè jiā gōngsī chénglì ___ èr líng líng wǔ nián.', ['yú', 'zhī', 'qí']],
      ['三分___一的居民反对这个计划。', ['之', '于', '与'], 'One third of the residents oppose the plan.', 'Sān fēn ___ yī de jūmín fǎnduì zhège jìhuà.', ['zhī', 'yú', 'yǔ']],
      ['问题严重，但___原因尚不清楚。', ['其', '之', '于'], 'The problem is serious, but its cause is not yet clear.', 'Wèntí yánzhòng, dàn ___ yuányīn shàng bù qīngchu.', ['qí', 'zhī', 'yú']],
      ['该市人口___三百万。', ['为', '于', '与'], 'The city’s population is three million.', 'Gāi shì rénkǒu ___ sānbǎi wàn.', ['wéi', 'yú', 'yǔ']],
      ['此事目前尚___解决。', ['未', '没有', '不'], 'This matter has not yet been resolved.', 'Cǐ shì mùqián shàng ___ jiějué.', ['wèi', 'méiyǒu', 'bù']],
    ] },
  { id: 'chengyu', t: 'Four-character idioms: 成语', lv: 'C2',
    body: `<p><b>成语</b> are fixed four-character phrases, many from old stories. They make speech and writing sound educated: <b>一举两得</b> (kill two birds with one stone), <b>半途而废</b> (give up halfway), <b>画蛇添足</b> (ruin something by adding too much), <b>入乡随俗</b> (when in Rome, do as the Romans do).</p>
<p>Use them sparingly and only where they fit exactly.</p>`,
    d: [
      ['骑车上班既省钱又锻炼身体，真是___。', ['一举两得', '半途而废', '画蛇添足'], 'Cycling to work saves money and keeps you fit: two birds with one stone.', 'Qí chē shàngbān jì shěng qián yòu duànliàn shēntǐ, zhēn shì ___.', ['yìjǔ-liǎngdé', 'bàntú-érfèi', 'huàshé-tiānzú']],
      ['学了一年就放弃，太___了。', ['半途而废', '一举两得', '入乡随俗'], 'Giving up after a year is such a waste: quitting halfway.', 'Xué le yì nián jiù fàngqì, tài ___ le.', ['bàntú-érfèi', 'yìjǔ-liǎngdé', 'rùxiāng-suísú']],
      ['文章已经很好了，再加这段就是___。', ['画蛇添足', '一举两得', '半途而废'], 'The essay is already good; adding this paragraph would spoil it.', 'Wénzhāng yǐjīng hěn hǎo le, zài jiā zhè duàn jiù shì ___.', ['huàshé-tiānzú', 'yìjǔ-liǎngdé', 'bàntú-érfèi']],
      ['到了别的国家，就要___。', ['入乡随俗', '画蛇添足', '半途而废'], 'When you go to another country, do as the locals do.', 'Dào le bié de guójiā, jiù yào ___.', ['rùxiāng-suísú', 'huàshé-tiānzú', 'bàntú-érfèi']],
      ['他做事总是___，从不浪费时间。', ['一丝不苟', '半途而废', '画蛇添足'], 'He is always meticulous in his work and never wastes time.', 'Tā zuò shì zǒngshì ___, cóng bú làngfèi shíjiān.', ['yìsī-bùgǒu', 'bàntú-érfèi', 'huàshé-tiānzú']],
    ] },
);

G.fr.topics.push(
  { id: 'passesimple', t: 'The passé simple: il fut, elle vint', lv: 'C1',
    body: `<p>Novels, tales and history books tell finished past events in the <b>passé simple</b>. You need to recognise it, mostly in the third person: <b>-er</b> verbs end in <b>-a / -èrent</b> (<b>il parla, ils parlèrent</b>), most others in <b>-it / -irent</b> or <b>-ut / -urent</b> (<b>elle finit, il dit, il fut, elle eut, ils purent</b>).</p>
<p>Some are irregular: <b>venir → il vint</b>, <b>faire → il fit</b>, <b>naître → il naquit</b>, <b>mourir → il mourut</b>. In speech the same events take the passé composé.</p>`,
    d: [
      ['Il ouvrit la porte et ___ dans la nuit.', ['sortit', 'sort', 'sortira'], 'He opened the door and went out into the night.'],
      ['Victor Hugo ___ à Besançon en 1802.', ['naquit', 'naît', 'naissait'], 'Victor Hugo was born in Besançon in 1802.'],
      ['Quand elle ___ la lettre, elle se mit à pleurer.', ['lut', 'lit', 'lira'], 'When she read the letter, she began to cry.'],
      ['Les soldats ___ la ville au petit matin.', ['quittèrent', 'quittaient', 'quitteront'], 'The soldiers left the town at dawn.'],
      ['Ce ___ une nuit longue et froide.', ['fut', 'fût', 'fait'], 'It was a long, cold night.'],
    ] },
  { id: 'subjpasse', t: 'Subjunctive past: qu\'il soit parti', lv: 'C1',
    body: `<p>The <b>subjonctif passé</b> is <b>avoir / être</b> in the subjunctive + past participle: <b>que j'aie fini</b>, <b>qu'elle soit partie</b>. It shows that the action happened before the main verb.</p>
<p><b>Je suis content que tu sois venu.</b> = I am glad you came. <b>Bien qu'il ait beaucoup travaillé, il a échoué.</b> <b>C'est le meilleur film que j'aie jamais vu.</b></p>`,
    d: [
      ['Je suis content que tu ___ venu.', ['sois', 'es', 'seras'], 'I am glad you came.'],
      ["Bien qu'il ___ beaucoup travaillé, il a échoué.", ['ait', 'a', 'avait'], 'Although he worked hard, he failed.'],
      ["C'est le meilleur livre que j'___ jamais lu.", ['aie', 'ai', 'avais'], 'It is the best book I have ever read.'],
      ["Je doute qu'elle ___ partie sans dire au revoir.", ['soit', 'est', 'était'], 'I doubt she left without saying goodbye.'],
      ['Il faut que vous ___ fini avant midi.', ['ayez', 'avez', 'aurez'], 'You must have finished before noon.'],
    ] },
  { id: 'concession', t: 'However much: avoir beau, quoique, si … que', lv: 'C1',
    body: `<p><b>avoir beau</b> + infinitive = however much / no matter how: <b>J'ai beau chercher, je ne trouve pas.</b></p>
<p><b>quoique</b> = bien que (+ subjunctive): <b>Quoiqu'il soit tard, je reste.</b> <b>si</b> + adjective + <b>que</b> + subjunctive = however …: <b>Si riche qu'il soit, il n'est pas heureux.</b> <b>quoi que</b> (in two words) = whatever: <b>Quoi que tu dises, …</b></p>`,
    d: [
      ["J'ai ___ chercher, je ne trouve pas mes clés.", ['beau', 'bien', 'bon'], 'However hard I look, I cannot find my keys.'],
      ['___ ma sœur soit malade, elle est venue.', ['Quoique', 'Quoi que', 'Parce que'], 'Although my sister is ill, she came.'],
      ["Si riche qu'il ___, il n'est pas heureux.", ['soit', 'est', 'sera'], 'However rich he may be, he is not happy.'],
      ['___ que tu dises, je ne changerai pas d\'avis.', ['Quoi', 'Quoique', 'Bien'], 'Whatever you say, I will not change my mind.'],
      ['Ils ont ___ protester, la loi est passée.', ['eu beau', 'été beaux', 'bien eu'], 'However much they protested, the law went through.'],
    ] },
  { id: 'register', t: 'Register: mourir, décéder, casser sa pipe', lv: 'C2',
    body: `<p>The same idea can sound neutral, formal or slangy. <b>mourir</b> (to die) is neutral, <b>décéder</b> (to pass away) is formal and administrative, <b>casser sa pipe</b> (to kick the bucket) is slang.</p>
<p>Likewise <b>l'argent</b> (money), <b>les fonds</b> (funds, formal), <b>le fric</b> (cash, slang); <b>manger</b> beside <b>se restaurer</b> (formal) and <b>bouffer</b> (slang); <b>travailler</b> beside <b>bosser</b> (slang).</p>`,
    d: [
      ["Nous avons la tristesse de vous annoncer que notre collègue est ___ à l'âge de 82 ans.", ['décédé', 'crevé', 'parti en fumée'], 'We are sad to announce that our colleague passed away at the age of 82.'],
      ["J'ai plus un rond, zéro ___ !", ['fric', 'fonds', 'capital'], 'I am skint, zero cash!'],
      ['Le demandeur doit justifier d\'un emploi ___.', ['stable', 'cool', 'sympa'], 'The applicant must prove stable employment.'],
      ['On va ___ un truc ? Je crève de faim.', ['bouffer', 'se restaurer', 'déjeuner officiellement'], 'Shall we grab something to eat? I am starving.'],
      ['Le ministère a ___ de nouveaux fonds pour les écoles.', ['débloqué', 'filé', 'refilé'], 'The ministry has released new funds for schools.'],
    ] },
  { id: 'neexpl', t: 'Literary ne: je ne sais, avant qu\'il ne', lv: 'C2',
    body: `<p>Formal and literary French uses <b>ne</b> alone, without <b>pas</b>, after <b>savoir</b>, <b>pouvoir</b>, <b>oser</b> and <b>cesser</b>: <b>Je ne sais que dire.</b> <b>Il n'ose le lui demander.</b> <b>Elle ne cesse de pleurer.</b></p>
<p>The <b>ne explétif</b> adds no meaning at all: it follows <b>avant que</b>, <b>à moins que</b>, <b>de peur que</b>, <b>craindre que</b> and comparisons: <b>Partons avant qu'il ne pleuve.</b> <b>C'est plus difficile que je ne pensais.</b></p>`,
    d: [
      ['Je ne ___ que dire.', ['sais', 'sais pas', 'savais pas'], 'I do not know what to say.'],
      ["Partons avant qu'il ___ pleuve.", ['ne', 'ne pas', 'pas'], 'Let us leave before it rains.'],
      ['Elle ne ___ de répéter la même chose.', ['cesse', 'cesse pas', 'cessera pas'], 'She keeps repeating the same thing.'],
      ["C'est plus difficile que je ne le ___.", ['pensais', 'pensais pas', 'pense pas'], 'It is harder than I thought.'],
      ["Je crains qu'il ___ soit trop tard.", ['ne', 'ne pas', 'pas'], 'I am afraid it may be too late.'],
    ] },
);
})();
