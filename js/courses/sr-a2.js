// OpenLingo: Serbian course, part 3 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as sr.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.sr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>“It hurts me”</h3>
    <p>Serbian says the body part hurts <i>me</i>: <b>Боли ме глава</b> (my head hurts). With a plural the verb is plural too: <b>Боле ме ноге</b>.</p>
    <h3>Треба ми: I need</h3>
    <p>“Need” works the same way: the thing needed is the subject and the person is in the dative. <b>Треба ми лекар</b> = I need a doctor. Dative pronouns: <b>ми, ти, му, јој, нам, вам, им</b>.</p>
    <h3>Ill and well</h3>
    <p>A man says <b>болестан сам</b>, a woman <b>болесна сам</b>. <b>Осећам се боље</b> = I feel better (<b>осећати се</b> is reflexive).</p>`, [
    L('The body', [
      ['глава', 'head'],
      ['рука', 'hand / arm', 'hand', 'arm'],
      ['нога', 'leg / foot', 'leg', 'foot'],
      ['око', 'eye'],
      ['уво', 'ear'],
      ['стомак', 'stomach', 'tummy', 'belly'],
      ['зуб', 'tooth'],
    ], [
      ['Боли ме глава.', 'My head hurts.', 'I have a headache.', '=Глава ме боли.'],
      ['Боле ме ноге.', 'My legs hurt.', 'My feet hurt.', '=Ноге ме боле.'],
      ['Она има плаве очи.', 'She has blue eyes.', 'She has got blue eyes.', 'Her eyes are blue.'],
      ['Боли ли те стомак?', 'Does your stomach hurt?', 'Do you have a stomach ache?', 'Does your tummy hurt?'],
      ['Перем руке.', 'I am washing my hands.', 'I wash my hands.'],
      ['Боли ме зуб.', 'My tooth hurts.', 'I have a toothache.', '=Зуб ме боли.'],
    ]),
    L('At the doctor', [
      ['болестан', 'ill', 'sick'],
      ['температура', 'temperature / fever', 'temperature', 'fever'],
      ['лек', 'medicine', 'medication'],
      ['апотека', 'pharmacy', 'chemist'],
      ['прехлада', 'cold (illness)', 'cold'],
      ['кашаљ', 'cough'],
      ['болница', 'hospital'],
    ], [
      ['Болестан сам.', 'I am ill.', 'I am sick.', '~Болесна сам.'],
      ['Имам температуру.', 'I have a temperature.', 'I have a fever.'],
      ['Треба ми лекар.', 'I need a doctor.', 'I need to see a doctor.'],
      ['Апотека је близу болнице.', 'The pharmacy is near the hospital.', 'The chemist is near the hospital.'],
      ['Пијте овај лек два пута дневно.', 'Take this medicine twice a day.', 'Take this medicine two times a day.', 'Drink this medicine twice a day.'],
      ['Она има прехладу и кашаљ.', 'She has a cold and a cough.', 'She has got a cold and a cough.'],
    ]),
    L('Staying healthy', [
      ['здрав', 'healthy'],
      ['воће', 'fruit'],
      ['поврће', 'vegetables'],
      ['вежбати', 'to exercise', 'to practise', 'to practice'],
      ['шетња', 'walk (a stroll)', 'walk', 'stroll'],
      ['осећати се', 'to feel'],
    ], [
      ['Једем воће и поврће сваки дан.', 'I eat fruit and vegetables every day.', 'I eat fruits and vegetables every day.', 'Every day I eat fruit and vegetables.'],
      ['Вежбам три пута недељно.', 'I exercise three times a week.', 'I work out three times a week.', 'I train three times a week.', 'I exercise three times per week.'],
      ['Како се осећаш?', 'How do you feel?', 'How are you feeling?'],
      ['Осећам се боље.', 'I feel better.', 'I am feeling better.'],
      ['Шетња је здрава.', 'Walking is healthy.', 'A walk is healthy.'],
      ['Не пушим.', 'I do not smoke.', 'I am a non-smoker.'],
    ]),
  ], { title: 'Код лекара', lines: [
    ['Лекарка', 'Добар дан. Шта вас боли?', 'Good afternoon. What hurts?'],
    ['Никола', 'Боли ме глава и имам кашаљ.', 'My head hurts and I have a cough.'],
    ['Лекарка', 'Имате ли температуру?', 'Do you have a temperature?'],
    ['Никола', 'Да, од јуче.', 'Yes, since yesterday.'],
    ['Лекарка', 'То је прехлада. Пијте овај лек два пута дневно и много воде.', 'It is a cold. Take this medicine twice a day and drink lots of water.'],
    ['Никола', 'Хвала. Могу ли сутра на посао?', 'Thank you. Can I go to work tomorrow?'],
    ['Лекарка', 'Не, останите код куће три дана.', 'No, stay at home for three days.'],
  ], q: [['What does Nikola have?', ['A cold', 'A broken leg', 'A toothache']], ['How long should he stay at home?', ['Three days', 'One day', 'A week']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Would like: желео бих</h3>
    <p>The polite form is the conditional: <b>желео бих</b> (a man), <b>желела бих</b> (a woman) = I would like. <b>Желео бих собу за две ноћи.</b></p>
    <h3>In and at: the locative</h3>
    <p>After <b>у</b> and <b>на</b> for a place, nouns take the locative: <b>хотел → у хотелу</b>, <b>спрат → на трећем спрату</b>, <b>граница → на граници</b>.</p>
    <h3>From: са, из, од</h3>
    <p><b>са</b> (off a surface: <b>са перона</b>), <b>из</b> (out of a place: <b>из Ниша</b>), <b>од</b> (from a person or a time: <b>од јуче</b>). All three take the genitive.</p>`, [
    L('At the station', [
      ['перон', 'platform'],
      ['полазак', 'departure'],
      ['долазак', 'arrival'],
      ['кашњење', 'delay'],
      ['путник', 'passenger', 'traveller', 'traveler'],
      ['повратна карта', 'return ticket', 'round-trip ticket'],
    ], [
      ['Воз креће са другог перона.', 'The train leaves from the second platform.', 'The train leaves from platform two.'],
      ['Када је полазак?', 'When is the departure?', 'When does it leave?'],
      ['Долазак је у пет сати.', 'The arrival is at five o\'clock.', 'Arrival is at five o\'clock.', 'The arrival is at five.', 'Arrival is at five.'],
      ['Авион има кашњење.', 'The plane is delayed.', 'The plane has a delay.'],
      ['Једну повратну карту за Ниш, молим.', 'One return ticket to Niš, please.', 'A return ticket to Niš, please.', 'One round-trip ticket to Niš, please.', 'A round-trip ticket to Niš, please.'],
      ['Сви путници излазе.', 'All the passengers are getting off.', 'All passengers are getting off.', 'All the passengers get off.'],
    ]),
    L('At the hotel', [
      ['рецепција', 'reception', 'front desk'],
      ['ноћ', 'night'],
      ['резервација', 'reservation', 'booking'],
      ['лифт', 'lift', 'elevator'],
      ['спрат', 'floor (storey)', 'floor', 'storey', 'story'],
      ['пешкир', 'towel'],
    ], [
      ['Имам резервацију на име Петровић.', 'I have a reservation under the name Petrović.', 'I have a booking under the name Petrović.', 'I have a reservation in the name of Petrović.'],
      ['Желео бих собу за две ноћи.', 'I would like a room for two nights.', 'I would like to have a room for two nights.', 'I want a room for two nights.', '~Желела бих собу за две ноћи.'],
      ['Соба је на трећем спрату.', 'The room is on the third floor.'],
      ['Лифт је поред рецепције.', 'The lift is next to reception.', 'The elevator is next to reception.', 'The lift is next to the reception.', 'The elevator is next to the front desk.'],
      ['Да ли је доручак укључен?', 'Is breakfast included?', 'Is the breakfast included?'],
      ['Треба ми још један пешкир.', 'I need another towel.', 'I need one more towel.'],
    ]),
    L('Planning a trip', [
      ['путовање', 'trip / journey', 'trip', 'journey'],
      ['виза', 'visa'],
      ['граница', 'border'],
      ['мапа', 'map'],
      ['туриста', 'tourist'],
      ['знаменитост', 'sight (landmark)', 'sight', 'landmark'],
    ], [
      ['Путовање траје три сата.', 'The trip takes three hours.', 'The journey takes three hours.', 'The journey lasts three hours.'],
      ['Да ли ми треба виза?', 'Do I need a visa?', 'Will I need a visa?'],
      ['Чекамо на граници.', 'We are waiting at the border.', 'We wait at the border.'],
      ['Имаш ли мапу града?', 'Do you have a map of the city?', 'Do you have a city map?', 'Do you have a map of the town?'],
      ['Лети има много туриста.', 'There are many tourists in summer.', 'In summer there are many tourists.', 'There are a lot of tourists in summer.'],
      ['Желимо да видимо знаменитости.', 'We want to see the sights.', 'We would like to see the sights.'],
    ]),
  ], { title: 'Соба без погледа', lines: [
    ['Гост', 'Добро вече. Имам резервацију на име Јовановић.', 'Good evening. I have a reservation under the name Jovanović.'],
    ['Рецепционер', 'Да, соба за две ноћи. Соба је на петом спрату.', 'Yes, a room for two nights. The room is on the fifth floor.'],
    ['Гост', 'Да ли је доручак укључен?', 'Is breakfast included?'],
    ['Рецепционер', 'Јесте, од седам до десет.', 'It is, from seven to ten.'],
    ['Гост', 'Где је лифт?', 'Where is the lift?'],
    ['Рецепционер', 'Нажалост, лифт је покварен.', 'Unfortunately, the lift is out of order.'],
    ['Гост', 'Пети спрат? Онда ми треба и вечера!', 'The fifth floor? Then I need dinner too!'],
  ], q: [['How long is the guest staying?', ['Two nights', 'One night', 'A week']], ['What is the problem?', ['The lift is broken', 'There is no breakfast', 'There is no reservation']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Two verbs for one action</h3>
    <p>Most Serbian verbs come in pairs. The <b>imperfective</b> one is for a process or a habit, the <b>perfective</b> one for a single finished action: <b>писати / написати</b>, <b>радити / урадити</b>, <b>читати / прочитати</b>. <b>Читао сам чланак</b> = I was reading an article; <b>Прочитао сам чланак</b> = I read (finished) the article.</p>
    <h3>Working as: као</h3>
    <p><b>Радим као конобар</b> = I work as a waiter. After <b>као</b> the noun stays in the nominative.</p>
    <h3>Women’s job titles</h3>
    <p>Many job words have a feminine form: <b>новинар → новинарка</b>, <b>конобар → конобарица</b>, <b>наставник → наставница</b>.</p>`, [
    L('At work', [
      ['шеф', 'boss'],
      ['састанак', 'meeting'],
      ['плата', 'salary', 'pay', 'wage'],
      ['рачунар', 'computer'],
      ['фирма', 'company (firm)', 'company', 'firm'],
      ['задатак', 'task'],
    ], [
      ['Мој шеф је строг.', 'My boss is strict.', 'My manager is strict.'],
      ['Састанак почиње у десет.', 'The meeting starts at ten.', 'The meeting begins at ten.'],
      ['Радим за малу фирму.', 'I work for a small company.', 'I work for a small firm.'],
      ['Плата није велика.', 'The salary is not big.', 'The salary is not high.', 'The pay is not high.'],
      ['Сваки дан радим на рачунару.', 'I work on a computer every day.', 'Every day I work on a computer.', 'Every day I work on the computer.', 'I work on the computer every day.'],
      ['Имам много задатака.', 'I have many tasks.', 'I have a lot of tasks.', 'I have lots of tasks.'],
    ]),
    L('Finding a job', [
      ['оглас', 'ad (advert)', 'ad', 'advert', 'advertisement'],
      ['искуство', 'experience'],
      ['разговор за посао', 'job interview', 'interview'],
      ['пријавити се', 'to apply', 'to sign up'],
      ['запослен', 'employed'],
      ['незапослен', 'unemployed'],
    ], [
      ['Тражим посао.', 'I am looking for a job.', 'I am looking for work.'],
      ['Видео сам оглас на интернету.', 'I saw an ad on the internet.', 'I saw an advert on the internet.', 'I saw an ad online.', 'I saw an advert online.', '~Видела сам оглас на интернету.'],
      ['Имате ли искуства?', 'Do you have experience?', 'Do you have any experience?'],
      ['Сутра имам разговор за посао.', 'Tomorrow I have a job interview.', 'I have a job interview tomorrow.', '=Имам сутра разговор за посао.'],
      ['Пријавио сам се за тај посао.', 'I applied for that job.', 'I have applied for that job.', '~Пријавила сам се за тај посао.'],
      ['Мој брат је незапослен.', 'My brother is unemployed.', 'My brother is out of work.', 'My brother does not have a job.'],
    ]),
    L('A working day', [
      ['смена', 'shift'],
      ['пауза', 'break'],
      ['прековремено', 'overtime'],
      ['пензија', 'retirement / pension', 'retirement', 'pension'],
      ['слободан дан', 'day off'],
      ['клијент', 'client', 'customer'],
    ], [
      ['Данас радим ноћну смену.', 'Today I am working the night shift.', 'I am working the night shift today.', 'Today I work the night shift.'],
      ['Пауза за ручак је у подне.', 'The lunch break is at noon.', 'Lunch break is at noon.'],
      ['Често радим прековремено.', 'I often work overtime.', 'I work overtime often.', 'I frequently work overtime.'],
      ['Мој деда је у пензији.', 'My grandfather is retired.', 'My grandpa is retired.'],
      ['Сутра имам слободан дан.', 'Tomorrow I have a day off.', 'I have a day off tomorrow.', 'I have the day off tomorrow.'],
      ['Клијент чека у канцеларији.', 'The client is waiting in the office.', 'The customer is waiting in the office.'],
    ]),
  ], { title: 'Разговор за посао', lines: [
    ['Директорка', 'Зашто желите да радите код нас?', 'Why do you want to work for us?'],
    ['Јелена', 'Видела сам оглас и волим да радим са клијентима.', 'I saw the ad and I like working with clients.'],
    ['Директорка', 'Имате ли искуства?', 'Do you have experience?'],
    ['Јелена', 'Да, три године сам радила у банци.', 'Yes, I worked in a bank for three years.'],
    ['Директорка', 'Добро. Понекад радимо прековремено. Да ли је то проблем?', 'Good. Sometimes we work overtime. Is that a problem?'],
    ['Јелена', 'Није проблем, ако је плата добра!', 'It is not a problem, if the salary is good!'],
  ], q: [['Where did Jelena work before?', ['In a bank', 'In a hospital', 'In a restaurant']], ['How long did she work there?', ['Three years', 'One year', 'Ten years']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Polite requests</h3>
    <p><b>Можете ли да …?</b> = Can you …? Even more polite: <b>Да ли бисте могли да …?</b> = Could you …? <b>Можете ли да поправите ауто?</b></p>
    <h3>Must and have to</h3>
    <p><b>морати</b> + <b>да</b> + present: <b>Морам да пошаљем пакет</b> = I have to send a parcel.</p>
    <h3>Commands</h3>
    <p>The imperative ends in <b>-и</b> or <b>-ј</b> for <b>ти</b> and adds <b>-те</b> for <b>ви</b>: <b>напиши / напишите</b> (write), <b>пошаљи / пошаљите</b> (send), <b>чекај / чекајте</b> (wait).</p>`, [
    L('At the bank', [
      ['банка', 'bank'],
      ['новац', 'money'],
      ['текући рачун', 'current account', 'checking account', 'account'],
      ['банкомат', 'cash machine', 'ATM', 'cashpoint'],
      ['картица', 'card (bank card)', 'card', 'bank card'],
      ['разменити', 'to exchange (money)', 'to exchange', 'to change'],
      ['курс', 'exchange rate', 'rate'],
    ], [
      ['Где је најближи банкомат?', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the nearest cashpoint?'],
      ['Желим да отворим текући рачун.', 'I want to open a current account.', 'I want to open a checking account.', 'I would like to open a current account.', 'I want to open an account.'],
      ['Изгубио сам картицу.', 'I lost my card.', 'I have lost my card.', '~Изгубила сам картицу.'],
      ['Где могу да разменим новац?', 'Where can I exchange money?', 'Where can I change money?'],
      ['Какав је курс евра данас?', 'What is the euro exchange rate today?', 'What is the exchange rate for the euro today?'],
      ['Банка ради до четири.', 'The bank is open until four.', 'The bank works until four.'],
    ]),
    L('At the post office', [
      ['пошта', 'post office / mail', 'post office', 'mail', 'post'],
      ['пакет', 'parcel', 'package'],
      ['марка', 'stamp'],
      ['послати', 'to send'],
      ['адреса', 'address'],
      ['коверта', 'envelope'],
    ], [
      ['Морам да пошаљем пакет.', 'I have to send a parcel.', 'I must send a parcel.', 'I have to send a package.', 'I need to send a package.', 'I need to send a parcel.'],
      ['Једну марку за Немачку, молим.', 'One stamp for Germany, please.', 'A stamp for Germany, please.'],
      ['Која је твоја адреса?', 'What is your address?'],
      ['Пошта је затворена недељом.', 'The post office is closed on Sundays.', 'On Sundays the post office is closed.', 'The post office is closed on Sunday.'],
      ['Напиши адресу на коверти.', 'Write the address on the envelope.', 'Write down the address on the envelope.'],
      ['Пакет стиже за три дана.', 'The parcel arrives in three days.', 'The package arrives in three days.', 'The parcel will arrive in three days.'],
    ]),
    L('Repairs', [
      ['поправити', 'to fix', 'to repair'],
      ['покварен', 'broken (out of order)', 'broken', 'out of order'],
      ['мајстор', 'repairman', 'handyman', 'tradesman'],
      ['телефон', 'phone', 'telephone'],
      ['фризер', 'hairdresser', 'barber'],
      ['гаранција', 'warranty', 'guarantee'],
    ], [
      ['Мој телефон је покварен.', 'My phone is broken.', 'My telephone is broken.', 'My phone does not work.'],
      ['Можете ли да поправите ауто?', 'Can you fix the car?', 'Can you repair the car?'],
      ['Мајстор долази сутра.', 'The repairman is coming tomorrow.', 'The handyman is coming tomorrow.', 'The repairman comes tomorrow.'],
      ['Лифт је покварен.', 'The lift is out of order.', 'The elevator is out of order.', 'The lift is broken.', 'The elevator is broken.'],
      ['Идем код фризера.', 'I am going to the hairdresser.', 'I am going to the barber.', 'I am going to the hairdresser\'s.', 'I go to the hairdresser.'],
      ['Телефон има гаранцију две године.', 'The phone has a two-year warranty.', 'The phone has a warranty for two years.', 'The phone has a two-year guarantee.'],
    ]),
  ], { title: 'Изгубљена картица', lines: [
    ['Марко', 'Добар дан. Изгубио сам картицу.', 'Good afternoon. I have lost my card.'],
    ['Службеница', 'Када сте је изгубили?', 'When did you lose it?'],
    ['Марко', 'Јуче, мислим. Била је у новчанику.', 'Yesterday, I think. It was in my wallet.'],
    ['Службеница', 'Блокирала сам стару картицу. Нова стиже поштом за пет дана.', 'I have blocked the old card. The new one arrives by post in five days.'],
    ['Марко', 'Пет дана? А како да платим ручак?', 'Five days? And how do I pay for lunch?'],
    ['Службеница', 'Овде има банкомат, али вам треба картица…', 'There is a cash machine here, but you need a card…'],
  ], q: [['What did Marko lose?', ['His bank card', 'His phone', 'His passport']], ['How will the new card arrive?', ['By post in five days', 'Tomorrow at the bank', 'By email']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>How much: the genitive</h3>
    <p>After words of quantity the noun goes into the genitive: <b>килограм парадајза</b>, <b>литар млека</b>, <b>мало соли</b>, <b>много јаја</b>, <b>без шећера</b>.</p>
    <h3>Recipes use the imperative</h3>
    <p>Recipes speak to <b>ви</b>: <b>исеците</b> (cut), <b>додајте</b> (add), <b>помешајте</b> (mix), <b>сипајте</b> (pour), <b>ставите</b> (put).</p>
    <h3>With: the instrumental</h3>
    <p>For a tool, use the instrumental without a preposition: <b>једемо кашиком</b> (with a spoon), <b>сечем ножем</b> (with a knife).</p>`, [
    L('At the market', [
      ['пијаца', 'market', 'farmers market'],
      ['килограм', 'kilogram', 'kilo'],
      ['парадајз', 'tomato', 'tomatoes'],
      ['кромпир', 'potato', 'potatoes'],
      ['лук', 'onion'],
      ['јаје', 'egg'],
      ['литар', 'litre', 'liter'],
    ], [
      ['Идемо на пијацу суботом.', 'We go to the market on Saturdays.', 'We go to the market on Saturday.'],
      ['Килограм парадајза, молим.', 'A kilo of tomatoes, please.', 'One kilo of tomatoes, please.', 'A kilogram of tomatoes, please.', 'One kilogram of tomatoes, please.'],
      ['Колико кошта кромпир?', 'How much are the potatoes?', 'How much do the potatoes cost?', 'How much is the potato?', 'How much does the potato cost?'],
      ['Треба нам десет јаја.', 'We need ten eggs.'],
      ['Купи литар млека.', 'Buy a litre of milk.', 'Buy a liter of milk.'],
      ['Овај лук је свеж.', 'This onion is fresh.'],
    ]),
    L('A recipe', [
      ['рецепт', 'recipe'],
      ['со', 'salt'],
      ['шећер', 'sugar'],
      ['уље', 'oil'],
      ['брашно', 'flour'],
      ['исећи', 'to cut', 'to chop', 'to slice'],
      ['додати', 'to add'],
    ], [
      ['Ово је бакин рецепт.', 'This is grandma\'s recipe.', 'This is grandmother\'s recipe.', 'This is my grandmother\'s recipe.'],
      ['Исеците лук.', 'Chop the onion.', 'Cut the onion.', 'Slice the onion.'],
      ['Додајте мало соли.', 'Add a little salt.', 'Add some salt.', 'Add a bit of salt.'],
      ['Кафу пијем без шећера.', 'I drink coffee without sugar.', 'I drink my coffee without sugar.', '=Пијем кафу без шећера.'],
      ['Помешајте брашно и јаја.', 'Mix the flour and the eggs.', 'Mix flour and eggs.', 'Mix the flour and eggs.'],
      ['Сипајте уље у шерпу.', 'Pour the oil into the pot.', 'Pour oil into the pot.', 'Pour the oil into the pan.'],
    ]),
    L('In the kitchen', [
      ['тањир', 'plate'],
      ['нож', 'knife'],
      ['виљушка', 'fork'],
      ['кашика', 'spoon'],
      ['чаша', 'glass'],
      ['рерна', 'oven'],
      ['шерпа', 'pot', 'pan', 'saucepan'],
    ], [
      ['Ставите тањире на сто.', 'Put the plates on the table.', 'Set the plates on the table.'],
      ['Треба ми нож и виљушка.', 'I need a knife and a fork.', 'I need a knife and fork.'],
      ['Може ли још једна чаша?', 'Could I have another glass?', 'Can I have another glass?', 'Can I have one more glass?'],
      ['Пита је у рерни.', 'The pie is in the oven.', 'The pastry is in the oven.'],
      ['Супу једемо кашиком.', 'We eat soup with a spoon.', 'We eat the soup with a spoon.', '=Једемо супу кашиком.'],
      ['Шерпа је врућа.', 'The pot is hot.', 'The pan is hot.'],
    ]),
  ], { title: 'Бакина пита', lines: [
    ['Ана', 'Бако, како се прави твоја пита?', 'Grandma, how do you make your pie?'],
    ['Бака', 'Треба ти брашно, четири јаја, сир и мало уља.', 'You need flour, four eggs, cheese and a little oil.'],
    ['Ана', 'Колико сира?', 'How much cheese?'],
    ['Бака', 'Пола килограма. Помешај сир и јаја, па додај мало соли.', 'Half a kilo. Mix the cheese and eggs, then add a little salt.'],
    ['Ана', 'А колико дуго је у рерни?', 'And how long is it in the oven?'],
    ['Бака', 'Четрдесет минута. И не отварај рерну!', 'Forty minutes. And do not open the oven!'],
  ], q: [['How many eggs are in the pie?', ['Four', 'Two', 'Ten']], ['How long does it bake?', ['Forty minutes', 'Ten minutes', 'Two hours']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Мислим да …</h3>
    <p>“I think (that)” is <b>мислим да</b> + a full sentence: <b>Мислим да је то добра идеја.</b> Agreeing: <b>Слажем се</b>; disagreeing: <b>Не слажем се</b>.</p>
    <h3>Liking with свиђати се</h3>
    <p><b>Свиђа ми се</b> = I like it (literally “it pleases me”). The thing liked is the subject: <b>Свиђа ми се град</b>, <b>Свиђају ми се ципеле</b>.</p>
    <h3>Because, if, although</h3>
    <p><b>зато што</b> and <b>јер</b> both mean “because”. <b>ако</b> = if, <b>иако</b> = although, <b>дакле</b> = so. <b>Зашто?</b> = Why?</p>`, [
    L('Emotions', [
      ['тужан', 'sad'],
      ['љут', 'angry', 'mad'],
      ['уморан', 'tired'],
      ['нервозан', 'nervous'],
      ['узбуђен', 'excited'],
      ['забринут', 'worried'],
      ['досадан', 'boring'],
    ], [
      ['Зашто си тужан?', 'Why are you sad?', 'How come you are sad?', '~Зашто си тужна?'],
      ['Уморна сам после посла.', 'I am tired after work.', 'After work I am tired.', '~Уморан сам после посла.'],
      ['Он је љут на мене.', 'He is angry with me.', 'He is mad at me.', 'He is angry at me.'],
      ['Мало сам нервозан пре испита.', 'I am a little nervous before the exam.', 'I am a bit nervous before the exam.', '~Мало сам нервозна пре испита.'],
      ['Деца су узбуђена.', 'The children are excited.', 'The kids are excited.'],
      ['Овај филм је досадан.', 'This film is boring.', 'This movie is boring.'],
    ]),
    L('Opinions', [
      ['мислити', 'to think'],
      ['слагати се', 'to agree'],
      ['свиђати се', 'to like (to please)', 'to like', 'to please'],
      ['мишљење', 'opinion'],
      ['идеја', 'idea'],
      ['можда', 'maybe', 'perhaps'],
    ], [
      ['Мислим да је то добра идеја.', 'I think that is a good idea.', 'I think it is a good idea.', 'I think that it is a good idea.'],
      ['Слажем се с тобом.', 'I agree with you.', 'I am in agreement with you.'],
      ['Не слажем се.', 'I do not agree.', 'I disagree.'],
      ['Свиђа ми се овај град.', 'I like this city.', 'I like this town.', '=Овај град ми се свиђа.'],
      ['Какво је твоје мишљење?', 'What is your opinion?', 'What do you think?'],
      ['Можда си у праву.', 'Maybe you are right.', 'Perhaps you are right.'],
    ]),
    L('Reasons', [
      ['зашто', 'why'],
      ['зато што', 'because'],
      ['јер', 'since (because)', 'since', 'because', 'as'],
      ['ако', 'if'],
      ['иако', 'although', 'even though'],
      ['дакле', 'so (therefore)', 'so', 'therefore'],
    ], [
      ['Зашто учиш српски?', 'Why are you learning Serbian?', 'Why do you learn Serbian?', 'Why do you study Serbian?', 'Why are you studying Serbian?'],
      ['Учим српски зато што волим Београд.', 'I am learning Serbian because I love Belgrade.', 'I learn Serbian because I love Belgrade.', 'I am learning Serbian because I like Belgrade.'],
      ['Остајем код куће јер сам болестан.', 'I am staying at home because I am ill.', 'I am staying home because I am sick.', 'I am staying at home because I am sick.', 'I am staying home because I am ill.', '~Остајем код куће јер сам болесна.'],
      ['Ако пада киша, идемо у биоскоп.', 'If it rains, we will go to the cinema.', 'If it rains, we go to the cinema.', 'If it rains, we are going to the cinema.', 'If it rains, we will go to the movies.', 'If it rains, we go to the movies.'],
      ['Иако је хладно, идем у шетњу.', 'Although it is cold, I am going for a walk.', 'Even though it is cold, I am going for a walk.', 'Although it is cold, I go for a walk.'],
      ['Касно је, дакле идем кући.', 'It is late, so I am going home.', 'It is late, so I go home.'],
    ]),
  ], { title: 'Досадан филм', lines: [
    ['Милица', 'Како ти се свидео филм?', 'How did you like the film?'],
    ['Душан', 'Искрено, мислим да је био досадан.', 'Honestly, I think it was boring.'],
    ['Милица', 'Не слажем се! Мени је био занимљив.', 'I do not agree! I found it interesting.'],
    ['Душан', 'Можда, али био сам уморан после посла.', 'Maybe, but I was tired after work.'],
    ['Милица', 'Зато си спавао у биоскопу!', 'That is why you slept in the cinema!'],
    ['Душан', 'Нисам спавао, само сам мислио…', 'I was not sleeping, I was just thinking…'],
  ], q: [['What does Dušan think of the film?', ['It was boring', 'It was interesting', 'It was too short']], ['Why was Dušan tired?', ['He had worked all day', 'He was ill', 'He had run a race']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>Bigger, older, better</h3>
    <p>Most comparatives add <b>-ији</b>: <b>стар → старији</b>, <b>нов → новији</b>, <b>занимљив → занимљивији</b>. Some change: <b>велики → већи</b>, <b>мали → мањи</b>, <b>добар → бољи</b>, <b>лош → гори</b>, <b>млад → млађи</b>, <b>брз → бржи</b>.</p>
    <h3>Than: од or него</h3>
    <p><b>од</b> + genitive: <b>Воз је бржи од аутобуса.</b> <b>него</b> before other words: <b>горе него јуче</b>.</p>
    <h3>The best</h3>
    <p>Add <b>нај-</b> to the comparative: <b>бољи → најбољи</b>, <b>већи → највећи</b>, <b>лепши → најлепши</b>.</p>`, [
    L('More and less', [
      ['већи', 'bigger', 'larger'],
      ['мањи', 'smaller'],
      ['бољи', 'better'],
      ['гори', 'worse'],
      ['старији', 'older'],
      ['млађи', 'younger'],
      ['него', 'than'],
    ], [
      ['Београд је већи од Новог Сада.', 'Belgrade is bigger than Novi Sad.', 'Belgrade is larger than Novi Sad.'],
      ['Мој брат је старији од мене.', 'My brother is older than me.', 'My brother is older than I am.'],
      ['Ова кафа је боља.', 'This coffee is better.'],
      ['Данас је време горе него јуче.', 'Today the weather is worse than yesterday.', 'The weather is worse today than yesterday.'],
      ['Моја сестра је млађа.', 'My sister is younger.'],
      ['Овај стан је мањи, али јефтинији.', 'This apartment is smaller, but cheaper.', 'This flat is smaller, but cheaper.', 'This apartment is smaller but cheaper.', 'This flat is smaller but cheaper.'],
    ]),
    L('The best', [
      ['најбољи', 'the best', 'best'],
      ['највећи', 'the biggest', 'biggest', 'the largest', 'largest'],
      ['лош', 'bad'],
      ['брз', 'fast', 'quick'],
      ['спор', 'slow'],
      ['занимљив', 'interesting'],
    ], [
      ['Ово је најбољи ресторан у граду.', 'This is the best restaurant in town.', 'This is the best restaurant in the city.'],
      ['Који је највећи град у Србији?', 'What is the biggest city in Serbia?', 'Which is the biggest city in Serbia?', 'What is the largest city in Serbia?', 'Which is the largest city in Serbia?'],
      ['Пролеће је најлепше годишње доба.', 'Spring is the most beautiful season.', 'Spring is the nicest season.', 'Spring is the loveliest season.'],
      ['Воз је бржи од аутобуса.', 'The train is faster than the bus.', 'The train is quicker than the bus.'],
      ['Интернет је данас веома спор.', 'The internet is very slow today.', 'Today the internet is very slow.', 'The internet is really slow today.'],
      ['Ова књига је занимљивија.', 'This book is more interesting.'],
    ]),
    L('Describing places', [
      ['миран', 'quiet / calm', 'quiet', 'calm', 'peaceful'],
      ['бучан', 'noisy', 'loud'],
      ['чист', 'clean'],
      ['прљав', 'dirty'],
      ['модеран', 'modern'],
      ['центар', 'centre (of town)', 'centre', 'center', 'city centre', 'downtown'],
    ], [
      ['Село је мирније од града.', 'The village is quieter than the city.', 'The village is calmer than the city.', 'The countryside is quieter than the city.'],
      ['Центар је бучан ноћу.', 'The centre is noisy at night.', 'The center is noisy at night.', 'Downtown is noisy at night.'],
      ['Улице су чисте.', 'The streets are clean.'],
      ['Река је прљава.', 'The river is dirty.'],
      ['Нови Београд је модеран.', 'New Belgrade is modern.', 'Novi Beograd is modern.'],
      ['Живимо близу центра.', 'We live near the centre.', 'We live near the center.', 'We live close to the centre.', 'We live close to the center.', 'We live near downtown.'],
    ]),
  ], { title: 'Београд или Нови Сад?', lines: [
    ['Сара', 'Где је боље живети, у Београду или у Новом Саду?', 'Where is it better to live, in Belgrade or in Novi Sad?'],
    ['Вук', 'Београд је већи и има више посла.', 'Belgrade is bigger and has more work.'],
    ['Сара', 'Али Нови Сад је мирнији и чистији.', 'But Novi Sad is quieter and cleaner.'],
    ['Вук', 'Тачно. И станови су јефтинији.', 'True. And the flats are cheaper.'],
    ['Сара', 'Онда је Нови Сад најбољи избор!', 'Then Novi Sad is the best choice!'],
    ['Вук', 'Осим ако волиш бучне ноћи…', 'Unless you like noisy nights…'],
  ], q: [['What is Belgrade better for?', ['Work', 'Peace and quiet', 'Cheap flats']], ['What does Sara choose?', ['Novi Sad', 'Belgrade', 'A village']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Should: треба да</h3>
    <p><b>треба да</b> + present gives advice: <b>Треба да чувамо природу</b> = We should protect nature. Here <b>треба</b> never changes.</p>
    <h3>Places in nature</h3>
    <p><b>у шуми</b> (in the forest), <b>на реци</b> (on the river), <b>на селу</b> (in the countryside), <b>на брду</b> (on the hill). <b>Кроз шуму</b> = through the forest (accusative).</p>
    <h3>Don’t: не + imperative</h3>
    <p><b>Не бацај смеће!</b> = Don’t throw rubbish! With <b>ви</b>: <b>Не бацајте!</b></p>`, [
    L('Animals', [
      ['пас', 'dog'],
      ['мачка', 'cat'],
      ['коњ', 'horse'],
      ['крава', 'cow'],
      ['птица', 'bird'],
      ['животиња', 'animal'],
      ['овца', 'sheep'],
    ], [
      ['Имамо пса и две мачке.', 'We have a dog and two cats.', 'We have got a dog and two cats.'],
      ['Мој деда има коње и краве.', 'My grandfather has horses and cows.', 'My grandpa has horses and cows.'],
      ['Птице певају ујутру.', 'Birds sing in the morning.', 'The birds sing in the morning.', 'The birds are singing in the morning.'],
      ['Која је твоја омиљена животиња?', 'What is your favourite animal?', 'What is your favorite animal?', 'Which is your favourite animal?', 'Which is your favorite animal?'],
      ['Овце су на брду.', 'The sheep are on the hill.'],
      ['Пас спава испред куће.', 'The dog is sleeping in front of the house.', 'The dog sleeps in front of the house.'],
    ]),
    L('Landscapes', [
      ['шума', 'forest', 'woods'],
      ['река', 'river'],
      ['језеро', 'lake'],
      ['село', 'village / countryside', 'village', 'countryside'],
      ['поље', 'field'],
      ['брдо', 'hill'],
      ['дрво', 'tree'],
    ], [
      ['Шетамо кроз шуму.', 'We walk through the forest.', 'We are walking through the forest.', 'We walk through the woods.', 'We are walking through the woods.'],
      ['Дунав је дуга река.', 'The Danube is a long river.'],
      ['Купамо се у језеру.', 'We swim in the lake.', 'We are swimming in the lake.', 'We bathe in the lake.'],
      ['Моја бака живи на селу.', 'My grandmother lives in the countryside.', 'My grandma lives in the countryside.', 'My grandmother lives in the country.', 'My grandma lives in the country.', 'My grandmother lives in a village.'],
      ['Иза куће је велико поље.', 'Behind the house there is a big field.', 'There is a big field behind the house.', 'Behind the house is a big field.'],
      ['Ово дрво је веома старо.', 'This tree is very old.', 'This tree is really old.'],
    ]),
    L('The environment', [
      ['природа', 'nature'],
      ['ваздух', 'air'],
      ['смеће', 'rubbish / trash', 'rubbish', 'trash', 'garbage', 'litter'],
      ['рециклирати', 'to recycle'],
      ['загађење', 'pollution'],
      ['чувати', 'to protect / look after', 'to protect', 'to look after', 'to keep'],
      ['клима', 'climate'],
    ], [
      ['Треба да чувамо природу.', 'We should protect nature.', 'We need to protect nature.', 'We should look after nature.'],
      ['Ваздух у граду није чист.', 'The air in the city is not clean.', 'The air in the town is not clean.'],
      ['Не бацај смеће на улицу.', 'Do not throw rubbish on the street.', 'Do not throw trash on the street.', 'Do not throw garbage on the street.', 'Do not throw litter on the street.'],
      ['Рециклирамо папир и стакло.', 'We recycle paper and glass.', 'We are recycling paper and glass.'],
      ['Загађење је велики проблем.', 'Pollution is a big problem.', 'Pollution is a major problem.', 'Pollution is a large problem.'],
      ['Клима се мења.', 'The climate is changing.'],
    ]),
  ], { title: 'Викенд на селу', lines: [
    ['Петар', 'Овог викенда идемо код баке на село.', 'This weekend we are going to grandma\'s in the countryside.'],
    ['Тијана', 'Супер! Има ли још краве?', 'Great! Does she still have cows?'],
    ['Петар', 'Има две краве, коња и много мачака.', 'She has two cows, a horse and lots of cats.'],
    ['Тијана', 'Можемо да шетамо кроз шуму до језера.', 'We can walk through the forest to the lake.'],
    ['Петар', 'Да, ваздух је тамо много чистији него у граду.', 'Yes, the air there is much cleaner than in the city.'],
    ['Тијана', 'Само да не пада киша!', 'As long as it does not rain!'],
  ], q: [['Where are they going?', ['To grandma\'s in the countryside', 'To the sea', 'To a hotel in the city']], ['What does grandma have?', ['Two cows, a horse and cats', 'Only a dog', 'Sheep and birds']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>To me, to you: the dative</h3>
    <p>Verbs of giving and sending take the person in the dative: <b>Пошаљи ми поруку</b> (send me a message), <b>Писао сам јој</b> (I wrote to her). Short forms: <b>ми, ти, му, јој, нам, вам, им</b>.</p>
    <h3>Borrowed words</h3>
    <p>Many technology words are borrowed and take normal endings: <b>интернет → на интернету</b>, <b>имејл</b>, <b>апликација</b>, <b>сајт → на сајту</b>.</p>
    <h3>There isn’t: нема</h3>
    <p><b>нема</b> + genitive means “there is no”: <b>Нема интернета</b>, <b>Нема хлеба</b>.</p>`, [
    L('The phone', [
      ['позвати', 'to call', 'to phone', 'to ring'],
      ['порука', 'message', 'text'],
      ['број', 'number'],
      ['мобилни', 'mobile phone', 'mobile', 'cell phone', 'cellphone'],
      ['пуњач', 'charger'],
      ['батерија', 'battery'],
    ], [
      ['Позови ме вечерас.', 'Call me tonight.', 'Phone me tonight.', 'Call me this evening.', 'Ring me tonight.'],
      ['Послао сам ти поруку.', 'I sent you a message.', 'I sent you a text.', 'I have sent you a message.', '~Послала сам ти поруку.'],
      ['Који је твој број телефона?', 'What is your phone number?', 'What is your telephone number?'],
      ['Батерија ми је празна.', 'My battery is dead.', 'My battery is empty.', 'My battery is flat.'],
      ['Имаш ли пуњач?', 'Do you have a charger?', 'Have you got a charger?'],
      ['Изгубио сам мобилни.', 'I lost my mobile.', 'I lost my phone.', 'I lost my cell phone.', 'I lost my mobile phone.', 'I have lost my phone.', '~Изгубила сам мобилни.'],
    ]),
    L('The internet', [
      ['интернет', 'internet'],
      ['лозинка', 'password'],
      ['имејл', 'email', 'e-mail'],
      ['сајт', 'website', 'site'],
      ['апликација', 'app', 'application'],
      ['преузети', 'to download'],
    ], [
      ['Која је лозинка за интернет?', 'What is the password for the internet?', 'What is the internet password?'],
      ['Пошаљи ми имејл.', 'Send me an email.', 'Send me an e-mail.'],
      ['Купујем карте преко сајта.', 'I buy tickets through the website.', 'I buy tickets on the website.', 'I buy tickets via the website.'],
      ['Преузми ову апликацију.', 'Download this app.', 'Download this application.'],
      ['Овде нема интернета.', 'There is no internet here.', 'There is no internet connection here.', 'There is not any internet here.'],
      ['Заборавио сам лозинку.', 'I forgot my password.', 'I forgot the password.', 'I have forgotten my password.', '~Заборавила сам лозинку.'],
    ]),
    L('The news', [
      ['вести', 'news'],
      ['новине', 'newspaper'],
      ['телевизија', 'television', 'TV'],
      ['чланак', 'article'],
      ['емисија', 'programme (show)', 'programme', 'program', 'show'],
      ['новинар', 'journalist', 'reporter'],
    ], [
      ['Гледам вести сваке вечери.', 'I watch the news every evening.', 'I watch the news every night.'],
      ['Мој отац чита новине уз кафу.', 'My father reads the newspaper with his coffee.', 'My father reads the newspaper over coffee.', 'My dad reads the newspaper with his coffee.'],
      ['Шта има на телевизији?', 'What is on television?', 'What is on TV?'],
      ['Прочитао сам занимљив чланак.', 'I read an interesting article.', 'I have read an interesting article.', '~Прочитала сам занимљив чланак.'],
      ['Ова емисија је смешна.', 'This show is funny.', 'This programme is funny.', 'This program is funny.'],
      ['Њена сестра је новинарка.', 'Her sister is a journalist.', 'Her sister is a reporter.'],
    ]),
  ], { title: 'Без интернета', lines: [
    ['Лена', 'Тата, нема интернета!', 'Dad, there is no internet!'],
    ['Тата', 'Знам. Мајстор долази сутра.', 'I know. The repairman is coming tomorrow.'],
    ['Лена', 'Сутра? А шта да радим вечерас?', 'Tomorrow? And what am I supposed to do tonight?'],
    ['Тата', 'Можеш да читаш новине. Или књигу.', 'You can read the newspaper. Or a book.'],
    ['Лена', 'Новине? То је као интернет на папиру!', 'A newspaper? That is like the internet on paper!'],
    ['Тата', 'Тачно. И батерија никад није празна.', 'Exactly. And the battery is never dead.'],
  ], q: [['What is the problem?', ['There is no internet', 'The phone is lost', 'The TV is broken']], ['When is the repairman coming?', ['Tomorrow', 'Tonight', 'Next week']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Telling your story</h3>
    <p><b>Рођен сам</b> (a man) / <b>рођена сам</b> (a woman) <b>у …</b> = I was born in … <b>Кад сам био мали / била мала</b> = When I was little.</p>
    <h3>Used to: некад</h3>
    <p>Serbian uses the imperfective past for habits, often with <b>некад</b>: <b>Некад сам пушио</b> = I used to smoke.</p>
    <h3>Getting married</h3>
    <p>A woman <b>се уда</b> (<b>удала се</b>), a man <b>се ожени</b> (<b>оженио се</b>). The partner goes after <b>за</b> or in the instrumental: <b>удала се за Марка</b>, <b>оженио се Аном</b>.</p>`, [
    L('Childhood', [
      ['детињство', 'childhood'],
      ['рођен', 'born'],
      ['одрастати', 'to grow up'],
      ['школа', 'school'],
      ['играчка', 'toy'],
      ['сећати се', 'to remember'],
    ], [
      ['Рођен сам у Крагујевцу.', 'I was born in Kragujevac.', '~Рођена сам у Крагујевцу.'],
      ['Одрастала сам на селу.', 'I grew up in the countryside.', 'I grew up in a village.', 'I grew up in the country.', '~Одрастао сам на селу.'],
      ['Кад сам био мали, волео сам фудбал.', 'When I was little, I loved football.', 'When I was small, I loved football.', 'When I was little, I liked football.', 'When I was a child, I loved football.', '~Кад сам била мала, волела сам фудбал.'],
      ['Сећаш ли се наше школе?', 'Do you remember our school?', 'Do you recall our school?'],
      ['Имао сам много играчака.', 'I had a lot of toys.', 'I had many toys.', 'I had lots of toys.', '~Имала сам много играчака.'],
      ['Моје детињство је било срећно.', 'My childhood was happy.', 'I had a happy childhood.'],
    ]),
    L('Big events', [
      ['венчање', 'wedding'],
      ['удати се', 'to get married (of a woman)', 'to get married', 'to marry'],
      ['оженити се', 'to get married (of a man)', 'to get married', 'to marry'],
      ['преселити се', 'to move (house)', 'to move'],
      ['дипломирати', 'to graduate'],
      ['рођендан', 'birthday'],
    ], [
      ['Удала се прошле године.', 'She got married last year.', 'She married last year.', 'Last year she got married.'],
      ['Оженио се Аном.', 'He married Ana.', 'He got married to Ana.'],
      ['Венчање је било у јуну.', 'The wedding was in June.', 'The wedding took place in June.'],
      ['Преселили смо се у Београд.', 'We moved to Belgrade.', 'We have moved to Belgrade.'],
      ['Дипломирао је прошлог лета.', 'He graduated last summer.', 'Last summer he graduated.'],
      ['Сутра ми је рођендан.', 'Tomorrow is my birthday.', 'It is my birthday tomorrow.'],
    ]),
    L('Then and now', [
      ['некад', 'once (in the past)', 'once', 'in the past', 'used to'],
      ['променити се', 'to change'],
      ['живот', 'life'],
      ['сећање', 'memory'],
      ['прошлост', 'the past', 'past'],
      ['пре', 'before / ago', 'before', 'ago'],
    ], [
      ['Некад сам пушио, а сада не пушим.', 'I used to smoke, but now I do not smoke.', 'I used to smoke, but now I do not.', 'I used to smoke, and now I do not smoke.', '~Некад сам пушила, а сада не пушим.'],
      ['Град се много променио.', 'The city has changed a lot.', 'The town has changed a lot.', 'The city changed a lot.'],
      ['Живот је био тежи.', 'Life was harder.', 'Life was more difficult.'],
      ['То је лепо сећање.', 'That is a nice memory.', 'That is a beautiful memory.', 'It is a nice memory.'],
      ['Пре десет година сам живео у Немачкој.', 'Ten years ago I lived in Germany.', 'I lived in Germany ten years ago.', '~Пре десет година сам живела у Немачкој.'],
      ['Не мислим много о прошлости.', 'I do not think much about the past.', 'I do not think a lot about the past.'],
    ]),
  ], { title: 'Стара фотографија', lines: [
    ['Унука', 'Деко, ко је ово на фотографији?', 'Grandpa, who is this in the photo?'],
    ['Деда', 'То сам ја. Имао сам десет година.', 'That is me. I was ten years old.'],
    ['Унука', 'Где си одрастао?', 'Where did you grow up?'],
    ['Деда', 'На селу, близу Ваљева. Нисмо имали телевизију ни телефон.', 'In the countryside, near Valjevo. We had no television and no phone.'],
    ['Унука', 'Шта сте радили увече?', 'What did you do in the evening?'],
    ['Деда', 'Причали смо, певали и слушали радио. Живот је био тежи, али леп.', 'We talked, sang and listened to the radio. Life was harder, but beautiful.'],
  ], q: [['Where did grandpa grow up?', ['In the countryside near Valjevo', 'In Belgrade', 'In Germany']], ['What did they not have?', ['Television and a phone', 'A radio', 'A house']]] }),
);

Object.assign(C.gloss, {
  // unit 11
  'боли': 'hurts', 'боле': 'hurt (plural)', 'ме': 'me', 'те': 'you (object)', 'ли': '(question word)', 'плаве': 'blue (f. plural)', 'очи': 'eyes',
  'перем': 'I wash', 'руке': 'hands', 'ноге': 'legs / feet', 'температуру': 'temperature (object form)', 'треба': 'is needed — треба ми = I need',
  'ми': 'to me / me; we', 'болнице': 'hospital (near the …)', 'пијте': 'take / drink (polite command)', 'овај': 'this (m.)', 'пута': 'times',
  'дневно': 'a day / daily', 'прехладу': 'cold (object form)', 'једем': 'I eat', 'и': 'and', 'вежбам': 'I exercise', 'недељно': 'a week / weekly',
  'се': 'oneself (reflexive)', 'осећаш': 'you feel', 'осећам': 'I feel', 'боље': 'better', 'здрава': 'healthy (f.)', 'пушим': 'I smoke',
  // unit 12
  'креће': 'leaves / sets off', 'са': 'from / off; with', 'другог': 'second (from the …)', 'перона': 'platform (from the …)', 'када': 'when',
  'у': 'in / at', 'сати': 'o\'clock / hours', 'авион': 'plane', 'кашњење': 'delay', 'једну': 'one (f., object form)', 'повратну': 'return (f., object form)',
  'за': 'for / to', 'ниш': 'Niš (a city)', 'сви': 'all (m. plural)', 'путници': 'passengers', 'излазе': 'are getting off / go out',
  'резервацију': 'reservation (object form)', 'на': 'on / at / in', 'петровић': 'Petrović (a surname)', 'желео': 'would like (m.) — желео бих',
  'бих': 'would (I would)', 'собу': 'room (object form)', 'ноћи': 'nights', 'трећем': 'third (on the …)', 'спрату': 'floor (on the …)',
  'поред': 'next to', 'рецепције': 'reception (next to …)', 'укључен': 'included', 'један': 'one', 'траје': 'lasts / takes', 'мапу': 'map (object form)',
  'града': 'city (of the …)', 'граници': 'border (at the …)', 'чекамо': 'we wait / are waiting', 'туриста': 'tourists (of …) / tourist',
  'желимо': 'we want', 'видимо': '(we) see', 'знаменитости': 'sights', 'виза': 'visa',
  // unit 13
  'шеф': 'boss', 'строг': 'strict', 'састанак': 'meeting', 'малу': 'small (f., object form)', 'фирму': 'company (object form)', 'плата': 'salary',
  'није': 'is not', 'велика': 'big (f.)', 'рачунару': 'computer (on the …)', 'задатака': 'tasks (of …)', 'много': 'many / a lot', 'видео': 'saw (m.)',
  'оглас': 'ad', 'интернету': 'internet (on the …)', 'имате': 'you have (polite)', 'искуства': 'experience (any …)', 'разговор': 'conversation / interview',
  'пријавио': 'applied (m.)', 'тај': 'that (m.)', 'незапослен': 'unemployed', 'ноћну': 'night (f., object form)', 'смену': 'shift (object form)',
  'пауза': 'break', 'ручак': 'lunch', 'прековремено': 'overtime', 'пензији': 'retirement (in …)', 'клијент': 'client', 'чека': 'is waiting / waits',
  // unit 14
  'најближи': 'nearest (m.)', 'банкомат': 'cash machine', 'отворим': '(I) open', 'текући': 'current', 'рачун': 'account / bill', 'изгубио': 'lost (m.)',
  'картицу': 'card (object form)', 'разменим': '(I) exchange', 'новац': 'money', 'какав': 'what kind of / what (m.)', 'курс': 'exchange rate',
  'евра': 'euro (of the …)', 'банка': 'bank', 'четири': 'four', 'морам': 'I must / have to', 'пошаљем': '(I) send', 'пакет': 'parcel',
  'марку': 'stamp (object form)', 'немачку': 'Germany (to / for …)', 'твоја': 'your (f.)', 'адреса': 'address', 'пошта': 'post office',
  'затворена': 'closed (f.)', 'недељом': 'on Sundays', 'напиши': 'write (command)', 'адресу': 'address (object form)', 'коверти': 'envelope (on the …)',
  'стиже': 'arrives', 'дана': 'days', 'телефон': 'phone', 'покварен': 'broken', 'можете': 'you can (polite)', 'поправите': '(you) fix',
  'мајстор': 'repairman', 'долази': 'is coming / comes', 'лифт': 'lift', 'идем': 'I go / I am going', 'фризера': 'hairdresser (to the …)',
  'гаранцију': 'warranty (object form)', 'две': 'two (f.)', 'године': 'years',
  // unit 15
  'идемо': 'we go / are going', 'пијацу': 'market (to the …)', 'суботом': 'on Saturdays', 'килограм': 'kilogram', 'парадајза': 'tomatoes (of …)',
  'колико': 'how much / how many', 'кромпир': 'potatoes', 'нам': 'to us / us', 'јаја': 'eggs', 'купи': 'buy (command)', 'литар': 'litre',
  'млека': 'milk (of …)', 'свеж': 'fresh', 'ово': 'this', 'бакин': 'grandma\'s', 'рецепт': 'recipe', 'исеците': 'cut / chop (polite command)',
  'додајте': 'add (polite command)', 'мало': 'a little', 'соли': 'salt (of …)', 'пијем': 'I drink', 'без': 'without', 'шећера': 'sugar (without …)',
  'помешајте': 'mix (polite command)', 'брашно': 'flour', 'сипајте': 'pour (polite command)', 'уље': 'oil', 'шерпу': 'pot (into the …)',
  'ставите': 'put (polite command)', 'тањире': 'plates (object form)', 'сто': 'table / hundred', 'нож': 'knife', 'виљушка': 'fork',
  'може': 'can / may', 'још': 'more / another / still', 'једна': 'one (f.)', 'чаша': 'glass', 'пита': 'pie (a filled pastry)', 'рерни': 'oven (in the …)',
  'кашиком': 'with a spoon', 'шерпа': 'pot', 'врућа': 'hot (f.)',
  // unit 16
  'зашто': 'why', 'тужан': 'sad', 'уморна': 'tired (f.)', 'после': 'after', 'посла': 'work (after …)', 'љут': 'angry', 'мене': 'me',
  'нервозан': 'nervous', 'пре': 'before / ago', 'испита': 'exam (before the …)', 'узбуђена': 'excited (plural)', 'досадан': 'boring',
  'мислим': 'I think', 'идеја': 'idea', 'слажем': 'I agree (слажем се)', 'с': 'with', 'тобом': 'you (with …)', 'свиђа': 'pleases — свиђа ми се = I like',
  'твоје': 'your (n.)', 'мишљење': 'opinion', 'можда': 'maybe', 'праву': 'right — у праву = right', 'учиш': 'you learn / study',
  'учим': 'I learn / study', 'зато': 'that is why — зато што = because', 'што': 'that / what — зато што = because', 'волим': 'I love / like',
  'београд': 'Belgrade', 'остајем': 'I stay / am staying', 'јер': 'because', 'болестан': 'ill (m.)', 'ако': 'if', 'биоскоп': 'cinema',
  'иако': 'although', 'шетњу': 'walk (for a …)', 'дакле': 'so', 'кући': 'home (going …)',
  // unit 17
  'већи': 'bigger', 'новог': 'Novi (of …)', 'сада': 'now', 'сата': 'hours', 'старији': 'older', 'боља': 'better (f.)',
  'горе': 'worse (adverb)', 'него': 'than', 'млађа': 'younger (f.)', 'стан': 'apartment', 'мањи': 'smaller', 'али': 'but', 'јефтинији': 'cheaper',
  'најбољи': 'the best', 'граду': 'city (in the …)', 'који': 'which / what (m.)', 'највећи': 'the biggest', 'србији': 'Serbia (in …)',
  'пролеће': 'spring', 'најлепше': 'most beautiful (n.)', 'годишње': 'yearly — годишње доба = season', 'доба': 'time / age — годишње доба = season',
  'бржи': 'faster', 'аутобуса': 'bus (than the …)', 'интернет': 'internet', 'спор': 'slow', 'занимљивија': 'more interesting (f.)',
  'село': 'village', 'мирније': 'quieter (n.)', 'центар': 'centre', 'бучан': 'noisy', 'ноћу': 'at night', 'улице': 'streets', 'чисте': 'clean (plural)',
  'река': 'river', 'прљава': 'dirty (f.)', 'нови': 'new', 'модеран': 'modern', 'живимо': 'we live', 'центра': 'centre (near the …)',
  // unit 18
  'имамо': 'we have', 'пса': 'dog (object form)', 'мачке': 'cats', 'коње': 'horses (object form)', 'краве': 'cows', 'птице': 'birds',
  'певају': 'sing', 'животиња': 'animal', 'овце': 'sheep', 'брду': 'hill (on the …)', 'пас': 'dog', 'спава': 'sleeps / is sleeping',
  'испред': 'in front of', 'шетамо': 'we walk', 'кроз': 'through', 'шуму': 'forest (through the …)', 'дунав': 'the Danube', 'дуга': 'long (f.)',
  'купамо': 'we bathe / swim (купамо се)', 'језеру': 'lake (in the …)', 'живи': 'lives', 'селу': 'countryside / village (in the …)',
  'иза': 'behind', 'велико': 'big (n.)', 'поље': 'field', 'дрво': 'tree', 'старо': 'old (n.)', 'чувамо': '(we) protect / look after',
  'природу': 'nature (object form)', 'ваздух': 'air', 'чист': 'clean (m.)', 'бацај': 'throw (command)', 'смеће': 'rubbish', 'улицу': 'street (onto the …)',
  'рециклирамо': 'we recycle', 'папир': 'paper', 'стакло': 'glass (material)', 'загађење': 'pollution', 'велики': 'big', 'проблем': 'problem',
  'клима': 'climate', 'мења': 'changes / is changing',
  // unit 19
  'позови': 'call (command)', 'вечерас': 'tonight / this evening', 'послао': 'sent (m.)', 'поруку': 'message (object form)', 'твој': 'your (m.)',
  'број': 'number', 'телефона': 'phone (of the …)', 'батерија': 'battery', 'празна': 'empty (f.)', 'имаш': 'you have', 'пуњач': 'charger',
  'мобилни': 'mobile phone', 'лозинка': 'password', 'пошаљи': 'send (command)', 'имејл': 'email', 'купујем': 'I buy', 'карте': 'tickets',
  'преко': 'through / via', 'сајта': 'website (through the …)', 'преузми': 'download (command)', 'ову': 'this (f., object form)',
  'апликацију': 'app (object form)', 'нема': 'there is no', 'интернета': 'internet (no …)', 'заборавио': 'forgot (m.)', 'лозинку': 'password (object form)',
  'гледам': 'I watch', 'вести': 'news', 'сваке': 'every (f.)', 'вечери': 'evening (every …)', 'чита': 'reads', 'новине': 'newspaper', 'уз': 'with / alongside',
  'шта': 'what', 'телевизији': 'television (on …)', 'прочитао': 'read (finished, m.)', 'занимљив': 'interesting', 'чланак': 'article',
  'емисија': 'programme / show', 'смешна': 'funny (f.)', 'њена': 'her (f.)', 'новинарка': 'journalist (f.)',
  // unit 20
  'рођен': 'born (m.)', 'крагујевцу': 'Kragujevac (in …)', 'одрастала': 'grew up (f.)', 'кад': 'when', 'био': 'was (m.)', 'волео': 'loved / liked (m.)',
  'сећаш': 'you remember (сећаш се)', 'наше': 'our (f., of …)', 'школе': 'school (of …)', 'имао': 'had (m.)', 'играчака': 'toys (of …)',
  'моје': 'my (n.)', 'детињство': 'childhood', 'било': 'was (n.)', 'срећно': 'happy (n.)', 'удала': 'got married (f.) — удала се',
  'оженио': 'married (m.) — оженио се', 'аном': 'Ana (to …)', 'венчање': 'wedding', 'јуну': 'June (in …)', 'преселили': 'moved (plural) — преселили смо се',
  'дипломирао': 'graduated (m.)', 'прошлог': 'last (of …)', 'лета': 'summer (of …)', 'рођендан': 'birthday', 'некад': 'once / used to',
  'пушио': 'smoked (m.)', 'а': 'and / but', 'променио': 'changed (m.)', 'живот': 'life', 'тежи': 'harder', 'сећање': 'memory',
  'немачкој': 'Germany (in …)', 'живео': 'lived (m.)', 'прошлости': 'the past (about …)', 'о': 'about',
});

C.sources.push('Council of Europe, CEFR descriptors: A2 topics and can-do statements');
})();
