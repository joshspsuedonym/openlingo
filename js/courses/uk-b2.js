// OpenLingo: Ukrainian course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a story.
// Same formats as uk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.uk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>Participles as adjectives</h3>
    <p><b>-ний, -тий</b> describe what was done: <b>підписаний договір</b> = a signed contract. For “who is doing”, Ukrainian prefers a clause: <b>студент, який працює</b> = a working student.</p>
    <h3>Applying for</h3>
    <p><b>претендувати на</b> + accusative = to apply for, to be a candidate for: <b>Я претендую на цю посаду.</b></p>
    <h3>On condition that</h3>
    <p><b>за умови, що</b> = on condition that: <b>Я погоджуся за умови, що отримаю підвищення зарплати.</b></p>`, [
    L('Applying', [
      ['посада', 'position (job)', 'position', 'post'],
      ['кандидат', 'candidate', 'applicant'],
      ['навичка', 'skill', 'ability'],
      ['резюме', 'CV', 'résumé', 'resume'],
      ['вимоги', 'requirements'],
      ['найняти', 'to employ', 'to hire'],
    ], [
      ['Я претендую на посаду менеджера.', 'I am applying for the position of manager.', "I am applying for the manager's position.", "I am applying for a manager's position.", 'I am applying for the job of manager.'],
      ['Кандидати мають знати дві мови.', 'Candidates must know two languages.', 'Applicants must know two languages.', 'Candidates have to know two languages.', 'The candidates must know two languages.', '~Кандидати повинні знати дві мови.'],
      ['Компанія найняла десятьох нових людей.', 'The company hired ten new people.', 'The company has hired ten new people.', 'The company employed ten new people.', 'The company took on ten new people.', '~Компанія найняла десять нових людей.'],
      ["Надішліть, будь ласка, своє резюме до п'ятниці.", 'Please send your CV by Friday.', 'Please send your résumé by Friday.', 'Send your CV by Friday, please.', 'Please send in your CV by Friday.', 'Please send your resume by Friday.'],
      ['Я відповідаю всім вимогам.', 'I meet all the requirements.', 'I meet all requirements.', 'I fulfil all the requirements.'],
    ]),
    L('Getting ahead', [
      ['підвищення', 'promotion / increase', 'promotion', 'increase', 'rise'],
      ['премія', 'bonus', 'award'],
      ['завдання', 'task'],
      ['відповідальний', 'responsible'],
      ['цінувати', 'to appreciate', 'to value'],
      ['продуктивність', 'efficiency', 'productivity'],
    ], [
      ['Вона отримала підвищення лише через рік.', 'She got a promotion after only a year.', 'She got a promotion after just a year.', 'She was promoted after only a year.', 'She was promoted after just a year.', 'She only got a promotion after a year.'],
      ['Я попрошу в начальника підвищення зарплати.', 'I will ask the boss for a pay rise.', 'I will ask my boss for a raise.', 'I will ask the boss for a raise.', 'I will ask my boss for a pay rise.', 'I am going to ask my boss for a raise.'],
      ['Ніхто не цінує моєї роботи.', 'Nobody appreciates my work.', 'No one appreciates my work.', 'Nobody values my work.', 'No one values my work.', '~Ніхто не цінує мою роботу.'],
      ['Хто відповідальний за це завдання?', 'Who is responsible for this task?', 'Who is in charge of this task?', '~Хто відповідає за це завдання?'],
      ['Під музику я працюю швидше.', 'I work faster with music.', 'I work faster with music on.', 'I work faster to music.', 'With music I work faster.'],
      ['Я погоджуся за умови, що матиму більше часу.', 'I will agree, on condition that I get more time.', 'I will agree on condition that I get more time.', 'I will agree on the condition that I have more time.', 'I will agree on condition that I have more time.', 'I will agree provided that I have more time.', 'I will agree if I get more time.'],
    ]),
    L('Changing jobs', [
      ['звільнити', 'to fire / to free', 'to fire', 'to dismiss', 'to free'],
      ['безробіття', 'unemployment'],
      ['пенсія', 'retirement / pension', 'retirement', 'pension'],
      ['ризик', 'risk'],
      ['професія', 'profession', 'occupation'],
      ['звільнитися', 'to resign', 'to quit', 'to leave a job'],
    ], [
      ['Його звільнили без попередження.', 'They fired him without warning.', 'He was fired without warning.', 'He was dismissed without warning.', 'He was sacked without warning.', 'They dismissed him without warning.'],
      ['У понеділок я подала заяву на звільнення.', 'I handed in my notice on Monday.', 'I resigned on Monday.', 'On Monday I handed in my notice.', 'On Monday I resigned.', 'I handed in my resignation on Monday.', '~У понеділок я подав заяву на звільнення.', '~У понеділок я подала заяву про звільнення.', '~У понеділок я подав заяву про звільнення.'],
      ['Попри ризик, він вирішив відкрити власну компанію.', 'Despite the risk, he decided to open his own company.', 'Despite the risk, he decided to start his own company.', 'In spite of the risk, he decided to open his own company.', 'In spite of the risk, he decided to start his own company.', 'Despite the risk, he decided to start his own business.', '~Незважаючи на ризик, він вирішив відкрити власну компанію.'],
      ['Через два роки я виходжу на пенсію.', 'I am retiring in two years.', 'In two years I am retiring.', 'I retire in two years.', 'I will retire in two years.', 'In two years I will retire.'],
      ['Я ніколи не шкодував, що пішов.', 'I have never regretted leaving.', 'I never regretted leaving.', 'I have never regretted that I left.', 'I never regretted that I left.', '~Я ніколи не шкодувала, що пішла.'],
    ]),
  ], { title: 'Вовк на пенсії', lines: [
    ['Журналістка', 'Пане Романе, ви сорок років грали вовка в дитячому театрі.', "Mr Roman, you played the wolf in a children's theatre for forty years."],
    ['Роман', 'Сорок два. Три покоління дітей плакали через мене.', 'Forty-two. Three generations of children cried because of me.'],
    ['Журналістка', 'Не хотіли зіграти когось доброго?', 'Did you never want to play somebody kind?'],
    ['Роман', 'Одного разу зіграв зайця. Діти все одно тікали.', 'I once played a hare. The children ran away all the same.'],
    ['Журналістка', 'І ось ви виходите на пенсію. Що далі?', 'And now you are retiring. What next?'],
    ['Роман', 'Онука йде в перший клас. Я водитиму її до школи.', 'My granddaughter is starting school. I will be walking her there.'],
    ['Журналістка', 'Вона вас не боїться?', 'Is she not afraid of you?'],
    ['Роман', 'Вона? Вона каже: «Діду, рикни на того хлопця».', 'Her? She says: “Grandpa, growl at that boy”.'],
  ], q: [['What role did Roman play?', ['A wolf', 'A king', 'A policeman']], ['What happened when he played a hare?', ['The children still ran away', 'The children laughed', 'He forgot the words']], ['What will he do now?', ['Take his granddaughter to school', 'Open a theatre', 'Write a book']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>Allegedly</h3>
    <p><b>кажуть, що</b> = they say that, <b>нібито</b> = allegedly, <b>начебто</b> = apparently. All mean that you have it from others.</p>
    <h3>According to</h3>
    <p><b>за словами</b> + genitive (a person's words) and <b>згідно з</b> + instrumental (a document): <b>за словами міністра, згідно зі звітом</b>.</p>
    <h3>I doubt whether</h3>
    <p><b>сумніваюся, що</b> or <b>сумніваюся, чи</b> = I doubt that: <b>Сумніваюся, що це правда.</b></p>`, [
    L('The news', [
      ['заголовок', 'headline'],
      ['журналіст', 'journalist'],
      ['джерело', 'source / spring (of water)', 'source', 'spring'],
      ['неупереджений', 'impartial', 'unbiased'],
      ['поширювати', 'to spread', 'to spread (information)'],
      ['подія', 'event'],
    ], [
      ['Багато людей читають лише заголовки.', 'Many people read only the headlines.', 'Many people only read headlines.', 'Many people only read the headlines.', 'A lot of people only read the headlines.', 'A lot of people read only the headlines.'],
      ['Журналістка не розкрила джерела.', 'The journalist did not reveal the source.', 'The journalist did not reveal her source.', 'The journalist did not disclose the source.', 'The journalist did not disclose her source.'],
      ['Жодна газета не є цілком неупередженою.', 'No newspaper is completely impartial.', 'No newspaper is completely unbiased.', 'No newspaper is entirely impartial.', 'No newspaper is entirely unbiased.', 'No newspaper is totally impartial.'],
      ['Згідно зі звітом, ситуація погіршилася.', 'According to the report, the situation has got worse.', 'According to the report, the situation has worsened.', 'According to the report, the situation got worse.', 'According to the report, the situation worsened.', 'According to the report, the situation has deteriorated.', 'According to the report, the situation has gotten worse.'],
      ['Поширили неправдиву інформацію.', 'False information was spread.', 'False information has been spread.', 'They spread false information.', 'Someone spread false information.'],
    ]),
    L('Social networks', [
      ['соціальні мережі', 'social media'],
      ['поділитися', 'to share', 'share'],
      ['коментар', 'comment'],
      ['шахрайство', 'fraud', 'scam'],
      ['сумніватися', 'to doubt'],
      ['приватність', 'privacy'],
    ], [
      ['Ми проводимо забагато часу в соціальних мережах.', 'We spend too much time on social media.', 'We spend too much time on social networks.', '~Ми проводимо забагато часу в соцмережах.'],
      ['Сумніваюся, що це фото справжнє.', 'I doubt that this photo is real.', 'I doubt this photo is real.', 'I doubt that this picture is real.', 'I doubt that this photo is genuine.', 'I doubt this photo is genuine.', '~Я сумніваюся, що це справжнє фото.'],
      ['Перш ніж чимось поділитися, перевір джерело.', 'Before you share something, check the source.', 'Before sharing something, check the source.', 'Check the source before you share something.', 'Before you share anything, check the source.', '~Перш ніж чимось поділитися, перевірте джерело.'],
      ['Я не читаю коментарів під статтями.', 'I do not read the comments under articles.', 'I do not read comments under articles.', 'I do not read comments below articles.', '~Я не читаю коментарі під статтями.'],
      ['Обережно, це може бути шахрайство.', 'Be careful, it may be a scam.', 'Be careful, it might be a scam.', 'Be careful, this could be a scam.', 'Careful, it may be a scam.', 'Careful, it could be a scam.', 'Be careful, it could be a scam.', 'Careful, this could be a scam.', 'Be careful, it may be fraud.'],
    ]),
    L('Public opinion', [
      ['опитування', 'survey', 'questionnaire', 'poll'],
      ['більшість', 'majority', 'most'],
      ['меншість', 'minority'],
      ['впливати', 'to influence', 'to affect'],
      ['обурення', 'outrage', 'indignation'],
      ['точка зору', 'point of view', 'viewpoint'],
    ], [
      ['Більшість опитаних — за.', 'The majority of those surveyed are in favour.', 'Most of those surveyed are in favour.', 'Most of those surveyed are in favor.', 'Most respondents are in favour.', 'The majority of respondents are in favour.', 'The majority of those surveyed are in favor.'],
      ['Реклама впливає на нас більше, ніж ми думаємо.', 'Advertising influences us more than we think.', 'Advertising affects us more than we think.', 'Advertisements influence us more than we think.', 'Adverts influence us more than we think.', 'Ads influence us more than we think.'],
      ['Слова міністра викликали обурення.', "The minister's words caused outrage.", "The minister's words sparked outrage.", "The minister's words provoked outrage.", 'The words of the minister caused outrage.'],
      ['З моєї точки зору, це помилка.', 'From my point of view it is a mistake.', 'From my point of view, this is a mistake.', 'From my point of view, that is a mistake.', 'In my view, this is a mistake.', '~На мою думку, це помилка.', '~З мого погляду, це помилка.'],
      ['Меншість теж має право голосу.', 'The minority also has the right to speak.', 'The minority has a voice too.', 'The minority also has the right to vote.', 'The minority has the right to vote too.', '~Меншість також має право голосу.'],
    ]),
  ], { title: 'Помилка в газеті', lines: [
    ['Редакторка', 'Юхиме, ти читав свою статтю після друку?', 'Yukhym, did you read your article after it was printed?'],
    ['Юхим', 'Ні. А що там?', 'No. Why, what is in it?'],
    ['Редакторка', '«Мер відкрив новий міст і сам по ньому пролетів».', '“The mayor opened a new bridge and flew across it himself”.'],
    ['Юхим', 'Проїхав! Я писав «проїхав»!', 'Drove! I wrote “drove”!'],
    ['Редакторка', 'Читачі дзвонять з ранку. Питають, коли він літатиме знову.', 'Readers have been calling since morning. They are asking when he will fly again.'],
    ['Юхим', 'Напишемо спростування?', 'Shall we publish a correction?'],
    ['Редакторка', 'Мер просить не писати. Його рейтинг зріс на десять відсотків.', 'The mayor asks us not to. His rating has gone up by ten per cent.'],
  ], q: [['What was the mistake in the article?', ['The mayor “flew”', 'The mayor “fell”', 'The bridge “sank”']], ['What do the readers want to know?', ['When he will fly again', 'Who wrote it', 'How much the bridge cost']], ['Why is there no correction?', ['The mayor likes the effect', 'There is no space', 'Nobody noticed']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>The more … the more</h3>
    <p><b>що … то</b> or <b>чим … тим</b> with comparatives: <b>Що менше ти спиш, то більше їси.</b></p>
    <h3>While doing, having done</h3>
    <p><b>-учи, -ачи</b> = while doing: <b>Читаючи, я слухаю музику.</b> <b>-вши</b> = having done: <b>Прочитавши листа, вона вийшла.</b> The subject must be the same in both parts.</p>
    <h3>Thanks to, because of</h3>
    <p><b>завдяки</b> + dative for good results, <b>через</b> + accusative for bad ones: <b>завдяки тобі, через тебе</b>.</p>`, [
    L('Research', [
      ['дослідження', 'research / study', 'research', 'study'],
      ['науковець', 'scientist'],
      ['відкриття', 'discovery'],
      ['доказ', 'proof / evidence', 'proof', 'evidence'],
      ['результат', 'result', 'score'],
      ['експериментальний', 'experimental'],
    ], [
      ['Дослідження тривало понад десять років.', 'The study lasted more than ten years.', 'The study lasted over ten years.', 'The research lasted more than ten years.', 'The research lasted over ten years.', '~Дослідження тривало більше десяти років.'],
      ['Результати суперечать теорії.', 'The results contradict the theory.'],
      ['Це відкриття було справою випадку.', 'This discovery was a matter of chance.', 'The discovery was a matter of chance.'],
      ['Науковці повторили експеримент тричі.', 'The scientists repeated the experiment three times.', 'Scientists repeated the experiment three times.', 'The researchers repeated the experiment three times.', '~Вчені повторили експеримент тричі.'],
      ['Ілля Мечников отримав Нобелівську премію 1908 року.', 'Ilya Mechnikov received the Nobel Prize in 1908.', 'Illia Mechnikov received the Nobel Prize in 1908.', 'Ilya Mechnikov won the Nobel Prize in 1908.', 'Illia Mechnikov won the Nobel Prize in 1908.', 'Ilya Mechnikov got the Nobel Prize in 1908.', '~Ілля Мечников отримав Нобелівську премію у 1908 році.'],
    ]),
    L('Healthy habits', [
      ['звичка', 'habit'],
      ['харчування', 'nutrition', 'diet'],
      ['шкідливий', 'harmful'],
      ['запобігати', 'to prevent'],
      ['вага', 'weight', 'weight'],
      ['залежність', 'addiction / dependence', 'addiction', 'dependence'],
    ], [
      ['Важко змінити звички всього життя.', 'It is hard to change the habits of a lifetime.', 'It is hard to change lifelong habits.', 'It is difficult to change the habits of a lifetime.', 'It is difficult to change lifelong habits.'],
      ['Що менше ти спиш, то більше їси.', 'The less you sleep, the more you eat.', '~Чим менше ти спиш, тим більше їси.', '~Що менше ви спите, то більше їсте.'],
      ["Куріння шкодить здоров'ю.", 'Smoking is harmful to health.', 'Smoking is bad for your health.', 'Smoking harms your health.', 'Smoking is harmful to your health.', 'Smoking damages your health.', "~Паління шкодить здоров'ю."],
      ['Рух запобігає багатьом хворобам.', 'Exercise prevents many diseases.', 'Exercise prevents many illnesses.', 'Movement prevents many diseases.', 'Physical activity prevents many diseases.'],
      ['Він схуд, не голодуючи.', 'He lost weight without starving.', 'He lost weight without starving himself.', 'He lost weight without going hungry.'],
    ]),
    L('The health system', [
      ['пацієнт', 'patient'],
      ['лікування', 'treatment'],
      ['догляд', 'care'],
      ['медсестра', 'nurse'],
      ['вакцина', 'vaccine'],
      ['направлення', 'referral'],
    ], [
      ['На прийом до спеціаліста чекають місяцями.', 'You wait months for an appointment with a specialist.', 'People wait months to see a specialist.', 'People wait months for an appointment with a specialist.', 'You have to wait months to see a specialist.', 'You wait months to see a specialist.', '~На прийом до фахівця чекають місяцями.'],
      ['У вас є направлення?', 'Do you have a referral?', 'Have you got a referral?', '~Ви маєте направлення?'],
      ['По всій країні бракує медсестер.', 'There is a shortage of nurses all over the country.', 'There is a shortage of nurses throughout the country.', 'There is a shortage of nurses across the country.', 'There are not enough nurses across the country.', 'There is a lack of nurses all over the country.', '~По всій країні не вистачає медсестер.'],
      ['Лікування дало кращі результати, ніж очікували.', 'The treatment brought better results than expected.', 'The treatment gave better results than expected.', 'The treatment produced better results than expected.', '~Лікування дало кращі результати, ніж очікувалося.'],
      ['Завдяки вакцині кількість випадків зменшилася вдвічі.', 'Thanks to the vaccine, the number of cases fell by half.', 'Thanks to the vaccine the number of cases fell by half.', 'Thanks to the vaccine, the number of cases halved.', 'Thanks to the vaccine, the number of cases was halved.', 'Thanks to the vaccine, the number of cases has halved.'],
      ['Пацієнта виписали з лікарні вчора.', 'The patient was discharged from hospital yesterday.', 'The patient was discharged from the hospital yesterday.', 'Yesterday the patient was discharged from hospital.', 'They discharged the patient from hospital yesterday.'],
    ]),
  ], { title: 'Експеримент', lines: [
    ['Професорка', 'Отже, миша мала знайти сир у лабіринті.', 'So, the mouse had to find the cheese in the maze.'],
    ['Аспірант', 'Перша миша знайшла за сорок секунд.', 'The first mouse found it in forty seconds.'],
    ['Професорка', 'А друга?', 'And the second?'],
    ['Аспірант', 'Друга сіла на вході й чекала.', 'The second sat down at the entrance and waited.'],
    ['Професорка', 'На що?', 'For what?'],
    ['Аспірант', 'На першу. І забрала в неї сир.', 'For the first one. And took the cheese off it.'],
    ['Професорка', 'Цікаво. І що ви записали в результатах?', 'Interesting. And what did you write in the results?'],
    ['Аспірант', 'Що нам потрібен лабіринт для людей.', 'That we need a maze for people.'],
  ], q: [['How fast was the first mouse?', ['Forty seconds', 'Four minutes', 'An hour']], ['What did the second mouse do?', ['Waited and took the cheese', 'Slept', 'Found another way']], ['What did the student conclude?', ['People should be tested too', 'Mice dislike cheese', 'The maze was broken']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>Unless</h3>
    <p><b>хіба що</b> or <b>якщо … не</b> = unless: <b>Буде запізно, якщо ми не почнемо діяти.</b></p>
    <h3>More and more</h3>
    <p><b>дедалі</b> or <b>усе</b> + comparative: <b>дедалі тепліше</b> = warmer and warmer, <b>дедалі більше</b> = more and more.</p>
    <h3>By 2050</h3>
    <p><b>до 2050 року</b> = by 2050. Only the last word is an ordinal: <b>до дві тисячі п'ятдесятого року</b>.</p>`, [
    L('The climate', [
      ['зміна клімату', 'climate change'],
      ['посуха', 'drought'],
      ['повінь', 'flood'],
      ['танути', 'to melt'],
      ['спека', 'heatwave / heat', 'heatwave', 'heat'],
      ['загроза', 'threat', 'danger'],
    ], [
      ['Льодовики тануть дедалі швидше.', 'The glaciers are melting faster and faster.', 'Glaciers are melting faster and faster.', 'The glaciers are melting ever faster.', 'Glaciers are melting ever faster.', '~Льодовики тануть усе швидше.'],
      ['Повені трапляються частіше, ніж двадцять років тому.', 'Floods happen more often than twenty years ago.', 'Floods occur more often than twenty years ago.', 'Floods happen more often than they did twenty years ago.', 'Floods are more common than twenty years ago.', 'Floods are more frequent than twenty years ago.'],
      ['Через посуху закінчилася вода.', 'Because of the drought, the water ran out.', 'Because of the drought there was no water.', 'The water ran out because of the drought.', 'Due to the drought, the water ran out.', 'Because of the drought, we ran out of water.'],
      ['Буде запізно, якщо ми не почнемо діяти.', 'It will be too late unless we start to act.', 'It will be too late, unless we start acting.', 'It will be too late if we do not start to act.', 'It will be too late if we do not start acting.', 'It will be too late if we do not act.', 'If we do not start acting, it will be too late.'],
      ['Спека особливо виснажує літніх людей.', 'Heatwaves are especially tiring for older people.', 'The heat is especially tiring for older people.', 'The heat is particularly tiring for older people.', 'The heat is especially exhausting for older people.', 'The heat especially exhausts elderly people.', 'The heat is especially tiring for elderly people.'],
    ]),
    L('Energy', [
      ['вугілля', 'coal'],
      ['відновлювані джерела', 'renewable sources', 'renewables'],
      ['споживання', 'consumption', 'use'],
      ['електростанція', 'power station', 'power plant'],
      ['електрика', 'electricity / current', 'electricity', 'current'],
      ['марнувати', 'to waste'],
    ], [
      ['Країна відмовляється від вугілля.', 'The country is moving away from coal.', 'The country is giving up coal.', 'The country is phasing out coal.', 'The country is abandoning coal.'],
      ['Ми марнуємо третину їжі.', 'We waste a third of our food.', 'We waste one third of our food.', 'We waste a third of the food.', 'We are wasting a third of our food.'],
      ['У нас на даху сонячні панелі.', 'We have solar panels on the roof.', 'We have solar panels on our roof.', 'There are solar panels on our roof.'],
      ['Треба зменшити споживання енергії.', 'We must reduce energy consumption.', 'We need to reduce energy consumption.', 'We have to reduce energy consumption.', 'Energy consumption must be reduced.', 'We need to cut energy consumption.', '~Потрібно зменшити споживання енергії.'],
      ['Вчора три години не було світла.', 'There was no electricity for three hours yesterday.', 'Yesterday there was no electricity for three hours.', 'The power was out for three hours yesterday.', 'Yesterday the power was out for three hours.', 'There was no power for three hours yesterday.', 'The electricity was out for three hours yesterday.'],
      ['Електрика з вітру дедалі дешевша.', 'Electricity from wind is getting cheaper and cheaper.', 'Wind power is getting cheaper and cheaper.', 'Electricity from wind is becoming cheaper and cheaper.', 'Wind power is becoming cheaper and cheaper.', '~Електроенергія з вітру дедалі дешевша.'],
    ]),
    L('Solutions', [
      ['вихід', 'way out / exit', 'way out', 'exit', 'solution'],
      ['очищати', 'to purify / to clean', 'to purify', 'to clean'],
      ['засіб', 'means / remedy', 'means', 'remedy'],
      ['садити', 'to plant'],
      ['повторно', 'again', 'once more'],
      ['сталий', 'sustainable / constant', 'sustainable', 'constant'],
    ], [
      ['Дерева очищають повітря.', 'Trees clean the air.', 'Trees purify the air.'],
      ['За одні вихідні посадили тисячу дерев.', 'A thousand trees were planted in one weekend.', 'In one weekend a thousand trees were planted.', 'They planted a thousand trees in one weekend.', 'In one weekend they planted a thousand trees.'],
      ['Краще використати повторно, ніж викинути.', 'It is better to reuse than to throw away.', 'Better to reuse than to throw away.', 'It is better to reuse than throw away.'],
      ['До 2050 року місто хоче стати кліматично нейтральним.', 'By 2050 the city wants to be climate neutral.', 'The city wants to be climate neutral by 2050.', 'By 2050 the city wants to become climate neutral.', 'The city wants to become climate neutral by 2050.'],
      ['Немає одного простого рішення.', 'There is no single simple solution.', 'There is no one simple solution.', 'There is no single easy solution.', 'There is not one simple solution.'],
      ['Уряд оголосив термінові заходи.', 'The government announced urgent measures.', 'The government has announced urgent measures.', 'The government announced emergency measures.', 'The government has announced emergency measures.'],
    ]),
  ], { title: 'Сад на даху', lines: [
    ['Мирослава', 'Я хочу посадити сад на даху нашого будинку.', 'I want to plant a garden on the roof of our building.'],
    ['Сусід', "На дев'ятому поверсі? Дерева?", 'On the ninth floor? Trees?'],
    ['Мирослава', 'Помідори, полуницю, трохи квітів. Улітку в будинку буде прохолодніше.', 'Tomatoes, strawberries, a few flowers. In summer the building will be cooler.'],
    ['Сусід', 'А якщо протікатиме стеля?', 'And if the ceiling leaks?'],
    ['Мирослава', 'Інженер усе перевірив.', 'An engineer has checked everything.'],
    ['Сусід', 'Хто поливатиме, коли ви у відпустці?', 'Who will water it when you are on holiday?'],
    ['Мирослава', 'Я думала про вас. Ви ж самі казали, що сумуєте за селом.', 'I was thinking of you. You did say yourself that you miss the village.'],
    ['Сусід', '…Полуницю садіть ближче до ліфта. У мене коліна.', '…Plant the strawberries closer to the lift. I have bad knees.'],
  ], q: [['Where will the garden be?', ['On the roof', 'In the yard', 'On the balcony']], ['What will be better in summer?', ['The building will be cooler', 'There will be less noise', 'The lift will work']], ['How does the neighbour react in the end?', ['He agrees to help', 'He calls the police', 'He moves out']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>Not … but</h3>
    <p>After a negative, “but” is <b>а</b>: <b>Він не багатий, а відомий.</b> Use <b>але</b> only when both parts are true.</p>
    <h3>Not only … but also</h3>
    <p><b>не тільки …, а й</b> or <b>не лише …, а й</b>: <b>Вона не тільки працює, а й навчається.</b></p>
    <h3>The fact that</h3>
    <p><b>те, що …</b> turns a sentence into a noun, and <b>те</b> takes the case: <b>Дякую за те, що прийшли. Попри те, що …</b></p>`, [
    L('Inequality', [
      ['нерівність', 'inequality'],
      ['бідність', 'poverty'],
      ['багатство', 'wealth'],
      ['прірва', 'gulf / abyss', 'gulf', 'gap', 'abyss'],
      ['середній клас', 'middle class'],
      ['бездомний', 'homeless'],
    ], [
      ['Прірва між багатими й бідними зростає.', 'The gulf between rich and poor is growing.', 'The gap between rich and poor is growing.', 'The gap between the rich and the poor is growing.', 'The gulf between the rich and the poor is growing.', 'The gap between rich and poor is widening.', 'The gap between rich and poor is increasing.'],
      ['Не всі мають однакові шанси.', 'Not everyone has the same chances.', 'Not everyone has the same opportunities.', 'Not everyone has equal opportunities.', 'Not everyone has equal chances.'],
      ['Бідність — це не вибір, а невдача.', 'Poverty is not a choice but bad luck.', 'Poverty is not a choice, but bad luck.', 'Poverty is not a choice but a misfortune.', 'Poverty is not a choice, it is bad luck.'],
      ['Нерівність починається зі школи.', 'Inequality begins at school.', 'Inequality starts at school.', 'Inequality begins with school.', 'Inequality starts with school.'],
      ['Багатство зосереджене в руках небагатьох.', 'Wealth is concentrated in the hands of a few.', 'Wealth is concentrated in the hands of the few.', 'Wealth is concentrated in a few hands.'],
      ['Бездомні ночують на вокзалі.', 'Homeless people spend the night at the station.', 'The homeless sleep at the station.', 'Homeless people sleep at the station.', 'The homeless spend the night at the station.', 'Homeless people sleep at the train station.', 'The homeless sleep at the train station.'],
    ]),
    L('Migration', [
      ['батьківщина', 'homeland', 'native country'],
      ['біженець', 'refugee'],
      ['еміграція', 'emigration'],
      ['сумувати', 'to miss / to be sad', 'to miss', 'to be sad'],
      ['чужий', "foreign / someone else's", 'foreign', 'strange', "someone else's"],
      ['коріння', 'roots'],
    ], [
      ['Я сумую за батьківщиною, але моє життя тут.', 'I miss my homeland, but my life is here.', 'I miss my home country, but my life is here.', 'I miss my native country, but my life is here.'],
      ['Біженці втекли від війни.', 'The refugees fled the war.', 'The refugees fled from the war.', 'The refugees escaped the war.', 'The refugees have fled the war.', 'The refugees escaped from the war.'],
      ['Вона не тільки працює, а й навчається.', 'She not only works but also studies.', 'She not only works, but also studies.', 'She does not only work but also studies.', 'Not only does she work, she also studies.', '~Вона не лише працює, а й навчається.', '~Вона не тільки працює, а й вчиться.'],
      ['Він так і не втратив українського акценту.', 'He never lost his Ukrainian accent.', 'He has never lost his Ukrainian accent.', 'He never got rid of his Ukrainian accent.', 'He still has not lost his Ukrainian accent.'],
      ['Мільйони українців живуть за кордоном.', 'Millions of Ukrainians live abroad.'],
      ['Те, що я тут народився, не змінює мого коріння.', 'The fact that I was born here does not change my roots.', 'Being born here does not change my roots.', '~Те, що я тут народилася, не змінює мого коріння.'],
    ]),
    L('Generations', [
      ['покоління', 'generation'],
      ['молодь', 'young people', 'youth'],
      ['виховати', 'to bring up', 'to raise'],
      ['дорослішати', 'to grow up'],
      ['повага', 'respect'],
      ['дорослий', 'adult', 'grown-up'],
    ], [
      ['Кожне покоління вважає, що наступне гірше.', 'Every generation thinks that the next one is worse.', 'Every generation thinks the next one is worse.', 'Each generation thinks that the next one is worse.', 'Every generation believes that the next one is worse.', '~Кожне покоління думає, що наступне гірше.'],
      ['Мене виховали дідусь і бабуся.', 'My grandparents raised me.', 'My grandparents brought me up.', 'I was raised by my grandparents.', 'I was brought up by my grandparents.', 'My grandmother and grandfather raised me.', 'My grandfather and grandmother raised me.', '~Мене виховали бабуся й дідусь.'],
      ['Я виріс без інтернету й вижив.', 'I grew up without the internet and survived.', 'I grew up without internet and survived.', 'I grew up without the internet and I survived.', '~Я виросла без інтернету й вижила.'],
      ['Молодь не лінива, просто інша.', 'Young people are not lazy, just different.', 'Young people are not lazy but different.', 'Young people are not lazy, they are just different.', 'The youth are not lazy, just different.', '~Молодь не ледача, просто інша.'],
      ['Цей звичай поступово зникає.', 'This custom is slowly dying out.', 'This custom is slowly disappearing.', 'This custom is gradually disappearing.', 'This custom is gradually dying out.'],
    ]),
  ], { title: 'Два борщі', lines: [
    ['Софія', 'Тітко Любо, а в Канаді теж варять борщ?', 'Aunt Lyuba, do they make borshch in Canada too?'],
    ['Тітка Люба', 'У нашому місті щонеділі. У залі біля церкви.', 'In our town, every Sunday. In the hall next to the church.'],
    ['Софія', 'І він такий самий?', 'And is it the same?'],
    ['Тітка Люба', 'Ні. Він такий, як варила моя бабуся сто років тому.', 'No. It is the way my grandmother made it a hundred years ago.'],
    ['Софія', 'Тобто старіший за наш?', 'So it is older than ours?'],
    ['Тітка Люба', 'Вона привезла рецепт у голові, бо валіза була маленька.', 'She brought the recipe in her head, because her suitcase was small.'],
    ['Софія', 'Звариш мені такий?', 'Will you make me one like that?'],
    ['Тітка Люба', 'Зварю. А ти мені свій. Я хочу знати, що я пропустила.', 'I will. And you make me yours. I want to know what I have missed.'],
  ], q: [['Where do they cook borshch in Canada?', ['Near the church', 'At school', 'In a restaurant']], ['What is special about that borshch?', ['It is an old recipe', 'It has no beetroot', 'It is very spicy']], ["Why does Lyuba want to taste Sofiia's?", ['To know what she has missed', 'She is hungry', 'To win a competition']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>Accused of</h3>
    <p><b>звинувачений у</b> + locative = accused of, <b>засуджений до</b> + genitive = sentenced to, <b>винний у</b> + locative = guilty of.</p>
    <h3>Whoever, whatever</h3>
    <p><b>хто завгодно</b> = anyone at all, <b>що завгодно</b> = anything at all; <b>хоч хто б</b> = whoever. <b>Хтось</b> = someone, <b>щось</b> = something.</p>
    <h3>Until proven</h3>
    <p><b>поки не</b> or <b>доки не</b> = until: <b>Чекай, поки я не повернуся</b> = wait until I come back.</p>`, [
    L('Rights', [
      ['права людини', 'human rights'],
      ['рівність', 'equality'],
      ['протест', 'protest', 'demonstration'],
      ['вимагати', 'to demand'],
      ['голосувати', 'to vote'],
      ['страйк', 'strike (labour)', 'strike'],
    ], [
      ['Тисячі людей вимагали рівності.', 'Thousands of people demanded equality.'],
      ['Українки голосують з 1917 року.', 'Ukrainian women have voted since 1917.', 'Ukrainian women have been voting since 1917.', 'Ukrainian women have had the vote since 1917.'],
      ['Працівники залізниці оголосили страйк.', 'The railway workers announced a strike.', 'Railway workers have announced a strike.', 'The railway workers have announced a strike.', 'Railway workers announced a strike.', 'The railway workers called a strike.', '~Залізничники оголосили страйк.'],
      ['Протест був мирний.', 'The protest was peaceful.', 'It was a peaceful protest.', '~Протест був мирним.'],
      ['Доступ до води — це право людини.', 'Access to water is a human right.'],
      ['Кожен має право на власну думку.', 'Everyone has the right to their own opinion.', 'Everyone has a right to their own opinion.', 'Everyone is entitled to their own opinion.', '~Кожен має право на свою думку.'],
    ]),
    L('The courts', [
      ['суддя', 'judge'],
      ['суд', 'court'],
      ['винний', 'guilty'],
      ['невинний', 'innocent'],
      ['засудити', 'to sentence', 'to convict'],
      ['обвинувачений', 'accused', 'defendant'],
    ], [
      ['Суд визнав його невинним.', 'The court found him innocent.', 'The court found him not guilty.', 'He was found innocent by the court.', '~Суд визнав його невинуватим.'],
      ["Її засудили до двох років в'язниці.", 'She was sentenced to two years in prison.', 'They sentenced her to two years in prison.', 'She was sentenced to two years in jail.', "She was sentenced to two years' imprisonment.", "~Її засудили до двох років ув'язнення."],
      ['Немає достатньо доказів.', 'There is not enough evidence.', 'There is no sufficient evidence.', 'There is insufficient evidence.', 'There is not enough proof.', 'There is not sufficient evidence.', '~Недостатньо доказів.'],
      ['Кожен невинний, поки не доведено його вину.', 'Everyone is innocent until proven guilty.', 'Everyone is innocent until their guilt is proven.', 'Everyone is innocent until proved guilty.', '~Кожен невинний, доки не доведено його вину.'],
      ['Обвинувачений не визнав своєї вини.', 'The accused pleaded not guilty.', 'The defendant pleaded not guilty.', 'The accused did not admit guilt.', 'The accused did not admit his guilt.', 'The defendant did not admit his guilt.', 'The defendant did not admit guilt.', '~Обвинувачений не визнав свою вину.'],
    ]),
    L('Crime', [
      ['вкрасти', 'to steal'],
      ['злодій', 'thief'],
      ['злочин', 'crime', 'offence', 'offense'],
      ['жертва', 'victim / sacrifice', 'victim', 'sacrifice'],
      ['заарештувати', 'to arrest'],
      ['підозрюваний', 'suspect', 'suspected'],
    ], [
      ['У мене в трамваї вкрали гаманець.', 'My wallet was stolen on the tram.', 'They stole my wallet on the tram.', 'I had my wallet stolen on the tram.', 'Someone stole my wallet on the tram.', 'My wallet got stolen on the tram.'],
      ['Поліція заарештувала двох підозрюваних.', 'The police arrested two suspects.', 'The police have arrested two suspects.', 'Police arrested two suspects.', 'Police have arrested two suspects.'],
      ['Злодій заліз через балкон.', 'The thief got in through the balcony.', 'The thief came in through the balcony.', 'The thief climbed in through the balcony.', 'The burglar got in through the balcony.', 'The burglar climbed in through the balcony.'],
      ['Жертва не хотіла давати свідчення.', 'The victim did not want to testify.', 'The victim did not want to give evidence.', 'The victim did not want to give testimony.', '~Жертва не хотіла свідчити.'],
      ['Керувати машиною напідпитку — це злочин.', 'Drink-driving is a crime.', 'Drunk driving is a crime.', 'Driving drunk is a crime.', 'Driving while drunk is a crime.', 'Driving under the influence is a crime.'],
      ['Я повідомила поліцію про крадіжку.', 'I reported the theft to the police.', 'I have reported the theft to the police.', 'I informed the police about the theft.', 'I told the police about the theft.', 'I informed the police of the theft.', '~Я повідомив поліцію про крадіжку.', '~Я повідомила поліції про крадіжку.', '~Я повідомив поліції про крадіжку.'],
    ]),
  ], { title: 'Крадіжка велосипеда', lines: [
    ['Поліцейська', 'Який велосипед у вас украли?', 'What bicycle was stolen from you?'],
    ['Пан Любомир', 'Синій, старий, без гальм.', 'Blue, old, no brakes.'],
    ['Поліцейська', 'Без гальм? Як же ви їздили?', 'No brakes? How did you ride it?'],
    ['Пан Любомир', 'Обережно. І тільки вгору.', 'Carefully. And only uphill.'],
    ['Поліцейська', 'Є підозрювані?', 'Are there any suspects?'],
    ['Пан Любомир', 'Немає. Але злодій поїхав униз, до річки.', 'No. But the thief rode down, towards the river.'],
    ['Поліцейська', 'Тоді ми знаємо, де його шукати.', 'Then we know where to look for him.'],
    ['Пан Любомир', 'Візьміть рушник. Він, мабуть, мокрий.', 'Take a towel. He is probably wet.'],
  ], q: [['What is wrong with the bicycle?', ['It has no brakes', 'It has no wheels', 'It is too small']], ['Which way did the thief go?', ['Down to the river', 'Up the hill', 'To the station']], ['Why does Liubomyr suggest a towel?', ['The thief is probably in the river', 'It is raining', 'The bicycle is dirty']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>If I had known</h3>
    <p>Ukrainian uses the same form for present and past conditions: <b>Якби я знав, я не інвестував би</b> = if I had known, I would not have invested. Context shows the time.</p>
    <h3>Rise and fall</h3>
    <p><b>зрости на 5%</b> = rise by 5%, <b>впасти до 5%</b> = fall to 5%. <b>на</b> gives the difference, <b>до</b> the result.</p>
    <h3>Whatever happens</h3>
    <p><b>хоч би що сталося</b> or <b>що б не сталося</b> = whatever happens.</p>`, [
    L('Business', [
      ['партнер', 'business partner', 'partner'],
      ['інвестувати', 'to invest'],
      ['прибуток', 'profit'],
      ['конкуренція', 'competition'],
      ['клієнт', 'customer', 'client'],
      ['бренд', 'brand'],
    ], [
      ['Мій партнер вклав половину грошей.', 'My partner put up half the money.', 'My partner put in half the money.', 'My partner invested half the money.', 'My partner put in half of the money.', 'My partner invested half of the money.'],
      ['Конкуренти знизили ціни.', 'Our competitors have lowered their prices.', 'The competitors have lowered their prices.', 'Competitors have lowered their prices.', 'Our competitors have lowered prices.', 'The competitors lowered their prices.', 'Our competitors lowered their prices.', 'Our competitors have cut their prices.', 'The competitors have reduced their prices.', 'The competitors have lowered prices.'],
      ['Прибуток ми інвестуємо в нові машини.', 'We invest the profit in new machines.', 'We are investing the profit in new machines.', 'We invest the profits in new machines.', 'We are investing the profits in new machines.'],
      ['Задоволений клієнт — найкраща реклама.', 'A satisfied customer is the best advertisement.', 'A happy customer is the best advertisement.', 'A satisfied customer is the best advert.', 'A satisfied customer is the best advertising.', 'A satisfied client is the best advertisement.', 'A happy customer is the best advertising.'],
      ['Цей бренд відомий у всій Європі.', 'This brand is known throughout Europe.', 'This brand is known all over Europe.', 'This brand is famous throughout Europe.', 'This brand is well known throughout Europe.', 'This brand is known across Europe.', '~Цей бренд відомий по всій Європі.'],
    ]),
    L('Economic news', [
      ['економіка', 'economy'],
      ['інфляція', 'inflation'],
      ['криза', 'crisis'],
      ['зростання', 'growth', 'increase'],
      ['торгівля', 'trade'],
      ['видатки', 'expenses', 'spending', 'expenditure'],
    ], [
      ["Інфляція з'їдає наші заощадження.", 'Inflation is eating up our savings.', 'Inflation eats our savings.', 'Inflation is eating our savings.', 'Inflation is eating away at our savings.', 'Inflation is eating into our savings.'],
      ['Безробіття впало на два відсотки.', 'Unemployment fell by two per cent.', 'Unemployment fell by two percent.', 'Unemployment has fallen by two percent.', 'Unemployment dropped by two percent.', 'Unemployment has dropped by two percent.', 'Unemployment went down by two percent.', '~Безробіття знизилося на два відсотки.'],
      ['Зростання було нижче, ніж прогнозували.', 'Growth was lower than expected.', 'Growth was lower than predicted.', 'Growth was lower than forecast.', 'The growth was lower than predicted.', 'Growth was slower than expected.', '~Зростання було нижчим, ніж прогнозували.'],
      ['Країна вийшла з кризи сильнішою.', 'The country came out of the crisis stronger.', 'The country emerged from the crisis stronger.', 'The country emerged stronger from the crisis.'],
      ['Уряд скорочує видатки.', 'The government is cutting spending.', 'The government is limiting spending.', 'The government is reducing spending.', 'The government is cutting expenditure.', 'The government is reducing expenditure.'],
    ]),
    L('Starting a business', [
      ['підприємець', 'entrepreneur'],
      ['поразка', 'failure', 'defeat'],
      ['успіх', 'success'],
      ['заснувати', 'to found / to set up', 'to found', 'to set up', 'to establish'],
      ['вести переговори', 'to negotiate', 'to hold talks'],
      ['збитки', 'losses'],
    ], [
      ['Вони заснували компанію в гаражі.', 'They set up the company in a garage.', 'They started the company in a garage.', 'They founded the company in a garage.', 'They started a company in a garage.', 'They founded a company in a garage.', 'They set up a company in a garage.'],
      ['Якби я знав про ризик, я не інвестував би.', 'If I had known the risk, I would not have invested.', 'If I knew the risk, I would not invest.', 'If I had known about the risk, I would not have invested.', 'Had I known about the risk, I would not have invested.', 'If I knew about the risk, I would not invest.', '~Якби я знала про ризик, я не інвестувала б.', '~Якби я знав про ризик, я б не інвестував.'],
      ['Поразка навчила мене більше, ніж успіх.', 'Failure taught me more than success.', 'Failure has taught me more than success.', 'Defeat taught me more than success.'],
      ['Першого року ми мали самі збитки.', 'In the first year we had nothing but losses.', 'In the first year we only had losses.', 'In the first year we had only losses.', 'In our first year we had nothing but losses.', '~Першого року ми мали лише збитки.'],
      ['Хоч би що сталося, ми відкриваємося у квітні.', 'Whatever happens, we are opening in April.', 'Whatever happens, we open in April.', 'No matter what happens, we are opening in April.', 'Whatever happens, we will open in April.', 'No matter what happens, we open in April.', '~Що б не сталося, ми відкриваємося у квітні.'],
      ['Вони вели переговори про ціну до ранку.', 'They negotiated the price until morning.', 'They were negotiating the price until morning.', 'They haggled over the price until morning.', 'They negotiated the price until the morning.'],
    ]),
  ], { title: 'Бізнес-план', lines: [
    ['Банкірка', 'Ви хочете кредит на… музей пательні?', 'You want a loan for… a frying pan museum?'],
    ['Гнат', 'Так. У мене триста двадцять пателень.', 'Yes. I have three hundred and twenty frying pans.'],
    ['Банкірка', 'А хто туди ходитиме?', 'And who will go there?'],
    ['Гнат', 'Спочатку ніхто. Тому там буде ще й кафе. Дерунів.', 'At first nobody. That is why there will also be a café. With potato pancakes.'],
    ['Банкірка', 'Зі сметаною?', 'With sour cream?'],
    ['Гнат', 'Зі сметаною, з грибами, зі шкварками. На кожній пательні своя історія.', 'With sour cream, with mushrooms, with crackling. Every pan has its own story.'],
    ['Банкірка', 'Ризик великий, прибуток непевний…', 'The risk is high, the profit uncertain…'],
    ['Гнат', 'Я приніс зразок. Ще теплий.', 'I have brought a sample. It is still warm.'],
    ['Банкірка', 'Підпишіть тут і тут.', 'Sign here and here.'],
  ], q: [['What does Hnat want to open?', ['A frying pan museum', 'A bank', 'A cooking school']], ['How will he attract people?', ['With a café', 'With low prices', 'With advertising']], ['What convinces the banker?', ['The sample', 'The numbers', 'His experience']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>To like, to please</h3>
    <p><b>подобатися</b> for looks and first impressions: <b>Мені подобається цей фільм.</b> <b>Любити</b> for lasting taste: <b>Я люблю кіно.</b></p>
    <h3>Similar to</h3>
    <p><b>схожий на</b> + accusative: <b>Вона схожа на маму.</b></p>
    <h3>Though, even though</h3>
    <p><b>хоч</b> or <b>хоча</b> = although. <b>Навіть якщо</b> = even if: <b>Я піду, навіть якщо буде дощ.</b></p>`, [
    L('Reviews', [
      ['рецензія', 'review'],
      ['сюжет', 'plot'],
      ['сценарій', 'script', 'screenplay'],
      ['зворушливий', 'moving', 'touching'],
      ['розчарувати', 'to disappoint'],
      ['критик', 'critic'],
    ], [
      ['Критики були суворі до цього фільму.', 'The critics were hard on this film.', 'The critics were harsh on this film.', 'The critics were hard on this movie.', 'The critics were hard on the film.', 'Critics were harsh on this film.', '~Критики були суворими до цього фільму.'],
      ['Сюжет простий, але сценарій геніальний.', 'The plot is simple, but the script is brilliant.', 'The plot is simple, but the screenplay is brilliant.'],
      ['Кінцівка мене розчарувала.', 'The ending disappointed me.', 'I was disappointed by the ending.', 'The ending was a disappointment.', 'I was disappointed with the ending.'],
      ['Хоч книга довга, її варто прочитати.', 'Although the book is long, it is worth reading.', 'Though the book is long, it is worth reading.', 'Even though the book is long, it is worth reading.', 'The book is long, but it is worth reading.', '~Хоча книга довга, її варто прочитати.'],
      ['Це найзворушливіша сцена у фільмі.', 'It is the most moving scene in the film.', 'This is the most moving scene in the film.', 'This is the most touching scene in the film.', 'It is the most touching scene in the film.', 'This is the most moving scene in the movie.', 'It is the most moving scene in the movie.'],
    ]),
    L('Taste and style', [
      ['смак', 'taste', 'flavour', 'flavor'],
      ['стиль', 'style'],
      ['краса', 'beauty'],
      ['оригінальний', 'original'],
      ['простий', 'simple / straight', 'simple', 'straight'],
      ['наслідувати', 'to imitate'],
    ], [
      ['Про смаки не сперечаються.', 'There is no arguing about taste.', 'There is no accounting for taste.', 'You do not argue about taste.', 'There is no accounting for tastes.', 'There is no arguing about tastes.', 'You cannot argue about taste.'],
      ['У неї простий, стриманий стиль.', 'She has a simple, restrained style.', 'She has a simple, understated style.', 'Her style is simple and restrained.', '~Вона має простий, стриманий стиль.'],
      ['Він починав із наслідування майстрів.', 'He started by imitating the masters.', 'He began by imitating the masters.', 'He started by copying the masters.', 'He began by copying the masters.', '~Він почав із наслідування майстрів.'],
      ['Цей роман схожий на попередній.', 'This novel is similar to the previous one.', 'This novel resembles the previous one.', 'This novel is like the previous one.', 'This novel is similar to the last one.'],
      ['Краса в очах того, хто дивиться.', 'Beauty is in the eye of the beholder.'],
    ]),
    L('Interpretation', [
      ['значення', 'meaning / importance', 'meaning', 'importance'],
      ['символ', 'symbol'],
      ['скульптура', 'sculpture'],
      ['живопис', 'painting (the art)', 'painting'],
      ['уява', 'imagination'],
      ['натякати', 'to hint', 'to suggest', 'to imply'],
    ], [
      ['Кожен розуміє цю картину по-своєму.', 'Everyone understands this painting differently.', 'Everyone understands this painting in their own way.', 'Everyone understands this picture in their own way.', 'Everyone interprets this painting differently.'],
      ['Червоний колір натякає на небезпеку.', 'The colour red hints at danger.', 'The color red hints at danger.', 'The colour red suggests danger.', 'The color red suggests danger.', 'Red hints at danger.', 'Red suggests danger.'],
      ['Річка — символ плину часу.', 'The river is a symbol of the passage of time.', 'The river is a symbol of the passing of time.'],
      ['Що автор мав на увазі?', 'What did the author have in mind?', 'What did the author mean?', 'What was the author trying to say?', 'What was the author getting at?'],
      ['Ця скульптура не має одного значення.', 'This sculpture does not have one meaning.', 'This sculpture does not have a single meaning.', 'This sculpture has no single meaning.', 'This sculpture has more than one meaning.'],
      ['Діти мають більше уяви, ніж дорослі.', 'Children have more imagination than adults.', 'Kids have more imagination than adults.', '~У дітей більше уяви, ніж у дорослих.'],
    ]),
  ], { title: 'Сучасне мистецтво', lines: [
    ['Екскурсоводка', 'Ця робота називається «Порожнеча».', 'This work is called “Emptiness”.'],
    ['Пан Федір', 'Тут нічого немає. Лише цвях.', 'There is nothing here. Just a nail.'],
    ['Екскурсоводка', 'Саме так. Художник запитує: що ми шукаємо?', 'Exactly. The artist is asking: what are we looking for?'],
    ['Пан Федір', 'Я шукаю картину, яка висіла на цвяху.', 'I am looking for the picture that hung on the nail.'],
    ['Екскурсоводка', 'Глибока думка!', 'A deep thought!'],
    ['Охоронець', 'Вибачте! Картину «Порожнеча» повісили в сусідній залі. Тут просто цвях.', 'Excuse me! The picture “Emptiness” has been hung in the next room. This is just a nail.'],
    ['Екскурсоводка', 'Ой…', 'Oh…'],
    ['Пан Федір', 'А мені цвях уже подобається.', 'But I have already grown to like the nail.'],
  ], q: [['What does Fedir see?', ['A nail', 'A white square', 'A mirror']], ['Where is the real picture?', ['In the next room', 'It was stolen', 'In the cellar']], ['What does Fedir say in the end?', ['He likes the nail', 'He wants his money back', 'He wants to buy the picture']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Centuries and dates</h3>
    <p><b>у дев'ятнадцятому столітті</b> = in the 19th century, often written <b>у XIX столітті</b>. <b>у шістдесятих роках</b> = in the sixties.</p>
    <h3>The sixties generation</h3>
    <p>The <b>шістдесятники</b> were writers and artists of the 1960s, such as Lina Kostenko and Vasyl Stus, who defended Ukrainian culture under Soviet rule.</p>
    <h3>Which: any case</h3>
    <p>Relative <b>який</b> takes any case: <b>людина, завдяки якій я живу</b>; <b>дім, у якому я народився</b>.</p>`, [
    L('History', [
      ['війна', 'war'],
      ['століття', 'century'],
      ['незалежність', 'independence'],
      ['військо', 'army', 'troops'],
      ['король', 'king'],
      ['повстання', 'uprising'],
    ], [
      ['Війна закінчилася в 1945 році.', 'The war ended in 1945.', 'In 1945 the war ended.', '~Війна закінчилася 1945 року.'],
      ['Україна проголосила незалежність у 1991 році.', 'Ukraine declared independence in 1991.', 'Ukraine proclaimed independence in 1991.', 'Ukraine declared its independence in 1991.', 'In 1991 Ukraine declared independence.', '~Україна проголосила незалежність 1991 року.'],
      ["Замок збудували в п'ятнадцятому столітті.", 'The castle was built in the fifteenth century.', 'The castle was built in the 15th century.', "~Замок побудували в п'ятнадцятому столітті."],
      ['Повстання тривало лише кілька днів.', 'The uprising lasted only a few days.', 'The uprising lasted just a few days.', 'The uprising only lasted a few days.', 'The rebellion lasted only a few days.', 'The uprising lasted only several days.', '~Повстання тривало тільки кілька днів.'],
      ['Моя родина втекла з однією валізою.', 'My family fled with one suitcase.', 'My family fled with a single suitcase.', 'My family escaped with one suitcase.', "~Моя сім'я втекла з однією валізою."],
    ]),
    L('Traditions', [
      ['традиція', 'tradition'],
      ['предок', 'ancestor'],
      ['Святвечір', 'Christmas Eve'],
      ['кутя', 'kutia (sweet wheat dish)', 'kutia', 'kutya'],
      ['майстер', 'master / craftsman', 'master', 'craftsman'],
      ['гордість', 'pride'],
    ], [
      ['На Святвечір ми їмо кутю.', 'On Christmas Eve we eat kutia.', 'On Christmas Eve we eat kutya.', 'We eat kutia on Christmas Eve.', 'We eat kutya on Christmas Eve.', 'On Christmas Eve we have kutia.', 'We have kutia on Christmas Eve.'],
      ['На столі має бути дванадцять страв.', 'There should be twelve dishes on the table.', 'There must be twelve dishes on the table.', 'There have to be twelve dishes on the table.', 'There are supposed to be twelve dishes on the table.', '~На столі повинно бути дванадцять страв.'],
      ['Навесні ми відвідуємо могили рідних.', 'In spring we visit the graves of our loved ones.', "In spring we visit our relatives' graves.", 'In spring we visit the graves of our relatives.', 'In the spring we visit the graves of our loved ones.', 'We visit the graves of our relatives in spring.', 'We visit the graves of our loved ones in spring.', "We visit our relatives' graves in spring.", 'In spring we visit the graves of our family.'],
      ['Вони говорять про своє місто з гордістю.', 'They speak of their city with pride.', 'They talk about their city with pride.', 'They speak about their town with pride.', 'They speak about their city with pride.', 'They speak proudly of their city.', 'They talk proudly about their city.', 'They speak proudly about their city.'],
      ['Ця традиція вижила завдяки молодим людям.', 'This tradition survived thanks to young people.', 'The tradition survived thanks to young people.', 'This tradition has survived thanks to young people.', '~Ця традиція збереглася завдяки молодим людям.'],
    ]),
    L('Identity', [
      ['ідентичність', 'identity'],
      ['належати', 'to belong'],
      ['рідна мова', 'mother tongue', 'native language'],
      ['суміш', 'mixture', 'mix'],
      ['нація', 'nation'],
      ['спадщина', 'heritage'],
    ], [
      ['Кримськотатарська — мова моїх бабусі й дідуся.', 'Crimean Tatar is the language of my grandparents.', "Crimean Tatar is my grandparents' language.", 'Crimean Tatar is the language of my grandmother and grandfather.', 'The language of my grandparents is Crimean Tatar.'],
      ['Ми суміш багатьох культур.', 'We are a mixture of many cultures.', 'We are a mix of many cultures.', 'We are a blend of many cultures.'],
      ['Іноді мені здається, що я ніде не свій.', 'Sometimes I feel that I do not belong anywhere.', 'Sometimes I feel I do not belong anywhere.', 'Sometimes I feel like I do not belong anywhere.', 'Sometimes I feel that I belong nowhere.', 'Sometimes it seems to me that I do not belong anywhere.', '~Іноді мені здається, що я ніде не своя.'],
      ['Українська — моя рідна мова.', 'Ukrainian is my mother tongue.', 'Ukrainian is my native language.', 'Ukrainian is my first language.', 'My mother tongue is Ukrainian.', 'My native language is Ukrainian.', 'Ukrainian is my native tongue.', '=Моя рідна мова — українська.'],
      ["Без пам'яті немає ідентичності.", 'Without memory there is no identity.', 'There is no identity without memory.'],
      ['Будинку, у якому я народився, вже не існує.', 'The house where I was born no longer exists.', 'The house in which I was born no longer exists.', 'The house where I was born does not exist anymore.', 'The house I was born in no longer exists.', 'The building where I was born no longer exists.', 'The house where I was born does not exist any more.', '~Будинку, у якому я народилася, вже не існує.'],
    ]),
  ], { title: 'Бабусина скриня', lines: [
    ['Ярина', 'Бабусю, що в цій скрині?', 'Grandma, what is in this chest?'],
    ['Баба Параска', 'Рушники. Кожна жінка в нашій родині вишила один.', 'Embroidered towels. Every woman in our family embroidered one.'],
    ['Ярина', 'Чому на цьому тільки половина візерунка?', 'Why does this one have only half a pattern?'],
    ['Баба Параска', "Це моєї мами. Почала в тридцять дев'ятому, а потім прийшла війна.", "That is my mother's. She started it in thirty-nine, and then the war came."],
    ['Ярина', 'І ніхто не закінчив?', 'And nobody finished it?'],
    ['Баба Параска', 'Ми боялися зіпсувати.', 'We were afraid of spoiling it.'],
    ['Ярина', 'А можна я?', 'May I?'],
    ['Баба Параска', 'Нитки на дні. Я купила їх, коли ти народилася.', 'The threads are at the bottom. I bought them when you were born.'],
  ], q: [['What is in the chest?', ['Embroidered towels', 'Letters', 'Old coins']], ['Why is one of them unfinished?', ['The war came', 'The threads ran out', 'It was too difficult']], ['When did Grandma buy the threads?', ['When Yaryna was born', 'Yesterday', 'During the war']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Linking ideas</h3>
    <p><b>з одного боку … з іншого боку</b> = on the one hand … on the other, <b>проте</b> = however, <b>отже</b> = therefore, <b>крім того</b> = besides.</p>
    <h3>It is not that</h3>
    <p><b>річ не в …, а в …</b> = it is not about … but …: <b>Річ не в ціні, а в принципах.</b></p>
    <h3>However much</h3>
    <p><b>хоч би як</b> = however much, no matter how: <b>Хоч би як ти просив, я не погоджуся.</b></p>`, [
    L('Making a case', [
      ['проте', 'however', 'but'],
      ['внаслідок цього', 'as a result', 'consequently'],
      ['крім того', 'besides', 'apart from that'],
      ['перевага', 'advantage', 'merit'],
      ['недолік', 'disadvantage / fault', 'disadvantage', 'fault', 'drawback'],
      ['переконати', 'to convince', 'to persuade'],
    ], [
      ['З одного боку, це дешево, а з іншого — забруднює повітря.', 'On the one hand it is cheap, on the other it pollutes the air.', 'On one hand it is cheap, on the other it pollutes the air.', 'On the one hand it is cheap, on the other hand it pollutes the air.', 'On the one hand it is cheap, but on the other it pollutes the air.', 'On the one hand it is cheap, but on the other hand it pollutes the air.'],
      ['Цей план має більше переваг, ніж недоліків.', 'This plan has more advantages than disadvantages.', 'This plan has more advantages than drawbacks.', 'This plan has more pros than cons.'],
      ['Твої аргументи мене не переконують.', 'Your arguments do not convince me.', 'I am not convinced by your arguments.', '~Ваші аргументи мене не переконують.'],
      ['Дані чіткі, проте ніхто не реагує.', 'The data are clear, but nobody reacts.', 'The data is clear, however nobody reacts.', 'The data is clear, but nobody reacts.', 'The data is clear, yet nobody reacts.', 'The data are clear, yet nobody reacts.', 'The data is clear, but no one reacts.', '~Дані чіткі, але ніхто не реагує.', '~Дані чіткі, однак ніхто не реагує.'],
      ['Це дорого, і, крім того, воно не працює.', 'It is expensive, and besides, it does not work.', 'It is expensive and besides it does not work.', 'It is expensive, and moreover it does not work.', 'It is expensive, and furthermore it does not work.', 'It is expensive, and what is more, it does not work.'],
      ['Доказів немає, отже, я не можу його звинуватити.', 'There is no evidence, therefore I cannot accuse him.', 'There is no evidence, so I cannot accuse him.', 'There is no proof, so I cannot accuse him.', 'There is no proof, therefore I cannot accuse him.', '~Доказів немає, тому я не можу його звинуватити.'],
    ]),
    L('Disagreeing politely', [
      ['непорозуміння', 'misunderstanding'],
      ['поважати', 'to respect'],
      ['перебивати', 'to interrupt'],
      ['наполягати', 'to insist (stubbornly)', 'to insist'],
      ['помилятися', 'to be wrong', 'to be mistaken'],
      ['заперечення', 'objection', 'opposition'],
    ], [
      ['Я поважаю твою думку, але не поділяю її.', 'I respect your opinion, but I do not share it.', 'I respect your opinion but do not share it.', '~Я поважаю вашу думку, але не поділяю її.'],
      ['Дай мені закінчити, не перебивай.', 'Let me finish, do not interrupt.', "Let me finish, don't interrupt.", 'Let me finish, do not interrupt me.', '~Дайте мені закінчити, не перебивайте.'],
      ['Річ не в ціні, а в принципах.', 'It is not about the price but about principles.', 'It is not about the price, it is about principles.', 'It is not about price but about principles.', 'It is not a matter of price but of principle.', 'It is not about the price, but about the principles.', '~Справа не в ціні, а в принципах.'],
      ['Мабуть, це непорозуміння.', 'I think this is a misunderstanding.', 'It is probably a misunderstanding.', 'This is probably a misunderstanding.', 'It must be a misunderstanding.', 'Perhaps it is a misunderstanding.', '~Напевно, це непорозуміння.'],
      ['Може, я помиляюся, але сумніваюся.', 'Maybe I am wrong, but I doubt it.', 'I may be wrong, but I doubt it.', 'Perhaps I am wrong, but I doubt it.', 'Maybe I am mistaken, but I doubt it.', 'I might be wrong, but I doubt it.', 'I may be mistaken, but I doubt it.', '~Можливо, я помиляюся, але сумніваюся.'],
      ['Хоч би що ти сказав, я не зміню думки.', 'No matter what you say, I will not change my mind.', 'Whatever you say, I will not change my mind.', 'No matter what you say, I will not change my opinion.', 'I will not change my mind, no matter what you say.', '~Хоч би що ти сказала, я не зміню думки.', '~Хоч би що ви сказали, я не зміню думки.', '~Що б ти не сказав, я не зміню думки.', '~Що б ти не сказала, я не зміню думки.'],
    ]),
    L('Finding agreement', [
      ['компроміс', 'compromise'],
      ['згода', 'agreement / consent', 'agreement', 'consent'],
      ['поступитися', 'to give in', 'to give way', 'to yield'],
      ['суперечка', 'dispute'],
      ["розв'язати", 'to solve / to untie', 'to solve', 'to untie'],
      ['пропозиція', 'proposal', 'suggestion'],
    ], [
      ['Через шість годин дійшли згоди.', 'After six hours an agreement was reached.', 'An agreement was reached after six hours.', 'After six hours they reached an agreement.', 'They reached an agreement after six hours.', 'After six hours they came to an agreement.'],
      ['Жодна зі сторін не хотіла поступитися.', 'Neither side wanted to give in.', 'Neither of the sides wanted to give way.', 'Neither side wanted to give way.', 'Neither side wanted to yield.', 'Neither side wanted to back down.', 'Neither of the sides wanted to give in.'],
      ['Ми маємо знайти компроміс.', 'We have to find a compromise.', 'We must find a compromise.', 'We need to find a compromise.', '~Ми повинні знайти компроміс.', '~Нам треба знайти компроміс.'],
      ["Суперечку розв'язали завдяки розмові.", 'The dispute was solved by talking.', 'The dispute was resolved by talking.', 'The dispute was resolved thanks to a conversation.', 'The dispute was resolved through conversation.', 'The dispute was settled by talking.', 'The argument was resolved by talking.', 'The dispute was solved thanks to a conversation.'],
      ['Це розумна пропозиція.', 'It is a reasonable proposal.', 'That is a reasonable proposal.', 'This is a reasonable suggestion.', 'This is a reasonable proposal.', 'It is a reasonable suggestion.', 'That is a reasonable suggestion.', 'This is a sensible proposal.', 'It is a reasonable offer.', 'This is a reasonable offer.'],
    ]),
  ], { title: 'Борщ чи вареники', lines: [
    ['Ведучий', 'Сьогодні в дебатах вічне питання: борщ чи вареники?', 'Today in our debate, the eternal question: borshch or varenyky?'],
    ['Аліса', "Борщ об'єднує. У ньому є місце для всіх овочів.", 'Borshch unites. There is room in it for every vegetable.'],
    ['Тимур', 'Вареники ж чесні. Проте ніколи не знаєш, що всередині.', 'Varenyky are honest. However, you never know what is inside.'],
    ['Аліса', 'Ти щойно спростував сам себе.', 'You have just refuted yourself.'],
    ['Тимур', 'Ні, це називається «інтрига».', 'No, that is called “suspense”.'],
    ['Ведучий', 'Чи можливий компроміс?', 'Is a compromise possible?'],
    ['Аліса', 'Борщ із вушками! Усередині гриби.', 'Borshch with little dumplings! With mushrooms inside.'],
    ['Тимур', 'На це я згоден. Голосування скасовано, накривайте стіл.', 'I agree to that. The vote is cancelled, lay the table.'],
  ], q: [['What is the debate about?', ['Borshch or varenyky', 'Meat or vegetables', 'Tea or coffee']], ['How does Tymur defend varenyky?', ['They are full of suspense', 'They are cheap', 'They are quick to make']], ['What is the compromise?', ['Borshch with little dumplings', 'Eating both cold', 'Ordering a pizza']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'претендую': '(I) apply', 'посаду': 'position', 'менеджера': 'manager', 'кандидати': 'candidates', 'знати': 'to know', 'мови': 'languages',
  'найняла': 'hired (woman / company)', 'десятьох': 'ten (people)', 'нових': 'new', 'людей': 'people', 'надішліть': 'send (command)',
  'своє': "one's own", "п'ятниці": 'Friday', 'відповідаю': '(I) meet, answer', 'всім': 'all (to all)', 'вимогам': 'requirements', 'лише': 'only',
  'попрошу': '(I) will ask', 'начальника': 'boss', 'зарплати': 'salary', 'цінує': 'appreciates', 'швидше': 'faster', 'погоджуся': '(I) will agree',
  'умови': 'condition', 'матиму': '(I) will have', 'звільнили': '(they) fired', 'попередження': 'warning', 'подала': '(I) submitted (woman)',
  'заяву': 'application, statement', 'звільнення': 'dismissal, resignation', 'попри': 'despite', 'вирішив': 'decided (man)', 'власну': 'own',
  'компанію': 'company', 'виходжу': '(I) go out, retire', 'пенсію': 'retirement, pension', 'шкодував': 'regretted (man)', 'романе': 'Roman (name)',
  'грали': '(they / you) played', 'вовка': 'wolf', 'дитячому': "children's", 'театрі': 'theatre', 'плакали': '(they) cried', 'хотіли': '(you) wanted',
  'зіграти': 'to play (a role)', 'когось': 'somebody', 'доброго': 'kind', 'одного': 'one', 'разу': 'time (одного разу = once)',
  'зіграв': 'played (a role, man)', 'зайця': 'hare', 'одно': 'same (все одно = all the same)', 'тікали': '(they) ran away',
  'виходите': '(you) go out, retire', 'далі': 'further, next', 'онука': 'granddaughter', 'перший': 'first', 'клас': 'class',
  'водитиму': '(I) will take', 'каже': 'says', 'рикни': 'growl (command)', 'того': 'that', 'хлопця': 'boy', 'читають': '(they) read',
  'заголовки': 'headlines', 'журналістка': 'journalist (woman)', 'розкрила': 'revealed', 'джерела': 'source(s)', 'жодна': 'not one',
  'цілком': 'completely', 'неупередженою': 'impartial', 'згідно': 'according', 'звітом': 'report', 'ситуація': 'situation', 'погіршилася': 'got worse',
  'поширили': '(they) spread', 'неправдиву': 'false', 'інформацію': 'information', 'проводимо': '(we) spend (time)', 'соціальних': 'social',
  'мережах': 'networks', 'сумніваюся': '(I) doubt', 'справжнє': 'real', 'перш': 'before (перш ніж)', 'чимось': 'something',
  'перевір': 'check (command)', 'коментарів': 'comments', 'статтями': 'articles', 'може': 'can, may', 'опитаних': 'those surveyed',
  'реклама': 'advertising', 'впливає': 'influences', 'думаємо': '(we) think', 'міністра': 'minister', 'викликали': '(they) caused', 'точки': 'point',
  'зору': 'view', 'право': 'right', 'голосу': 'voice, vote', 'юхиме': 'Yukhym (name)', 'читав': '(you) read (man)', 'статтю': 'article',
  'друку': 'printing', 'відкрив': 'opened (man)', 'сам': 'himself', 'ньому': 'it, him (after a preposition)', 'пролетів': 'flew across',
  'проїхав': 'drove across', 'читачі': 'readers', 'дзвонять': '(they) ring', 'питають': '(they) ask', 'літатиме': 'will fly',
  'напишемо': '(we) will write', 'спростування': 'correction (of a false report)', 'просить': 'asks', 'рейтинг': 'rating', 'зріс': 'rose',
  'відсотків': 'per cent', 'відсотки': 'per cent', 'тривало': 'lasted', 'понад': 'more than, over', 'результати': 'results',
  'суперечать': '(they) contradict', 'теорії': 'theory', 'справою': 'matter', 'випадку': 'chance', 'науковці': 'scientists',
  'повторили': '(they) repeated', 'експеримент': 'experiment', 'ілля': 'Ilya (name)', 'мечников': 'Mechnikov (scientist)', 'нобелівську': 'Nobel',
  'премію': 'prize', '1908': 'nineteen hundred and eight', 'важко': 'hard', 'звички': 'habits', 'всього': 'whole, all', 'спиш': '(you) sleep',
  'то': 'then, the (що … то = the … the)', 'їси': '(you) eat', 'куріння': 'smoking', 'шкодить': 'harms', "здоров'ю": 'health', 'запобігає': 'prevents',
  'багатьом': 'many (to many)', 'хворобам': 'diseases', 'схуд': 'lost weight (man)', 'голодуючи': 'starving', 'прийом': 'appointment',
  'спеціаліста': 'specialist', 'чекають': '(they) wait', 'місяцями': 'for months', 'всій': 'whole', 'країні': 'country',
  'бракує': 'there is a shortage', 'медсестер': 'nurses', 'дало': 'gave', 'кращі': 'better', 'очікували': '(they) expected', 'завдяки': 'thanks to',
  'вакцині': 'vaccine', 'кількість': 'number, quantity', 'випадків': 'cases', 'зменшилася': 'decreased', 'вдвічі': 'by half', 'пацієнта': 'patient',
  'виписали': '(they) discharged', 'лікарні': 'hospital', 'миша': 'mouse', 'мала': 'had to', 'знайти': 'to find', 'лабіринті': 'maze',
  'лабіринт': 'maze', 'перша': 'first', 'першу': 'first', 'секунд': 'seconds', 'сіла': 'sat down (woman)', 'вході': 'entrance',
  'чекала': 'waited (woman)', 'забрала': 'took away', 'цікаво': 'interesting', 'записали': '(you) wrote down', 'результатах': 'results (in the)',
  'льодовики': 'glaciers', 'тануть': '(they) melt', 'дедалі': 'more and more', 'повені': 'floods', 'трапляються': '(they) happen',
  'частіше': 'more often', 'посуху': 'drought', 'запізно': 'too late', 'почнемо': '(we) will start', 'діяти': 'to act', 'особливо': 'especially',
  'виснажує': 'exhausts', 'літніх': 'elderly', 'відмовляється': 'gives up, refuses', 'марнуємо': '(we) waste', 'третину': 'a third', 'їжі': 'food',
  'сонячні': 'solar', 'панелі': 'panels', 'зменшити': 'to reduce', 'енергії': 'energy', 'вітру': 'wind', 'дешевша': 'cheaper', 'дерева': 'trees',
  'дерев': 'trees', 'очищають': '(they) clean', 'одні': 'one', 'посадили': '(they) planted', 'тисячу': 'thousand', 'використати': 'to use',
  'викинути': 'to throw away', '2050': 'two thousand and fifty', 'хоче': 'wants', 'кліматично': 'climate (adverb)', 'нейтральним': 'neutral',
  'простого': 'simple', 'уряд': 'government', 'оголосив': 'announced (man)', 'термінові': 'urgent', 'заходи': 'measures', 'посадити': 'to plant',
  'нашого': 'our', 'нашій': 'our', "дев'ятому": 'ninth', 'полуницю': 'strawberries', 'квітів': 'flowers', 'улітку': 'in summer',
  'прохолодніше': 'cooler', 'протікатиме': 'will leak', 'інженер': 'engineer', 'перевірив': 'checked (man)', 'поливатиме': 'will water',
  'відпустці': 'leave, holiday', 'думала': 'thought (woman)', 'самі': 'yourself / nothing but', 'сумуєте': '(you) miss', 'садіть': 'plant (command)',
  'ближче': 'closer', 'ліфта': 'lift', 'коліна': 'knees', 'між': 'between', 'багатими': 'rich', 'бідними': 'poor', 'зростає': 'grows',
  'однакові': 'equal, the same', 'шанси': 'chances', 'вибір': 'choice', 'невдача': 'misfortune', 'починається': 'begins',
  'зосереджене': 'concentrated', 'руках': 'hands', 'небагатьох': 'few people', 'бездомні': 'homeless people', 'ночують': '(they) spend the night',
  'вокзалі': 'station', 'сумую': '(I) miss', 'батьківщиною': 'homeland', 'біженці': 'refugees', 'втекли': '(they) fled', 'війни': 'war',
  'навчається': 'studies', 'втратив': 'lost (man)', 'українського': 'Ukrainian', 'акценту': 'accent', 'мільйони': 'millions',
  'українців': 'Ukrainians', 'те': 'that, the thing', 'змінює': 'changes', 'кожне': 'every', 'кожен': 'every', 'кожна': 'every', 'вважає': 'considers',
  'наступне': 'next', 'гірше': 'worse', 'виховали': '(they) brought up', 'виріс': 'grew up (man)', 'інтернету': 'internet', 'вижив': 'survived (man)',
  'лінива': 'lazy', 'інша': 'different', 'звичай': 'custom', 'поступово': 'gradually', 'зникає': 'is disappearing', 'тітко': 'Aunt',
  'любо': 'Lyuba (name)', 'канаді': 'Canada', 'варять': '(they) cook', 'щонеділі': 'every Sunday', 'залі': 'hall', 'церкви': 'church',
  'самий': 'same (with такий)', 'такий': 'such, like that', 'варила': 'cooked (woman)', 'старший': 'older', 'старіший': 'older',
  'привезла': 'brought (woman)', 'голові': 'head', 'маленька': 'small', 'звариш': '(you) will cook', 'зварю': '(I) will cook', 'свій': "one's own",
  'своя': "one's own", 'пропустила': 'missed (woman)', 'вимагали': '(they) demanded', 'рівності': 'equality', 'українки': 'Ukrainian women',
  'голосують': '(they) vote', '1917': 'nineteen seventeen', 'працівники': 'workers', 'залізниці': 'railway', 'оголосили': '(they) announced',
  'мирний': 'peaceful', 'доступ': 'access', 'людини': 'person, human', 'визнав': 'found, recognised', 'невинним': 'innocent',
  'засудили': '(they) sentenced', "в'язниці": 'prison', 'достатньо': 'enough', 'доказів': 'evidence', 'доведено': 'proven', 'вину': 'guilt',
  'вини': 'guilt', 'трамваї': 'tram', 'вкрали': '(they) stole', 'украли': '(they) stole', 'заарештувала': 'arrested', 'підозрюваних': 'suspects',
  'підозрювані': 'suspects', 'заліз': 'climbed in', 'балкон': 'balcony', 'давати': 'to give', 'свідчення': 'testimony',
  'керувати': 'to drive, to control', 'машиною': 'car', 'напідпитку': 'under the influence of alcohol', 'повідомила': 'reported (woman)',
  'поліцію': 'police', 'крадіжку': 'theft', 'гальм': 'brakes', 'же': 'after all, then', 'їздили': '(you) rode', 'вгору': 'uphill', 'униз': 'down',
  'річки': 'river', 'знаємо': '(we) know', 'візьміть': 'take (command)', 'мабуть': 'probably', 'мокрий': 'wet', 'вклав': 'put in, invested (man)',
  'конкуренти': 'competitors', 'знизили': '(they) lowered', 'інвестуємо': '(we) invest', 'машини': 'machines', 'задоволений': 'satisfied',
  'найкраща': 'the best', 'відомий': 'well known', 'європі': 'Europe', "з'їдає": 'eats up', 'впало': 'fell', 'нижче': 'lower',
  'прогнозували': '(they) predicted', 'кризи': 'crisis', 'сильнішою': 'stronger', 'скорочує': 'cuts', 'заснували': '(they) founded',
  'гаражі': 'garage', 'знав': 'knew (man)', 'інвестував': 'invested (man)', 'навчила': 'taught', 'мали': '(we) had',
  'хоч': 'although / at least (хоч би що = whatever)', 'відкриваємося': '(we) are opening', 'квітні': 'April',
  'вели': '(they) led (вели переговори = negotiated)', 'переговори': 'negotiations', 'ціну': 'price', 'пательні': 'frying pan',
  'пателень': 'frying pan', 'ходитиме': 'will go (regularly)', 'дерунів': 'potato pancakes', 'грибами': 'mushrooms', 'шкварками': 'pork crackling',
  'кожній': 'every', 'непевний': 'uncertain', 'приніс': 'brought (man)', 'зразок': 'sample', 'теплий': 'warm', 'підпишіть': 'sign (command)',
  'суворі': 'strict', 'фільму': 'film', 'фільмі': 'film', 'геніальний': 'brilliant', 'кінцівка': 'ending', 'розчарувала': 'disappointed',
  'найзворушливіша': 'most moving', 'смаки': 'tastes', 'сперечаються': '(they) argue', 'стриманий': 'restrained', 'починав': 'started (man)',
  'наслідування': 'imitating', 'майстрів': 'masters', 'схожий': 'similar', 'очах': 'eyes', 'дивиться': 'looks', 'розуміє': 'understands',
  'по-своєму': "in one's own way", 'натякає': 'hints', 'небезпеку': 'danger', 'плину': 'passage, flow', 'автор': 'author',
  'увазі': 'attention (мати на увазі = to mean)', 'уяви': 'imagination', 'дорослі': 'adults', 'називається': 'is called', 'порожнеча': 'emptiness',
  'цвях': 'nail', 'цвяху': 'nail', 'художник': 'artist', 'запитує': 'asks', 'висіла': 'hung (woman)', 'глибока': 'deep', 'думка': 'thought',
  'повісили': '(they) hung up', 'сусідній': 'neighbouring', 'подобається': 'is pleasing (мені подобається = I like)', '1945': 'nineteen forty-five',
  'проголосила': 'proclaimed', '1991': 'nineteen ninety-one', "п'ятнадцятому": 'fifteenth', 'столітті': 'century', 'кілька': 'a few',
  'втекла': 'fled (woman)', 'однією': 'one', 'валізою': 'suitcase', 'їмо': '(we) eat', 'кутю': 'kutia (sweet wheat dish)', 'страв': 'dishes',
  'відвідуємо': '(we) visit', 'могили': 'graves', 'рідних': 'relatives, loved ones', 'говорять': '(they) speak', 'гордістю': 'pride',
  'вижила': 'survived', 'молодим': 'young', 'кримськотатарська': 'Crimean Tatar', 'моїх': 'my', 'дідуся': 'grandfather', 'багатьох': 'many',
  'культур': 'cultures', 'іноді': 'sometimes', 'здається': 'it seems', 'ніде': 'nowhere', 'ой': 'oh', 'рідна': 'native', "пам'яті": 'memory',
  'ідентичності': 'identity', 'якому': 'which (in which)', 'існує': 'exists', 'скрині': 'chest', 'рушники': 'embroidered towels', 'родині': 'family',
  'вишила': 'embroidered (woman)', 'цьому': 'this', 'візерунка': 'pattern', 'почала': 'started (woman)', 'прийшла': 'came (woman)',
  'закінчив': 'finished (man)', 'боялися': '(we) were afraid', 'зіпсувати': 'to spoil', 'нитки': 'threads', 'дні': 'bottom', 'їх': 'them',
  'народилася': '(you) were born (woman)', 'боку': 'side', 'дешево': 'cheap', 'іншого': 'other', 'забруднює': 'pollutes', 'переваг': 'advantages',
  'недоліків': 'disadvantages', 'аргументи': 'arguments', 'переконують': '(they) convince', 'дані': 'data', 'чіткі': 'clear', 'реагує': 'reacts',
  'крім': 'besides (крім того)', 'воно': 'it', 'звинуватити': 'to accuse', 'поважаю': '(I) respect', 'твою': 'your', 'поділяю': '(I) share',
  'закінчити': 'to finish', 'перебивай': 'interrupt (command)', 'річ': 'thing, matter', 'ціні': 'price (in the)', 'принципах': 'principles',
  'помиляюся': '(I) am mistaken', 'зміню': '(I) will change', 'думки': 'opinion', 'годин': 'hours', 'дійшли': '(they) reached', 'згоди': 'agreement',
  'сторін': 'sides', 'маємо': '(we) must, have', 'суперечку': 'dispute', "розв'язали": '(they) solved', 'розмові': 'conversation',
  'розумна': 'reasonable', 'дебатах': 'debate', 'вічне': 'eternal', 'питання': 'question', "об'єднує": 'unites', 'всіх': 'all', 'овочів': 'vegetables',
  'чесні': 'honest', 'знаєш': '(you) know', 'всередині': 'inside', 'усередині': 'inside', 'щойно': 'just now', 'спростував': 'refuted',
  'себе': 'yourself', 'інтрига': 'suspense, intrigue', 'можливий': 'possible', 'вушками': 'little dumplings', 'згоден': 'agreed',
  'голосування': 'voting', 'скасовано': 'cancelled', 'накривайте': 'lay (the table, command)',
});
})();
