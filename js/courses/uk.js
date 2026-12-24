// OpenLingo: Ukrainian course (CEFR A1 to C2). This file holds units 1–10 (A1).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Ukrainian word order']
// Story:    { title, lines: [[speaker, Ukrainian, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.uk = {
  id: 'uk',
  name: 'Ukrainian',
  native: 'Українська',
  color: '#0b6bcb',
  tts: ['uk-UA', 'uk'],
  units: [],
  gloss: {},
  // [letter, transliteration, sound, example, meaning]
  letters: [
    ['А', 'a', 'a in father', 'мама', 'mum'],
    ['Б', 'b', 'b in book', 'брат', 'brother'],
    ['В', 'v', 'v before a vowel; w in cow at the end of a syllable', 'вода', 'water'],
    ['Г', 'h', 'a breathy, voiced h', 'голова', 'head'],
    ['Ґ', 'g', 'g in go (rare)', 'ґудзик', 'button'],
    ['Д', 'd', 'd in dog', 'дім', 'house'],
    ['Е', 'e', 'e in met', 'небо', 'sky'],
    ['Є', 'ye', 'ye in yes', 'Європа', 'Europe'],
    ['Ж', 'zh', 's in pleasure', 'жінка', 'woman'],
    ['З', 'z', 'z in zoo', 'зима', 'winter'],
    ['И', 'y', 'i in bit', 'син', 'son'],
    ['І', 'i', 'ee in see', 'ім\'я', 'name'],
    ['Ї', 'yi', 'yee in yeeha, always two sounds', 'їжа', 'food'],
    ['Й', 'y', 'y in boy', 'чай', 'tea'],
    ['К', 'k', 'k in sky', 'кіт', 'cat'],
    ['Л', 'l', 'l in ball', 'літо', 'summer'],
    ['М', 'm', 'm in map', 'море', 'sea'],
    ['Н', 'n', 'n in no', 'ніч', 'night'],
    ['О', 'o', 'o in more, never reduced', 'молоко', 'milk'],
    ['П', 'p', 'p in spy', 'парк', 'park'],
    ['Р', 'r', 'a rolled r', 'риба', 'fish'],
    ['С', 's', 's in sun', 'сестра', 'sister'],
    ['Т', 't', 't in stop', 'так', 'yes'],
    ['У', 'u', 'oo in food', 'урок', 'lesson'],
    ['Ф', 'f', 'f in fun', 'фото', 'photo'],
    ['Х', 'kh', 'ch in Scottish loch', 'хліб', 'bread'],
    ['Ц', 'ts', 'ts in cats', 'цукор', 'sugar'],
    ['Ч', 'ch', 'ch in chat', 'час', 'time'],
    ['Ш', 'sh', 'sh in shop', 'школа', 'school'],
    ['Щ', 'shch', 'shch in fresh cheese', 'борщ', 'borshch'],
    ['Ь', 'ʹ', 'soft sign: softens the consonant before it', 'день', 'day'],
    ['Ю', 'yu', 'u in use', 'юнак', 'young man'],
    ['Я', 'ya', 'ya in yard', 'яблуко', 'apple'],
  ],
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Український правопис 2019 (Ukrainian orthography)',
  ],
};
(() => {
const C = window.OL_COURSES.uk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Reading Ukrainian</h3>
    <p>Ukrainian uses its own Cyrillic alphabet of 33 letters. Learn it in the Letters tab. It is read almost exactly as written: an <b>о</b> is always a clear “o”. The letters <b>і, ї, є, ґ</b> do not exist in Russian, and <b>г</b> is a soft “h”.</p>
    <h3>Hello and goodbye</h3>
    <p><b>Привіт</b> is for friends. <b>Добрий день</b> works with anyone, <b>добрий вечір</b> in the evening. To leave, say <b>до побачення</b>, or <b>бувай</b> to a friend.</p>
    <h3>No “to be”, no articles</h3>
    <p>The present tense drops “am / is / are”, and there is no “a” or “the”: <b>Я студент.</b> = I am a student. <b>Вона з Києва.</b> = She is from Kyiv.</p>
    <h3>Calling someone: the vocative</h3>
    <p>Names change when you speak to a person: <b>Оля → Олю!</b>, <b>Марко → Марку!</b>, <b>мама → мамо!</b>, <b>Тарас → Тарасе!</b></p>`, [
    L('Hello', [
      ['привіт', 'hi / hello (informal)', 'hi', 'hello'],
      ['добрий день', 'good morning / good day', 'good morning', 'good afternoon', 'good day', 'hello'],
      ['добрий вечір', 'good evening'],
      ['на добраніч', 'good night'],
      ['до побачення', 'goodbye', 'bye'],
      ['дякую', 'thank you', 'thanks'],
      ['будь ласка', "please / you're welcome", 'please', "you're welcome", 'here you are'],
      ['так', 'yes'],
    ], [
      ['Привіт, Олю!', 'Hi, Olya!', 'Hello, Olya!', 'Hi, Olia!', 'Hello, Olia!', 'Hey, Olya!'],
      ['Добрий день, пане Марку.', 'Good afternoon, Mr Marko.', 'Good day, Mr Marko.', 'Hello, Mr Marko.', 'Good morning, Mr Marko.', 'Good afternoon, Marko.'],
      ['На добраніч, мамо.', 'Good night, Mum.', 'Goodnight, Mum.', '~Добраніч, мамо.'],
      ['Так, дякую.', 'Yes, thank you.', 'Yes, thanks.'],
      ['Як справи?', 'How are you?', 'How are things?', 'How is it going?', 'How are you doing?', 'How is everything?', '~Як ти?', '~Як у тебе справи?', '~Як у вас справи?', '~Як твої справи?'],
      ['Добре, дякую.', 'I am well, thank you.', 'Well, thank you.', 'Fine, thank you.', 'Fine, thanks.', 'Good, thanks.', 'Well, thanks.', 'I am fine, thank you.', 'I am good, thank you.', 'I am well, thanks.', 'I am fine, thanks.', 'Good, thank you.', '=Дякую, добре.'],
    ]),
    L('Introductions', [
      ['мене звати', 'my name is', 'I am called'],
      ['я', 'I'],
      ['ти', 'you (informal)', 'you'],
      ['ви', 'you (formal / several people)', 'you'],
      ['він', 'he'],
      ['вона', 'she'],
      ['колега', 'colleague', 'coworker', 'co-worker'],
    ], [
      ['Мене звати Марко.', 'My name is Marko.', 'I am called Marko.'],
      ['Як тебе звати?', 'What is your name?', 'What are you called?', '~Як вас звати?', "~Як твоє ім'я?", "~Як ваше ім'я?"],
      ['Я Оля.', 'I am Olya.', 'I am Olia.', 'My name is Olya.', '~Мене звати Оля.'],
      ['Ти Тарас?', 'Are you Taras?', 'Is your name Taras?', '~Ви Тарас?'],
      ['Я Оля, а ти Марко.', 'I am Olya and you are Marko.', 'I am Olia and you are Marko.', 'I am Olya, but you are Marko.', '~Я Оля, а ви Марко.'],
      ['Дуже приємно.', 'Nice to meet you.', 'Pleased to meet you.', 'Very nice to meet you.', 'It is nice to meet you.', 'A pleasure to meet you.', '~Приємно познайомитися.', '~Дуже приємно познайомитися.'],
    ]),
    L('Where are you from?', [
      ['з', 'from / with', 'from', 'with'],
      ['Україна', 'Ukraine'],
      ['Англія', 'England'],
      ['країна', 'country'],
      ['місто', 'city / town', 'city', 'town'],
      ['звідки', 'where from', 'from where'],
      ['теж', 'also / too', 'also', 'too'],
    ], [
      ['Звідки ти?', 'Where are you from?', 'Where do you come from?', '~Звідки ви?'],
      ['Я з України.', 'I am from Ukraine.', 'I come from Ukraine.'],
      ['Вона з Англії.', 'She is from England.', 'She comes from England.'],
      ['Він теж з Києва.', 'He is also from Kyiv.', 'He is from Kyiv too.', 'He is from Kyiv as well.', 'He also comes from Kyiv.', '~Він також з Києва.'],
      ['Ми з України.', 'We are from Ukraine.', 'We come from Ukraine.'],
      ['Це гарне місто.', 'This is a pretty city.', 'It is a pretty city.', 'This is a nice city.', 'It is a nice city.', 'This is a pretty town.', 'It is a pretty town.', 'This is a beautiful city.', 'It is a beautiful city.', 'This is a nice town.', 'This is a beautiful town.', 'This is a lovely city.', '~Це красиве місто.'],
    ]),
  ], { title: 'На вечірці', lines: [
    ['Оля', 'Привіт! Мене звати Оля. А тебе?', 'Hi! My name is Olya. And yours?'],
    ['Марко', 'Привіт, Олю. Я Марко.', 'Hi, Olya. I am Marko.'],
    ['Оля', 'Звідки ти, Марку?', 'Where are you from, Marko?'],
    ['Марко', 'Я з Одеси. А ти?', 'I am from Odesa. And you?'],
    ['Оля', 'Я зі Львова.', 'I am from Lviv.'],
    ['Марко', 'О, там дуже добра кава!', 'Oh, the coffee there is very good!'],
    ['Оля', 'А в Одесі є море. Дуже приємно!', 'And Odesa has the sea. Nice to meet you!'],
  ], q: [['Where is Marko from?', ['Odesa', 'Lviv', 'Kyiv']], ['What is good in Lviv?', ['The coffee', 'The sea', 'The parties']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>Three genders</h3>
    <p>The ending shows the gender: a consonant is masculine (<b>брат</b>), <b>-а, -я</b> feminine (<b>сестра</b>), <b>-о, -е</b> neuter (<b>місто</b>). “My” is <b>мій</b> брат, <b>моя</b> сестра, <b>моє</b> місто, <b>мої</b> діти.</p>
    <h3>To have</h3>
    <p>There are two ways: <b>У мене є брат</b> (literally “at me there is a brother”) and <b>Я маю брата</b>. Both are good Ukrainian.</p>
    <h3>Not having: the genitive</h3>
    <p><b>немає</b> = there is not, plus the genitive: <b>У мене немає часу</b> = I have no time. <b>У мене немає брата.</b></p>
    <h3>Age</h3>
    <p>The person is in the dative: <b>Мені двадцять років</b> = I am twenty. Ask: <b>Скільки тобі років?</b></p>`, [
    L('My family', [
      ['мати', 'mother'],
      ['батько', 'father'],
      ['брат', 'brother'],
      ['сестра', 'sister'],
      ['син', 'son'],
      ['донька', 'daughter'],
      ['бабуся', 'grandmother', 'grandma'],
      ['дідусь', 'grandfather', 'grandpa'],
    ], [
      ['Мою маму звати Ірина.', 'My mother is called Iryna.', "My mother's name is Iryna.", 'My mum is called Iryna.', "My mum's name is Iryna.", 'My mother is Iryna.'],
      ['У мене є брат і сестра.', 'I have a brother and a sister.', 'I have one brother and one sister.', 'I have a brother and sister.', 'I have got a brother and a sister.', '~Я маю брата і сестру.', '~У мене є брат та сестра.'],
      ['Моя бабуся з Полтави.', 'My grandmother is from Poltava.', 'My grandma is from Poltava.', 'My grandmother comes from Poltava.'],
      ['У тебе є брати й сестри?', 'Do you have brothers and sisters?', 'Do you have any brothers and sisters?', 'Do you have siblings?', 'Have you got any brothers or sisters?', 'Do you have any siblings?', 'Have you got any siblings?', 'Do you have any brothers or sisters?', 'Do you have brothers or sisters?', '~У вас є брати й сестри?', '~Ти маєш братів і сестер?'],
      ['Це мій син.', 'This is my son.', 'That is my son.', 'He is my son.', 'It is my son.'],
    ]),
    L('Friends and children', [
      ['хлопчик', 'boy'],
      ['дівчинка', 'girl (child)', 'girl'],
      ['чоловік', 'man / husband', 'man', 'husband'],
      ['жінка', 'woman'],
      ['собака', 'dog'],
      ['кіт', 'cat'],
      ['дитина', 'child'],
      ['друг', 'close friend', 'friend', 'good friend'],
    ], [
      ['У хлопчика є собака.', 'The boy has a dog.', 'The boy has got a dog.', 'The little boy has a dog.', '~Хлопчик має собаку.', '~У хлопця є собака.'],
      ['Це моя дівчина.', 'This is my girlfriend.', 'She is my girlfriend.', 'That is my girlfriend.'],
      ['У цієї жінки два коти.', 'This woman has two cats.', 'That woman has two cats.', 'This woman has got two cats.', '~У цієї жінки є два коти.', '~Ця жінка має двох котів.'],
      ['Хто це?', 'Who is this?', 'Who is that?', 'Who is it?', 'Who is he?', 'Who is she?', '=Це хто?'],
      ['У мене немає дітей.', 'I do not have children.', 'I have no children.', 'I do not have any children.', 'I do not have kids.', 'I do not have any kids.', 'I have no kids.', '~Я не маю дітей.'],
      ['Мій друг живе в Харкові.', 'My friend lives in Kharkiv.', 'A friend of mine lives in Kharkiv.', '~Мій друг мешкає в Харкові.'],
    ]),
    L('Age and looks', [
      ['високий', 'tall / high', 'tall', 'high'],
      ['низький', 'short (height) / low', 'short', 'low'],
      ['молодий', 'young'],
      ['старий', 'old'],
      ['волосся', 'hair'],
      ['очі', 'eyes'],
      ['роки', 'years'],
      ['гарний', 'pretty', 'nice'],
    ], [
      ['Мені двадцять років.', 'I am twenty years old.', 'I am twenty.'],
      ['Скільки тобі років?', 'How old are you?', 'What is your age?', '~Скільки вам років?'],
      ['Мій брат дуже високий.', 'My brother is very tall.'],
      ['У неї блакитні очі.', 'She has blue eyes.', 'She has got blue eyes.', 'Her eyes are blue.', '~Вона має блакитні очі.', '~У неї сині очі.', '~У неї голубі очі.'],
      ['У моєї сестри довге волосся.', 'My sister has long hair.', 'My sister has got long hair.', "My sister's hair is long.", '~Моя сестра має довге волосся.'],
      ['Мій дідусь старий, але сильний.', 'My grandfather is old but strong.'],
      ['Він не старий.', 'He is not old.'],
    ]),
  ], { title: 'Старе фото', lines: [
    ['Соломія', 'Хто це на фото?', 'Who is this in the photo?'],
    ['Богдан', 'Це моя родина. Ось мама, ось тато.', 'This is my family. Here is Mum, here is Dad.'],
    ['Соломія', 'А хто цей хлопчик з котом?', 'And who is this boy with the cat?'],
    ['Богдан', 'Це я. Мені тут шість років.', 'That is me. I am six here.'],
    ['Соломія', 'Який гарний! А де цей кіт?', 'How cute! And where is that cat?'],
    ['Богдан', 'Кіт там, на дивані. Йому двадцять років!', 'The cat is there, on the sofa. He is twenty!'],
  ], q: [['How old is Bohdan in the photo?', ['Six', 'Twenty', 'Ten']], ['Where is the cat now?', ['On the sofa', 'In the garden', "At Solomiia's"]], ['How old is the cat?', ['Twenty', 'Six', 'Two']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>Ordering politely</h3>
    <p><b>Мені, будь ласка, каву</b> = a coffee for me, please. <b>Можна …?</b> = may I have …? <b>Я хотів би</b> (man) or <b>я хотіла б</b> (woman) = I would like.</p>
    <h3>The accusative</h3>
    <p>What you eat, drink or want: feminine <b>-а</b> becomes <b>-у</b>, <b>-я</b> becomes <b>-ю</b>: <b>кава → Я п'ю каву.</b> Masculine and neuter things do not change: <b>хліб, пиво</b>.</p>
    <h3>A glass of …</h3>
    <p>After a quantity comes the genitive: <b>склянка води</b> = a glass of water, <b>багато молока</b> = a lot of milk.</p>`, [
    L('Drinks', [
      ['вода', 'water'],
      ['кава', 'coffee'],
      ['чай', 'tea'],
      ['молоко', 'milk'],
      ['сік', 'juice'],
      ['пиво', 'beer'],
      ['хотіти', 'to want'],
    ], [
      ['Каву, будь ласка.', 'A coffee, please.', 'Coffee, please.', 'I would like a coffee, please.', 'One coffee, please.', 'Can I have a coffee, please?', '~Мені каву, будь ласка.', '~Одну каву, будь ласка.'],
      ["Я п'ю чай з молоком.", 'I drink tea with milk.', 'I am drinking tea with milk.', 'I have tea with milk.', 'I take my tea with milk.'],
      ['Ти хочеш воду чи сік?', 'Do you want water or juice?', 'Would you like water or juice?', 'Do you want some water or juice?', '~Ти хочеш води чи соку?', '~Ви хочете воду чи сік?', '~Ви хочете води чи соку?'],
      ['Я хотів би пиво.', 'I would like a beer.', 'I would like beer.', 'I would like some beer.', '~Я хотіла б пиво.', '~Я хотів би пива.', '~Я хотіла б пива.'],
      ["Вона не п'є кави.", 'She does not drink coffee.', 'She is not drinking coffee.', 'She does not drink any coffee.', "~Вона не п'є каву."],
      ['Кава гаряча.', 'The coffee is hot.', 'Coffee is hot.', 'This coffee is hot.'],
    ]),
    L('Food', [
      ['хліб', 'bread'],
      ['сир', 'cheese'],
      ['яйце', 'egg'],
      ["м'ясо", 'meat'],
      ['риба', 'fish'],
      ['яблуко', 'apple'],
      ['їсти', 'to eat'],
    ], [
      ['Я їм хліб із сиром.', 'I eat bread with cheese.', 'I am eating bread with cheese.', 'I am having bread with cheese.', 'I eat bread and cheese.', 'I am eating bread and cheese.'],
      ['Я люблю рибу.', 'I like fish.', 'I love fish.', '~Мені подобається риба.'],
      ["Я не їм м'яса.", 'I do not eat meat.', 'I am not eating meat.', 'I do not eat any meat.', "~Я не їм м'ясо."],
      ['Дитина їсть яблуко.', 'The child is eating an apple.', 'The child eats an apple.'],
      ['Борщ дуже смачний.', 'The borshch is very tasty.', 'The borscht is very tasty.', 'The borshch is very good.', 'The borscht is very good.', 'The borscht is delicious.', 'The borshch is delicious.', 'Borshch is very tasty.', 'Borscht is very tasty.'],
    ]),
    L('At the restaurant', [
      ['ресторан', 'restaurant'],
      ['столик', 'table (in a café)', 'table'],
      ['суп', 'soup'],
      ['рахунок', 'bill', 'check'],
      ['офіціант', 'waiter'],
      ['голодний', 'hungry'],
      ['смачний', 'tasty', 'delicious'],
    ], [
      ['Рахунок, будь ласка.', 'The bill, please.', 'Can I have the bill, please?', 'The check, please.', 'Could I have the bill, please?', 'Can we have the bill, please?', 'Could we have the bill, please?', 'May I have the bill, please?', 'Can I have the check, please?', '~Можна рахунок, будь ласка?'],
      ['Я голодний.', 'I am hungry.', '~Я голодна.'],
      ['Цей столик вільний?', 'Is this table free?', 'Is that table free?', 'Is this table available?', '~Цей стіл вільний?'],
      ['Що ви порадите?', 'What do you recommend?', 'What would you recommend?', 'What do you suggest?', 'What do you advise?', '~Що ви рекомендуєте?', '~Що ти порадиш?'],
      ['На десерт морозиво, будь ласка.', 'For dessert, ice cream, please.', 'Ice cream for dessert, please.'],
      ['Усе було дуже смачно.', 'Everything was very tasty.', 'Everything was delicious.', 'Everything was very good.', 'It was all very tasty.', 'It was all delicious.', 'It was all very good.'],
    ]),
  ], { title: 'У кафе', lines: [
    ['Офіціант', 'Добрий день! Що будете їсти?', 'Good afternoon! What will you have to eat?'],
    ['Пані Ніна', 'А що у вас є?', 'And what do you have?'],
    ['Офіціант', 'Є борщ, вареники і риба.', 'There is borshch, varenyky and fish.'],
    ['Пані Ніна', 'Борщ, будь ласка. І чай.', 'Borshch, please. And tea.'],
    ['Офіціант', 'Борщ зі сметаною?', 'The borshch with sour cream?'],
    ['Пані Ніна', 'Звичайно! Борщ без сметани — це просто червона вода.', 'Of course! Borshch without sour cream is just red water.'],
  ], q: [['What does Nina order?', ['Borshch and tea', 'Fish and coffee', 'Varenyky and tea']], ['What does she want in the borshch?', ['Sour cream', 'Meat', 'Salt']], ['What does she call borshch without it?', ['Red water', 'Hot tea', 'Cold soup']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>One, two</h3>
    <p><b>Один, одна, одне</b> match the noun. Two is <b>два</b>, but <b>дві</b> with feminine nouns: <b>два коти, дві кави</b>.</p>
    <h3>2–4 and 5+</h3>
    <p>After 2, 3 and 4 use the normal plural: <b>два брати, три сестри</b>. From 5 up use the genitive plural: <b>п'ять братів, десять сестер</b>. 21 behaves like 1, and 22–24 like 2–4.</p>
    <h3>Hryvnia</h3>
    <p><b>одна гривня, дві гривні, п'ять гривень</b>. The small coin is the <b>копійка</b>.</p>
    <h3>On + day</h3>
    <p><b>у</b> or <b>в</b> + accusative: <b>у понеділок, у середу, в суботу</b>. <b>у</b> and <b>в</b> mean the same; Ukrainian picks whichever is easier to say.</p>`, [
    L('Numbers', [
      ['один', 'one'],
      ['два', 'two'],
      ['три', 'three'],
      ['чотири', 'four'],
      ["п'ять", 'five'],
      ['десять', 'ten'],
    ], [
      ['У мене три сестри.', 'I have three sisters.', 'I have got three sisters.', '~У мене є три сестри.', '~Я маю трьох сестер.'],
      ['Дві кави, будь ласка.', 'Two coffees, please.', 'Two cups of coffee, please.'],
      ["Удома п'ять котів.", 'There are five cats at home.', 'There are five cats in the house.', 'At home there are five cats.', "~Удома є п'ять котів."],
      ['У мене тільки один брат.', 'I have only one brother.', 'I only have one brother.', 'I have got only one brother.', '~У мене є тільки один брат.'],
      ['Один, два, три, чотири!', 'One, two, three, four!'],
    ]),
    L('Days', [
      ['сьогодні', 'today'],
      ['завтра', 'tomorrow'],
      ['вчора', 'yesterday'],
      ['день', 'day'],
      ['понеділок', 'Monday'],
      ['субота', 'Saturday'],
      ['тиждень', 'week'],
    ], [
      ['Сьогодні понеділок.', 'Today is Monday.', 'It is Monday today.', 'It is Monday.'],
      ['Завтра вівторок.', 'Tomorrow is Tuesday.', 'It is Tuesday tomorrow.', 'Tomorrow will be Tuesday.'],
      ['У суботу я не працюю.', 'I do not work on Saturday.', 'On Saturday I do not work.', 'I do not work on Saturdays.', 'I am not working on Saturday.', 'On Saturdays I do not work.', 'On Saturday I am not working.', '=Я не працюю у суботу.'],
      ['У тижні сім днів.', 'There are seven days in a week.', 'A week has seven days.', 'There are seven days in the week.', 'The week has seven days.', '~Тиждень має сім днів.'],
      ['Який сьогодні день?', 'What day is it today?', 'What day is today?', 'Which day is it today?', 'What day is it?'],
    ]),
    L('Up to 100', [
      ['двадцять', 'twenty'],
      ["п'ятдесят", 'fifty'],
      ['сто', 'a hundred', 'one hundred'],
      ['година', 'hour'],
      ['хвилина', 'minute'],
      ['скільки', 'how much / how many', 'how much', 'how many'],
      ['коштувати', 'to cost'],
    ], [
      ['Скільки це коштує?', 'How much does it cost?', 'How much does this cost?', 'How much is it?', 'How much is this?', 'How much is that?', 'What does it cost?', 'What does this cost?', 'How much does that cost?'],
      ['Це коштує двадцять гривень.', 'It costs twenty hryvnias.', 'This costs twenty hryvnias.', 'It costs twenty hryvnia.', 'It costs 20 hryvnias.', 'It is twenty hryvnias.', 'This costs twenty hryvnia.', 'That costs twenty hryvnias.'],
      ['В одній годині шістдесят хвилин.', 'There are sixty minutes in an hour.', 'An hour has sixty minutes.', 'There are sixty minutes in one hour.', 'One hour has sixty minutes.', 'One hour is sixty minutes.'],
      ['У мене сто гривень.', 'I have a hundred hryvnias.', 'I have one hundred hryvnias.', 'I have a hundred hryvnia.', 'I have 100 hryvnias.', 'I have got a hundred hryvnias.', '~У мене є сто гривень.', '~Я маю сто гривень.'],
      ['Котра година?', 'What time is it?', 'What is the time?', 'What time is it now?', '~Котра зараз година?'],
      ['Зараз восьма.', "It is eight o'clock.", "It is eight o'clock now.", 'It is eight.', 'It is eight now.', 'It is now eight.', "It is now eight o'clock.", '~Зараз восьма година.'],
    ]),
  ], { title: 'На базарі', lines: [
    ['Пан Степан', 'Добрий день! Скільки коштують ці яблука?', 'Good afternoon! How much are these apples?'],
    ['Продавчиня', 'Тридцять гривень за кілограм.', 'Thirty hryvnias a kilo.'],
    ['Пан Степан', 'А кавун?', 'And the watermelon?'],
    ['Продавчиня', "П'ятдесят.", 'Fifty.'],
    ['Пан Степан', 'Добре. Один кавун, будь ласка.', 'All right. One watermelon, please.'],
    ['Продавчиня', 'Великий чи малий?', 'Big or small?'],
    ['Пан Степан', "Великий! У мене п'ять онуків.", 'A big one! I have five grandchildren.'],
    ['Продавчиня', 'Тоді вам треба два!', 'Then you need two!'],
  ], q: [['How much is a kilo of apples?', ['30 hryvnias', '50 hryvnias', '20 hryvnias']], ['What does Stepan buy?', ['A watermelon', 'Apples', 'Bread']], ['How many grandchildren does he have?', ['Five', 'Two', 'Three']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>Where? The locative</h3>
    <p>After <b>у / в</b> (in) and <b>на</b> (on, at) nouns change: <b>банк → у банку, школа → у школі, вулиця → на вулиці</b>.</p>
    <h3>Where to?</h3>
    <p>To go to a place, use <b>до</b> + genitive (<b>до банку, до школи</b>) or <b>у / в, на</b> + accusative (<b>у школу, на роботу</b>).</p>
    <h3>On foot or by vehicle</h3>
    <p><b>Я йду</b> = I am going on foot. <b>Я їду</b> = I am going by vehicle. By bus is the instrumental with no preposition: <b>Я їду автобусом.</b></p>`, [
    L('In the city', [
      ['вулиця', 'street'],
      ['магазин', 'shop', 'store'],
      ['банк', 'bank'],
      ['школа', 'school'],
      ['аптека', 'pharmacy', "chemist's", 'drugstore'],
      ['близько', 'near', 'close'],
      ['далеко', 'far', 'far away'],
    ], [
      ['Де банк?', 'Where is the bank?'],
      ['Аптека близько від школи.', 'The pharmacy is near the school.', 'The pharmacy is close to the school.', "The chemist's is near the school.", 'The drugstore is near the school.', '~Аптека близько до школи.', '~Аптека біля школи.', '~Аптека недалеко від школи.'],
      ['Магазин на цій вулиці.', 'The shop is on this street.', 'The store is on this street.', 'The shop is in this street.', 'There is a shop on this street.', '~Крамниця на цій вулиці.'],
      ['Це далеко?', 'Is it far?', 'Is this far?', 'Is it far away?', 'Is that far?'],
      ['У місті є великий парк.', 'There is a big park in the city.', 'There is a big park in the town.', 'The city has a big park.', 'The town has a big park.', 'In the city there is a big park.'],
    ]),
    L('Directions', [
      ['прямо', 'straight ahead', 'straight', 'straight on'],
      ['ліворуч', '(to the) left', 'left', 'to the left'],
      ['праворуч', '(to the) right', 'right', 'to the right'],
      ['тут', 'here'],
      ['там', 'there'],
      ['ріг', 'corner'],
    ], [
      ['Ідіть прямо, будь ласка.', 'Please go straight ahead.', 'Go straight ahead, please.', 'Please go straight.', 'Please go straight on.', 'Go straight on, please.', 'Go straight, please.', 'Walk straight ahead, please.', '~Іди прямо, будь ласка.'],
      ['Потім праворуч.', 'Then to the right.', 'Then right.', 'Then turn right.', 'Then on the right.', 'Then go right.', '~Потім направо.'],
      ['Банк на розі.', 'The bank is on the corner.', 'There is a bank on the corner.', 'The bank is at the corner.'],
      ['Школа там, ліворуч.', 'The school is there, on the left.', 'The school is over there, on the left.', 'The school is there, on the left side.', 'The school is there, to the left.', 'The school is over there, to the left.'],
      ['Вибачте, де вокзал?', 'Excuse me, where is the station?', 'Excuse me, where is the train station?', 'Excuse me, where is the railway station?', 'Sorry, where is the station?', '~Перепрошую, де вокзал?'],
    ]),
    L('Transport', [
      ['автобус', 'bus'],
      ['поїзд', 'train'],
      ['машина', 'car'],
      ['велосипед', 'bicycle', 'bike'],
      ['квиток', 'ticket'],
      ['зупинка', '(bus) stop', 'stop', 'bus stop'],
      ['іти', 'to go (on foot)', 'to go', 'to walk'],
    ], [
      ['Я їду на роботу автобусом.', 'I go to work by bus.', 'I am going to work by bus.', 'I take the bus to work.', 'I am taking the bus to work.', 'I travel to work by bus.', '~Я їжджу на роботу автобусом.'],
      ['Я йду в магазин.', 'I am going to the shop.', 'I am going to the store.', 'I am walking to the shop.', 'I am walking to the store.', 'I am on my way to the shop.', '~Я йду до магазину.', '~Я йду в крамницю.'],
      ['Поїзд швидкий.', 'The train is fast.'],
      ['Квиток до Києва, будь ласка.', 'A ticket to Kyiv, please.', 'One ticket to Kyiv, please.', 'A ticket for Kyiv, please.', 'One ticket for Kyiv, please.', '~Один квиток до Києва, будь ласка.'],
      ['У нього нова машина.', 'He has a new car.', 'He has got a new car.', 'His car is new.', '~Він має нову машину.', '~У нього нове авто.'],
      ['Де зупинка?', 'Where is the bus stop?', 'Where is the stop?', 'Where is the bus station?', '~Де автобусна зупинка?'],
    ]),
  ], { title: 'Де музей?', lines: [
    ['Туристка', 'Вибачте, де музей?', 'Excuse me, where is the museum?'],
    ['Хлопець', 'Ідіть прямо, потім ліворуч.', 'Go straight ahead, then left.'],
    ['Туристка', 'Це далеко?', 'Is it far?'],
    ['Хлопець', "Ні, п'ять хвилин. Біля парку.", 'No, five minutes. Next to the park.'],
    ['Туристка', 'Дякую! А музей сьогодні працює?', 'Thank you! And is the museum open today?'],
    ['Хлопець', 'Ні, сьогодні понеділок. Але кафе біля музею працює!', 'No, today is Monday. But the café next to the museum is open!'],
  ], q: [['How far is the museum?', ['Five minutes', 'An hour', 'Two kilometres']], ['Why is it closed?', ['It is Monday', 'It is late', 'It is a holiday']], ['What is open?', ['The café', 'The bank', 'The shop']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>Two verb groups</h3>
    <p><b>читати</b> (to read): я читаю, ти читаєш, він читає, ми читаємо, ви читаєте, вони читають. <b>говорити</b> (to speak): я говорю, ти говориш, він говорить, ми говоримо, ви говорите, вони говорять.</p>
    <h3>Verbs in -увати</h3>
    <p>The middle changes to <b>-у-</b>: <b>працювати → я працюю, ти працюєш</b>; <b>малювати → я малюю</b>.</p>
    <h3>Speaking a language</h3>
    <p><b>Я говорю українською</b> = I speak Ukrainian. <b>Я вивчаю українську мову</b> = I am learning Ukrainian.</p>
    <h3>Verbs in -ся</h3>
    <p><b>-ся</b> means that the action stays with the person: <b>вчитися</b> (to study): я вчуся, ти вчишся, він вчиться.</p>`, [
    L('Activities', [
      ['читати', 'to read'],
      ['писати', 'to write'],
      ['слухати', 'to listen'],
      ['дивитися', 'to watch'],
      ['робити', 'to do / to make', 'to do', 'to make'],
      ['книга', 'book'],
      ['музика', 'music'],
    ], [
      ['Я читаю книгу.', 'I am reading a book.', 'I read a book.', 'I am reading the book.'],
      ['Що ти робиш?', 'What are you doing?', 'What do you do?', 'What are you up to?', 'What are you making?', '~Що ви робите?'],
      ['Ми слухаємо музику.', 'We are listening to music.', 'We listen to music.'],
      ['Вони дивляться фільм.', 'They are watching a film.', 'They are watching a movie.', 'They watch a film.', 'They are watching the film.', 'They are watching the movie.', '~Вони дивляться кіно.'],
      ['Я пишу листа бабусі.', 'I am writing a letter to Grandma.', 'I am writing a letter to my grandmother.', 'I am writing a letter to my grandma.', 'I am writing Grandma a letter.', 'I am writing my grandmother a letter.', '~Я пишу лист бабусі.'],
      ['Увечері я читаю газету.', 'In the evening I read the newspaper.', 'I read the newspaper in the evening.', 'In the evening I read a newspaper.', 'In the evenings I read the newspaper.', 'I read the newspaper in the evenings.', 'I read a newspaper in the evening.'],
    ]),
    L('Languages', [
      ['говорити', 'to speak / to say', 'to speak', 'to say'],
      ['розуміти', 'to understand'],
      ['українською', 'in Ukrainian', 'Ukrainian'],
      ['англійською', 'in English', 'English'],
      ['мова', 'language', 'speech'],
      ['слово', 'word'],
    ], [
      ['Я трохи говорю українською.', 'I speak a little Ukrainian.', 'I speak Ukrainian a little.', 'I speak some Ukrainian.', 'I can speak a little Ukrainian.', 'I speak a bit of Ukrainian.', '=Я говорю трохи українською.', '~Я трохи розмовляю українською.'],
      ['Ви говорите англійською?', 'Do you speak English?', 'Can you speak English?', '~Ти говориш англійською?', '~Ви розмовляєте англійською?', '~Ти розмовляєш англійською?'],
      ['Я не розумію.', 'I do not understand.'],
      ['Що означає це слово?', 'What does this word mean?', 'What is the meaning of this word?', 'What does that word mean?', '=Що це слово означає?', '~Що значить це слово?'],
      ['Я вивчаю українську мову.', 'I am learning Ukrainian.', 'I am studying Ukrainian.', 'I am learning the Ukrainian language.', 'I study Ukrainian.', 'I learn Ukrainian.', 'I am studying the Ukrainian language.', '~Я вивчаю українську.', '~Я вчу українську мову.', '~Я вчу українську.'],
      ['Українська мова складна, але красива.', 'Ukrainian is difficult but beautiful.', 'Ukrainian is hard but beautiful.', 'The Ukrainian language is difficult but beautiful.', 'Ukrainian is complicated but beautiful.', 'Ukrainian is difficult, but it is beautiful.', 'The Ukrainian language is hard but beautiful.', '~Українська мова складна, але гарна.', '~Українська мова важка, але красива.'],
    ]),
    L('Work and study', [
      ['працювати', 'to work'],
      ['робота', 'work / job', 'work', 'job'],
      ['офіс', 'office'],
      ['вчитель', 'teacher'],
      ['лікар', 'doctor'],
      ['студент', 'student'],
      ['вчитися', 'to learn / to study', 'to learn', 'to study'],
    ], [
      ['Я працюю в офісі.', 'I work in an office.', 'I work in the office.', 'I am working in an office.', 'I work at an office.'],
      ['Вона вчителька.', 'She is a teacher.'],
      ['Я студент.', 'I am a student.', '~Я студентка.'],
      ['Де ти працюєш?', 'Where do you work?', 'Where are you working?', '~Де ви працюєте?'],
      ['Мій батько лікар.', 'My father is a doctor.', 'My dad is a doctor.', '~Мій тато лікар.'],
      ['Я не люблю свою роботу.', 'I do not like my job.', 'I do not like my work.', 'I do not love my job.', '~Мені не подобається моя робота.', '~Я не люблю своєї роботи.'],
    ]),
  ], { title: 'У поїзді', lines: [
    ['Дмитро', 'Що ви читаєте?', 'What are you reading?'],
    ['Емма', 'Книгу українською. Я вивчаю мову.', 'A book in Ukrainian. I am learning the language.'],
    ['Дмитро', 'Ви дуже добре говорите!', 'You speak very well!'],
    ['Емма', 'Дякую. Але це дитяча книга.', "Thank you. But it is a children's book."],
    ['Дмитро', 'І що там?', 'And what is in it?'],
    ['Емма', 'Ріпка. Дід тягне ріпку, баба тягне діда…', 'The turnip. Grandpa pulls the turnip, Grandma pulls Grandpa…'],
    ['Дмитро', 'О, я знаю! У кінці приходить мишка.', 'Oh, I know it! At the end the little mouse comes.'],
    ['Емма', 'Ні! Я ще не знала, хто в кінці!', 'No! I did not know the ending yet!'],
  ], q: [['What is Emma reading?', ["A children's book", 'A newspaper', 'A letter']], ['What is the story about?', ['A turnip', 'A train', 'A cat']], ['Why is Emma upset?', ['He told her the ending', 'He does not speak English', 'She lost the book']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Adjectives agree</h3>
    <p><b>червоний светр</b> (m.), <b>червона сукня</b> (f.), <b>червоне пальто</b> (n.), <b>червоні черевики</b> (plural).</p>
    <h3>The accusative of adjectives</h3>
    <p>Feminine <b>-а</b> becomes <b>-у</b> on both words: <b>Я купую червону сукню.</b></p>
    <h3>This and that</h3>
    <p><b>цей</b> светр, <b>ця</b> куртка, <b>це</b> пальто, <b>ці</b> черевики. For “that”, say <b>той, та, те, ті</b>.</p>`, [
    L('Colours', [
      ['білий', 'white'],
      ['чорний', 'black'],
      ['червоний', 'red'],
      ['синій', 'blue'],
      ['зелений', 'green'],
      ['жовтий', 'yellow'],
      ['колір', 'colour', 'color'],
    ], [
      ['Моя машина чорна.', 'My car is black.'],
      ['Трава зелена.', 'The grass is green.', 'Grass is green.'],
      ['Який колір ти любиш?', 'What colour do you like?', 'Which colour do you like?', 'What color do you like?', 'Which color do you like?', 'What colour do you love?', '~Який колір тобі подобається?', '~Який колір ви любите?'],
      ['Я люблю червоні троянди.', 'I like red roses.', 'I love red roses.', '~Мені подобаються червоні троянди.'],
      ['Небо синє.', 'The sky is blue.', '~Небо блакитне.', '~Небо голубе.'],
      ['У неї білий кіт.', 'She has a white cat.', 'She has got a white cat.', 'Her cat is white.', '~У неї є білий кіт.', '~Вона має білого кота.'],
    ]),
    L('Clothes', [
      ['сорочка', 'shirt'],
      ['штани', 'trousers', 'pants'],
      ['взуття', 'shoes', 'footwear'],
      ['сукня', 'dress'],
      ['куртка', 'jacket'],
      ['шапка', 'cap / hat', 'cap', 'hat'],
    ], [
      ['Я купую нову сукню.', 'I am buying a new dress.', 'I buy a new dress.'],
      ['Ці черевики замалі.', 'These shoes are too small.', 'The shoes are too small.', 'These boots are too small.', '~Ці черевики занадто малі.'],
      ['Де моя шапка?', 'Where is my hat?', 'Where is my cap?'],
      ['Він носить білу сорочку.', 'He wears a white shirt.', 'He is wearing a white shirt.'],
      ['Можна приміряти цю куртку?', 'Can I try on this jacket?', 'May I try on this jacket?', 'Can I try this jacket on?', 'Could I try on this jacket?', 'Could I try this jacket on?', 'May I try this jacket on?', '~Можна поміряти цю куртку?', '~Чи можна приміряти цю куртку?'],
    ]),
    L('Prices', [
      ['дорогий', 'expensive / dear', 'expensive', 'dear'],
      ['дешевий', 'cheap'],
      ['гроші', 'money'],
      ['платити', 'to pay'],
      ['купувати', 'to buy'],
      ['розмір', 'size'],
      ['великий', 'big', 'large'],
    ], [
      ['Це занадто дорого.', 'This is too expensive.', 'It is too expensive.', 'That is too expensive.', 'It costs too much.', '~Це надто дорого.', '~Це задорого.'],
      ['Я плачу карткою.', 'I am paying by card.', 'I pay by card.', 'I will pay by card.', 'I am paying with a card.', 'I pay with a card.'],
      ['Цей светр дешевий.', 'This sweater is cheap.', 'This jumper is cheap.'],
      ['У мене немає грошей.', 'I have no money.', 'I do not have money.', 'I do not have any money.', 'I have got no money.', '~Я не маю грошей.'],
      ['Який у вас розмір?', 'What size do you wear?', 'What size do you take?', 'What is your size?', 'What size are you?', 'What size do you have?', '~Який розмір ви носите?', '~Який у тебе розмір?'],
      ['Є більший розмір?', 'Is there a bigger size?', 'Is there a larger size?', 'Do you have a bigger size?', 'Do you have a larger size?', 'Have you got a bigger size?', '~У вас є більший розмір?'],
    ]),
  ], { title: 'Вишиванка', lines: [
    ['Джон', 'Добрий день! Скільки коштує ця сорочка?', 'Good afternoon! How much is this shirt?'],
    ['Продавчиня', 'Це не сорочка. Це вишиванка!', 'This is not a shirt. This is a vyshyvanka!'],
    ['Джон', 'Вона дуже гарна. Можна приміряти?', 'It is very beautiful. Can I try it on?'],
    ['Продавчиня', 'Звичайно. Який у вас розмір?', 'Of course. What size are you?'],
    ['Джон', 'Великий.', 'Large.'],
    ['Продавчиня', 'Ось. Червона чи синя?', 'Here. Red or blue?'],
    ['Джон', 'Синя. А чому ви смієтеся?', 'Blue. And why are you laughing?'],
    ['Продавчиня', 'Бо це жіноча. Але вам дуже личить!', "Because it is a woman's one. But it really suits you!"],
  ], q: [['What is John buying?', ['An embroidered shirt', 'A jacket', 'A hat']], ['Which colour does he choose?', ['Blue', 'Red', 'White']], ['Why does the seller laugh?', ['The shirt is for women', 'It is too small', 'He has no money']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>Verbs in -ся</h3>
    <p>Many daily verbs end in <b>-ся</b>: <b>я вмиваюся</b> (I wash my face), <b>ти вмиваєшся, він вмивається, ми вмиваємося</b>. The <b>-ся</b> always stays at the end.</p>
    <h3>Telling the time</h3>
    <p>Hours are ordinal numbers: <b>перша</b> (one), <b>друга</b> (two), <b>восьма</b> (eight). At = <b>о</b>: <b>о восьмій</b>. Half past is <b>пів на</b> the next hour: <b>пів на дев'яту</b> = 8:30.</p>
    <h3>There is, there is not</h3>
    <p><b>У кімнаті є стіл</b> = there is a table in the room. The negative is <b>немає</b> + genitive: <b>У кімнаті немає стола.</b></p>`, [
    L('At home', [
      ['дім', 'house / home', 'house', 'home'],
      ['квартира', 'flat', 'apartment'],
      ['кімната', 'room'],
      ['кухня', 'kitchen'],
      ['ванна', 'bathroom'],
      ['стіл', 'table'],
      ['ліжко', 'bed'],
    ], [
      ['Я живу в маленькій квартирі.', 'I live in a small flat.', 'I live in a small apartment.', 'I am living in a small flat.', '~Я живу в невеликій квартирі.', '~Я мешкаю в маленькій квартирі.'],
      ['На кухні великий стіл.', 'There is a big table in the kitchen.', 'In the kitchen there is a big table.', 'The kitchen has a big table.', '~На кухні є великий стіл.', '~На кухні стоїть великий стіл.'],
      ['Кіт спить на ліжку.', 'The cat is sleeping on the bed.', 'The cat sleeps on the bed.', 'The cat is asleep on the bed.', 'A cat is sleeping on the bed.'],
      ['У кімнаті немає стільця.', 'There is no chair in the room.', 'There is not a chair in the room.', 'There are no chairs in the room.'],
      ['Ванна нагорі.', 'The bathroom is upstairs.', '~Ванна кімната нагорі.'],
      ['Біля мого дому є сад.', 'There is a garden next to my house.', 'There is a garden near my house.', 'There is a garden by my house.', 'Near my house there is a garden.', 'There is an orchard near my house.', '~Біля мого будинку є сад.'],
    ]),
    L('My day', [
      ['вставати', 'to get up'],
      ['вмиватися', 'to wash (oneself)', 'to wash', 'to have a wash'],
      ['сніданок', 'breakfast'],
      ['обід', 'dinner / lunch (main meal)', 'dinner', 'lunch'],
      ['вранці', 'in the morning'],
      ['увечері', 'in the evening'],
      ['спати', 'to sleep'],
    ], [
      ["Вранці я п'ю каву.", 'In the morning I drink coffee.', 'I drink coffee in the morning.', 'In the mornings I drink coffee.', 'I have coffee in the morning.', 'I drink coffee in the mornings.', "~Зранку я п'ю каву."],
      ['Я встаю о сьомій.', 'I get up at seven.', "I get up at seven o'clock.", '~Я прокидаюся о сьомій.', '~Я встаю о сьомій годині.'],
      ['О котрій ти обідаєш?', 'What time do you have lunch?', 'What time do you eat dinner?', 'What time do you have dinner?', 'What time do you eat lunch?', 'When do you have lunch?', 'When do you eat lunch?', 'When do you have dinner?', 'At what time do you have lunch?', '~О котрій ви обідаєте?', '~О котрій годині ти обідаєш?', '~Коли ти обідаєш?'],
      ['Увечері я дивлюся телевізор.', 'In the evening I watch television.', 'I watch television in the evening.', 'I watch TV in the evening.', 'I watch television in the evenings.', 'In the evenings I watch television.', '~Увечері я дивлюсь телевізор.'],
      ['Діти йдуть спати о восьмій.', 'The children go to bed at eight.', 'The children go to sleep at eight.', 'The children are going to bed at eight.', '~Діти лягають спати о восьмій.'],
      ['Я чищу зуби після сніданку.', 'I brush my teeth after breakfast.', 'I clean my teeth after breakfast.', 'After breakfast I brush my teeth.', 'After breakfast I clean my teeth.'],
    ]),
    L('Telling the time', [
      ['зараз', 'now'],
      ['пізніше', 'later'],
      ['завжди', 'always'],
      ['ніколи', 'never'],
      ['часто', 'often'],
      ['половина', 'half'],
      ['полудень', 'noon', 'midday'],
    ], [
      ["Зараз пів на дев'яту.", 'It is half past eight.', 'It is eight thirty.', 'It is now half past eight.', 'It is half past eight now.', 'It is half eight.'],
      ["Ми зустрічаємося о п'ятій.", 'We are meeting at five.', 'We meet at five.', "We are meeting at five o'clock.", 'We are meeting up at five.'],
      ['Я завжди встаю рано.', 'I always get up early.', 'I always wake up early.'],
      ['Він ніколи не снідає.', 'He never eats breakfast.', 'He never has breakfast.'],
      ['Зараз у мене немає часу.', 'I have no time now.', 'I do not have time now.', 'Right now I have no time.', 'I have no time right now.', 'I do not have time right now.', 'I do not have any time now.', '~Зараз я не маю часу.'],
      ['Я часто готую вдома.', 'I often cook at home.', 'I cook at home often.'],
    ]),
  ], { title: 'Будильник', lines: [
    ['Марічка', 'Тату, вставай! Уже сьома!', 'Dad, get up! It is already seven!'],
    ['Тато', "Ще п'ять хвилин…", 'Five more minutes…'],
    ['Марічка', 'Сніданок на столі. Я зробила чай.', 'Breakfast is on the table. I made tea.'],
    ['Тато', 'Ти? Сама?', 'You? By yourself?'],
    ['Марічка', 'Так. І бутерброди. Собака вже поснідав.', 'Yes. And sandwiches. The dog has already had breakfast.'],
    ['Тато', 'Що їв собака?', 'What did the dog eat?'],
    ['Марічка', 'Твій бутерброд. Я ж сказала: вставай!', 'Your sandwich. I did tell you: get up!'],
  ], q: [['What time is it?', ['Seven', 'Five', 'Eight']], ['Who made breakfast?', ['Marichka', 'Her father', 'Her mother']], ["Who ate Dad's sandwich?", ['The dog', 'Marichka', 'Nobody']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>Weather</h3>
    <p><b>Холодно</b> = it is cold, <b>тепло</b> = it is warm. <b>Йде дощ</b> = it is raining, <b>йде сніг</b> = it is snowing: rain and snow “go”. No word for “it” is needed.</p>
    <h3>In the seasons</h3>
    <p><b>навесні</b> in spring, <b>влітку</b> in summer, <b>восени</b> in autumn, <b>взимку</b> in winter.</p>
    <h3>Любити + infinitive</h3>
    <p><b>Я люблю плавати</b> = I like swimming. The second verb stays in the infinitive.</p>
    <h3>Play</h3>
    <p>A sport takes <b>у / в</b>: <b>грати у футбол</b>. An instrument takes <b>на</b>: <b>грати на гітарі</b>.</p>`, [
    L('Weather', [
      ['погода', 'weather'],
      ['дощ', 'rain'],
      ['сніг', 'snow'],
      ['сонце', 'sun'],
      ['вітер', 'wind'],
      ['холодно', 'cold (it is cold)', 'cold'],
      ['тепло', 'warm (it is warm)', 'warm'],
    ], [
      ['Сьогодні холодно.', 'It is cold today.', 'Today it is cold.'],
      ['Йде дощ.', 'It is raining.', 'The rain is falling.', '~Падає дощ.'],
      ['Світить сонце.', 'The sun is shining.', 'The sun shines.', 'It is sunny.'],
      ['Яка сьогодні погода?', 'What is the weather like today?', 'How is the weather today?', "What is today's weather like?", 'What is the weather today?', 'What is the weather like?'],
      ['У Карпатах іде сніг.', 'It is snowing in the Carpathians.', 'It is snowing in the Carpathian Mountains.', 'In the Carpathians it is snowing.', '~У Карпатах падає сніг.'],
      ['Візьми парасольку!', 'Take an umbrella!', 'Take the umbrella!', 'Take your umbrella!', 'Take an umbrella with you!', '~Візьміть парасольку!'],
    ]),
    L('Seasons', [
      ['весна', 'spring'],
      ['літо', 'summer'],
      ['осінь', 'autumn', 'fall'],
      ['зима', 'winter'],
      ['місяць', 'month / moon', 'month', 'moon'],
      ['рік', 'year'],
    ], [
      ['Літо в Україні тепле.', 'Summer in Ukraine is warm.', 'The summer in Ukraine is warm.', 'In Ukraine the summer is warm.', 'Summers in Ukraine are warm.'],
      ['Взимку холодно й темно.', 'In winter it is cold and dark.', 'It is cold and dark in winter.', 'It is cold and dark in the winter.', 'In the winter it is cold and dark.'],
      ['Моя улюблена пора року — осінь.', 'My favourite season is autumn.', 'My favorite season is fall.', 'My favorite season is autumn.', 'My favourite season is fall.', 'Autumn is my favourite season.', 'Fall is my favorite season.'],
      ['У році дванадцять місяців.', 'There are twelve months in a year.', 'A year has twelve months.', 'There are twelve months in the year.', 'There are twelve months in one year.', '~Рік має дванадцять місяців.'],
      ['Навесні в парку є квіти.', 'In spring there are flowers in the park.', 'There are flowers in the park in spring.', 'In the spring there are flowers in the park.', 'The park has flowers in spring.', '~Навесні в парку квіти.'],
    ]),
    L('Hobbies', [
      ['любити', 'to love / to like', 'to like', 'to love'],
      ['грати', 'to play'],
      ['плавати', 'to swim'],
      ['танцювати', 'to dance'],
      ['прогулянка', 'walk'],
      ["м'яч", 'ball'],
      ['вільний час', 'free time', 'spare time'],
    ], [
      ['Я люблю плавати в морі.', 'I like swimming in the sea.', 'I like to swim in the sea.', 'I love swimming in the sea.', 'I love to swim in the sea.', '~Мені подобається плавати в морі.'],
      ['Я граю на гітарі.', 'I play the guitar.', 'I am playing the guitar.', 'I play guitar.', 'I can play the guitar.'],
      ['Хлопці грають у футбол.', 'The boys are playing football.', 'The boys play football.', 'The boys play soccer.', 'The boys are playing soccer.', 'The guys are playing football.', '~Хлопчики грають у футбол.'],
      ['Підемо на прогулянку?', 'Shall we go for a walk?', 'Are we going for a walk?', 'Shall we take a walk?', 'Do you want to go for a walk?', '~Підемо гуляти?', '~Підемо погуляємо?'],
      ['Що ти робиш у вільний час?', 'What do you do in your free time?', 'What do you do in your spare time?', '~Що ви робите у вільний час?'],
      ['Вона дуже добре танцює.', 'She dances very well.', 'She is dancing very well.', 'She is a very good dancer.'],
    ]),
  ], { title: 'Парасолька', lines: [
    ['Леся', 'Яка сьогодні погода?', 'What is the weather like today?'],
    ['Юрко', 'Дуже гарна! Світить сонце.', 'Very nice! The sun is shining.'],
    ['Леся', 'Тоді ходімо в парк!', "Then let's go to the park!"],
    ['Юрко', 'Добре. А парасольку брати?', 'All right. Shall I take an umbrella?'],
    ['Леся', 'Навіщо? Тепло, небо синє.', 'What for? It is warm, the sky is blue.'],
    ['Юрко', 'Бо сьогодні субота. У суботу завжди йде дощ.', 'Because today is Saturday. It always rains on Saturday.'],
    ['Леся', 'Ой! Щось капає…', 'Oh! Something is dripping…'],
    ['Юрко', 'Ось твоя парасолька.', 'Here is your umbrella.'],
  ], q: [['What is the weather like at first?', ['Sunny', 'Rainy', 'Snowy']], ['Where do they want to go?', ['To the park', 'To the cinema', 'To the sea']], ['What does Yurko think about Saturdays?', ['It always rains', 'They are boring', 'They are for work']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The past tense</h3>
    <p>Replace <b>-ти</b> with <b>-в</b> (a man), <b>-ла</b> (a woman), <b>-ло</b> (neuter), <b>-ли</b> (plural): <b>я був, я була, воно було, ми були</b>. The person does not matter, only gender and number.</p>
    <h3>Two futures</h3>
    <p>Add <b>-му, -меш, -ме, -мемо, -мете, -муть</b> to the infinitive: <b>я читатиму</b>. Or use <b>буду, будеш, буде …</b> + infinitive: <b>я буду читати</b>. Both mean “I will read, I will be reading”.</p>
    <h3>Two verbs for one action</h3>
    <p>Most verbs come in pairs. <b>Я робив обід</b> = I was making dinner. <b>Я зробив обід</b> = I made it, it is ready. The finished kind (perfective) has no present: <b>зроблю</b> means “I will do”.</p>`, [
    L('Yesterday', [
      ['був', '(he) was', 'was', 'he was'],
      ['була', '(she) was', 'she was', 'was'],
      ['бачити', 'to see'],
      ['зустріти', 'to meet'],
      ['вихідні', 'weekend'],
      ['кіно', 'cinema', 'movies'],
    ], [
      ['Учора я був у кіно.', 'Yesterday I was at the cinema.', 'I was at the cinema yesterday.', 'Yesterday I went to the cinema.', 'Yesterday I was at the movies.', 'I went to the cinema yesterday.', 'Yesterday I went to the movies.', 'I went to the movies yesterday.', 'I was at the movies yesterday.', '~Учора я була у кіно.', '~Учора я ходив у кіно.', '~Учора я ходила в кіно.'],
      ['Що ти робила на вихідних?', 'What did you do at the weekend?', 'What did you do on the weekend?', 'What were you doing at the weekend?', 'What did you do over the weekend?', 'What did you do this weekend?', '~Що ти робив на вихідних?', '~Що ви робили на вихідних?', '~Що ти робила у вихідні?', '~Що ти робив у вихідні?'],
      ['Була гарна погода.', 'The weather was nice.', 'The weather was good.', 'The weather was lovely.', 'The weather was beautiful.', 'The weather was fine.', '~Погода була гарною.'],
      ['Я зустрів старого друга.', 'I met an old friend.', 'I ran into an old friend.', 'I have met an old friend.', '~Я зустріла старого друга.'],
      ['Ти бачив мого собаку?', 'Have you seen my dog?', 'Did you see my dog?', '~Ти бачила мого собаку?', '~Ви бачили мого собаку?', '~Ти бачив мою собаку?'],
      ['Ми не були вдома.', 'We were not at home.', 'We were not home.', '~Нас не було вдома.'],
    ]),
    L('Plans', [
      ['буду', '(I) will be', 'I will be', 'I will'],
      ['план', 'plan'],
      ['день народження', 'birthday'],
      ['прийти', 'to come (on foot)', 'to come'],
      ['подзвонити', 'to call / to ring', 'to call', 'to ring', 'to phone'],
      ['подарунок', 'present', 'gift'],
    ], [
      ['Завтра я буду вдома.', 'Tomorrow I will be at home.', 'I will be at home tomorrow.', 'I will be home tomorrow.', 'Tomorrow I will be home.'],
      ['Я подзвоню ввечері.', 'I will call in the evening.', 'I will call this evening.', 'I will phone in the evening.', 'I will ring in the evening.', 'I will phone this evening.', 'I will call tonight.', '~Я зателефоную ввечері.'],
      ['Що ти робитимеш у суботу?', 'What will you do on Saturday?', 'What will you be doing on Saturday?', 'What are you going to do on Saturday?', 'What are you doing on Saturday?', '~Що ти будеш робити в суботу?', '~Що ви робитимете в суботу?'],
      ['У мене день народження в травні.', 'My birthday is in May.', 'I have my birthday in May.', '~Мій день народження в травні.'],
      ['Я куплю їй подарунок.', 'I will buy her a present.', 'I will buy her a gift.', 'I am going to buy her a present.', 'I am going to buy her a gift.', 'I will buy a present for her.', 'I will buy a gift for her.'],
    ]),
    L('Travel', [
      ['подорож', 'journey', 'trip'],
      ['море', 'sea'],
      ['гори', 'mountains'],
      ['канікули', 'holidays (school)', 'holidays', 'vacation', 'holiday'],
      ['аеропорт', 'airport'],
      ['валіза', 'suitcase'],
      ['їхати', 'to go (by vehicle)', 'to go', 'to travel'],
    ], [
      ['Влітку ми їдемо на море.', 'In summer we are going to the seaside.', 'We are going to the seaside in summer.', 'In summer we are going to the sea.', 'In the summer we are going to the sea.', 'In summer we go to the sea.', 'In summer we go to the seaside.', 'We are going to the sea in summer.'],
      ['Минулого року ми були в горах.', 'Last year we were in the mountains.', 'We were in the mountains last year.', 'Last year we went to the mountains.', 'We went to the mountains last year.', '~Торік ми були в горах.'],
      ['Моя валіза важка.', 'My suitcase is heavy.'],
      ['Ми поїдемо поїздом.', 'We will go by train.', 'We are going to go by train.', 'We will take the train.', 'We will travel by train.'],
      ['Я люблю подорожувати.', 'I like travelling.', 'I like to travel.', 'I like traveling.', 'I love travelling.', 'I love to travel.', '~Мені подобається подорожувати.'],
      ['Гарної подорожі!', 'Have a good trip!', 'Have a good journey!', 'Have a nice trip!', 'Have a nice journey!', 'Enjoy your trip!', '~Щасливої дороги!'],
    ]),
  ], { title: 'Дзвінок із моря', lines: [
    ['Бабуся', 'Алло! Хто це?', 'Hello! Who is this?'],
    ['Онука', 'Бабусю, це я, Даринка! Я на морі.', 'Grandma, it is me, Darynka! I am at the seaside.'],
    ['Бабуся', 'Яка там погода?', 'What is the weather like there?'],
    ['Онука', 'Учора йшов дощ, а сьогодні світить сонце.', 'Yesterday it rained, but today the sun is shining.'],
    ['Бабуся', 'Що ти їла?', 'What did you eat?'],
    ['Онука', 'Морозиво.', 'Ice cream.'],
    ['Бабуся', 'А на обід?', 'And for lunch?'],
    ['Онука', 'Теж морозиво…', 'Ice cream too…'],
    ['Бабуся', 'Завтра приїду. З борщем.', 'I am coming tomorrow. With borshch.'],
  ], q: [['Where is Darynka?', ['At the seaside', 'In the mountains', 'At home']], ['What was the weather like yesterday?', ['Rainy', 'Sunny', 'Snowy']], ['What will Grandma bring?', ['Borshch', 'Ice cream', 'An umbrella']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'оля': 'Olya (name)', 'олю': 'Olya (name)', 'марко': 'Marko (name)', 'марку': 'Marko (name)', 'тарас': 'Taras (name)', 'ірина': 'Iryna (name)',
  'даринка': 'Darynka (name)', 'добрий': 'good', 'добра': 'good', 'пане': 'sir / Mr', 'на': 'on / at / for', 'добраніч': 'good night (на добраніч)',
  'мамо': 'Mum', 'мама': 'Mum', 'маму': 'Mum', 'як': 'how / like, as', 'справи': 'matters, things', 'добре': 'well / good', 'мене': 'me', 'мені': 'me',
  'звати': '(they) call', 'тебе': 'you (object)', 'вас': 'you (object)', 'а': 'and / but', 'дуже': 'very',
  'приємно': 'pleasant (дуже приємно = nice to meet you)', 'україни': 'Ukraine', 'україні': 'Ukraine', 'англії': 'England', 'києва': 'Kyiv',
  'ми': 'we', 'це': 'this / it', 'гарне': 'nice / pretty', 'гарна': 'nice / pretty', 'гарний': 'nice / pretty', 'гарної': 'nice / pretty',
  'одеси': 'Odesa', 'одесі': 'Odesa', 'зі': 'from / with', 'із': 'from / with', 'львова': 'Lviv', 'о': 'oh', 'ой': 'oh', 'в': 'in / at',
  'у': 'in / at', 'є': 'there is / there are', 'мою': 'my', 'моя': 'my', 'мій': 'my', 'моєї': 'my', 'мого': 'my', 'моє': 'my', 'і': 'and', 'й': 'and',
  'полтави': 'Poltava', 'брати': 'brothers', 'сестри': 'sisters', 'хлопчика': 'little boy', 'дівчина': 'girl / girlfriend', 'цієї': 'this (of this)',
  'цій': 'this (of this)', 'жінки': 'woman', 'коти': 'cats', 'котів': 'cats', 'хто': 'who', 'немає': 'there is no', 'дітей': 'children',
  'діти': 'children', 'живе': 'lives', 'харкові': 'Kharkiv', 'років': 'years (after a number)', 'тобі': 'to you', 'вам': 'to you', 'неї': 'her',
  'блакитні': 'light blue', 'довге': 'long', 'але': 'but', 'сильний': 'strong', 'не': 'not / no', 'ні': 'no', 'фото': 'photo', 'родина': 'family',
  'ось': 'here is', 'тато': 'Dad', 'тату': 'Dad', 'котом': 'cat', 'цей': 'this (m.)', 'шість': 'six', 'який': 'which / what kind of',
  'яка': 'which / what kind of', 'де': 'where', 'дивані': 'sofa', 'йому': 'to him', 'каву': 'coffee', 'кави': 'coffee',
  'будь': 'be so kind (будь ласка = please)', 'ласка': 'be so kind (будь ласка = please)', "п'ю": '(I) drink', 'молоком': 'milk',
  'хочеш': '(you) want', 'воду': 'water', 'чи': 'or / question word', 'хотів': 'wanted (хотів би = would like)', 'би': 'would', "п'є": 'drinks',
  'гаряча': 'hot', 'їм': '(I) eat', 'сиром': 'cheese', 'люблю': '(I) love, like', 'рибу': 'fish', "м'яса": 'meat', 'їсть': 'eats', 'борщ': 'borshch',
  'борщем': 'borshch', 'вільний': 'free', 'що': 'what', 'порадите': '(you) recommend', 'десерт': 'dessert', 'морозиво': 'ice cream',
  'усе': 'everything', 'було': 'was', 'смачно': 'tasty', 'будете': '(you) will', 'вареники': 'varenyky (dumplings)', 'сметаною': 'sour cream',
  'сметани': 'sour cream', 'звичайно': 'of course', 'без': 'without', 'просто': 'simply / just', 'червона': 'red', 'червоні': 'red', 'дві': 'two (f.)',
  'удома': 'at home', 'вдома': 'at home', 'тільки': 'only', 'вівторок': 'Tuesday', 'суботу': 'Saturday', 'працюю': '(I) work', 'тижні': 'week',
  'сім': 'seven', 'днів': 'days', 'коштує': 'costs', 'гривень': 'hryvnias', 'одній': 'one', 'годині': 'hour', 'шістдесят': 'sixty',
  'хвилин': 'minutes', 'котра': 'what (hour)', 'котрій': 'what (at what hour)', 'восьма': "eight o'clock", 'восьмій': "eight o'clock",
  'коштують': '(they) cost', 'ці': 'these', 'яблука': 'apples', 'тридцять': 'thirty', 'за': 'for / per', 'кілограм': 'kilogram', 'кавун': 'watermelon',
  'малий': 'small', 'онуків': 'grandchildren', 'тоді': 'then', 'треба': 'is needed', 'від': 'from', 'школи': 'school', 'вулиці': 'street',
  'місті': 'city', 'парк': 'park', 'парку': 'park', 'ідіть': 'go (command)', 'потім': 'afterwards / then', 'розі': 'corner', 'вибачте': 'excuse me',
  'вокзал': 'station', 'їду': '(I) go (by vehicle)', 'роботу': 'work', 'автобусом': 'by bus', 'йду': '(I) go (on foot)', 'швидкий': 'fast', 'до': 'to',
  'нього': 'him', 'нова': 'new', 'нову': 'new', 'музей': 'museum', 'музею': 'museum', 'біля': 'near / next to', 'працює': 'works / is open',
  'кафе': 'café', 'читаю': '(I) read', 'книгу': 'book', 'робиш': '(you) do', 'слухаємо': '(we) listen', 'музику': 'music', 'вони': 'they',
  'дивляться': '(they) watch', 'фільм': 'film', 'пишу': '(I) write', 'листа': 'letter', 'бабусі': 'to Grandma', 'газету': 'newspaper',
  'трохи': 'a little', 'говорю': '(I) speak', 'говорите': '(you) speak', 'розумію': '(I) understand', 'означає': 'means',
  'вивчаю': '(I) study / learn', 'українську': 'Ukrainian', 'українська': 'Ukrainian', 'мову': 'language', 'складна': 'difficult',
  'красива': 'beautiful', 'офісі': 'office', 'вчителька': 'teacher (woman)', 'працюєш': '(you) work', 'свою': "one's own", 'читаєте': '(you) read',
  'дитяча': "children's", 'ріпка': 'turnip', 'ріпку': 'turnip', 'дід': 'grandfather', 'діда': 'grandfather', 'тягне': 'pulls',
  'баба': 'old woman, grandma', 'знаю': '(I) know', 'кінці': 'end', 'приходить': 'comes', 'мишка': 'little mouse', 'ще': 'still / yet / more',
  'знала': '(I) knew (woman)', 'чорна': 'black', 'трава': 'grass', 'зелена': 'green', 'любиш': '(you) like', 'троянди': 'roses', 'небо': 'sky',
  'синє': 'blue', 'синя': 'blue', 'купую': '(I) buy', 'сукню': 'dress', 'черевики': 'shoes', 'замалі': 'too small', 'носить': 'wears', 'білу': 'white',
  'сорочку': 'shirt', 'можна': 'one may / may I', 'приміряти': 'to try on', 'цю': 'this (object)', 'куртку': 'jacket', 'занадто': 'too',
  'дорого': 'expensive', 'плачу': '(I) pay', 'карткою': 'by card', 'светр': 'sweater', 'грошей': 'money', 'більший': 'bigger', 'ця': 'this (f.)',
  'вишиванка': 'embroidered shirt', 'чому': 'why', 'смієтеся': '(you) laugh', 'бо': 'because', 'жіноча': "women's", 'личить': 'suits (someone)',
  'живу': '(I) live', 'маленькій': 'small (f.)', 'квартирі': 'flat', 'кухні': 'kitchen', 'спить': 'sleeps', 'ліжку': 'bed', 'кімнаті': 'room',
  'стільця': 'chair', 'нагорі': 'upstairs', 'дому': 'house', 'сад': 'garden', 'встаю': '(I) get up', 'сьомій': "seven o'clock",
  'сьома': "seven o'clock", 'обідаєш': '(you) have lunch', 'дивлюся': '(I) watch', 'телевізор': 'television', 'йдуть': '(they) go',
  'чищу': '(I) clean', 'зуби': 'teeth', 'після': 'after', 'сніданку': 'breakfast', 'пів': 'half (telling the time)', "дев'яту": "nine o'clock",
  'зустрічаємося': '(we) meet', "п'ятій": "five o'clock", 'рано': 'early', 'снідає': 'has breakfast', 'часу': 'time', 'час': 'time',
  'готую': '(I) cook', 'вставай': 'get up (command)', 'уже': 'already', 'вже': 'already', 'столі': 'table', 'зробила': '(I) made (woman)',
  'сама': 'by yourself', 'бутерброди': 'sandwiches', 'поснідав': 'has had breakfast', 'їв': 'ate', 'твій': 'your', 'твоя': 'your',
  'бутерброд': 'sandwich', 'ж': 'after all (adds emphasis)', 'сказала': 'said', 'йде': 'goes (йде дощ = it is raining)',
  'іде': 'goes (йде дощ = it is raining)', 'світить': 'shines', 'карпатах': 'the Carpathians', 'візьми': 'take (command)', 'парасольку': 'umbrella',
  'парасолька': 'umbrella', 'тепле': 'warm', 'взимку': 'in winter', 'темно': 'dark', 'улюблена': 'favourite', 'пора': 'season (with року)',
  'року': 'year', 'році': 'year', 'дванадцять': 'twelve', 'місяців': 'months', 'навесні': 'in spring', 'квіти': 'flowers', 'морі': 'sea',
  'граю': '(I) play', 'гітарі': 'guitar', 'хлопці': 'boys', 'грають': '(they) play', 'футбол': 'football', 'підемо': 'shall we go',
  'прогулянку': 'walk', 'танцює': 'dances', 'ходімо': "let's go", 'навіщо': 'what for', 'щось': 'something', 'капає': 'drips', 'учора': 'yesterday',
  'робила': '(you) did (woman)', 'вихідних': 'weekend', 'зустрів': '(I) met (man)', 'старого': 'old', 'друга': 'friend', 'бачив': '(you) saw (man)',
  'собаку': 'dog', 'були': '(we) were', 'подзвоню': '(I) will call', 'ввечері': 'in the evening', 'робитимеш': '(you) will do',
  'народження': 'birth (день народження = birthday)', 'травні': 'May', 'куплю': '(I) will buy', 'їй': 'to her', 'влітку': 'in summer',
  'їдемо': '(we) go (by vehicle)', 'минулого': 'last / past', 'горах': 'mountains', 'важка': 'heavy', 'поїдемо': '(we) will go (by vehicle)',
  'поїздом': 'by train', 'подорожувати': 'to travel', 'подорожі': 'trip', 'алло': 'hello (phone)', 'бабусю': 'Grandma',
  'йшов': 'went (йшов дощ = it was raining)', 'їла': '(you) ate (woman)', 'приїду': '(I) will come',
});
})();
