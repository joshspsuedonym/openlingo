// OpenLingo: Serbian course, part 2. Adds a third lesson to units 1–6, units 7–10, a story for every unit and more hints.
// Loaded after sr.js. New lessons are appended so saved progress keeps its ids.
{
const C = window.OL_COURSES.sr;
const L3 = [
  {
    title: 'Where are you from?',
    tip: `<h3>Countries and nationalities</h3><p>Nationalities have a male and a female form: <b>Србин / Српкиња</b>, <b>Енглез / Енглескиња</b>, <b>Американац / Американка</b>. They are written with a capital letter. <b>Одакле си?</b> = Where are you from? Answer with <b>из</b> + genitive: <b>Из Америке сам.</b></p><p>“In a country” uses the locative: <b>Енглеска → у Енглеској</b>, <b>Србија → у Србији</b>.</p>`,
    words: [
      ['земља', 'country / land', 'country', 'land'],
      ['Енглеска', 'England'],
      ['Америка', 'America'],
      ['одакле', 'where from', 'from where'],
      ['Србин', 'Serbian (man)', 'Serbian', 'Serb'],
      ['Српкиња', 'Serbian (woman)', 'Serbian', 'Serb'],
      ['живети', 'to live'],
    ],
    sents: [
      ['Одакле си?', 'Where are you from?', 'Where do you come from?'],
      ['Ја сам из Америке.', 'I am from America.', 'I come from America.', 'I am from the United States.', 'I am from the US.', 'I am from the USA.'],
      ['Он је Србин.', 'He is Serbian.', 'He is a Serb.'],
      ['Она је Српкиња.', 'She is Serbian.', 'She is a Serb.'],
      ['Живим у Енглеској.', 'I live in England.', 'I am living in England.'],
      ['Србија је лепа земља.', 'Serbia is a beautiful country.', 'Serbia is a nice country.', 'Serbia is a lovely country.'],
    ],
  },
  {
    title: 'Age and looks',
    tip: `<h3>Age</h3><p>Serbian says “I have … years”: <b>Имам двадесет година.</b> Ask: <b>Колико имаш година?</b></p><h3>Adjectives agree</h3><p>Masculine adjectives end in a consonant or -и, feminine in <b>-а</b>, neuter in <b>-о</b>: <b>леп, лепа, лепо</b>; <b>стар, стара, старо</b>. In the plural for men or mixed groups: <b>-и</b>: <b>Ми смо срећни.</b></p>`,
    words: [
      ['година', 'year'],
      ['млад', 'young'],
      ['стар', 'old'],
      ['леп', 'beautiful / nice', 'beautiful', 'pretty', 'nice', 'handsome'],
      ['фин', 'nice / kind', 'nice', 'kind'],
      ['срећан', 'happy'],
      ['деда', 'grandfather', 'grandpa'],
      ['бака', 'grandmother', 'grandma'],
    ],
    sents: [
      ['Колико имаш година?', 'How old are you?', 'What is your age?'],
      ['Имам двадесет година.', 'I am twenty years old.', 'I am twenty.', 'I am 20.', 'I am 20 years old.'],
      ['Мој деда је стар.', 'My grandfather is old.', 'My grandpa is old.'],
      ['Он је веома фин.', 'He is very nice.', 'He is very kind.'],
      ['Она је лепа.', 'She is beautiful.', 'She is pretty.'],
      ['Ми смо срећни.', 'We are happy.', 'We feel happy.'],
      ['Моја бака је млада.', 'My grandmother is young.', 'My grandma is young.'],
    ],
  },
  {
    title: 'At the restaurant',
    tip: `<h3>Ordering</h3><p><b>Молим вас</b> is the polite “please” to a stranger. Ask for things in the accusative: <b>Једну супу, молим.</b> To call the waiter: <b>Конобар!</b> The bill is <b>рачун</b>.</p><h3>Meals</h3><p><b>доручак</b> (breakfast), <b>ручак</b> (lunch, often the main meal of the day), <b>вечера</b> (dinner). The verbs: <b>доручковати, ручати, вечерати</b>: <b>Вечерамо у ресторану.</b></p>`,
    words: [
      ['доручак', 'breakfast'],
      ['ручак', 'lunch'],
      ['вечера', 'dinner', 'supper'],
      ['јеловник', 'menu'],
      ['рачун', 'bill', 'check'],
      ['конобар', 'waiter'],
      ['ресторан', 'restaurant'],
    ],
    sents: [
      ['Јеловник, молим вас.', 'The menu, please.', 'Menu, please.', 'Can I have the menu, please?'],
      ['Рачун, молим.', 'The bill, please.', 'The check, please.'],
      ['Доручак је у осам.', 'Breakfast is at eight.', 'Breakfast is at eight o’clock.'],
      ['Вечерамо у ресторану.', 'We have dinner at the restaurant.', 'We are having dinner at the restaurant.', 'We eat dinner at the restaurant.', 'We dine at the restaurant.'],
      ['Конобар, једну супу, молим.', 'Waiter, one soup, please.', 'Waiter, a soup, please.'],
      ['Ручак је био укусан.', 'Lunch was delicious.', 'The lunch was delicious.', 'Lunch was tasty.'],
    ],
  },
  {
    title: 'Up to 100',
    tip: `<h3>Tens and hundreds</h3><table><tr><td>20 двадесет</td><td>30 тридесет</td><td>40 четрдесет</td><td>50 педесет</td></tr><tr><td>60 шездесет</td><td>70 седамдесет</td><td>80 осамдесет</td><td>90 деведесет</td></tr><tr><td>100 сто</td><td>21 двадесет један</td><td></td><td></td></tr></table><p>Numbers from 5 up take the genitive plural: <b>двадесет година, сто људи</b>.</p><h3>Weekdays</h3><p><b>понедељак, уторак, среда, четвртак, петак, субота, недеља</b> (lower case). “On Monday” = <b>у понедељак</b>; “on Mondays” = <b>понедељком</b>. “From … to …” = <b>од понедељка до петка</b>.</p>`,
    words: [
      ['двадесет', 'twenty'],
      ['тридесет', 'thirty'],
      ['педесет', 'fifty'],
      ['сто', 'hundred', 'one hundred', 'a hundred'],
      ['понедељак', 'Monday'],
      ['среда', 'Wednesday'],
      ['петак', 'Friday'],
    ],
    sents: [
      ['Имам тридесет година.', 'I am thirty years old.', 'I am thirty.', 'I am 30.'],
      ['Књига кошта двадесет евра.', 'The book costs twenty euros.', 'The book is twenty euros.'],
      ['Музеј не ради понедељком.', 'The museum is closed on Mondays.', 'The museum is not open on Mondays.'],
      ['Радимо од понедељка до петка.', 'We work from Monday to Friday.', 'We work Monday to Friday.'],
      ['Овде има сто људи.', 'There are a hundred people here.', 'There are one hundred people here.', 'There are 100 people here.'],
      ['У среду сам слободан.', 'On Wednesday I am free.', 'I am free on Wednesday.', '~У среду сам слободна.'],
    ],
  },
  {
    title: 'Transport',
    tip: `<h3>By bus, by train</h3><p>“By” a vehicle uses the instrumental case: <b>аутобус → аутобусом</b>, <b>воз → возом</b>. “On foot” is <b>пешке</b>. <b>Ићи</b> is to go; <b>возити</b> is to drive or ride: <b>Он вози бицикл.</b></p>`,
    words: [
      ['аутобус', 'bus'],
      ['воз', 'train'],
      ['ауто', 'car'],
      ['карта', 'ticket', 'map'],
      ['бицикл', 'bicycle', 'bike'],
      ['пешке', 'on foot'],
      ['трамвај', 'tram'],
    ],
    sents: [
      ['Идем аутобусом.', 'I am going by bus.', 'I go by bus.'],
      ['Она иде на посао пешке.', 'She goes to work on foot.', 'She walks to work.'],
      ['Једну карту, молим.', 'One ticket, please.', 'A ticket, please.'],
      ['Воз креће у девет.', 'The train leaves at nine.', 'The train leaves at nine o’clock.', 'The train departs at nine.'],
      ['Имамо ауто.', 'We have a car.', 'We have got a car.', 'We own a car.'],
      ['Он вози бицикл.', 'He rides a bicycle.', 'He rides a bike.', 'He is riding a bike.', 'He is riding a bicycle.'],
    ],
  },
  {
    title: 'Work and study',
    tip: `<h3>Jobs</h3><p>Jobs have male and female forms: <b>наставник / наставница</b>, <b>студент / студенткиња</b>. No article: <b>Ја сам лекар</b> = I am a doctor. “At university” is <b>на факултету</b>; <b>студирати</b> means to study at university.</p>`,
    words: [
      ['посао', 'work / job', 'work', 'job'],
      ['канцеларија', 'office'],
      ['факултет', 'university / faculty', 'university', 'college', 'faculty'],
      ['лекар', 'doctor'],
      ['наставник', 'teacher'],
      ['инжењер', 'engineer'],
      ['колега', 'colleague', 'coworker'],
    ],
    sents: [
      ['Ја сам лекар.', 'I am a doctor.', 'I am a physician.'],
      ['Она је наставница.', 'She is a teacher.', 'She works as a teacher.'],
      ['Он ради у канцеларији.', 'He works in an office.', 'He works in the office.'],
      ['Мој брат је инжењер.', 'My brother is an engineer.'],
      ['Студирам на факултету.', 'I study at the university.', 'I study at university.', 'I am studying at the university.', 'I am studying at university.'],
      ['Мој колега је фин.', 'My colleague is nice.', 'My colleague is kind.'],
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
      <p>Colours are adjectives: <b>црвен, црвена, црвено</b>. Note <b>бео</b> (white) → <b>бела, бело</b>. As objects, feminine adjectives take <b>-у</b>: <b>Волим плаву боју. Купује зелену хаљину.</b></p>
      <h3>This and these</h3>
      <p><b>овај</b> (m.), <b>ова</b> (f.), <b>ово</b> (n.); plural <b>ови, ове, ова</b>: <b>Ове ципеле су лепе.</b></p>
      <h3>Da + present</h3>
      <p>Where English uses “to + verb”, Serbian usually says <b>да</b> + present: <b>Желим да купим панталоне</b> (I want that I buy trousers). <b>Могу ли да платим картицом?</b> = Can I pay by card?</p>
      <h3>Money</h3>
      <p>Serbia’s currency is the <b>динар</b>; prices in shops are in dinars, while euros are common for bigger sums.</p>`,
    lessons: [
      {
        title: 'Colours',
        words: [
          ['црвен', 'red'],
          ['плав', 'blue'],
          ['зелен', 'green'],
          ['црн', 'black'],
          ['бео', 'white'],
          ['жут', 'yellow'],
          ['боја', 'colour', 'color'],
        ],
        sents: [
          ['Ауто је црвен.', 'The car is red.'],
          ['Волим плаву боју.', 'I like the colour blue.', 'I like the color blue.', 'I love the color blue.', 'I love the colour blue.', 'I like blue.'],
          ['Кућа је бела.', 'The house is white.'],
          ['Небо је плаво.', 'The sky is blue.'],
          ['Која ти је омиљена боја?', 'What is your favorite color?', 'What is your favourite colour?', 'What is your favorite colour?', 'What is your favourite color?'],
          ['Он има црну мачку.', 'He has a black cat.', 'He has got a black cat.'],
        ],
      },
      {
        title: 'Clothes',
        words: [
          ['кошуља', 'shirt'],
          ['панталоне', 'trousers', 'pants'],
          ['хаљина', 'dress'],
          ['ципеле', 'shoes'],
          ['капут', 'coat'],
          ['купити', 'to buy'],
        ],
        sents: [
          ['Тражим кошуљу.', 'I am looking for a shirt.', 'I look for a shirt.'],
          ['Она купује зелену хаљину.', 'She is buying a green dress.', 'She buys a green dress.'],
          ['Ове ципеле су лепе.', 'These shoes are beautiful.', 'These shoes are nice.', 'These shoes are pretty.'],
          ['Он носи црни капут.', 'He is wearing a black coat.', 'He wears a black coat.'],
          ['Желим да купим панталоне.', 'I want to buy trousers.', 'I want to buy pants.', 'I want to buy some trousers.'],
        ],
      },
      {
        title: 'Prices',
        words: [
          ['коштати', 'to cost'],
          ['скуп', 'expensive'],
          ['јефтин', 'cheap'],
          ['цена', 'price'],
          ['платити', 'to pay'],
          ['готовина', 'cash'],
          ['динар', 'dinar'],
        ],
        sents: [
          ['Колико кошта?', 'How much is it?', 'How much does it cost?'],
          ['То је прескупо.', 'That is too expensive.', 'It is too expensive.', 'This is too expensive.'],
          ['Кошта десет евра.', 'It costs ten euros.', 'It is ten euros.', 'The price is ten euros.'],
          ['Могу ли да платим картицом?', 'Can I pay by card?', 'Can I pay with a card?', 'May I pay by card?', 'Can I pay with card?', 'Is it possible to pay by card?'],
          ['Плаћам готовином.', 'I pay in cash.', 'I am paying in cash.', 'I pay cash.'],
          ['Цена је добра.', 'The price is good.'],
          ['Ова кошуља је јефтина.', 'This shirt is cheap.', 'This shirt is inexpensive.'],
        ],
      },
    ],
  },
  {
    title: 'Home and routine',
    desc: 'Your home, your day and telling the time',
    tips: `
      <h3>Where things are</h3>
      <p><b>на</b> (on) and <b>у</b> (in) take the locative: <b>сто → на столу</b>, <b>стан → у стану</b>.</p>
      <h3>Reflexive verbs</h3>
      <p>Some verbs come with <b>се</b>: <b>зовем се</b>, <b>купам се</b> (I bathe). Like other short words (сам, је, ћу), <b>се</b> stands in second place in the sentence.</p>
      <h3>Times of day</h3>
      <p><b>ујутру</b> (in the morning), <b>увече</b> (in the evening), <b>сваки дан</b> (every day).</p>
      <h3>Telling the time</h3>
      <p><b>У колико сати?</b> = At what time? <b>У седам</b> = at seven. Careful: <b>пола девет</b> means <b>8:30</b> (“half to nine”). <b>Девет и петнаест</b> = 9:15. <b>Подне</b> = noon, <b>поноћ</b> = midnight.</p>`,
    lessons: [
      {
        title: 'At home',
        words: [
          ['стан', 'apartment', 'flat'],
          ['соба', 'room', 'bedroom'],
          ['кухиња', 'kitchen'],
          ['купатило', 'bathroom'],
          ['кревет', 'bed'],
          ['кључ', 'key'],
          ['прозор', 'window'],
        ],
        sents: [
          ['Живим у стану.', 'I live in an apartment.', 'I live in a flat.'],
          ['Кухиња је мала.', 'The kitchen is small.', 'The kitchen is little.'],
          ['Имамо две собе.', 'We have two rooms.', 'We have two bedrooms.'],
          ['Кревет је удобан.', 'The bed is comfortable.', 'The bed is comfy.'],
          ['Купатило је десно.', 'The bathroom is on the right.', 'The bathroom is to the right.'],
          ['Кључеви су на столу.', 'The keys are on the table.'],
        ],
      },
      {
        title: 'My day',
        words: [
          ['устајати', 'to get up'],
          ['ујутру', 'in the morning'],
          ['увече', 'in the evening'],
          ['увек', 'always'],
          ['често', 'often'],
          ['касно', 'late'],
          ['рано', 'early'],
        ],
        sents: [
          ['Устајем у седам.', 'I get up at seven.', 'I wake up at seven.'],
          ['Ујутру пијем кафу.', 'In the morning I drink coffee.', 'I drink coffee in the morning.', 'In the morning I drink a coffee.'],
          ['Она касно иде на спавање.', 'She goes to bed late.', 'She goes to sleep late.'],
          ['Он ради сваки дан.', 'He works every day.', 'He works each day.'],
          ['Често једемо у ресторану.', 'We often eat at the restaurant.', 'We often eat at restaurants.', 'We often eat out.'],
          ['Увече увек читам.', 'In the evening I always read.', 'I always read in the evening.'],
        ],
      },
      {
        title: 'Telling the time',
        words: [
          ['подне', 'noon', 'midday'],
          ['поноћ', 'midnight'],
          ['пола', 'half'],
          ['минут', 'minute'],
          ['тачно', 'exactly', 'sharp'],
          ['сада', 'now'],
        ],
        sents: [
          ['Сада је пола девет.', 'It is half past eight now.', 'It is eight thirty now.', 'It is now half past eight.', 'It is half past eight.', 'It is eight thirty.'],
          ['Подне је.', 'It is noon.', 'It is midday.'],
          ['Филм почиње у девет и петнаест.', 'The film starts at nine fifteen.', 'The movie starts at nine fifteen.', 'The film starts at a quarter past nine.', 'The movie starts at a quarter past nine.'],
          ['Касниш!', 'You are late!', 'You are running late!'],
          ['Воз стиже тачно у поноћ.', 'The train arrives exactly at midnight.', 'The train arrives at exactly midnight.', 'The train arrives at midnight sharp.'],
          ['Још пет минута!', 'Five more minutes!', 'Another five minutes!'],
        ],
      },
    ],
  },
  {
    title: 'Weather and free time',
    desc: 'Seasons, weather and hobbies',
    tips: `
      <h3>Weather</h3>
      <p>Weather sentences often have no subject: <b>Хладно је</b> (It is cold), <b>Топло је</b> (It is warm). Rain and snow “fall”: <b>Пада киша. Пада снег.</b></p>
      <h3>Seasons as adverbs</h3>
      <p>“In winter / summer” is one word: <b>зими, лети</b>. “In spring / autumn”: <b>у пролеће, у јесен</b>.</p>
      <h3>Hobbies</h3>
      <p><b>играти</b> means both “to play” and “to dance”. <b>Волети да</b> + present = to like doing: <b>Она воли да пева.</b> <b>Бавити се спортом</b> = to do sport (instrumental).</p>`,
    lessons: [
      {
        title: 'Weather',
        words: [
          ['време', 'weather / time', 'weather', 'time'],
          ['сунце', 'sun'],
          ['киша', 'rain'],
          ['снег', 'snow'],
          ['топло', 'warm', 'hot'],
          ['хладан', 'cold'],
        ],
        sents: [
          ['Данас је лепо време.', 'The weather is nice today.', 'It is nice today.', 'Today the weather is nice.'],
          ['Пада киша.', 'It is raining.', 'It rains.'],
          ['Зими пада снег.', 'It snows in winter.', 'In winter it snows.'],
          ['Хладно је.', 'It is cold.'],
          ['Лети је топло.', 'It is warm in summer.', 'It is hot in summer.', 'In summer it is warm.', 'In summer it is hot.'],
          ['Какво је време?', 'What is the weather like?', 'How is the weather?'],
        ],
      },
      {
        title: 'Seasons',
        words: [
          ['пролеће', 'spring'],
          ['лето', 'summer'],
          ['јесен', 'autumn', 'fall'],
          ['зима', 'winter'],
          ['море', 'sea', 'seaside'],
          ['планина', 'mountain', 'mountains'],
        ],
        sents: [
          ['Волим пролеће.', 'I like spring.', 'I love spring.'],
          ['Лети идемо на море.', 'In summer we go to the sea.', 'In summer we go to the seaside.', 'We go to the sea in summer.', 'We go to the seaside in summer.'],
          ['Јесен је овде лепа.', 'Autumn is beautiful here.', 'Fall is beautiful here.'],
          ['Зими иду на планину.', 'In winter they go to the mountains.', 'They go to the mountains in winter.'],
          ['Море је хладно.', 'The sea is cold.', 'The sea water is cold.'],
        ],
      },
      {
        title: 'Hobbies',
        words: [
          ['спорт', 'sport', 'sports'],
          ['музика', 'music'],
          ['филм', 'film', 'movie'],
          ['играти', 'to play / to dance', 'to play', 'to dance'],
          ['певати', 'to sing'],
          ['кувати', 'to cook'],
          ['слушати', 'to listen'],
        ],
        sents: [
          ['Играм фудбал.', 'I play football.', 'I play soccer.'],
          ['Слушам музику.', 'I listen to music.', 'I am listening to music.'],
          ['Она воли да пева.', 'She likes to sing.', 'She likes singing.', 'She loves to sing.', 'She loves singing.'],
          ['Хоћемо ли да гледамо филм?', 'Shall we watch a film?', 'Shall we watch a movie?', 'Should we watch a movie?', 'Do we want to watch a movie?'],
          ['Мој отац добро кува.', 'My father cooks well.', 'My dad cooks well.'],
          ['Да ли се бавиш спортом?', 'Do you do sports?', 'Do you play sports?', 'Do you do sport?'],
        ],
      },
    ],
  },
  {
    title: 'Past and future',
    desc: 'What you did and what you will do',
    tips: `
      <h3>The past (перфекат)</h3>
      <p>Short forms of бити + the “l-participle”, which agrees with the subject’s gender: <b>радио</b> (he), <b>радила</b> (she), <b>радили</b> (they). <b>Он је радио. Она је радила. Ми смо гледали филм.</b> A man says <b>Појео сам</b>, a woman <b>Појела сам</b>.</p>
      <p>The short verb (сам, си, је…) sits in second place: <b>Јуче је радио. Већ сам завршио.</b> With a pronoun subject, it is often dropped: <b>Он је радио → Радио је.</b></p>
      <h3>The future (футур)</h3>
      <p>Short forms of хтети + infinitive: <b>ћу, ћеш, ће, ћемо, ћете, ће</b>. When the verb comes first, they join: <b>Путоваћу</b> (I will travel), <b>Посетићемо Рим</b>. Otherwise: <b>Лети ћу путовати.</b></p>
      <h3>Time words</h3>
      <p><b>прошле недеље</b> (last week), <b>следеће недеље</b> (next week), <b>следеће године</b> (next year), <b>већ</b> (already).</p>`,
    lessons: [
      {
        title: 'Yesterday',
        words: [
          ['видети', 'to see'],
          ['завршити', 'to finish'],
          ['већ', 'already'],
          ['прошли', 'last', 'past'],
          ['остати', 'to stay'],
          ['гледати', 'to watch', 'to look'],
        ],
        sents: [
          ['Појео сам јабуку.', 'I ate an apple.', 'I have eaten an apple.', '~Појела сам јабуку.'],
          ['Јуче је радио.', 'He worked yesterday.', 'Yesterday he worked.'],
          ['Гледали смо филм.', 'We watched a film.', 'We watched a movie.', 'We saw a film.', 'We saw a movie.'],
          ['Она је отишла у Париз.', 'She went to Paris.', 'She has gone to Paris.'],
          ['Већ сам завршио.', 'I have already finished.', 'I already finished.', '~Већ сам завршила.'],
          ['Прошле недеље су остали код куће.', 'Last week they stayed at home.', 'They stayed at home last week.', 'They stayed home last week.', 'Last week they stayed home.'],
        ],
      },
      {
        title: 'Plans',
        words: [
          ['одмор', 'holiday / vacation', 'holiday', 'vacation', 'rest'],
          ['путовати', 'to travel'],
          ['следећи', 'next'],
          ['посетити', 'to visit'],
          ['план', 'plan'],
          ['почети', 'to start', 'to begin'],
        ],
        sents: [
          ['Лети ћу путовати.', 'I will travel in summer.', 'I am going to travel in summer.', 'In summer I will travel.'],
          ['Посетићемо Рим.', 'We will visit Rome.', 'We are going to visit Rome.'],
          ['Она ће отићи сутра.', 'She will leave tomorrow.', 'She is going to leave tomorrow.'],
          ['Одмор почиње следеће недеље.', 'The holiday starts next week.', 'The vacation starts next week.', 'The holiday begins next week.', 'The vacation begins next week.'],
          ['Следеће године ћу учити руски.', 'Next year I will learn Russian.', 'I will learn Russian next year.', 'Next year I am going to learn Russian.', 'I am going to learn Russian next year.'],
          ['Какви су твоји планови?', 'What are your plans?', 'What plans do you have?'],
        ],
      },
      {
        title: 'Travel',
        words: [
          ['пасош', 'passport'],
          ['кофер', 'suitcase'],
          ['плажа', 'beach'],
          ['музеј', 'museum'],
          ['фотографија', 'photo', 'photograph', 'picture'],
          ['резервисати', 'to book', 'to reserve'],
          ['авион', 'plane', 'airplane'],
        ],
        sents: [
          ['Резервисао сам собу.', 'I booked a room.', 'I have booked a room.', 'I reserved a room.', '~Резервисала сам собу.'],
          ['Где је мој пасош?', 'Where is my passport?'],
          ['Кофер је тежак.', 'The suitcase is heavy.'],
          ['Идемо на плажу.', 'We are going to the beach.', 'We go to the beach.'],
          ['Музеј се отвара у десет.', 'The museum opens at ten.', 'The museum opens at ten o’clock.'],
          ['Она фотографише.', 'She takes photos.', 'She is taking photos.', 'She takes pictures.', 'She is taking pictures.'],
          ['Авион полеће у подне.', 'The plane leaves at noon.', 'The plane takes off at noon.', 'The plane departs at noon.'],
        ],
      },
    ],
  },
);

// Stories: [speaker, Serbian, English]; questions: [question, [correct, wrong, wrong]]
const STORIES = [
  { title: 'Нова пријатељица', lines: [
    ['Ана', 'Здраво! Ја сам Ана. А ти?', 'Hi! I am Ana. And you?'],
    ['Том', 'Ћао, Ана! Зовем се Том.', 'Hi, Ana! My name is Tom.'],
    ['Ана', 'Одакле си, Томе?', 'Where are you from, Tom?'],
    ['Том', 'Из Лондона сам. Ја сам Енглез.', 'I am from London. I am English.'],
    ['Ана', 'Драго ми је! Ја живим у Београду.', 'Nice to meet you! I live in Belgrade.'],
  ], q: [['Where is Tom from?', ['London', 'Belgrade', 'Novi Sad']], ['Where does Ana live?', ['Belgrade', 'London', 'Niš']]] },
  { title: 'Породична слика', lines: [
    ['Марко', 'Ово је слика моје породице.', 'This is a picture of my family.'],
    ['Јелена', 'Ко је ово?', 'Who is this?'],
    ['Марко', 'Ово је мој брат Лука. Има двадесет година.', 'This is my brother Luka. He is twenty.'],
    ['Јелена', 'Висок је! А мала девојчица?', 'He is tall! And the little girl?'],
    ['Марко', 'То је моја сестра. Веома је фина.', 'That is my sister. She is very kind.'],
  ], q: [['How old is Luka?', ['Twenty', 'Ten', 'Thirty']], ['What is Marko’s sister like?', ['Very kind', 'Very tall', 'Very old']]] },
  { title: 'У ресторану', lines: [
    ['Конобар', 'Добро вече! Изволите јеловник.', 'Good evening! Here is the menu.'],
    ['Ана', 'Хвала. Желим супу и рибу.', 'Thank you. I would like soup and fish.'],
    ['Конобар', 'А за пиће?', 'And to drink?'],
    ['Ана', 'Воду, молим. Не пијем вино.', 'Water, please. I do not drink wine.'],
    ['Ана', 'Ово је укусно! Рачун, молим.', 'This is delicious! The bill, please.'],
  ], q: [['What does Ana drink?', ['Water', 'Wine', 'Coffee']], ['What does she eat?', ['Soup and fish', 'Bread and cheese', 'Meat']]] },
  { title: 'Субота', lines: [
    ['Софија', 'Радиш ли у суботу?', 'Are you working on Saturday?'],
    ['Милош', 'Не, радим од понедељка до петка.', 'No, I work Monday to Friday.'],
    ['Софија', 'Супер! Идемо у биоскоп у суботу?', 'Great! Shall we go to the cinema on Saturday?'],
    ['Милош', 'Може! У колико сати?', 'Sure! At what time?'],
    ['Софија', 'У осам.', 'At eight.'],
    ['Милош', 'Важи. Видимо се у суботу!', 'OK. See you on Saturday!'],
  ], q: [['When does Miloš work?', ['Monday to Friday', 'Every day', 'On Saturday']], ['What time do they meet?', ['Eight', 'Nine', 'Noon']]] },
  { title: 'Где је станица?', lines: [
    ['Туриста', 'Извините, где је станица?', 'Excuse me, where is the station?'],
    ['Жена', 'Идите право, па лево.', 'Go straight ahead, then left.'],
    ['Туриста', 'Да ли је далеко?', 'Is it far?'],
    ['Жена', 'Не, близу је. Десет минута пешке.', 'No, it is close. Ten minutes on foot.'],
    ['Туриста', 'Хвала вам пуно!', 'Thank you very much!'],
    ['Жена', 'Нема на чему!', 'You are welcome!'],
  ], q: [['How far is the station?', ['Ten minutes on foot', 'Ten minutes by bus', 'An hour']], ['Which way does the tourist turn?', ['Left', 'Right', 'Back']]] },
  { title: 'Језици', lines: [
    ['Нина', 'Говориш ли енглески?', 'Do you speak English?'],
    ['Павле', 'Да, и учим руски.', 'Yes, and I am learning Russian.'],
    ['Нина', 'Руски? То је тешко!', 'Russian? That is hard!'],
    ['Павле', 'Није толико тешко. Учим сваке вечери.', 'It is not that hard. I study every evening.'],
    ['Нина', 'Браво! Ја говорим мало италијански.', 'Well done! I speak a little Italian.'],
  ], q: [['Which language is Pavle learning?', ['Russian', 'Italian', 'English']], ['When does Pavle study?', ['Every evening', 'Every morning', 'On Sundays']]] },
  { title: 'Нова кошуља', lines: [
    ['Продавачица', 'Добар дан! Изволите?', 'Good afternoon! Can I help you?'],
    ['Купац', 'Тражим плаву кошуљу.', 'I am looking for a blue shirt.'],
    ['Продавачица', 'Ова плава кошуља кошта три хиљаде динара.', 'This blue shirt costs three thousand dinars.'],
    ['Купац', 'Мало је скупа. А бела кошуља?', 'It is a bit expensive. And the white shirt?'],
    ['Продавачица', 'Две хиљаде динара.', 'Two thousand dinars.'],
    ['Купац', 'Одлично, узимам је. Могу ли да платим картицом?', 'Great, I will take it. Can I pay by card?'],
  ], q: [['Which shirt does he buy?', ['The white one', 'The blue one', 'The red one']], ['How much does it cost?', ['2,000 dinars', '3,000 dinars', '1,000 dinars']]] },
  { title: 'Рано устајање', lines: [
    ['Лука', 'Устајем у шест сваки дан.', 'I get up at six every day.'],
    ['Ема', 'У шест? То је рано!', 'At six? That is early!'],
    ['Лука', 'Да, у седам идем возом на посао.', 'Yes, at seven I take the train to work.'],
    ['Ема', 'Ја устајем у пола девет.', 'I get up at half past eight.'],
    ['Лука', 'И не касниш?', 'And you are not late?'],
    ['Ема', 'Не, радим од куће!', 'No, I work from home!'],
  ], q: [['What time does Luka get up?', ['Six', 'Seven', 'Half past eight']], ['Why is Ema not late?', ['She works from home', 'She takes the train', 'She gets up early']]] },
  { title: 'Киша и сунце', lines: [
    ['Марија', 'Какво је време у Будви?', 'What is the weather like in Budva?'],
    ['Стефан', 'Лепо је и топло. Идем на плажу!', 'It is nice and warm. I am going to the beach!'],
    ['Марија', 'Овде у Београду пада киша.', 'Here in Belgrade it is raining.'],
    ['Стефан', 'Волиш ли кишу?', 'Do you like rain?'],
    ['Марија', 'Не! Остајем код куће и гледам филм.', 'No! I am staying home and watching a film.'],
  ], q: [['What is the weather like in Belgrade?', ['Rainy', 'Sunny and warm', 'Snowy']], ['What is Marija doing?', ['Watching a film at home', 'Going to the beach', 'Playing football']]] },
  { title: 'После одмора', lines: [
    ['Катарина', 'Где си био на одмору?', 'Where were you on holiday?'],
    ['Огњен', 'Био сам у Италији. Посетио сам Рим.', 'I was in Italy. I visited Rome.'],
    ['Катарина', 'Супер! Да ли си фотографисао?', 'Great! Did you take photos?'],
    ['Огњен', 'Да, много! А ти?', 'Yes, lots! And you?'],
    ['Катарина', 'Следеће године ћу путовати у Јапан.', 'Next year I will travel to Japan.'],
  ], q: [['Where did Ognjen go?', ['Italy', 'Japan', 'Spain']], ['What will Katarina do next year?', ['Travel to Japan', 'Visit Rome', 'Stay at home']]] },
];
STORIES.forEach((s, u) => { C.units[u].story = s; });

Object.assign(C.gloss, {
  'америке': 'America (from …)', 'енглеској': 'England (in …)', 'лепа': 'beautiful (f.)', 'имаш': 'you have', 'година': 'years',
  'двадесет': 'twenty', 'деда': 'grandfather', 'веома': 'very', 'фин': 'nice / kind', 'смо': 'are (we are)', 'срећни': 'happy (plural)',
  'моја': 'my (f.)', 'млада': 'young (f.)', 'вас': 'you (polite)', 'осам': 'eight', 'вечерамо': 'we have dinner', 'ресторану': 'restaurant (in the …)',
  'супу': 'soup (object form)', 'био': 'was (m.)', 'укусан': 'delicious', 'тридесет': 'thirty', 'књига': 'book', 'кошта': 'costs',
  'евра': 'euros', 'музеј': 'museum', 'ради': 'works / is open', 'понедељком': 'on Mondays', 'радимо': 'we work', 'од': 'from',
  'понедељка': 'Monday (from …)', 'до': 'to / until', 'петка': 'Friday (until …)', 'овде': 'here', 'има': 'there is / has', 'људи': 'people',
  'среду': 'Wednesday (on …)', 'слободан': 'free (m.)', 'слободна': 'free (f.)', 'аутобусом': 'by bus', 'иде': 'goes', 'посао': 'work / job',
  'карту': 'ticket (object form)', 'креће': 'leaves / sets off', 'девет': 'nine', 'вози': 'drives / rides', 'наставница': 'teacher (f.)',
  'канцеларији': 'office (in the …)', 'студирам': 'I study (at university)', 'факултету': 'university (at the …)', 'колега': 'colleague',
  'плаву': 'blue (object form, f.)', 'боју': 'colour (object form)', 'бела': 'white (f.)', 'небо': 'sky', 'плаво': 'blue (n.)', 'која': 'which (f.)',
  'ти': 'you / to you', 'омиљена': 'favourite (f.)', 'црну': 'black (object form, f.)', 'мачку': 'cat (object form)', 'тражим': 'I am looking for',
  'кошуљу': 'shirt (object form)', 'купује': 'buys', 'зелену': 'green (object form, f.)', 'хаљину': 'dress (object form)', 'ове': 'these (f.)',
  'лепе': 'beautiful (f. plural)', 'носи': 'wears', 'црни': 'black (m.)', 'желим': 'I want / I would like', 'да': 'that / to (+ verb); yes',
  'купим': '(I) buy', 'то': 'that / it', 'прескупо': 'too expensive', 'десет': 'ten', 'могу': 'I can', 'платим': '(I) pay', 'картицом': 'by card',
  'плаћам': 'I pay', 'готовином': 'in cash', 'добра': 'good (f.)', 'ова': 'this (f.)', 'јефтина': 'cheap (f.)', 'стану': 'apartment (in the …)',
  'мала': 'small (f.)', 'две': 'two (f.)', 'собе': 'rooms', 'удобан': 'comfortable', 'кључеви': 'keys', 'столу': 'table (on the …)',
  'устајем': 'I get up', 'седам': 'seven', 'кафу': 'coffee (object form)', 'касно': 'late', 'спавање': 'sleeping — ићи на спавање = go to bed',
  'сваки': 'every', 'дан': 'day', 'једемо': 'we eat', 'читам': 'I read', 'филм': 'film', 'почиње': 'starts', 'петнаест': 'fifteen',
  'касниш': 'you are late', 'воз': 'train', 'стиже': 'arrives', 'још': 'more / still', 'пет': 'five', 'минута': 'minutes', 'лепо': 'nice (n.)',
  'пада': 'falls', 'зими': 'in winter', 'хладно': 'cold', 'лети': 'in summer', 'какво': 'what kind of (n.)', 'идемо': 'we go / we are going',
  'иду': 'they go', 'планину': 'mountain (to the …)', 'играм': 'I play', 'фудбал': 'football', 'слушам': 'I listen to', 'музику': 'music (object form)',
  'воли': 'likes / loves', 'пева': 'sings', 'хоћемо': 'do we want / shall we', 'гледамо': 'we watch', 'добро': 'well', 'кува': 'cooks',
  'бавиш': 'you do (бавити се = to do, take up)', 'спортом': 'sport (with …)', 'појео': 'ate (m.)', 'појела': 'ate (f.)', 'радио': 'worked (m.)',
  'гледали': 'watched (plural)', 'отишла': 'went / left (f.)', 'париз': 'Paris', 'завршио': 'finished (m.)', 'завршила': 'finished (f.)',
  'прошле': 'last (f.)', 'недеље': 'week (…’s)', 'су': 'are (they are)', 'остали': 'stayed (plural)', 'код': 'at — код куће = at home',
  'куће': 'home (at …)', 'ћу': 'will (I will)', 'путовати': 'to travel', 'посетићемо': 'we will visit', 'рим': 'Rome', 'ће': 'will (he / she will)',
  'отићи': 'to leave / go away', 'одмор': 'holiday', 'следеће': 'next (f.)', 'године': 'year (…’s)', 'учити': 'to learn', 'руски': 'Russian',
  'какви': 'what kind of (plural)', 'твоји': 'your (plural)', 'планови': 'plans', 'резервисао': 'booked (m.)', 'резервисала': 'booked (f.)',
  'собу': 'room (object form)', 'јабуку': 'apple (object form)', 'мој': 'my', 'тежак': 'heavy', 'плажу': 'beach (to the …)', 'отвара': 'opens', 'фотографише': 'takes photos',
  'полеће': 'takes off', 'брат': 'brother', 'ауто': 'car', 'кухиња': 'kitchen', 'купатило': 'bathroom', 'кревет': 'bed', 'кошта?': 'costs',
});

C.sources = [
  'University of Belgrade, Faculty of Philology: A1 level description for Serbian as a foreign language',
  'Mira Danilović, “Korak po korak / Step by Step” (Serbian for beginners): order of cases',
  'Council of Europe, CEFR descriptors: A1 topics and can-do statements',
];
}
