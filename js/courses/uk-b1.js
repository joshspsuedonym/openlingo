// OpenLingo: Ukrainian course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as uk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.uk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>If I had: the conditional</h3>
    <p>Add <b>би</b> (after a vowel <b>б</b>) to the past form: <b>я хотів би, я хотіла б</b>. <b>Якби я мав сад, я садив би квіти</b> = if I had a garden, I would plant flowers.</p>
    <h3>Without</h3>
    <p><b>без</b> + genitive: <b>без ліфта, без балкона</b>.</p>
    <h3>On which floor?</h3>
    <p><b>перший поверх</b> is the ground floor: Ukrainians count from the street up. <b>Я живу на першому поверсі, на другому поверсі.</b></p>`, [
    L('Renting', [
      ['орендувати', 'to rent', 'rent'],
      ['орендна плата', 'rent'],
      ['застава', 'deposit'],
      ['власник', 'owner', 'landlord'],
      ['перший поверх', 'ground floor', 'first floor'],
      ['мебльований', 'furnished'],
    ], [
      ['Ми хочемо орендувати квартиру з балконом.', 'We want to rent a flat with a balcony.', 'We want to rent an apartment with a balcony.', 'We would like to rent a flat with a balcony.', 'We would like to rent an apartment with a balcony.', '~Ми хочемо винайняти квартиру з балконом.', '~Ми хочемо зняти квартиру з балконом.'],
      ['За оренду треба платити до десятого числа.', 'The rent is due by the tenth.', 'The rent must be paid by the tenth.', 'The rent has to be paid by the tenth.', 'We have to pay the rent by the tenth.', 'You have to pay the rent by the tenth.', '~Оренду треба сплачувати до десятого числа.', '~Оренду треба платити до десятого числа.'],
      ['Власник не дозволяє тримати собак.', 'The owner does not allow dogs.', 'The landlord does not allow dogs.', 'The landlord does not let us keep dogs.', 'The owner does not allow us to keep dogs.', 'The landlord does not allow us to keep dogs.', 'The owner does not permit dogs.'],
      ['Квартира мебльована?', 'Is the flat furnished?', 'Is the apartment furnished?'],
      ['Застава дві тисячі гривень.', 'The deposit is two thousand hryvnias.', 'The deposit is 2000 hryvnias.', 'The deposit is two thousand hryvnia.', '~Застава становить дві тисячі гривень.'],
      ['Я живу на першому поверсі, тому мені не потрібен ліфт.', 'I live on the ground floor, so I do not need a lift.', 'I live on the ground floor, so I do not need an elevator.', 'I live on the first floor, so I do not need an elevator.', '~Я живу на першому поверсі, тож мені не потрібен ліфт.'],
    ]),
    L('Problems at home', [
      ['опалення', 'heating'],
      ['шум', 'noise'],
      ['стеля', 'ceiling'],
      ['протікати', 'to leak'],
      ['розетка', 'socket (electric)', 'socket', 'outlet'],
      ['інструменти', 'tools'],
    ], [
      ['Опалення не працює з учорашнього дня.', 'The heating has not worked since yesterday.', 'The heating has not been working since yesterday.', 'The heating has been off since yesterday.', 'The heating has been broken since yesterday.', '~Опалення не працює з учора.'],
      ['Дах протікає, коли йде дощ.', 'The roof leaks when it rains.', 'When it rains, the roof leaks.'],
      ['Сусід згори страшенно шумить.', 'The neighbour upstairs makes a terrible noise.', 'The neighbor upstairs makes a terrible noise.', 'The upstairs neighbour makes a terrible noise.', 'The upstairs neighbor makes a terrible noise.', 'The neighbour upstairs is terribly noisy.', '~Сусід зверху страшенно шумить.'],
      ['На стелі мокра пляма.', 'There is a wet stain on the ceiling.', 'There is a wet patch on the ceiling.', 'There is a damp patch on the ceiling.', 'There is a wet spot on the ceiling.'],
      ['Хто має інструменти?', 'Who has tools?', 'Who has the tools?', 'Who has got tools?', '~У кого є інструменти?'],
    ]),
    L('Moving', [
      ['коробка', 'box', 'cardboard box'],
      ['меблі', 'furniture'],
      ['пакувати', 'to pack'],
      ['район', 'district', 'neighbourhood', 'neighborhood'],
      ['облаштувати', 'to furnish / to arrange', 'to furnish', 'to arrange'],
      ['околиця', 'area', 'surroundings'],
    ], [
      ['Ми спакували все в сорок коробок.', 'We packed everything into forty boxes.', 'We packed everything in forty boxes.', 'We have packed everything into forty boxes.', '~Ми запакували все в сорок коробок.'],
      ["Меблі приїдуть тільки в п'ятницю.", 'The furniture will not come until Friday.', 'The furniture will only come on Friday.', 'The furniture will not arrive until Friday.', 'The furniture is not coming until Friday.', 'The furniture will only arrive on Friday.'],
      ['Це тихий район.', 'It is a quiet area.', 'This is a quiet area.', 'It is a quiet neighbourhood.', 'This is a quiet neighbourhood.', 'It is a quiet district.', '~Це спокійний район.'],
      ['Нам ще треба облаштувати кухню.', 'We still have to furnish the kitchen.', 'We still need to furnish the kitchen.', 'We still need to set up the kitchen.', '~Нам ще потрібно облаштувати кухню.'],
      ['Якби я мав більше грошей, я купив би дім.', 'If I had more money, I would buy a house.', 'I would buy a house if I had more money.', 'If I had more money, I would have bought a house.', '~Якби я мала більше грошей, я купила б дім.', '~Якби у мене було більше грошей, я купив би дім.', '~Якби у мене було більше грошей, я купила б дім.', '~Якби я мав більше грошей, я купив би будинок.'],
    ]),
  ], { title: 'Квартира з видом', lines: [
    ['Рієлторка', 'Ось квартира. Дуже світла!', 'Here is the flat. Very bright!'],
    ['Павло', 'Бо немає даху?', 'Because there is no roof?'],
    ['Рієлторка', 'Дах буде навесні. Зате який вид!', 'There will be a roof in spring. But what a view!'],
    ['Павло', 'А де сходи?', 'And where are the stairs?'],
    ['Рієлторка', 'Сходи теж навесні.', 'The stairs too, in spring.'],
    ['Павло', 'А як ми сюди піднялися?', 'And how did we get up here?'],
    ['Рієлторка', "Краном. Він їде о п'ятій.", 'By crane. It leaves at five.'],
    ['Павло', "Зараз без десяти п'ять!", 'It is ten to five now!'],
  ], q: [['What does the flat not have yet?', ['A roof', 'A view', 'Light']], ['How did they get up?', ['By crane', 'By lift', 'By the stairs']], ['Why does Pavlo have to hurry?', ['The crane is leaving', 'It is raining', 'He is late for work']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>To pass and to take</h3>
    <p><b>складати іспит</b> = to take an exam, <b>скласти іспит</b> = to pass it. Only the perfective means success.</p>
    <h3>Whether</h3>
    <p>Indirect yes / no questions use <b>чи</b>: <b>Не знаю, чи я склав іспит</b> = I do not know whether I passed.</p>
    <h3>The verbal noun</h3>
    <p><b>-ння</b> or <b>-ття</b> makes a noun from a verb: <b>читати → читання</b> (reading), <b>писати → писання, жити → життя</b>.</p>`, [
    L('Studying', [
      ['іспит', 'exam', 'examination'],
      ['оцінка', 'mark / grade', 'mark', 'grade'],
      ['скласти', 'to pass (an exam)', 'to pass'],
      ['предмет', 'subject / object', 'subject', 'object'],
      ['конспект', 'notes (from class)', 'notes'],
      ['учень', 'pupil', 'student'],
    ], [
      ['Я склала іспит на водійські права!', 'I passed my driving test!', 'I passed the driving test!', 'I have passed my driving test!', 'I passed my driving exam!', 'I passed the driving exam!', '~Я склав іспит на водійські права!'],
      ['Я не знаю, чи я склав.', 'I do not know whether I passed.', 'I do not know if I passed.', 'I do not know if I have passed.', 'I do not know whether I have passed.', '~Я не знаю, чи я склала.', '~Не знаю, чи склав.', '~Не знаю, чи склала.'],
      ['Моїм улюбленим предметом була історія.', 'My favourite subject was history.', 'My favorite subject was history.', 'History was my favourite subject.', 'History was my favorite subject.'],
      ['Можна позичити твій конспект?', 'Can I borrow your notes?', 'May I borrow your notes?', 'Could I borrow your notes?', 'Can you lend me your notes?', '~Можна позичити ваш конспект?'],
      ['Учні бояться цього вчителя.', 'The pupils are afraid of this teacher.', 'The students are afraid of that teacher.', 'The pupils are afraid of that teacher.', 'The students are afraid of this teacher.', 'The pupils are scared of this teacher.'],
      ['Він отримав погану оцінку з математики.', 'He got a bad mark in maths.', 'He got a bad grade in math.', 'He got a bad mark in mathematics.', 'He got a bad grade in mathematics.', 'He got a bad grade in maths.', 'He got a poor mark in maths.'],
    ]),
    L('Courses', [
      ['курс', 'course'],
      ['записатися', 'to sign up', 'to enrol', 'to enroll'],
      ['заняття', 'classes', 'class'],
      ['лекція', 'lecture'],
      ['рівень', 'level'],
      ["обов'язковий", 'compulsory', 'mandatory', 'obligatory'],
    ], [
      ['Я записався на курс кулінарії.', 'I signed up for a cooking course.', 'I signed up for a cooking class.', 'I have signed up for a cooking course.', 'I enrolled in a cooking course.', '~Я записалася на курс кулінарії.', '~Я записався на кулінарний курс.', '~Я записалася на кулінарний курс.'],
      ['Заняття відбуваються двічі на тиждень.', 'The classes take place twice a week.', 'Classes take place twice a week.', 'The classes are held twice a week.', 'The lessons take place twice a week.', 'Lessons take place twice a week.', '~Заняття проходять двічі на тиждень.'],
      ['Якого рівня цей курс?', 'What level is this course?', 'What is the level of this course?', '=Цей курс якого рівня?'],
      ['Лекція була така нудна, що я заснула.', 'The lecture was so boring that I fell asleep.', 'The lecture was so boring I fell asleep.', '~Лекція була така нудна, що я заснув.', '~Лекція була настільки нудна, що я заснула.', '~Лекція була настільки нудна, що я заснув.', '~Лекція була такою нудною, що я заснула.', '~Лекція була такою нудною, що я заснув.'],
      ["Відвідування обов'язкове.", 'Attendance is compulsory.', 'Attendance is mandatory.', 'Attendance is obligatory.', 'Attendance is required.'],
    ]),
    L('Learning a language', [
      ['вимова', 'pronunciation'],
      ['помилка', 'mistake', 'error'],
      ['словник', 'dictionary'],
      ['перекладати', 'to translate', 'translate'],
      ['вправа', 'exercise'],
      ['вільно', 'fluently / freely', 'fluently', 'freely'],
    ], [
      ['Я роблю багато помилок, але говорю.', 'I make many mistakes, but I speak.', 'I make a lot of mistakes, but I speak.'],
      ['Українська вимова складна тільки спочатку.', 'Ukrainian pronunciation is difficult only at the beginning.', 'Ukrainian pronunciation is hard only at the beginning.', 'Ukrainian pronunciation is only difficult at first.', 'Ukrainian pronunciation is only hard at first.', 'Ukrainian pronunciation is difficult only at first.', 'Ukrainian pronunciation is only hard at the beginning.', '~Українська вимова важка тільки спочатку.'],
      ["Читання допомагає запам'ятовувати слова.", 'Reading helps you remember words.', 'Reading helps to remember words.', 'Reading helps you to remember words.', 'Reading helps you memorise words.', 'Reading helps you memorize words.', 'Reading helps to memorise words.'],
      ['Ви можете говорити повільніше?', 'Can you speak more slowly?', 'Could you speak more slowly?', 'Can you speak slower?', 'Could you speak slower?', 'Can you talk more slowly?', '~Ти можеш говорити повільніше?', '~Чи можете ви говорити повільніше?'],
      ['Через два роки вона вже говорила вільно.', 'After two years she already spoke fluently.', 'Two years later she already spoke fluently.', 'After two years she was already speaking fluently.', 'Two years later she was already speaking fluently.', '~За два роки вона вже говорила вільно.'],
    ]),
  ], { title: 'Літера «ї»', lines: [
    ['Вчителька', 'Сьогодні літера «ї». Вона дуже українська.', 'Today the letter “ї”. It is very Ukrainian.'],
    ['Кевін', 'А чому на ній дві крапки?', 'And why does it have two dots?'],
    ['Вчителька', 'А як ви думаєте?', 'What do you think?'],
    ['Кевін', 'Одна крапка сумувала сама?', 'One dot was lonely?'],
    ['Вчителька', 'Гарна теорія. Насправді це два звуки разом: й та і.', 'A lovely theory. Actually it is two sounds together: й and і.'],
    ['Кевін', 'Тобто їм добре вдвох.', 'So they are happy as a couple.'],
    ['Вчителька', 'Можна й так сказати. Тепер прочитайте: їжак їсть їжу.', 'You could put it that way. Now read: the hedgehog eats food.'],
    ['Кевін', 'Їжак їсть їжу. Я теж голодний!', 'The hedgehog eats food. I am hungry too!'],
  ], q: [['What is special about the letter?', ['Only Ukrainian has it', 'It is silent', 'It is very old']], ["What is Kevin's theory?", ['The dot was lonely', 'It is a mistake', 'It is an eye']], ['What does the hedgehog do?', ['Eats', 'Sleeps', 'Sings']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>I would like to complain</h3>
    <p><b>Я хочу подати скаргу</b> = I want to make a complaint. <b>повернення</b> is a return, <b>обмін</b> an exchange.</p>
    <h3>The -но, -то forms</h3>
    <p><b>Посилку відправлено</b> = the parcel has been sent. These forms never change, and the thing stays in the accusative. They are very typical of Ukrainian.</p>
    <h3>Instead of</h3>
    <p><b>замість</b> + genitive: <b>Замість сорочки я отримав штани.</b></p>`, [
    L('Returning things', [
      ['повернути', 'to return (something)', 'to return', 'to give back'],
      ['чек', 'receipt'],
      ['обміняти', 'to exchange', 'to replace'],
      ['пошкоджений', 'damaged'],
      ['гарантія', 'guarantee', 'warranty'],
      ['дірка', 'hole'],
    ], [
      ['Я хотіла б повернути цей светр.', 'I would like to return this sweater.', 'I would like to return this jumper.', 'I want to return this sweater.', 'I would like to take this sweater back.', '~Я хотів би повернути цей светр.'],
      ['У мене немає чека.', 'I do not have the receipt.', 'I do not have a receipt.', 'I have no receipt.', '~Я не маю чека.'],
      ['Можна обміняти його на більший?', 'Can I exchange it for a bigger one?', 'Can I exchange it for a larger one?', 'Could I exchange it for a bigger one?', 'Can I swap it for a bigger one?', 'Can it be exchanged for a bigger one?'],
      ['У рукаві дірка.', 'There is a hole in the sleeve.', 'The sleeve has a hole in it.', '~У рукаві є дірка.'],
      ['Гарантія закінчилася вчора.', 'The guarantee ran out yesterday.', 'The warranty ended yesterday.', 'The warranty expired yesterday.', 'The guarantee expired yesterday.', 'The warranty ran out yesterday.'],
      ['Посилка була пошкоджена.', 'The parcel was damaged.', 'The package was damaged.'],
    ]),
    L('Making a complaint', [
      ['скарга', 'complaint'],
      ['обслуговування', 'service (staff)', 'service', 'staff'],
      ['менеджер', 'manager'],
      ['незадоволений', 'dissatisfied', 'unhappy'],
      ['терпіння', 'patience'],
      ['пообіцяти', 'to promise'],
    ], [
      ['Я хочу поговорити з менеджером.', 'I want to speak to the manager.', 'I want to talk to the manager.', 'I would like to speak to the manager.', 'I would like to talk to the manager.'],
      ['Обслуговування було дуже неприємне.', 'The service was very unpleasant.', 'The staff were very unpleasant.', 'The staff was very unpleasant.', '~Обслуговування було дуже неприємним.'],
      ['Я вже місяць чекаю на відповідь.', 'I have been waiting for an answer for a month.', 'I have been waiting for a reply for a month.', 'I have been waiting a month for an answer.', 'I have been waiting a month for a reply.', 'I have been waiting for a response for a month.', '~Я вже місяць чекаю відповіді.'],
      ['Мені пообіцяли повернути гроші.', 'They promised me a refund.', 'I was promised a refund.', 'They promised to refund me.', 'They promised to give me my money back.', 'They promised to return my money.'],
      ['Я втрачаю терпіння.', 'I am losing my patience.', 'I am losing patience.', 'I am running out of patience.'],
      ['Я незадоволена цією послугою.', 'I am dissatisfied with this service.', 'I am unhappy with this service.', 'I am not satisfied with this service.', 'I am not happy with this service.', '~Я незадоволений цією послугою.'],
    ]),
    L('Shopping online', [
      ['замовити', 'to order'],
      ['замовлення', 'order'],
      ['доставка', 'delivery'],
      ['кошик', 'basket', 'cart'],
      ['знижка', 'discount', 'reduction'],
      ['безкоштовно', 'for free', 'free'],
    ], [
      ['Я замовив книгу, а отримав лампу.', 'I ordered a book and got a lamp.', 'I ordered a book but got a lamp.', 'I ordered a book and received a lamp.', 'I ordered a book but received a lamp.', '~Я замовила книгу, а отримала лампу.'],
      ['Доставка безкоштовна.', 'Delivery is free.', 'Shipping is free.', 'Delivery is free of charge.'],
      ['Замовлення відправлено вчора.', 'The order was sent yesterday.', 'The order was shipped yesterday.', 'The order was dispatched yesterday.', '~Замовлення відправили вчора.'],
      ['У моєму кошику три речі.', 'I have three things in my basket.', 'I have three things in my cart.', 'There are three things in my basket.', 'There are three items in my basket.', 'I have three items in my basket.', 'There are three things in my cart.', 'There are three items in my cart.'],
      ['Замість сорочки мені надіслали штани.', 'Instead of a shirt they sent me trousers.', 'Instead of a shirt they sent me pants.', 'They sent me trousers instead of a shirt.', 'They sent me pants instead of a shirt.', 'I was sent trousers instead of a shirt.'],
    ]),
  ], { title: 'Папуга', lines: [
    ['Покупець', 'Я хочу повернути цього папугу.', 'I want to return this parrot.'],
    ['Продавець', 'А що з ним не так?', 'What is wrong with him?'],
    ['Покупець', 'Ви казали, що він говорить.', 'You said that he talks.'],
    ['Продавець', 'А він мовчить?', 'And he is silent?'],
    ['Покупець', 'Ні, він говорить. Але тільки «Не купуй його!».', "No, he talks. But only “Don't buy him!”."],
    ['Продавець', 'Це попередній господар навчив.', 'His previous owner taught him that.'],
    ['Покупець', 'І чому ви мені не сказали?', 'And why did you not tell me?'],
    ['Папуга', 'Знижка була!', 'There was a discount!'],
  ], q: [['What is wrong with the parrot?', ['What he says', 'He is silent', 'He is ill']], ['Who taught him?', ['His previous owner', 'The seller', "The customer's son"]], ['Who explains why nobody warned him?', ['The parrot', 'The manager', 'The seller']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Each other</h3>
    <p><b>-ся</b> can mean “each other”: <b>Ми бачимося щодня.</b> Or say <b>одне одного</b>: <b>Вони люблять одне одного.</b></p>
    <h3>Let's</h3>
    <p>The ending <b>-мо</b> makes a suggestion: <b>Ходімо!</b> Let's go! <b>Зробімо перерву.</b> Let's take a break. Also <b>давай</b> + infinitive in casual speech.</p>
    <h3>Let him: хай, нехай</h3>
    <p><b>Хай прийде</b> = let him come. <b>Хай щастить!</b> = good luck! (may it go well).</p>`, [
    L('Invitations', [
      ['запросити', 'to invite'],
      ['вечірка', 'party'],
      ['гість', 'guest'],
      ['домовитися', 'to arrange / to agree', 'to arrange', 'to agree', 'to make a deal'],
      ['запізнитися', 'to be late (once)', 'to be late'],
      ['запрошення', 'invitation'],
    ], [
      ['Запрошую тебе на вечерю.', 'I am inviting you to dinner.', 'I invite you to dinner.', 'I am inviting you for dinner.', 'I would like to invite you to dinner.', '~Запрошую вас на вечерю.'],
      ['Зустріньмося о сьомій.', "Let's meet at seven.", 'Let us meet at seven.', "Let's meet up at seven.", "Let's meet at seven o'clock.", '~Давай зустрінемося о сьомій.', '~Давайте зустрінемося о сьомій.'],
      ['Гості залишилися до третьої ночі.', 'The guests stayed until three in the morning.', 'The guests stayed until three at night.', 'The guests stayed until 3 am.', '~Гості сиділи до третьої ночі.'],
      ['Дякую за запрошення, але я не можу прийти.', 'Thank you for the invitation, but I cannot come.', 'Thanks for the invitation, but I cannot come.', 'Thank you for the invitation, but I am unable to come.', 'Thank you for inviting me, but I cannot come.', 'Thanks for inviting me, but I cannot come.'],
      ['Приходь, коли хочеш.', 'Come whenever you want.', 'Come when you want.', 'Come when you like.', 'Come whenever you like.', '~Приходьте, коли хочете.'],
    ]),
    L('Arguments and apologies', [
      ['сваритися', 'to argue', 'to quarrel'],
      ['перепросити', 'to apologise', 'to apologize'],
      ['пробачити', 'to forgive'],
      ['вина', 'fault / guilt', 'fault', 'guilt'],
      ['помиритися', 'to make up', 'to make peace'],
      ['образитися', 'to take offence', 'to be offended', 'to take offense'],
    ], [
      ['Ми сваримося через дурниці.', 'We argue about silly things.', 'We argue about nonsense.', 'We quarrel over silly things.', 'We argue over silly things.', 'We fight about silly things.', 'We argue over nothing.', '~Ми сваримося через дрібниці.'],
      ['Це не моя вина.', 'It is not my fault.', 'That is not my fault.', 'This is not my fault.', '~Я не винен.', '~Я не винна.'],
      ['Вибач, я не хотів тебе образити.', 'I am sorry, I did not want to offend you.', 'Sorry, I did not mean to offend you.', 'I am sorry, I did not mean to offend you.', 'I am sorry, I did not want to hurt you.', 'Sorry, I did not want to offend you.', 'Sorry, I did not mean to hurt you.', '~Вибач, я не хотіла тебе образити.', '~Вибачте, я не хотів вас образити.', '~Вибачте, я не хотіла вас образити.', '~Пробач, я не хотів тебе образити.', '~Пробач, я не хотіла тебе образити.'],
      ['Вони не розмовляють одне з одним уже рік.', 'They have not spoken to each other for a year.', 'They have not talked to each other for a year.', 'They have not been speaking to each other for a year.', 'They have not spoken for a year.', '~Вони вже рік не розмовляють одне з одним.', '~Вони не розмовляють один з одним уже рік.'],
      ['Зрештою вони помирилися.', 'In the end they made up.', 'They finally made up.', 'Eventually they made up.', 'They made up in the end.', 'In the end they reconciled.'],
      ['Я ніколи йому цього не пробачу.', 'I will never forgive him for that.', 'I will never forgive him for this.', '~Я ніколи йому цього не вибачу.'],
    ]),
    L('Love', [
      ['любов', 'love'],
      ['кохати', 'to love (a partner)', 'to love'],
      ['закохатися', 'to fall in love'],
      ['стосунки', 'relationship'],
      ['довіряти', 'to trust'],
      ['ревнивий', 'jealous'],
    ], [
      ['Я закохався з першого погляду.', 'I fell in love at first sight.', 'It was love at first sight.', '~Я закохалася з першого погляду.'],
      ['Я тебе кохаю.', 'I love you.', '~Я тебе люблю.'],
      ['Вони разом уже десять років.', 'They have been together for ten years.', 'They have already been together for ten years.', 'They have been together ten years.'],
      ['Вона йому не довіряє.', 'She does not trust him.'],
      ['Мій хлопець ревнує мене до кота.', 'My boyfriend is jealous of my cat.', 'My boyfriend is jealous of the cat.'],
    ]),
  ], { title: 'Двоє в ліфті', lines: [
    ['Христина', 'Ліфт застряг. Чудово. Саме з тобою.', 'The lift is stuck. Wonderful. With you, of all people.'],
    ['Максим', 'Христино, ми не розмовляємо вже місяць.', 'Khrystyna, we have not spoken for a month.'],
    ['Христина', 'І не будемо.', 'And we are not going to.'],
    ['Максим', 'Добре. У мене є бутерброд.', 'Fine. I have a sandwich.'],
    ['Христина', 'З чим?', 'What kind?'],
    ['Максим', 'З сиром і помідорами. Твій улюблений.', 'Cheese and tomato. Your favourite.'],
    ['Христина', 'Половину. Але я ще ображена.', 'Half. But I am still offended.'],
    ['Максим', 'Звичайно. Вибач за той вечір.', 'Of course. I am sorry about that evening.'],
    ['Христина', 'Ой, ліфт поїхав. Натисни «стоп». Ми ще не доїли.', 'Oh, the lift is moving. Press “stop”. We have not finished eating.'],
  ], q: [['How long have they not spoken?', ['A month', 'A year', 'A week']], ['What do they share?', ['A sandwich', 'A phone', 'An umbrella']], ['What does Khrystyna want at the end?', ['To stay a little longer', 'To call for help', 'To get out quickly']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>It is worth</h3>
    <p><b>варто</b> + infinitive = it is worth: <b>Варто побачити цю виставку.</b> The past is <b>варто було</b>.</p>
    <h3>About</h3>
    <p><b>про</b> + accusative: <b>фільм про кохання, книга про війну</b>.</p>
    <h3>By whom</h3>
    <p>A book <b>by</b> someone is just the genitive: <b>вірші Шевченка, фільм Параджанова</b>.</p>`, [
    L('Film and theatre', [
      ['актор', 'actor'],
      ['режисер', 'director (film, theatre)', 'director'],
      ['сцена', 'stage / scene', 'stage', 'scene'],
      ['глядач', 'viewer', 'spectator'],
      ['вистава', 'play / performance', 'play', 'performance', 'show'],
      ['роль', 'role', 'part'],
    ], [
      ['Хто грає головну роль?', 'Who plays the main role?', 'Who is playing the lead role?', 'Who plays the lead?', 'Who is playing the main role?', 'Who plays the lead role?', 'Who plays the leading role?', 'Who is playing the lead?'],
      ['Вистава тривала чотири години.', 'The play lasted four hours.', 'The performance lasted four hours.', 'The show lasted four hours.', '~Вистава йшла чотири години.'],
      ['Глядачі аплодували стоячи.', 'The audience gave a standing ovation.', 'The audience applauded standing.', 'The audience stood and applauded.', 'The spectators gave a standing ovation.'],
      ['Це фільм про самотність.', 'It is a film about loneliness.', 'It is a movie about loneliness.', 'The film is about loneliness.', 'The movie is about loneliness.', '~Цей фільм про самотність.'],
      ['Режисер вийшов на сцену.', 'The director came out on stage.', 'The director came onto the stage.', 'The director came on stage.', 'The director went on stage.', 'The director walked onto the stage.', 'The director stepped onto the stage.'],
    ]),
    L('Books', [
      ['роман', 'novel'],
      ['письменник', 'writer'],
      ['вірш', 'poem'],
      ['розділ', 'chapter'],
      ['герой', 'hero / main character', 'hero', 'character'],
      ['бібліотека', 'library'],
    ], [
      ['Останній розділ найкращий.', 'The last chapter is the best.', 'The final chapter is the best.', 'The last chapter is the best one.'],
      ['Я люблю вірші Ліни Костенко.', "I like Lina Kostenko's poems.", "I love Lina Kostenko's poems.", 'I like the poems of Lina Kostenko.', "I like Lina Kostenko's poetry.", "I love Lina Kostenko's poetry.", 'I love the poems of Lina Kostenko.', '~Мені подобаються вірші Ліни Костенко.'],
      ['Головний герой гине в кінці.', 'The main character dies at the end.', 'The hero dies at the end.', 'The main character dies in the end.', 'The protagonist dies at the end.', '~Головний герой гине наприкінці.', '~Головний герой помирає в кінці.'],
      ['Поверни книгу до бібліотеки!', 'Take the book back to the library!', 'Return the book to the library!', 'Bring the book back to the library!', '~Поверніть книгу до бібліотеки!', '~Поверни книгу в бібліотеку!'],
      ['Леся Українка писала вірші з дитинства.', 'Lesya Ukrainka wrote poems from childhood.', 'Lesya Ukrainka wrote poetry from childhood.', 'Lesia Ukrainka wrote poems from childhood.', 'Lesya Ukrainka had written poems since childhood.', 'Lesia Ukrainka wrote poetry from childhood.', 'Lesia Ukrainka had written poems since childhood.'],
      ['Цей роман варто прочитати.', 'This novel is worth reading.', 'It is worth reading this novel.', 'This novel is worth a read.'],
    ]),
    L('Music and art', [
      ['виставка', 'exhibition'],
      ['картина', 'painting / picture', 'painting', 'picture'],
      ['пісня', 'song'],
      ['концерт', 'concert'],
      ['співати', 'to sing'],
      ['музей', 'museum'],
    ], [
      ['Я співаю тільки в душі.', 'I only sing in the shower.', 'I sing only in the shower.', 'I just sing in the shower.'],
      ['У понеділок музей зачинений.', 'The museum is closed on Mondays.', 'On Mondays the museum is closed.', 'The museum is closed on Monday.', 'On Monday the museum is closed.', 'The museum is shut on Mondays.', '~У понеділок музей закритий.', '~У понеділок музей не працює.'],
      ['Цю картину намалювали в Києві.', 'This picture was painted in Kyiv.', 'This painting was painted in Kyiv.', 'They painted this picture in Kyiv.', 'This painting was made in Kyiv.', 'They painted this painting in Kyiv.', '~Цю картину написали в Києві.', '~Цю картину намальовано в Києві.'],
      ['Ми були на концерті народної музики.', 'We went to a folk music concert.', 'We were at a folk music concert.', 'We went to a concert of folk music.', 'We attended a folk music concert.', 'We were at a concert of folk music.'],
      ['Я не можу забути цю пісню.', 'I cannot forget this song.', 'I cannot forget that song.', '~Я не можу забути цієї пісні.'],
    ]),
  ], { title: "Прем'єра", lines: [
    ['Режисерка', "Через п'ять хвилин починаємо! Де Гамлет?", 'We start in five minutes! Where is Hamlet?'],
    ['Помічник', 'Гамлет у заторі.', 'Hamlet is stuck in traffic.'],
    ['Режисерка', 'А хто знає текст?', 'And who knows the lines?'],
    ['Помічник', 'Прибиральниця. Вона чує його щовечора.', 'The cleaner. She hears them every evening.'],
    ['Пані Рая', 'Бути чи не бути? Спочатку помийте взуття!', 'To be or not to be? First clean your shoes!'],
    ['Режисерка', 'Цього немає в Шекспіра.', 'That is not in Shakespeare.'],
    ['Пані Рая', 'А шкода.', 'A pity.'],
    ['Помічник', 'Критики потім написали: «Найживіший Гамлет за десять років».', 'Later the critics wrote: “The liveliest Hamlet in ten years”.'],
  ], q: [['Why is the actor late?', ['Traffic', 'Illness', 'He forgot']], ['Who plays Hamlet?', ['The cleaner', 'The director', 'The assistant']], ['What did the critics think?', ['They loved it', 'They hated it', 'They left early']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>You can, you may not</h3>
    <p><b>можна</b> = one can, <b>не можна</b> or <b>заборонено</b> = it is forbidden: <b>Тут заборонено паркуватися.</b></p>
    <h3>People do: -ся</h3>
    <p><b>Тут продаються квитки</b> = tickets are sold here. <b>Так не робиться</b> = that is not done.</p>
    <h3>They did (no names)</h3>
    <p>The plain “they” form says that somebody did it: <b>Тут збудували міст.</b> Or use <b>-но, -то</b>: <b>Тут збудовано міст.</b></p>`, [
    L('Volunteering', [
      ['волонтер', 'volunteer'],
      ['потребувати', 'to need'],
      ['збирати', 'to collect', 'to gather'],
      ['притулок', 'shelter / mountain hostel', 'shelter', 'hostel'],
      ['спільний', 'common / shared', 'common', 'shared', 'joint'],
      ['літній', 'elderly / summer (adj.)', 'elderly', 'summer'],
    ], [
      ['Щомісяця ми збираємо їжу для притулку.', 'Every month we collect food for the shelter.', 'We collect food for the shelter every month.', 'Every month we gather food for the shelter.', '~Кожного місяця ми збираємо їжу для притулку.'],
      ['Волонтери допомагають літнім людям.', 'Volunteers help elderly people.', 'The volunteers help elderly people.', 'Volunteers help older people.', 'Volunteers help the elderly.', 'The volunteers help the elderly.'],
      ['Нам потрібно більше рук.', 'We need more hands.', 'We need more helping hands.', '~Нам треба більше рук.'],
      ['У нас спільна мета.', 'We have a common goal.', 'We have a shared goal.', 'We share a goal.', 'We share a common goal.', 'We share the same goal.', '~Ми маємо спільну мету.'],
      ['Вона допомагає, нічого не чекаючи взамін.', 'She helps without expecting anything in return.', 'She helps, expecting nothing in return.', 'She helps and expects nothing in return.', '~Вона допомагає, нічого не очікуючи взамін.'],
    ]),
    L('Your town', [
      ['мешканець', 'resident', 'inhabitant'],
      ['ратуша', 'town hall', 'city hall'],
      ['будівля', 'building'],
      ['мер', 'mayor'],
      ['міст', 'bridge'],
      ['площа', 'square'],
    ], [
      ['Збудували новий міст.', 'A new bridge was built.', 'A new bridge has been built.', 'They built a new bridge.', 'They have built a new bridge.', '~Побудували новий міст.', '~Збудовано новий міст.'],
      ['Мешканці хочуть більше зелені.', 'The residents want more greenery.', 'Residents want more green space.', 'Residents want more greenery.', 'The residents want more green space.', 'The residents want more green spaces.'],
      ['На площі стоїть стара ратуша.', 'The old town hall stands on the square.', 'An old town hall stands in the square.', 'There is an old town hall on the square.', 'There is an old town hall in the square.', 'An old town hall stands on the square.', 'The old town hall stands in the square.'],
      ['Мер пообіцяв нові лавки.', 'The mayor promised new benches.', 'The mayor has promised new benches.', '~Мер обіцяв нові лавки.'],
      ['У цій будівлі колись була фабрика.', 'There used to be a factory in this building.', 'This building was once a factory.', 'This building used to be a factory.', 'There was once a factory in this building.', 'Once there was a factory in this building.', '~У цій будівлі раніше була фабрика.'],
    ]),
    L('Rules and laws', [
      ['водійські права', 'driving licence', "driver's license"],
      ['штраф', 'fine (ticket)', 'fine', 'ticket'],
      ['заборона', 'ban', 'prohibition'],
      ['правила', 'regulations / rules', 'regulations', 'rules'],
      ['покарання', 'punishment / penalty', 'punishment', 'penalty'],
      ['дозвіл', 'permit', 'permission'],
    ], [
      ['Тут не можна паркуватися.', 'You may not park here.', 'Parking is not allowed here.', 'You are not allowed to park here.', 'You cannot park here.', 'You must not park here.', 'Parking is forbidden here.', '~Тут заборонено паркуватися.'],
      ['Я отримала штраф за перевищення швидкості.', 'I got a speeding ticket.', 'I got a fine for speeding.', 'I got a speeding fine.', 'I was fined for speeding.', 'I received a fine for speeding.', 'I got a ticket for speeding.', '~Я отримав штраф за перевищення швидкості.', '~Я отримала штраф за швидкість.', '~Я отримав штраф за швидкість.'],
      ['У вас є водійські права?', 'Do you have a driving licence?', "Do you have a driver's license?", 'Have you got a driving licence?', "Have you got a driver's license?", 'Do you have a driving license?', '~Ви маєте водійські права?', '~У тебе є водійські права?'],
      ['Потрібен дозвіл на будівництво.', 'A building permit is needed.', 'You need a building permit.', 'A building permit is required.', 'You need planning permission.', 'Planning permission is needed.', 'We need a building permit.'],
      ['Правила змінюються щороку.', 'The regulations change every year.', 'The rules change every year.', 'The rules are changing every year.', 'Every year the rules change.'],
      ["У нас не п'ють алкоголю на вулиці.", 'Here people do not drink alcohol in the street.', 'We do not drink alcohol in the street here.', 'People here do not drink alcohol in the street.', 'We do not drink alcohol in the street.', "~У нас не п'ють алкоголь на вулиці."],
    ]),
  ], { title: 'Толока', lines: [
    ['Голова', 'Дякую, що прийшли! Сьогодні прибираємо парк.', 'Thank you for coming! Today we are cleaning the park.'],
    ['Дід Панас', 'А хто принесе борщ?', 'And who is bringing the borshch?'],
    ['Голова', 'Спочатку робота, потім борщ.', 'First work, then borshch.'],
    ['Дід Панас', 'У мій час борщ був спочатку.', 'In my day the borshch came first.'],
    ['Школярка', 'Я знайшла старий годинник!', 'I have found an old watch!'],
    ['Дід Панас', 'Це мій! Я загубив його тут у 1968 році.', 'It is mine! I lost it here in 1968.'],
    ['Школярка', 'Він ще йде!', 'It is still working!'],
    ['Дід Панас', 'Звичайно. Я ж теж іще йду.', 'Of course. I am still going too, you know.'],
  ], q: [['What are they doing?', ['Cleaning the park', 'Planting trees', 'Building a bridge']], ['What does the girl find?', ['A watch', 'A ring', 'A phone']], ['When did Panas lose it?', ['In 1968', 'Last year', 'In 1986']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>Numbers with nouns</h3>
    <p>Large numbers from five up take the genitive plural: <b>тисяча гривень, п'ять тисяч гривень, мільйон людей</b>.</p>
    <h3>Can afford</h3>
    <p><b>дозволити собі</b> + accusative = to afford: <b>Я не можу дозволити собі цю машину.</b></p>
    <h3>To lend, to borrow</h3>
    <p><b>позичити комусь</b> = to lend to someone, <b>позичити в когось</b> = to borrow from someone.</p>`, [
    L('Saving', [
      ['заощаджувати', 'to save (money)', 'to save'],
      ['витрачати', 'to spend', 'spend'],
      ['заощадження', 'savings'],
      ['бюджет', 'budget'],
      ['дозволити собі', 'to afford', 'can afford'],
      ['зайвий', 'unnecessary / extra', 'unnecessary', 'extra', 'spare'],
    ], [
      ['Я заощаджую на відпустку.', 'I am saving for a holiday.', 'I am saving up for a holiday.', 'I am saving for a vacation.', 'I am saving for the holidays.', 'I am saving money for a holiday.', 'I am saving up for a vacation.', 'I am saving money for a vacation.', 'I am saving for my holiday.', '~Я збираю гроші на відпустку.', '~Я відкладаю гроші на відпустку.'],
      ['Ми не можемо дозволити собі нову машину.', 'We cannot afford a new car.', 'We are not able to afford a new car.'],
      ['Я витрачаю забагато на їжу.', 'I spend too much on food.', 'I am spending too much on food.', 'I spend too much money on food.', '~Я витрачаю занадто багато на їжу.', '~Я витрачаю забагато грошей на їжу.'],
      ['Щомісяця я відкладаю двісті гривень.', 'Every month I put aside two hundred hryvnias.', 'Every month I save two hundred hryvnias.', 'I put aside two hundred hryvnias every month.', 'I save two hundred hryvnias every month.', 'Every month I set aside two hundred hryvnias.', 'I set aside two hundred hryvnias every month.', '~Кожного місяця я відкладаю двісті гривень.'],
      ['Наш бюджет обмежений.', 'Our budget is tight.', 'Our budget is limited.', 'We have a limited budget.', 'We are on a tight budget.', '~У нас обмежений бюджет.'],
      ['Вона витратила всі заощадження на подорож.', 'She spent all her savings on the trip.', 'She spent all her savings on a trip.', 'She has spent all her savings on the trip.', 'She spent all of her savings on the trip.', '~Вона витратила всі свої заощадження на подорож.'],
    ]),
    L('Prices and income', [
      ['ціна', 'price'],
      ['акція', 'special offer / campaign', 'special offer', 'offer', 'promotion', 'campaign'],
      ['податок', 'tax'],
      ['заробляти', 'to earn'],
      ['зрости', 'to rise', 'to grow'],
      ['плата', 'fee', 'charge'],
    ], [
      ['Ціни знову зросли.', 'Prices have gone up again.', 'Prices have risen again.', 'Prices rose again.', 'Prices went up again.', 'Prices have increased again.', 'The prices have gone up again.', '~Ціни знову піднялися.'],
      ['Студенти мають знижку.', 'Students get a discount.', 'Students have a discount.', 'There is a discount for students.', 'The students get a discount.', '~У студентів є знижка.'],
      ['Скільки заробляє вчитель?', 'How much does a teacher earn?', 'How much does a teacher make?', 'What does a teacher earn?', 'How much do teachers earn?', 'How much does the teacher earn?'],
      ['Ми платимо податки до кінця квітня.', 'We pay taxes by the end of April.', 'Taxes are due by the end of April.', 'We have to pay taxes by the end of April.', 'We pay our taxes by the end of April.', '~Ми сплачуємо податки до кінця квітня.'],
      ['За паркування є додаткова плата.', 'There is an extra charge for parking.', 'There is an additional fee for parking.', 'There is an additional charge for parking.', 'There is an extra fee for parking.', 'Parking costs extra.'],
    ]),
    L('Lending and paying', [
      ['позичити', 'to lend / to borrow', 'to lend', 'to borrow'],
      ['віддати', 'to give back / to give away', 'to give back', 'to give away'],
      ['борг', 'debt'],
      ['кредит', 'loan (from a bank)', 'loan', 'credit'],
      ['внесок', 'instalment / contribution', 'instalment', 'installment', 'contribution'],
      ['рахунки', 'bills'],
    ], [
      ['Позич мені сто гривень.', 'Lend me a hundred hryvnias.', 'Lend me one hundred hryvnias.', 'Lend me a hundred hryvnia.', 'Lend me 100 hryvnias.', 'Can you lend me a hundred hryvnias?', '~Позичте мені сто гривень.'],
      ["Я віддам тобі в п'ятницю.", 'I will pay you back on Friday.', 'I will give it back to you on Friday.', 'I will pay you on Friday.', 'I will return it to you on Friday.', "~Я поверну тобі в п'ятницю.", "~Я віддам вам у п'ятницю."],
      ['У нас кредит на тридцять років.', 'We have a thirty-year mortgage.', 'We have a thirty-year loan.', 'We have a loan for thirty years.', 'We have a 30-year mortgage.', 'We have a 30-year loan.', '~Ми маємо кредит на тридцять років.'],
      ['Він купив телевізор у кредит.', 'He bought the television on credit.', 'He bought a television on credit.', 'He bought a TV on credit.', 'He bought the TV on credit.', '~Він узяв телевізор у кредит.'],
      ['Я нарешті віддав борги.', 'I have finally paid off my debts.', 'I finally paid off my debts.', 'I have finally paid back my debts.', 'I finally paid back my debts.', '~Я нарешті віддала борги.', '~Я нарешті сплатив борги.', '~Я нарешті сплатила борги.'],
      ['Хто платить рахунки?', 'Who pays the bills?', 'Who is paying the bills?', '~Хто оплачує рахунки?'],
    ]),
  ], { title: 'Скарб', lines: [
    ['Гриць', 'Бабо, під яблунею скарб!', 'Grandma, there is treasure under the apple tree!'],
    ['Баба Настя', 'Який скарб?', 'What treasure?'],
    ['Гриць', 'Банка з грошима! Тисячі!', 'A jar of money! Thousands!'],
    ['Баба Настя', 'Покажи. Ех, це карбованці. Старі гроші.', 'Show me. Ah, these are karbovantsi. Old money.'],
    ['Гриць', 'На них нічого не можна купити?', "Can't you buy anything with them?"],
    ['Баба Настя', 'Тепер ні. А твій дід збирав на мотоцикл.', 'Not now. Your grandfather was saving for a motorbike.'],
    ['Гриць', 'І чому не купив?', 'And why did he not buy one?'],
    ['Баба Настя', 'Забув, під якою яблунею.', 'He forgot which apple tree it was under.'],
  ], q: [['What did Hryts find?', ['A jar of old money', 'Gold', 'A map']], ['What was Grandpa saving for?', ['A motorbike', 'A house', 'A cow']], ['Why did he not buy it?', ['He forgot where the money was', 'He bought a car', 'He changed his mind']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>Would</h3>
    <p><b>би / б</b> can move around the sentence: <b>я зробив би це, я б це зробив</b>. In an unreal condition it joins the first word: <b>якби</b>.</p>
    <h3>I want you to</h3>
    <p>To want somebody else to do something takes <b>щоб</b> + past form: <b>Я хочу, щоб ти прийшов</b> = I want you to come.</p>
    <h3>Wishes</h3>
    <p><b>Бажаю тобі щастя</b> = I wish you happiness. The thing wished is in the genitive: <b>здоров'я, любові, миру</b>.</p>`, [
    L('Wishes', [
      ['мрія', 'dream (wish)', 'dream'],
      ['побажання', 'wish'],
      ['щастя', 'happiness', 'luck'],
      ['сподіватися', 'to hope'],
      ['здійснитися', 'to come true'],
      ['шкодувати', 'to regret'],
    ], [
      ['Сподіваюся, буде сонячно.', 'I hope it will be sunny.', 'I hope there will be sun.', 'I hope that it will be sunny.', 'Hopefully it will be sunny.', 'I hope it is going to be sunny.', '~Сподіваюся, що буде сонячно.'],
      ['Моя мрія здійснилася.', 'My dream came true.', 'My dream has come true.', '~Моя мрія збулася.'],
      ['Бажаю тобі багато щастя.', 'I wish you a lot of happiness.', 'I wish you lots of luck.', 'I wish you much happiness.', 'I wish you lots of happiness.', 'I wish you a lot of luck.', '~Бажаю вам багато щастя.'],
      ['Я ні про що не шкодую.', 'I regret nothing.', 'I do not regret anything.', 'I have no regrets.'],
      ['Загадай бажання!', 'Make a wish!', '~Загадайте бажання!'],
    ]),
    L('What would you do?', [
      ['виграти', 'to win'],
      ['лотерея', 'lottery'],
      ['раптом', 'suddenly'],
      ['мільйон', 'million'],
      ['кинути', 'to throw / to quit', 'to throw', 'to quit'],
      ['хоробрий', 'brave', 'courageous'],
    ], [
      ['Що б ти зробив, якби виграв мільйон?', 'What would you do if you won a million?', 'What would you do if you won one million?', 'If you won a million, what would you do?', 'What would you have done if you had won a million?', '~Що б ти зробила, якби виграла мільйон?', '~Що ти зробив би, якби виграв мільйон?', '~Що ти зробила б, якби виграла мільйон?', '~Що б ви зробили, якби виграли мільйон?'],
      ['Я кинула б роботу й поїхала до Японії.', 'I would quit my job and go to Japan.', 'I would quit work and go to Japan.', 'I would leave my job and go to Japan.', '~Я кинув би роботу й поїхав до Японії.', '=Я б кинула роботу й поїхала до Японії.', '~Я б кинув роботу й поїхав до Японії.'],
      ['Якби я був хоробріший, я сказав би їй правду.', 'If I were braver, I would tell her the truth.', 'If I was braver, I would tell her the truth.', 'I would tell her the truth if I were braver.', '~Якби я була хоробріша, я сказала б їй правду.', '~Якби я був сміливіший, я сказав би їй правду.', '~Якби я була сміливіша, я сказала б їй правду.', '~Якби я був хоробрішим, я сказав би їй правду.'],
      ['На твоєму місці я б почекала.', 'In your place I would wait.', 'If I were you, I would wait.', 'I would wait if I were you.', 'In your shoes I would wait.', 'In your place, I would have waited.', '~На твоєму місці я б почекав.', '~На вашому місці я б почекала.', '~На вашому місці я б почекав.', '~Я б на твоєму місці почекав.'],
      ['Якби не дощ, ми пішли б гуляти.', 'If it were not for the rain, we would go for a walk.', 'If not for the rain, we would go for a walk.', 'If it was not for the rain, we would go for a walk.', 'If it had not been for the rain, we would have gone for a walk.', '=Якби не дощ, ми б пішли гуляти.'],
    ]),
    L('The future', [
      ['мета', 'goal / aim', 'goal', 'aim'],
      ['досягти', 'to achieve', 'to reach'],
      ['рішення', 'decision / solution', 'decision', 'solution'],
      ['шанс', 'chance', 'opportunity'],
      ['стати', 'to become / to stand', 'to become', 'to stand'],
      ['намір', 'intention'],
    ], [
      ['Я хочу, щоб ти була щаслива.', 'I want you to be happy.', '~Я хочу, щоб ти був щасливий.', '~Я хочу, щоб ти була щасливою.', '~Я хочу, щоб ти був щасливим.', '~Я хочу, щоб ви були щасливі.'],
      ['Ким ти хочеш стати?', 'What do you want to be?', 'What do you want to become?', 'Who do you want to become?', 'Who do you want to be?', 'What would you like to be?', 'What would you like to become?', '~Ким ви хочете стати?', '~Ким ти хочеш бути?'],
      ['Вона досягла своєї мети.', 'She achieved her goal.', 'She has achieved her goal.', 'She reached her goal.', 'She has reached her goal.', 'She achieved her aim.', '~Вона досягнула своєї мети.'],
      ['Ми прийняли важке рішення.', 'We made a difficult decision.', 'We made a hard decision.', 'We have made a difficult decision.', 'We took a difficult decision.', 'We have made a hard decision.', '~Ми ухвалили важке рішення.', '~Ми прийняли складне рішення.'],
      ['Другий шанс буває рідко.', 'A second chance rarely comes.', 'A second chance rarely happens.', 'Second chances are rare.', 'You rarely get a second chance.', 'A second chance is rare.', 'There is rarely a second chance.'],
    ]),
  ], { title: 'Золота рибка', lines: [
    ['Рибка', 'Відпусти мене, і я виконаю три твої бажання.', 'Let me go, and I will grant you three wishes.'],
    ['Рибалка', 'Добре. Хочу, щоб сусід теж спіймав рибу.', 'All right. I want my neighbour to catch a fish too.'],
    ['Рибка', 'Дивне бажання. Друге?', 'A strange wish. The second?'],
    ['Рибалка', 'Щоб його риба теж говорила.', 'I want his fish to talk too.'],
    ['Рибка', 'А третє?', 'And the third?'],
    ['Рибалка', 'Щоб вона більше не замовкала.', 'I want it never to be quiet again.'],
    ['Рибка', 'Навіщо тобі це?', 'What do you want that for?'],
    ['Рибалка', 'Він грає на трубі о шостій ранку.', 'He plays the trumpet at six in the morning.'],
  ], q: [['How many wishes does he get?', ['Three', 'One', 'Seven']], ['What does he want for the neighbour?', ['A fish that never stops talking', 'A new boat', 'A trumpet']], ['What is his problem with the neighbour?', ['The trumpet at six', 'His fish', 'His dog']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>Reported speech</h3>
    <p>Ukrainian keeps the tense of the original words: <b>Він сказав, що хворий</b> = he said that he was ill (he said “I am ill”).</p>
    <h3>Told to</h3>
    <p>A reported command uses <b>щоб</b>: <b>Вона сказала, щоб я почекав</b> = she told me to wait.</p>
    <h3>While and when</h3>
    <p><b>Коли я спав, подзвонив телефон</b>: the long background is imperfective, the event is perfective.</p>`, [
    L('Accidents', [
      ['зламати', 'to break (a bone, a rule)', 'to break'],
      ['впасти', 'to fall', 'to fall down'],
      ['швидка', 'ambulance', 'quick'],
      ['поранений', 'injured', 'wounded'],
      ['пожежа', 'fire (disaster)', 'fire'],
      ['рятувати', 'to rescue', 'to save'],
    ], [
      ['Він зламав руку на лижах.', 'He broke his arm skiing.', 'He broke his arm while skiing.', 'He broke his arm while he was skiing.', 'He has broken his arm skiing.', 'He broke his hand skiing.'],
      ['Я впала на льоду.', 'I fell on the ice.', 'I fell down on the ice.', 'I have fallen on the ice.', '~Я впав на льоду.'],
      ["Швидка приїхала через п'ять хвилин.", 'The ambulance came after five minutes.', 'The ambulance arrived after five minutes.', 'The ambulance arrived in five minutes.', 'The ambulance came in five minutes.', 'The ambulance came five minutes later.', 'The ambulance arrived five minutes later.', "~Швидка приїхала за п'ять хвилин."],
      ['На щастя, ніхто не постраждав.', 'Fortunately nobody was hurt.', 'Luckily no one was injured.', 'Fortunately nobody was injured.', 'Fortunately no one was injured.', 'Luckily nobody was hurt.', 'Fortunately no one was hurt.', 'Luckily no one was hurt.', 'Luckily nobody was injured.'],
      ['Пожежники врятували кота з вогню.', 'The firefighters rescued a cat from the fire.', 'The firefighters saved a cat from the fire.', 'The firemen rescued a cat from the fire.', 'The firefighters rescued the cat from the fire.', 'Firefighters saved a cat from the fire.', '~Пожежники врятували кота від вогню.'],
    ]),
    L('Surprises', [
      ['сюрприз', 'surprise'],
      ['здивований', 'surprised', 'astonished'],
      ['дивний', 'strange', 'odd', 'weird'],
      ['зникнути', 'to disappear', 'to vanish'],
      ['виявитися', 'to turn out'],
      ['неймовірний', 'incredible', 'amazing'],
    ], [
      ['Коли я повернувся, двері були відчинені.', 'When I came back, the door was open.', 'When I got back, the door was open.', 'When I returned, the door was open.', 'The door was open when I came back.', 'The door was open when I got back.', '~Коли я повернулася, двері були відчинені.'],
      ['Виявилося, що це був вітер.', 'It turned out that it was the wind.', 'It turned out to be the wind.', 'It turned out it was the wind.', 'It turned out that it had been the wind.'],
      ['Мій гаманець зник.', 'My wallet disappeared.', 'My wallet has disappeared.', 'My wallet is gone.', 'My wallet is missing.', 'My wallet has vanished.', '~У мене зник гаманець.'],
      ['Ми почули дивний звук.', 'We heard a strange sound.', 'We heard a strange noise.', 'We heard an odd sound.', 'We heard a weird sound.', 'We heard a weird noise.'],
      ["Я була здивована, що ти мене пам'ятаєш.", 'I was surprised that you remembered me.', 'I was surprised that you remember me.', 'I was surprised you remembered me.', 'I was surprised you remember me.', "~Я був здивований, що ти мене пам'ятаєш.", "~Я здивувалася, що ти мене пам'ятаєш.", "~Я здивувався, що ти мене пам'ятаєш."],
    ]),
    L('What people said', [
      ['сказати', 'to say / to tell (once)', 'to say', 'to tell'],
      ['запитати', 'to ask'],
      ['відповісти', 'to answer', 'to reply'],
      ['чутка', 'rumour', 'rumor', 'gossip'],
      ['таємниця', 'secret', 'mystery'],
      ['брехати', 'to lie'],
    ], [
      ['Він сказав, що хворий.', 'He said that he was ill.', 'He said he was sick.', 'He said he was ill.', 'He said that he was sick.', 'He said that he is ill.', 'He said that he is sick.', 'He said he is sick.', '~Він сказав, що він хворий.'],
      ['Вона запитала мене, де я живу.', 'She asked me where I lived.', 'She asked me where I live.', '~Вона спитала мене, де я живу.'],
      ['Мама сказала, щоб я її почекав.', 'Mum told me to wait for her.', 'My mum told me to wait for her.', 'Mum said to wait for her.', 'Mum said that I should wait for her.', '~Мама сказала, щоб я її почекала.', '~Мама сказала, щоб я на неї почекав.', '~Мама сказала, щоб я на неї почекала.'],
      ['Нікому не кажи, це таємниця.', 'Do not tell anyone, it is a secret.', "Don't tell anyone, it is a secret.", 'Do not tell anybody, it is a secret.', 'Do not tell anyone, this is a secret.', '~Нікому не кажіть, це таємниця.', '~Нікому не кажи, це секрет.'],
      ['Я знала, що ти брешеш.', 'I knew that you were lying.', 'I knew you were lying.', '~Я знав, що ти брешеш.'],
    ]),
  ], { title: 'Хто в саду?', lines: [
    ['Зоряна', 'Учора вночі я почула кроки в саду.', 'Last night I heard footsteps in the garden.'],
    ['Назар', 'І що ти зробила?', 'And what did you do?'],
    ['Зоряна', 'Взяла сковорідку й вийшла надвір.', 'I took a frying pan and went outside.'],
    ['Назар', 'Сама? І хто там був?', 'Alone? And who was there?'],
    ['Зоряна', 'Їжак. Великий, як капуста.', 'A hedgehog. As big as a cabbage.'],
    ['Назар', 'І він утік?', 'And did it run away?'],
    ['Зоряна', 'Ні. Він їв котячий корм, а кіт сидів поруч і дивився.', 'No. It was eating the cat food, and the cat was sitting beside it, watching.'],
    ['Назар', 'Наш хоробрий охоронець!', 'Our brave guard!'],
  ], q: [['What did Zoriana hear?', ['Footsteps', 'Music', 'A scream']], ['What did she take with her?', ['A frying pan', 'A torch', 'A phone']], ['Who was eating the cat food?', ['A hedgehog', 'A thief', 'The cat']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>You had better</h3>
    <p><b>Краще</b> + verb: <b>Краще залишся вдома</b> = you had better stay at home. <b>Раджу тобі …</b> = I advise you to …</p>
    <h3>Negative commands</h3>
    <p>“Do not” takes the imperfective: <b>Зроби це!</b> Do it! <b>Не роби цього!</b> Do not do it! <b>Купи → Не купуй.</b></p>
    <h3>However, although</h3>
    <p><b>проте</b> or <b>однак</b> = however, <b>хоча</b> = although: <b>Хоча йшов дощ, ми пішли.</b></p>`, [
    L('Giving advice', [
      ['порада', 'advice', 'piece of advice'],
      ['спробувати', 'to try'],
      ['краще', 'better / had better', 'better', 'had better'],
      ['хвилюватися', 'to worry'],
      ['почекати', 'to wait (a while)', 'to wait'],
      ['слушний', 'apt / right', 'right', 'apt', 'valid'],
    ], [
      ['Не хвилюйся, все буде добре.', 'Do not worry, everything will be fine.', "Don't worry, everything will be all right.", 'Do not worry, everything will be all right.', 'Do not worry, it will be fine.', 'Do not worry, it will be all right.', 'Do not worry, everything will be OK.', '~Не хвилюйтеся, все буде добре.', '~Не переживай, все буде добре.'],
      ['Краще залишся вдома.', 'You had better stay at home.', 'It is better to stay at home.', 'Better stay at home.', 'You had better stay home.', 'It is better to stay home.', 'Better stay home.', 'It would be better to stay at home.', '~Краще залиштеся вдома.'],
      ['Спробуй ще раз.', 'Try again.', 'Try once more.', 'Try one more time.', 'Try it again.', 'Give it another try.', '~Спробуйте ще раз.'],
      ['Я дам тобі добру пораду.', 'I will give you some good advice.', 'I will give you good advice.', 'I will give you a good piece of advice.', 'Let me give you some good advice.', '~Я дам вам добру пораду.', '~Я дам тобі гарну пораду.', '~Я дам тобі хорошу пораду.'],
      ['Не купуй цього, це марна трата грошей.', 'Do not buy it, it is a waste of money.', "Don't buy it, it is a waste of money.", 'Do not buy this, it is a waste of money.', 'Do not buy that, it is a waste of money.', '~Не купуй це, це марна трата грошей.', '~Не купуйте цього, це марна трата грошей.'],
    ]),
    L('Stress and problems', [
      ['проблема', 'problem'],
      ['впоратися', 'to manage', 'to cope'],
      ['стрес', 'stress'],
      ['спокій', 'calm / peace', 'calm', 'peace'],
      ['підтримка', 'support'],
      ['перебільшувати', 'to exaggerate', 'exaggerate'],
    ], [
      ['Ти впораєшся, я впевнена.', 'You will manage, I am sure.', 'You will cope, I am sure.', 'You can do it, I am sure.', 'I am sure you will manage.', 'You will do it, I am sure.', 'You will make it, I am sure.', '~Ти впораєшся, я впевнений.', '~Ви впораєтеся, я впевнена.', '~Ви впораєтеся, я впевнений.'],
      ['Мені треба трохи спокою.', 'I need a little peace.', 'I need some peace.', 'I need some peace and quiet.', 'I need a bit of peace.', 'I need a little peace and quiet.', '~Мені потрібно трохи спокою.'],
      ['Розмова з другом допомагає від стресу.', 'Talking to a friend helps with stress.', 'A conversation with a friend helps with stress.', 'A chat with a friend helps with stress.', 'Talking to a friend relieves stress.'],
      ['Не перебільшуй, це просто дощ.', 'Do not exaggerate, it is only rain.', "Don't exaggerate, it is only rain.", 'Do not exaggerate, it is just rain.', 'Stop exaggerating, it is just rain.', '~Не перебільшуйте, це просто дощ.', '~Не перебільшуй, це лише дощ.'],
      ['Хоча в неї були проблеми, вона ніколи не скаржилася.', 'Although she had problems, she never complained.', 'Even though she had problems, she never complained.', 'Though she had problems, she never complained.', 'She never complained, although she had problems.'],
    ]),
    L('Recommendations', [
      ['порекомендувати', 'to recommend'],
      ['варто', 'it is worth'],
      ['уникати', 'to avoid'],
      ['розчарований', 'disappointed'],
      ["обов'язково", 'definitely / without fail', 'definitely', 'without fail', 'absolutely'],
      ['особливий', 'special', 'particular'],
    ], [
      ['Можете порекомендувати добрий ресторан?', 'Can you recommend a good restaurant?', 'Could you recommend a good restaurant?', 'Can you suggest a good restaurant?', '~Можете порадити добрий ресторан?', '~Можете порекомендувати хороший ресторан?', '~Можеш порекомендувати добрий ресторан?'],
      ["Обов'язково спробуйте вареники!", 'You must try the varenyky!', 'Definitely try the varenyky!', 'Be sure to try the varenyky!', 'You must try varenyky!', 'Definitely try varenyky!', 'You have to try the varenyky!', 'You have to try varenyky!', 'Make sure you try the varenyky!', "~Обов'язково спробуй вареники!"],
      ['Уникай центру у вихідні.', 'Avoid the centre at weekends.', 'Avoid the center on weekends.', 'Avoid the city centre at weekends.', 'Avoid the city center on weekends.', 'Avoid the centre at the weekend.', 'Avoid the centre on weekends.', 'Avoid the town centre at weekends.', '~Уникайте центру у вихідні.'],
      ['Ми були трохи розчаровані.', 'We were a little disappointed.', 'We were a bit disappointed.', 'We were slightly disappointed.', 'We were somewhat disappointed.'],
      ['Варто прийти раніше.', 'It is worth coming earlier.', 'It is worth coming early.', 'It is worth arriving early.', 'You should come earlier.', 'You should come early.'],
    ]),
  ], { title: 'Порада таксиста', lines: [
    ['Таксист', 'Щось ви сумна. Погана новина?', 'You look sad. Bad news?'],
    ['Ліза', 'Не знаю, чи погоджуватися на роботу в іншому місті.', "I don't know whether to accept a job in another city."],
    ['Таксист', 'Киньте монету.', 'Toss a coin.'],
    ['Ліза', 'Це ж серйозне рішення!', 'But it is a serious decision!'],
    ['Таксист', 'Монета не вирішує. Але поки вона летить, ви зрозумієте, чого хочете.', 'The coin does not decide. But while it is in the air, you will understand what you want.'],
    ['Ліза', 'Добре. Кидаю…', 'All right. I am tossing it…'],
    ['Таксист', 'І?', 'And?'],
    ['Ліза', 'Везіть мене на вокзал!', 'Take me to the station!'],
  ], q: [["What is Liza's problem?", ['A decision about a job', 'A lost coin', 'A late train']], ['What does the driver advise?', ['Tossing a coin', 'Calling her mother', 'Waiting a year']], ['What does she decide?', ['To go', 'To stay', 'To become a taxi driver']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'квартиру': 'flat', 'балконом': 'balcony', 'оренду': 'rent', 'десятого': 'tenth', 'числа': 'day of the month, date', 'дозволяє': 'allows',
  'тримати': 'to keep / to hold', 'собак': 'dogs', 'мебльована': 'furnished', 'тисячі': 'thousand(s)', 'першому': 'first (floor)',
  'учорашнього': "yesterday's", 'дня': 'day', 'дах': 'roof', 'протікає': 'leaks', 'сусід': 'neighbour', 'згори': 'from above', 'страшенно': 'terribly',
  'шумить': 'makes noise', 'стелі': 'ceiling', 'мокра': 'wet', 'пляма': 'stain', 'має': 'has', 'спакували': '(we) packed', 'сорок': 'forty',
  'коробок': 'boxes', 'приїдуть': '(they) will arrive', 'нам': 'to us', 'кухню': 'kitchen', 'якби': 'if (unreal)', 'мав': 'had (man)',
  'зате': 'but then, on the plus side', 'вид': 'view', 'сходи': 'stairs', 'сюди': 'here (to here)', 'піднялися': '(we) got up, climbed',
  'краном': 'by crane', 'їде': 'leaves, goes', 'десяти': 'ten', 'склала': 'passed (woman)', 'водійські': 'driving', 'права': 'licence (rights)',
  'склав': 'passed (man)', 'моїм': 'my', 'улюбленим': 'favourite', 'предметом': 'subject', 'історія': 'history, story', 'учні': 'pupils',
  'бояться': '(they) are afraid', 'цього': 'this (object)', 'вчителя': 'teacher', 'отримав': '(I / he) got (man)', 'погану': 'bad', 'оцінку': 'mark',
  'математики': 'maths', 'записався': '(I) signed up (man)', 'кулінарії': 'cooking', 'відбуваються': '(they) take place', 'якого': 'what (of what)',
  'рівня': 'level', 'нудна': 'boring', 'заснула': '(I) fell asleep (woman)', 'відвідування': 'attendance', "обов'язкове": 'compulsory',
  'помилок': 'mistakes', 'спочатку': 'at first', 'читання': 'reading', 'допомагає': 'helps', "запам'ятовувати": 'to memorise', 'слова': 'words',
  'повільніше': 'more slowly', 'через': 'in (time) / because of', 'говорить': 'speaks', 'літера': 'letter', 'ї': 'ї (the letter)',
  'українській': 'Ukrainian (language)', 'ній': 'it, her (after a preposition)', 'крапки': 'dots', 'думаєте': '(you) think', 'одна': 'one',
  'крапка': 'dot', 'сумувала': 'was sad, lonely', 'теорія': 'theory', 'насправді': 'actually', 'звуки': 'sounds', 'та': 'and', 'тобто': 'so, that is',
  'вдвох': 'two together', 'прочитайте': 'read (command)', 'їжак': 'hedgehog', 'їжу': 'food', 'чека': 'receipt', 'рукаві': 'sleeve',
  'закінчилася': 'ran out', 'пошкоджена': 'damaged', 'поговорити': 'to have a talk', 'менеджером': 'manager', 'неприємне': 'unpleasant',
  'чекаю': '(I) wait', 'відповідь': 'answer', 'пообіцяли': '(they) promised', 'втрачаю': '(I) am losing', 'незадоволена': 'dissatisfied',
  'цією': 'this', 'послугою': 'service', 'замовив': '(I) ordered (man)', 'лампу': 'lamp', 'безкоштовна': 'free', 'відправлено': 'sent',
  'кошику': 'basket', 'речі': 'things', 'замість': 'instead of', 'сорочки': 'shirt', 'надіслали': '(they) sent', 'папугу': 'parrot', 'ним': 'him',
  'казали': '(you / they) said', 'мовчить': 'is silent', 'купуй': 'buy (command)', 'попередній': 'previous', 'господар': 'owner', 'навчив': 'taught',
  'сказали': 'told', 'запрошую': '(I) invite', 'вечерю': 'dinner', 'зустріньмося': "let's meet", 'гості': 'guests', 'залишилися': '(they) stayed',
  'третьої': "third, three o'clock", 'приходь': 'come (command)', 'сваримося': '(we) argue', 'дурниці': 'silly things', 'вибач': 'sorry',
  'образити': 'to offend', 'розмовляють': '(they) talk', 'одне': 'one, each (одне з одним = with each other)', 'одним': 'other',
  'зрештою': 'in the end', 'помирилися': '(they) made up', 'пробачу': '(I) will forgive', 'закохався': '(I) fell in love (man)', 'першого': 'first',
  'погляду': 'sight', 'кохаю': '(I) love', 'довіряє': 'trusts', 'хлопець': 'boyfriend', 'ревнує': 'is jealous', 'кота': 'cat', 'застряг': 'got stuck',
  'чудово': 'wonderful', 'саме': 'exactly, of all things', 'христино': 'Khrystyna (name)', 'розмовляємо': '(we) talk', 'чим': 'what (with what)',
  'помідорами': 'tomatoes', 'улюблений': 'favourite', 'половину': 'half', 'ображена': 'offended', 'поїхав': 'set off (man)',
  'натисни': 'press (command)', 'доїли': '(we) finished eating', 'грає': 'plays', 'головну': 'main', 'тривала': 'lasted', 'глядачі': 'audience',
  'аплодували': '(they) applauded', 'стоячи': 'standing', 'самотність': 'loneliness', 'вийшов': 'came out (man)', 'сцену': 'stage', 'останній': 'last',
  'вірші': 'poems', 'ліни': 'Lina (name)', 'костенко': 'Kostenko (poet)', 'головний': 'main (hero)', 'гине': 'dies', 'поверни': 'return (command)',
  'бібліотеки': 'library', 'леся': 'Lesya (name)', 'українка': "Ukrainka (poet's pen name)", 'дитинства': 'childhood',
  'прочитати': 'to read (finished)', 'співаю': '(I) sing', 'душі': 'shower', 'зачинений': 'closed', 'картину': 'picture',
  'намалювали': '(they) painted', 'києві': 'Kyiv', 'концерті': 'concert', 'народної': 'folk', 'музики': 'music', 'забути': 'to forget',
  'пісню': 'song', 'починаємо': '(we) start', 'гамлет': 'Hamlet', 'заторі': 'traffic jam', 'текст': 'text, lines', 'прибиральниця': 'cleaner',
  'чує': 'hears', 'щовечора': 'every evening', 'бути': 'to be', 'помийте': 'wash (command)', 'шекспіра': 'Shakespeare', 'шкода': 'a pity',
  'критики': 'critics', 'написали': '(they) wrote', 'найживіший': 'liveliest', 'щомісяця': 'every month', 'збираємо': '(we) collect',
  'притулку': 'shelter', 'волонтери': 'volunteers', 'літнім': 'elderly', 'людям': 'people', 'потрібно': 'needed', 'рук': 'hands', 'спільна': 'common',
  'чекаючи': 'waiting for, expecting', 'взамін': 'in return', 'збудували': '(they) built', 'мешканці': 'residents', 'хочуть': '(they) want',
  'зелені': 'greenery', 'площі': 'square', 'стара': 'old', 'старі': 'old', 'пообіцяв': 'promised (man)', 'нові': 'new', 'лавки': 'benches',
  'будівлі': 'building', 'фабрика': 'factory', 'паркуватися': 'to park', 'отримала': '(I) got (woman)', 'перевищення': 'exceeding', 'швидкості': 'speed',
  'будівництво': 'construction', 'змінюються': '(they) change', "п'ють": '(they) drink', 'алкоголю': 'alcohol', 'прибираємо': '(we) clean',
  'принесе': 'will bring', 'годинник': 'watch', 'загубив': '(I) lost (man)', '1968': 'nineteen sixty-eight', 'іще': 'still', 'заощаджую': '(I) save',
  'можемо': '(we) can', 'дозволити': 'to allow, to afford', 'собі': 'oneself', 'машину': 'car', 'витрачаю': '(I) spend', 'забагато': 'too much',
  'відкладаю': '(I) put aside', 'двісті': 'two hundred', 'обмежений': 'limited, tight', 'витратила': 'spent (woman)', 'ціни': 'prices',
  'зросли': '(they) rose', 'студенти': 'students', 'мають': '(they) have', 'знижку': 'discount', 'заробляє': 'earns', 'платимо': '(we) pay',
  'податки': 'taxes', 'кінця': 'end', 'квітня': 'April', 'паркування': 'parking', 'додаткова': 'extra', 'позич': 'lend (command)',
  'віддам': '(I) will give back', 'нарешті': 'finally', 'віддав': '(I) gave back, paid off (man)', 'борги': 'debts', 'платить': 'pays',
  'бабо': 'Granny', 'яблунею': 'apple tree', 'скарб': 'treasure', 'банка': 'jar', 'грошима': 'money', 'покажи': 'show (command)', 'ех': 'oh well',
  'карбованці': 'karbovantsi (old money)', 'них': 'them', 'збирав': 'was saving', 'мотоцикл': 'motorbike', 'якою': 'which', 'сподіваюся': '(I) hope',
  'сонячно': 'sunny', 'здійснилася': 'came true', 'бажаю': '(I) wish', 'шкодую': '(I) regret', 'загадай': 'make (a wish)', 'бажання': 'wish',
  'зробив': 'did (man)', 'виграв': 'won (man)', 'кинула': '(I) would quit (woman)', 'японії': 'Japan', 'хоробріший': 'braver',
  'сказав': 'said, told (man)', 'правду': 'truth', 'твоєму': 'your', 'почекала': 'waited (woman)', 'пішли': '(we) went', 'гуляти': 'to take a walk',
  'ким': 'whom, what', 'досягла': 'achieved (woman)', 'своєї': "one's own", 'мети': 'goal', 'прийняли': '(we) made, took', 'важке': 'difficult',
  'другий': 'second', 'друге': 'second', 'буває': 'happens', 'рідко': 'rarely', 'відпусти': 'let go (command)', 'виконаю': '(I) will fulfil',
  'твої': 'your', 'спіймав': 'caught (man)', 'дивне': 'strange', 'говорила': 'talked', 'третє': 'third', 'замовкала': 'fell silent',
  'трубі': 'trumpet', 'шостій': "six o'clock", 'зламав': 'broke (man)', 'лижах': 'skis', 'впала': 'fell (woman)', 'льоду': 'ice',
  'приїхала': 'came (by vehicle)', 'ніхто': 'nobody', 'постраждав': 'got hurt', 'пожежники': 'firefighters', 'врятували': '(they) rescued',
  'вогню': 'fire', 'відчинені': 'open', 'виявилося': 'it turned out', 'гаманець': 'wallet', 'зник': 'disappeared', 'почули': '(we) heard',
  'звук': 'sound', 'здивована': 'surprised', "пам'ятаєш": '(you) remember', 'запитала': 'asked (woman)', 'почекав': 'waited (man)',
  'нікому': 'to nobody', 'кажи': 'say (command)', 'брешеш': '(you) lie', 'вночі': 'at night', 'почула': '(I) heard (woman)', 'кроки': 'footsteps',
  'саду': 'garden', 'взяла': 'took (woman)', 'сковорідку': 'frying pan', 'надвір': 'outside', 'утік': 'ran away', 'котячий': "cat's",
  'корм': 'pet food', 'сидів': 'sat (man)', 'поруч': 'beside', 'дивився': 'watched (man)', 'охоронець': 'guard',
  'хвилюйся': "worry (не хвилюйся = don't worry)", 'залишся': 'stay (command)', 'спробуй': 'try (command)', 'спробуйте': 'try (command)',
  'раз': 'time (ще раз = again)', 'дам': '(I) will give', 'пораду': 'advice', 'марна': 'pointless', 'трата': 'waste', 'впораєшся': '(you) will manage',
  'впевнена': 'sure', 'спокою': 'calm', 'другом': 'friend', 'стресу': 'stress', 'перебільшуй': 'exaggerate (command)', 'хоча': 'although',
  'проблеми': 'problems', 'скаржилася': 'complained', 'уникай': 'avoid (command)', 'центру': 'centre', 'розчаровані': 'disappointed', 'погана': 'bad',
  'іншому': 'another', 'киньте': 'toss (command)', 'монету': 'coin', 'монета': 'coin', 'серйозне': 'serious', 'вирішує': 'decides',
  'поки': 'while / until', 'летить': 'flies', 'зрозумієте': '(you) will understand', 'чого': 'what (of what)', 'кидаю': '(I) throw',
  'везіть': 'take, drive (command)',
});
})();
