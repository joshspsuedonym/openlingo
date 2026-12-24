// OpenLingo: Ukrainian course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as uk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.uk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>Particles of tone</h3>
    <p><b>мабуть</b> (probably), <b>радше</b> (rather), <b>ніби</b> (as if), <b>либонь</b> (I dare say, literary) and <b>певною мірою</b> (to some extent) soften a claim. Leaving them out can sound harsh.</p>
    <h3>Not bad = good</h3>
    <p>Understatement is normal praise: <b>непогано</b> = not bad, that is, quite good. <b>Піде</b> or <b>згодиться</b> = it will do.</p>
    <h3>Irony signals</h3>
    <p><b>Ну звісно!</b>, <b>Аякже!</b> or <b>Гарна історія!</b> often mean the opposite: “Oh, sure.”</p>`, [
    L('Hedging', [
      ['певною мірою', 'in a way', 'in a sense'],
      ['либонь', 'I dare say (literary)', 'I dare say', 'probably'],
      ['радше', 'rather', 'more likely'],
      ['наскільки мені відомо', 'as far as I know'],
      ['без малого', 'almost (nearly a full)', 'almost', 'nearly'],
    ], [
      ['Певною мірою він має рацію.', 'He is right, in a way.', 'In a way, he is right.', 'She is right, in a way.'],
      ['Наскільки мені відомо, ніхто цього не перевіряв.', 'As far as I know, nobody has checked it.', 'As far as I know, nobody checked it.'],
      ['Радше за все, це не випадковість.', 'Most likely it is not a coincidence.', 'Most likely this is not a coincidence.', 'It is most likely not a coincidence.', 'It is probably not a coincidence.'],
      ['Ми чекали без малого три години.', 'We waited for almost three hours.', 'We waited nearly three hours.'],
      ['Дозволю собі не погодитися.', 'I beg to differ.', 'I dare to doubt it.'],
    ]),
    L('Irony', [
      ['іронія', 'irony'],
      ['натяк', 'allusion', 'hint'],
      ['глузувати', 'to mock', 'to jeer'],
      ['ніби', 'supposedly / as if', 'supposedly', 'as if'],
      ['двозначний', 'ambiguous'],
    ], [
      ['«Геній», — сказала вона іронічно.', 'She said ironically: “A genius”.'],
      ['Він ніби допомагає, а насправді тільки заважає.', 'He is supposedly helping, but he is only in the way.', 'She is supposedly helping, but she is only getting in the way.'],
      ['Він не зрозумів натяку.', 'He did not get the hint.', 'He did not understand the allusion.', 'He did not take the hint.'],
      ['Жарт був двозначний, і ніхто не засміявся.', 'The joke was ambiguous and nobody laughed.'],
    ]),
    L('Understatement', [
      ['недомовленість', 'understatement / something left unsaid', 'understatement'],
      ['тактовно', 'tactfully', 'diplomatically'],
      ['стриманий', 'restrained', 'reserved'],
      ['непогано', 'not too badly', 'not bad'],
      ["м'яко кажучи", 'to put it mildly'],
    ], [
      ["М'яко кажучи, він не був у захваті.", 'To put it mildly, he was not delighted.', 'To put it mildly, he was not thrilled.'],
      ['«Непогано» для неї — найвища похвала.', 'Her highest praise is “not too bad”.', 'From her, “not too bad” is the highest praise.'],
      ['Він висловився дуже тактовно.', 'He expressed himself very tactfully.', 'He put it very tactfully.', 'He expressed himself very guardedly.'],
      ['Її проза тримається на недомовленості.', 'Her prose lives on what is left unsaid.', 'Her prose thrives on things left unsaid.'],
      ['Він скупий на похвалу.', 'He is sparing with praise.', 'He is restrained in his praise.'],
    ]),
  ], { title: 'Перша страва зятя', lines: [
    ['Теща', 'Сергійку, ти сам це приготував?', 'Serhiiko, did you cook this yourself?'],
    ['Сергій', 'Сам. Уперше.', 'Myself. For the first time.'],
    ['Теща', 'Смак… несподіваний.', 'The taste is… unexpected.'],
    ['Сергій', 'Дякую!', 'Thank you!'],
    ['Тесть', 'А я сказав би, сміливий.', 'I would say, brave.'],
    ['Сергій', 'Справді? Наступної неділі зроблю ще!', 'Really? I will make it again next Sunday!'],
    ['Наталка', 'Мамо, він не розуміє натяків. Треба прямо.', 'Mum, he does not understand hints. You have to be direct.'],
    ['Теща', 'Добре. Сергійку, а звідки в борщі ананас?', 'All right. Serhiiko, what is a pineapple doing in the borshch?'],
  ], q: [['What does “unexpected” mean here?', ['It tastes odd', 'It is delicious', 'It is cold']], ['How does Serhii take it?', ['As praise', 'As an insult', 'As a joke']], ['What is in the borshch?', ['Pineapple', 'Too much salt', 'A spoon']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>The author's voice</h3>
    <p>Ukrainian papers avoid “I”: <b>у статті розглянуто</b> (the article examines), <b>припускається, що</b> (it is assumed that), <b>як бачимо</b>.</p>
    <h3>Signposts</h3>
    <p><b>по-перше, по-друге</b> firstly, secondly; <b>більше того</b> what is more; <b>інакше кажучи</b> in other words; <b>підсумовуючи</b> to sum up.</p>
    <h3>Commas</h3>
    <p>A comma comes before every clause with <b>що, який, щоб, бо, коли</b>. It follows grammar, not breathing.</p>`, [
    L('Structure', [
      ['вступ', 'introduction / admission', 'introduction', 'admission'],
      ['виноска', 'footnote'],
      ['анотація', 'abstract', 'summary'],
      ['підсумовуючи', 'to sum up', 'in summary'],
      ['дисертація', 'dissertation', 'thesis'],
    ], [
      ['У вступі викладено мету роботи.', 'The introduction presents the aim of the paper.', 'The aim of the paper is presented in the introduction.'],
      ['Найцікавіше ховається у виносках.', 'The most interesting things are hidden in the footnotes.'],
      ['Анотація не може перевищувати однієї сторінки.', 'The abstract may not exceed one page.', 'The abstract must not exceed one page.'],
      ['Підсумовуючи, гіпотезу не підтверджено.', 'To sum up, the hypothesis was not confirmed.', 'In summary, the hypothesis was not confirmed.'],
    ]),
    L('Argument', [
      ['гіпотеза', 'hypothesis'],
      ['припущення', 'assumption', 'premise'],
      ['робити висновок', 'to conclude', 'to infer', 'to draw a conclusion'],
      ['незаперечний', 'irrefutable', 'indisputable'],
      ['довести', 'to demonstrate', 'to show'],
    ], [
      ['Усе міркування спирається на хибне припущення.', 'The whole line of reasoning rests on a false assumption.', 'The whole argument is based on a false assumption.'],
      ['З цих даних не можна робити висновків про причини.', 'One cannot infer causes from these data.', 'You cannot infer causes from this data.'],
      ['Авторка довела, що різниця істотна.', 'The author demonstrated that the difference is significant.', 'The author showed that the difference is significant.'],
      ['Він навів незаперечні докази.', 'He presented irrefutable evidence.', 'He presented irrefutable proof.'],
    ]),
    L('Sources', [
      ['цитата', 'quotation', 'quote'],
      ['посилатися', 'to cite', 'to refer to', 'to invoke'],
      ['бібліографія', 'bibliography'],
      ['плагіат', 'plagiarism'],
      ['надійний', 'reliable', 'credible'],
    ], [
      ['Він посилається на джерела, яких ніхто не бачив.', 'He cites sources that nobody has seen.', 'She cites sources that nobody has seen.'],
      ['Цитату вирвали з контексту.', 'The quotation was taken out of context.', 'The quote was taken out of context.'],
      ['Бібліографія налічує сто позицій.', 'The bibliography has a hundred items.', 'The bibliography contains one hundred entries.'],
      ['Його звинуватили в плагіаті.', 'He was accused of plagiarism.'],
      ['Це не надто надійне джерело.', 'It is not a very reliable source.', 'This is not a very reliable source.'],
    ]),
  ], { title: 'Наукова новизна', lines: [
    ['Рецензент', 'У чому новизна вашої роботи?', 'What is new in your work?'],
    ['Здобувачка', 'Я довела, що кіт професора спить на сьомій сторінці кожної дисертації.', "I have proved that the professor's cat sleeps on page seven of every dissertation."],
    ['Рецензент', 'Методологія?', 'Methodology?'],
    ['Здобувачка', 'Шерсть. Сорок дисертацій, сорок зразків.', 'Hair. Forty dissertations, forty samples.'],
    ['Рецензент', 'А чому саме на сьомій?', 'And why on page seven?'],
    ['Здобувачка', "Там завжди огляд літератури. Він найм'якший.", 'That is where the literature review always is. It is the softest part.'],
    ['Рецензент', 'Обмеження дослідження?', 'Limitations of the study?'],
    ['Здобувачка', "Кіт відмовився від інтерв'ю.", 'The cat declined to be interviewed.'],
  ], q: [['What has the student proved?', ['The cat sleeps on page seven', 'The professor is wrong', 'Nobody reads dissertations']], ['What is her evidence?', ['Cat hair', 'Photos', 'Witnesses']], ['What is a limitation of the study?', ['The cat gave no interview', 'The sample was small', 'The pages were missing']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Softening a refusal</h3>
    <p><b>боюся, що …</b> = I am afraid that, <b>важко погодитися з …</b> = it is hard to agree with, <b>дозволю собі зауважити</b> = allow me to point out.</p>
    <h3>Unless</h3>
    <p><b>хіба що</b> = unless, except perhaps; <b>за умови, що</b> = on condition that; <b>доки</b> = as long as.</p>
    <h3>Give and take</h3>
    <p><b>піти назустріч</b> = to accommodate somebody (literally to go to meet them); <b>наполягти на своєму</b> = to get one's way.</p>`, [
    L('At the table', [
      ['поступка', 'concession'],
      ['ставка', 'stake / rate', 'stake', 'rate'],
      ['глухий кут', 'deadlock', 'impasse', 'stalemate'],
      ['торгуватися', 'to haggle', 'to bargain'],
      ['наполягти на своєму', "to get one's own way", 'to get your way'],
    ], [
      ['Кожна поступка має свою ціну.', 'Every concession has its price.'],
      ['Переговори зайшли в глухий кут.', 'The talks have reached a deadlock.', 'The talks are stuck in a deadlock.', 'The talks reached an impasse.'],
      ['Вона завжди мусить наполягти на своєму.', 'She always has to get her own way.', 'He always has to get his own way.'],
      ['Ставки зависокі, щоб поспішати.', 'The stakes are too high to rush.'],
    ]),
    L('Diplomacy', [
      ["перемир'я", 'truce', 'ceasefire'],
      ['речник', 'spokesperson', 'spokesman'],
      ['розірвати', 'to break off / to tear up', 'to break off', 'to tear up', 'to sever'],
      ['конфіденційний', 'confidential'],
      ['кулуари', 'behind the scenes (lobby)', 'behind the scenes', 'lobby', 'corridors'],
    ], [
      ['Речник відмовився від коментарів.', 'The spokesperson declined to comment.', 'The spokesman declined to comment.'],
      ['Найважливіше вирішується в кулуарах.', 'The most important arrangements are made behind the scenes.', 'The most important decisions are made behind the scenes.'],
      ['Обидві держави розірвали дипломатичні відносини.', 'The two states broke off diplomatic relations.', 'Both states severed diplomatic relations.'],
      ["Перемир'я протрималося лише добу.", 'The truce lasted barely a day.', 'The ceasefire lasted barely twenty-four hours.'],
    ]),
    L('Compromise', [
      ['мирова угода', 'settlement'],
      ['взаємний', 'mutual'],
      ['піти назустріч', 'to accommodate (someone)', 'to accommodate', 'to meet halfway'],
      ['і вовки ситі, і вівці цілі', 'everyone is happy (the wolves are full and the sheep are whole)', 'everyone is happy', 'everybody is happy'],
      ['виторгувати', 'to gain by bargaining', 'to haggle out'],
    ], [
      ['Мирову угоду уклали на користь обох сторін.', 'A settlement was reached to the benefit of both sides.', 'A settlement was reached that benefits both sides.'],
      ['Видавець пішов авторці назустріч.', 'The publisher accommodated the author.', 'The publisher met the author halfway.'],
      ['Більше ми вже нічого не виторгуємо.', 'We will not gain any more.', 'We are not going to gain anything more.'],
      ['Кращий поганий мир, ніж добра сварка.', 'Better a bad peace than a good quarrel.', 'A bad peace is better than a good quarrel.'],
      ['Вони розійшлися за взаємною згодою.', 'They parted by mutual agreement.', 'They parted by mutual consent.'],
    ]),
  ], { title: 'Переговори про сон', lines: [
    ['Мати', "Час спати. Дев'ята година.", "Time for bed. It is nine o'clock."],
    ['Матвійко', 'Пропоную десяту.', 'I propose ten.'],
    ['Мати', 'Це не базар.', 'This is not a market.'],
    ['Матвійко', "Дев'ята тридцять і я чищу зуби без нагадувань.", 'Nine thirty, and I brush my teeth without being reminded.'],
    ['Мати', "Дев'ята п'ятнадцять, зуби і прибрана кімната.", 'Nine fifteen, teeth and a tidy room.'],
    ['Матвійко', 'Мені треба порадитися з юристом.', 'I need to consult my lawyer.'],
    ['Мати', 'З яким юристом?', 'What lawyer?'],
    ['Матвійко', 'З татом. Він сказав: «Ніколи не погоджуйся на першу пропозицію».', 'Dad. He said: “Never accept the first offer”.'],
    ['Мати', 'Передай татові, що він сьогодні миє посуд. Без переговорів.', 'Tell Dad that he is washing the dishes tonight. No negotiations.'],
  ], q: [['What time does Matviiko propose first?', ['Ten', 'Nine thirty', 'Eleven']], ['Who is his “lawyer”?', ['His father', 'His brother', 'His teacher']], ['How does his father pay for it?', ['He washes the dishes', 'He goes to bed early', 'He tidies the room']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Court formulas</h3>
    <p><b>Ваша честь</b> = Your Honour, <b>іменем України</b> = in the name of Ukraine (every judgment opens with it), <b>заявляю клопотання</b> = I move for, I file a motion.</p>
    <h3>Charged under</h3>
    <p><b>обвинувачення у</b> + locative = a charge of: <b>обвинувачення у крадіжці</b>. <b>за статтею 185</b> = under article 185.</p>
    <h3>Beyond doubt</h3>
    <p><b>немає сумнівів, що …</b> = there is no doubt that; <b>поза розумним сумнівом</b> = beyond reasonable doubt.</p>`, [
    L('The trial', [
      ['прокурор', 'prosecutor'],
      ['адвокат', 'lawyer / defence counsel', 'lawyer', 'defence counsel', 'defense counsel', 'barrister', 'attorney'],
      ['обвинувачення', 'charge / prosecution', 'charge', 'accusation', 'prosecution'],
      ['свідчення', 'testimony', 'evidence'],
      ['лава підсудних', 'dock (in court)', 'dock'],
    ], [
      ["Прокурор вимагав п'яти років ув'язнення.", 'The prosecutor demanded five years in prison.'],
      ['Адвокат просив про виправдання.', 'The defence counsel asked for an acquittal.', 'The defense counsel asked for an acquittal.', 'The lawyer asked for an acquittal.'],
      ['Свідчення суперечать одне одному.', 'The testimonies contradict each other.', 'The testimony is contradictory.'],
      ['Йому висунули обвинувачення в шахрайстві.', 'He was charged with fraud.'],
    ]),
    L('Evidence', [
      ['непрямі докази', 'circumstantial evidence', 'clue'],
      ['алібі', 'alibi'],
      ['відбиток пальця', 'fingerprint'],
      ['неправдиві свідчення', 'false testimony', 'perjury'],
      ['сумнів', 'doubt (noun)', 'doubt'],
    ], [
      ['Справа трималася лише на непрямих доказах.', 'The trial rested on circumstantial evidence alone.', 'The trial was based purely on circumstantial evidence.'],
      ['У нього залізне алібі.', 'He has a cast-iron alibi.', 'She has an unshakeable alibi.', 'He has an unshakeable alibi.'],
      ['На дверній ручці знайшли відбитки пальців.', 'Fingerprints were found on the door handle.'],
      ['Усі сумніви тлумачаться на користь обвинуваченого.', 'Doubts are resolved in favour of the accused.', 'Doubt is resolved in favour of the accused.', 'Doubts are resolved in favor of the defendant.'],
      ['За неправдиві свідчення передбачене покарання.', 'False testimony is punishable.', 'Perjury is punishable.', 'There is a penalty for false testimony.', 'There is a penalty for perjury.'],
    ]),
    L('The verdict', [
      ['вирок', 'verdict / sentence', 'verdict', 'sentence', 'judgment'],
      ['виправдати', 'to acquit / to justify', 'to acquit', 'to justify'],
      ['умовно', 'on probation / conditionally', 'on probation', 'conditionally'],
      ["пом'якшувальні обставини", 'mitigating circumstances', 'extenuating circumstances'],
      ['остаточний', 'final', 'definitive'],
    ], [
      ['Вирок ще не остаточний.', 'The verdict is not yet final.', 'The verdict is not final yet.'],
      ["Суд узяв до уваги пом'якшувальні обставини.", 'The court took mitigating circumstances into account.', 'The court took the mitigating circumstances into account.'],
      ['Він отримав рік умовно.', 'He got a year on probation.', 'He was given a year on probation.', 'He got one year on probation.', 'He received a year on probation.'],
      ['Її виправдали через брак доказів.', 'She was acquitted for lack of evidence.'],
      ['Справедливість перемогла.', 'Justice has been done.', 'Justice was done.'],
    ]),
  ], { title: 'Справа про варення', lines: [
    ['Суддя', "Отже, хто з'їв три літри вишневого варення?", 'So, who ate three litres of cherry jam?'],
    ['Позивачка', 'Ваша честь, мій чоловік. Уночі.', 'Your Honour, my husband. At night.'],
    ['Відповідач', 'Я сплю вночі! Є свідок.', 'I sleep at night! There is a witness.'],
    ['Суддя', 'Хто саме?', 'Who exactly?'],
    ['Відповідач', 'Моя подушка.', 'My pillow.'],
    ['Позивачка', 'Подушка вся у вишневих плямах, Ваша честь.', 'The pillow is covered in cherry stains, Your Honour.'],
    ['Відповідач', 'Її підставили.', 'It was framed.'],
    ['Суддя', 'Суд призначає покарання: зібрати десять кілограмів вишень. І банку для суду.', 'The court orders this penalty: to pick ten kilos of cherries. And a jar for the court.'],
  ], q: [['What was eaten?', ['Cherry jam', 'Honey', 'A cake']], ['What gives the husband away?', ['Stains on the pillow', 'A photo', 'The neighbour']], ['What is his punishment?', ['Picking cherries', 'A fine', 'Washing the pillow']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Impersonal claims</h3>
    <p><b>вважається, що</b> = it is believed that, <b>виявляється, що</b> = it turns out that, <b>невідомо, чи</b> = it is not known whether.</p>
    <h3>Although: дарма що</h3>
    <p><b>дарма що</b> is a lively bookish “although”: <b>Метод простий, дарма що дорогий.</b> The neutral words are <b>хоча</b> and <b>хоч</b>.</p>
    <h3>Correlation</h3>
    <p><b>З того, що …, не випливає, що …</b> = from the fact that … it does not follow that …</p>`, [
    L('Method', [
      ['вибірка', 'sample', 'sampling'],
      ['змінна', 'variable'],
      ['вимірювання', 'measurement'],
      ['відтворюваний', 'repeatable', 'replicable'],
      ['контрольна група', 'control group'],
    ], [
      ['Результат, який не можна відтворити, — не результат.', 'A result that cannot be repeated is not a result.'],
      ['Вибірка була замала, щоб робити висновки.', 'The sample was too small to conclude anything from it.', 'The sample was too small to infer anything from it.'],
      ['Контрольна група отримала плацебо.', 'The control group got a placebo.', 'The control group received a placebo.'],
      ['Кожне вимірювання має похибку.', 'Every measurement carries an error.', 'Every measurement is subject to error.'],
    ]),
    L('Proof and doubt', [
      ['поставити під сумнів', 'to call into question', 'to question', 'to challenge'],
      ['рушійна сила', 'driving force'],
      ['збіг обставин', 'coincidence'],
      ['скептичний', 'sceptical', 'skeptical'],
      ['випливати', 'to follow (from)', 'to follow', 'to result'],
    ], [
      ['Нові дані поставили під сумнів стару теорію.', 'New data undermined the old theory.', 'The new data called the old theory into question.'],
      ["Зв'язок — це ще не причина.", 'A connection is not yet a cause.', 'A correlation is not a cause.'],
      ['З того, що чогось не видно, не випливає, що його немає.', 'Just because you cannot see it does not mean it is not there.', 'From the fact that it cannot be seen it does not follow that it does not exist.'],
      ['Це щось більше, ніж збіг обставин.', 'It is more than a coincidence.', 'This is more than a coincidence.'],
      ['Я залишаюся скептичною.', 'I remain sceptical.', 'I remain skeptical.'],
    ]),
    L('Knowledge', [
      ['знання', 'knowledge'],
      ['незнання', 'ignorance'],
      ['допитливий', 'inquisitive', 'inquiring'],
      ['прорив', 'breakthrough'],
      ['заглиблюватися', 'to delve into', 'to go deep into'],
    ], [
      ['Що більше я знаю, то краще бачу своє незнання.', 'The more I know, the better I see my own ignorance.'],
      ['Земля все-таки крутиться.', 'And yet the Earth turns.', 'The Earth still turns.', 'And yet the Earth moves.', 'The Earth does turn after all.'],
      ['Прориви рідко приходять на замовлення.', 'Breakthroughs rarely come to order.', 'Breakthroughs rarely come on demand.'],
      ['Допитлива дитина — це початок науковця.', 'An inquisitive child is the beginning of a scientist.'],
    ]),
  ], { title: 'Стаття для сусідки', lines: [
    ['Фізик', 'Чорна діра — це місце, звідки не виходить навіть світло.', 'A black hole is a place from which not even light escapes.'],
    ['Пані Зоя', 'Як моя комора.', 'Like my pantry.'],
    ['Фізик', 'Не зовсім. Там зупиняється час.', 'Not quite. Time stops there.'],
    ['Пані Зоя', "Точно комора. Там досі дев'яносто третій рік.", 'The pantry exactly. In there it is still ninety-three.'],
    ['Фізик', 'І все, що туди потрапляє, зникає назавжди.', 'And everything that gets in there disappears for ever.'],
    ['Пані Зоя', 'Мій чоловік пішов туди по огірки у вівторок.', 'My husband went in there for gherkins on Tuesday.'],
    ['Фізик', 'І?', 'And?'],
    ['Пані Зоя', 'Вийшов із санчатами. Отже, ваша теорія неповна.', 'He came out with a sledge. So your theory is incomplete.'],
  ], q: [['What is the physicist explaining?', ['Black holes', 'Earthquakes', 'The Moon']], ['What does Zoia compare it to?', ['Her pantry', 'Her garden', 'Her husband']], ['What refutes the theory, says Zoia?', ['Her husband came out again', 'The gherkins were gone', 'Time went backwards']]] }),

  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs</h3>
    <p>Ukrainians often quote only the first half and leave the rest to you: <b>Без труда …</b> (… нема плода) = no pain, no gain.</p>
    <h3>Half-serious</h3>
    <p>A proverb can end an argument or gently mock. Adding <b>як то кажуть</b> (as they say) softens it.</p>
    <h3>Fixed grammar</h3>
    <p>Idioms keep old forms, such as <b>нема</b> for <b>немає</b>: <b>нема диму без вогню</b> = no smoke without fire. Do not change the words.</p>`, [
    L('Proverbs', [
      ["прислів'я", 'proverb'],
      ['звичай', 'custom (of a people)', 'custom'],
      ['дим', 'smoke'],
      ['мудрий', 'wise', 'clever'],
      ['брехня', 'lie'],
    ], [
      ['Нема диму без вогню.', 'There is no smoke without fire.', 'No smoke without fire.', 'Where there is smoke, there is fire.'],
      ['Що край, то звичай.', 'Every country has its customs.', 'Other countries, other customs.'],
      ['Вовків боятися — в ліс не ходити.', 'Nothing ventured, nothing gained.', 'If you are afraid of wolves, do not go into the forest.'],
      ['Брехнею світ пройдеш, та назад не вернешся.', 'With lies you may cross the world, but you will never come back.', 'You can cross the world with lies, but you will not come back.', 'With lies you can go through the world, but you cannot come back.'],
    ]),
    L('Idioms of feeling', [
      ['як грім серед ясного неба', 'out of the blue', 'like a bolt from the blue'],
      ['мати золоте серце', 'to have a heart of gold'],
      ['терпець урвався', "to lose one's temper", 'to lose your temper', 'to lose patience'],
      ['камінь з душі впав', 'that is a load off my mind', 'what a relief'],
      ['місця собі не знаходити', 'to be restless with worry', 'to be beside oneself'],
    ], [
      ['Новина прийшла як грім серед ясного неба.', 'The news came like a bolt from the blue.', 'The news came out of the blue.'],
      ['Коли вона подзвонила, мені камінь з душі впав.', 'When she called, it was a load off my mind.', 'When she rang, it was a weight off my mind.'],
      ['У дідуся золоте серце.', 'Grandpa has a heart of gold.', 'Grandfather has a heart of gold.'],
      ['Врешті мені урвався терпець.', 'In the end I lost my temper.', 'In the end I lost patience.', 'In the end I lost my patience.', 'Finally I lost my temper.', 'Finally I lost patience.'],
      ['Я не знаходив собі місця, поки ти не подзвонив.', 'I was beside myself until you called.', 'I was restless with worry until you called.', '~Я не знаходила собі місця, поки ти не подзвонив.', '~Я не знаходив собі місця, поки ти не подзвонила.', '~Я не знаходила собі місця, поки ти не подзвонила.'],
    ]),
    L('Idioms of deceit', [
      ['обвести круг пальця', 'to hoodwink', 'to fool', 'to trick'],
      ['пошити в дурні', 'to make a fool of', 'to make a fool of someone'],
      ['купити кота в мішку', 'to buy a pig in a poke', 'to buy blind'],
      ['ходити околясом', 'to beat about the bush', 'to beat around the bush'],
      ['лити воду', 'to waffle', 'to pad things out'],
    ], [
      ['Не ходи околясом, кажи прямо.', 'Do not beat about the bush, say it straight.', "Don't beat around the bush, say it straight."],
      ['Я дозволила обвести себе круг пальця.', 'I let myself be tricked.', 'I let myself be duped.', 'I got conned.', '~Я дозволив обвести себе круг пальця.'],
      ['На іспиті він десять хвилин лив воду.', 'In the exam he waffled for ten minutes.', 'He waffled for ten minutes in the exam.'],
      ['Нас пошили в дурні.', 'They made fools of us.', 'They made a fool of us.', 'We were made fools of.'],
    ]),
  ], { title: 'Дві свахи', lines: [
    ['Баба Горпина', 'Хто рано встає, тому Бог дає.', 'God gives to those who get up early.'],
    ['Баба Мотря', 'Тихіше їдеш, далі будеш.', 'Slow and steady wins the race.'],
    ['Баба Горпина', 'Без труда нема плода.', 'No pain, no gain.'],
    ['Баба Мотря', 'Робота не вовк, у ліс не втече.', 'Work is not a wolf, it will not run off into the forest.'],
    ['Онук', 'Бабусі, я просто запитав, котра година.', 'Grandmas, I only asked what time it was.'],
    ['Баба Горпина', 'Усьому свій час.', 'There is a time for everything.'],
    ['Баба Мотря', 'Краще пізно, ніж ніколи.', 'Better late than never.'],
    ['Онук', 'Подивлюся в телефоні.', 'I will look at my phone.'],
  ], q: [['How do the grandmothers talk?', ['In proverbs', 'In whispers', 'In English']], ['What did the grandson want to know?', ['The time', 'The way', 'The weather']], ['How does he find out in the end?', ['From his phone', 'From the sun', 'From a neighbour']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Ta = come on</h3>
    <p><b>Та</b> at the start adds warmth or impatience: <b>Та ладно!</b> = no way! <b>Та ну!</b> = come on! <b>Та нема за що</b> = don't mention it.</p>
    <h3>Little words</h3>
    <p><b>ну</b> (well), <b>типу</b> (like), <b>коротше</b> (anyway, in short), <b>ага</b> (yeah) fill the gaps in speech. Do not use them in writing.</p>
    <h3>Shrinking words</h3>
    <p>Diminutives show warmth: <b>кавуся, хвилинка, сонечко, котик</b>. Ukrainian even shrinks verbs for babies: <b>спатки, їстки</b>.</p>`, [
    L('Fillers', [
      ['коротше', 'in short / anyway', 'in short', 'anyway'],
      ['звісно', 'sure / of course', 'sure', 'of course'],
      ['серйозно', 'seriously', 'really'],
      ['класно', 'cool / great', 'cool', 'great'],
      ['буквально', 'literally'],
    ], [
      ['Коротше, ми йдемо чи ні?', 'Anyway, are we going or not?', 'In short, are we going or not?', 'So, are we going or not?'],
      ["Звісно, що пам'ятаю!", 'Of course I remember!', 'Yeah, sure I remember!'],
      ['Серйозно? Ти не жартуєш?', 'Seriously? You are not joking?', 'Really? You are not joking?'],
      ['Не парся, впораємося.', "Don't sweat it, we will manage.", 'No worries, we will manage.', 'Do not worry, we will manage.', "Don't stress, we will manage."],
      ['Я вийшла буквально на хвилинку.', 'I went out for literally one minute.', 'I literally stepped out for a minute.', '~Я вийшов буквально на хвилинку.'],
    ]),
    L('Slang', [
      ['бабло', 'dough (slang)', 'dough', 'cash', 'money'],
      ['розрулити', 'to sort out', 'to sort it out'],
      ['крінж', 'cringe'],
      ['бісити', 'to annoy', 'to drive mad', 'to piss off'],
      ['заливати', 'to tell tall tales (slang)', 'to tell tall tales', 'to kid', 'to talk nonsense'],
    ], [
      ['У мене немає грошей до зарплати.', 'I have no money until payday.', 'I do not have money until payday.', 'I have got no money until payday.', 'I have no cash until payday.'],
      ['Не хвилюйся, я все розрулю.', "Don't worry, I will sort it all out.", 'Do not worry, I will sort everything out.', "Don't worry, I will sort everything out."],
      ['Дядько, який танцює, — це повний крінж.', 'A dancing uncle is a total embarrassment.', 'The dancing uncle is a total embarrassment.'],
      ['Не заливай, я тебе бачила.', 'Do not fib, I saw you.', "Don't kid me, I saw you.", 'Stop bluffing, I saw you.', '~Не заливай, я тебе бачив.'],
      ['Мене це бісить.', 'That annoys me.', 'This annoys me.', 'It annoys me.', 'That drives me mad.', 'It drives me mad.'],
    ]),
    L('Reactions', [
      ['капець', 'disaster (exclamation)', 'disaster', 'nightmare', 'damn'],
      ['офігіти', 'wow / to be stunned (slang)', 'wow', 'to be stunned'],
      ['годі', 'enough! / drop it', 'enough', 'drop it', "that's enough"],
      ['без проблем', 'no problem'],
      ['нічого не вдієш', "oh well / it can't be helped", 'oh well', "it can't be helped", 'nothing to be done'],
    ], [
      ['Годі, це дрібниця.', 'Come off it, it is no big deal.', 'Enough, it is a trifle.', 'Drop it, it is no big deal.', 'Enough, it is no big deal.'],
      ['Нічого не вдієш, підемо пішки.', 'Oh well, we will walk.', 'Too bad, we will go on foot.'],
      ['Дякую за допомогу! Без проблем.', 'Thanks for the help! No problem.'],
      ['Офігіти, я зустрів її в Японії!', 'Wow, I met her in Japan!', '~Офігіти, я зустріла її в Японії!'],
      ['Зранку на дорозі був капець.', 'The road was a nightmare this morning.', 'It was a nightmare on the road this morning.'],
    ]),
  ], { title: 'Бабуся в чаті', lines: [
    ['Бабуся', '«Привіт! Го в кіно?» Я правильно написала?', '“Hi! Go to the cinema?” Did I write it right?'],
    ['Онук', 'Бабусю! Звідки ти знаєш слово «го»?', 'Grandma! How do you know the word “го”?'],
    ['Бабуся', 'З нашого чату пенсіонерів. Там усі такі.', "From our pensioners' chat. Everyone there is like that."],
    ['Онук', 'І що відповіла пані Стася?', 'And what did Mrs Stasia answer?'],
    ['Бабуся', '«Норм. О сьомій. Не тупи».', "“Fine. At seven. Don't be slow”."],
    ['Онук', 'Капець…', 'Oh my…'],
    ['Бабуся', 'Не вживай таких слів, онучку. Це некультурно.', 'Do not use words like that, dear. It is not polite.'],
  ], q: [['Where did Grandma learn slang?', ["In the pensioners' chat", 'From her grandson', 'From films']], ['What are the friends planning?', ['Going to the cinema', 'A trip to the sea', 'Lunch']], ['What is funny at the end?', ['Grandma tells him off for slang', 'Grandma forgets the film', 'The grandson is offended']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Verse</h3>
    <p>Many of Shevchenko's poems use the rhythm of a folk song, the <b>коломийка</b>, with lines of eight and six syllables. His famous <b>Реве та стогне Дніпр широкий</b> uses a different metre, the iambic.</p>
    <h3>The vocative</h3>
    <p>Poems call out with the vocative case: <b>земле!, доле!, мово!</b> It is just as alive in daily life: <b>Олю!, друже!, пане лікарю!</b></p>
    <h3>Inversion</h3>
    <p>Putting the adjective or verb in an unusual place slows the reader: <b>темна ніч</b>, but <b>ніч темна</b>.</p>`, [
    L('Verse', [
      ['строфа', 'stanza', 'verse'],
      ['рима', 'rhyme'],
      ['рядок', 'line (of verse)', 'line'],
      ['склад', 'syllable / warehouse', 'syllable', 'warehouse'],
      ['декламувати', 'to recite'],
    ], [
      ['У цьому рядку вісім складів.', 'This line has eight syllables.', 'There are eight syllables in this line.'],
      ["Останню строфу ніхто не знає напам'ять.", 'Nobody knows the last stanza by heart.', 'Nobody knows the last verse by heart.'],
      ['Рима буває кліткою, а буває крилом.', 'Rhyme is sometimes a cage and sometimes a wing.', 'A rhyme can be a cage, and it can be a wing.'],
      ['Вона декламувала тихо, ніби до себе.', 'She recited quietly, as if to herself.'],
    ]),
    L('Images', [
      ['порівняння', 'comparison / simile', 'comparison', 'simile'],
      ['тінь', 'shadow / shade', 'shadow', 'shade'],
      ['безодня', 'abyss', 'depths'],
      ['сутінки', 'dusk', 'twilight'],
      ['шепіт', 'whisper'],
    ], [
      ['Сутінки спускалися повільно, як завіса.', 'Dusk fell slowly like a curtain.', 'Dusk was falling slowly, like a curtain.'],
      ['Її шепіт був гучніший за крик.', 'Her whisper was louder than a scream.', 'Her whisper was louder than a shout.'],
      ['Тінь дерева сягала нашого вікна.', 'The shadow of the tree reached our window.', "The tree's shadow reached our window."],
      ['Реве та стогне Дніпр широкий.', 'The wide Dnipro roars and groans.', 'The broad Dnipro roars and groans.', 'The mighty Dnipro roars and groans.'],
    ]),
    L('Style', [
      ['пишномовний', 'high-flown', 'lofty', 'grandiose'],
      ['стислість', 'brevity', 'conciseness'],
      ['відтінок смислу', 'shade of meaning', 'overtone'],
      ['архаїзм', 'archaism'],
      ['влучний', 'apt / accurate', 'apt', 'accurate', 'well-aimed'],
    ], [
      ['Стислість — сестра таланту.', 'Brevity is the sister of talent.'],
      ['Перекладач зберіг ритм, але загубив жарт.', 'The translator kept the rhythm but lost the joke.'],
      ['Він ужив влучне слово й мав рацію.', 'He used an apt word and he was right.', 'He used an apt word and was right.'],
      ['Архаїзми надають тексту урочистості.', 'Archaisms give the text solemnity.', 'Archaisms lend the text solemnity.', 'Archaisms give the text a solemn tone.', 'Archaisms make the text solemn.'],
    ]),
  ], { title: 'Рима до слова «любов»', lines: [
    ['Поет', 'Мені потрібна рима до слова «любов».', 'I need a rhyme for the word “любов” (love).'],
    ['Дружина', 'Морква.', '“Морква” (carrot).'],
    ['Поет', 'Орисю, це не рима! Це серйозний вірш!', 'Orysia, that is not a rhyme! This is a serious poem!'],
    ['Дружина', 'А морква несерйозна? Хто її вчора чистив дві години?', 'And are carrots not serious? Who spent two hours peeling them yesterday?'],
    ['Поет', '«Кров» уже була в першій строфі…', '“Blood” was already in the first stanza…'],
    ['Дружина', 'Тоді пиши без рими. Як є.', 'Then write without a rhyme. The way it is.'],
    ['Поет', '«Ти чистиш моркву. Я люблю тебе».', '“You are peeling carrots. I love you”.'],
    ['Дружина', 'Ось. Це я повішу на холодильник.', 'There. That one I will put on the fridge.'],
  ], q: [['What is the poet looking for?', ['A rhyme', 'His glasses', 'A publisher']], ['What does his wife suggest?', ['Writing without rhyme', 'Writing about blood', 'Giving up poetry']], ['What happens to the finished line?', ['It goes on the fridge', 'It is published', 'It is thrown away']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>Remembering</h3>
    <p><b>у пам'ять про</b> + accusative = in memory of. <b>Вічна пам'ять</b> and <b>Царство небесне</b> are said of the dead; <b>світлої пам'яті</b> before a name means “the late”.</p>
    <h3>So that it never happens again</h3>
    <p><b>хай</b> or <b>нехай</b> + verb = may it: <b>Нехай це ніколи не повториться.</b></p>
    <h3>The generation of</h3>
    <p><b>ті, хто …</b> = those who: <b>Ті, хто вижив, довго мовчали.</b> The verb after <b>хто</b> may stay singular.</p>`, [
    L('Remembrance', [
      ["пам'ятник", 'monument', 'memorial'],
      ['увічнити', 'to commemorate'],
      ['уцілілий', 'survivor'],
      ['жалоба', 'mourning'],
      ['мовчання', 'silence (not speaking)', 'silence'],
    ], [
      ['Ті, хто вижив, довго мовчали.', 'Those who survived were silent for a long time.', 'Those who survived kept silent for a long time.'],
      ['Щороку в листопаді ми запалюємо свічку на вікні.', 'Every November we light a candle in the window.', 'Every year in November we light a candle in the window.', 'Each November we light a candle in the window.'],
      ['Мовчання — це теж свідчення.', 'Silence is a testimony too.', 'Silence is also a testimony.'],
      ['Нехай це ніколи не повториться.', 'May it never happen again.', 'May this never happen again.'],
    ]),
    L('Heritage', [
      ['духовний спадок', 'legacy', 'spiritual heritage'],
      ["пам'ятка про", 'keepsake (of someone)', 'keepsake', 'memento'],
      ['передавати', 'to pass on', 'to hand down'],
      ['забуття', 'oblivion'],
      ['уберегти', 'to save (from harm)', 'to save', 'to preserve'],
    ], [
      ['Рецепт передавали від матері до доньки.', 'The recipe was handed down from mother to daughter.', 'The recipe was passed down from mother to daughter.'],
      ['Вона хотіла врятувати ці пісні від забуття.', 'She wanted to save those songs from oblivion.', 'She wanted to save these songs from oblivion.'],
      ['Годинник — єдине, що лишилося від батька.', 'The watch is the only thing left of my father.', 'The watch is all that is left of my father.', 'The watch is the only thing that is left of my father.'],
      ['У кожному домі є своя шухляда без дна.', 'Every home has its bottomless drawer.'],
    ]),
    L('Legacy', [
      ['нащадки', 'descendants', 'posterity'],
      ['заповіт', 'will (document)', 'will', 'testament'],
      ['минати', 'to pass away (time)', 'to pass', 'to fade'],
      ['незабутній', 'unforgettable', 'indelible'],
      ['після себе', 'behind (after oneself)', 'behind', 'after oneself'],
    ], [
      ['Усе минає, а слова лишаються.', 'Everything passes, but words remain.', 'Everything passes, and words remain.', 'Everything passes, but the words remain.'],
      ['Він не залишив заповіту, тільки борги.', 'He left no will, only debts.', 'He did not leave a will, only debts.'],
      ['Вона залишила після себе сто листів і одну таємницю.', 'She left behind a hundred letters and one secret.'],
      ['Він справив на мене незабутнє враження.', 'He made an indelible impression on me.', 'He left an indelible impression on me.'],
      ['Борітеся — поборете!', 'Keep fighting and you will prevail!', 'Fight and you will win!', 'Keep fighting, you will win!', 'Fight and you will overcome!'],
    ]),
  ], { title: 'Голос на касеті', lines: [
    ['Остап', 'Я знайшов касету. На ній написано «Не слухати».', 'I have found a cassette. It says “Do not listen”.'],
    ['Мати', 'Це почерк твого прадіда. Вмикай.', "That is your great-grandfather's handwriting. Play it."],
    ['Голос', '«Якщо ви це слухаєте, то ви такі самі, як я».', '“If you are listening to this, then you are just like me”.'],
    ['Остап', 'Він сміється!', 'He is laughing!'],
    ['Голос', '«Скарбу немає. Є пісня. Її співала моя мати, а я не вмію записати нот».', '“There is no treasure. There is a song. My mother used to sing it, and I cannot write down notes”.'],
    ['Мати', 'Я знаю цю мелодію. Я співала її тобі.', 'I know that tune. I used to sing it to you.'],
    ['Остап', 'Вона ніде не записана?', 'Is it not written down anywhere?'],
    ['Мати', 'Записана. У нас.', 'It is. In us.'],
  ], q: [['What is written on the cassette?', ['Do not listen', 'Music', 'For Ostap']], ['What did the great-grandfather leave?', ['A song', 'Gold', 'A letter']], ['Where is the song kept, says the mother?', ['In the family', 'In a museum', 'In a book']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Prefixes change everything</h3>
    <p>From <b>писати</b>: <b>записати</b> note down, <b>підписати</b> sign, <b>переписати</b> rewrite, <b>описати</b> describe, <b>виписати</b> write out, <b>дописати</b> finish writing.</p>
    <h3>High, neutral, low</h3>
    <p><b>спочити / померти / здохнути</b>, <b>споживати / їсти / жерти</b>, <b>дружина / жінка</b>. Using the wrong one is funnier, or ruder, than a wrong ending.</p>
    <h3>Collective numbers</h3>
    <p>Children, young animals and mixed groups take <b>двоє, троє, четверо</b>: <b>двоє дітей, троє друзів</b>.</p>`, [
    L('Near-synonyms', [
      ['відрізняти', 'to distinguish', 'to tell apart'],
      ['відтінок', 'shade / tint', 'shade', 'tint'],
      ['синонімічний', 'synonymous'],
      ['буквальний', 'literal'],
      ['підтекст', 'subtext', 'undertone'],
    ], [
      ['«Самотній» і «сам» — не те саме.', 'The words “lonely” and “alone” are not the same.'],
      ['Не кожен відрізняє мудрість від знання.', 'Not everyone can tell wisdom from knowledge.', 'Not everyone distinguishes wisdom from knowledge.'],
      ['Кожне слово має свій відтінок.', 'Every word has its own shade.', 'Each word has its own shade.'],
      ['Буквальний переклад убив жарт.', 'The literal translation killed the joke.'],
      ['Читай підтекст, а не лише текст.', 'Read the subtext, not only the text.', 'Read the subtext, not just the text.'],
    ]),
    L('Register', [
      ['розмовний', 'colloquial', 'informal'],
      ['вишуканий', 'refined', 'elegant'],
      ['вульгарний', 'vulgar'],
      ['споживати', 'to consume (formal)', 'to consume'],
      ['дружина', 'wife', 'spouse'],
    ], [
      ['Він запитав, чи моя дружина споживає свинину.', 'He asked whether my wife consumes pork.', 'He asked if the spouse consumes pork.'],
      ['У розмовній мові так ніхто не каже.', 'Nobody talks like that in colloquial speech.', 'In colloquial speech nobody says that.'],
      ['Він то вишуканий, то вульгарний.', 'One moment he is refined, the next vulgar.', 'Sometimes he is refined, sometimes vulgar.'],
      ['Жоден словник не замінить чуття стилю.', 'No dictionary can replace a sense of style.', 'No dictionary will replace a feeling for style.'],
    ]),
    L('Sounding native', [
      ['чуття', 'feel / sense', 'feel', 'sense', 'intuition'],
      ['акцент', 'accent'],
      ['обмовка', 'slip of the tongue'],
      ['досвідчений', 'experienced', 'seasoned'],
      ['вправний', 'skilled / proficient', 'skilled', 'proficient', 'skilful'],
    ], [
      ['Це була обмовка, слово честі.', 'It was a slip of the tongue, I give you my word.', 'That was a slip of the tongue, I swear.'],
      ['Вона говорить вільно, хоч і з легким акцентом.', 'She speaks fluently, though with a slight trace of an accent.', 'He speaks fluently, though with a slight accent.'],
      ['Для ком потрібне чуття.', 'You need a feel for commas.'],
      ['Мені вже сняться сни українською.', 'I already have dreams in Ukrainian.', 'I already dream in Ukrainian.'],
      ['Паляниця лежить на полиці.', 'The loaf is lying on the shelf.', 'The bread is lying on the shelf.', 'The palianytsia is lying on the shelf.', 'The loaf is on the shelf.', 'A loaf is lying on the shelf.'],
    ]),
  ], { title: 'Останнє запитання', lines: [
    ['Викладачка', 'Це наше останнє заняття. Є запитання?', 'This is our last class. Any questions?'],
    ['Ганс', 'Одне. Коли я нарешті говоритиму як українець?', 'One. When will I finally speak like a Ukrainian?'],
    ['Викладачка', 'А що сталося?', 'What happened?'],
    ['Ганс', 'Сусідка пригостила мене пиріжками. Я сказав «дякую».', 'My neighbour offered me pies. I said “thank you”.'],
    ['Викладачка', 'І?', 'And?'],
    ['Ганс', "Вона образилася, що я взяв лише п'ять.", 'She was offended that I took only five.'],
    ['Викладачка', 'Це не мовна помилка. Це культурна катастрофа.', 'That is not a language mistake. That is a cultural catastrophe.'],
    ['Ганс', 'Я повернувся і взяв ще три.', 'I went back and took three more.'],
    ['Викладачка', 'Вітаю. Курс закінчено.', 'Congratulations. The course is finished.'],
  ], q: [['What does Hans want to know?', ['When he will speak like a Ukrainian', 'Where to buy pies', 'When the exam is']], ['Why was the neighbour offended?', ['He took too few pies', 'He did not say thank you', 'He came too late']], ['What does the teacher say at the end?', ['The course is finished', 'He must repeat the course', 'He should learn to bake']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'певною': 'certain (певною мірою = to some extent)', 'мірою': 'measure', 'наскільки': 'as far as', 'відомо': 'known', 'перевіряв': 'checked (man)',
  'випадковість': 'coincidence, chance', 'чекали': '(we) waited', 'малого': 'small (без малого = almost)', 'дозволю': '(I) will allow',
  'геній': 'genius', 'іронічно': 'ironically', 'заважає': 'gets in the way', 'зрозумів': 'understood (man)', 'натяку': 'hint', 'жарт': 'joke',
  'засміявся': 'laughed (man)', "м'яко": 'mildly', 'кажучи': 'speaking, putting it', 'захваті': 'delight', 'найвища': 'highest',
  'висловився': 'expressed himself', 'тримається': 'rests, holds', 'недомовленості': 'understatement', 'скупий': 'sparing', 'похвалу': 'praise',
  'сергійку': 'Serhiiko (name)', 'приготував': 'cooked (man)', 'несподіваний': 'unexpected', 'сміливий': 'brave', 'наступної': 'next',
  'неділі': 'Sunday', 'зроблю': '(I) will make', 'натяків': 'hints', 'борщі': 'borshch', 'ананас': 'pineapple', 'вступі': 'introduction',
  'викладено': 'set out', 'мету': 'aim', 'найцікавіше': 'most interesting', 'ховається': 'hides', 'виносках': 'footnotes', 'перевищувати': 'to exceed',
  'сторінки': 'page(s)', 'гіпотезу': 'hypothesis', 'підтверджено': 'confirmed', 'міркування': 'reasoning', 'спирається': 'rests, leans',
  'хибне': 'false', 'цих': 'these', 'висновків': 'conclusions', 'висновки': 'conclusions', 'довела': 'proved (woman)', 'різниця': 'difference',
  'істотна': 'significant', 'навів': 'put forward (man)', 'незаперечні': 'indisputable', 'докази': 'evidence', 'доказах': 'evidence',
  'посилається': 'refers', 'цитату': 'quotation', 'вирвали': '(they) tore out', 'контексту': 'context', 'налічує': 'numbers, contains',
  'позицій': 'items', 'звинуватили': '(they) accused', 'плагіаті': 'plagiarism', 'надто': 'too, overly', 'надійне': 'reliable', 'новизна': 'novelty',
  'вашої': 'your', 'ваша': 'your', 'професора': 'professor', 'кожної': 'every', 'дисертації': 'dissertation', 'методологія': 'methodology',
  'шерсть': 'hair, fur', 'дисертацій': 'dissertations', 'зразків': 'samples', 'огляд': 'review', 'літератури': 'literature', "найм'якший": 'softest',
  'обмеження': 'limitation', 'відмовився': 'refused (man)', "інтерв'ю": 'interview', 'зайшли': '(they) went in, came to',
  'глухий': 'deaf (глухий кут = dead end)', 'кут': 'corner', 'мусить': 'must', 'наполягти': 'to insist', 'ставки': 'stakes', 'зависокі': 'too high',
  'поспішати': 'to hurry', 'найважливіше': 'most important', 'вирішується': 'is decided', 'кулуарах': 'lobbies, behind the scenes',
  'держави': 'states', 'розірвали': '(they) broke off', 'дипломатичні': 'diplomatic', 'відносини': 'relations', 'протрималося': 'lasted, held',
  'добу': 'day and night', 'мирову': 'peace (adj.)', 'уклали': '(they) concluded', 'користь': 'benefit, favour', 'обох': 'both',
  'видавець': 'publisher', 'авторці': 'author (woman)', 'назустріч': 'towards (піти назустріч = to accommodate)',
  'виторгуємо': '(we) will gain by bargaining', 'мир': 'peace', 'сварка': 'quarrel', 'розійшлися': '(they) parted', 'взаємною': 'mutual',
  'згодою': 'agreement', "дев'ята": 'nine', 'пропоную': '(I) propose', 'десяту': 'ten', 'базар': 'market', 'нагадувань': 'reminders',
  "п'ятнадцять": 'fifteen', 'прибрана': 'tidy', 'порадитися': 'to consult', 'юристом': 'lawyer', 'яким': 'what, which', 'татом': 'Dad',
  'татові': 'Dad', 'погоджуйся': 'agree (command)', 'пропозицію': 'offer', 'передай': 'tell, pass on (command)', 'миє': 'washes', 'посуд': 'dishes',
  'переговорів': 'negotiations', 'вимагав': 'demanded (man)', "п'яти": 'five', "ув'язнення": 'imprisonment', 'просив': 'asked for (man)',
  'виправдання': 'acquittal', 'висунули': '(they) put forward', 'шахрайстві': 'fraud', 'справа': 'case, matter', 'трималася': 'rested, held (woman)',
  'непрямих': 'indirect', 'залізне': 'iron', 'дверній': 'door (adj.)', 'ручці': 'handle', 'знайшли': '(they) found', 'відбитки': 'prints',
  'пальця': 'finger', 'пальців': 'fingers', 'сумніви': 'doubts', 'тлумачаться': '(they) are interpreted', 'обвинуваченого': 'accused',
  'неправдиві': 'false', 'передбачене': 'provided for', 'узяв': 'took (man)', 'взяв': 'took (man)', 'уваги': 'attention, account',
  "пом'якшувальні": 'mitigating', 'обставини': 'circumstances', 'обставин': 'circumstances', 'виправдали': '(they) acquitted', 'брак': 'lack',
  'перемогла': 'won, prevailed', 'літри': 'litres', 'вишневого': 'cherry (adj.)', 'вишневих': 'cherry (adj.)', 'варення': 'jam', 'честь': 'honour',
  'честі': 'honour', 'сплю': '(I) sleep', 'подушка': 'pillow', 'вся': 'whole, all', 'плямах': 'stains', 'підставили': '(they) framed',
  'призначає': 'orders, assigns', 'зібрати': 'to pick', 'вишень': 'cherries', 'банку': 'jar', 'суду': 'court', 'відтворити': 'to reproduce',
  'замала': 'too small', 'контрольна': 'control (adj.)', 'група': 'group', 'плацебо': 'placebo', 'похибку': 'error, margin of error', 'стару': 'old',
  'теорію': 'theory', "зв'язок": 'link', 'чогось': 'something', 'випливає': 'follows', 'збіг': 'coincidence', 'залишаюся': '(I) remain',
  'скептичною': 'sceptical', 'бачу': '(I) see', 'все-таки': 'still, all the same', 'крутиться': 'turns', 'прориви': 'breakthroughs',
  'приходять': '(they) come', 'допитлива': 'inquisitive', 'початок': 'beginning', 'науковця': 'scientist', 'діра': 'hole', 'виходить': 'comes out',
  'комора': 'pantry', 'зупиняється': 'stops', "дев'яносто": 'ninety', 'третій': 'third', 'потрапляє': 'gets into', 'назавжди': 'for ever',
  'санчатами': 'sledge', 'неповна': 'incomplete', 'нема': 'there is no', 'диму': 'smoke', 'край': 'region, land', 'вовків': 'wolves',
  'ходити': 'to go', 'брехнею': 'lies', 'пройдеш': '(you) will pass through', 'вернешся': '(you) will return', 'грім': 'thunder',
  'серед': 'in the middle of', 'ясного': 'clear', 'неба': 'sky', 'подзвонила': 'rang (woman)', 'камінь': 'stone', 'впав': 'fell', 'золоте': 'golden',
  'серце': 'heart', 'врешті': 'in the end', 'урвався': 'snapped, ran out', 'терпець': 'patience', 'знаходив': 'found (man)', 'місця': 'place',
  'подзвонив': 'rang (man)', 'ходи': 'go, walk (command)', 'околясом': 'in a roundabout way', 'дозволила': 'let, allowed (woman)',
  'обвести': 'to lead around (обвести круг пальця = to hoodwink)', 'круг': 'around', 'іспиті': 'exam', 'лив': 'poured (man)',
  'пошили': '(they) sewed, made (пошити в дурні = to make a fool of)', 'дурні': 'fools', 'встає': 'gets up', 'бог': 'God', 'їдеш': '(you) ride',
  'будеш': '(you) will be', 'труда': 'toil', 'плода': 'fruit', 'вовк': 'wolf', 'втече': 'will run away', 'запитав': 'asked (man)',
  'усьому': 'everything (for)', 'пізно': 'late', 'подивлюся': '(I) will look', 'телефоні': 'phone', 'йдемо': '(we) are going',
  'жартуєш': '(you) are joking', 'парся': 'sweat, stress (command, slang)', 'впораємося': '(we) will manage', 'хвилинку': 'minute',
  'розрулю': '(I) will sort out', 'дядько': 'old guy, uncle', 'повний': 'complete', 'заливай': 'tell tall tales (command)', 'бісить': 'annoys',
  'дрібниця': 'trifle', 'вдієш': "(you) will do (нічого не вдієш = it can't be helped)", 'пішки': 'on foot', 'допомогу': 'help', 'проблем': 'problems',
  'зранку': 'in the morning', 'дорозі': 'road', 'го': "let's go (slang)", 'написала': 'wrote (woman)', 'чату': 'chat', 'пенсіонерів': 'pensioners',
  'такі': 'such, like that', 'таких': 'such, like that', 'відповіла': 'answered (woman)', 'пані': 'Mrs', 'стася': 'Stasia (name)',
  'норм': 'fine (slang)', 'тупи': 'be slow (command, slang)', 'вживай': 'use (command)', 'слів': 'words', 'некультурно': 'impolite', 'рядку': 'line',
  'складів': 'syllables', 'строфу': 'stanza', 'строфі': 'stanza', "напам'ять": 'by heart', 'кліткою': 'cage', 'крилом': 'wing',
  'декламувала': 'recited (woman)', 'тихо': 'quietly', 'спускалися': '(they) came down', 'завіса': 'curtain', 'гучніший': 'louder', 'крик': 'shout',
  'сягала': 'reached (woman)', 'вікна': 'window', 'реве': 'roars', 'стогне': 'groans', 'дніпр': 'Dnipro', 'широкий': 'wide', 'таланту': 'talent',
  'перекладач': 'translator', 'зберіг': 'kept (man)', 'ритм': 'rhythm', 'ужив': 'used (man)', 'влучне': 'apt', 'архаїзми': 'archaisms',
  'надають': '(they) lend', 'тексту': 'text', 'урочистості': 'solemnity', 'морков': 'carrot', 'морква': 'carrot', 'моркву': 'carrot',
  'орисю': 'Orysia (name)', 'серйозний': 'serious', 'несерйозна': 'frivolous', 'чистив': 'peeled (man)', 'кров': 'blood', 'пиши': 'write (command)',
  'рими': 'rhyme', 'чистиш': '(you) are peeling', 'повішу': '(I) will hang', 'довго': 'for a long time', 'мовчали': '(they) were silent',
  'листопаді': 'November', 'запалюємо': '(we) light', 'свічку': 'candle', 'вікні': 'window', 'нехай': 'may, let', 'повториться': 'will happen again',
  'передавали': '(they) passed on', 'матері': 'mother', 'доньки': 'daughter', 'пісні': 'songs', 'єдине': 'the only thing', 'батька': 'father',
  'кожному': 'every', 'шухляда': 'drawer', 'дна': 'bottom', 'лишаються': '(they) remain', 'залишив': 'left (man)', 'заповіту': 'will',
  'залишила': 'left (woman)', 'листів': 'letters', 'таємницю': 'secret', 'справив': 'made (an impression, man)', 'незабутнє': 'unforgettable',
  'враження': 'impression', 'борітеся': 'fight (command)', 'поборете': '(you) will prevail', 'касету': 'cassette', 'почерк': 'handwriting',
  'прадіда': 'great-grandfather', 'вмикай': 'switch on (command)', 'слухаєте': '(you) are listening', 'сміється': 'is laughing', 'скарбу': 'treasure',
  'співала': 'sang (woman)', 'вмію': '(I) can, know how', 'записати': 'to write down', 'нот': 'notes', 'мелодію': 'melody', 'записана': 'written down',
  'самотній': 'lonely', 'відрізняє': 'tells apart', 'мудрість': 'wisdom', 'переклад': 'translation', 'убив': 'killed (man)', 'читай': 'read (command)',
  'споживає': 'consumes', 'свинину': 'pork', 'розмовній': 'spoken, colloquial', 'мові': 'language', 'стилю': 'style', 'легким': 'light',
  'акцентом': 'accent', 'ком': 'commas', 'сняться': '(they) are dreamt', 'сни': 'dreams', 'паляниця': 'round loaf', 'лежить': 'lies',
  'полиці': 'shelf', 'наше': 'our', 'останнє': 'last', 'говоритиму': '(I) will speak', 'українець': 'a Ukrainian', 'сусідка': 'neighbour (woman)',
  'пригостила': 'treated (woman)', 'пиріжками': 'pies', 'образилася': 'was offended (woman)', 'мовна': 'language (adj.)', 'культурна': 'cultural',
  'катастрофа': 'catastrophe', 'вітаю': 'congratulations', 'закінчено': 'finished',
});
})();
