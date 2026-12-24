// OpenLingo: Polish course (CEFR A1 to C2). This file holds units 1–10 (A1).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Polish word order']
// Story:    { title, lines: [[speaker, Polish, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.pl = {
  id: 'pl',
  name: 'Polish',
  native: 'Polski',
  color: '#be123c',
  tts: ['pl-PL', 'pl'],
  units: [],
  gloss: {},
  // [spelling, sound, how to say it, example, meaning]
  letters: [
    ['ą', '/ɔ̃/', 'like “on” in French “bon”, a nasal “o”', 'są', 'they are'],
    ['ę', '/ɛ̃/', 'a nasal “e”; at the end of a word just “e”', 'język', 'language'],
    ['ł', '/w/', 'like “w” in “water”', 'mały', 'small'],
    ['w', '/v/', 'like “v” in “very”', 'woda', 'water'],
    ['c', '/ts/', 'like “ts” in “cats”', 'noc', 'night'],
    ['cz', '/tʂ/', 'like “ch” in “chocolate”, but harder', 'czas', 'time'],
    ['ć / ci', '/tɕ/', 'a soft “ch”, like “ch” in “cheese”', 'ciocia', 'aunt'],
    ['sz', '/ʂ/', 'like “sh” in “shop”, but harder', 'szkoła', 'school'],
    ['ś / si', '/ɕ/', 'a soft “sh”, like “sh” in “sheep”', 'siostra', 'sister'],
    ['ż / rz', '/ʐ/', 'like “s” in “pleasure”, but harder', 'morze', 'sea'],
    ['ź / zi', '/ʑ/', 'a soft “zh”', 'zima', 'winter'],
    ['dz', '/dz/', 'like “ds” in “kids”', 'dzwon', 'bell'],
    ['dź / dzi', '/dʑ/', 'a soft “j”, like “j” in “jeep”', 'dzień', 'day'],
    ['dż', '/dʐ/', 'like “j” in “jam”, but harder', 'dżem', 'jam'],
    ['ń / ni', '/ɲ/', 'like “ny” in “canyon”', 'koń', 'horse'],
    ['ó / u', '/u/', 'both like “oo” in “food”', 'góra', 'mountain'],
    ['y', '/ɨ/', 'like “i” in “bit”', 'syn', 'son'],
    ['i', '/i/', 'like “ee” in “see”', 'list', 'letter'],
    ['ch / h', '/x/', 'like “h” in “hat”, a little rougher', 'chleb', 'bread'],
    ['j', '/j/', 'like “y” in “yes”', 'jajko', 'egg'],
    ['r', '/r/', 'a short rolled “r”', 'ryba', 'fish'],
  ],
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'PWN: Słownik języka polskiego (spelling and usage)',
  ],
};
(() => {
const C = window.OL_COURSES.pl;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Hello and goodbye</h3>
    <p><b>Cześć</b> means both hi and bye, for friends. <b>Dzień dobry</b> works with anyone all day, <b>dobry wieczór</b> in the evening. To leave politely, say <b>do widzenia</b>.</p>
    <h3>Ty, pan and pani</h3>
    <p><b>Ty</b> is “you” for friends, family and children. To a stranger, say <b>pan</b> (sir) or <b>pani</b> (madam) with the he / she form: <b>Jak się pan nazywa?</b></p>
    <h3>The verb być (to be)</h3>
    <p><b>jestem</b> I am, <b>jesteś</b> you are, <b>jest</b> he / she / it is, <b>jesteśmy</b> we are, <b>są</b> they are. The ending shows who, so <b>ja</b> and <b>ty</b> are usually left out: <b>Jestem Ania.</b></p>
    <h3>No articles</h3>
    <p>Polish has no word for “a” or “the”: <b>kot</b> is a cat or the cat.</p>`, [
    L('Hello', [
      ['cześć', 'hi / bye (informal)', 'hi', 'bye', 'hello'],
      ['dzień dobry', 'good morning / good day', 'good morning', 'good afternoon', 'good day', 'hello'],
      ['dobry wieczór', 'good evening'],
      ['dobranoc', 'good night'],
      ['do widzenia', 'goodbye', 'bye'],
      ['dziękuję', 'thank you', 'thanks'],
      ['proszę', 'please / here you are', 'please', 'here you are', "you're welcome"],
      ['tak', 'yes'],
    ], [
      ['Cześć, Aniu!', 'Hi, Ania!', 'Hello, Ania!', 'Bye, Ania!', '~Hej, Aniu!'],
      ['Dzień dobry, panie Marku.', 'Good morning, Marek.', 'Good morning, Mr Marek.', 'Hello, Marek.', 'Good afternoon, Marek.', 'Good day, Marek.', '~Dzień dobry, Marku.'],
      ['Dobranoc, mamo.', 'Good night, Mum.'],
      ['Tak, dziękuję.', 'Yes, thank you.', 'Yes, thanks.', '~Tak, dzięki.'],
      ['Jak się masz?', 'How are you?', 'How are you doing?', 'How is it going?', 'How are things?', '~Jak się pan ma?', '~Jak się pani ma?', '~Co u ciebie?'],
      ['Dobrze, dziękuję.', 'I am well, thank you.', 'Well, thank you.', 'Fine, thank you.', 'Fine, thanks.', 'Good, thanks.', 'Well, thanks.', 'I am fine, thank you.', 'I am good, thank you.', 'I am doing well, thank you.', '=Dziękuję, dobrze.'],
    ]),
    L('Introductions', [
      ['mam na imię', 'my name is (first name)', 'my name is', 'my first name is'],
      ['jestem', '(I) am', 'I am'],
      ['jesteś', '(you) are', 'you are'],
      ['ja', 'I'],
      ['ty', 'you (informal)', 'you'],
      ['kolega', 'friend / colleague (man)', 'friend', 'colleague'],
      ['koleżanka', 'friend / colleague (woman)', 'friend', 'colleague'],
    ], [
      ['Mam na imię Marek.', 'My name is Marek.', 'I am called Marek.', '~Nazywam się Marek.'],
      ['Jak masz na imię?', 'What is your name?', 'What is your first name?', 'What are you called?', '~Jak się nazywasz?', '~Jak ma pan na imię?', '~Jak ma pani na imię?'],
      ['Jestem Ania.', 'I am Ania.'],
      ['Czy jesteś Tomek?', 'Are you Tomek?', '~Jesteś Tomek?'],
      ['Ja jestem Ania, a ty jesteś Marek.', 'I am Ania and you are Marek.'],
      ['Bardzo mi miło.', 'Nice to meet you.', 'Pleased to meet you.', 'Very nice to meet you.', 'Glad to meet you.', '~Miło mi.', '~Miło mi cię poznać.', '~Miło cię poznać.'],
    ]),
    L('Where are you from?', [
      ['z', 'from / with', 'from', 'with'],
      ['Polska', 'Poland'],
      ['Anglia', 'England'],
      ['kraj', 'country'],
      ['miasto', 'city / town', 'city', 'town'],
      ['skąd', 'where from', 'from where'],
      ['też', 'also / too', 'also', 'too'],
    ], [
      ['Skąd jesteś?', 'Where are you from?', 'Where do you come from?', '~Skąd pan jest?', '~Skąd pani jest?'],
      ['Jestem z Polski.', 'I am from Poland.', 'I come from Poland.'],
      ['Ona jest z Anglii.', 'She is from England.', 'She comes from England.'],
      ['On też jest z Krakowa.', 'He is also from Kraków.', 'He is from Kraków too.', 'He is from Krakow too.', 'He is also from Krakow.', '=On jest też z Krakowa.'],
      ['Jesteśmy z Polski.', 'We are from Poland.'],
      ['To jest ładne miasto.', 'This is a pretty city.', 'It is a pretty city.', 'This is a nice city.', 'It is a nice city.', 'This is a pretty town.', 'It is a pretty town.', 'It is a beautiful city.', 'This is a lovely city.'],
    ]),
  ], { title: 'Na imprezie', lines: [
    ['Ania', 'Cześć! Mam na imię Ania. A ty?', 'Hi! My name is Ania. And you?'],
    ['Marek', 'Cześć, Aniu. Jestem Marek.', 'Hi, Ania. I am Marek.'],
    ['Ania', 'Skąd jesteś, Marku?', 'Where are you from, Marek?'],
    ['Marek', 'Jestem z Krakowa. A ty?', 'I am from Kraków. And you?'],
    ['Ania', 'Jestem z Gdańska.', 'I am from Gdańsk.'],
    ['Marek', 'To bardzo ładne miasto. Miło mi!', 'That is a very pretty city. Nice to meet you!'],
  ], q: [['Where is Marek from?', ['Kraków', 'Gdańsk', 'Warsaw']], ['Who is from Gdańsk?', ['Ania', 'Marek', 'Nobody']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>Three genders</h3>
    <p>The ending shows the gender: a consonant is usually masculine (<b>brat</b>), <b>-a</b> feminine (<b>siostra</b>), <b>-o</b> or <b>-e</b> neuter (<b>dziecko</b>). “My” is <b>mój</b> brat, <b>moja</b> siostra, <b>moje</b> dziecko.</p>
    <h3>The verb mieć (to have)</h3>
    <p><b>mam, masz, ma, mamy, macie, mają</b>. What you have goes in the accusative: <b>siostra → Mam siostrę.</b> Male people and animals add <b>-a</b>: <b>brat → Mam brata.</b></p>
    <h3>Not having: the genitive</h3>
    <p>After a negative verb the object changes to the genitive: <b>Mam czas → Nie mam czasu.</b></p>
    <h3>Age</h3>
    <p>Polish “has” years: <b>Mam dwadzieścia lat</b> = I am twenty.</p>`, [
    L('My family', [
      ['matka', 'mother'],
      ['ojciec', 'father'],
      ['brat', 'brother'],
      ['siostra', 'sister'],
      ['syn', 'son'],
      ['córka', 'daughter'],
      ['babcia', 'grandmother', 'grandma'],
      ['dziadek', 'grandfather', 'grandpa'],
    ], [
      ['Moja matka ma na imię Ewa.', 'My mother is called Ewa.', "My mother's name is Ewa.", '~Moja mama ma na imię Ewa.'],
      ['Mam brata i siostrę.', 'I have a brother and a sister.', 'I have one brother and one sister.', '~Mam siostrę i brata.'],
      ['Moja babcia jest z Warszawy.', 'My grandmother is from Warsaw.'],
      ['Czy masz rodzeństwo?', 'Do you have brothers and sisters?', 'Do you have siblings?', 'Do you have any siblings?', 'Have you got any brothers or sisters?', 'Do you have any brothers or sisters?', '~Masz rodzeństwo?'],
      ['To jest mój syn.', 'This is my son.', 'That is my son.', '~To mój syn.'],
    ]),
    L('Friends and children', [
      ['chłopiec', 'boy'],
      ['dziewczynka', 'girl (child)', 'girl'],
      ['mężczyzna', 'man'],
      ['kobieta', 'woman'],
      ['pies', 'dog'],
      ['kot', 'cat'],
      ['dziecko', 'child'],
      ['przyjaciel', 'close friend', 'friend', 'good friend'],
    ], [
      ['Chłopiec ma psa.', 'The boy has a dog.'],
      ['To jest moja dziewczyna.', 'This is my girlfriend.', 'She is my girlfriend.', '~To moja dziewczyna.'],
      ['Ta kobieta ma dwa koty.', 'This woman has two cats.', 'That woman has two cats.'],
      ['Kto to jest?', 'Who is this?', 'Who is that?', 'Who is it?', '~Kto to?'],
      ['Nie mam dzieci.', 'I do not have children.', 'I have no children.', 'I do not have any children.', 'I do not have kids.'],
      ['Mój przyjaciel mieszka w Gdańsku.', 'My friend lives in Gdańsk.', 'My friend lives in Gdansk.'],
    ]),
    L('Age and looks', [
      ['wysoki', 'tall / high', 'tall', 'high'],
      ['niski', 'short (height) / low', 'short', 'low'],
      ['młody', 'young'],
      ['stary', 'old'],
      ['włosy', 'hair'],
      ['oczy', 'eyes'],
      ['lata', 'years'],
      ['ładny', 'pretty', 'nice'],
    ], [
      ['Mam dwadzieścia lat.', 'I am twenty years old.', 'I am twenty.'],
      ['Ile masz lat?', 'How old are you?'],
      ['Mój brat jest bardzo wysoki.', 'My brother is very tall.', 'My brother is really tall.'],
      ['Ona ma niebieskie oczy.', 'She has blue eyes.', 'Her eyes are blue.', '~Ona ma błękitne oczy.'],
      ['Moja siostra ma długie włosy.', 'My sister has long hair.', 'My sister\'s hair is long.'],
      ['Mój dziadek jest stary, ale silny.', 'My grandfather is old but strong.', 'My grandfather is old, but he is strong.'],
      ['On nie jest stary.', 'He is not old.'],
    ]),
  ], { title: 'Zdjęcie', lines: [
    ['Ola', 'Kto to jest?', 'Who is this?'],
    ['Tomek', 'To jest moja siostra, Zosia.', 'This is my sister, Zosia.'],
    ['Ola', 'Jest bardzo ładna. Ile ma lat?', 'She is very pretty. How old is she?'],
    ['Tomek', 'Ma dziewiętnaście lat.', 'She is nineteen.'],
    ['Ola', 'A kto to jest? Twój brat?', 'And who is this? Your brother?'],
    ['Tomek', 'Nie, to jest mój ojciec! Tu ma dwadzieścia lat.', 'No, that is my father! He is twenty here.'],
  ], q: [['Who is Zosia?', ["Tomek's sister", "Tomek's girlfriend", "Tomek's mother"]], ['How old is the father in the photo?', ['Twenty', 'Nineteen', 'Forty']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>Ordering politely</h3>
    <p><b>Poproszę kawę</b> = a coffee, please. It is the usual way to order. <b>Chciałbym</b> (man) or <b>chciałabym</b> (woman) = I would like.</p>
    <h3>The accusative</h3>
    <p>What you eat, drink or want: feminine <b>-a</b> becomes <b>-ę</b>: <b>kawa → Piję kawę.</b> Things that are masculine or neuter do not change: <b>chleb, piwo</b>.</p>
    <h3>A glass of …</h3>
    <p>After a quantity comes the genitive: <b>szklanka wody</b> = a glass of water, <b>dużo mleka</b> = a lot of milk.</p>`, [
    L('Drinks', [
      ['woda', 'water'],
      ['kawa', 'coffee'],
      ['herbata', 'tea'],
      ['mleko', 'milk'],
      ['sok', 'juice'],
      ['piwo', 'beer'],
      ['chcieć', 'to want'],
    ], [
      ['Poproszę kawę.', 'A coffee, please.', 'Coffee, please.', 'I would like a coffee, please.', 'One coffee, please.', 'I will have a coffee, please.', '~Kawę, proszę.'],
      ['Piję herbatę z mlekiem.', 'I drink tea with milk.', 'I am drinking tea with milk.'],
      ['Chcesz wodę czy sok?', 'Do you want water or juice?'],
      ['Chciałbym piwo.', 'I would like a beer.', 'I would like beer.', '~Chciałabym piwo.'],
      ['Ona nie pije kawy.', 'She does not drink coffee.'],
      ['Kawa jest gorąca.', 'The coffee is hot.'],
    ]),
    L('Food', [
      ['chleb', 'bread'],
      ['ser', 'cheese'],
      ['jajko', 'egg'],
      ['mięso', 'meat'],
      ['ryba', 'fish'],
      ['jabłko', 'apple'],
      ['jeść', 'to eat'],
    ], [
      ['Jem chleb z serem.', 'I eat bread with cheese.', 'I am eating bread with cheese.'],
      ['Lubię ryby.', 'I like fish.'],
      ['Nie jem mięsa.', 'I do not eat meat.', 'I do not eat any meat.'],
      ['Dziecko je jabłko.', 'The child is eating an apple.', 'The child eats an apple.', 'The baby is eating an apple.'],
      ['Zupa jest bardzo dobra.', 'The soup is very good.'],
    ]),
    L('At the restaurant', [
      ['restauracja', 'restaurant'],
      ['stolik', 'table (in a café)', 'table'],
      ['zupa', 'soup'],
      ['rachunek', 'bill', 'check'],
      ['kelner', 'waiter'],
      ['głodny', 'hungry'],
      ['smaczny', 'tasty', 'delicious'],
    ], [
      ['Poproszę rachunek.', 'The bill, please.', 'Can I have the bill, please?', 'The check, please.', 'Could I have the bill, please?', 'Can I have the check, please?', 'Could I have the check, please?', '~Rachunek, proszę.'],
      ['Jestem głodny.', 'I am hungry.', '~Jestem głodna.'],
      ['Czy ten stolik jest wolny?', 'Is this table free?', 'Is this table available?', '~Ten stolik jest wolny?'],
      ['Co pan poleca?', 'What do you recommend?', 'What would you recommend?', '~Co pani poleca?', '~Co polecasz?'],
      ['Na deser poproszę lody.', 'For dessert, ice cream, please.', 'Ice cream for dessert, please.', 'For dessert I would like ice cream, please.', '=Poproszę lody na deser.'],
      ['Wszystko było bardzo smaczne.', 'Everything was very tasty.', 'Everything was delicious.', 'Everything was very good.'],
    ]),
  ], { title: 'W restauracji', lines: [
    ['Kelner', 'Dzień dobry. Co podać?', 'Good afternoon. What can I get you?'],
    ['Pani', 'Dzień dobry. Poproszę zupę i rybę.', 'Good afternoon. Soup and fish, please.'],
    ['Kelner', 'Coś do picia?', 'Something to drink?'],
    ['Pani', 'Tak, wodę. I małą kawę.', 'Yes, water. And a small coffee.'],
    ['Kelner', 'Zupa jest dziś rybna.', 'The soup today is fish soup.'],
    ['Pani', 'Zupa rybna i ryba? To dobrze, mój kot też lubi ryby.', 'Fish soup and fish? That is fine, my cat likes fish too.'],
  ], q: [['What does the lady order to eat?', ['Soup and fish', 'Soup and meat', 'Bread and cheese']], ['What kind of soup is it?', ['Fish soup', 'Tomato soup', 'Chicken soup']], ['Who else likes fish?', ['Her cat', 'Her son', 'The waiter']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>One, two</h3>
    <p><b>Jeden, jedna, jedno</b> match the noun. Two is <b>dwa</b>, but <b>dwie</b> with feminine nouns: <b>dwa koty, dwie kawy</b>.</p>
    <h3>2–4 and 5+</h3>
    <p>After 2, 3 and 4 use the normal plural: <b>dwa koty</b>. From 5 to 21 use the genitive plural and a singular verb: <b>pięć kotów</b>. 22–24 behave like 2–4 again.</p>
    <h3>Złoty</h3>
    <p><b>jeden złoty, dwa złote, pięć złotych</b>. The small coin is the <b>grosz</b>.</p>
    <h3>On + day</h3>
    <p><b>w</b> + accusative: <b>w poniedziałek, w środę, w sobotę</b>. Tuesday takes <b>we</b>: <b>we wtorek</b>.</p>`, [
    L('Numbers', [
      ['jeden', 'one'],
      ['dwa', 'two'],
      ['trzy', 'three'],
      ['cztery', 'four'],
      ['pięć', 'five'],
      ['dziesięć', 'ten'],
    ], [
      ['Mam trzy siostry.', 'I have three sisters.'],
      ['Poproszę dwie kawy.', 'Two coffees, please.', '~Dwie kawy, proszę.'],
      ['W domu jest pięć kotów.', 'There are five cats in the house.', 'There are five cats at home.'],
      ['Mam tylko jednego brata.', 'I have only one brother.', 'I only have one brother.'],
      ['Jeden, dwa, trzy, cztery!', 'One, two, three, four!'],
    ]),
    L('Days', [
      ['dzisiaj', 'today'],
      ['jutro', 'tomorrow'],
      ['wczoraj', 'yesterday'],
      ['dzień', 'day'],
      ['poniedziałek', 'Monday'],
      ['sobota', 'Saturday'],
      ['tydzień', 'week'],
    ], [
      ['Dzisiaj jest poniedziałek.', 'Today is Monday.', 'It is Monday today.', '~Dziś jest poniedziałek.'],
      ['Jutro jest wtorek.', 'Tomorrow is Tuesday.'],
      ['W sobotę nie pracuję.', 'I do not work on Saturday.', 'On Saturday I do not work.', 'I do not work on Saturdays.', '=Nie pracuję w sobotę.'],
      ['Tydzień ma siedem dni.', 'A week has seven days.', 'The week has seven days.'],
      ['Jaki jest dzisiaj dzień?', 'What day is it today?', 'What day is today?', '=Jaki dzień jest dzisiaj?', '~Jaki dziś jest dzień?'],
    ]),
    L('Up to 100', [
      ['dwadzieścia', 'twenty'],
      ['pięćdziesiąt', 'fifty'],
      ['sto', 'a hundred', 'one hundred'],
      ['godzina', 'hour'],
      ['minuta', 'minute'],
      ['ile', 'how much / how many', 'how much', 'how many'],
      ['kosztować', 'to cost'],
    ], [
      ['Ile to kosztuje?', 'How much does it cost?', 'How much does this cost?', 'How much is it?', 'How much is this?', '~Ile kosztuje?'],
      ['To kosztuje dwadzieścia złotych.', 'It costs twenty zlotys.', 'This costs twenty zlotys.', 'It costs twenty zloty.'],
      ['Godzina ma sześćdziesiąt minut.', 'An hour has sixty minutes.'],
      ['Mam sto złotych.', 'I have a hundred zlotys.', 'I have one hundred zlotys.', 'I have a hundred zloty.'],
      ['Która jest godzina?', 'What time is it?', 'What is the time?'],
      ['Jest ósma.', "It is eight o'clock.", 'It is eight.'],
    ]),
  ], { title: 'Na targu', lines: [
    ['Klient', 'Dzień dobry! Ile kosztują jabłka?', 'Good morning! How much are the apples?'],
    ['Pani', 'Pięć złotych za kilogram.', 'Five zlotys a kilo.'],
    ['Klient', 'Poproszę dwa kilogramy.', 'Two kilos, please.'],
    ['Pani', 'Coś jeszcze?', 'Anything else?'],
    ['Klient', 'Tak, dziesięć jajek. Ile płacę?', 'Yes, ten eggs. How much do I pay?'],
    ['Pani', 'Dwadzieścia pięć złotych.', 'Twenty-five zlotys.'],
    ['Klient', 'Mam tylko sto.', 'I only have a hundred.'],
    ['Pani', 'Nie ma problemu. Mam dużo drobnych!', 'No problem. I have a lot of small change!'],
  ], q: [['How many kilos of apples does he buy?', ['Two', 'Five', 'Ten']], ['How much does he pay?', ['25 zlotys', '15 zlotys', '100 zlotys']], ['What does the woman have a lot of?', ['Small change', 'Eggs', 'Time']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>Where? The locative</h3>
    <p>After <b>w</b> (in) and <b>na</b> (on, at) nouns change: <b>bank → w banku, szkoła → w szkole, ulica → na ulicy</b>.</p>
    <h3>Where to?</h3>
    <p>To go to a place, use <b>do</b> + genitive: <b>do banku, do szkoły</b>. Open places and events take <b>na</b> + accusative: <b>na dworzec, na koncert</b>.</p>
    <h3>On foot or by vehicle</h3>
    <p><b>Idę</b> = I am going on foot. <b>Jadę</b> = I am going by vehicle. By bus is the instrumental with no preposition: <b>Jadę autobusem.</b></p>`, [
    L('In the city', [
      ['ulica', 'street'],
      ['sklep', 'shop', 'store'],
      ['bank', 'bank'],
      ['szkoła', 'school'],
      ['apteka', 'pharmacy', "chemist's", 'drugstore'],
      ['blisko', 'near', 'close'],
      ['daleko', 'far', 'far away'],
    ], [
      ['Gdzie jest bank?', 'Where is the bank?'],
      ['Apteka jest blisko szkoły.', 'The pharmacy is near the school.', 'The pharmacy is close to the school.'],
      ['Sklep jest na tej ulicy.', 'The shop is on this street.', 'The store is on this street.'],
      ['Czy to daleko?', 'Is it far?', 'Is that far?', 'Is it far away?', '~Czy to jest daleko?', '~To daleko?'],
      ['W mieście jest duży park.', 'There is a big park in the city.', 'There is a big park in the town.', 'There is a large park in the city.'],
    ]),
    L('Directions', [
      ['prosto', 'straight ahead', 'straight', 'straight on'],
      ['w lewo', '(to the) left', 'left', 'to the left'],
      ['w prawo', '(to the) right', 'right', 'to the right'],
      ['tutaj', 'here'],
      ['tam', 'there'],
      ['róg', 'corner'],
    ], [
      ['Proszę iść prosto.', 'Please go straight ahead.', 'Go straight ahead, please.', 'Please go straight.', 'Please go straight on.'],
      ['Potem w prawo.', 'Then to the right.', 'Then right.', 'Then turn right.', 'After that, to the right.'],
      ['Bank jest na rogu.', 'The bank is on the corner.'],
      ['Szkoła jest tam, po lewej stronie.', 'The school is there, on the left.', 'The school is over there, on the left.', 'The school is there, on the left side.', 'The school is there, on the left-hand side.', '~Szkoła jest tam, po lewej.'],
      ['Przepraszam, gdzie jest dworzec?', 'Excuse me, where is the station?', 'Sorry, where is the station?', 'Excuse me, where is the train station?'],
    ]),
    L('Transport', [
      ['autobus', 'bus'],
      ['pociąg', 'train'],
      ['samochód', 'car'],
      ['rower', 'bicycle', 'bike'],
      ['bilet', 'ticket'],
      ['przystanek', '(bus) stop', 'stop', 'bus stop'],
      ['iść', 'to go (on foot)', 'to go', 'to walk'],
    ], [
      ['Jadę do pracy autobusem.', 'I go to work by bus.', 'I am going to work by bus.', '=Jadę autobusem do pracy.'],
      ['Idę do sklepu.', 'I am going to the shop.', 'I am going to the store.', 'I am walking to the shop.'],
      ['Pociąg jest szybki.', 'The train is fast.'],
      ['Poproszę bilet do Krakowa.', 'A ticket to Kraków, please.', 'A ticket to Krakow, please.', 'One ticket to Kraków, please.', '~Bilet do Krakowa, proszę.'],
      ['On ma nowy samochód.', 'He has a new car.', '~On ma nowe auto.'],
      ['Gdzie jest przystanek?', 'Where is the bus stop?', 'Where is the stop?'],
    ]),
  ], { title: 'Gdzie jest dworzec?', lines: [
    ['Turysta', 'Przepraszam, gdzie jest dworzec?', 'Excuse me, where is the station?'],
    ['Pani', 'Proszę iść prosto, a potem w lewo.', 'Go straight ahead and then left.'],
    ['Turysta', 'Czy to daleko?', 'Is it far?'],
    ['Pani', 'Nie, dziesięć minut.', 'No, ten minutes.'],
    ['Turysta', 'Dziękuję! Mój pociąg jest o trzeciej.', 'Thank you! My train is at three.'],
    ['Pani', 'O trzeciej? Teraz jest trzecia!', 'At three? It is three now!'],
  ], q: [['How far is the station?', ['Ten minutes away', 'Two minutes away', 'An hour away']], ['What is the problem?', ['His train is leaving now', 'He has no ticket', 'The station is closed']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>Verbs in -ać and -ować</h3>
    <p><b>czytać</b>: czytam, czytasz, czyta, czytamy, czytacie, czytają. <b>pracować</b>: pracuję, pracujesz, pracuje, pracujemy, pracujecie, pracują.</p>
    <h3>Verbs in -ić and -yć</h3>
    <p><b>robić</b>: robię, robisz, robi, robimy, robicie, robią. <b>uczyć się</b> (to learn): uczę się, uczysz się, uczy się.</p>
    <h3>Speaking a language</h3>
    <p><b>Mówię po polsku</b> = I speak Polish. <b>Znam język polski</b> = I know Polish.</p>
    <h3>Being a …</h3>
    <p>A job after “to be” takes the instrumental: <b>nauczyciel → Jestem nauczycielem</b>, <b>lekarka → Jestem lekarką.</b></p>`, [
    L('Activities', [
      ['czytać', 'to read'],
      ['pisać', 'to write'],
      ['słuchać', 'to listen'],
      ['oglądać', 'to watch'],
      ['robić', 'to do / to make', 'to do', 'to make'],
      ['książka', 'book'],
      ['muzyka', 'music'],
    ], [
      ['Czytam książkę.', 'I am reading a book.', 'I read a book.'],
      ['Co robisz?', 'What are you doing?', 'What do you do?'],
      ['Słuchamy muzyki.', 'We are listening to music.', 'We listen to music.'],
      ['Oni oglądają film.', 'They are watching a film.', 'They are watching a movie.', 'They watch a film.'],
      ['Piszę list do babci.', 'I am writing a letter to Grandma.', 'I am writing a letter to my grandmother.', 'I am writing a letter to my grandma.', '=Piszę do babci list.'],
      ['Wieczorem czytam gazetę.', 'In the evening I read the newspaper.', 'I read the newspaper in the evening.', 'In the evening I read a newspaper.', 'I read a newspaper in the evening.', '=Czytam gazetę wieczorem.'],
    ]),
    L('Languages', [
      ['mówić', 'to speak / to say', 'to speak', 'to say'],
      ['rozumieć', 'to understand'],
      ['po polsku', 'in Polish', 'Polish'],
      ['po angielsku', 'in English', 'English'],
      ['język', 'language / tongue', 'language', 'tongue'],
      ['słowo', 'word'],
    ], [
      ['Mówię trochę po polsku.', 'I speak a little Polish.', 'I can speak a little Polish.', 'I speak a bit of Polish.', '=Trochę mówię po polsku.', '=Mówię po polsku trochę.'],
      ['Czy mówi pani po angielsku?', 'Do you speak English?', '=Czy pani mówi po angielsku?', 'Can you speak English?', '~Czy mówi pan po angielsku?', '~Czy pan mówi po angielsku?', '~Czy mówisz po angielsku?', '~Mówisz po angielsku?'],
      ['Nie rozumiem.', 'I do not understand.', 'I do not get it.'],
      ['Co znaczy to słowo?', 'What does this word mean?', 'What is the meaning of this word?', '=Co to słowo znaczy?', '~Co oznacza to słowo?'],
      ['Uczę się polskiego.', 'I am learning Polish.', 'I learn Polish.', 'I study Polish.', '~Uczę się języka polskiego.'],
      ['Polski jest trudny, ale piękny.', 'Polish is difficult but beautiful.', 'Polish is hard but beautiful.', '~Język polski jest trudny, ale piękny.'],
    ]),
    L('Work and study', [
      ['pracować', 'to work'],
      ['praca', 'work / job', 'work', 'job'],
      ['biuro', 'office'],
      ['nauczyciel', 'teacher'],
      ['lekarz', 'doctor'],
      ['student', 'student'],
      ['uczyć się', 'to learn / to study', 'to learn', 'to study'],
    ], [
      ['Pracuję w biurze.', 'I work in an office.', 'I work in the office.', 'I am working in an office.'],
      ['Ona jest nauczycielką.', 'She is a teacher.'],
      ['Jestem studentem.', 'I am a student.', '~Jestem studentką.'],
      ['Gdzie pracujesz?', 'Where do you work?', 'Where are you working?', '~Gdzie pan pracuje?', '~Gdzie pani pracuje?'],
      ['Mój ojciec jest lekarzem.', 'My father is a doctor.'],
      ['Nie lubię swojej pracy.', 'I do not like my job.', 'I do not like my work.', '~Nie lubię mojej pracy.'],
    ]),
  ], { title: 'W pociągu', lines: [
    ['Pan', 'Co pani czyta?', 'What are you reading?'],
    ['Pani', 'Książkę po polsku. Uczę się.', 'A book in Polish. I am learning.'],
    ['Pan', 'Bardzo dobrze pani mówi!', 'You speak very well!'],
    ['Pani', 'Dziękuję. Rozumiem dużo, ale mówię mało.', 'Thank you. I understand a lot, but I speak little.'],
    ['Pan', 'A gdzie pani pracuje?', 'And where do you work?'],
    ['Pani', 'W szkole. Jestem nauczycielką.', 'At a school. I am a teacher.'],
    ['Pan', 'Czego pani uczy?', 'What do you teach?'],
    ['Pani', 'Polskiego! Ale tylko małe dzieci.', 'Polish! But only small children.'],
  ], q: [['What is the woman doing?', ['Reading a book in Polish', 'Writing a letter', 'Listening to music']], ['What does she say about her Polish?', ['She understands more than she speaks', 'She speaks perfectly', 'She understands nothing']], ['What does she teach?', ['Polish', 'English', 'Music']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Adjectives agree</h3>
    <p><b>czerwony sweter</b> (m.), <b>czerwona sukienka</b> (f.), <b>czerwone auto</b> (n.), <b>czerwone buty</b> (plural).</p>
    <h3>The accusative of adjectives</h3>
    <p>Feminine <b>-a</b> becomes <b>-ą</b>: <b>Kupuję czerwoną sukienkę.</b> Note <b>-ą</b> on the adjective and <b>-ę</b> on the noun.</p>
    <h3>This and that</h3>
    <p><b>ten</b> sweter, <b>ta</b> kurtka, <b>to</b> auto, <b>te</b> buty. For “that one over there”, say <b>tamten, tamta, tamto</b>.</p>`, [
    L('Colours', [
      ['biały', 'white'],
      ['czarny', 'black'],
      ['czerwony', 'red'],
      ['niebieski', 'blue'],
      ['zielony', 'green'],
      ['żółty', 'yellow'],
      ['kolor', 'colour', 'color'],
    ], [
      ['Mój samochód jest czarny.', 'My car is black.', '~Moje auto jest czarne.'],
      ['Trawa jest zielona.', 'The grass is green.', 'Grass is green.'],
      ['Jaki kolor lubisz?', 'What colour do you like?', 'Which colour do you like?', 'What color do you like?', 'Which color do you like?', '~Jaki lubisz kolor?', '~Który kolor lubisz?'],
      ['Lubię czerwone róże.', 'I like red roses.'],
      ['Niebo jest niebieskie.', 'The sky is blue.'],
      ['Ona ma białego kota.', 'She has a white cat.'],
    ]),
    L('Clothes', [
      ['koszula', 'shirt'],
      ['spodnie', 'trousers', 'pants'],
      ['buty', 'shoes'],
      ['sukienka', 'dress'],
      ['kurtka', 'jacket'],
      ['czapka', 'cap / hat', 'cap', 'hat'],
    ], [
      ['Kupuję nową sukienkę.', 'I am buying a new dress.', 'I buy a new dress.'],
      ['Te buty są za małe.', 'These shoes are too small.'],
      ['Gdzie jest moja czapka?', 'Where is my hat?', 'Where is my cap?'],
      ['On nosi białą koszulę.', 'He wears a white shirt.', 'He is wearing a white shirt.'],
      ['Czy mogę przymierzyć tę kurtkę?', 'Can I try on this jacket?', 'May I try on this jacket?', 'Can I try this jacket on?', '~Mogę przymierzyć tę kurtkę?'],
    ]),
    L('Prices', [
      ['drogi', 'expensive / dear', 'expensive', 'dear'],
      ['tani', 'cheap'],
      ['pieniądze', 'money'],
      ['płacić', 'to pay'],
      ['kupować', 'to buy'],
      ['rozmiar', 'size'],
      ['duży', 'big', 'large'],
    ], [
      ['To jest za drogie.', 'This is too expensive.', 'It is too expensive.', 'That is too expensive.', '~To za drogie.'],
      ['Płacę kartą.', 'I am paying by card.', 'I pay by card.', 'I am paying with a card.', '~Zapłacę kartą.'],
      ['Ten sweter jest tani.', 'This sweater is cheap.', 'This jumper is cheap.'],
      ['Nie mam pieniędzy.', 'I have no money.', 'I do not have money.', 'I do not have any money.'],
      ['Jaki rozmiar pan nosi?', 'What size do you wear?', 'What size do you take?', 'What is your size?', '~Jaki rozmiar pani nosi?', '~Jaki rozmiar nosisz?'],
      ['Czy jest większy rozmiar?', 'Is there a bigger size?', 'Is there a larger size?', 'Do you have a bigger size?', 'Do you have a larger size?'],
    ]),
  ], { title: 'Czerwona sukienka', lines: [
    ['Klientka', 'Dzień dobry. Ile kosztuje ta sukienka?', 'Good morning. How much is this dress?'],
    ['Sprzedawca', 'Dwieście złotych.', 'Two hundred zlotys.'],
    ['Klientka', 'To drogo. A ta czerwona?', 'That is expensive. And the red one?'],
    ['Sprzedawca', 'Czerwona kosztuje tylko sto.', 'The red one is only a hundred.'],
    ['Klientka', 'Świetnie! Czy mogę przymierzyć?', 'Great! Can I try it on?'],
    ['Sprzedawca', 'Oczywiście. Ale to jest mały rozmiar.', 'Of course. But it is a small size.'],
    ['Klientka', 'To nie dla mnie. To prezent dla córki.', 'It is not for me. It is a present for my daughter.'],
  ], q: [['How much is the red dress?', ['100 zlotys', '200 zlotys', '50 zlotys']], ['Who is the dress for?', ['Her daughter', 'Herself', 'Her mother']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>Reflexive verbs</h3>
    <p><b>Się</b> goes with many daily verbs and never changes: <b>myję się</b> (I wash), <b>ubieram się</b> (I get dressed), <b>myjesz się</b>. It likes the second place in the sentence.</p>
    <h3>Telling the time</h3>
    <p>Hours are ordinal numbers: <b>pierwsza</b> (one), <b>druga</b> (two), <b>ósma</b> (eight). At = <b>o</b>: <b>o ósmej</b>. Half past looks ahead: <b>wpół do dziewiątej</b> = 8:30.</p>
    <h3>There is, there is not</h3>
    <p><b>W pokoju jest stół</b> = there is a table in the room. The negative is <b>nie ma</b> + genitive: <b>W pokoju nie ma stołu.</b></p>`, [
    L('At home', [
      ['dom', 'house / home', 'house', 'home'],
      ['mieszkanie', 'flat', 'apartment'],
      ['pokój', 'room'],
      ['kuchnia', 'kitchen'],
      ['łazienka', 'bathroom'],
      ['stół', 'table'],
      ['łóżko', 'bed'],
    ], [
      ['Mieszkam w małym mieszkaniu.', 'I live in a small flat.', 'I live in a small apartment.'],
      ['W kuchni jest duży stół.', 'There is a big table in the kitchen.', 'In the kitchen there is a big table.', 'There is a large table in the kitchen.'],
      ['Kot śpi na łóżku.', 'The cat is sleeping on the bed.', 'The cat sleeps on the bed.'],
      ['W pokoju nie ma krzesła.', 'There is no chair in the room.', 'There is not a chair in the room.', 'There is no chair in this room.'],
      ['Łazienka jest na górze.', 'The bathroom is upstairs.'],
      ['Mój dom ma ogród.', 'My house has a garden.'],
    ]),
    L('My day', [
      ['wstawać', 'to get up'],
      ['myć się', 'to wash (oneself)', 'to wash', 'to have a wash'],
      ['śniadanie', 'breakfast'],
      ['obiad', 'dinner / lunch (main meal)', 'dinner', 'lunch'],
      ['rano', 'in the morning'],
      ['wieczorem', 'in the evening'],
      ['spać', 'to sleep'],
    ], [
      ['Rano piję kawę.', 'In the morning I drink coffee.', 'I drink coffee in the morning.', 'I have coffee in the morning.', '=Piję kawę rano.', '=Piję rano kawę.'],
      ['Wstaję o siódmej.', 'I get up at seven.', "I get up at seven o'clock.", '=O siódmej wstaję.'],
      ['O której jesz obiad?', 'What time do you have lunch?', 'What time do you eat dinner?', 'What time do you have dinner?', 'What time do you eat lunch?', 'When do you eat lunch?', 'When do you eat dinner?', 'When do you have lunch?', 'When do you have dinner?'],
      ['Wieczorem oglądam telewizję.', 'In the evening I watch television.', 'I watch television in the evening.', 'I watch TV in the evening.', 'I watch TV in the evenings.', '=Oglądam telewizję wieczorem.', '=Oglądam wieczorem telewizję.'],
      ['Dzieci idą spać o ósmej.', 'The children go to bed at eight.', 'The children go to sleep at eight.'],
      ['Myję zęby po śniadaniu.', 'I brush my teeth after breakfast.', 'I clean my teeth after breakfast.', '=Po śniadaniu myję zęby.'],
    ]),
    L('Telling the time', [
      ['teraz', 'now'],
      ['później', 'later'],
      ['zawsze', 'always'],
      ['nigdy', 'never'],
      ['często', 'often'],
      ['pół', 'half'],
      ['południe', 'noon / south', 'noon', 'midday', 'south'],
    ], [
      ['Jest wpół do dziewiątej.', 'It is half past eight.', 'It is eight thirty.'],
      ['Spotykamy się o piątej.', 'We are meeting at five.', 'We meet at five.', '=O piątej się spotykamy.'],
      ['Zawsze wstaję wcześnie.', 'I always get up early.', 'I always wake up early.', '=Wstaję zawsze wcześnie.'],
      ['On nigdy nie je śniadania.', 'He never eats breakfast.', 'He never has breakfast.'],
      ['Teraz nie mam czasu.', 'I have no time now.', 'I do not have time now.', 'Right now I have no time.', 'I do not have time right now.', 'I do not have any time now.', '=Nie mam teraz czasu.'],
      ['Często gotuję w domu.', 'I often cook at home.', '=W domu często gotuję.', '=Gotuję często w domu.'],
    ]),
  ], { title: 'Poranek', lines: [
    ['Mama', 'Kuba, wstawaj! Jest siódma.', 'Kuba, get up! It is seven.'],
    ['Kuba', 'Jeszcze pięć minut…', 'Five more minutes…'],
    ['Mama', 'Śniadanie jest na stole.', 'Breakfast is on the table.'],
    ['Kuba', 'Mamo, dzisiaj jest sobota!', 'Mum, today is Saturday!'],
    ['Mama', 'Sobota? Naprawdę?', 'Saturday? Really?'],
    ['Kuba', 'Tak! Nie ma szkoły.', 'Yes! There is no school.'],
    ['Mama', 'To ja też idę spać.', 'Then I am going back to bed too.'],
  ], q: [['What time is it?', ['Seven', 'Eight', 'Five']], ['Why can Kuba sleep?', ['It is Saturday', 'He is ill', 'It is a holiday']], ['What does his mother do?', ['Goes back to bed', 'Goes to work', 'Makes lunch']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>Weather</h3>
    <p><b>Jest zimno</b> = it is cold, <b>jest ciepło</b> = it is warm. <b>Pada deszcz</b> = it is raining, <b>pada śnieg</b> = it is snowing. No word for “it” is needed.</p>
    <h3>In the seasons</h3>
    <p><b>wiosną</b> in spring, <b>latem</b> in summer, <b>jesienią</b> in autumn, <b>zimą</b> in winter.</p>
    <h3>Lubić + infinitive</h3>
    <p><b>Lubię pływać</b> = I like swimming. The second verb stays in the infinitive.</p>
    <h3>Play</h3>
    <p>A sport takes <b>w</b>: <b>grać w piłkę</b>. An instrument takes <b>na</b>: <b>grać na gitarze</b>.</p>`, [
    L('Weather', [
      ['pogoda', 'weather'],
      ['deszcz', 'rain'],
      ['śnieg', 'snow'],
      ['słońce', 'sun'],
      ['wiatr', 'wind'],
      ['zimno', 'cold (it is cold)', 'cold'],
      ['ciepło', 'warm (it is warm)', 'warm'],
    ], [
      ['Dzisiaj jest zimno.', 'It is cold today.', 'Today it is cold.', '=Jest dzisiaj zimno.', '=Zimno jest dzisiaj.', '~Dziś jest zimno.'],
      ['Pada deszcz.', 'It is raining.', '~Pada.'],
      ['Świeci słońce.', 'The sun is shining.', 'It is sunny.', 'The sun shines.', '=Słońce świeci.'],
      ['Jaka jest pogoda?', 'What is the weather like?', 'How is the weather?'],
      ['W Zakopanem pada śnieg.', 'It is snowing in Zakopane.', 'In Zakopane it is snowing.', '=Śnieg pada w Zakopanem.'],
      ['Weź parasol!', 'Take an umbrella!', 'Take the umbrella!'],
    ]),
    L('Seasons', [
      ['wiosna', 'spring'],
      ['lato', 'summer'],
      ['jesień', 'autumn', 'fall'],
      ['zima', 'winter'],
      ['miesiąc', 'month'],
      ['rok', 'year'],
    ], [
      ['Lato w Polsce jest ciepłe.', 'Summer in Poland is warm.', 'The summer in Poland is warm.'],
      ['Zimą jest zimno i ciemno.', 'In winter it is cold and dark.', 'It is cold and dark in winter.', '~W zimie jest zimno i ciemno.'],
      ['Moja ulubiona pora roku to jesień.', 'My favourite season is autumn.', 'My favorite season is fall.', 'My favorite season is autumn.', 'My favourite season is fall.', '=Jesień to moja ulubiona pora roku.', '~Moją ulubioną porą roku jest jesień.'],
      ['Rok ma dwanaście miesięcy.', 'A year has twelve months.', 'There are twelve months in a year.'],
      ['Wiosną w parku są kwiaty.', 'In spring there are flowers in the park.', 'There are flowers in the park in spring.', '=W parku wiosną są kwiaty.', '~Na wiosnę w parku są kwiaty.'],
    ]),
    L('Hobbies', [
      ['lubić', 'to like'],
      ['grać', 'to play'],
      ['pływać', 'to swim'],
      ['tańczyć', 'to dance'],
      ['spacer', 'walk'],
      ['piłka', 'ball'],
      ['czas wolny', 'free time', 'spare time'],
    ], [
      ['Lubię pływać w morzu.', 'I like swimming in the sea.', 'I like to swim in the sea.'],
      ['Gram na gitarze.', 'I play the guitar.', 'I am playing the guitar.'],
      ['Chłopcy grają w piłkę.', 'The boys are playing football.', 'The boys play football.', 'The boys are playing ball.', 'The boys play soccer.', 'The boys are playing soccer.'],
      ['Idziemy na spacer?', 'Shall we go for a walk?', 'Are we going for a walk?', 'Are we going for a stroll?', '~Pójdziemy na spacer?'],
      ['Co robisz w czasie wolnym?', 'What do you do in your free time?', 'What do you do in your spare time?', '~Co robisz w wolnym czasie?'],
      ['Ona bardzo dobrze tańczy.', 'She dances very well.', '=Ona tańczy bardzo dobrze.'],
    ]),
  ], { title: 'Niedziela w domu', lines: [
    ['Ela', 'Idziemy na spacer?', 'Shall we go for a walk?'],
    ['Adam', 'Pada deszcz.', 'It is raining.'],
    ['Ela', 'To gramy w tenisa?', 'Then shall we play tennis?'],
    ['Adam', 'W deszczu?', 'In the rain?'],
    ['Ela', 'To co chcesz robić?', 'So what do you want to do?'],
    ['Adam', 'Lubię deszcz. Lubię herbatę, książkę i kota.', 'I like the rain. I like tea, a book and the cat.'],
    ['Ela', 'Dobrze. Ale kota mam ja!', 'All right. But I have the cat!'],
  ], q: [['What is the weather like?', ['It is raining', 'It is sunny', 'It is snowing']], ['What does Adam want to do?', ['Stay in with tea and a book', 'Play tennis', 'Go for a walk']], ['Who has the cat?', ['Ela', 'Adam', 'Nobody']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The past tense</h3>
    <p>Take off <b>-ć</b> and add <b>-łem</b> (a man) or <b>-łam</b> (a woman): <b>byłem / byłam</b> = I was. He <b>był</b>, she <b>była</b>, they <b>byli</b> (with men) or <b>były</b>.</p>
    <h3>The future with będę</h3>
    <p><b>będę, będziesz, będzie, będziemy, będziecie, będą</b> + infinitive: <b>Będę pracować</b> = I will work, I will be working.</p>
    <h3>Two verbs for one action</h3>
    <p>Most verbs come in pairs. <b>Robiłem obiad</b> = I was making dinner. <b>Zrobiłem obiad</b> = I made it, it is ready. The finished kind (perfective) has no present: <b>zrobię</b> means “I will do”.</p>`, [
    L('Yesterday', [
      ['był', '(he) was', 'was', 'he was'],
      ['robiłem', '(I) was doing (man)', 'I was doing', 'I did', 'was doing'],
      ['widzieć', 'to see'],
      ['spotkać', 'to meet'],
      ['weekend', 'weekend'],
      ['kino', 'cinema', 'movies'],
    ], [
      ['Wczoraj byłem w kinie.', 'Yesterday I was at the cinema.', 'I was at the cinema yesterday.', 'Yesterday I went to the cinema.', 'Yesterday I was at the movies.', 'I went to the cinema yesterday.', 'I went to the movies yesterday.', 'Yesterday I went to the movies.', '=Byłem wczoraj w kinie.', '~Wczoraj byłam w kinie.', '~Byłam wczoraj w kinie.'],
      ['Co robiłaś w weekend?', 'What did you do at the weekend?', 'What did you do on the weekend?', 'What were you doing at the weekend?', 'What did you do over the weekend?', 'What were you doing on the weekend?', '~Co robiłeś w weekend?'],
      ['Była ładna pogoda.', 'The weather was nice.', 'The weather was good.', 'It was nice weather.', '=Pogoda była ładna.'],
      ['Spotkałem starego kolegę.', 'I met an old friend.', 'I met an old colleague.', 'I ran into an old friend.', '~Spotkałam starego kolegę.', '~Spotkałem starego przyjaciela.', '~Spotkałam starego przyjaciela.'],
      ['Czy widziałeś mojego psa?', 'Have you seen my dog?', 'Did you see my dog?', '~Czy widziałaś mojego psa?', '~Widziałeś mojego psa?', '~Widziałaś mojego psa?'],
      ['Nie byliśmy w domu.', 'We were not at home.', 'We were not home.', '~Nie byłyśmy w domu.'],
    ]),
    L('Plans', [
      ['będę', '(I) will be', 'I will be', 'I will'],
      ['plan', 'plan'],
      ['urodziny', 'birthday'],
      ['przyjść', 'to come (on foot)', 'to come'],
      ['zadzwonić', 'to call / to ring', 'to call', 'to ring', 'to phone'],
      ['prezent', 'present', 'gift'],
    ], [
      ['Jutro będę w domu.', 'Tomorrow I will be at home.', 'I will be at home tomorrow.', 'I will be home tomorrow.', 'Tomorrow I will be home.', '=Będę jutro w domu.'],
      ['Zadzwonię wieczorem.', 'I will call in the evening.', 'I will call this evening.', 'I will phone in the evening.', '=Wieczorem zadzwonię.'],
      ['Co będziesz robić w sobotę?', 'What will you do on Saturday?', 'What will you be doing on Saturday?', 'What are you going to do on Saturday?', '~Co będziesz robił w sobotę?', '~Co będziesz robiła w sobotę?'],
      ['W maju mam urodziny.', 'My birthday is in May.', 'I have my birthday in May.', '=Mam urodziny w maju.'],
      ['Kupię jej prezent.', 'I will buy her a present.', 'I will buy her a gift.', 'I will buy a present for her.'],
    ]),
    L('Travel', [
      ['podróż', 'journey', 'trip'],
      ['morze', 'sea'],
      ['góry', 'mountains'],
      ['wakacje', 'holidays (summer)', 'holidays', 'holiday', 'vacation'],
      ['lotnisko', 'airport'],
      ['walizka', 'suitcase'],
      ['jechać', 'to go (by vehicle)', 'to go', 'to travel'],
    ], [
      ['Latem jedziemy nad morze.', 'In summer we are going to the seaside.', 'We are going to the seaside in summer.', 'In summer we are going to the sea.', '=Jedziemy latem nad morze.', '=Jedziemy nad morze latem.', '~W lecie jedziemy nad morze.'],
      ['W zeszłym roku byliśmy w górach.', 'Last year we were in the mountains.', 'We were in the mountains last year.', '=Byliśmy w górach w zeszłym roku.', '=Byliśmy w zeszłym roku w górach.', '~W zeszłym roku byłyśmy w górach.', '~W tamtym roku byliśmy w górach.'],
      ['Moja walizka jest ciężka.', 'My suitcase is heavy.'],
      ['Pojedziemy pociągiem.', 'We will go by train.', 'We will take the train.', 'We are going to go by train.'],
      ['Lubię podróżować.', 'I like travelling.', 'I like to travel.', 'I like traveling.'],
      ['Dobrej podróży!', 'Have a good trip!', 'Have a good journey!', 'Have a nice trip!', 'Safe travels!', '~Miłej podróży!'],
    ]),
  ], { title: 'Telefon do babci', lines: [
    ['Babcia', 'Halo? Kto mówi?', 'Hello? Who is speaking?'],
    ['Wnuk', 'Cześć, babciu! Jestem nad morzem.', 'Hi, Grandma! I am at the seaside.'],
    ['Babcia', 'Jaka jest pogoda?', 'What is the weather like?'],
    ['Wnuk', 'Wczoraj padało, ale dzisiaj świeci słońce.', 'Yesterday it rained, but today the sun is shining.'],
    ['Babcia', 'Co jadłeś na obiad?', 'What did you have for dinner?'],
    ['Wnuk', 'Rybę. Była bardzo dobra.', 'Fish. It was very good.'],
    ['Babcia', 'A kiedy wracasz?', 'And when are you coming back?'],
    ['Wnuk', 'W niedzielę. Mam dla ciebie prezent!', 'On Sunday. I have a present for you!'],
    ['Babcia', 'Prezent? Zrobię ci pierogi!', 'A present? I will make you pierogi!'],
  ], q: [['Where is the grandson?', ['At the seaside', 'In the mountains', 'At home']], ['What was the weather like yesterday?', ['Rainy', 'Sunny', 'Snowy']], ['What will Grandma make?', ['Pierogi', 'Fish', 'Soup']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'ania': 'Ania (name)', 'aniu': 'Ania (name)', 'marek': 'Marek (name)', 'marku': 'Marek (name)', 'tomek': 'Tomek (name)', 'ewa': 'Ewa (name)',
  'zosia': 'Zosia (name)', 'kuba': 'Kuba (name)', 'dobry': 'good', 'dobra': 'good', 'dobrej': 'good', 'panie': 'sir / Mr', 'pan': 'sir / Mr',
  'mamo': 'Mum', 'jak': 'how / like, as', 'się': 'oneself (reflexive)', 'masz': '(you) have', 'dobrze': 'well / good', 'mam': '(I) have',
  'na': 'on, at / for', 'imię': 'name (imię)', 'czy': 'question word (yes / no) / or', 'a': 'and / but', 'bardzo': 'very', 'mi': 'to me / me',
  'miło': 'nice / pleasant', 'polski': 'Polish / Poland (z Polski)', 'polsce': 'Poland', 'ona': 'she', 'jest': 'is', 'anglii': 'England', 'on': 'he', 'krakowa': 'Kraków',
  'jesteśmy': '(we) are', 'to': 'this, that / it / then', 'ładne': 'nice / pretty', 'ładna': 'nice / pretty', 'gdańska': 'Gdańsk', 'gdańsku': 'Gdańsk',
  'moja': 'my', 'mój': 'my', 'mojej': 'my', 'mojego': 'my', 'ma': '(he, she) has', 'brata': 'brother', 'i': 'and', 'siostrę': 'sister',
  'siostry': 'sisters / sister', 'warszawy': 'Warsaw', 'rodzeństwo': 'brothers and sisters', 'psa': 'dog', 'dziewczyna': 'girlfriend / girl', 'ta': 'this (f.)',
  'tę': 'this (f.)', 'tej': 'this (f.)', 'koty': 'cats', 'kotów': 'cats', 'kto': 'who', 'nie': 'no / not', 'dzieci': 'children',
  'mieszka': '(he, she) lives', 'w': 'in / at / on', 'lat': 'years (after a number)', 'niebieskie': 'blue', 'długie': 'long', 'ale': 'but',
  'silny': 'strong', 'dziewiętnaście': 'nineteen', 'twój': 'your', 'tu': 'here', 'poproszę': 'I would like (to order) / please give me',
  'kawę': 'coffee', 'kawy': 'coffee', 'piję': '(I) drink', 'herbatę': 'tea', 'mlekiem': 'milk', 'chcesz': '(you) want', 'wodę': 'water',
  'chciałbym': 'I would like (man)', 'pije': '(he, she) drinks', 'gorąca': 'hot', 'jem': '(I) eat', 'serem': 'cheese', 'lubię': '(I) like',
  'ryby': 'fish', 'rybę': 'fish', 'mięsa': 'meat', 'je': '(he, she) eats', 'ten': 'this (m.)', 'wolny': 'free', 'wolnym': 'free', 'co': 'what',
  'poleca': '(he, she) recommends', 'deser': 'dessert', 'lody': 'ice cream', 'wszystko': 'everything', 'było': 'it was', 'smaczne': 'tasty',
  'podać': 'to serve / to pass', 'zupę': 'soup', 'coś': 'something', 'do': 'to / for / until', 'picia': 'drinking', 'małą': 'small', 'małe': 'small',
  'mały': 'small', 'małym': 'small', 'dziś': 'today', 'rybna': 'fish (adj.)', 'lubi': '(he, she) likes', 'dwie': 'two (f.)', 'domu': 'house / home',
  'tylko': 'only', 'jednego': 'one (accusative)', 'wtorek': 'Tuesday', 'sobotę': 'Saturday', 'pracuję': '(I) work', 'siedem': 'seven', 'dni': 'days',
  'jaki': 'what / what kind of', 'jaka': 'what / what kind of', 'kosztuje': '(it) costs', 'złotych': 'zlotys (Polish money)', 'sześćdziesiąt': 'sixty',
  'minut': 'minutes', 'która': 'which', 'której': 'which', 'ósma': "eighth / eight o'clock", 'ósmej': "eighth / eight o'clock",
  'kosztują': '(they) cost', 'jabłka': 'apples', 'za': 'for / behind / too', 'kilogram': 'kilogram', 'kilogramy': 'kilograms',
  'jeszcze': 'still / more / yet', 'jajek': 'eggs', 'płacę': '(I) pay', 'problemu': 'problem', 'dużo': 'a lot of / much', 'drobnych': 'small change',
  'gdzie': 'where', 'szkoły': 'school', 'szkole': 'school', 'ulicy': 'street', 'mieście': 'city / town', 'park': 'park', 'parku': 'park',
  'potem': 'then / after that', 'prawo': 'right', 'rogu': 'corner', 'po': 'on / after / in', 'lewej': 'left', 'lewo': 'left', 'stronie': 'side',
  'przepraszam': 'excuse me / sorry', 'dworzec': 'station', 'jadę': '(I) go (by vehicle)', 'pracy': 'work', 'autobusem': 'bus',
  'idę': '(I) go (on foot)', 'sklepu': 'shop', 'szybki': 'fast', 'nowy': 'new', 'nową': 'new', 'o': 'at / about', 'trzeciej': "third / three o'clock",
  'trzecia': "third / three o'clock", 'czytam': '(I) read', 'książkę': 'book', 'robisz': '(you) do', 'słuchamy': '(we) listen', 'muzyki': 'music',
  'oni': 'they', 'oglądają': '(they) watch', 'film': 'film', 'piszę': '(I) write', 'list': 'letter', 'babci': 'grandma', 'babciu': 'grandma',
  'gazetę': 'newspaper', 'mówię': '(I) speak', 'trochę': 'a little', 'polsku': 'Polish', 'polskiego': 'Polish', 'mówi': '(he, she) speaks',
  'pani': 'you (madam) / lady', 'angielsku': 'English', 'rozumiem': '(I) understand', 'znaczy': '(it) means', 'uczę': '(I) learn / teach',
  'trudny': 'difficult', 'piękny': 'beautiful', 'biurze': 'office', 'nauczycielką': 'teacher (woman)', 'studentem': 'student',
  'pracujesz': '(you) work', 'lekarzem': 'doctor', 'czyta': '(he, she) reads', 'mało': 'little / not much', 'pracuje': '(he, she) works',
  'czego': 'what (genitive)', 'uczy': '(he, she) teaches', 'trawa': 'grass', 'zielona': 'green', 'lubisz': '(you) like', 'czerwone': 'red',
  'czerwona': 'red', 'róże': 'roses', 'niebo': 'sky', 'białego': 'white', 'białą': 'white', 'kota': 'cat', 'kupuję': '(I) buy', 'sukienkę': 'dress',
  'te': 'these', 'są': '(they) are', 'nosi': '(he, she) wears / carries', 'koszulę': 'shirt', 'mogę': '(I) can', 'przymierzyć': 'to try on',
  'kurtkę': 'jacket', 'drogie': 'expensive', 'drogo': 'expensive', 'kartą': 'card', 'sweter': 'sweater', 'pieniędzy': 'money', 'większy': 'bigger',
  'dwieście': 'two hundred', 'świetnie': 'great', 'oczywiście': 'of course', 'dla': 'for', 'mnie': 'me', 'córki': 'daughter', 'mieszkam': '(I) live',
  'mieszkaniu': 'flat', 'kuchni': 'kitchen', 'śpi': '(he, she) sleeps', 'łóżku': 'bed', 'pokoju': 'room', 'krzesła': 'chair',
  'górze': 'upstairs (na górze)', 'ogród': 'garden', 'wstaję': '(I) get up', 'siódmej': "seventh / seven o'clock", 'siódma': "seventh / seven o'clock",
  'jesz': '(you) eat', 'oglądam': '(I) watch', 'telewizję': 'television', 'idą': '(they) go (on foot)', 'myję': '(I) wash', 'zęby': 'teeth',
  'śniadaniu': 'breakfast', 'śniadania': 'breakfast', 'wpół': 'half (to)', 'dziewiątej': "ninth / nine o'clock", 'spotykamy': '(we) meet',
  'piątej': "fifth / five o'clock", 'wcześnie': 'early', 'czasu': 'time', 'czasie': 'time', 'gotuję': '(I) cook', 'wstawaj': 'get up!',
  'stole': 'table', 'naprawdę': 'really', 'pada': '(it) falls (rain, snow)', 'świeci': '(it) shines', 'zakopanem': 'Zakopane (mountain town)',
  'weź': 'take!', 'parasol': 'umbrella', 'ciepłe': 'warm', 'zimą': 'in winter', 'ciemno': 'dark', 'ulubiona': 'favourite',
  'pora': 'time (pora roku = season)', 'roku': 'year', 'dwanaście': 'twelve', 'miesięcy': 'months', 'wiosną': 'in spring', 'kwiaty': 'flowers',
  'morzu': 'sea', 'morzem': 'sea', 'gram': '(I) play', 'gitarze': 'guitar', 'chłopcy': 'boys', 'grają': '(they) play', 'piłkę': 'ball / football',
  'idziemy': '(we) go (on foot)', 'tańczy': '(he, she) dances', 'gramy': '(we) play', 'tenisa': 'tennis', 'deszczu': 'rain', 'byłem': '(I) was (man)',
  'kinie': 'cinema', 'robiłaś': '(you) were doing (woman)', 'była': '(she) was', 'spotkałem': '(I) met (man)', 'starego': 'old', 'kolegę': 'friend',
  'widziałeś': '(you) saw (man)', 'byliśmy': '(we) were', 'zadzwonię': '(I) will call', 'będziesz': '(you) will / will be', 'maju': 'May',
  'kupię': '(I) will buy', 'jej': 'her / to her', 'latem': 'in summer', 'jedziemy': '(we) go (by vehicle)', 'nad': 'by / above',
  'zeszłym': 'last (previous)', 'górach': 'mountains', 'ciężka': 'heavy', 'pojedziemy': '(we) will go (by vehicle)', 'pociągiem': 'train',
  'podróżować': 'to travel', 'podróży': 'journey', 'halo': 'hello (on the phone)', 'padało': 'it was raining', 'jadłeś': '(you) ate (man)',
  'kiedy': 'when', 'wracasz': '(you) come back', 'niedzielę': 'Sunday', 'ciebie': 'you', 'zrobię': '(I) will make', 'ci': 'to you / you',
  'pierogi': 'pierogi (dumplings)',
});
})();
