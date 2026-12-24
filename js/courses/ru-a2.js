// OpenLingo: Russian course, part 3 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as ru.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.ru;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>“At me hurts”</h3>
    <p>Pain is said with <b>у меня болит</b> + the body part: <b>У меня болит голова</b> (my head hurts). With a plural: <b>У меня болят ноги</b>.</p>
    <h3>I need: мне нужен</h3>
    <p>The person goes in the dative and <b>нужен</b> agrees with the thing needed: <b>мне нужен врач</b> (m.), <b>мне нужна виза</b> (f.), <b>мне нужно полотенце</b> (n.), <b>мне нужны деньги</b> (pl.). Before a verb use <b>нужно</b>: <b>мне нужно отправить</b>.</p>
    <h3>Ill and well</h3>
    <p>A man says <b>я болен</b>, a woman <b>я больна</b>. <b>Я чувствую себя лучше</b> = I feel better.</p>`, [
    L('The body', [
      ['голова', 'head'],
      ['рука', 'hand / arm', 'hand', 'arm'],
      ['нога', 'leg / foot', 'leg', 'foot'],
      ['глаз', 'eye'],
      ['ухо', 'ear'],
      ['живот', 'stomach', 'tummy', 'belly'],
      ['зуб', 'tooth'],
    ], [
      ['У меня болит голова.', 'My head hurts.', 'I have a headache.', '=У меня голова болит.'],
      ['У меня болят ноги.', 'My legs hurt.', 'My feet hurt.', '=У меня ноги болят.'],
      ['У неё голубые глаза.', 'She has blue eyes.', 'She has got blue eyes.', 'Her eyes are blue.'],
      ['У тебя болит живот?', 'Does your stomach hurt?', 'Do you have a stomach ache?', 'Does your tummy hurt?'],
      ['Я мою руки.', 'I am washing my hands.', 'I wash my hands.'],
      ['У меня болит зуб.', 'My tooth hurts.', 'I have a toothache.', '=У меня зуб болит.'],
    ]),
    L('At the doctor', [
      ['больной', 'ill', 'sick'],
      ['температура', 'temperature / fever', 'temperature', 'fever'],
      ['лекарство', 'medicine', 'medication'],
      ['аптека', 'pharmacy', 'chemist'],
      ['простуда', 'cold (illness)', 'cold'],
      ['кашель', 'cough'],
      ['больница', 'hospital'],
    ], [
      ['Я болен.', 'I am ill.', 'I am sick.', '~Я больна.'],
      ['У меня температура.', 'I have a temperature.', 'I have a fever.'],
      ['Мне нужен врач.', 'I need a doctor.', 'I need to see a doctor.'],
      ['Аптека рядом с больницей.', 'The pharmacy is next to the hospital.', 'The pharmacy is near the hospital.', 'The chemist is next to the hospital.'],
      ['Принимайте это лекарство два раза в день.', 'Take this medicine twice a day.', 'Take this medicine two times a day.'],
      ['У неё простуда и кашель.', 'She has a cold and a cough.', 'She has got a cold and a cough.'],
    ]),
    L('Staying healthy', [
      ['здоровый', 'healthy'],
      ['фрукты', 'fruit'],
      ['овощи', 'vegetables'],
      ['заниматься спортом', 'to do sport (exercise)', 'to do sport', 'to exercise', 'to do sports'],
      ['прогулка', 'walk (a stroll)', 'walk', 'stroll'],
      ['чувствовать себя', 'to feel'],
    ], [
      ['Я ем фрукты и овощи каждый день.', 'I eat fruit and vegetables every day.', 'I eat fruits and vegetables every day.', 'Every day I eat fruit and vegetables.'],
      ['Я занимаюсь спортом три раза в неделю.', 'I exercise three times a week.', 'I do sport three times a week.', 'I do sports three times a week.', 'I play sports three times a week.'],
      ['Как ты себя чувствуешь?', 'How do you feel?', 'How are you feeling?'],
      ['Я чувствую себя лучше.', 'I feel better.', 'I am feeling better.'],
      ['Прогулка полезна для здоровья.', 'A walk is good for your health.', 'Walking is good for your health.', 'A walk is good for health.', 'Walking is good for health.'],
      ['Я не курю.', 'I do not smoke.', 'I am a non-smoker.'],
    ]),
  ], { title: 'У врача', lines: [
    ['Врач', 'Здравствуйте. Что у вас болит?', 'Hello. What hurts?'],
    ['Никита', 'У меня болит голова, и у меня кашель.', 'My head hurts and I have a cough.'],
    ['Врач', 'У вас есть температура?', 'Do you have a temperature?'],
    ['Никита', 'Да, со вчерашнего дня.', 'Yes, since yesterday.'],
    ['Врач', 'Это простуда. Принимайте это лекарство два раза в день и пейте много воды.', 'It is a cold. Take this medicine twice a day and drink lots of water.'],
    ['Никита', 'Спасибо. Можно мне завтра на работу?', 'Thank you. Can I go to work tomorrow?'],
    ['Врач', 'Нет, оставайтесь дома три дня.', 'No, stay at home for three days.'],
  ], q: [['What does Nikita have?', ['A cold', 'A broken leg', 'A toothache']], ['How long should he stay at home?', ['Three days', 'One day', 'A week']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Would like: я хотел бы</h3>
    <p>The polite form is <b>я хотел бы</b> (a man) or <b>я хотела бы</b> (a woman) = I would like. <b>Я хотел бы номер на две ночи.</b> A hotel room is a <b>номер</b>, not a <b>комната</b>.</p>
    <h3>In and on: the prepositional</h3>
    <p>After <b>в</b> and <b>на</b> for a place, nouns take the prepositional, usually ending in <b>-е</b>: <b>на этаже</b>, <b>на границе</b>, <b>в гостинице</b>.</p>
    <h3>From: из, с, от</h3>
    <p><b>из</b> pairs with <b>в</b> (<b>из Москвы</b>), <b>с</b> pairs with <b>на</b> (<b>со второй платформы</b>), <b>от</b> is from a person. All three take the genitive.</p>`, [
    L('At the station', [
      ['платформа', 'platform'],
      ['отправление', 'departure'],
      ['прибытие', 'arrival'],
      ['задержка', 'delay'],
      ['пассажир', 'passenger', 'traveller', 'traveler'],
      ['туда и обратно', 'there and back (return)', 'there and back', 'return', 'round trip'],
    ], [
      ['Поезд отправляется со второй платформы.', 'The train leaves from the second platform.', 'The train leaves from platform two.', 'The train departs from platform two.', 'The train departs from the second platform.'],
      ['Когда отправление?', 'When is the departure?', 'When does it leave?'],
      ['Прибытие в пять часов.', 'The arrival is at five o\'clock.', 'Arrival is at five o\'clock.', 'The arrival is at five.', 'Arrival is at five.'],
      ['Рейс задерживается.', 'The flight is delayed.', 'The flight has been delayed.', 'The flight is being delayed.', 'The flight is late.'],
      ['Билет до Казани туда и обратно, пожалуйста.', 'A return ticket to Kazan, please.', 'A round-trip ticket to Kazan, please.', 'A ticket to Kazan and back, please.'],
      ['Все пассажиры выходят.', 'All the passengers are getting off.', 'All passengers are getting off.', 'All the passengers get off.'],
    ]),
    L('At the hotel', [
      ['ресепшен', 'reception', 'front desk'],
      ['ночь', 'night'],
      ['бронь', 'booking', 'reservation'],
      ['лифт', 'lift', 'elevator'],
      ['этаж', 'floor (storey)', 'floor', 'storey', 'story'],
      ['полотенце', 'towel'],
    ], [
      ['У меня бронь на имя Петров.', 'I have a booking under the name Petrov.', 'I have a reservation under the name Petrov.', 'I have a reservation in the name of Petrov.'],
      ['Я хотел бы номер на две ночи.', 'I would like a room for two nights.', 'I would like to have a room for two nights.', 'I want a room for two nights.', '~Я хотела бы номер на две ночи.'],
      ['Номер на третьем этаже.', 'The room is on the third floor.'],
      ['Лифт рядом с ресепшеном.', 'The lift is next to reception.', 'The elevator is next to reception.', 'The lift is next to the reception.', 'The elevator is next to the front desk.'],
      ['Завтрак включён?', 'Is breakfast included?', 'Is the breakfast included?'],
      ['Мне нужно ещё одно полотенце.', 'I need another towel.', 'I need one more towel.'],
    ]),
    L('Planning a trip', [
      ['поездка', 'trip / journey', 'trip', 'journey'],
      ['виза', 'visa'],
      ['граница', 'border'],
      ['карта', 'map'],
      ['турист', 'tourist'],
      ['достопримечательность', 'sight (landmark)', 'sight', 'landmark'],
    ], [
      ['Поездка длится три часа.', 'The trip takes three hours.', 'The journey takes three hours.', 'The journey lasts three hours.'],
      ['Мне нужна виза?', 'Do I need a visa?', 'Will I need a visa?'],
      ['Мы ждём на границе.', 'We are waiting at the border.', 'We wait at the border.'],
      ['У тебя есть карта города?', 'Do you have a map of the city?', 'Do you have a city map?', 'Do you have a map of the town?'],
      ['Летом здесь много туристов.', 'There are many tourists here in summer.', 'In summer there are many tourists here.', 'There are a lot of tourists here in summer.'],
      ['Мы хотим посмотреть достопримечательности.', 'We want to see the sights.', 'We would like to see the sights.'],
    ]),
  ], { title: 'Номер без лифта', lines: [
    ['Гость', 'Добрый вечер. У меня бронь на имя Иванов.', 'Good evening. I have a booking under the name Ivanov.'],
    ['Администратор', 'Да, номер на две ночи. Ваш номер на пятом этаже.', 'Yes, a room for two nights. Your room is on the fifth floor.'],
    ['Гость', 'Завтрак включён?', 'Is breakfast included?'],
    ['Администратор', 'Да, с семи до десяти.', 'Yes, from seven to ten.'],
    ['Гость', 'А где лифт?', 'And where is the lift?'],
    ['Администратор', 'К сожалению, лифт не работает.', 'Unfortunately, the lift is not working.'],
    ['Гость', 'Пятый этаж? Тогда мне нужен и ужин!', 'The fifth floor? Then I need dinner too!'],
  ], q: [['How long is the guest staying?', ['Two nights', 'One night', 'A week']], ['What is the problem?', ['The lift is not working', 'There is no breakfast', 'There is no booking']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Two verbs for one action</h3>
    <p>Most Russian verbs come in pairs. The <b>imperfective</b> is for a process or a habit, the <b>perfective</b> for one finished action: <b>писать / написать</b>, <b>делать / сделать</b>, <b>читать / прочитать</b>. <b>Я читал статью</b> = I was reading an article; <b>Я прочитал статью</b> = I read (finished) the article.</p>
    <h3>Working as: the instrumental</h3>
    <p><b>работать</b> + instrumental: <b>Я работаю врачом</b> = I work as a doctor; <b>Она работает учителем</b>.</p>
    <h3>Looking for</h3>
    <p><b>искать</b> (to look for) is irregular: <b>я ищу, ты ищешь, он ищет</b>. <b>Я ищу работу</b> = I am looking for a job.</p>`, [
    L('At work', [
      ['начальник', 'boss'],
      ['совещание', 'meeting'],
      ['зарплата', 'salary', 'pay', 'wage'],
      ['компьютер', 'computer'],
      ['компания', 'company (firm)', 'company', 'firm'],
      ['задача', 'task'],
    ], [
      ['Мой начальник строгий.', 'My boss is strict.', 'My manager is strict.'],
      ['Совещание начинается в десять.', 'The meeting starts at ten.', 'The meeting begins at ten.'],
      ['Я работаю в маленькой компании.', 'I work for a small company.', 'I work in a small company.', 'I work at a small company.', 'I work for a small firm.'],
      ['Зарплата небольшая.', 'The salary is small.', 'The salary is not big.', 'The salary is not high.', 'The salary is low.', 'The pay is not high.'],
      ['Каждый день я работаю на компьютере.', 'I work on a computer every day.', 'Every day I work on a computer.', 'Every day I work on the computer.', 'I work on the computer every day.'],
      ['У меня много задач.', 'I have many tasks.', 'I have a lot of tasks.', 'I have lots of tasks.'],
    ]),
    L('Finding a job', [
      ['объявление', 'ad (advert)', 'ad', 'advert', 'advertisement', 'announcement'],
      ['опыт', 'experience'],
      ['собеседование', 'job interview', 'interview'],
      ['искать', 'to look for', 'to search for', 'to search'],
      ['резюме', 'CV (résumé)', 'CV', 'resume', 'résumé'],
      ['безработный', 'unemployed'],
    ], [
      ['Я ищу работу.', 'I am looking for a job.', 'I am looking for work.'],
      ['Я видел объявление в интернете.', 'I saw an ad on the internet.', 'I saw an advert on the internet.', 'I saw an ad online.', 'I saw an advert online.', '~Я видела объявление в интернете.'],
      ['У вас есть опыт?', 'Do you have experience?', 'Do you have any experience?'],
      ['Завтра у меня собеседование.', 'Tomorrow I have a job interview.', 'I have a job interview tomorrow.', 'Tomorrow I have an interview.', 'I have an interview tomorrow.'],
      ['Я отправил резюме.', 'I sent my CV.', 'I sent my resume.', 'I have sent my CV.', 'I sent the CV.', '~Я отправила резюме.'],
      ['Мой брат безработный.', 'My brother is unemployed.', 'My brother is out of work.', 'My brother does not have a job.'],
    ]),
    L('A working day', [
      ['смена', 'shift'],
      ['перерыв', 'break'],
      ['сверхурочно', 'overtime'],
      ['пенсия', 'retirement / pension', 'retirement', 'pension'],
      ['выходной', 'day off'],
      ['клиент', 'client', 'customer'],
    ], [
      ['Сегодня я работаю в ночную смену.', 'Today I am working the night shift.', 'I am working the night shift today.', 'Today I work the night shift.'],
      ['Обеденный перерыв в двенадцать.', 'The lunch break is at twelve.', 'Lunch break is at twelve.', 'The lunch break is at noon.', 'Lunch break is at noon.'],
      ['Я часто работаю сверхурочно.', 'I often work overtime.', 'I work overtime often.', 'I frequently work overtime.'],
      ['Мой дедушка на пенсии.', 'My grandfather is retired.', 'My grandpa is retired.'],
      ['Завтра у меня выходной.', 'Tomorrow I have a day off.', 'I have a day off tomorrow.', 'I have the day off tomorrow.', 'Tomorrow is my day off.'],
      ['Клиент ждёт в офисе.', 'The client is waiting in the office.', 'The customer is waiting in the office.'],
    ]),
  ], { title: 'Собеседование', lines: [
    ['Директор', 'Почему вы хотите работать у нас?', 'Why do you want to work for us?'],
    ['Елена', 'Я видела объявление, и я люблю работать с клиентами.', 'I saw the ad and I like working with clients.'],
    ['Директор', 'У вас есть опыт?', 'Do you have experience?'],
    ['Елена', 'Да, я три года работала в банке.', 'Yes, I worked in a bank for three years.'],
    ['Директор', 'Хорошо. Иногда мы работаем сверхурочно. Это проблема?', 'Good. Sometimes we work overtime. Is that a problem?'],
    ['Елена', 'Не проблема, если зарплата хорошая!', 'Not a problem, if the salary is good!'],
  ], q: [['Where did Elena work before?', ['In a bank', 'In a hospital', 'In a restaurant']], ['How long did she work there?', ['Three years', 'One year', 'Ten years']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Can, must, need</h3>
    <p><b>можно</b> = it is possible / may I, <b>нужно</b> and <b>надо</b> = it is necessary. The person goes in the dative: <b>Мне нужно отправить посылку.</b> <b>Где можно обменять деньги?</b></p>
    <h3>Commands</h3>
    <p>The imperative ends in <b>-и</b> or <b>-й</b> for <b>ты</b>, and adds <b>-те</b> for <b>вы</b>: <b>напиши / напишите</b>, <b>подожди / подождите</b>, <b>открой / откройте</b>.</p>
    <h3>In three days: через</h3>
    <p><b>через</b> + a time = “in” (from now): <b>через три дня</b>, <b>через час</b>.</p>`, [
    L('At the bank', [
      ['банк', 'bank'],
      ['деньги', 'money'],
      ['банковский счёт', 'bank account', 'account'],
      ['банкомат', 'cash machine', 'ATM', 'cashpoint'],
      ['карточка', 'card (bank card)', 'card', 'bank card'],
      ['обменять', 'to exchange (money)', 'to exchange', 'to change'],
      ['курс', 'exchange rate', 'rate'],
    ], [
      ['Где ближайший банкомат?', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the nearest cashpoint?'],
      ['Я хочу открыть счёт.', 'I want to open an account.', 'I would like to open an account.', 'I want to open a bank account.'],
      ['Я потерял карточку.', 'I lost my card.', 'I have lost my card.', '~Я потеряла карточку.'],
      ['Где можно обменять деньги?', 'Where can I exchange money?', 'Where can I change money?', 'Where can you exchange money?'],
      ['Какой сегодня курс евро?', 'What is the euro exchange rate today?', 'What is the exchange rate for the euro today?'],
      ['Банк работает до шести.', 'The bank is open until six.', 'The bank works until six.'],
    ]),
    L('At the post office', [
      ['почта', 'post office / mail', 'post office', 'mail', 'post'],
      ['посылка', 'parcel', 'package'],
      ['марка', 'stamp'],
      ['отправить', 'to send'],
      ['адрес', 'address'],
      ['конверт', 'envelope'],
    ], [
      ['Мне нужно отправить посылку.', 'I need to send a parcel.', 'I need to send a package.', 'I have to send a parcel.', 'I have to send a package.'],
      ['Одну марку в Германию, пожалуйста.', 'One stamp for Germany, please.', 'A stamp for Germany, please.', 'One stamp to Germany, please.'],
      ['Какой у тебя адрес?', 'What is your address?'],
      ['Почта закрыта в воскресенье.', 'The post office is closed on Sunday.', 'The post office is closed on Sundays.'],
      ['Напиши адрес на конверте.', 'Write the address on the envelope.', 'Write down the address on the envelope.'],
      ['Посылка придёт через три дня.', 'The parcel will arrive in three days.', 'The package will arrive in three days.', 'The parcel arrives in three days.'],
    ]),
    L('Repairs', [
      ['починить', 'to fix', 'to repair'],
      ['сломанный', 'broken'],
      ['мастер', 'repairman', 'handyman', 'technician'],
      ['телефон', 'phone', 'telephone'],
      ['парикмахерская', 'hairdresser\'s', 'hairdresser', 'barber\'s', 'barber', 'salon'],
      ['гарантия', 'warranty', 'guarantee'],
    ], [
      ['Мой телефон сломался.', 'My phone is broken.', 'My phone broke.', 'My phone has broken.'],
      ['Вы можете починить машину?', 'Can you fix the car?', 'Can you repair the car?'],
      ['Мастер придёт завтра.', 'The repairman will come tomorrow.', 'The repairman is coming tomorrow.', 'The handyman is coming tomorrow.', 'The technician is coming tomorrow.'],
      ['Лифт не работает.', 'The lift is out of order.', 'The elevator is out of order.', 'The lift is not working.', 'The elevator is not working.', 'The lift does not work.', 'The elevator does not work.'],
      ['Я иду в парикмахерскую.', 'I am going to the hairdresser\'s.', 'I am going to the hairdresser.', 'I am going to the barber\'s.', 'I am going to the barber.'],
      ['На телефон гарантия два года.', 'The phone has a two-year warranty.', 'There is a two-year warranty on the phone.', 'The phone has a two-year guarantee.'],
    ]),
  ], { title: 'Потерянная карточка', lines: [
    ['Марк', 'Здравствуйте. Я потерял карточку.', 'Hello. I have lost my card.'],
    ['Сотрудница', 'Когда вы её потеряли?', 'When did you lose it?'],
    ['Марк', 'Вчера, я думаю. Она была в кошельке.', 'Yesterday, I think. It was in my wallet.'],
    ['Сотрудница', 'Я заблокировала старую карточку. Новая придёт по почте через пять дней.', 'I have blocked the old card. The new one will arrive by post in five days.'],
    ['Марк', 'Через пять дней? А как мне заплатить за обед?', 'In five days? And how do I pay for lunch?'],
    ['Сотрудница', 'Здесь есть банкомат, но вам нужна карточка…', 'There is a cash machine here, but you need a card…'],
  ], q: [['What did Mark lose?', ['His bank card', 'His phone', 'His passport']], ['How will the new card arrive?', ['By post in five days', 'Tomorrow at the bank', 'By email']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>How much: the genitive</h3>
    <p>After words of quantity the noun goes into the genitive: <b>килограмм помидоров</b>, <b>литр молока</b>, <b>немного соли</b>, <b>десять яиц</b>, <b>без сахара</b>.</p>
    <h3>Recipes use the imperative</h3>
    <p>Recipes speak to <b>вы</b>: <b>нарежьте</b> (chop), <b>добавьте</b> (add), <b>смешайте</b> (mix), <b>налейте</b> (pour), <b>поставьте</b> (put).</p>
    <h3>With: the instrumental</h3>
    <p>For a tool, use the instrumental without a preposition: <b>едят ложкой</b> (with a spoon), <b>режут ножом</b> (with a knife).</p>`, [
    L('At the market', [
      ['рынок', 'market'],
      ['килограмм', 'kilogram', 'kilo'],
      ['помидор', 'tomato'],
      ['картошка', 'potatoes', 'potato'],
      ['лук', 'onion'],
      ['яйцо', 'egg'],
      ['литр', 'litre', 'liter'],
    ], [
      ['По субботам мы ходим на рынок.', 'On Saturdays we go to the market.', 'We go to the market on Saturdays.'],
      ['Килограмм помидоров, пожалуйста.', 'A kilo of tomatoes, please.', 'One kilo of tomatoes, please.', 'A kilogram of tomatoes, please.', 'One kilogram of tomatoes, please.'],
      ['Сколько стоит картошка?', 'How much are the potatoes?', 'How much do the potatoes cost?', 'How much is the potato?', 'How much does the potato cost?'],
      ['Нам нужно десять яиц.', 'We need ten eggs.'],
      ['Купи литр молока.', 'Buy a litre of milk.', 'Buy a liter of milk.'],
      ['Этот лук свежий.', 'This onion is fresh.'],
    ]),
    L('A recipe', [
      ['рецепт', 'recipe'],
      ['соль', 'salt'],
      ['сахар', 'sugar'],
      ['масло', 'oil / butter', 'oil', 'butter'],
      ['мука', 'flour'],
      ['резать', 'to cut', 'to chop', 'to slice'],
      ['добавить', 'to add'],
    ], [
      ['Это бабушкин рецепт.', 'This is grandma\'s recipe.', 'This is grandmother\'s recipe.', 'This is my grandmother\'s recipe.'],
      ['Нарежьте лук.', 'Chop the onion.', 'Cut the onion.', 'Slice the onion.'],
      ['Добавьте немного соли.', 'Add a little salt.', 'Add some salt.', 'Add a bit of salt.'],
      ['Я пью кофе без сахара.', 'I drink coffee without sugar.', 'I drink my coffee without sugar.'],
      ['Смешайте муку и яйца.', 'Mix the flour and the eggs.', 'Mix flour and eggs.', 'Mix the flour and eggs.'],
      ['Налейте масло в кастрюлю.', 'Pour the oil into the pot.', 'Pour oil into the pot.', 'Pour the oil into the pan.'],
    ]),
    L('In the kitchen', [
      ['тарелка', 'plate'],
      ['нож', 'knife'],
      ['вилка', 'fork'],
      ['ложка', 'spoon'],
      ['стакан', 'glass'],
      ['духовка', 'oven'],
      ['кастрюля', 'pot', 'pan', 'saucepan'],
    ], [
      ['Поставь тарелки на стол.', 'Put the plates on the table.', 'Set the plates on the table.'],
      ['Мне нужны нож и вилка.', 'I need a knife and a fork.', 'I need a knife and fork.'],
      ['Можно ещё один стакан?', 'Could I have another glass?', 'Can I have another glass?', 'Can I have one more glass?'],
      ['Пирог в духовке.', 'The pie is in the oven.', 'The cake is in the oven.'],
      ['Суп едят ложкой.', 'Soup is eaten with a spoon.', 'You eat soup with a spoon.', 'People eat soup with a spoon.'],
      ['Кастрюля горячая.', 'The pot is hot.', 'The pan is hot.'],
    ]),
  ], { title: 'Бабушкин пирог', lines: [
    ['Аня', 'Бабушка, как ты готовишь свой пирог?', 'Grandma, how do you make your pie?'],
    ['Бабушка', 'Нужны мука, четыре яйца, сахар и немного масла.', 'You need flour, four eggs, sugar and a little butter.'],
    ['Аня', 'Сколько сахара?', 'How much sugar?'],
    ['Бабушка', 'Один стакан. Смешай яйца и сахар, потом добавь муку.', 'One glass. Mix the eggs and sugar, then add the flour.'],
    ['Аня', 'А сколько он печётся в духовке?', 'And how long does it bake in the oven?'],
    ['Бабушка', 'Сорок минут. И не открывай духовку!', 'Forty minutes. And do not open the oven!'],
  ], q: [['How many eggs are in the pie?', ['Four', 'Two', 'Ten']], ['How long does it bake?', ['Forty minutes', 'Ten minutes', 'Two hours']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Я думаю, что …</h3>
    <p>“I think (that)” is <b>я думаю, что</b> + a full sentence, always with a comma: <b>Я думаю, что это хорошая идея.</b> Agreeing: <b>я согласен</b> (m.) / <b>согласна</b> (f.).</p>
    <h3>Liking with нравиться</h3>
    <p><b>Мне нравится</b> = I like (literally “it pleases me”). The thing liked is the subject: <b>Мне нравится этот город</b>, <b>Мне нравятся эти туфли</b>.</p>
    <h3>Because, if, although</h3>
    <p><b>потому что</b> and <b>так как</b> = because, <b>если</b> = if, <b>хотя</b> = although, <b>поэтому</b> = so, that is why. <b>Почему?</b> = Why?</p>`, [
    L('Emotions', [
      ['грустный', 'sad'],
      ['злиться', 'to be angry', 'to be mad'],
      ['устать', 'to get tired', 'to be tired'],
      ['волноваться', 'to be nervous (to worry)', 'to be nervous', 'to worry'],
      ['рад', 'glad', 'happy'],
      ['скучный', 'boring'],
      ['удивлённый', 'surprised'],
    ], [
      ['Почему ты грустный?', 'Why are you sad?', 'How come you are sad?', '~Почему ты грустная?'],
      ['Я устала после работы.', 'I am tired after work.', 'After work I am tired.', '~Я устал после работы.'],
      ['Он злится на меня.', 'He is angry with me.', 'He is mad at me.', 'He is angry at me.'],
      ['Я немного волнуюсь перед экзаменом.', 'I am a little nervous before the exam.', 'I am a bit nervous before the exam.'],
      ['Я рад тебя видеть.', 'I am glad to see you.', 'I am happy to see you.', 'Glad to see you.', '~Я рада тебя видеть.'],
      ['Этот фильм скучный.', 'This film is boring.', 'This movie is boring.'],
    ]),
    L('Opinions', [
      ['думать', 'to think'],
      ['согласен', 'agreed (I agree)', 'agreed', 'agree'],
      ['нравиться', 'to like (to please)', 'to like', 'to please'],
      ['мнение', 'opinion'],
      ['идея', 'idea'],
      ['может быть', 'maybe', 'perhaps'],
    ], [
      ['Я думаю, что это хорошая идея.', 'I think that is a good idea.', 'I think it is a good idea.', 'I think that it is a good idea.'],
      ['Я с тобой согласен.', 'I agree with you.', 'I am in agreement with you.', '=Я согласен с тобой.', '~Я с тобой согласна.', '~Я согласна с тобой.'],
      ['Я не согласна.', 'I do not agree.', 'I disagree.', '~Я не согласен.'],
      ['Мне нравится этот город.', 'I like this city.', 'I like this town.', '=Этот город мне нравится.'],
      ['Какое твоё мнение?', 'What is your opinion?', 'What do you think?'],
      ['Может быть, ты прав.', 'Maybe you are right.', 'Perhaps you are right.'],
    ]),
    L('Reasons', [
      ['почему', 'why'],
      ['потому что', 'because'],
      ['так как', 'since (because)', 'since', 'as', 'because'],
      ['если', 'if'],
      ['хотя', 'although', 'even though'],
      ['поэтому', 'so (that is why)', 'so', 'therefore', 'that is why'],
    ], [
      ['Почему ты учишь русский?', 'Why are you learning Russian?', 'Why do you learn Russian?', 'Why do you study Russian?', 'Why are you studying Russian?'],
      ['Я учу русский, потому что люблю Москву.', 'I am learning Russian because I love Moscow.', 'I learn Russian because I love Moscow.', 'I am learning Russian because I like Moscow.'],
      ['Я остаюсь дома, так как я болен.', 'I am staying at home because I am ill.', 'I am staying home because I am sick.', 'I am staying at home because I am sick.', 'I am staying home because I am ill.', 'I am staying at home since I am ill.', '~Я остаюсь дома, так как я больна.'],
      ['Если будет дождь, мы пойдём в кино.', 'If it rains, we will go to the cinema.', 'If it rains, we will go to the movies.', 'If it rains, we go to the cinema.', 'If it rains, we go to the movies.'],
      ['Хотя холодно, я иду гулять.', 'Although it is cold, I am going for a walk.', 'Even though it is cold, I am going for a walk.', 'Although it is cold, I go for a walk.'],
      ['Уже поздно, поэтому я иду домой.', 'It is already late, so I am going home.', 'It is late, so I am going home.', 'It is already late, so I go home.'],
    ]),
  ], { title: 'Скучный фильм', lines: [
    ['Мила', 'Как тебе фильм?', 'How did you like the film?'],
    ['Денис', 'Честно говоря, я думаю, что он скучный.', 'To be honest, I think it is boring.'],
    ['Мила', 'Я не согласна! Мне он очень понравился.', 'I do not agree! I liked it a lot.'],
    ['Денис', 'Может быть, но я устал после работы.', 'Maybe, but I was tired after work.'],
    ['Мила', 'Поэтому ты спал в кино!', 'That is why you slept in the cinema!'],
    ['Денис', 'Я не спал, я просто думал…', 'I was not sleeping, I was just thinking…'],
  ], q: [['What does Denis think of the film?', ['It is boring', 'It is interesting', 'It is too short']], ['Why was Denis tired?', ['He had worked all day', 'He was ill', 'He had run a race']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>Faster, more interesting</h3>
    <p>Most comparatives end in <b>-ее</b> and never change: <b>быстрый → быстрее</b>, <b>интересный → интереснее</b>. Common irregular ones: <b>большой → больше</b>, <b>маленький → меньше</b>, <b>хороший → лучше</b>, <b>плохой → хуже</b>, <b>дешёвый → дешевле</b>, <b>тихий → тише</b>, <b>старше</b>, <b>младше</b>.</p>
    <h3>Than: чем or the genitive</h3>
    <p><b>чем</b> after a comma: <b>Поезд быстрее, чем автобус.</b> Or the genitive with no word for “than”: <b>Брат старше меня.</b></p>
    <h3>The most</h3>
    <p><b>самый</b> + adjective, both agreeing: <b>самый большой город</b>, <b>самое красивое время</b>. <b>лучший</b> = the best.</p>`, [
    L('More and less', [
      ['больше', 'bigger / more', 'bigger', 'more', 'larger'],
      ['меньше', 'smaller / less', 'smaller', 'less', 'fewer'],
      ['лучше', 'better'],
      ['хуже', 'worse'],
      ['старше', 'older'],
      ['младше', 'younger'],
      ['чем', 'than'],
    ], [
      ['Москва больше, чем Петербург.', 'Moscow is bigger than Petersburg.', 'Moscow is bigger than St Petersburg.', 'Moscow is larger than Petersburg.'],
      ['Мой брат старше меня.', 'My brother is older than me.', 'My brother is older than I am.'],
      ['Этот кофе лучше.', 'This coffee is better.'],
      ['Сегодня погода хуже, чем вчера.', 'Today the weather is worse than yesterday.', 'The weather is worse today than yesterday.'],
      ['Моя сестра младше.', 'My sister is younger.'],
      ['Эта квартира меньше, но дешевле.', 'This apartment is smaller, but cheaper.', 'This flat is smaller, but cheaper.', 'This apartment is smaller but cheaper.', 'This flat is smaller but cheaper.'],
    ]),
    L('The best', [
      ['самый', 'the most', 'most'],
      ['лучший', 'the best', 'best'],
      ['плохой', 'bad'],
      ['быстрый', 'fast', 'quick'],
      ['медленный', 'slow'],
      ['интересный', 'interesting'],
    ], [
      ['Это лучший ресторан в городе.', 'This is the best restaurant in town.', 'This is the best restaurant in the city.'],
      ['Какой самый большой город в России?', 'What is the biggest city in Russia?', 'Which is the biggest city in Russia?', 'What is the largest city in Russia?', 'Which is the largest city in Russia?'],
      ['Весна — самое красивое время года.', 'Spring is the most beautiful season.', 'Spring is the most beautiful time of year.', 'Spring is the most beautiful time of the year.', 'Spring is the nicest season.'],
      ['Поезд быстрее, чем автобус.', 'The train is faster than the bus.', 'The train is quicker than the bus.'],
      ['Сегодня интернет очень медленный.', 'The internet is very slow today.', 'Today the internet is very slow.'],
      ['Эта книга интереснее.', 'This book is more interesting.'],
    ]),
    L('Describing places', [
      ['тихий', 'quiet / calm', 'quiet', 'calm', 'peaceful'],
      ['шумный', 'noisy', 'loud'],
      ['чистый', 'clean'],
      ['грязный', 'dirty'],
      ['современный', 'modern'],
      ['центр', 'centre (of town)', 'centre', 'center', 'city centre', 'downtown'],
    ], [
      ['В деревне тише, чем в городе.', 'It is quieter in the village than in the city.', 'The village is quieter than the city.', 'It is quieter in the countryside than in the city.'],
      ['В центре шумно ночью.', 'It is noisy in the centre at night.', 'It is noisy in the center at night.', 'The centre is noisy at night.', 'The center is noisy at night.', 'Downtown is noisy at night.'],
      ['Улицы чистые.', 'The streets are clean.'],
      ['Река грязная.', 'The river is dirty.'],
      ['Этот район современный.', 'This district is modern.', 'This area is modern.', 'This neighbourhood is modern.', 'This neighborhood is modern.'],
      ['Мы живём недалеко от центра.', 'We live not far from the centre.', 'We live not far from the center.', 'We live near the centre.', 'We live near the center.', 'We live close to the centre.', 'We live close to the center.'],
    ]),
  ], { title: 'Москва или Казань?', lines: [
    ['Саша', 'Где лучше жить: в Москве или в Казани?', 'Where is it better to live: in Moscow or in Kazan?'],
    ['Вика', 'Москва больше, и там больше работы.', 'Moscow is bigger and there is more work there.'],
    ['Саша', 'Но Казань тише и чище.', 'But Kazan is quieter and cleaner.'],
    ['Вика', 'Правда. И квартиры дешевле.', 'True. And the flats are cheaper.'],
    ['Саша', 'Значит, Казань — лучший выбор!', 'So Kazan is the best choice!'],
    ['Вика', 'Если ты не любишь шумные ночи…', 'If you do not like noisy nights…'],
  ], q: [['What is Moscow better for?', ['Work', 'Peace and quiet', 'Cheap flats']], ['What does Sasha choose?', ['Kazan', 'Moscow', 'A village']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Must and should: должен</h3>
    <p><b>должен</b> (m.), <b>должна</b> (f.), <b>должны</b> (pl.) + infinitive: <b>Мы должны беречь природу</b> = We must protect nature.</p>
    <h3>Around and through: по</h3>
    <p><b>по</b> + dative means moving around a place: <b>гулять по лесу</b> (walk in the forest), <b>по городу</b> (around the city).</p>
    <h3>Don’t: не + imperfective</h3>
    <p>A negative command uses the imperfective verb: <b>Не бросай мусор!</b> = Don’t throw rubbish! <b>Не открывай!</b> = Don’t open it!</p>`, [
    L('Animals', [
      ['собака', 'dog'],
      ['кошка', 'cat'],
      ['лошадь', 'horse'],
      ['корова', 'cow'],
      ['птица', 'bird'],
      ['животное', 'animal'],
      ['овца', 'sheep'],
    ], [
      ['У нас есть собака и две кошки.', 'We have a dog and two cats.', 'We have got a dog and two cats.'],
      ['У дедушки есть лошади и коровы.', 'Grandpa has horses and cows.', 'Grandfather has horses and cows.', 'My grandfather has horses and cows.', 'My grandpa has horses and cows.'],
      ['Утром поют птицы.', 'Birds sing in the morning.', 'The birds sing in the morning.', 'In the morning the birds sing.', 'The birds are singing in the morning.'],
      ['Какое твоё любимое животное?', 'What is your favourite animal?', 'What is your favorite animal?', 'Which is your favourite animal?', 'Which is your favorite animal?'],
      ['Овцы на холме.', 'The sheep are on the hill.'],
      ['Собака спит перед домом.', 'The dog is sleeping in front of the house.', 'The dog sleeps in front of the house.'],
    ]),
    L('Landscapes', [
      ['лес', 'forest', 'woods'],
      ['река', 'river'],
      ['озеро', 'lake'],
      ['деревня', 'village / countryside', 'village', 'countryside', 'country'],
      ['поле', 'field'],
      ['холм', 'hill'],
      ['дерево', 'tree'],
    ], [
      ['Мы гуляем по лесу.', 'We walk in the forest.', 'We are walking in the forest.', 'We walk in the woods.', 'We are walking in the woods.', 'We walk through the forest.'],
      ['Волга — длинная река.', 'The Volga is a long river.'],
      ['Мы купаемся в озере.', 'We swim in the lake.', 'We are swimming in the lake.', 'We bathe in the lake.'],
      ['Моя бабушка живёт в деревне.', 'My grandmother lives in a village.', 'My grandmother lives in the village.', 'My grandmother lives in the countryside.', 'My grandma lives in the countryside.', 'My grandma lives in a village.', 'My grandmother lives in the country.'],
      ['За домом большое поле.', 'Behind the house there is a big field.', 'There is a big field behind the house.', 'Behind the house is a big field.'],
      ['Это дерево очень старое.', 'This tree is very old.', 'This tree is really old.'],
    ]),
    L('The environment', [
      ['природа', 'nature'],
      ['воздух', 'air'],
      ['мусор', 'rubbish / trash', 'rubbish', 'trash', 'garbage', 'litter'],
      ['перерабатывать', 'to recycle'],
      ['загрязнение', 'pollution'],
      ['беречь', 'to protect / look after', 'to protect', 'to look after', 'to take care of'],
      ['климат', 'climate'],
    ], [
      ['Мы должны беречь природу.', 'We must protect nature.', 'We should protect nature.', 'We need to protect nature.', 'We must look after nature.', 'We should look after nature.'],
      ['Воздух в городе грязный.', 'The air in the city is dirty.', 'The air in the city is polluted.', 'The air in the town is dirty.'],
      ['Не бросай мусор на улице.', 'Do not throw rubbish on the street.', 'Do not throw trash on the street.', 'Do not throw garbage on the street.', 'Do not throw litter on the street.', 'Do not drop litter in the street.'],
      ['Мы перерабатываем бумагу и стекло.', 'We recycle paper and glass.', 'We are recycling paper and glass.'],
      ['Загрязнение — большая проблема.', 'Pollution is a big problem.', 'Pollution is a major problem.', 'Pollution is a large problem.'],
      ['Климат меняется.', 'The climate is changing.'],
    ]),
  ], { title: 'Выходные в деревне', lines: [
    ['Петя', 'В эти выходные мы едем к бабушке в деревню.', 'This weekend we are going to grandma\'s in the village.'],
    ['Таня', 'Здорово! У неё ещё есть коровы?', 'Great! Does she still have cows?'],
    ['Петя', 'Есть две коровы, лошадь и много кошек.', 'She has two cows, a horse and lots of cats.'],
    ['Таня', 'Мы можем гулять по лесу до озера.', 'We can walk through the forest to the lake.'],
    ['Петя', 'Да, там воздух намного чище, чем в городе.', 'Yes, the air there is much cleaner than in the city.'],
    ['Таня', 'Только бы не было дождя!', 'As long as it does not rain!'],
  ], q: [['Where are they going?', ['To grandma\'s in the village', 'To the sea', 'To a hotel in the city']], ['What does grandma have?', ['Two cows, a horse and cats', 'Only a dog', 'Sheep and birds']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>To me, to you: the dative</h3>
    <p>Verbs of giving, sending and calling take the person in the dative: <b>Позвони мне</b> (call me), <b>Я отправил тебе сообщение</b> (I sent you a message). Dative pronouns: <b>мне, тебе, ему, ей, нам, вам, им</b>.</p>
    <h3>There isn’t: нет</h3>
    <p><b>нет</b> + genitive means “there is no”: <b>Здесь нет интернета</b>, <b>У меня нет зарядки</b>.</p>
    <h3>Borrowed words</h3>
    <p>Many technology words come from English: <b>интернет</b>, <b>сайт</b>, <b>компьютер</b>. Some are not declined at all, such as <b>резюме</b> and <b>кафе</b>.</p>`, [
    L('The phone', [
      ['позвонить', 'to call', 'to phone', 'to ring'],
      ['сообщение', 'message', 'text'],
      ['номер', 'number'],
      ['мобильный', 'mobile phone', 'mobile', 'cell phone', 'cellphone'],
      ['зарядка', 'charger'],
      ['батарея', 'battery'],
    ], [
      ['Позвони мне вечером.', 'Call me in the evening.', 'Call me tonight.', 'Call me this evening.', 'Phone me in the evening.', 'Ring me in the evening.'],
      ['Я отправил тебе сообщение.', 'I sent you a message.', 'I sent you a text.', 'I have sent you a message.', '~Я отправила тебе сообщение.'],
      ['Какой у тебя номер телефона?', 'What is your phone number?', 'What is your telephone number?'],
      ['У меня села батарея.', 'My battery is dead.', 'My battery is flat.', 'My battery has died.', 'My battery ran out.'],
      ['У тебя есть зарядка?', 'Do you have a charger?', 'Have you got a charger?'],
      ['Я потерял мобильный.', 'I lost my mobile.', 'I lost my phone.', 'I lost my cell phone.', 'I lost my mobile phone.', 'I have lost my phone.', '~Я потеряла мобильный.'],
    ]),
    L('The internet', [
      ['интернет', 'internet'],
      ['пароль', 'password'],
      ['электронная почта', 'email', 'e-mail'],
      ['сайт', 'website', 'site'],
      ['приложение', 'app', 'application'],
      ['скачать', 'to download'],
    ], [
      ['Какой пароль от интернета?', 'What is the password for the internet?', 'What is the internet password?'],
      ['Напиши мне по электронной почте.', 'Write to me by email.', 'Write to me by e-mail.', 'Email me.', 'Send me an email.'],
      ['Я покупаю билеты на сайте.', 'I buy tickets on the website.', 'I buy tickets through the website.', 'I buy tickets via the website.'],
      ['Скачай это приложение.', 'Download this app.', 'Download this application.'],
      ['Здесь нет интернета.', 'There is no internet here.', 'There is no internet connection here.', 'There is not any internet here.'],
      ['Я забыл пароль.', 'I forgot my password.', 'I forgot the password.', 'I have forgotten my password.', '~Я забыла пароль.'],
    ]),
    L('The news', [
      ['новости', 'news'],
      ['газета', 'newspaper'],
      ['телевизор', 'television (set)', 'television', 'TV'],
      ['статья', 'article'],
      ['передача', 'programme (show)', 'programme', 'program', 'show'],
      ['журналист', 'journalist', 'reporter'],
    ], [
      ['Я смотрю новости каждый вечер.', 'I watch the news every evening.', 'I watch the news every night.'],
      ['Папа читает газету за завтраком.', 'Dad reads the newspaper at breakfast.', 'Dad reads the newspaper over breakfast.', 'Dad is reading the newspaper at breakfast.'],
      ['Что сегодня по телевизору?', 'What is on TV today?', 'What is on television today?'],
      ['Я прочитал интересную статью.', 'I read an interesting article.', 'I have read an interesting article.', '~Я прочитала интересную статью.'],
      ['Эта передача смешная.', 'This show is funny.', 'This programme is funny.', 'This program is funny.'],
      ['Её сестра журналистка.', 'Her sister is a journalist.', 'Her sister is a reporter.'],
    ]),
  ], { title: 'Без интернета', lines: [
    ['Лена', 'Папа, нет интернета!', 'Dad, there is no internet!'],
    ['Папа', 'Я знаю. Мастер придёт завтра.', 'I know. The repairman is coming tomorrow.'],
    ['Лена', 'Завтра? А что мне делать сегодня вечером?', 'Tomorrow? And what am I supposed to do tonight?'],
    ['Папа', 'Можешь почитать газету. Или книгу.', 'You can read the newspaper. Or a book.'],
    ['Лена', 'Газету? Это как интернет на бумаге!', 'A newspaper? That is like the internet on paper!'],
    ['Папа', 'Точно. И батарея никогда не садится.', 'Exactly. And the battery never goes flat.'],
  ], q: [['What is the problem?', ['There is no internet', 'The phone is lost', 'The TV is broken']], ['When is the repairman coming?', ['Tomorrow', 'Tonight', 'Next week']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Telling your story</h3>
    <p><b>Я родился</b> (a man) / <b>я родилась</b> (a woman) <b>в …</b> = I was born in … <b>Когда я был маленьким / была маленькой</b> = When I was little (instrumental).</p>
    <h3>Used to: раньше</h3>
    <p>Russian uses the imperfective past for habits, often with <b>раньше</b>: <b>Раньше я курил</b> = I used to smoke. <b>теперь</b> = now (as opposed to before).</p>
    <h3>Getting married</h3>
    <p>A woman <b>выходит замуж за</b> + accusative (<b>вышла замуж за Ивана</b>); a man <b>женится на</b> + prepositional (<b>женился на Анне</b>).</p>`, [
    L('Childhood', [
      ['детство', 'childhood'],
      ['родиться', 'to be born'],
      ['вырасти', 'to grow up'],
      ['школа', 'school'],
      ['игрушка', 'toy'],
      ['помнить', 'to remember'],
    ], [
      ['Я родился в Казани.', 'I was born in Kazan.', '~Я родилась в Казани.'],
      ['Я выросла в деревне.', 'I grew up in a village.', 'I grew up in the countryside.', 'I grew up in the country.', '~Я вырос в деревне.'],
      ['Когда я был маленьким, я любил футбол.', 'When I was little, I loved football.', 'When I was small, I loved football.', 'When I was little, I liked football.', 'When I was a child, I loved football.', '~Когда я была маленькой, я любила футбол.'],
      ['Ты помнишь нашу школу?', 'Do you remember our school?', 'Do you recall our school?'],
      ['У меня было много игрушек.', 'I had a lot of toys.', 'I had many toys.', 'I had lots of toys.'],
      ['У меня было счастливое детство.', 'I had a happy childhood.', 'My childhood was happy.'],
    ]),
    L('Big events', [
      ['свадьба', 'wedding'],
      ['выйти замуж', 'to get married (of a woman)', 'to get married', 'to marry'],
      ['жениться', 'to get married (of a man)', 'to get married', 'to marry'],
      ['переехать', 'to move (house)', 'to move'],
      ['окончить', 'to graduate (from)', 'to graduate', 'to finish'],
      ['день рождения', 'birthday'],
    ], [
      ['Она вышла замуж в прошлом году.', 'She got married last year.', 'She married last year.', 'Last year she got married.'],
      ['Он женился на Анне.', 'He married Anna.', 'He married Anne.'],
      ['Свадьба была в июне.', 'The wedding was in June.', 'The wedding took place in June.'],
      ['Мы переехали в Москву.', 'We moved to Moscow.', 'We have moved to Moscow.'],
      ['Он окончил университет прошлым летом.', 'He graduated from university last summer.', 'He finished university last summer.', 'He graduated last summer.'],
      ['Завтра у меня день рождения.', 'Tomorrow is my birthday.', 'It is my birthday tomorrow.'],
    ]),
    L('Then and now', [
      ['раньше', 'before (used to)', 'before', 'earlier', 'used to', 'in the past'],
      ['измениться', 'to change'],
      ['жизнь', 'life'],
      ['воспоминание', 'memory'],
      ['прошлое', 'the past', 'past'],
      ['назад', 'ago / back', 'ago', 'back'],
    ], [
      ['Раньше я курил, а теперь не курю.', 'I used to smoke, but now I do not smoke.', 'I used to smoke, but now I do not.', 'I used to smoke, and now I do not smoke.', '~Раньше я курила, а теперь не курю.'],
      ['Город сильно изменился.', 'The city has changed a lot.', 'The town has changed a lot.', 'The city changed a lot.'],
      ['Жизнь была труднее.', 'Life was harder.', 'Life was more difficult.'],
      ['Это хорошее воспоминание.', 'That is a good memory.', 'That is a nice memory.', 'This is a good memory.', 'It is a good memory.'],
      ['Десять лет назад я жил в Германии.', 'Ten years ago I lived in Germany.', 'I lived in Germany ten years ago.', '~Десять лет назад я жила в Германии.'],
      ['Я не думаю о прошлом.', 'I do not think about the past.'],
    ]),
  ], { title: 'Старая фотография', lines: [
    ['Внучка', 'Дедушка, кто это на фотографии?', 'Grandpa, who is this in the photo?'],
    ['Дедушка', 'Это я. Мне было десять лет.', 'That is me. I was ten years old.'],
    ['Внучка', 'Где ты вырос?', 'Where did you grow up?'],
    ['Дедушка', 'В деревне под Тверью. У нас не было ни телевизора, ни телефона.', 'In a village near Tver. We had no television and no phone.'],
    ['Внучка', 'А что вы делали вечером?', 'And what did you do in the evening?'],
    ['Дедушка', 'Разговаривали, пели и слушали радио. Жизнь была труднее, но хорошая.', 'We talked, sang and listened to the radio. Life was harder, but good.'],
  ], q: [['Where did grandpa grow up?', ['In a village near Tver', 'In Moscow', 'In Germany']], ['What did they not have?', ['Television and a phone', 'A radio', 'A house']]] }),
);

Object.assign(C.gloss, {
  // unit 11
  'у': 'at / by — у меня = I have', 'меня': 'me', 'болит': 'hurts', 'болят': 'hurt (plural)', 'ноги': 'legs / feet', 'неё': 'her',
  'голубые': 'blue (light blue, plural)', 'глаза': 'eyes', 'тебя': 'you (object)', 'мою': 'I wash', 'руки': 'hands', 'болен': 'ill (m.)',
  'мне': 'to me / me', 'нужен': 'needed (m.) — мне нужен = I need', 'рядом': 'next to / nearby', 'с': 'with / from', 'больницей': 'hospital (with the …)',
  'принимайте': 'take (polite command)', 'это': 'this / it', 'раза': 'times', 'в': 'in / at / to', 'день': 'day', 'и': 'and', 'ем': 'I eat',
  'каждый': 'every', 'занимаюсь': 'I do (занимаюсь спортом = I exercise)', 'спортом': 'sport (do …)', 'неделю': 'week (a …)', 'как': 'how / like',
  'ты': 'you', 'себя': 'oneself', 'чувствуешь': 'you feel', 'чувствую': 'I feel', 'полезна': 'good for you / useful (f.)', 'для': 'for',
  'здоровья': 'health (for …)', 'не': 'not', 'курю': 'I smoke',
  // unit 12
  'отправляется': 'departs / leaves', 'со': 'from (off)', 'второй': 'second (f.)', 'платформы': 'platform (from the …)', 'когда': 'when',
  'пять': 'five', 'часов': 'o\'clock / hours', 'рейс': 'flight', 'задерживается': 'is delayed', 'до': 'to / until / before', 'казани': 'Kazan (to …)',
  'все': 'all / everyone', 'туда': 'there (to)', 'обратно': 'back', 'пассажиры': 'passengers', 'выходят': 'are getting off / go out', 'на': 'on / at / for', 'имя': 'name', 'петров': 'Petrov (a surname)',
  'хотел': 'wanted (m.) — хотел бы = would like', 'бы': 'would (conditional)', 'номер': 'hotel room / number', 'две': 'two (f.)', 'ночи': 'nights',
  'третьем': 'third (on the …)', 'этаже': 'floor (on the …)', 'ресепшеном': 'reception (next to …)', 'включён': 'included', 'нужно': 'necessary — мне нужно = I need',
  'ещё': 'more / still / another', 'одно': 'one (n.)', 'длится': 'lasts', 'три': 'three', 'часа': 'hours', 'нужна': 'needed (f.)', 'мы': 'we',
  'ждём': 'we wait / are waiting', 'границе': 'border (at the …)', 'есть': 'there is / have', 'города': 'city (of the …)', 'летом': 'in summer',
  'здесь': 'here', 'много': 'many / a lot', 'туристов': 'tourists (of …)', 'хотим': 'we want', 'посмотреть': 'to see / to look at', 'достопримечательности': 'sights',
  // unit 13
  'строгий': 'strict', 'совещание': 'meeting', 'начинается': 'begins / starts', 'десять': 'ten', 'маленькой': 'small (in a … f.)', 'компании': 'company (in a …)',
  'зарплата': 'salary', 'небольшая': 'small / not big (f.)', 'компьютере': 'computer (on the …)', 'задач': 'tasks (of …)', 'ищу': 'I look for',
  'работу': 'work / job (object form)', 'видел': 'saw (m.)', 'объявление': 'ad', 'интернете': 'internet (on the …)', 'вас': 'you (polite)',
  'опыт': 'experience', 'собеседование': 'job interview', 'отправил': 'sent (m.)', 'резюме': 'CV', 'безработный': 'unemployed',
  'ночную': 'night (f., object form)', 'смену': 'shift (object form)', 'обеденный': 'lunch (adjective)', 'перерыв': 'break', 'двенадцать': 'twelve',
  'сверхурочно': 'overtime', 'пенсии': 'retirement (in …)', 'выходной': 'day off', 'клиент': 'client', 'ждёт': 'is waiting / waits', 'офисе': 'office (in the …)',
  // unit 14
  'ближайший': 'nearest', 'банкомат': 'cash machine', 'хочу': 'I want', 'открыть': 'to open', 'счёт': 'account / bill', 'потерял': 'lost (m.)',
  'карточку': 'card (object form)', 'можно': 'it is possible / may', 'обменять': 'to exchange', 'деньги': 'money', 'какой': 'which / what (m.)',
  'курс': 'exchange rate', 'евро': 'euro', 'банк': 'bank', 'шести': 'six (until …)', 'отправить': 'to send', 'посылку': 'parcel (object form)',
  'одну': 'one (f., object form)', 'марку': 'stamp (object form)', 'германию': 'Germany (to …)', 'адрес': 'address', 'почта': 'post office',
  'закрыта': 'closed (f.)', 'напиши': 'write (command)', 'конверте': 'envelope (on the …)', 'посылка': 'parcel', 'придёт': 'will arrive / will come',
  'через': 'in / after / through', 'дня': 'days', 'сломался': 'broke (m.)', 'можете': 'you can (polite)', 'починить': 'to fix', 'машину': 'car (object form)',
  'мастер': 'repairman', 'лифт': 'lift', 'иду': 'I go / I am going', 'парикмахерскую': 'hairdresser\'s (to the …)', 'гарантия': 'warranty', 'года': 'years',
  // unit 15
  'по': 'on / around / by', 'субботам': 'Saturdays (on …)', 'ходим': 'we go (regularly)', 'рынок': 'market', 'килограмм': 'kilogram',
  'помидоров': 'tomatoes (of …)', 'картошка': 'potatoes', 'нам': 'to us / us', 'яиц': 'eggs (of …)', 'купи': 'buy (command)', 'литр': 'litre',
  'молока': 'milk (of …)', 'этот': 'this (m.)', 'лук': 'onion', 'свежий': 'fresh', 'бабушкин': 'grandma\'s', 'рецепт': 'recipe',
  'нарежьте': 'chop / slice (polite command)', 'добавьте': 'add (polite command)', 'немного': 'a little', 'соли': 'salt (of …)', 'пью': 'I drink',
  'без': 'without', 'сахара': 'sugar (without …)', 'смешайте': 'mix (polite command)', 'муку': 'flour (object form)', 'яйца': 'eggs',
  'налейте': 'pour (polite command)', 'масло': 'oil / butter', 'кастрюлю': 'pot (into the …)', 'поставь': 'put (command)', 'тарелки': 'plates',
  'стол': 'table', 'нужны': 'needed (plural)', 'нож': 'knife', 'вилка': 'fork', 'один': 'one (m.)', 'стакан': 'glass', 'пирог': 'pie',
  'духовке': 'oven (in the …)', 'суп': 'soup', 'едят': 'they eat / people eat', 'ложкой': 'with a spoon', 'кастрюля': 'pot', 'горячая': 'hot (f.)',
  // unit 16
  'почему': 'why', 'грустный': 'sad', 'устала': 'got tired (f.) — я устала = I am tired', 'после': 'after', 'работы': 'work (after …)',
  'злится': 'is angry', 'волнуюсь': 'I am nervous / I worry', 'перед': 'before / in front of', 'экзаменом': 'exam (before the …)', 'рад': 'glad (m.)',
  'видеть': 'to see', 'фильм': 'film', 'скучный': 'boring', 'думаю': 'I think', 'что': 'that / what', 'хорошая': 'good (f.)', 'идея': 'idea',
  'тобой': 'you (with …)', 'согласен': 'agree (m.)', 'согласна': 'agree (f.)', 'нравится': 'pleases — мне нравится = I like', 'город': 'city',
  'какое': 'what / which (n.)', 'твоё': 'your (n.)', 'мнение': 'opinion', 'может': 'can / may — может быть = maybe', 'быть': 'to be', 'прав': 'right (m.)',
  'учишь': 'you learn / study', 'русский': 'Russian (language)', 'учу': 'I learn / study', 'потому': 'потому что = because', 'люблю': 'I love / like',
  'москву': 'Moscow (object form)', 'остаюсь': 'I stay / am staying', 'дома': 'at home', 'так': 'so — так как = because', 'если': 'if',
  'будет': 'will be', 'дождь': 'rain', 'пойдём': 'we will go', 'кино': 'cinema / films', 'хотя': 'although', 'холодно': 'it is cold', 'гулять': 'to walk / go for a walk',
  'поздно': 'late', 'поэтому': 'so / that is why', 'домой': 'home (going …)',
  // unit 17
  'москва': 'Moscow', 'больше': 'bigger / more', 'чем': 'than', 'петербург': 'St Petersburg', 'старше': 'older', 'кофе': 'coffee', 'лучше': 'better',
  'сегодня': 'today', 'погода': 'weather', 'хуже': 'worse', 'вчера': 'yesterday', 'сестра': 'sister', 'младше': 'younger', 'эта': 'this (f.)',
  'квартира': 'apartment', 'меньше': 'smaller / less', 'но': 'but', 'дешевле': 'cheaper', 'лучший': 'the best', 'ресторан': 'restaurant',
  'городе': 'city (in the …)', 'самый': 'the most', 'большой': 'big', 'россии': 'Russia (in …)', 'весна': 'spring', 'самое': 'the most (n.)',
  'красивое': 'beautiful (n.)', 'время': 'time — время года = season', 'поезд': 'train', 'быстрее': 'faster', 'автобус': 'bus', 'интернет': 'internet',
  'очень': 'very', 'медленный': 'slow', 'книга': 'book', 'интереснее': 'more interesting', 'деревне': 'village / countryside (in the …)', 'тише': 'quieter',
  'центре': 'centre (in the …)', 'шумно': 'it is noisy', 'ночью': 'at night', 'улицы': 'streets', 'чистые': 'clean (plural)', 'река': 'river',
  'грязная': 'dirty (f.)', 'район': 'district / area', 'современный': 'modern', 'живём': 'we live', 'недалеко': 'not far', 'от': 'from', 'центра': 'centre (from the …)',
  // unit 18
  'нас': 'us — у нас = we have', 'собака': 'dog', 'кошки': 'cats', 'дедушки': 'grandpa (at …)', 'лошади': 'horses', 'коровы': 'cows', 'утром': 'in the morning',
  'поют': 'sing', 'птицы': 'birds', 'любимое': 'favourite (n.)', 'животное': 'animal', 'овцы': 'sheep (plural)', 'холме': 'hill (on the …)',
  'спит': 'sleeps / is sleeping', 'домом': 'house (in front of / behind the …)', 'гуляем': 'we walk', 'лесу': 'forest (around the …)', 'волга': 'the Volga',
  'длинная': 'long (f.)', 'купаемся': 'we swim / bathe', 'озере': 'lake (in the …)', 'бабушка': 'grandma', 'живёт': 'lives', 'за': 'behind / for',
  'большое': 'big (n.)', 'поле': 'field', 'дерево': 'tree', 'старое': 'old (n.)', 'должны': 'must (plural)', 'беречь': 'to protect / look after',
  'природу': 'nature (object form)', 'воздух': 'air', 'грязный': 'dirty', 'бросай': 'throw (command)', 'мусор': 'rubbish', 'улице': 'street (on the …)',
  'перерабатываем': 'we recycle', 'бумагу': 'paper (object form)', 'стекло': 'glass (material)', 'загрязнение': 'pollution', 'большая': 'big (f.)',
  'проблема': 'problem', 'климат': 'climate', 'меняется': 'is changing',
  // unit 19
  'позвони': 'call (command)', 'вечером': 'in the evening', 'тебе': 'to you / you', 'сообщение': 'message', 'телефона': 'phone (of …)',
  'села': 'went flat (of a battery)', 'батарея': 'battery', 'зарядка': 'charger', 'мобильный': 'mobile phone', 'пароль': 'password',
  'интернета': 'internet (for / no …)', 'электронной': 'electronic (f.)', 'почте': 'mail (by …)', 'покупаю': 'I buy', 'билеты': 'tickets', 'сайте': 'website (on the …)',
  'скачай': 'download (command)', 'приложение': 'app', 'нет': 'there is no / no', 'забыл': 'forgot (m.)', 'смотрю': 'I watch', 'новости': 'news',
  'вечер': 'evening', 'папа': 'dad', 'читает': 'reads', 'газету': 'newspaper (object form)', 'завтраком': 'breakfast (at …)', 'телевизору': 'TV (on …)',
  'прочитал': 'read (finished, m.)', 'интересную': 'interesting (f., object form)', 'статью': 'article (object form)', 'передача': 'programme / show',
  'смешная': 'funny (f.)', 'её': 'her', 'журналистка': 'journalist (f.)',
  // unit 20
  'родился': 'was born (m.)', 'выросла': 'grew up (f.)', 'был': 'was (m.)', 'маленьким': 'little (as a …)', 'любил': 'loved / liked (m.)',
  'футбол': 'football', 'помнишь': 'you remember', 'нашу': 'our (f., object form)', 'школу': 'school (object form)', 'было': 'was (n.) — у меня было = I had',
  'игрушек': 'toys (of …)', 'счастливое': 'happy (n.)', 'детство': 'childhood', 'она': 'she', 'вышла': 'went out (f.) — вышла замуж = got married',
  'замуж': 'вышла замуж = got married (of a woman)', 'году': 'year (in …)', 'женился': 'got married (m.)', 'анне': 'Anna (to …)',
  'свадьба': 'wedding', 'была': 'was (f.)', 'июне': 'June (in …)', 'переехали': 'moved (plural)', 'окончил': 'graduated / finished (m.)',
  'университет': 'university', 'прошлым': 'last (in …)', 'рождения': 'birth — день рождения = birthday', 'раньше': 'before / used to', 'курил': 'smoked (m.)',
  'а': 'and / but', 'теперь': 'now', 'сильно': 'a lot / strongly', 'изменился': 'changed (m.)', 'жизнь': 'life', 'труднее': 'harder',
  'хорошее': 'good (n.)', 'воспоминание': 'memory', 'лет': 'years', 'назад': 'ago', 'жил': 'lived (m.)', 'германии': 'Germany (in …)', 'о': 'about',
  'прошлом': 'last / the past (about …)',
});

C.sources.push('Council of Europe, CEFR descriptors: A2 topics and can-do statements');
})();
