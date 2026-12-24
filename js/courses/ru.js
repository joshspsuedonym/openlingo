// OpenLingo: Russian course.
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Russian word order']
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.ru = {
  id: 'ru',
  name: 'Russian',
  native: 'Русский',
  color: '#1f5fa8',
  tts: ['ru-RU', 'ru'],
  units: [
    {
      title: 'Greetings',
      desc: 'Say hello and introduce yourself',
      tips: `
        <h3>Reading Russian</h3>
        <p>Russian uses the Cyrillic alphabet (33 letters). Learn it in the Letters tab. Stress is not written, and an unstressed <b>о</b> sounds like <b>а</b>: <b>молоко</b> is said “malakó”.</p>
        <h3>Formal and informal</h3>
        <p><b>Привет</b> and <b>пока</b> are for friends. <b>Здравствуйте</b> and <b>до свидания</b> are polite. The first <b>в</b> in здравствуйте is silent: “zdrástvuyte”.</p>
        <h3>No “to be”, no articles</h3>
        <p>In the present tense Russian drops “am / is / are” and has no words for “a” or “the”: <b>Я студент.</b> = I am a student. <b>Она врач.</b> = She is a doctor.</p>
        <h3>Names</h3>
        <p><b>Меня зовут Анна</b> literally means “They call me Anna”. Ask: <b>Как тебя зовут?</b></p>`,
      lessons: [
        {
          title: 'Hello',
          words: [
            ['привет', 'hi', 'hello'],
            ['здравствуйте', 'hello (formal)', 'hello'],
            ['спасибо', 'thank you', 'thanks'],
            ['пожалуйста', 'please / you’re welcome', 'please', 'you are welcome'],
            ['да', 'yes'],
            ['нет', 'no'],
            ['пока', 'bye'],
            ['доброе утро', 'good morning'],
          ],
          sents: [
            ['Как дела?', 'How are you?', 'How are things?', 'How is it going?'],
            ['Хорошо, спасибо.', 'Fine, thanks.', 'Fine, thank you.', 'Good, thanks.', 'Good, thank you.', 'Well, thanks.', 'Well, thank you.'],
            ['Да, пожалуйста.', 'Yes, please.'],
            ['Нет, спасибо.', 'No, thank you.', 'No, thanks.'],
            ['Привет, Иван!', 'Hi, Ivan!', 'Hello, Ivan!'],
            ['Всё хорошо.', 'Everything is fine.', 'Everything is good.', 'Everything is OK.', 'All is well.', 'All is good.'],
          ],
        },
        {
          title: 'Introductions',
          words: [
            ['я', 'I'],
            ['ты', 'you'],
            ['он', 'he'],
            ['она', 'she'],
            ['студент', 'student'],
            ['врач', 'doctor'],
            ['имя', 'name'],
            ['Россия', 'Russia'],
          ],
          sents: [
            ['Меня зовут Анна.', 'My name is Anna.', 'I am called Anna.'],
            ['Как тебя зовут?', 'What is your name?', 'What are you called?'],
            ['Я студент.', 'I am a student.'],
            ['Она врач.', 'She is a doctor.', 'She is a physician.'],
            ['Ты из России?', 'Are you from Russia?'],
            ['Очень приятно.', 'Nice to meet you.', 'Pleased to meet you.', 'Very nice to meet you.', 'Glad to meet you.'],
          ],
        },
      ],
    },
    {
      title: 'Family',
      desc: 'Talk about the people close to you',
      tips: `
        <h3>Gender</h3>
        <table><tr><td>consonant</td><td>masculine</td><td>брат, сын</td></tr><tr><td>-а / -я</td><td>feminine</td><td>сестра, семья</td></tr><tr><td>-о / -е</td><td>neuter</td><td>молоко, письмо</td></tr></table>
        <p>Watch out: <b>папа</b> is masculine even though it ends in -а, and <b>дочь</b> is feminine.</p>
        <p>“My” agrees with the noun: <b>мой брат</b>, <b>моя сестра</b>, <b>моё имя</b>. “Your” (informal): <b>твой</b>, <b>твоя</b>, <b>твоё</b>.</p>
        <h3>“I have”</h3>
        <p>Russian says “by me there is”: <b>У меня есть сестра.</b> = I have a sister.</p>
        <table><tr><td>у меня</td><td>I have</td></tr><tr><td>у тебя</td><td>you have</td></tr><tr><td>у него / у неё</td><td>he / she has</td></tr><tr><td>у нас</td><td>we have</td></tr></table>
        <p>When you describe what you have rather than say that you have it, <b>есть</b> is dropped: <b>У нас большая семья.</b></p>`,
      lessons: [
        {
          title: 'My family',
          words: [
            ['мама', 'mom', 'mother', 'mum'],
            ['папа', 'dad', 'father'],
            ['брат', 'brother'],
            ['сестра', 'sister'],
            ['семья', 'family'],
            ['это', 'this / it is', 'this', 'this is', 'it is', 'that is'],
            ['мой', 'my'],
            ['где', 'where'],
          ],
          sents: [
            ['Это моя мама.', 'This is my mom.', 'This is my mother.', 'This is my mum.'],
            ['Это мой папа.', 'This is my dad.', 'This is my father.'],
            ['Мой брат высокий.', 'My brother is tall.'],
            ['Где твой папа?', 'Where is your dad?', 'Where is your father?'],
            ['У нас большая семья.', 'We have a big family.', 'We have a large family.', 'Our family is big.', 'Our family is large.'],
          ],
        },
        {
          title: 'Friends and children',
          words: [
            ['сын', 'son'],
            ['дочь', 'daughter'],
            ['друг', 'friend (m.)', 'friend'],
            ['подруга', 'friend (f.)', 'friend'],
            ['ребёнок', 'child', 'kid'],
            ['большой', 'big', 'large'],
            ['высокий', 'tall'],
            ['маленький', 'small', 'little'],
          ],
          sents: [
            ['У меня есть сестра.', 'I have a sister.', 'I have got a sister.'],
            ['У него есть сын.', 'He has a son.', 'He has got a son.'],
            ['Она моя подруга.', 'She is my friend.', 'She is a friend of mine.'],
            ['Иван мой друг.', 'Ivan is my friend.', 'Ivan is a friend of mine.'],
            ['Моя дочь маленькая.', 'My daughter is small.', 'My daughter is little.'],
          ],
        },
      ],
    },
    {
      title: 'Food and drink',
      desc: 'Order at a café and talk about food',
      tips: `
        <h3>Verbs change with the person</h3>
        <table><tr><td></td><td>пить (drink)</td><td>есть (eat)</td></tr><tr><td>я</td><td>пью</td><td>ем</td></tr><tr><td>ты</td><td>пьёшь</td><td>ешь</td></tr><tr><td>он / она</td><td>пьёт</td><td>ест</td></tr></table>
        <h3>The object form</h3>
        <p>Feminine nouns in <b>-а</b> change to <b>-у</b> when they are the object: <b>вода → Я пью воду.</b> Things that are masculine or neuter stay the same: <b>Я ем хлеб.</b> <b>Кофе</b> never changes.</p>
        <h3>No and questions</h3>
        <p>Put <b>не</b> before the verb: <b>Он не ест мясо.</b> A yes/no question is often just a statement said with a rising voice: <b>Ты хочешь кофе?</b></p>
        <p><b>Я люблю</b> = I love / I like (things you enjoy).</p>`,
      lessons: [
        {
          title: 'Drinks',
          words: [
            ['вода', 'water'],
            ['кофе', 'coffee'],
            ['чай', 'tea'],
            ['молоко', 'milk'],
            ['сок', 'juice'],
            ['пиво', 'beer'],
          ],
          sents: [
            ['Я пью воду.', 'I drink water.', 'I am drinking water.'],
            ['Ты хочешь кофе?', 'Do you want coffee?', 'Do you want some coffee?', 'Do you want a coffee?', 'Would you like coffee?', 'Would you like some coffee?', 'Would you like a coffee?'],
            ['Я люблю чай.', 'I love tea.', 'I like tea.'],
            ['Молоко холодное.', 'The milk is cold.'],
            ['Один кофе, пожалуйста.', 'One coffee, please.', 'A coffee, please.'],
          ],
        },
        {
          title: 'Food',
          words: [
            ['хлеб', 'bread'],
            ['сыр', 'cheese'],
            ['мясо', 'meat'],
            ['яблоко', 'apple'],
            ['рыба', 'fish'],
            ['суп', 'soup'],
          ],
          sents: [
            ['Я ем хлеб и сыр.', 'I eat bread and cheese.', 'I am eating bread and cheese.'],
            ['Он не ест мясо.', 'He does not eat meat.', 'He eats no meat.'],
            ['Яблоко очень вкусное.', 'The apple is very tasty.', 'The apple is very delicious.', 'The apple is delicious.', 'The apple is tasty.'],
            ['Рыба вкусная.', 'The fish is tasty.', 'The fish is delicious.'],
            ['Я люблю суп.', 'I love soup.', 'I like soup.'],
          ],
        },
      ],
    },
    {
      title: 'Numbers and time',
      desc: 'Count things and talk about days',
      tips: `
        <h3>Counting things</h3>
        <table><tr><td>1</td><td>agrees with the noun</td><td>один кофе, одна сестра</td></tr><tr><td>2, 3, 4</td><td>genitive singular</td><td>два брата, четыре сестры</td></tr><tr><td>5 and up</td><td>genitive plural</td><td>пять яблок</td></tr></table>
        <p>“Two” is <b>два</b> with masculine and neuter nouns and <b>две</b> with feminine ones: <b>две сестры</b>.</p>
        <h3>Time</h3>
        <p><b>Который час?</b> = What time is it? (literally “Which hour?”). In the past tense “was” agrees with the noun: <b>Вчера было воскресенье</b> (воскресенье is neuter).</p>`,
      lessons: [
        {
          title: 'Numbers',
          words: [
            ['один', 'one'],
            ['два', 'two'],
            ['три', 'three'],
            ['четыре', 'four'],
            ['пять', 'five'],
            ['десять', 'ten'],
          ],
          sents: [
            ['У меня два брата.', 'I have two brothers.', 'I have got two brothers.'],
            ['У меня пять яблок.', 'I have five apples.', 'I have got five apples.'],
            ['Три кофе, пожалуйста.', 'Three coffees, please.'],
            ['У него четыре сестры.', 'He has four sisters.', 'He has got four sisters.'],
          ],
        },
        {
          title: 'Days',
          words: [
            ['сегодня', 'today'],
            ['завтра', 'tomorrow'],
            ['вчера', 'yesterday'],
            ['час', 'hour'],
            ['суббота', 'Saturday'],
            ['воскресенье', 'Sunday'],
            ['работать', 'to work'],
          ],
          sents: [
            ['Который час?', 'What time is it?', 'What is the time?'],
            ['Завтра суббота.', 'Tomorrow is Saturday.', 'It is Saturday tomorrow.'],
            ['Сегодня я работаю.', 'I am working today.', 'Today I am working.', 'I work today.', 'Today I work.', '=Я сегодня работаю.'],
            ['Вчера было воскресенье.', 'Yesterday was Sunday.', 'It was Sunday yesterday.'],
            ['Сегодня я не работаю.', 'I am not working today.', 'Today I am not working.', 'I do not work today.', 'Today I do not work.', '=Я сегодня не работаю.'],
          ],
        },
      ],
    },
    {
      title: 'Around town',
      desc: 'Find your way around the city',
      tips: `
        <h3>Where something is</h3>
        <p>Use <b>в</b> (in) with the prepositional case, which usually ends in <b>-е</b>: <b>Москва → в Москве</b>, <b>город → в городе</b>.</p>
        <h3>Two ways to go</h3>
        <p><b>Идти</b> means to go on foot: я иду, ты идёшь. <b>Ехать</b> means to go by vehicle: я еду, ты едешь. <b>Я еду в аэропорт</b> = I am going to the airport (by car, bus…). <b>Домой</b> means “(to) home”.</p>
        <h3>Left and right</h3>
        <p><b>Слева / справа</b> = on the left / on the right. <b>Налево / направо</b> = to the left / to the right. <b>Идите прямо</b> = Go straight ahead (polite).</p>`,
      lessons: [
        {
          title: 'In the city',
          words: [
            ['город', 'city', 'town'],
            ['дом', 'house', 'home'],
            ['улица', 'street'],
            ['магазин', 'shop', 'store'],
            ['гостиница', 'hotel'],
            ['вокзал', 'train station', 'station', 'railway station'],
            ['близко', 'near', 'nearby', 'close'],
          ],
          sents: [
            ['Где гостиница?', 'Where is the hotel?'],
            ['Москва очень большая.', 'Moscow is very big.', 'Moscow is very large.'],
            ['Я живу в Москве.', 'I live in Moscow.', 'I am living in Moscow.'],
            ['Магазин закрыт.', 'The shop is closed.', 'The store is closed.'],
            ['Вокзал близко.', 'The station is near.', 'The station is nearby.', 'The station is close.', 'The station is close by.', 'The train station is near.', 'The train station is nearby.', 'The train station is close.'],
          ],
        },
        {
          title: 'Directions',
          words: [
            ['слева', 'on the left', 'left'],
            ['справа', 'on the right', 'right'],
            ['прямо', 'straight ahead', 'straight'],
            ['аэропорт', 'airport'],
            ['идти', 'to go (on foot)', 'to go', 'to walk'],
            ['домой', 'home (direction)', 'home'],
          ],
          sents: [
            ['Я иду домой.', 'I am going home.', 'I go home.'],
            ['Вокзал слева.', 'The station is on the left.', 'The train station is on the left.'],
            ['Гостиница справа.', 'The hotel is on the right.', 'The hotel is to the right.', 'The hotel is on the right side.'],
            ['Идите прямо.', 'Go straight ahead.', 'Go straight.'],
            ['Я еду в аэропорт.', 'I am going to the airport.', 'I go to the airport.'],
          ],
        },
      ],
    },
    {
      title: 'Daily life',
      desc: 'Everyday actions and languages',
      tips: `
        <h3>Two conjugations</h3>
        <table><tr><td></td><td>читать (read)</td><td>говорить (speak)</td></tr><tr><td>я</td><td>читаю</td><td>говорю</td></tr><tr><td>ты</td><td>читаешь</td><td>говоришь</td></tr><tr><td>он / она</td><td>читает</td><td>говорит</td></tr><tr><td>они</td><td>читают</td><td>говорят</td></tr></table>
        <p>Some verbs change their stem: <b>писать → я пишу, она пишет</b>; <b>спать → я сплю, дети спят</b>.</p>
        <p>Russian has one present tense: <b>Я читаю книгу</b> = I read / I am reading a book.</p>
        <h3>Languages</h3>
        <p>With “speak”, use <b>по-русски</b> (in Russian), <b>по-английски</b> (in English). With “learn”, use the adjective plus <b>язык</b> (language): <b>Я учу русский язык.</b></p>
        <p><b>Что</b> (what) is pronounced “shto”.</p>`,
      lessons: [
        {
          title: 'Activities',
          words: [
            ['читать', 'to read'],
            ['писать', 'to write'],
            ['спать', 'to sleep'],
            ['делать', 'to do', 'to make'],
            ['книга', 'book'],
            ['письмо', 'letter'],
          ],
          sents: [
            ['Я читаю книгу.', 'I am reading a book.', 'I read a book.', 'I am reading the book.'],
            ['Она пишет письмо.', 'She is writing a letter.', 'She writes a letter.'],
            ['Дети спят.', 'The children are sleeping.', 'The children sleep.', 'The kids are sleeping.', 'Children are sleeping.'],
            ['Где ты работаешь?', 'Where do you work?', 'Where are you working?'],
            ['Что ты делаешь?', 'What are you doing?', 'What do you do?'],
          ],
        },
        {
          title: 'Languages',
          words: [
            ['говорить', 'to speak', 'to talk'],
            ['учить', 'to learn', 'to study'],
            ['по-русски', 'in Russian', 'Russian'],
            ['по-английски', 'in English', 'English'],
            ['немного', 'a little', 'a bit'],
            ['понимать', 'to understand'],
          ],
          sents: [
            ['Ты говоришь по-русски?', 'Do you speak Russian?', 'Can you speak Russian?'],
            ['Я немного говорю по-русски.', 'I speak a little Russian.', 'I speak a bit of Russian.', 'I speak a little bit of Russian.', '=Я говорю немного по-русски.'],
            ['Я учу русский язык.', 'I am learning Russian.', 'I study Russian.', 'I am studying Russian.', 'I learn Russian.', 'I am learning the Russian language.'],
            ['Я не понимаю.', 'I do not understand.', 'I do not get it.'],
            ['Вы говорите по-английски?', 'Do you speak English?', 'Can you speak English?'],
          ],
        },
      ],
    },
  ],
  gloss: {
    'как': 'how', 'дела': 'things / affairs', 'хорошо': 'good / fine / well', 'иван': 'Ivan (name)', 'всё': 'everything',
    'меня': 'me', 'зовут': '(they) call — меня зовут = my name is', 'анна': 'Anna (name)', 'тебя': 'you (object form)',
    'из': 'from', 'россии': 'Russia (from …)', 'очень': 'very', 'приятно': 'pleasant / nice', 'моя': 'my (f.)', 'твой': 'your',
    'у': 'at / by — у меня = I have', 'нас': 'us', 'большая': 'big (f.)', 'есть': 'there is', 'него': 'him',
    'маленькая': 'small / little (f.)', 'пью': 'I drink', 'воду': 'water (object form)', 'хочешь': 'you want',
    'люблю': 'I love / I like', 'холодное': 'cold (n.)', 'ем': 'I eat', 'и': 'and', 'не': 'not', 'ест': 'eats',
    'вкусное': 'tasty (n.)', 'вкусная': 'tasty (f.)', 'брата': 'brothers (after 2–4)', 'яблок': 'apples (after 5+)',
    'сестры': 'sisters (after 2–4)', 'который': 'which', 'работаю': 'I work', 'было': 'was (n.)', 'москва': 'Moscow',
    'живу': 'I live', 'в': 'in / to', 'москве': 'Moscow (in …)', 'закрыт': 'closed', 'иду': 'I go (on foot)',
    'идите': 'go (polite command)', 'еду': 'I go (by vehicle)', 'читаю': 'I read', 'книгу': 'book (object form)',
    'пишет': 'writes', 'дети': 'children', 'спят': 'they sleep', 'работаешь': 'you work', 'что': 'what',
    'делаешь': 'you do', 'говоришь': 'you speak', 'говорю': 'I speak', 'учу': 'I learn / I study', 'русский': 'Russian',
    'язык': 'language', 'понимаю': 'I understand', 'вы': 'you (polite / plural)', 'говорите': 'you speak (polite)',
  },
  // Alphabet: [letter, romanization, sound hint, example word, example meaning]
  letters: [
    ['А', 'a', 'a as in “father”', 'арбуз', 'watermelon'],
    ['Б', 'b', 'b as in “bed”', 'брат', 'brother'],
    ['В', 'v', 'v as in “van”', 'вода', 'water'],
    ['Г', 'g', 'g as in “go”', 'город', 'city'],
    ['Д', 'd', 'd as in “dog”', 'дом', 'house'],
    ['Е', 'e', 'ye as in “yes”', 'еда', 'food'],
    ['Ё', 'yo', 'yo as in “yogurt”; always stressed', 'ёлка', 'fir tree'],
    ['Ж', 'zh', 's as in “pleasure”', 'жена', 'wife'],
    ['З', 'z', 'z as in “zoo”', 'зима', 'winter'],
    ['И', 'i', 'ee as in “see”', 'имя', 'name'],
    ['Й', 'y', 'y as in “boy”', 'йогурт', 'yogurt'],
    ['К', 'k', 'k as in “kite”', 'кот', 'cat'],
    ['Л', 'l', 'l as in “lamp”', 'лес', 'forest'],
    ['М', 'm', 'm as in “map”', 'мама', 'mom'],
    ['Н', 'n', 'n as in “no”', 'нос', 'nose'],
    ['О', 'o', 'o as in “more”; like “a” when unstressed', 'окно', 'window'],
    ['П', 'p', 'p as in “pen”', 'папа', 'dad'],
    ['Р', 'r', 'rolled r', 'рыба', 'fish'],
    ['С', 's', 's as in “sun”', 'сыр', 'cheese'],
    ['Т', 't', 't as in “top”', 'театр', 'theater'],
    ['У', 'u', 'oo as in “boot”', 'утро', 'morning'],
    ['Ф', 'f', 'f as in “fun”', 'фото', 'photo'],
    ['Х', 'kh', 'ch as in Scottish “loch”', 'хлеб', 'bread'],
    ['Ц', 'ts', 'ts as in “cats”', 'цирк', 'circus'],
    ['Ч', 'ch', 'ch as in “chair”', 'чай', 'tea'],
    ['Ш', 'sh', 'sh as in “shop”, said hard', 'школа', 'school'],
    ['Щ', 'shch', 'a long, soft sh', 'щи', 'cabbage soup'],
    ['Ъ', 'ʺ', 'hard sign: no sound, keeps sounds apart', 'подъезд', 'entrance'],
    ['Ы', 'y', 'like “i” in “ill”, said further back', 'мы', 'we'],
    ['Ь', 'ʹ', 'soft sign: softens the consonant before it', 'день', 'day'],
    ['Э', 'e', 'e as in “met”', 'это', 'this'],
    ['Ю', 'yu', 'you', 'юг', 'south'],
    ['Я', 'ya', 'ya as in “yard”', 'яблоко', 'apple'],
  ],
};
