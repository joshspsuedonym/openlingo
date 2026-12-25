// OpenLingo: Ukrainian course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as uk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.uk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts</h3>
    <p><b>У мене болить голова</b> = my head hurts (“at me hurts the head”). For several things: <b>У мене болять ноги.</b></p>
    <h3>Should and must</h3>
    <p><b>треба</b> and <b>потрібно</b> + dative: <b>Вам треба відпочити</b> = you need to rest. <b>Я мушу</b> = I must. <b>Він повинен</b>, <b>вона повинна</b> = he, she should.</p>
    <h3>I may, one may not</h3>
    <p><b>Можна</b> = one may, <b>не можна</b> = one may not. Both take the infinitive: <b>Тут не можна курити.</b></p>`, [
    L('The body', [
      ['голова', 'head'],
      ['рука', 'hand / arm', 'hand', 'arm'],
      ['нога', 'leg / foot', 'leg', 'foot'],
      ['спина', 'back'],
      ['живіт', 'stomach', 'belly'],
      ['зуб', 'tooth'],
      ['боліти', 'to hurt'],
    ], [
      ['У мене болить голова.', 'My head hurts.', 'I have a headache.', 'My head is hurting.', 'My head aches.', '~Мене болить голова.'],
      ['У мене болять ноги.', 'My legs hurt.', 'My feet hurt.', 'My legs ache.', 'My feet ache.', '~Мене болять ноги.'],
      ['У мене холодні руки.', 'My hands are cold.', 'I have cold hands.'],
      ['У нього широка спина.', 'He has a broad back.', 'He has got a broad back.', 'His back is broad.', 'He has a wide back.'],
      ['У тебе болить живіт?', 'Does your stomach hurt?', 'Do you have a stomach ache?', 'Is your stomach hurting?', 'Have you got a stomach ache?', 'Do you have a tummy ache?', '~Тебе болить живіт?', '~У вас болить живіт?'],
      ['Мені треба до стоматолога.', 'I have to go to the dentist.', 'I must go to the dentist.', 'I need to go to the dentist.', 'I need to see a dentist.', 'I have to see a dentist.', '~Мені потрібно до стоматолога.', '~Мені треба до зубного лікаря.', '~Мені треба піти до стоматолога.'],
    ]),
    L('At the doctor', [
      ['хворий', 'ill / sick', 'ill', 'sick'],
      ['температура', 'temperature', 'fever'],
      ['кашель', 'cough'],
      ['ліки', 'medicine', 'drugs', 'medication'],
      ['рецепт', 'prescription / recipe', 'prescription', 'recipe'],
      ['поліклініка', 'clinic', 'health centre'],
      ['повинен', '(he) should', 'should'],
    ], [
      ['Я хворий, у мене температура.', 'I am ill and I have a fever.', 'I am sick and I have a fever.', 'I am ill and I have a temperature.', 'I am ill, I have a fever.', 'I am sick, I have a fever.', 'I am sick and I have a temperature.', 'I am ill, I have a temperature.', '~Я хвора, у мене температура.'],
      ['Як довго ви кашляєте?', 'How long have you been coughing?', 'Since when have you been coughing?', 'How long have you had a cough?', '~Скільки часу ви кашляєте?', '~Відколи ви кашляєте?', '~Як довго ти кашляєш?'],
      ['Приймайте ці ліки тричі на день.', 'Please take this medicine three times a day.', 'Take this medicine three times a day.', 'Take this medication three times a day.', 'Take these medicines three times a day.', '~Приймай ці ліки тричі на день.', '~Приймайте ці ліки три рази на день.'],
      ['Вам треба відпочивати.', 'You should rest.', 'You need to rest.', 'You must rest.', 'You have to rest.', 'You ought to rest.', '~Вам потрібно відпочивати.', '~Вам слід відпочивати.', '~Тобі треба відпочивати.', '~Вам треба відпочити.'],
      ['Мені дали рецепт на антибіотик.', 'I was given a prescription for an antibiotic.', 'They gave me a prescription for an antibiotic.', 'I got a prescription for an antibiotic.', 'They have given me a prescription for an antibiotic.', 'I was prescribed an antibiotic.'],
      ['У мене алергія на горіхи.', 'I am allergic to nuts.', 'I have a nut allergy.', 'I have an allergy to nuts.', '~Я маю алергію на горіхи.'],
    ]),
    L('Staying healthy', [
      ['здоровий', 'healthy'],
      ['тренуватися', 'to train / to work out', 'to train', 'to work out', 'to exercise'],
      ['курити', 'to smoke', 'smoke'],
      ['сон', 'sleep / dream', 'sleep', 'dream'],
      ['овочі', 'vegetables'],
      ['рух', 'movement / traffic', 'movement', 'traffic', 'motion'],
      ['відпочивати', 'to rest'],
    ], [
      ['Я щодня їм овочі.', 'I eat vegetables every day.', 'Every day I eat vegetables.', 'I eat veggies every day.', '~Я їм овочі кожного дня.'],
      ['Мій батько більше не курить.', 'My father no longer smokes.', 'My father does not smoke any more.', 'My father does not smoke anymore.', 'My father has stopped smoking.', 'My dad no longer smokes.', '~Мій батько вже не курить.', '~Мій тато більше не курить.'],
      ['Сон дуже важливий.', 'Sleep is very important.'],
      ['Я тренуюся двічі на тиждень.', 'I exercise twice a week.', 'I work out twice a week.', 'I train twice a week.', 'I exercise two times a week.', 'I train two times a week.', '~Я тренуюся два рази на тиждень.'],
      ['Тобі треба пити більше води.', 'You should drink more water.', 'You need to drink more water.', 'You must drink more water.', 'You have to drink more water.', 'You ought to drink more water.', '~Тобі потрібно пити більше води.', '~Вам треба пити більше води.'],
      ['Рух — це життя.', 'Movement is life.', 'Motion is life.', 'Exercise is life.'],
    ]),
  ], { title: 'У лікаря', lines: [
    ['Лікарка', 'Добрий день. На що скаржитеся?', 'Good morning. What is troubling you?'],
    ['Пан Орест', 'Болить тут, коли я торкаюся. І тут. І там.', 'It hurts here when I touch it. And here. And there.'],
    ['Лікарка', 'Голова теж?', 'Your head too?'],
    ['Пан Орест', 'Теж! І коліно, і живіт. Я дуже хворий!', 'That too! And my knee, and my stomach. I am very ill!'],
    ['Лікарка', 'Покажіть руку, будь ласка.', 'Show me your hand, please.'],
    ['Пан Орест', 'Ой, боляче!', 'Ouch, that hurts!'],
    ['Лікарка', 'Пане Оресте, у вас усе здорове. Тільки палець зламаний.', 'Mr Orest, everything about you is healthy. Only your finger is broken.'],
  ], q: [['What does Orest think?', ['That he is very ill', 'That he is healthy', 'That he has a cold']], ['When does it hurt?', ['When he touches it', 'When he sleeps', 'When he eats']], ['What is really broken?', ['His finger', 'His knee', 'His head']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Going and arriving</h3>
    <p>Prefixes change the verb: <b>їхати</b> (go), <b>приїхати</b> (arrive), <b>виїхати</b> (leave), <b>поїхати</b> (set off). On foot: <b>іти, прийти, вийти, піти</b>.</p>
    <h3>Often or now</h3>
    <p><b>Я йду в кіно</b> = I am on my way now. <b>Я ходжу в кіно</b> = I go regularly. By vehicle: <b>їду</b> now, <b>їжджу</b> regularly.</p>
    <h3>From … to</h3>
    <p><b>з Києва до Львова</b> = from Kyiv to Lviv. Both take the genitive.</p>`, [
    L('At the station', [
      ['платформа', 'platform'],
      ['відправлення', 'departure'],
      ['прибуття', 'arrival'],
      ['запізнюватися', 'to be late / to run late', 'to be late', 'to run late'],
      ['пересадка', 'change (of trains)', 'change', 'connection'],
      ['місце', 'place / seat', 'place', 'seat'],
    ], [
      ['З якої платформи відправляється поїзд до Одеси?', 'Which platform does the train to Odesa leave from?', 'What platform does the train to Odesa leave from?', 'From which platform does the train to Odesa leave?', 'Which platform does the train to Odesa depart from?', 'What platform does the train to Odesa depart from?', '~З якої платформи відходить поїзд до Одеси?'],
      ['Поїзд запізнюється на годину.', 'The train is an hour late.', 'The train is delayed by an hour.', 'The train is one hour late.', 'The train is running an hour late.'],
      ['Це місце зайняте?', 'Is this seat taken?', 'Is that seat taken?', 'Is this place taken?', 'Is this seat occupied?'],
      ['Квиток туди й назад, будь ласка.', 'A return ticket, please.', 'A round-trip ticket, please.', 'A return, please.', 'One return ticket, please.'],
      ['У мене пересадка у Вінниці.', 'I have a change in Vinnytsia.', 'I change trains in Vinnytsia.', 'I have a connection in Vinnytsia.', 'I have to change in Vinnytsia.', 'I change in Vinnytsia.', 'I have to change trains in Vinnytsia.'],
      ['О котрій прибуває автобус?', 'What time does the bus arrive?', 'When does the bus arrive?', 'What time is the bus arriving?', 'When is the bus arriving?', 'At what time does the bus arrive?', '~Коли прибуває автобус?', '~О котрій приїжджає автобус?'],
    ]),
    L('At the hotel', [
      ['рецепція', 'reception', 'front desk'],
      ['ключ', 'key'],
      ['поверх', 'floor (storey)', 'floor', 'storey'],
      ['ніч', 'night'],
      ['номер на двох', 'double room'],
      ['рушник', 'towel'],
      ['бронювання', 'booking', 'reservation'],
    ], [
      ['У мене бронювання на дві ночі.', 'I have a booking for two nights.', 'I have a reservation for two nights.', 'I have got a booking for two nights.', 'I have booked for two nights.', '~Я маю бронювання на дві ночі.'],
      ['Сніданок входить у вартість?', 'Is breakfast included?', 'Is breakfast included in the price?', 'Does the price include breakfast?', '~Чи входить сніданок у вартість?', '~Сніданок входить у ціну?'],
      ['Номер на третьому поверсі.', 'The room is on the third floor.', '~Кімната на третьому поверсі.'],
      ['Я загубила ключ від номера.', 'I lost the room key.', 'I have lost my room key.', 'I lost my room key.', 'I have lost the room key.', 'I lost the key to the room.', 'I have lost the key to my room.', 'I lost the key to my room.', 'I have lost the key to the room.', '~Я загубив ключ від номера.'],
      ['У ванній немає рушників.', 'There are no towels in the bathroom.', 'The bathroom has no towels.', '~У ванній кімнаті немає рушників.'],
      ['У вас є вільний номер на двох?', 'Is there a double room available?', 'Is there a free double room?', 'Do you have a double room available?', 'Do you have a room for two?', 'Do you have a free double room?', '~У вас є вільний двомісний номер?'],
    ]),
    L('Planning a trip', [
      ['оглядати', 'to visit (sights) / to tour', 'to visit', 'to tour', 'to go sightseeing'],
      ["пам'ятка", 'historic building', 'monument'],
      ['замок', 'castle / lock', 'castle', 'lock'],
      ['пляж', 'beach'],
      ['карта', 'map / card', 'map', 'card'],
      ['кордон', 'border'],
      ['за кордоном', 'abroad'],
    ], [
      ['Ми хочемо побачити замок у Луцьку.', 'We want to see the castle in Lutsk.', 'We want to visit the castle in Lutsk.', 'We want to see Lutsk castle.', '~Ми хочемо подивитися замок у Луцьку.'],
      ['Ти колись був за кордоном?', 'Have you ever been abroad?', 'Were you ever abroad?', '~Ти колись була за кордоном?', '~Ви колись були за кордоном?', '~Ти коли-небудь був за кордоном?', '~Ти коли-небудь була за кордоном?'],
      ["У Львові багато пам'яток.", 'There are many historic buildings in Lviv.', 'There are many monuments in Lviv.', 'There are a lot of historic buildings in Lviv.', 'Lviv has many monuments.', 'There are many sights in Lviv.', 'Lviv has many historic buildings.', 'Lviv has many sights.', 'Lviv has a lot of sights.', "~У Львові є багато пам'яток."],
      ['Ми цілий день лежали на пляжі.', 'We lay on the beach all day.', 'We spent all day lying on the beach.', 'We lay on the beach the whole day.', 'We were lying on the beach all day.', '~Ми весь день лежали на пляжі.'],
      ['Не забудь паспорт!', 'Do not forget your passport!', 'Do not forget the passport!', '~Не забудьте паспорт!'],
      ['Я щозими їжджу в гори.', 'I go to the mountains every winter.', 'Every winter I go to the mountains.'],
    ]),
  ], { title: 'Нічний поїзд', lines: [
    ['Провідниця', "Ваш квиток, будь ласка. Вагон п'ять, місце двадцять.", 'Your ticket, please. Carriage five, seat twenty.'],
    ['Артем', 'Дякую. Коли ми будемо в Ужгороді?', 'Thank you. When will we be in Uzhhorod?'],
    ['Провідниця', 'О восьмій ранку. Чай будете?', 'At eight in the morning. Will you have tea?'],
    ['Артем', 'Так, два чаї. А тут хтось спить на моєму місці.', 'Yes, two teas. But somebody is sleeping in my place.'],
    ['Провідниця', 'Пане, прокиньтеся! Яке у вас місце?', 'Sir, wake up! What is your seat?'],
    ['Пасажир', "Двадцять. Вагон п'ять. До Харкова.", 'Twenty. Carriage five. To Kharkiv.'],
    ['Провідниця', 'До Харкова? Це поїзд до Ужгорода!', 'To Kharkiv? This is the train to Uzhhorod!'],
    ['Пасажир', 'Тоді мені теж чай, будь ласка.', 'Then tea for me too, please.'],
  ], q: [['Where is Artem going?', ['To Uzhhorod', 'To Kharkiv', 'To Kyiv']], ["What is the passenger's problem?", ['He is on the wrong train', 'He has no ticket', 'He has lost his suitcase']], ['What does he do about it?', ['Asks for tea', 'Gets off', 'Goes back to sleep']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Working as</h3>
    <p>With <b>бути</b> in the past or future and with <b>працювати, стати</b>, the job goes in the instrumental: <b>Я працюю інженером. Вона стала лікаркою.</b> In the present just say <b>Я інженер.</b></p>
    <h3>Have you done it yet?</h3>
    <p><b>вже</b> = already, <b>ще не</b> = not yet. With a finished action use the perfective: <b>Я вже написала звіт.</b></p>
    <h3>With whom?</h3>
    <p><b>з</b> + instrumental: <b>з начальником, з подругою, з клієнтами</b>.</p>`, [
    L('At work', [
      ['начальник', 'boss'],
      ['компанія', 'company', 'firm'],
      ['зустріч', 'meeting'],
      ["комп'ютер", 'computer'],
      ['зайнятий', 'busy / taken', 'busy', 'taken', 'occupied'],
      ['звіт', 'report'],
    ], [
      ['У мене зустріч з начальником.', 'I have a meeting with the boss.', 'I have a meeting with my boss.', 'I am meeting my boss.', 'I am meeting with my boss.'],
      ['У компанії тридцять працівників.', 'The company has thirty employees.', 'The company has thirty workers.', 'There are thirty employees in the company.', '~Компанія має тридцять працівників.'],
      ['Я зараз зайнята.', 'I am busy now.', 'I am busy right now.', 'Right now I am busy.', 'I am currently busy.', '~Я зараз зайнятий.'],
      ['Ти вже написав звіт?', 'Have you written the report yet?', 'Did you write the report yet?', 'Have you already written the report?', 'Did you already write the report?', '~Ти вже написала звіт?', '~Ви вже написали звіт?'],
      ["Мій комп'ютер не працює.", 'My computer is not working.', 'My computer does not work.', 'My computer is broken.'],
      ['Ми працюємо в одному офісі.', 'We work in the same office.', 'We work in one office.', 'We are working in the same office.', '~Ми працюємо в тому самому офісі.'],
    ]),
    L('Finding a job', [
      ['шукати', 'to look for'],
      ['досвід', 'experience'],
      ['розмова', 'conversation / interview', 'conversation', 'interview', 'talk'],
      ['оголошення', 'advert', 'ad', 'announcement'],
      ['договір', 'contract', 'agreement'],
      ['зарплата', 'salary', 'pay'],
    ], [
      ['Я шукаю роботу.', 'I am looking for a job.', 'I am looking for work.'],
      ['Завтра в мене співбесіда.', 'I have a job interview tomorrow.', 'Tomorrow I have a job interview.', 'I have an interview tomorrow.', 'Tomorrow I have an interview.'],
      ['У вас є досвід?', 'Do you have experience?', 'Do you have any experience?', 'Have you got any experience?', '~Ви маєте досвід?', '~У тебе є досвід?'],
      ['Я знайшов оголошення в інтернеті.', 'I found the advert on the internet.', 'I found an ad on the internet.', 'I found the advert online.', 'I found an advert on the internet.', '~Я знайшла оголошення в інтернеті.'],
      ['Зарплата низька, але робота цікава.', 'The salary is low, but the work is interesting.', 'The pay is low, but the job is interesting.', 'The salary is low, but the job is interesting.', 'The pay is low, but the work is interesting.'],
      ['Я підписала договір на рік.', 'I signed a contract for a year.', 'I signed a one-year contract.', 'I signed a contract for one year.', 'I have signed a contract for a year.', '~Я підписав договір на рік.', '~Я підписала контракт на рік.', '~Я підписав контракт на рік.'],
    ]),
    L('A working day', [
      ['починати', 'to start / to begin', 'to start', 'to begin'],
      ['закінчувати', 'to finish / to end', 'to finish', 'to end'],
      ['перерва', 'break'],
      ['втомлений', 'tired'],
      ['відпустка', 'leave (from work)', 'leave', 'holiday', 'vacation'],
      ['допомагати', 'to help'],
    ], [
      ['Я починаю роботу о восьмій.', 'I start work at eight.', 'I start working at eight.', 'I begin work at eight.', '~Я починаю працювати о восьмій.'],
      ['О котрій ти закінчуєш?', 'What time do you finish?', 'When do you finish?', 'What time are you finishing?', 'What time do you finish work?', '~О котрій ви закінчуєте?', '~Коли ти закінчуєш?'],
      ['У нас перерва пів години.', 'We have a half-hour break.', "We have half an hour's break.", 'We have a break of half an hour.', 'We have a thirty-minute break.', '~Ми маємо перерву пів години.'],
      ['Після роботи я втомлений.', 'After work I am tired.', 'I am tired after work.', '~Після роботи я втомлена.'],
      ['У липні я беру відпустку.', 'I am taking leave in July.', 'In July I am taking leave.', 'I am taking a holiday in July.', 'I am taking a vacation in July.', 'I am taking time off in July.', 'In July I am taking a holiday.', 'In July I am taking a vacation.', 'I am going on holiday in July.'],
      ['Колеги завжди мені допомагають.', 'My colleagues always help me.', 'My colleagues are always helping me.', 'My coworkers always help me.', '~Мої колеги завжди мені допомагають.'],
    ]),
  ], { title: 'Співбесіда', lines: [
    ['Директорка', 'Чому ви хочете працювати в нас?', 'Why do you want to work here?'],
    ['Захар', 'У вас цікава робота і гарна команда.', 'You have interesting work and a nice team.'],
    ['Директорка', 'Який у вас досвід?', 'What experience do you have?'],
    ['Захар', 'Я три роки працював офіціантом.', 'I worked as a waiter for three years.'],
    ['Директорка', 'Але ми шукаємо програміста.', 'But we are looking for a programmer.'],
    ['Захар', 'Я швидко вчуся. І роблю дуже добру каву.', 'I learn fast. And I make very good coffee.'],
    ['Директорка', 'Коли ви можете почати?', 'When can you start?'],
  ], q: [['What did Zakhar do before?', ['He was a waiter', 'He was a programmer', 'He was a driver']], ['Who is the company looking for?', ['A programmer', 'A waiter', 'A teacher']], ['What convinces the director?', ['His coffee', 'His diploma', 'His languages']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Could you …?</h3>
    <p><b>Чи не могли б ви …?</b> is the polite way to ask: <b>Чи не могли б ви мені допомогти?</b> The <b>не</b> only makes it softer.</p>
    <h3>To someone: the dative</h3>
    <p><b>Дай мені</b> = give me, <b>допоможи йому</b> = help him, <b>скажи їй</b> = tell her. Nouns: <b>братові</b> or <b>брату</b>, <b>сестрі</b>.</p>
    <h3>You need to</h3>
    <p><b>треба</b> or <b>потрібно</b> + infinitive = one needs to: <b>Треба заповнити бланк.</b></p>`, [
    L('At the bank', [
      ['рахунок у банку', 'bank account', 'account'],
      ['картка', 'card'],
      ['готівка', 'cash'],
      ['банкомат', 'cash machine', 'ATM'],
      ['відкрити', 'to open'],
      ['пароль', 'password'],
      ['підпис', 'signature'],
    ], [
      ['Я хотіла б відкрити рахунок.', 'I would like to open an account.', 'I would like to open a bank account.', '~Я хотів би відкрити рахунок.'],
      ['Де найближчий банкомат?', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the closest ATM?', 'Where is the closest cash machine?'],
      ["Банкомат з'їв мою картку.", 'The cash machine ate my card.', 'The ATM ate my card.', 'The ATM swallowed my card.', 'The cash machine swallowed my card.', 'The ATM has eaten my card.'],
      ['Можна заплатити готівкою?', 'Can I pay in cash?', 'Can I pay cash?', 'May I pay in cash?', 'Can I pay with cash?', 'Could I pay in cash?', 'Is it possible to pay in cash?', '~Чи можна заплатити готівкою?', '~Можна платити готівкою?'],
      ['Я забув пароль.', 'I forgot the password.', 'I have forgotten the password.', 'I forgot my password.', 'I have forgotten my password.', '~Я забула пароль.'],
      ['Тут потрібен ваш підпис.', 'Your signature is needed here.', 'We need your signature here.', 'You need to sign here.', 'Your signature is required here.', '~Тут потрібен твій підпис.'],
    ]),
    L('At the post office', [
      ['пошта', 'post office / mail', 'post office', 'mail', 'post'],
      ['рекомендований лист', 'registered letter'],
      ['посилка', 'parcel', 'package'],
      ['марка', 'stamp'],
      ['адреса', 'address'],
      ['надіслати', 'to send'],
    ], [
      ['Я хочу надіслати посилку в Лондон.', 'I want to send a parcel to London.', 'I want to send a package to London.', 'I want to post a parcel to London.', '~Я хочу відправити посилку в Лондон.', '~Я хочу надіслати посилку до Лондона.'],
      ['Скільки коштує марка до Англії?', 'How much is a stamp to England?', 'How much does a stamp to England cost?', 'How much is a stamp for England?', 'What does a stamp to England cost?'],
      ['На посилці немає адреси.', 'There is no address on the parcel.', 'There is no address on the package.', 'The parcel has no address on it.', 'The package has no address on it.', 'The parcel has no address.'],
      ['Заповніть цей бланк, будь ласка.', 'Please fill in this form.', 'Fill in this form, please.', 'Please fill out this form.', 'Please complete this form.', 'Fill out this form, please.', '~Заповніть цю форму, будь ласка.'],
      ['Черга на пошті дуже довга.', 'The queue at the post office is very long.', 'The line at the post office is very long.', 'There is a very long queue at the post office.', 'There is a very long line at the post office.', '=На пошті дуже довга черга.'],
      ['Дай мені свою нову адресу.', 'Give me your new address.', '~Дайте мені свою нову адресу.'],
    ]),
    L('Repairs', [
      ['полагодити', 'to repair', 'to fix'],
      ['зламаний', 'broken (not working)', 'broken', 'out of order'],
      ['пральна машина', 'washing machine'],
      ['холодильник', 'fridge', 'refrigerator'],
      ['світло', 'light'],
      ['сантехнік', 'plumber'],
      ['ліфт', 'lift', 'elevator'],
    ], [
      ['Пральна машина зламалася.', 'The washing machine is broken.', 'The washing machine has broken down.', 'The washing machine broke down.', 'The washing machine broke.', '~Пральна машинка зламалася.'],
      ['Чи не могли б ви полагодити кран?', 'Could you repair the tap?', 'Could you fix the tap?', 'Could you fix the faucet?', 'Could you repair the faucet?', 'Could you mend the tap?', 'Could you please fix the tap?', '~Ви не могли б полагодити кран?', '~Ви могли б полагодити кран?'],
      ['Ліфт знову не працює.', 'The lift is out of order again.', 'The lift is not working again.', 'The elevator is not working again.', 'The elevator is out of order again.', 'The lift is broken again.', 'The elevator is broken again.'],
      ['Подзвони сантехнікові!', 'Call a plumber!', 'Call the plumber!', 'Phone the plumber!', 'Ring the plumber!', '~Подзвони сантехніку!', '~Подзвоніть сантехнікові!'],
      ['Треба купити новий холодильник.', 'We need to buy a new fridge.', 'You need to buy a new fridge.', 'We have to buy a new fridge.', 'I need to buy a new fridge.', 'We must buy a new fridge.', 'We need to buy a new refrigerator.', '~Потрібно купити новий холодильник.', '~Нам треба купити новий холодильник.'],
      ['На кухні немає світла.', 'There is no light in the kitchen.', 'There is no electricity in the kitchen.', 'The kitchen has no light.'],
    ]),
  ], { title: 'На пошті', lines: [
    ['Роксолана', 'Добрий день, я хочу отримати посилку.', 'Good afternoon, I want to collect a parcel.'],
    ['Працівник', 'Ваш паспорт, будь ласка.', 'Your passport, please.'],
    ['Роксолана', 'Він у посилці.', 'It is in the parcel.'],
    ['Працівник', 'Як це в посилці?', 'What do you mean, in the parcel?'],
    ['Роксолана', 'Я забула паспорт у мами. Вона його надіслала.', "I left my passport at my mum's. She sent it."],
    ['Працівник', 'Без паспорта я не можу віддати посилку.', 'I cannot hand over the parcel without a passport.'],
    ['Роксолана', 'А без посилки в мене немає паспорта!', 'And without the parcel I have no passport!'],
    ['Працівник', 'Подзвоніть мамі. Мами завжди знають, що робити.', 'Call your mum. Mums always know what to do.'],
  ], q: [["Where is Roksolana's passport?", ['In the parcel', 'At home', 'In her bag']], ['Who sent the parcel?', ['Her mother', 'Her sister', 'The bank']], ['What does the clerk suggest?', ['Calling her mother', 'Coming back tomorrow', 'Going to the police']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>How much?</h3>
    <p>Quantities take the genitive: <b>кілограм картоплі, склянка борошна, трохи солі, пів літра молока</b>.</p>
    <h3>Recipe commands</h3>
    <p>Take the short form: <b>поріж</b> (cut), <b>додай</b> (add), <b>змішай</b> (mix), <b>вари</b> (boil). To several people or politely add <b>-те</b>: <b>додайте</b>.</p>
    <h3>Until</h3>
    <p><b>поки … не</b> or <b>доки … не</b> = until: <b>Вари, поки картопля не стане м'якою.</b> The <b>не</b> is not a negative here.</p>`, [
    L('At the market', [
      ['картопля', 'potatoes', 'potato'],
      ['цибуля', 'onion'],
      ['помідор', 'tomato'],
      ['огірок', 'cucumber'],
      ['полуниця', 'strawberry'],
      ['свіжий', 'fresh'],
      ['капуста', 'cabbage'],
    ], [
      ['Кілограм картоплі, будь ласка.', 'A kilo of potatoes, please.', 'A kilogram of potatoes, please.', 'One kilo of potatoes, please.', 'One kilogram of potatoes, please.'],
      ['Ця полуниця свіжа?', 'Are these strawberries fresh?', 'Are the strawberries fresh?', 'Is this strawberry fresh?'],
      ['Помідори зараз дешеві.', 'Tomatoes are cheap now.', 'Tomatoes are cheap at the moment.', 'Tomatoes are cheap right now.', 'The tomatoes are cheap now.'],
      ['Я не люблю цибулю.', 'I do not like onion.', 'I do not like onions.', 'I dislike onions.', '~Мені не подобається цибуля.', '~Я не люблю цибулі.'],
      ['Я купила капусту й огірки.', 'I bought cabbage and cucumbers.', 'I bought a cabbage and cucumbers.', 'I have bought cabbage and cucumbers.', 'I bought some cabbage and cucumbers.', '~Я купив капусту й огірки.'],
      ['На базарі все свіжіше.', 'Everything is fresher at the market.', 'At the market everything is fresher.', '~На ринку все свіжіше.'],
    ]),
    L('A recipe', [
      ['борошно', 'flour'],
      ['цукор', 'sugar'],
      ['сіль', 'salt'],
      ['масло', 'butter'],
      ['додати', 'to add'],
      ['порізати', 'to cut up', 'to cut', 'to slice', 'to chop'],
      ['мішати', 'to mix / to stir', 'to mix', 'to stir'],
    ], [
      ['Додай дві склянки борошна.', 'Add two glasses of flour.', 'Add two cups of flour.', '~Додайте дві склянки борошна.'],
      ['Поріж цибулю й часник.', 'Cut up the onion and garlic.', 'Chop the onion and garlic.', 'Cut the onion and garlic.', 'Slice the onion and garlic.', 'Chop the onion and the garlic.', '~Наріж цибулю й часник.', '~Поріжте цибулю й часник.'],
      ['У супі мало солі.', 'There is not enough salt in the soup.', 'The soup needs salt.', 'There is too little salt in the soup.', 'There is little salt in the soup.', 'The soup needs more salt.', '~У супі недостатньо солі.', '~У супі не вистачає солі.'],
      ['Мішай повільно.', 'Stir slowly.', 'Mix slowly.', 'Stir it slowly.', 'Mix it slowly.', '~Мішайте повільно.'],
      ['Вари картоплю двадцять хвилин.', 'Boil the potatoes for twenty minutes.', 'Cook the potatoes for twenty minutes.', 'Boil potatoes for twenty minutes.', 'Cook potatoes for twenty minutes.', '~Варіть картоплю двадцять хвилин.'],
      ['Я забула про цукор!', 'I forgot about the sugar!', 'I forgot the sugar!', 'I have forgotten the sugar!', 'I have forgotten about the sugar!', '~Я забув про цукор!'],
    ]),
    L('In the kitchen', [
      ['варити', 'to boil / to cook', 'to boil', 'to cook'],
      ['пекти', 'to bake'],
      ['ніж', 'knife'],
      ['виделка', 'fork'],
      ['ложка', 'spoon'],
      ['тарілка', 'plate'],
      ['каструля', 'pot', 'saucepan'],
    ], [
      ['Моя бабуся пече найкращий пиріг.', 'My grandmother bakes the best pie.', 'My grandma bakes the best pie.', 'My grandmother bakes the best cake.', 'My grandmother makes the best pie.'],
      ['Не вистачає однієї виделки.', 'One fork is missing.', 'There is one fork missing.', 'A fork is missing.', 'We are missing one fork.', 'We are one fork short.', '~Бракує однієї виделки.'],
      ['Цей ніж гострий.', 'This knife is sharp.'],
      ['Хто помиє тарілки?', 'Who will wash the plates?', 'Who is going to wash the plates?', 'Who will wash the dishes?', 'Who is going to wash the dishes?', 'Who will do the dishes?', '~Хто помиє посуд?'],
      ['Каструля гаряча, обережно!', 'The pot is hot, be careful!', 'The pot is hot, watch out!', 'Careful, the pot is hot!', 'The pot is hot, careful!', 'The saucepan is hot, be careful!', '=Обережно, каструля гаряча!'],
      ['Ти вмієш готувати?', 'Can you cook?', 'Do you know how to cook?', 'Are you able to cook?', '~Ви вмієте готувати?'],
    ]),
  ], { title: 'Справжній борщ', lines: [
    ['Том', 'Скільки буряків треба на борщ?', 'How many beetroots do you need for borshch?'],
    ['Галина', 'Два. Або три. Подивись на каструлю.', 'Two. Or three. Look at the pot.'],
    ['Том', 'В інтернеті написано: триста грамів.', 'On the internet it says: three hundred grams.'],
    ['Галина', 'Інтернет не їсть мій борщ.', 'The internet does not eat my borshch.'],
    ['Том', 'А коли він готовий?', 'And when is it ready?'],
    ['Галина', 'Коли сусіди починають дзвонити у двері.', 'When the neighbours start ringing the doorbell.'],
    ['Том', 'Хтось дзвонить!', 'Somebody is ringing!'],
    ['Галина', 'Бачиш? Тепер можна їсти.', 'You see? Now we can eat.'],
  ], q: [['What are they cooking?', ['Borshch', 'Varenyky', 'Pancakes']], ['Where did Tom find the amount?', ['On the internet', 'In a book', 'On the packet']], ['How does Halyna know it is ready?', ['The neighbours come', 'An hour has passed', 'It turns red']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>How are you feeling?</h3>
    <p>Feelings come to you in the dative: <b>мені сумно</b> = I am sad, <b>мені холодно</b> = I am cold, <b>мені страшно</b> = I am scared. <b>Я почуваюся добре</b> = I feel well.</p>
    <h3>I think that</h3>
    <p><b>Я думаю, що …</b> and <b>я вважаю, що …</b> = I think that. There is always a comma before <b>що</b>.</p>
    <h3>Because and so</h3>
    <p><b>бо</b> and <b>тому що</b> = because (<b>бо</b> is shorter and very common). <b>тому</b> = so, that is why.</p>`, [
    L('Emotions', [
      ['щасливий', 'happy'],
      ['сумний', 'sad'],
      ['злий', 'angry / bad', 'angry', 'bad', 'cross'],
      ['боятися', 'to be afraid'],
      ['плакати', 'to cry'],
      ['сміятися', 'to laugh'],
      ['схвильований', 'nervous / excited', 'nervous', 'excited', 'worried'],
    ], [
      ['Чому ти сумна?', 'Why are you sad?', '~Чому ти сумний?', '~Чому ви сумні?', '~Чого ти сумна?'],
      ['Вона боїться павуків.', 'She is afraid of spiders.', 'She is scared of spiders.', 'She is frightened of spiders.', 'She fears spiders.'],
      ['Дитина плаче, бо вона голодна.', 'The child is crying because she is hungry.', 'The child is crying because he is hungry.', 'The child is crying because it is hungry.', 'The baby is crying because she is hungry.', 'The baby is crying because it is hungry.', 'The child is crying because they are hungry.', 'The baby is crying because he is hungry.', '~Дитина плаче, бо голодна.'],
      ['Я на тебе злий.', 'I am angry with you.', 'I am angry at you.', 'I am mad at you.', 'I am cross with you.', '~Я на тебе зла.', '~Я серджуся на тебе.', '~Я злюся на тебе.'],
      ['Ми сміялися весь вечір.', 'We laughed all evening.', 'We laughed the whole evening.', 'We were laughing all evening.', '~Ми сміялися цілий вечір.'],
      ['Перед іспитом я була схвильована.', 'I was nervous before the exam.', 'Before the exam I was nervous.', 'I was anxious before the exam.', 'I was worried before the exam.', '~Перед іспитом я був схвильований.', '~Перед іспитом я хвилювалася.', '~Перед іспитом я хвилювався.'],
    ]),
    L('Opinions', [
      ['думати', 'to think'],
      ['вважати', 'to consider / to believe', 'to consider', 'to believe', 'to think'],
      ['нудний', 'boring'],
      ['цікавий', 'interesting / curious', 'interesting', 'curious'],
      ['правда', 'truth', 'right'],
      ['погоджуватися', 'to agree'],
      ['на мою думку', 'in my opinion'],
    ], [
      ['Я думаю, що ти маєш рацію.', 'I think you are right.', 'I think that you are right.', 'I believe you are right.', '~Я думаю, що ви маєте рацію.', '~Я вважаю, що ти маєш рацію.', '~Я думаю, ти маєш рацію.'],
      ['Я з тобою не погоджуюся.', 'I do not agree with you.', 'I disagree with you.', '~Я з вами не погоджуюся.', '~Я з тобою не згоден.', '~Я з тобою не згодна.'],
      ['На мою думку, цей фільм нудний.', 'In my opinion this film is boring.', 'In my opinion, this movie is boring.', 'In my opinion, this film is boring.', 'I think this film is boring.', 'In my view, this film is boring.', '~Як на мене, цей фільм нудний.'],
      ['Це дуже цікава книга.', 'It is a very interesting book.', 'This is a very interesting book.', 'That is a very interesting book.', 'This book is very interesting.', '~Ця книга дуже цікава.'],
      ['Що ти про це думаєш?', 'What do you think about it?', 'What do you think about this?', 'What do you think of it?', 'What do you think of this?', 'What do you think about that?', 'What are your thoughts on this?', '~Що ви про це думаєте?'],
      ['Я більше люблю чай, ніж каву.', 'I prefer tea to coffee.', 'I prefer tea over coffee.', 'I like tea more than coffee.', 'I like tea better than coffee.', '~Мені більше подобається чай, ніж кава.'],
    ]),
    L('Reasons', [
      ['чому', 'why'],
      ['бо', 'because (everyday)', 'because'],
      ['отже', 'so / therefore', 'so', 'therefore'],
      ['тому', 'that is why', 'therefore'],
      ['причина', 'reason / cause', 'reason', 'cause'],
      ['щоб', 'in order to / so that', 'in order to', 'so that'],
    ], [
      ['Я не пішов на роботу, бо був хворий.', 'I did not go to work because I was ill.', 'I did not go to work because I was sick.', '~Я не пішла на роботу, бо була хвора.'],
      ['Йде дощ, тому ми залишаємося вдома.', 'It is raining, so we are staying at home.', 'It is raining, so we are staying home.', 'It is raining, so we stay at home.', 'It is raining, that is why we are staying at home.', '~Йде дощ, тож ми залишаємося вдома.'],
      ['Я вчу українську, щоб розмовляти з бабусею.', 'I am learning Ukrainian to talk to my grandmother.', 'I am learning Ukrainian to talk to my grandma.', 'I am learning Ukrainian to talk with my grandmother.', 'I am learning Ukrainian in order to talk to my grandmother.', 'I am learning Ukrainian to speak to my grandmother.', 'I am learning Ukrainian so I can talk to my grandmother.', 'I am learning Ukrainian so that I can talk to my grandmother.', '~Я вивчаю українську, щоб розмовляти з бабусею.', '~Я вчу українську мову, щоб розмовляти з бабусею.'],
      ['У тебе немає причини боятися.', 'You have no reason to be afraid.', 'You have no reason to be scared.', 'There is no reason for you to be afraid.', '~У вас немає причини боятися.', '~У тебе немає причин боятися.'],
      ['Автобус не приїхав, тому я запізнилася.', 'The bus did not come, that is why I was late.', 'The bus did not come, so I was late.', 'The bus did not arrive, so I was late.', 'The bus did not come, therefore I was late.', '~Автобус не приїхав, тому я запізнився.', '~Автобус не приїхав, тож я запізнилася.'],
      ['Чому ти нічого не кажеш?', 'Why are you not saying anything?', 'Why do you not say anything?', 'Why do you say nothing?', 'Why are you saying nothing?', '~Чому ви нічого не кажете?', '~Чому ти нічого не говориш?'],
    ]),
  ], { title: 'Чому ти плачеш?', lines: [
    ['Андрій', 'Іванко, чому ти плачеш? Що сталося?', 'Ivanka, why are you crying? What happened?'],
    ['Іванка', 'Він її більше не любить!', 'He does not love her any more!'],
    ['Андрій', 'Хто? Кого?', 'Who? Whom?'],
    ['Іванка', "Остап Мар'яну! Вони десять років були разом.", 'Ostap, Mariana! They were together for ten years.'],
    ['Андрій', 'Це наші сусіди?', 'Are they our neighbours?'],
    ['Іванка', 'Ні, це мій серіал. Сто двадцята серія.', 'No, it is my series. Episode one hundred and twenty.'],
    ['Андрій', 'Уф. Я вже злякався. Посунься.', 'Phew. You scared me. Move over.'],
    ['Іванка', 'Ти теж хочеш дивитися?', 'Do you want to watch too?'],
    ['Андрій', 'Ні. Ну… а що було в першій серії?', 'No. Well… what happened in the first episode?'],
  ], q: [['Why is Ivanka crying?', ['Because of a TV series', 'Because of her neighbours', 'Because she is ill']], ['How long were Ostap and Mariana together?', ['Ten years', 'Two years', 'A hundred days']], ['What does Andrii do in the end?', ['Starts watching too', 'Turns the TV off', 'Goes to bed']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>-er: -іший, -ший</h3>
    <p><b>новий → новіший, старий → старший, теплий → тепліший</b>. Irregular: <b>добрий → кращий, поганий → гірший, великий → більший, малий → менший</b>.</p>
    <h3>Than</h3>
    <p><b>ніж</b>, <b>за</b> + accusative or <b>від</b> + genitive: <b>Я старший, ніж брат = старший за брата = старший від брата.</b></p>
    <h3>The most</h3>
    <p>Add <b>най-</b>: <b>найстарший, найкращий, найбільший</b>.</p>
    <h3>As … as</h3>
    <p><b>такий … як</b> or <b>так … як</b>: <b>Він такий високий, як батько.</b></p>`, [
    L('More and less', [
      ['кращий', 'better'],
      ['гірший', 'worse'],
      ['більше', 'more'],
      ['менше', 'less', 'fewer'],
      ['набагато', 'much (more)', 'much', 'far'],
      ['такий самий', 'the same'],
    ], [
      ['Моя сестра старша за мене.', 'My sister is older than me.', 'My sister is older than I am.', '~Моя сестра старша, ніж я.', '~Моя сестра старша від мене.'],
      ['Цей готель кращий, ніж той.', 'This hotel is better than that one.', '~Цей готель кращий за той.', '~Цей готель кращий від того.'],
      ['Я заробляю менше, ніж ти.', 'I earn less than you.', 'I make less than you.', 'I earn less than you do.', '~Я заробляю менше за тебе.', '~Я заробляю менше, ніж ви.'],
      ['Львів менший за Київ.', 'Lviv is smaller than Kyiv.', '~Львів менший, ніж Київ.', '~Львів менший від Києва.'],
      ['У нас така сама машина.', 'We have the same car.', 'Our car is the same.', '~У нас така ж машина.', '~Ми маємо таку саму машину.'],
      ['Сьогодні тепліше, ніж учора.', 'It is warmer today than yesterday.', 'Today it is warmer than yesterday.', 'Today is warmer than yesterday.', 'It is warmer today than it was yesterday.'],
    ]),
    L('The best', [
      ['найкращий', 'the best', 'best'],
      ['найгірший', 'the worst', 'worst'],
      ['найбільше', 'the most', 'most'],
      ['майже', 'almost', 'nearly'],
      ['світ', 'world'],
    ], [
      ['Це найкращий день у моєму житті.', 'This is the best day of my life.', 'It is the best day of my life.', 'This is the best day in my life.', 'It is the best day in my life.', '~Це найкращий день мого життя.'],
      ['Хто найвищий у класі?', 'Who is the tallest in the class?'],
      ['Це був найгірший фільм року.', 'It was the worst film of the year.', 'That was the worst film of the year.', 'It was the worst movie of the year.', 'That was the worst movie of the year.', 'This was the worst film of the year.'],
      ['Дніпро — найдовша річка України.', 'The Dnipro is the longest river in Ukraine.', "The Dnipro is Ukraine's longest river.", 'The Dnipro is the longest river of Ukraine.', 'The Dnieper is the longest river in Ukraine.', '~Дніпро — найдовша річка в Україні.'],
      ["Найбільше я люблю п'ятницю.", 'I like Fridays the most.', 'I like Fridays best.', 'Most of all I like Fridays.', 'I love Fridays the most.', 'I love Friday the most.', "~Найбільше мені подобається п'ятниця."],
      ['Майже всі прийшли.', 'Almost everyone came.', 'Nearly everyone came.', 'Almost everyone has come.', 'Almost all of them came.'],
    ]),
    L('Describing places', [
      ['тихий', 'quiet'],
      ['гучний', 'loud', 'noisy'],
      ['чистий', 'clean'],
      ['брудний', 'dirty'],
      ['сучасний', 'modern'],
      ['безпечний', 'safe'],
      ['село', 'village / countryside', 'village', 'countryside', 'country'],
    ], [
      ['У селі тихіше, ніж у місті.', 'It is quieter in the country than in the city.', 'It is quieter in the countryside than in the city.', 'It is quieter in the village than in the city.', 'The countryside is quieter than the city.'],
      ['Цей район безпечний.', 'This district is safe.', 'This neighbourhood is safe.', 'This neighborhood is safe.', 'This area is safe.', 'This is a safe area.', '~Це безпечний район.'],
      ['Вулиці чистіші, ніж раніше.', 'The streets are cleaner than before.', 'The streets are cleaner than they used to be.'],
      ['Ми живемо в сучасному будинку.', 'We live in a modern building.', 'We live in a modern house.', 'We live in a modern block of flats.', 'We live in a modern apartment building.', '~Ми мешкаємо в сучасному будинку.'],
      ['Річка дуже брудна.', 'The river is very dirty.'],
      ['Наші сусіди занадто гучні.', 'Our neighbours are too loud.', 'Our neighbors are too loud.', 'Our neighbours are too noisy.', 'Our neighbors are too noisy.', '~Наші сусіди надто гучні.', '~Наші сусіди занадто галасливі.'],
    ]),
  ], { title: 'Чий кіт кращий?', lines: [
    ['Влад', 'Мій кіт розумніший за твого.', 'My cat is smarter than yours.'],
    ['Яна', 'Неправда! Мій відчиняє двері.', 'Not true! Mine opens doors.'],
    ['Влад', 'А мій відчиняє холодильник.', 'And mine opens the fridge.'],
    ['Яна', 'Мій більший. Він важить вісім кілограмів.', 'Mine is bigger. He weighs eight kilos.'],
    ['Влад', 'Бо твій їсть більше, ніж ти!', 'Because yours eats more than you do!'],
    ['Яна', 'А де зараз твій розумний кіт?', 'And where is your clever cat now?'],
    ['Влад', 'Не знаю. А твій?', "I don't know. And yours?"],
    ['Яна', 'Теж не знаю. Холодильник відчинений…', "I don't know either. The fridge is open…"],
  ], q: [["What can Vlad's cat open?", ['The fridge', 'The door', 'The window']], ["How much does Yana's cat weigh?", ['Eight kilos', 'Three kilos', 'Ten kilos']], ['Where are the cats, most likely?', ['At the fridge', 'In the garden', 'On the roof']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Animals in the accusative</h3>
    <p>Animals behave like people. Masculine ones take <b>-а, -я</b>: <b>Я бачу коня, вовка, ведмедя</b>.</p>
    <h3>Many, few</h3>
    <p><b>багато, мало, кілька</b> take the genitive plural: <b>багато птахів, кілька дерев</b>.</p>
    <h3>Where exactly?</h3>
    <p><b>над річкою</b> above the river, <b>під деревом</b> under the tree, <b>за будинком</b> behind the house, <b>перед будинком</b> in front of the house: all instrumental. <b>Біля</b> (by, near) takes the genitive: <b>біля річки</b>.</p>`, [
    L('Animals', [
      ['тварина', 'animal'],
      ['птах', 'bird'],
      ['кінь', 'horse'],
      ['корова', 'cow'],
      ['ведмідь', 'bear'],
      ['лелека', 'stork'],
      ['дикий', 'wild'],
    ], [
      ['Діти люблять тварин.', 'Children love animals.', 'The children love animals.', 'Kids love animals.'],
      ['У лісі живуть дикі тварини.', 'Wild animals live in the forest.', 'There are wild animals living in the forest.', 'There are wild animals in the forest.', 'Wild animals live in the woods.'],
      ['Я бачила ведмедя в Карпатах.', 'I saw a bear in the Carpathians.', 'I have seen a bear in the Carpathians.', 'I saw a bear in the Carpathian Mountains.', '~Я бачив ведмедя в Карпатах.'],
      ['Лелеки повертаються навесні.', 'The storks come back in spring.', 'Storks return in spring.', 'Storks come back in spring.', 'The storks return in spring.', 'The storks return in the spring.', 'The storks come back in the spring.'],
      ['Корови їдять траву.', 'Cows eat grass.', 'The cows are eating grass.', 'The cows eat grass.', 'Cows are eating grass.'],
      ['На даху сидять три птахи.', 'Three birds are sitting on the roof.', 'There are three birds sitting on the roof.', 'There are three birds on the roof.', 'Three birds sit on the roof.', '~На даху сидить три птахи.'],
    ]),
    L('Landscapes', [
      ['ліс', 'forest', 'wood'],
      ['річка', 'river'],
      ['озеро', 'lake'],
      ['дерево', 'tree'],
      ['небо', 'sky / heaven', 'sky', 'heaven'],
      ['острів', 'island'],
      ['поле', 'field'],
    ], [
      ['Ми ходимо в ліс по гриби.', 'We go to the forest to pick mushrooms.', 'We go mushroom picking in the forest.', 'We go to the forest for mushrooms.', 'We go to the woods to pick mushrooms.', '~Ми ходимо до лісу по гриби.'],
      ['Дім стоїть біля озера.', 'The house stands by the lake.', 'The house is by the lake.', 'The house is near the lake.', 'The house is next to the lake.', 'The house stands near the lake.', '~Будинок стоїть біля озера.'],
      ['Під деревом спить собака.', 'A dog is sleeping under the tree.', 'The dog is sleeping under the tree.', 'There is a dog sleeping under the tree.', 'A dog is asleep under the tree.'],
      ['Уночі на небі видно зірки.', 'At night you can see the stars in the sky.', 'At night you can see stars in the sky.', 'Stars can be seen in the sky at night.', 'You can see the stars in the sky at night.', 'The stars are visible in the sky at night.', '~Уночі на небі видно зорі.'],
      ['На Поліссі багато озер.', 'There are many lakes in Polissia.', 'There are a lot of lakes in Polissia.', 'Polissia has many lakes.', '~На Поліссі є багато озер.'],
      ['За селом поля й луки.', 'Behind the village there are fields and meadows.', 'Beyond the village there are fields and meadows.', 'There are fields and meadows behind the village.', '~За селом є поля й луки.'],
    ]),
    L('The environment', [
      ['довкілля', 'environment'],
      ['сміття', 'rubbish', 'trash', 'garbage', 'litter'],
      ['повітря', 'air'],
      ['забруднення', 'pollution'],
      ['захищати', 'to protect'],
      ['земля', 'earth / ground', 'earth', 'ground', 'soil'],
      ['сортувати', 'to sort (waste)', 'to sort'],
    ], [
      ['Треба захищати довкілля.', 'We must protect the environment.', 'We need to protect the environment.', 'We have to protect the environment.', 'The environment must be protected.', 'You have to protect the environment.', '~Потрібно захищати довкілля.', '~Нам треба захищати довкілля.'],
      ['Ми сортуємо сміття.', 'We sort our rubbish.', 'We sort our waste.', 'We sort our trash.', 'We sort the rubbish.', 'We sort the trash.', 'We sort the garbage.', 'We are sorting the rubbish.'],
      ['Взимку повітря дуже забруднене.', 'In winter the air is very polluted.', 'The air is very polluted in winter.'],
      ['Не залишай сміття в лісі!', 'Do not leave rubbish in the forest!', 'Do not leave litter in the forest!', 'Do not leave trash in the forest!', 'Do not leave garbage in the forest!', 'Do not litter in the forest!', '~Не залишайте сміття в лісі!'],
      ['Я використовую менше пластику.', 'I use less plastic.', 'I am using less plastic.'],
      ['Земля — наш дім.', 'The Earth is our home.', 'Earth is our home.'],
    ]),
  ], { title: 'Лелеки', lines: [
    ['Онук', 'Діду, чому лелеки живуть на нашому даху?', 'Grandpa, why do storks live on our roof?'],
    ['Дід', 'Бо це щаслива хата. Так кажуть.', 'Because it is a happy house. So they say.'],
    ['Онук', 'А де вони взимку?', 'And where are they in winter?'],
    ['Дід', 'В Африці. Там тепло.', 'In Africa. It is warm there.'],
    ['Онук', 'І вони знають дорогу назад?', 'And do they know the way back?'],
    ['Дід', 'Щороку повертаються до нас.', 'Every year they come back to us.'],
    ['Онук', 'А тітка Орися поїхала в Канаду і не знає дороги?', 'And Aunt Orysia went to Canada, and she does not know the way?'],
    ['Дід', 'Знає, онучку. Вона приїде влітку. Із зимовим пальтом для тебе.', 'She does, my boy. She is coming in summer. With a winter coat for you.'],
  ], q: [['Where do the storks live?', ['On the roof', 'By the lake', 'In the forest']], ['Where are they in winter?', ['In Africa', 'In Canada', 'In the Carpathians']], ['When will Aunt Orysia come?', ['In summer', 'In winter', 'Next year']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>If</h3>
    <p><b>якщо</b> = if, for something real: <b>Якщо маєш час, подзвони.</b> For the future, use the future in both parts: <b>Якщо матиму час, я подзвоню.</b></p>
    <h3>Who, which: який</h3>
    <p><b>який</b> changes like an adjective: <b>телефон, який я купив</b>; <b>програма, яка не працює</b>. A short everyday choice is <b>що</b>: <b>телефон, що не працює</b>.</p>
    <h3>Everyday verbs</h3>
    <p><b>увімкнути</b> switch on, <b>вимкнути</b> switch off, <b>натиснути</b> press, <b>завантажити</b> download, <b>зберегти</b> save.</p>`, [
    L('The phone', [
      ['телефон', 'telephone', 'phone'],
      ['повідомлення', 'message'],
      ['зарядка', 'charger'],
      ['екран', 'screen'],
      ['застосунок', 'app', 'application'],
      ['увімкнути', 'to switch on', 'to turn on'],
    ], [
      ['Батарея майже розряджена.', 'The battery is almost empty.', 'The battery is nearly empty.', 'The battery is almost dead.', 'The battery is nearly dead.', 'The battery is almost flat.', 'The battery is nearly flat.', 'The battery is low.', '~Батарея майже порожня.', '~Батарея майже сіла.'],
      ['Надішли мені повідомлення.', 'Send me a message.', 'Send me a text.', '~Надішліть мені повідомлення.', '~Відправ мені повідомлення.'],
      ['У тебе є зарядка?', 'Do you have a charger?', 'Have you got a charger?', '~У вас є зарядка?', '~Ти маєш зарядку?'],
      ['Телефон, який я купив, уже не працює.', 'The phone I bought no longer works.', 'The phone that I bought no longer works.', 'The phone I bought does not work any more.', 'The phone I bought does not work anymore.', 'The phone that I bought does not work any more.', '~Телефон, який я купила, уже не працює.', '~Телефон, який я купив, більше не працює.', '~Телефон, що я купив, уже не працює.'],
      ['Екран тріснув.', 'The screen is cracked.', 'The screen cracked.', 'The screen has cracked.'],
      ['Вимкніть, будь ласка, телефони.', 'Please switch off your phones.', 'Please turn off your phones.', 'Switch off your phones, please.', 'Turn off your phones, please.', 'Please turn your phones off.', 'Please switch off your mobile phones.'],
    ]),
    L('The internet', [
      ['сторінка', 'page', 'website'],
      ['фотографія', 'photo', 'photograph', 'picture'],
      ['файл', 'file'],
      ['завантажити', 'to download'],
      ['видалити', 'to delete', 'to remove'],
      ["з'єднання", 'connection / call', 'connection', 'call'],
    ], [
      ['Інтернет сьогодні повільний.', 'The internet is slow today.', 'Today the internet is slow.'],
      ['Я знайшла це на цій сторінці.', 'I found it on this page.', 'I found it on this website.', 'I found this on this page.', '~Я знайшов це на цій сторінці.'],
      ['Я випадково видалив усі фото.', 'I accidentally deleted all the photos.', 'I deleted all the photos by accident.', 'I accidentally deleted all my photos.', 'I accidentally deleted all the pictures.', 'I deleted all my photos by accident.', 'I have accidentally deleted all the photos.', '~Я випадково видалила усі фото.', '~Я випадково видалив усі фотографії.', '~Я випадково видалила всі фотографії.'],
      ['Я не можу відкрити цей файл.', 'I cannot open this file.', "I can't open this file.", 'I am unable to open this file.'],
      ['Якщо у вас немає пароля, натисніть тут.', 'If you do not have a password, click here.', 'If you have no password, click here.', 'Click here if you do not have a password.', '~Якщо у тебе немає пароля, натисни тут.'],
      ['Який пароль від вайфаю?', 'What is the wi-fi password?', 'What is the password for the wi-fi?', 'What is the password for the wifi?', 'What is the password to the wifi?', '~Який пароль до вайфаю?'],
    ]),
    L('The news', [
      ['газета', 'newspaper'],
      ['стаття', 'article'],
      ['новина', 'news', 'piece of news', 'news item'],
      ['свідок', 'witness'],
      ['аварія', 'accident / crash', 'accident', 'crash'],
      ['вибори', 'election', 'elections'],
    ], [
      ['Я щодня читаю новини.', 'I read the news every day.', 'Every day I read the news.'],
      ['Це правда?', 'Is it true?', 'Is that true?', 'Is this true?', 'Is it the truth?', 'Is that the truth?', '~Чи це правда?'],
      ['На трасі сталася аварія.', 'There was an accident on the motorway.', 'There was an accident on the highway.', 'There was a crash on the motorway.', 'There was a crash on the highway.', 'There has been an accident on the motorway.', 'There has been an accident on the highway.'],
      ['Стаття, яку я прочитав, була задовга.', 'The article I read was too long.', 'The article that I read was too long.', '~Стаття, яку я прочитала, була задовга.'],
      ['У неділю вибори.', 'The election is on Sunday.', 'There is an election on Sunday.', 'The elections are on Sunday.', 'On Sunday there is an election.', 'There are elections on Sunday.'],
      ['Поліція шукає свідків.', 'The police are looking for witnesses.', 'Police are looking for witnesses.', 'The police are searching for witnesses.'],
    ]),
  ], { title: 'Розумний дім', lines: [
    ['Пані Леоніда', 'Світло, увімкнися!', 'Light, switch on!'],
    ['Колонка', 'Вмикаю музику.', 'Turning on music.'],
    ['Пані Леоніда', 'Ні! Не музику, світло!', 'No! Not music, the light!'],
    ['Колонка', 'Світло. Замовляю дві лампи.', 'Light. Ordering two lamps.'],
    ['Пані Леоніда', 'Стоп! Нічого не замовляй!', 'Stop! Do not order anything!'],
    ['Колонка', 'Добре. Телефоную вашому синові.', 'All right. Calling your son.'],
    ['Син', 'Мамо? Що сталося?', 'Mum? What happened?'],
    ['Пані Леоніда', 'Нічого. Уперше ця машина зробила щось корисне.', 'Nothing. For the first time this machine has done something useful.'],
  ], q: [['What does Leonida want?', ['Light', 'Music', 'Two lamps']], ['What does the speaker order?', ['Two lamps', 'A pizza', 'A phone']], ['Why is she pleased in the end?', ['She talks to her son', 'The light works', 'The music is nice']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Used to: the imperfective past</h3>
    <p>Habits and background take the imperfective: <b>У дитинстві я жив у селі. Щодня ми ходили на річку.</b></p>
    <h3>One event: the perfective past</h3>
    <p>Single, finished events take the perfective: <b>я народився</b> I was born, <b>я познайомилася</b> I met, <b>ми переїхали</b> we moved.</p>
    <h3>When and ago</h3>
    <p><b>коли</b> = when, <b>два роки тому</b> = two years ago, <b>у 1990 році</b> = in 1990.</p>`, [
    L('Childhood', [
      ['дитинство', 'childhood'],
      ['народитися', 'to be born'],
      ['іграшка', 'toy'],
      ['гратися', 'to play (children) / to have fun', 'to play', 'to have fun'],
      ["пам'ятати", 'to remember'],
      ['мріяти', 'to dream (wish)', 'to dream'],
    ], [
      ['Я народився в Чернігові.', 'I was born in Chernihiv.', '~Я народилася в Чернігові.'],
      ['У дитинстві ми жили в селі.', 'In my childhood we lived in the country.', 'As children we lived in the countryside.', 'In childhood we lived in the country.', 'As children we lived in the country.', 'In our childhood we lived in a village.', 'When we were children, we lived in a village.'],
      ['Ми гралися надворі до вечора.', 'We played outside until evening.', 'We used to play outside until evening.', 'We played outdoors until evening.', 'We played outside until the evening.', '~Ми гралися на вулиці до вечора.'],
      ["Я пам'ятаю запах бабусиного хліба.", "I remember the smell of my grandmother's bread.", "I remember the smell of Grandma's bread.", "I remember the smell of my grandma's bread."],
      ['Я мріяла про білого коня.', 'I dreamed of a white horse.', 'I dreamt of a white horse.', 'I dreamed about a white horse.', 'I used to dream of a white horse.', 'I used to dream about a white horse.', '~Я мріяв про білого коня.'],
      ['Це була моя улюблена іграшка.', 'It was my favourite toy.', 'It was my favorite toy.', 'That was my favourite toy.', 'This was my favourite toy.', 'That was my favorite toy.'],
    ]),
    L('Big events', [
      ['весілля', 'wedding'],
      ['познайомитися', 'to get to know / to meet (first time)', 'to get to know', 'to meet'],
      ['переїхати', 'to move house', 'to move'],
      ['померти', 'to die'],
      ['життя', 'life'],
      ['змінити', 'to change'],
    ], [
      ['Ми познайомилися в університеті.', 'We met at university.', 'We met in college.', 'We met at the university.', 'We got to know each other at university.'],
      ['Мої батьки одружилися в 1985 році.', 'My parents got married in 1985.', 'My parents married in 1985.', '~Мої батьки одружилися 1985 року.', '~Мої батьки побралися в 1985 році.'],
      ["Дідусь помер п'ять років тому.", 'Grandfather died five years ago.', 'Grandpa died five years ago.', 'My grandfather died five years ago.', 'My grandfather passed away five years ago.'],
      ['Ми переїхали до Львова.', 'We moved to Lviv.', 'We have moved to Lviv.', '~Ми переїхали у Львів.'],
      ['Ця подорож змінила моє життя.', 'That journey changed my life.', 'This trip changed my life.', 'This journey changed my life.', 'This trip has changed my life.', 'This journey has changed my life.'],
      ['Коли ви познайомилися?', 'When did you meet?', 'When did you get to know each other?', 'When did you first meet?', 'When did you two meet?'],
    ]),
    L('Then and now', [
      ['колись', 'once / some day', 'once', 'some day', 'ever'],
      ['раніше', 'earlier / before', 'earlier', 'before', 'previously'],
      ['досі', 'still'],
      ['більше не', 'no longer', 'not any more'],
      ['майбутнє', 'future'],
      ['спогад', 'memory (of an event)', 'memory'],
    ], [
      ['Колись не було мобільних телефонів.', 'Once there were no mobile phones.', 'There used to be no mobile phones.', 'Once there were no cell phones.', 'In the past there were no mobile phones.', '~Раніше не було мобільних телефонів.'],
      ['Я досі живу в тому самому будинку.', 'I still live in the same house.', 'I am still living in the same house.', 'I still live in the same building.', '~Я досі живу в тому ж будинку.'],
      ['Я більше не граю на піаніно.', 'I no longer play the piano.', 'I do not play the piano any more.', 'I do not play the piano anymore.', 'I no longer play piano.', '~Я вже не граю на піаніно.'],
      ['Раніше люди писали листи.', 'In the past people wrote letters.', 'People used to write letters.', 'People wrote letters in the past.', 'Before, people wrote letters.', '~Колись люди писали листи.'],
      ['У мене гарні спогади про ті роки.', 'I have beautiful memories of those years.', 'I have good memories of those years.', 'I have fond memories of those years.', 'I have nice memories of those years.', '~Я маю гарні спогади про ті роки.'],
      ['Хто знає, що буде в майбутньому?', 'Who knows what will happen in the future?', 'Who knows what the future will bring?', 'Who knows what the future holds?', 'Who knows what will be in the future?'],
    ]),
  ], { title: 'Перше кохання', lines: [
    ['Онучка', 'Бабусю, хто твоє перше кохання?', 'Grandma, who was your first love?'],
    ['Бабуся', 'Петро. Він возив мене до школи на велосипеді.', 'Petro. He used to take me to school on his bicycle.'],
    ['Онучка', 'Як романтично! І що сталося?', 'How romantic! And what happened?'],
    ['Бабуся', 'Його родина переїхала до Дніпра. Він писав листи.', 'His family moved to Dnipro. He wrote letters.'],
    ['Онучка', 'А ти?', 'And you?'],
    ['Бабуся', 'Я теж писала. Два роки. Листи носив молодий листоноша.', 'I wrote too. For two years. A young postman brought the letters.'],
    ['Онучка', 'І Петро повернувся?', 'And did Petro come back?'],
    ['Бабуся', 'Ні. Я вийшла заміж за листоношу.', 'No. I married the postman.'],
  ], q: [['How did Petro take her to school?', ['By bicycle', 'By car', 'On foot']], ['How long did they write letters?', ['Two years', 'Ten years', 'A month']], ['Who did she marry?', ['The postman', 'Petro', 'A teacher']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'болить': 'hurts', 'болять': '(they) hurt', 'ноги': 'legs', 'холодні': 'cold', 'руки': 'hands', 'широка': 'broad', 'стоматолога': 'dentist',
  'кашляєте': '(you) cough', 'приймайте': 'take (command)', 'тричі': 'three times', 'дали': '(they) gave', 'антибіотик': 'antibiotic',
  'алергія': 'allergy', 'горіхи': 'nuts', 'щодня': 'every day', 'курить': 'smokes', 'важливий': 'important', 'тренуюся': '(I) train', 'двічі': 'twice',
  'пити': 'to drink', 'води': 'water', 'скаржитеся': '(you) complain', 'коли': 'when', 'торкаюся': '(I) touch', 'коліно': 'knee',
  'покажіть': 'show (command)', 'руку': 'hand', 'боляче': 'it hurts', 'оресте': 'Orest (name)', 'здорове': 'healthy', 'палець': 'finger',
  'якої': 'which', 'яке': 'which', 'яку': 'which', 'платформи': 'platform', 'відправляється': 'departs', 'запізнюється': 'is late', 'годину': 'hour',
  'години': 'hour', 'зайняте': 'taken', 'туди': 'there', 'назад': 'back', 'вінниці': 'Vinnytsia', 'прибуває': 'arrives', 'ночі': 'nights',
  'входить': 'is included (входить у вартість)', 'вартість': 'cost, price', 'номер': 'room (hotel) / number', 'номера': 'room (hotel) / number',
  'третьому': 'third', 'поверсі': 'floor', 'загубила': '(I) lost (woman)', 'ванній': 'bathroom', 'рушників': 'towels', 'двох': 'two (people)',
  'хочемо': '(we) want', 'побачити': 'to see', 'луцьку': 'Lutsk', 'кордоном': 'border (за кордоном = abroad)', 'львові': 'Lviv', 'львів': 'Lviv',
  'багато': 'many', "пам'яток": 'historic buildings', 'цілий': 'whole', 'лежали': '(we) lay', 'пляжі': 'beach', 'забудь': 'forget (command)',
  'паспорт': 'passport', 'паспорта': 'passport', 'щозими': 'every winter', 'їжджу': '(I) go (regularly, by vehicle)', 'ваш': 'your', 'вашому': 'your',
  'вагон': 'carriage', 'будемо': '(we) will be', 'ужгороді': 'Uzhhorod', 'ужгорода': 'Uzhhorod', 'ранку': 'morning', 'чаї': 'teas',
  'хтось': 'somebody', 'моєму': 'my', 'місці': 'place', 'довго': 'for a long time', 'прокиньтеся': 'wake up (command)', 'харкова': 'Kharkiv',
  'начальником': 'boss', 'компанії': 'company', 'працівників': 'employees', 'зайнята': 'busy', 'написав': '(you) wrote (man)', 'працюємо': '(we) work',
  'одному': 'one / the same', 'шукаю': '(I) look for', 'співбесіда': 'interview', 'знайшов': '(I) found (man)', 'інтернеті': 'internet',
  'інтернет': 'internet', 'низька': 'low', 'цікава': 'interesting', 'підписала': '(I) signed (woman)', 'починаю': '(I) start',
  'закінчуєш': '(you) finish', 'нас': 'us', 'роботи': 'work', 'липні': 'July', 'беру': '(I) take', 'відпустку': 'leave', 'колеги': 'colleagues',
  'допомагають': '(they) help', 'хочете': '(you) want', 'команда': 'team', 'працював': '(I) worked (man)', 'офіціантом': 'waiter',
  'шукаємо': '(we) look for', 'програміста': 'programmer', 'швидко': 'fast', 'вчуся': '(I) learn', 'роблю': '(I) make', 'добру': 'good',
  'можете': '(you) can', 'почати': 'to start', 'хотіла': 'wanted (хотіла б = would like)', 'б': 'would', 'найближчий': 'nearest', "з'їв": 'ate up',
  'картку': 'card', 'заплатити': 'to pay', 'готівкою': 'in cash', 'забув': '(I) forgot (man)', 'потрібен': 'needed', 'хочу': '(I) want',
  'посилку': 'parcel', 'посилці': 'parcel', 'посилки': 'parcel', 'лондон': 'London', 'адреси': 'address', 'адресу': 'address',
  'заповніть': 'fill in (command)', 'бланк': 'form', 'черга': 'queue', 'пошті': 'post office', 'довга': 'long', 'дай': 'give (command)',
  'пральна': 'washing (пральна машина = washing machine)', 'зламалася': 'broke down', 'могли': 'could', 'кран': 'tap', 'знову': 'again',
  'подзвони': 'call (command)', 'подзвоніть': 'call (command)', 'сантехнікові': 'plumber', 'купити': 'to buy', 'новий': 'new', 'світла': 'light',
  'отримати': 'to collect / to get', 'забула': '(I) forgot (woman)', 'мами': 'Mum', 'мамі': 'Mum', 'його': 'him / his / it', 'надіслала': 'sent',
  'можу': '(I) can', 'віддати': 'to hand over', 'знають': '(they) know', 'картоплі': 'potatoes', 'картоплю': 'potatoes', 'свіжа': 'fresh',
  'помідори': 'tomatoes', 'дешеві': 'cheap', 'цибулю': 'onion', 'купила': '(I) bought (woman)', 'капусту': 'cabbage', 'огірки': 'cucumbers',
  'базарі': 'market', 'все': 'everything', 'свіжіше': 'fresher', 'додай': 'add (command)', 'склянки': 'glasses', 'борошна': 'flour',
  'поріж': 'cut (command)', 'часник': 'garlic', 'супі': 'soup', 'мало': 'little (not enough)', 'солі': 'salt', 'мішай': 'stir (command)',
  'повільно': 'slowly', 'вари': 'boil (command)', 'про': 'about', 'пече': 'bakes', 'пиріг': 'pie, cake',
  'вистачає': 'is enough (не вистачає = is missing)', 'однієї': 'one', 'виделки': 'fork', 'гострий': 'sharp', 'помиє': 'will wash',
  'тарілки': 'plates', 'обережно': 'careful', 'вмієш': '(you) know how to', 'готувати': 'to cook', 'буряків': 'beetroots', 'або': 'or',
  'подивись': 'look (command)', 'каструлю': 'pot', 'написано': 'written', 'триста': 'three hundred', 'грамів': 'grams', 'готовий': 'ready',
  'сусіди': 'neighbours', 'починають': '(they) begin', 'дзвонити': 'to ring', 'двері': 'doors', 'дзвонить': 'rings', 'бачиш': '(you) see',
  'тепер': 'now', 'сумна': 'sad', 'боїться': 'is afraid', 'павуків': 'spiders', 'плаче': 'cries', 'голодна': 'hungry', 'сміялися': '(we) laughed',
  'весь': 'whole / all', 'вечір': 'evening', 'вечора': 'evening', 'перед': 'before', 'іспитом': 'exam', 'схвильована': 'nervous', 'думаю': '(I) think',
  'маєш': '(you) have', 'рацію': 'right (мати рацію = to be right)', 'тобою': 'you (with you)', 'погоджуюся': '(I) agree', 'думку': 'opinion',
  'думаєш': '(you) think', 'пішов': 'went (on foot)', 'залишаємося': '(we) stay', 'вчу': '(I) study', 'розмовляти': 'to talk', 'бабусею': 'Grandma',
  'причини': 'reasons', 'приїхав': 'arrived (by vehicle)', 'запізнилася': '(I) was late (woman)', 'нічого': 'nothing', 'кажеш': '(you) say',
  'іванко': 'Ivanka (name)', 'плачеш': '(you) cry', 'сталося': 'happened', 'сталася': 'happened', 'її': 'her', 'любить': 'loves', 'кого': 'whom',
  'остап': 'Ostap (name)', "мар'яну": 'Mariana (name)', 'разом': 'together', 'наші': 'our', 'наш': 'our', 'нашому': 'our', 'серіал': 'series',
  'двадцята': 'twentieth (сто двадцята = 120th)', 'серія': 'episode', 'серії': 'episode', 'уф': 'phew', 'злякався': '(I) got scared (man)',
  'посунься': 'move over (command)', 'ну': 'well (filler)', 'першій': 'first', 'перше': 'first', 'старша': 'older', 'готель': 'hotel',
  'той': 'that (one)', 'заробляю': '(I) earn', 'менший': 'smaller', 'київ': 'Kyiv', 'така': 'the same (with сама)', 'тепліше': 'warmer',
  'житті': 'life', 'найвищий': 'tallest', 'класі': 'class', 'дніпро': 'the Dnipro', 'найдовша': 'longest', "п'ятницю": 'Friday',
  'всі': 'all, everyone', 'усі': 'all, everyone', 'прийшли': '(they) came', 'селі': 'village', 'селом': 'village', 'тихіше': 'quieter',
  'район': 'district', 'чистіші': 'cleaner', 'живемо': '(we) live', 'сучасному': 'modern', 'будинку': 'building', 'брудна': 'dirty', 'гучні': 'loud',
  'розумніший': 'cleverer', 'твого': 'yours', 'неправда': 'not true', 'відчиняє': 'opens', 'важить': 'weighs', 'вісім': 'eight',
  'кілограмів': 'kilograms', 'розумний': 'clever', 'відчинений': 'opened', 'люблять': '(they) love', 'тварин': 'animals', 'тварини': 'animals',
  'лісі': 'forest', 'живуть': '(they) live', 'дикі': 'wild', 'бачила': '(I) saw (woman)', 'ведмедя': 'bear', 'лелеки': 'storks',
  'повертаються': '(they) return', 'корови': 'cows', 'їдять': '(they) eat', 'траву': 'grass', 'даху': 'roof', 'сидять': '(they) sit', 'птахи': 'birds',
  'ходимо': '(we) go (regularly)', 'по': 'for / along', 'гриби': 'mushrooms', 'стоїть': 'stands', 'озера': 'lake', 'під': 'under', 'деревом': 'tree',
  'уночі': 'at night', 'небі': 'sky', 'видно': 'can be seen', 'зірки': 'stars', 'поліссі': 'Polissia (region)', 'озер': 'lakes', 'поля': 'fields',
  'луки': 'meadows', 'сортуємо': '(we) sort', 'забруднене': 'polluted', 'залишай': 'leave (command)', 'використовую': '(I) use', 'пластику': 'plastic',
  'діду': 'Grandpa', 'щаслива': 'happy', 'хата': 'village house', 'кажуть': '(they) say', 'африці': 'Africa', 'дорогу': 'way, road',
  'дороги': 'way, road', 'щороку': 'every year', 'тітка': 'aunt', 'орися': 'Orysia (name)', 'поїхала': 'went (woman, by vehicle)', 'канаду': 'Canada',
  'знає': 'knows', 'онучку': 'grandson', 'приїде': 'will come', 'зимовим': 'winter (adj.)', 'пальтом': 'coat', 'для': 'for', 'батарея': 'battery',
  'розряджена': 'flat, run down', 'надішли': 'send (command)', 'купив': 'bought (man)', 'тріснув': 'cracked', 'вимкніть': 'switch off (command)',
  'телефони': 'phones', 'телефонів': 'phones', 'повільний': 'slow', 'знайшла': '(I) found (woman)', 'сторінці': 'page', 'випадково': 'accidentally',
  'видалив': '(I) deleted (man)', 'якщо': 'if', 'пароля': 'password', 'натисніть': 'press (command)', 'вайфаю': 'Wi-Fi', 'новини': 'news',
  'трасі': 'motorway, highway', 'прочитав': '(I) read (man, finished)', 'задовга': 'too long', 'неділю': 'Sunday', 'поліція': 'police',
  'шукає': 'searches for', 'свідків': 'witnesses', 'увімкнися': 'switch on (command, by itself)', 'вмикаю': '(I) turn on', 'замовляю': '(I) order',
  'лампи': 'lamps', 'стоп': 'stop', 'замовляй': 'order (command)', 'телефоную': '(I) phone', 'синові': 'son', 'уперше': 'for the first time',
  'корисне': 'useful', 'народився': '(I) was born (man)', 'чернігові': 'Chernihiv', 'дитинстві': 'childhood', 'жили': '(we) lived',
  'гралися': '(we) played', 'надворі': 'outdoors', "пам'ятаю": '(I) remember', 'запах': 'smell', 'бабусиного': "Grandma's", 'хліба': 'bread',
  'мріяла': '(I) dreamed (woman)', 'білого': 'white', 'коня': 'horse', 'познайомилися': '(we) met', 'університеті': 'university', 'мої': 'my',
  'батьки': 'parents', 'одружилися': '(they) got married', '1985': 'nineteen eighty-five', 'помер': 'died', 'переїхали': '(we) moved',
  'змінила': 'changed', 'мобільних': 'mobile', 'самому': 'same (той самий)', 'піаніно': 'piano', 'люди': 'people', 'писали': '(they) wrote',
  'листи': 'letters', 'гарні': 'nice', 'спогади': 'memories', 'ті': 'those', 'буде': 'will be', 'майбутньому': 'future', 'твоє': 'your',
  'кохання': 'love', 'петро': 'Petro (name)', 'возив': 'drove, took (someone)', 'велосипеді': 'bicycle', 'романтично': 'romantic',
  'переїхала': 'moved (woman)', 'дніпра': 'Dnipro (city)', 'писав': 'wrote (man)', 'писала': 'wrote (woman)', 'носив': 'carried',
  'листоноша': 'postman', 'листоношу': 'postman', 'повернувся': 'returned', 'вийшла': 'went out (вийшла заміж = got married)',
  'заміж': '(in marriage)',
});
})();
