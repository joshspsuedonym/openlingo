// OpenLingo: Serbian course (ekavian standard, written in Cyrillic; Latin is generated automatically).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Serbian word order']
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.sr = {
  id: 'sr',
  name: 'Serbian',
  native: 'Српски',
  color: '#1f5fa8',
  tts: ['sr-RS', 'sr', 'hr-HR', 'hr', 'bs-BA', 'bs'],
  units: [
    {
      title: 'Greetings',
      desc: 'Say hello and introduce yourself',
      tips: `
        <h3>Two alphabets, one language</h3>
        <p>Serbian is written in both Cyrillic and Latin, and both are official. Every letter has one sound, so words are read exactly as they are written. Switch scripts any time in Settings.</p>
        <h3>The verb “to be” (бити)</h3>
        <table><tr><td>ја сам</td><td>I am</td></tr><tr><td>ти си</td><td>you are</td></tr><tr><td>он / она је</td><td>he / she is</td></tr><tr><td>ми смо</td><td>we are</td></tr><tr><td>ви сте</td><td>you are (plural, polite)</td></tr><tr><td>они су</td><td>they are</td></tr></table>
        <p>The verb ending already shows who is speaking, so <b>ја</b> is often dropped: <b>Добро сам.</b> = I am fine.</p>
        <h3>Formal and informal</h3>
        <p><b>Ти</b> is informal “you”; use <b>Ви</b> with strangers and elders. <b>Здраво</b> and <b>ћао</b> are casual; <b>добар дан</b> is polite.</p>
        <h3>Questions</h3>
        <p><b>Како се зовеш?</b> literally means “How do you call yourself?”. Answer with <b>Зовем се …</b> (“I am called …”).</p>`,
      lessons: [
        {
          title: 'Hello',
          words: [
            ['здраво', 'hello', 'hi'],
            ['ћао', 'hi / bye', 'hi', 'bye', 'hello', 'ciao'],
            ['добар дан', 'good day', 'good afternoon', 'hello'],
            ['добро јутро', 'good morning'],
            ['хвала', 'thank you', 'thanks'],
            ['молим', 'please / you’re welcome', 'please', 'you are welcome'],
            ['да', 'yes'],
            ['не', 'no / not', 'no', 'not'],
          ],
          sents: [
            ['Како си?', 'How are you?', 'How are you doing?'],
            ['Добро сам.', 'I am fine.', 'I am good.', 'I am well.', 'I am OK.'],
            ['Хвала, добро.', 'Fine, thanks.', 'Fine, thank you.', 'Good, thanks.', 'Good, thank you.', 'Well, thanks.', 'Well, thank you.'],
            ['Да, хвала.', 'Yes, thank you.', 'Yes, thanks.'],
            ['Не, хвала.', 'No, thank you.', 'No, thanks.'],
            ['Добар дан, Марко!', 'Hello, Marko!', 'Good day, Marko!', 'Good afternoon, Marko!', 'Hi, Marko!'],
          ],
        },
        {
          title: 'Introductions',
          words: [
            ['ја', 'I'],
            ['ти', 'you'],
            ['он', 'he'],
            ['она', 'she'],
            ['студент', 'student'],
            ['из', 'from'],
            ['име', 'name'],
            ['Србија', 'Serbia'],
          ],
          sents: [
            ['Ја сам Ана.', 'I am Ana.'],
            ['Зовем се Марко.', 'My name is Marko.', 'I am called Marko.'],
            ['Како се зовеш?', 'What is your name?', 'What are you called?'],
            ['Ти си студент.', 'You are a student.', 'You are a university student.'],
            ['Он је из Србије.', 'He is from Serbia.', 'He comes from Serbia.'],
            ['Драго ми је.', 'Nice to meet you.', 'Pleased to meet you.', 'Glad to meet you.'],
            ['Она је студенткиња.', 'She is a student.'],
          ],
        },
      ],
    },
    {
      title: 'Family',
      desc: 'Talk about the people close to you',
      tips: `
        <h3>Gender</h3>
        <p>Every noun is masculine, feminine or neuter, and you can usually tell from the ending:</p>
        <table><tr><td>consonant</td><td>masculine</td><td>брат, отац</td></tr><tr><td>-а</td><td>feminine</td><td>сестра, мајка</td></tr><tr><td>-о / -е</td><td>neuter</td><td>писмо, име</td></tr></table>
        <p>Words like “my” and “your” agree with the noun: <b>мој брат</b>, <b>моја сестра</b>, <b>моје име</b>; <b>твој отац</b>, <b>твоја мајка</b>.</p>
        <h3>Having something</h3>
        <p><b>имати</b> (to have): имам, имаш, има, имамо, имате, имају. The thing you have changes its ending (accusative case): <b>сестра → Имам сестру.</b> Masculine nouns for living beings add <b>-а</b>: <b>син → Он има сина.</b></p>
        <p>Adjectives change too: <b>велика породица</b> → <b>Имамо велику породицу.</b></p>`,
      lessons: [
        {
          title: 'My family',
          words: [
            ['мајка', 'mother', 'mom', 'mum'],
            ['отац', 'father', 'dad'],
            ['брат', 'brother'],
            ['сестра', 'sister'],
            ['породица', 'family'],
            ['ово', 'this'],
            ['мој', 'my'],
            ['где', 'where'],
          ],
          sents: [
            ['Ово је моја мајка.', 'This is my mother.', 'This is my mom.', 'This is my mum.'],
            ['Ово је мој отац.', 'This is my father.', 'This is my dad.'],
            ['Мој брат је висок.', 'My brother is tall.'],
            ['Где је твој отац?', 'Where is your father?', 'Where is your dad?'],
            ['Имамо велику породицу.', 'We have a big family.', 'We have a large family.'],
          ],
        },
        {
          title: 'Friends and children',
          words: [
            ['син', 'son'],
            ['ћерка', 'daughter'],
            ['пријатељ', 'friend (m.)', 'friend'],
            ['пријатељица', 'friend (f.)', 'friend'],
            ['дете', 'child', 'kid'],
            ['велики', 'big', 'large'],
            ['висок', 'tall'],
            ['мали', 'small', 'little'],
          ],
          sents: [
            ['Имам једну сестру.', 'I have one sister.', 'I have a sister.'],
            ['Он има сина.', 'He has a son.', 'He has got a son.'],
            ['Она је моја пријатељица.', 'She is my friend.', 'She is a friend of mine.'],
            ['Марко је мој пријатељ.', 'Marko is my friend.', 'Marko is a friend of mine.'],
            ['Моја ћерка је мала.', 'My daughter is small.', 'My daughter is little.'],
          ],
        },
      ],
    },
    {
      title: 'Food and drink',
      desc: 'Order at a café and talk about food',
      tips: `
        <h3>Verbs change with the person</h3>
        <table><tr><td></td><td>пити (drink)</td><td>јести (eat)</td></tr><tr><td>ја</td><td>пијем</td><td>једем</td></tr><tr><td>ти</td><td>пијеш</td><td>једеш</td></tr><tr><td>он / она</td><td>пије</td><td>једе</td></tr></table>
        <h3>The object form</h3>
        <p>Feminine nouns in <b>-а</b> change to <b>-у</b> when they are the object: <b>вода → Пијем воду.</b> <b>кафа → Хоћеш ли кафу?</b> Masculine things and neuter nouns stay the same: <b>Једем хлеб.</b></p>
        <h3>No and questions</h3>
        <p>Put <b>не</b> before the verb: <b>Он не једе месо.</b> For a yes/no question add <b>ли</b> after the verb: <b>Хоћеш ли кафу?</b></p>
        <p><b>Волим</b> means both “I love” and “I like” for things you enjoy.</p>`,
      lessons: [
        {
          title: 'Drinks',
          words: [
            ['вода', 'water'],
            ['кафа', 'coffee'],
            ['чај', 'tea'],
            ['млеко', 'milk'],
            ['сок', 'juice'],
            ['пиво', 'beer'],
          ],
          sents: [
            ['Пијем воду.', 'I drink water.', 'I am drinking water.'],
            ['Хоћеш ли кафу?', 'Do you want coffee?', 'Do you want some coffee?', 'Do you want a coffee?', 'Would you like coffee?', 'Would you like some coffee?', 'Would you like a coffee?'],
            ['Волим чај.', 'I like tea.', 'I love tea.'],
            ['Млеко је хладно.', 'The milk is cold.'],
            ['Једну кафу, молим.', 'One coffee, please.', 'A coffee, please.'],
          ],
        },
        {
          title: 'Food',
          words: [
            ['хлеб', 'bread'],
            ['сир', 'cheese'],
            ['месо', 'meat'],
            ['јабука', 'apple'],
            ['риба', 'fish'],
            ['супа', 'soup'],
          ],
          sents: [
            ['Једем хлеб и сир.', 'I eat bread and cheese.', 'I am eating bread and cheese.'],
            ['Он не једе месо.', 'He does not eat meat.', 'He eats no meat.'],
            ['Јабука је добра.', 'The apple is good.', 'The apple tastes good.'],
            ['Риба је укусна.', 'The fish is delicious.', 'The fish is tasty.'],
            ['Волим супу.', 'I like soup.', 'I love soup.'],
          ],
        },
      ],
    },
    {
      title: 'Numbers and time',
      desc: 'Count things and talk about days',
      tips: `
        <h3>Counting things</h3>
        <p>The number decides the noun’s ending:</p>
        <table><tr><td>1</td><td>agrees like an adjective</td><td>један брат, једна кафа</td></tr><tr><td>2, 3, 4</td><td>special “paucal” form</td><td>два брата, три кафе, четири сестре</td></tr><tr><td>5 and up</td><td>genitive plural</td><td>пет јабука</td></tr></table>
        <p>As an object, <b>једна</b> becomes <b>једну</b>: <b>Једну кафу, молим.</b></p>
        <h3>Time</h3>
        <p><b>Колико је сати?</b> = What time is it? (literally “How many hours is it?”). <b>Недеља</b> means both “Sunday” and “week”.</p>`,
      lessons: [
        {
          title: 'Numbers',
          words: [
            ['један', 'one'],
            ['два', 'two'],
            ['три', 'three'],
            ['четири', 'four'],
            ['пет', 'five'],
            ['десет', 'ten'],
          ],
          sents: [
            ['Имам два брата.', 'I have two brothers.', 'I have got two brothers.'],
            ['Имам пет јабука.', 'I have five apples.', 'I have got five apples.'],
            ['Три кафе, молим.', 'Three coffees, please.'],
            ['Он има четири сестре.', 'He has four sisters.', 'He has got four sisters.'],
          ],
        },
        {
          title: 'Days',
          words: [
            ['данас', 'today'],
            ['сутра', 'tomorrow'],
            ['јуче', 'yesterday'],
            ['сат', 'hour / clock', 'hour', 'clock', 'watch'],
            ['субота', 'Saturday'],
            ['недеља', 'Sunday / week', 'Sunday', 'week'],
            ['радити', 'to work', 'to do'],
          ],
          sents: [
            ['Колико је сати?', 'What time is it?', 'What is the time?'],
            ['Сутра је субота.', 'Tomorrow is Saturday.', 'It is Saturday tomorrow.'],
            ['Данас радим.', 'I am working today.', 'I work today.', 'Today I work.', 'Today I am working.'],
            ['Јуче је била недеља.', 'Yesterday was Sunday.', 'It was Sunday yesterday.'],
            ['Данас не радим.', 'I am not working today.', 'I do not work today.', 'Today I do not work.', 'Today I am not working.'],
          ],
        },
      ],
    },
    {
      title: 'Around town',
      desc: 'Find your way around the city',
      tips: `
        <h3>Where something is</h3>
        <p>Use <b>у</b> (in) with the locative case. Masculine nouns usually add <b>-у</b>: <b>Београд → у Београду</b>. Feminine nouns in -а change to <b>-и</b>: <b>Србија → у Србији</b>.</p>
        <h3>Going somewhere</h3>
        <p><b>ићи</b> (to go): идем, идеш, иде. <b>Идем кући</b> = I am going home. <b>Идем на аеродром</b> = I am going to the airport.</p>
        <p><b>Идите право</b> is the polite command “Go straight ahead”.</p>`,
      lessons: [
        {
          title: 'In the city',
          words: [
            ['град', 'city', 'town'],
            ['кућа', 'house', 'home'],
            ['улица', 'street'],
            ['продавница', 'shop', 'store'],
            ['хотел', 'hotel'],
            ['станица', 'station'],
            ['близу', 'near', 'nearby', 'close'],
          ],
          sents: [
            ['Где је хотел?', 'Where is the hotel?'],
            ['Београд је велики град.', 'Belgrade is a big city.', 'Belgrade is a large city.'],
            ['Живим у Београду.', 'I live in Belgrade.', 'I am living in Belgrade.'],
            ['Продавница је затворена.', 'The shop is closed.', 'The store is closed.'],
            ['Станица је близу.', 'The station is near.', 'The station is nearby.', 'The station is close.', 'The station is close by.'],
          ],
        },
        {
          title: 'Directions',
          words: [
            ['лево', 'left', 'on the left', 'to the left'],
            ['десно', 'right', 'on the right', 'to the right'],
            ['право', 'straight ahead', 'straight'],
            ['аеродром', 'airport'],
            ['ићи', 'to go'],
            ['кући', 'home (direction)', 'home'],
          ],
          sents: [
            ['Идем кући.', 'I am going home.', 'I go home.'],
            ['Станица је лево.', 'The station is on the left.', 'The station is to the left.'],
            ['Хотел је десно.', 'The hotel is on the right.', 'The hotel is to the right.'],
            ['Идите право.', 'Go straight ahead.', 'Go straight.'],
            ['Идем на аеродром.', 'I am going to the airport.', 'I go to the airport.'],
          ],
        },
      ],
    },
    {
      title: 'Daily life',
      desc: 'Everyday actions and languages',
      tips: `
        <h3>Present tense</h3>
        <p>Most verbs follow one of three patterns:</p>
        <table><tr><td></td><td>читати (read)</td><td>говорити (speak)</td><td>писати (write)</td></tr><tr><td>ја</td><td>читам</td><td>говорим</td><td>пишем</td></tr><tr><td>ти</td><td>читаш</td><td>говориш</td><td>пишеш</td></tr><tr><td>он / она</td><td>чита</td><td>говори</td><td>пише</td></tr><tr><td>они</td><td>читају</td><td>говоре</td><td>пишу</td></tr></table>
        <p>There is no separate continuous tense: <b>Читам књигу</b> is both “I read a book” and “I am reading a book”.</p>
        <h3>Children</h3>
        <p><b>Деца</b> (children) is the plural of <b>дете</b> and takes a plural verb: <b>Деца спавају.</b></p>
        <h3>Languages</h3>
        <p>Language names are written in lower case: <b>српски</b>, <b>енглески</b>. <b>Говорите ли енглески?</b> is the polite way to ask.</p>`,
      lessons: [
        {
          title: 'Activities',
          words: [
            ['читати', 'to read'],
            ['писати', 'to write'],
            ['спавати', 'to sleep'],
            ['књига', 'book'],
            ['писмо', 'letter'],
            ['шта', 'what'],
          ],
          sents: [
            ['Читам књигу.', 'I am reading a book.', 'I read a book.', 'I am reading the book.'],
            ['Она пише писмо.', 'She is writing a letter.', 'She writes a letter.'],
            ['Деца спавају.', 'The children are sleeping.', 'The children sleep.', 'The kids are sleeping.', 'Children are sleeping.'],
            ['Где радиш?', 'Where do you work?', 'Where are you working?'],
            ['Шта радиш?', 'What are you doing?', 'What do you do?'],
          ],
        },
        {
          title: 'Languages',
          words: [
            ['говорити', 'to speak'],
            ['учити', 'to learn', 'to study'],
            ['српски', 'Serbian'],
            ['енглески', 'English'],
            ['мало', 'a little', 'a bit', 'little'],
            ['разумети', 'to understand'],
          ],
          sents: [
            ['Говориш ли српски?', 'Do you speak Serbian?', 'Can you speak Serbian?'],
            ['Говорим мало српски.', 'I speak a little Serbian.', 'I speak a bit of Serbian.', 'I speak a little bit of Serbian.'],
            ['Учим српски.', 'I am learning Serbian.', 'I study Serbian.', 'I am studying Serbian.', 'I learn Serbian.'],
            ['Не разумем.', 'I do not understand.', 'I do not get it.'],
            ['Говорите ли енглески?', 'Do you speak English?', 'Can you speak English?'],
          ],
        },
      ],
    },
  ],
  // Hover hints for inflected forms that are not in the word lists.
  gloss: {
    'како': 'how', 'си': 'are (you are)', 'сам': 'am (I am)', 'добро': 'well / fine / good', 'добар': 'good', 'дан': 'day',
    'марко': 'Marko (name)', 'ана': 'Ana (name)', 'зовем': '(I) call — зовем се = my name is', 'се': 'oneself', 'зовеш': '(you) call — како се зовеш = what is your name',
    'је': 'is', 'србије': 'Serbia (from …)', 'драго': 'glad / dear', 'ми': 'to me', 'студенткиња': 'student (f.)',
    'моја': 'my (f.)', 'твој': 'your', 'имамо': 'we have', 'велику': 'big (object form, f.)', 'породицу': 'family (object form)',
    'имам': 'I have', 'једну': 'one (object form, f.)', 'сестру': 'sister (object form)', 'има': 'has', 'сина': 'son (object form)',
    'мала': 'small / little (f.)', 'пијем': 'I drink', 'воду': 'water (object form)', 'хоћеш': 'you want', 'ли': '(question particle)',
    'кафу': 'coffee (object form)', 'волим': 'I like / I love', 'хладно': 'cold', 'једем': 'I eat', 'и': 'and', 'једе': 'eats',
    'добра': 'good (f.)', 'укусна': 'delicious / tasty (f.)', 'супу': 'soup (object form)', 'брата': 'brothers (after 2–4)',
    'јабука': 'apple / apples (after 5+)', 'кафе': 'coffees (after 2–4)', 'сестре': 'sisters (after 2–4)', 'колико': 'how much / how many',
    'сати': 'hours (o’clock)', 'радим': 'I work', 'била': 'was (f.)', 'београд': 'Belgrade', 'живим': 'I live', 'у': 'in',
    'београду': 'Belgrade (in …)', 'затворена': 'closed (f.)', 'идем': 'I go / I am going', 'идите': 'go (polite command)',
    'на': 'to / on', 'читам': 'I read', 'књигу': 'book (object form)', 'пише': 'writes', 'деца': 'children', 'спавају': 'they sleep',
    'радиш': 'you work / you do', 'говориш': 'you speak', 'говорим': 'I speak', 'учим': 'I learn / I study', 'разумем': 'I understand',
    'говорите': 'you speak (polite)',
  },
  // Alphabet: [Cyrillic, Latin, sound hint, example word, example meaning]
  letters: [
    ['А', 'A', 'a as in “father”', 'авион', 'airplane'],
    ['Б', 'B', 'b as in “bed”', 'брат', 'brother'],
    ['В', 'V', 'v as in “van”', 'вода', 'water'],
    ['Г', 'G', 'g as in “go”', 'град', 'city'],
    ['Д', 'D', 'd as in “dog”', 'дан', 'day'],
    ['Ђ', 'Đ', 'soft j, like “j” in “jeep”', 'ђак', 'pupil'],
    ['Е', 'E', 'e as in “bed”', 'екран', 'screen'],
    ['Ж', 'Ž', 's as in “pleasure”', 'жена', 'woman'],
    ['З', 'Z', 'z as in “zoo”', 'зима', 'winter'],
    ['И', 'I', 'ee as in “see”', 'име', 'name'],
    ['Ј', 'J', 'y as in “yes”', 'јабука', 'apple'],
    ['К', 'K', 'k as in “kite”', 'кућа', 'house'],
    ['Л', 'L', 'l as in “lamp”', 'лето', 'summer'],
    ['Љ', 'Lj', 'lli as in “million”', 'љубав', 'love'],
    ['М', 'M', 'm as in “map”', 'мајка', 'mother'],
    ['Н', 'N', 'n as in “no”', 'нос', 'nose'],
    ['Њ', 'Nj', 'ny as in “canyon”', 'њива', 'field'],
    ['О', 'O', 'o as in “more”', 'отац', 'father'],
    ['П', 'P', 'p as in “pen”', 'пас', 'dog'],
    ['Р', 'R', 'rolled r', 'риба', 'fish'],
    ['С', 'S', 's as in “sun”', 'сир', 'cheese'],
    ['Т', 'T', 't as in “top”', 'тата', 'dad'],
    ['Ћ', 'Ć', 'soft ch, like “ch” in “cheese”', 'ћерка', 'daughter'],
    ['У', 'U', 'oo as in “boot”', 'улица', 'street'],
    ['Ф', 'F', 'f as in “fun”', 'фудбал', 'football'],
    ['Х', 'H', 'ch as in Scottish “loch”', 'хлеб', 'bread'],
    ['Ц', 'C', 'ts as in “cats”', 'цвет', 'flower'],
    ['Ч', 'Č', 'hard ch, like “ch” in “church”', 'чај', 'tea'],
    ['Џ', 'Dž', 'hard j, like “j” in “jungle”', 'џеп', 'pocket'],
    ['Ш', 'Š', 'sh as in “shoe”', 'шума', 'forest'],
  ],
};
