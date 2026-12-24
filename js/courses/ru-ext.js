// OpenLingo: Russian course, part 2. Adds a third lesson to units 1–6, units 7–10, a story for every unit and more hints.
// Loaded after ru.js. New lessons are appended so saved progress keeps its ids.
{
const C = window.OL_COURSES.ru;
const L3 = [
  {
    title: 'Where are you from?',
    tip: `<h3>Countries and nationalities</h3><p>Nationalities have male and female forms and are lower-case: <b>американец / американка</b>, <b>англичанин / англичанка</b>; Russian is an adjective: <b>русский / русская</b>. <b>Откуда ты?</b> = Where are you from? Answer with <b>из</b> + genitive: <b>Я из Америки.</b> “In England” = <b>в Англии</b>.</p><p>In writing, a dash replaces the missing “is” between two nouns: <b>Россия — большая страна.</b></p>`,
    words: [
      ['страна', 'country'],
      ['Англия', 'England'],
      ['Америка', 'America'],
      ['откуда', 'where from', 'from where'],
      ['американец', 'American (man)', 'American'],
      ['русская', 'Russian (woman)', 'Russian'],
      ['жить', 'to live'],
    ],
    sents: [
      ['Откуда ты?', 'Where are you from?', 'Where do you come from?'],
      ['Я из Америки.', 'I am from America.', 'I come from America.', 'I am from the United States.', 'I am from the US.', 'I am from the USA.'],
      ['Он американец.', 'He is American.', 'He is an American.'],
      ['Она русская.', 'She is Russian.'],
      ['Я живу в Англии.', 'I live in England.', 'I am living in England.'],
      ['Россия — большая страна.', 'Russia is a big country.', 'Russia is a large country.'],
    ],
  },
  {
    title: 'Age and looks',
    tip: `<h3>Age</h3><p>Russian says “to me twenty years”: <b>Мне двадцать лет.</b> Ask: <b>Сколько тебе лет?</b> The word for “years” changes with the number: <b>один год, два / три / четыре года, пять … двадцать лет</b>, <b>двадцать один год</b>.</p><h3>Adjectives</h3><p>Long-form adjectives agree with the noun: <b>старый дом, старая книга, старое окно</b>. Some have a short form used after the subject: <b>Мы счастливы.</b></p>`,
    words: [
      ['год', 'year'],
      ['молодой', 'young'],
      ['старый', 'old'],
      ['красивый', 'beautiful', 'handsome', 'pretty'],
      ['добрый', 'kind', 'good'],
      ['счастливый', 'happy'],
      ['дедушка', 'grandfather', 'grandpa'],
      ['бабушка', 'grandmother', 'grandma'],
    ],
    sents: [
      ['Сколько тебе лет?', 'How old are you?', 'What is your age?'],
      ['Мне двадцать лет.', 'I am twenty years old.', 'I am twenty.', 'I am 20.', 'I am 20 years old.'],
      ['Мой дедушка старый.', 'My grandfather is old.', 'My grandpa is old.'],
      ['Он очень добрый.', 'He is very kind.', 'He is very nice.', 'He is really kind.'],
      ['Она красивая.', 'She is beautiful.', 'She is pretty.'],
      ['Мы счастливы.', 'We are happy.'],
      ['Моя бабушка молодая.', 'My grandmother is young.', 'My grandma is young.'],
    ],
  },
  {
    title: 'At the restaurant',
    tip: `<h3>Meals</h3><p><b>завтрак</b> (breakfast), <b>обед</b> (lunch), <b>ужин</b> (dinner). Verbs: <b>завтракать, обедать, ужинать</b>: <b>Мы ужинаем в ресторане.</b></p><h3>Ordering</h3><p><b>Меню, пожалуйста. Счёт, пожалуйста.</b> To order: <b>Я хочу заказать суп</b> or simply <b>Я буду суп</b> (“I’ll have soup”).</p><h3>Past of “to be”</h3><p><b>был</b> (m.), <b>была</b> (f.), <b>было</b> (n.), <b>были</b> (pl.): <b>Обед был очень вкусный.</b></p>`,
    words: [
      ['завтрак', 'breakfast'],
      ['обед', 'lunch'],
      ['ужин', 'dinner', 'supper'],
      ['меню', 'menu'],
      ['счёт', 'bill', 'check'],
      ['официант', 'waiter'],
      ['ресторан', 'restaurant'],
    ],
    sents: [
      ['Меню, пожалуйста.', 'The menu, please.', 'Menu, please.', 'Can I have the menu, please?'],
      ['Счёт, пожалуйста.', 'The bill, please.', 'The check, please.'],
      ['Завтрак в восемь.', 'Breakfast is at eight.', 'Breakfast is at eight o’clock.'],
      ['Мы ужинаем в ресторане.', 'We have dinner at the restaurant.', 'We are having dinner at the restaurant.', 'We eat dinner at the restaurant.', 'We dine at the restaurant.'],
      ['Я хочу заказать суп.', 'I want to order soup.', 'I want to order a soup.', 'I would like to order soup.', 'I would like to order a soup.'],
      ['Обед был очень вкусный.', 'Lunch was very tasty.', 'The lunch was very tasty.', 'Lunch was very delicious.', 'Lunch was delicious.'],
    ],
  },
  {
    title: 'Up to 100',
    tip: `<h3>Tens and hundreds</h3><table><tr><td>20 двадцать</td><td>30 тридцать</td><td>40 сорок</td><td>50 пятьдесят</td></tr><tr><td>60 шестьдесят</td><td>70 семьдесят</td><td>80 восемьдесят</td><td>90 девяносто</td></tr><tr><td>100 сто</td><td>21 двадцать один</td><td></td><td></td></tr></table><p>After 5–20 and round tens, nouns take the genitive plural: <b>двадцать евро, сто человек</b> (человек is the special plural form after numbers).</p><h3>Weekdays</h3><p><b>понедельник, вторник, среда, четверг, пятница, суббота, воскресенье</b>. “On Monday” = <b>в понедельник</b>; “on Wednesday” = <b>в среду</b>. “From … to …” = <b>с понедельника до пятницы</b>.</p>`,
    words: [
      ['двадцать', 'twenty'],
      ['тридцать', 'thirty'],
      ['пятьдесят', 'fifty'],
      ['сто', 'hundred', 'one hundred', 'a hundred'],
      ['понедельник', 'Monday'],
      ['среда', 'Wednesday'],
      ['пятница', 'Friday'],
    ],
    sents: [
      ['Мне тридцать лет.', 'I am thirty years old.', 'I am thirty.', 'I am 30.'],
      ['Книга стоит двадцать евро.', 'The book costs twenty euros.', 'The book is twenty euros.'],
      ['Музей не работает в понедельник.', 'The museum is closed on Monday.', 'The museum is closed on Mondays.', 'The museum is not open on Monday.'],
      ['Мы работаем с понедельника до пятницы.', 'We work from Monday to Friday.', 'We work Monday to Friday.'],
      ['Здесь сто человек.', 'There are a hundred people here.', 'There are one hundred people here.', 'There are 100 people here.'],
      ['В среду я свободен.', 'On Wednesday I am free.', 'I am free on Wednesday.', '~В среду я свободна.'],
    ],
  },
  {
    title: 'Transport',
    tip: `<h3>By bus, by train</h3><p>Use <b>на</b> + prepositional: <b>на автобусе, на поезде, на машине, на метро</b>. <b>Ехать</b> (to go by vehicle): я еду, ты едешь, он едет. <b>Ходить</b> (to go on foot, regularly): <b>Она ходит на работу пешком.</b></p>`,
    words: [
      ['автобус', 'bus'],
      ['поезд', 'train'],
      ['машина', 'car'],
      ['билет', 'ticket'],
      ['велосипед', 'bicycle', 'bike'],
      ['пешком', 'on foot'],
      ['метро', 'metro', 'subway', 'underground'],
    ],
    sents: [
      ['Я еду на автобусе.', 'I am going by bus.', 'I go by bus.'],
      ['Она ходит на работу пешком.', 'She goes to work on foot.', 'She walks to work.'],
      ['Один билет, пожалуйста.', 'One ticket, please.', 'A ticket, please.'],
      ['Поезд отправляется в девять.', 'The train leaves at nine.', 'The train departs at nine.', 'The train leaves at nine o’clock.'],
      ['У нас есть машина.', 'We have a car.', 'We have got a car.', 'We own a car.'],
      ['Он едет на метро.', 'He is going by metro.', 'He takes the metro.', 'He takes the subway.', 'He is taking the subway.', 'He is taking the metro.', 'He goes by subway.', 'He goes by metro.'],
    ],
  },
  {
    title: 'Work and study',
    tip: `<h3>Jobs</h3><p>No “a” and no “is”: <b>Я врач. Мой брат инженер.</b> Some jobs have female forms: <b>учитель / учительница</b>. “To study at university” is <b>учиться в университете</b> (note the -ся ending); <b>учить</b> is “to learn something”.</p>`,
    words: [
      ['работа', 'work', 'job'],
      ['офис', 'office'],
      ['университет', 'university'],
      ['инженер', 'engineer'],
      ['учитель', 'teacher'],
      ['коллега', 'colleague', 'coworker'],
      ['учиться', 'to study'],
    ],
    sents: [
      ['Я врач.', 'I am a doctor.', 'I am a physician.'],
      ['Она учительница.', 'She is a teacher.', 'She works as a teacher.'],
      ['Он работает в офисе.', 'He works in an office.', 'He works in the office.'],
      ['Мой брат инженер.', 'My brother is an engineer.'],
      ['Я учусь в университете.', 'I study at the university.', 'I study at university.', 'I am studying at the university.', 'I am studying at university.'],
      ['Мой коллега очень приятный.', 'My colleague is very nice.', 'My colleague is very pleasant.'],
    ],
  },
];
L3.forEach((L, u) => { C.units[u].lessons.push({ title: L.title, words: L.words, sents: L.sents }); C.units[u].tips += L.tip; });
['Say hello, introduce yourself, say where you are from', 'Family, friends, age and describing people', 'Order at a café and a restaurant', 'Count, tell the day, prices up to 100', 'Places, directions and transport', 'Everyday actions, languages and work'].forEach((d, u) => { C.units[u].desc = d; });

C.units.push(
  {
    title: 'Shopping',
    desc: 'Colours, clothes and prices',
    tips: `
      <h3>Colours agree</h3>
      <p>Colours are adjectives: <b>красный дом, красная машина, красное платье</b>. As objects, feminine adjectives end in <b>-ую</b>: <b>Я ищу синюю рубашку.</b></p>
      <h3>Two blues</h3>
      <p>Russian has two basic words for blue: <b>синий</b> (dark blue) and <b>голубой</b> (light / sky blue): <b>Небо голубое.</b></p>
      <h3>This and these</h3>
      <p><b>этот</b> (m.), <b>эта</b> (f.), <b>это</b> (n.), <b>эти</b> (pl.): <b>Эти туфли красивые.</b></p>
      <h3>Prices</h3>
      <p><b>Сколько это стоит?</b> = How much is it? <b>Можно заплатить картой?</b> = Can I pay by card? <b>Наличными</b> = in cash. Russia uses <b>рубли</b>: один рубль, два рубля, пять рублей.</p>`,
    lessons: [
      {
        title: 'Colours',
        words: [
          ['красный', 'red'],
          ['синий', 'blue', 'dark blue'],
          ['зелёный', 'green'],
          ['чёрный', 'black'],
          ['белый', 'white'],
          ['жёлтый', 'yellow'],
          ['цвет', 'colour', 'color'],
        ],
        sents: [
          ['Машина красная.', 'The car is red.'],
          ['Я люблю синий цвет.', 'I like the colour blue.', 'I like the color blue.', 'I love the color blue.', 'I love the colour blue.', 'I like blue.'],
          ['Дом белый.', 'The house is white.'],
          ['Небо голубое.', 'The sky is blue.'],
          ['Какой твой любимый цвет?', 'What is your favorite color?', 'What is your favourite colour?', 'What is your favorite colour?', 'What is your favourite color?'],
          ['У него чёрная кошка.', 'He has a black cat.', 'He has got a black cat.'],
        ],
      },
      {
        title: 'Clothes',
        words: [
          ['рубашка', 'shirt'],
          ['брюки', 'trousers', 'pants'],
          ['платье', 'dress'],
          ['туфли', 'shoes'],
          ['пальто', 'coat'],
          ['купить', 'to buy'],
        ],
        sents: [
          ['Я ищу рубашку.', 'I am looking for a shirt.', 'I look for a shirt.'],
          ['Она покупает зелёное платье.', 'She is buying a green dress.', 'She buys a green dress.'],
          ['Эти туфли красивые.', 'These shoes are beautiful.', 'These shoes are nice.', 'These shoes are pretty.'],
          ['Он в чёрном пальто.', 'He is wearing a black coat.', 'He is in a black coat.', 'He wears a black coat.'],
          ['Я хочу купить брюки.', 'I want to buy trousers.', 'I want to buy pants.', 'I want to buy some trousers.'],
        ],
      },
      {
        title: 'Prices',
        words: [
          ['сколько', 'how much', 'how many'],
          ['стоить', 'to cost'],
          ['дорогой', 'expensive', 'dear'],
          ['дешёвый', 'cheap'],
          ['цена', 'price'],
          ['платить', 'to pay'],
          ['наличные', 'cash'],
        ],
        sents: [
          ['Сколько это стоит?', 'How much is it?', 'How much does it cost?', 'How much does this cost?', 'How much is this?'],
          ['Это слишком дорого.', 'It is too expensive.', 'That is too expensive.', 'This is too expensive.'],
          ['Это стоит десять евро.', 'It costs ten euros.', 'This costs ten euros.', 'That costs ten euros.'],
          ['Можно заплатить картой?', 'Can I pay by card?', 'Can I pay with a card?', 'May I pay by card?', 'Can I pay with card?', 'Is it possible to pay by card?'],
          ['Я плачу наличными.', 'I pay in cash.', 'I am paying in cash.', 'I pay cash.'],
          ['Цена хорошая.', 'The price is good.'],
          ['Эта рубашка дешёвая.', 'This shirt is cheap.', 'This shirt is inexpensive.'],
        ],
      },
    ],
  },
  {
    title: 'Home and routine',
    desc: 'Your home, your day and telling the time',
    tips: `
      <h3>Where things are</h3>
      <p><b>на</b> (on) and <b>в</b> (in) take the prepositional case: <b>стол → на столе</b>, <b>квартира → в квартире</b>.</p>
      <h3>Reflexive verbs</h3>
      <p>Verbs ending in <b>-ся</b> act on oneself: <b>ложиться спать</b> (to go to bed), <b>учиться</b> (to study). After a vowel it becomes <b>-сь</b>: <b>я учусь</b>.</p>
      <h3>Times of day</h3>
      <p><b>утром</b> (in the morning), <b>днём</b> (in the afternoon), <b>вечером</b> (in the evening), <b>ночью</b> (at night), <b>каждый день</b> (every day).</p>
      <h3>Telling the time</h3>
      <p>Simple style: <b>в семь</b> (at seven), <b>в девять пятнадцать</b> (at 9:15). Traditional style counts toward the next hour: <b>половина девятого</b> = 8:30 (“half of the ninth”). <b>Полдень</b> = noon, <b>полночь</b> = midnight.</p>`,
    lessons: [
      {
        title: 'At home',
        words: [
          ['квартира', 'apartment', 'flat'],
          ['комната', 'room'],
          ['кухня', 'kitchen'],
          ['ванная', 'bathroom'],
          ['стол', 'table'],
          ['кровать', 'bed'],
          ['ключ', 'key'],
        ],
        sents: [
          ['Я живу в квартире.', 'I live in an apartment.', 'I live in a flat.'],
          ['Кухня маленькая.', 'The kitchen is small.', 'The kitchen is little.'],
          ['У нас две комнаты.', 'We have two rooms.', 'We have got two rooms.'],
          ['Кровать удобная.', 'The bed is comfortable.', 'The bed is comfy.'],
          ['Ванная справа.', 'The bathroom is on the right.', 'The bathroom is to the right.'],
          ['Ключи на столе.', 'The keys are on the table.'],
        ],
      },
      {
        title: 'My day',
        words: [
          ['вставать', 'to get up'],
          ['утром', 'in the morning'],
          ['вечером', 'in the evening'],
          ['всегда', 'always'],
          ['часто', 'often'],
          ['поздно', 'late'],
          ['рано', 'early'],
        ],
        sents: [
          ['Я встаю в семь.', 'I get up at seven.', 'I wake up at seven.'],
          ['Утром я пью кофе.', 'In the morning I drink coffee.', 'I drink coffee in the morning.', 'In the morning I drink a coffee.'],
          ['Она поздно ложится спать.', 'She goes to bed late.', 'She goes to sleep late.'],
          ['Он работает каждый день.', 'He works every day.', 'He works each day.'],
          ['Мы часто едим в ресторане.', 'We often eat at the restaurant.', 'We often eat at restaurants.', 'We often eat out.'],
          ['Вечером я всегда читаю.', 'In the evening I always read.', 'I always read in the evening.'],
        ],
      },
      {
        title: 'Telling the time',
        words: [
          ['полдень', 'noon', 'midday'],
          ['полночь', 'midnight'],
          ['половина', 'half'],
          ['минута', 'minute'],
          ['ровно', 'exactly', 'sharp'],
          ['сейчас', 'now'],
        ],
        sents: [
          ['Сейчас половина девятого.', 'It is half past eight now.', 'It is now half past eight.', 'It is half past eight.', 'It is eight thirty.', 'It is eight thirty now.'],
          ['Сейчас полдень.', 'It is noon now.', 'It is noon.', 'It is midday.'],
          ['Фильм начинается в девять пятнадцать.', 'The film starts at nine fifteen.', 'The movie starts at nine fifteen.', 'The film starts at a quarter past nine.', 'The movie starts at a quarter past nine.'],
          ['Ты опаздываешь!', 'You are late!', 'You are running late!'],
          ['Поезд приходит ровно в полночь.', 'The train arrives exactly at midnight.', 'The train arrives at exactly midnight.', 'The train arrives at midnight sharp.'],
          ['Ещё пять минут!', 'Five more minutes!', 'Another five minutes!'],
        ],
      },
    ],
  },
  {
    title: 'Weather and free time',
    desc: 'Seasons, weather and hobbies',
    tips: `
      <h3>Weather</h3>
      <p>Many weather sentences have no subject: <b>Холодно</b> (It is cold), <b>Тепло</b> (It is warm). Rain and snow “go”: <b>Идёт дождь. Идёт снег.</b></p>
      <h3>Seasons as adverbs</h3>
      <p><b>весной, летом, осенью, зимой</b> = in spring, in summer, in autumn, in winter.</p>
      <h3>Hobbies</h3>
      <p>Games use <b>играть в</b> + accusative: <b>играть в футбол</b>. Instruments use <b>играть на</b>: <b>играть на гитаре</b>. <b>Заниматься спортом</b> = to do sport (instrumental case).</p>
      <h3>Going there and back</h3>
      <p><b>ездить</b> = to travel somewhere regularly (and back): <b>Летом мы ездим на море.</b></p>`,
    lessons: [
      {
        title: 'Weather',
        words: [
          ['погода', 'weather'],
          ['солнце', 'sun'],
          ['дождь', 'rain'],
          ['снег', 'snow'],
          ['тепло', 'warm'],
          ['холодно', 'cold'],
        ],
        sents: [
          ['Сегодня хорошая погода.', 'The weather is nice today.', 'The weather is good today.', 'Today the weather is nice.'],
          ['Идёт дождь.', 'It is raining.', 'It rains.'],
          ['Зимой идёт снег.', 'It snows in winter.', 'In winter it snows.'],
          ['Холодно.', 'It is cold.'],
          ['Летом тепло.', 'It is warm in summer.', 'In summer it is warm.'],
          ['Какая сегодня погода?', 'What is the weather like today?', 'How is the weather today?'],
        ],
      },
      {
        title: 'Seasons',
        words: [
          ['весна', 'spring'],
          ['лето', 'summer'],
          ['осень', 'autumn', 'fall'],
          ['зима', 'winter'],
          ['море', 'sea', 'seaside'],
          ['горы', 'mountains'],
        ],
        sents: [
          ['Я люблю весну.', 'I like spring.', 'I love spring.'],
          ['Летом мы ездим на море.', 'In summer we go to the sea.', 'In summer we go to the seaside.', 'We go to the sea in summer.', 'We go to the seaside in summer.'],
          ['Осень здесь красивая.', 'Autumn is beautiful here.', 'Fall is beautiful here.'],
          ['Зимой они ездят в горы.', 'In winter they go to the mountains.', 'They go to the mountains in winter.'],
          ['Море холодное.', 'The sea is cold.'],
        ],
      },
      {
        title: 'Hobbies',
        words: [
          ['спорт', 'sport', 'sports'],
          ['музыка', 'music'],
          ['фильм', 'film', 'movie'],
          ['играть', 'to play'],
          ['петь', 'to sing'],
          ['танцевать', 'to dance'],
          ['готовить', 'to cook'],
        ],
        sents: [
          ['Я играю в футбол.', 'I play football.', 'I play soccer.'],
          ['Я слушаю музыку.', 'I listen to music.', 'I am listening to music.'],
          ['Она любит танцевать.', 'She likes to dance.', 'She likes dancing.', 'She loves to dance.', 'She loves dancing.'],
          ['Посмотрим фильм?', 'Shall we watch a film?', 'Shall we watch a movie?', 'Should we watch a movie?'],
          ['Мой папа хорошо готовит.', 'My dad cooks well.', 'My father cooks well.'],
          ['Ты занимаешься спортом?', 'Do you do sports?', 'Do you play sports?', 'Do you do sport?'],
        ],
      },
    ],
  },
  {
    title: 'Past and future',
    desc: 'What you did and what you will do',
    tips: `
      <h3>The past tense</h3>
      <p>Take the infinitive, drop <b>-ть</b>, add <b>-л</b> (he), <b>-ла</b> (she), <b>-ло</b> (it), <b>-ли</b> (they / we / polite you): <b>работать → работал, работала, работали</b>. A man says <b>я съел</b>, a woman <b>я съела</b>.</p>
      <h3>Aspect</h3>
      <p>Most verbs come in pairs. <b>Imperfective</b> describes a process or habit (<b>смотреть</b>: we were watching); <b>perfective</b> a single completed result (<b>съесть</b>: ate up, <b>закончить</b>: finished). This is why “I finished” is <b>я закончил</b>.</p>
      <h3>The future</h3>
      <p>Imperfective verbs use <b>буду</b> + infinitive: <b>Я буду путешествовать.</b> Perfective verbs use their present-tense endings with future meaning: <b>Мы посетим Рим. Она уедет завтра.</b></p>
      <h3>Time words</h3>
      <p><b>на прошлой неделе</b> (last week), <b>на следующей неделе</b> (next week), <b>в следующем году</b> (next year), <b>уже</b> (already).</p>`,
    lessons: [
      {
        title: 'Yesterday',
        words: [
          ['видеть', 'to see'],
          ['закончить', 'to finish'],
          ['уже', 'already'],
          ['прошлый', 'last', 'past'],
          ['остаться', 'to stay', 'to remain'],
          ['смотреть', 'to watch', 'to look'],
        ],
        sents: [
          ['Я съел яблоко.', 'I ate an apple.', 'I have eaten an apple.', '~Я съела яблоко.'],
          ['Вчера он работал.', 'He worked yesterday.', 'Yesterday he worked.'],
          ['Мы смотрели фильм.', 'We watched a film.', 'We watched a movie.', 'We were watching a movie.', 'We were watching a film.'],
          ['Она поехала в Париж.', 'She went to Paris.', 'She has gone to Paris.'],
          ['Я уже закончил.', 'I have already finished.', 'I already finished.', '~Я уже закончила.'],
          ['На прошлой неделе они остались дома.', 'Last week they stayed at home.', 'They stayed at home last week.', 'They stayed home last week.', 'Last week they stayed home.'],
        ],
      },
      {
        title: 'Plans',
        words: [
          ['отпуск', 'holiday', 'vacation', 'leave'],
          ['путешествовать', 'to travel'],
          ['следующий', 'next'],
          ['посетить', 'to visit'],
          ['план', 'plan'],
          ['начинаться', 'to start', 'to begin'],
        ],
        sents: [
          ['Летом я буду путешествовать.', 'I will travel in summer.', 'In summer I will travel.', 'I am going to travel in summer.'],
          ['Мы посетим Рим.', 'We will visit Rome.', 'We are going to visit Rome.'],
          ['Она уедет завтра.', 'She will leave tomorrow.', 'She is going to leave tomorrow.'],
          ['Отпуск начинается на следующей неделе.', 'The holiday starts next week.', 'The vacation starts next week.', 'The holiday begins next week.', 'The vacation begins next week.'],
          ['В следующем году я буду учить французский.', 'Next year I will learn French.', 'I will learn French next year.', 'Next year I am going to learn French.', 'I am going to learn French next year.'],
          ['Какие у тебя планы?', 'What are your plans?', 'What plans do you have?'],
        ],
      },
      {
        title: 'Travel',
        words: [
          ['паспорт', 'passport'],
          ['чемодан', 'suitcase'],
          ['пляж', 'beach'],
          ['музей', 'museum'],
          ['фотография', 'photo', 'photograph', 'picture'],
          ['забронировать', 'to book', 'to reserve'],
          ['самолёт', 'plane', 'airplane'],
        ],
        sents: [
          ['Я забронировал номер.', 'I booked a room.', 'I have booked a room.', 'I reserved a room.', '~Я забронировала номер.'],
          ['Где мой паспорт?', 'Where is my passport?'],
          ['Чемодан тяжёлый.', 'The suitcase is heavy.'],
          ['Мы идём на пляж.', 'We are going to the beach.', 'We go to the beach.'],
          ['Музей открывается в десять.', 'The museum opens at ten.', 'The museum opens at ten o’clock.'],
          ['Она фотографирует.', 'She takes photos.', 'She is taking photos.', 'She takes pictures.', 'She is taking pictures.'],
          ['Самолёт вылетает в полдень.', 'The plane leaves at noon.', 'The plane departs at noon.', 'The plane takes off at noon.'],
        ],
      },
    ],
  },
);

const STORIES = [
  { title: 'Знакомство', lines: [
    ['Анна', 'Привет! Я Анна. А ты?', 'Hi! I am Anna. And you?'],
    ['Том', 'Привет, Анна! Меня зовут Том.', 'Hi, Anna! My name is Tom.'],
    ['Анна', 'Откуда ты, Том?', 'Where are you from, Tom?'],
    ['Том', 'Я из Лондона. Я англичанин.', 'I am from London. I am English.'],
    ['Анна', 'Очень приятно! Я живу в Москве.', 'Nice to meet you! I live in Moscow.'],
  ], q: [['Where is Tom from?', ['London', 'Moscow', 'Kazan']], ['Where does Anna live?', ['Moscow', 'London', 'Saint Petersburg']]] },
  { title: 'Семейное фото', lines: [
    ['Максим', 'Вот фото моей семьи.', 'Here is a photo of my family.'],
    ['Юля', 'Кто это?', 'Who is this?'],
    ['Максим', 'Это мой брат Саша. Ему двадцать лет.', 'This is my brother Sasha. He is twenty.'],
    ['Юля', 'Он высокий! А маленькая девочка?', 'He is tall! And the little girl?'],
    ['Максим', 'Это моя сестра. Она очень добрая.', 'That is my sister. She is very kind.'],
  ], q: [['How old is Sasha?', ['Twenty', 'Ten', 'Thirty']], ['What is Maxim’s sister like?', ['Very kind', 'Very tall', 'Very old']]] },
  { title: 'В ресторане', lines: [
    ['Официант', 'Добрый вечер! Вот меню.', 'Good evening! Here is the menu.'],
    ['Анна', 'Спасибо. Я буду суп и рыбу.', 'Thank you. I will have soup and fish.'],
    ['Официант', 'А что будете пить?', 'And what will you drink?'],
    ['Анна', 'Воду, пожалуйста. Я не пью вино.', 'Water, please. I do not drink wine.'],
    ['Анна', 'Очень вкусно! Счёт, пожалуйста.', 'Very tasty! The bill, please.'],
  ], q: [['What does Anna drink?', ['Water', 'Wine', 'Coffee']], ['What does she order?', ['Soup and fish', 'Bread and cheese', 'Meat']]] },
  { title: 'В субботу', lines: [
    ['Софья', 'Ты работаешь в субботу?', 'Are you working on Saturday?'],
    ['Дима', 'Нет, я работаю с понедельника до пятницы.', 'No, I work Monday to Friday.'],
    ['Софья', 'Отлично! Пойдём в кино в субботу?', 'Great! Shall we go to the cinema on Saturday?'],
    ['Дима', 'Давай! Во сколько?', 'Let’s! At what time?'],
    ['Софья', 'В восемь.', 'At eight.'],
    ['Дима', 'Хорошо. До субботы!', 'OK. See you on Saturday!'],
  ], q: [['When does Dima work?', ['Monday to Friday', 'Every day', 'On Saturday']], ['What time do they meet?', ['Eight', 'Nine', 'Noon']]] },
  { title: 'Где вокзал?', lines: [
    ['Турист', 'Извините, где вокзал?', 'Excuse me, where is the station?'],
    ['Женщина', 'Идите прямо, потом налево.', 'Go straight ahead, then left.'],
    ['Турист', 'Это далеко?', 'Is it far?'],
    ['Женщина', 'Нет, это близко. Десять минут пешком.', 'No, it is close. Ten minutes on foot.'],
    ['Турист', 'Большое спасибо!', 'Thank you very much!'],
    ['Женщина', 'Не за что!', 'You are welcome!'],
  ], q: [['How far is the station?', ['Ten minutes on foot', 'Ten minutes by bus', 'An hour']], ['Which way does the tourist turn?', ['Left', 'Right', 'Back']]] },
  { title: 'Языки', lines: [
    ['Нина', 'Ты говоришь по-английски?', 'Do you speak English?'],
    ['Павел', 'Да, и я учу французский.', 'Yes, and I am learning French.'],
    ['Нина', 'Французский? Это трудно!', 'French? That is hard!'],
    ['Павел', 'Не очень. Я занимаюсь каждый вечер.', 'Not very. I study every evening.'],
    ['Нина', 'Молодец! А я немного говорю по-итальянски.', 'Well done! And I speak a little Italian.'],
  ], q: [['Which language is Pavel learning?', ['French', 'Italian', 'English']], ['When does Pavel study?', ['Every evening', 'Every morning', 'On Sundays']]] },
  { title: 'В магазине', lines: [
    ['Продавщица', 'Здравствуйте! Вам помочь?', 'Hello! Can I help you?'],
    ['Покупатель', 'Да, я ищу синюю рубашку.', 'Yes, I am looking for a blue shirt.'],
    ['Продавщица', 'Вот синяя рубашка. Она стоит три тысячи рублей.', 'Here is a blue shirt. It costs three thousand rubles.'],
    ['Покупатель', 'Дороговато… А белая?', 'A bit expensive… And the white one?'],
    ['Продавщица', 'Две тысячи.', 'Two thousand.'],
    ['Покупатель', 'Отлично, беру. Можно картой?', 'Great, I will take it. Can I pay by card?'],
  ], q: [['Which shirt does he buy?', ['The white one', 'The blue one', 'The red one']], ['How much does it cost?', ['2,000 rubles', '3,000 rubles', '1,000 rubles']]] },
  { title: 'Утро', lines: [
    ['Лёша', 'Я встаю в шесть каждый день.', 'I get up at six every day.'],
    ['Катя', 'В шесть? Это рано!', 'At six? That is early!'],
    ['Лёша', 'Да, в семь у меня поезд.', 'Yes, my train is at seven.'],
    ['Катя', 'А я встаю в половине девятого.', 'And I get up at half past eight.'],
    ['Лёша', 'И не опаздываешь?', 'And you are not late?'],
    ['Катя', 'Нет, я работаю дома!', 'No, I work at home!'],
  ], q: [['What time does Lyosha get up?', ['Six', 'Seven', 'Half past eight']], ['Why is Katya not late?', ['She works at home', 'She takes the train', 'She gets up early']]] },
  { title: 'Погода', lines: [
    ['Маша', 'Какая погода в Сочи?', 'What is the weather like in Sochi?'],
    ['Денис', 'Тепло и солнце. Я иду на пляж!', 'It is warm and sunny. I am going to the beach!'],
    ['Маша', 'А в Москве идёт дождь.', 'And in Moscow it is raining.'],
    ['Денис', 'Ты любишь дождь?', 'Do you like rain?'],
    ['Маша', 'Нет! Я сижу дома и смотрю фильм.', 'No! I am sitting at home watching a film.'],
  ], q: [['What is the weather like in Moscow?', ['Rainy', 'Warm and sunny', 'Snowy']], ['What is Masha doing?', ['Watching a film at home', 'Going to the beach', 'Playing football']]] },
  { title: 'После отпуска', lines: [
    ['Катя', 'Где ты был в отпуске?', 'Where were you on holiday?'],
    ['Олег', 'Я был в Италии. Я посетил Рим.', 'I was in Italy. I visited Rome.'],
    ['Катя', 'Здорово! Ты фотографировал?', 'Great! Did you take photos?'],
    ['Олег', 'Да, много! А ты?', 'Yes, lots! And you?'],
    ['Катя', 'В следующем году я поеду в Японию.', 'Next year I will go to Japan.'],
  ], q: [['Where did Oleg go?', ['Italy', 'Japan', 'Spain']], ['What will Katya do next year?', ['Go to Japan', 'Visit Rome', 'Stay at home']]] },
];
STORIES.forEach((s, u) => { C.units[u].story = s; });

Object.assign(C.gloss, {
  'америки': 'America (from …)', 'американец': 'American (man)', 'англии': 'England (in …)', 'россия': 'Russia', 'большая': 'big (f.)',
  'сколько': 'how much / how many', 'тебе': 'to you — сколько тебе лет = how old are you', 'лет': 'years', 'мне': 'to me — мне 20 лет = I am 20', 'двадцать': 'twenty', 'старый': 'old',
  'добрый': 'kind', 'красивая': 'beautiful (f.)', 'мы': 'we', 'счастливы': 'happy (plural, short form)', 'молодая': 'young (f.)',
  'восемь': 'eight', 'ужинаем': 'we have dinner', 'ресторане': 'restaurant (in the …)', 'хочу': 'I want', 'заказать': 'to order',
  'суп': 'soup', 'был': 'was (m.)', 'вкусный': 'tasty', 'тридцать': 'thirty', 'книга': 'book', 'стоит': 'costs', 'евро': 'euro(s)',
  'музей': 'museum', 'работает': 'works / is open', 'работаем': 'we work', 'с': 'from / with', 'понедельника': 'Monday (from …)',
  'до': 'until / to', 'пятницы': 'Friday (until …)', 'здесь': 'here', 'человек': 'people (after numbers) / person', 'среду': 'Wednesday (on …)',
  'свободен': 'free (m.)', 'свободна': 'free (f.)', 'на': 'on / by / to', 'автобусе': 'bus (by …)', 'ходит': 'goes (on foot, regularly)',
  'работу': 'work (to …)', 'отправляется': 'departs', 'девять': 'nine', 'едет': 'goes (by vehicle)', 'учительница': 'teacher (f.)',
  'офисе': 'office (in the …)', 'учусь': 'I study', 'университете': 'university (at the …)', 'приятный': 'pleasant / nice',
  'красная': 'red (f.)', 'синий': 'blue', 'белый': 'white', 'небо': 'sky', 'голубое': 'light blue (n.)', 'какой': 'what / which (m.)',
  'любимый': 'favourite', 'чёрная': 'black (f.)', 'кошка': 'cat', 'ищу': 'I am looking for', 'рубашку': 'shirt (object form)',
  'покупает': 'buys', 'зелёное': 'green (n.)', 'эти': 'these', 'красивые': 'beautiful (plural)', 'чёрном': 'black (in …)', 'пальто': 'coat',
  'купить': 'to buy', 'слишком': 'too', 'дорого': 'expensive', 'десять': 'ten', 'можно': 'may I / is it possible', 'заплатить': 'to pay',
  'картой': 'by card', 'плачу': 'I pay', 'наличными': 'in cash', 'хорошая': 'good (f.)', 'эта': 'this (f.)', 'дешёвая': 'cheap (f.)',
  'квартире': 'apartment (in the …)', 'маленькая': 'small (f.)', 'две': 'two (f.)', 'комнаты': 'rooms', 'удобная': 'comfortable (f.)',
  'ключи': 'keys', 'столе': 'table (on the …)', 'встаю': 'I get up', 'семь': 'seven', 'поздно': 'late', 'ложится': 'lies down — ложиться спать = go to bed',
  'спать': 'to sleep', 'каждый': 'every', 'день': 'day', 'часто': 'often', 'едим': 'we eat', 'половина': 'half', 'девятого': 'ninth (hour)',
  'фильм': 'film', 'начинается': 'starts', 'пятнадцать': 'fifteen', 'опаздываешь': 'you are late', 'поезд': 'train', 'приходит': 'arrives',
  'ещё': 'more / still', 'пять': 'five', 'минут': 'minutes', 'хорошая погода': 'good weather', 'идёт': 'goes / is coming (rain, snow)',
  'зимой': 'in winter', 'летом': 'in summer', 'какая': 'what / which (f.)', 'весну': 'spring (object form)', 'ездим': 'we go (and come back)',
  'здесь красивая': 'beautiful here', 'красивая здесь': 'beautiful here', 'они': 'they', 'ездят': 'they go (and come back)', 'холодное': 'cold (n.)',
  'играю': 'I play', 'футбол': 'football', 'слушаю': 'I listen to', 'музыку': 'music (object form)', 'любит': 'likes / loves',
  'посмотрим': 'shall we watch / we will watch', 'хорошо': 'well / good', 'готовит': 'cooks', 'занимаешься': 'you do (заниматься = to do, study)',
  'спортом': 'sport (with …)', 'съел': 'ate (m.)', 'съела': 'ate (f.)', 'работал': 'worked (m.)', 'смотрели': 'watched (plural)',
  'поехала': 'went (f., by vehicle)', 'париж': 'Paris', 'закончил': 'finished (m.)', 'закончила': 'finished (f.)', 'прошлой': 'last (f.)',
  'неделе': 'week (in the …)', 'остались': 'stayed (plural)', 'дома': 'at home', 'буду': 'I will', 'посетим': 'we will visit', 'рим': 'Rome',
  'уедет': 'will leave', 'следующей': 'next (f.)', 'следующем': 'next (in …)', 'году': 'year (in …)', 'французский': 'French', 'какие': 'what (plural)',
  'планы': 'plans', 'забронировал': 'booked (m.)', 'забронировала': 'booked (f.)', 'номер': 'hotel room / number', 'мой': 'my',
  'тяжёлый': 'heavy', 'идём': 'we go / we are going', 'открывается': 'opens', 'фотографирует': 'takes photos', 'вылетает': 'takes off',
  'полдень': 'noon', 'холодно': 'cold', 'осень': 'autumn', 'дом': 'house', 'машина': 'car', 'кухня': 'kitchen', 'ванная': 'bathroom',
  'кровать': 'bed', 'брюки': 'trousers', 'чемодан': 'suitcase', 'сейчас': 'now',
});

C.sources = [
  'St Petersburg State University: TORFL (ТРКИ) A1 elementary level description',
  'Klett, “Поехали! A1”: grammar and conversation progression',
  'Council of Europe, CEFR descriptors: A1 topics and can-do statements',
];
}
