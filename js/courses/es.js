// OpenLingo: Spanish course (Latin American Spanish, CEFR A1 to C2). This file holds units 1–10 (A1).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Spanish word order']
// Story:    { title, lines: [[speaker, Spanish, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.es = {
  id: 'es',
  name: 'Spanish',
  native: 'Español',
  color: '#b45309',
  tts: ['es-MX', 'es-US', 'es-419', 'es-CO', 'es-AR', 'es-ES', 'es'],
  units: [],
  gloss: {},
  // [spelling, sound, how to say it, example, meaning]
  letters: [
    ['a', '/a/', 'like “a” in “father”, but shorter', 'casa', 'house'],
    ['e', '/e/', 'like “e” in “bed”', 'mesa', 'table'],
    ['i', '/i/', 'like “ee” in “see”, but shorter', 'libro', 'book'],
    ['o', '/o/', 'like “o” in “more”, with no glide', 'como', 'like'],
    ['u', '/u/', 'like “oo” in “food”', 'uno', 'one'],
    ['b / v', '/b/', 'both like a soft “b”', 'vaca', 'cow'],
    ['ce, ci, z', '/s/', 'like “s” in “sun” (“th” in most of Spain)', 'cine', 'cinema'],
    ['ca, co, qu', '/k/', 'like “k” in “sky”', 'queso', 'cheese'],
    ['ga, go, gu', '/g/', 'like “g” in “go”', 'gato', 'cat'],
    ['j, ge, gi', '/x/', 'a strong “h”, from the throat', 'jugo', 'juice'],
    ['h', 'silent', 'never pronounced', 'hola', 'hello'],
    ['ll / y', '/ʝ/', 'like “y” in “yes” in most countries', 'calle', 'street'],
    ['ñ', '/ɲ/', 'like “ny” in “canyon”', 'niño', 'boy'],
    ['-r-', '/ɾ/', 'between vowels: one quick tap, like “tt” in American “butter”', 'pero', 'but'],
    ['rr, r-', '/r/', 'a rolled “r”, also at the start of a word', 'perro', 'dog'],
    ['ch', '/tʃ/', 'like “ch” in “cheese”', 'leche', 'milk'],
    ['ü', '/w/', 'in güe and güi the “u” is spoken, like “w”', 'pingüino', 'penguin'],
    ['ie', '/je/', 'like “ye” in “yes”', 'tierra', 'earth'],
    ['ue', '/we/', 'like “we” in “wet”', 'bueno', 'good'],
    ['ai / ay', '/ai/', 'like “i” in “five”', 'hay', 'there is'],
  ],
  sources: [
    'Instituto Cervantes: Plan curricular (A1–C2 topics and grammar)',
  ],
};
(() => {
const C = window.OL_COURSES.es;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Hello and goodbye</h3>
    <p><b>Hola</b> works at any hour. <b>Buenos días</b> is for the morning, <b>buenas tardes</b> for the afternoon and <b>buenas noches</b> for the evening and night.</p>
    <h3>Tú and usted</h3>
    <p><b>Tú</b> is “you” for friends, family and children. <b>Usted</b> is “you” for strangers and people you respect. For several people, Latin America says <b>ustedes</b>; Spain also uses <b>vosotros</b> with friends.</p>
    <h3>The verb ser (to be)</h3>
    <p><b>soy</b> I am, <b>eres</b> you are, <b>es</b> he / she / it is, <b>somos</b> we are, <b>son</b> they are. The ending shows who, so <b>yo</b> and <b>tú</b> are usually left out: <b>Soy Ana.</b></p>
    <h3>Upside-down marks</h3>
    <p>Questions start with <b>¿</b> and exclamations with <b>¡</b>: <b>¿Cómo estás?</b></p>`, [
    L('Hello', [
      ['hola', 'hello', 'hi'],
      ['buenos días', 'good morning'],
      ['buenas tardes', 'good afternoon'],
      ['buenas noches', 'good night', 'good evening'],
      ['adiós', 'goodbye', 'bye'],
      ['gracias', 'thank you', 'thanks'],
      ['por favor', 'please'],
      ['sí', 'yes'],
    ], [
      ['Hola, Ana.', 'Hello, Ana.', 'Hi, Ana.'],
      ['Buenos días, señor.', 'Good morning, sir.', 'Good day, sir.'],
      ['Buenas noches, mamá.', 'Good night, Mom.', 'Good evening, Mom.'],
      ['Sí, gracias.', 'Yes, thank you.', 'Yes, thanks.'],
      ['¿Cómo estás?', 'How are you?', 'How are you doing?'],
      ['Estoy bien, gracias.', 'I am well, thank you.', 'I am fine, thank you.', 'I am fine, thanks.', 'I am good, thanks.', 'I am well, thanks.'],
    ]),
    L('Introductions', [
      ['me llamo', 'my name is', 'I am called'],
      ['soy', '(I) am', 'I am'],
      ['eres', '(you) are', 'you are'],
      ['yo', 'I'],
      ['tú', 'you (informal)', 'you'],
      ['amigo', 'friend (man)', 'friend'],
      ['amiga', 'friend (woman)', 'friend'],
    ], [
      ['Me llamo Daniel.', 'My name is Daniel.', 'I am called Daniel.'],
      ['¿Cómo te llamas?', 'What is your name?', 'What are you called?'],
      ['Soy Lucía.', 'I am Lucía.', 'I am Lucia.'],
      ['¿Eres Pablo?', 'Are you Pablo?'],
      ['Yo soy Ana y tú eres Luis.', 'I am Ana and you are Luis.'],
      ['Mucho gusto.', 'Nice to meet you.', 'Pleased to meet you.'],
    ]),
    L('Where are you from?', [
      ['de', 'from / of'],
      ['México', 'Mexico'],
      ['España', 'Spain'],
      ['país', 'country'],
      ['ciudad', 'city'],
      ['dónde', 'where'],
      ['también', 'also / too'],
    ], [
      ['¿De dónde eres?', 'Where are you from?', 'Where do you come from?'],
      ['Soy de México.', 'I am from Mexico.', 'I come from Mexico.'],
      ['Ella es de España.', 'She is from Spain.', 'She comes from Spain.'],
      ['Él también es de México.', 'He is also from Mexico.', 'He is from Mexico too.', '=También él es de México.'],
      ['Somos de Colombia.', 'We are from Colombia.', 'We come from Colombia.'],
      ['Es una ciudad bonita.', 'It is a pretty city.', 'It is a beautiful city.', 'It is a nice city.'],
    ]),
  ], { title: 'En la fiesta', lines: [
    ['Lucía', '¡Hola! Me llamo Lucía. ¿Y tú?', 'Hello! My name is Lucía. And you?'],
    ['Daniel', 'Hola, Lucía. Soy Daniel.', 'Hello, Lucía. I am Daniel.'],
    ['Lucía', '¿De dónde eres, Daniel?', 'Where are you from, Daniel?'],
    ['Daniel', 'Soy de Colombia. ¿Y tú?', 'I am from Colombia. And you?'],
    ['Lucía', 'Soy de México. ¡Mucho gusto!', 'I am from Mexico. Nice to meet you!'],
  ], q: [['Where is Daniel from?', ['Colombia', 'Mexico', 'Spain']], ['Who is from Mexico?', ['Lucía', 'Daniel', 'Nobody']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>Masculine and feminine</h3>
    <p>Every noun is masculine (<b>el</b>) or feminine (<b>la</b>). Most nouns in <b>-o</b> are masculine and most in <b>-a</b> are feminine: <b>el hermano, la hermana</b>. “A” is <b>un</b> or <b>una</b>.</p>
    <h3>Age: tener</h3>
    <p>Spanish “has” years: <b>Tengo veinte años</b> = I am twenty. <b>tengo, tienes, tiene, tenemos, tienen</b>.</p>
    <h3>Adjectives agree</h3>
    <p><b>Él es alto, ella es alta, ellos son altos.</b> Adjectives usually come after the noun: <b>un perro negro</b>.</p>`, [
    L('My family', [
      ['madre', 'mother'],
      ['padre', 'father'],
      ['hermano', 'brother'],
      ['hermana', 'sister'],
      ['hijo', 'son'],
      ['hija', 'daughter'],
      ['abuela', 'grandmother', 'grandma'],
      ['abuelo', 'grandfather', 'grandpa'],
    ], [
      ['Mi madre se llama Rosa.', 'My mother is called Rosa.', "My mother's name is Rosa."],
      ['Tengo un hermano y una hermana.', 'I have a brother and a sister.', 'I have one brother and one sister.'],
      ['Mi abuela es de España.', 'My grandmother is from Spain.', 'My grandma is from Spain.', 'My grandmother comes from Spain.'],
      ['¿Tienes hermanos?', 'Do you have brothers and sisters?', 'Do you have siblings?', 'Do you have brothers?', 'Do you have any siblings?'],
      ['Su hijo se llama Mateo.', 'Her son is called Mateo.', 'His son is called Mateo.', 'Their son is called Mateo.', "His son's name is Mateo.", "Her son's name is Mateo."],
    ]),
    L('Friends and children', [
      ['niño', 'boy / child'],
      ['niña', 'girl / child'],
      ['hombre', 'man'],
      ['mujer', 'woman'],
      ['perro', 'dog'],
      ['gato', 'cat'],
      ['novio', 'boyfriend'],
      ['novia', 'girlfriend'],
    ], [
      ['El niño tiene un perro.', 'The boy has a dog.', 'The child has a dog.'],
      ['Ella es mi novia.', 'She is my girlfriend.', 'That is my girlfriend.'],
      ['La mujer tiene dos gatos.', 'The woman has two cats.', 'The woman has got two cats.'],
      ['Mis amigos son de Perú.', 'My friends are from Peru.', 'My friends come from Peru.'],
      ['¿Quién es ese hombre?', 'Who is that man?'],
      ['No tengo hijos.', 'I do not have children.', 'I have no children.', 'I do not have any children.', 'I do not have kids.'],
    ]),
    L('Age and looks', [
      ['alto', 'tall'],
      ['bajo', 'short (height)', 'short'],
      ['joven', 'young'],
      ['viejo', 'old'],
      ['pelo', 'hair'],
      ['ojos', 'eyes'],
      ['años', 'years'],
      ['guapo', 'good-looking', 'handsome'],
    ], [
      ['Tengo veinte años.', 'I am twenty years old.', 'I am twenty.'],
      ['¿Cuántos años tienes?', 'How old are you?', 'What is your age?'],
      ['Mi hermano es alto y guapo.', 'My brother is tall and handsome.', 'My brother is tall and good-looking.'],
      ['Mi hermana es muy alta.', 'My sister is very tall.', 'My sister is really tall.'],
      ['Ella tiene los ojos verdes.', 'She has green eyes.', 'She has got green eyes.', 'Her eyes are green.'],
      ['Él tiene el pelo negro.', 'He has black hair.', 'He has got black hair.', 'His hair is black.'],
      ['Mi abuelo es viejo, pero fuerte.', 'My grandfather is old but strong.', 'My grandfather is old, but he is strong.'],
    ]),
  ], { title: 'Una foto', lines: [
    ['Elena', '¿Quién es esta mujer?', 'Who is this woman?'],
    ['Marcos', 'Es mi hermana, Sofía.', 'It is my sister, Sofía.'],
    ['Elena', 'Es muy joven. ¿Cuántos años tiene?', 'She is very young. How old is she?'],
    ['Marcos', 'Tiene diez años. Y este es nuestro perro, Coco.', 'She is ten. And this is our dog, Coco.'],
    ['Elena', '¡Qué bonito!', 'How cute!'],
  ], q: [['How old is Sofía?', ['Ten', 'Twenty', 'Two']], ['Who is Coco?', ['Their dog', 'Her brother', 'A friend']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>Querer and quisiera</h3>
    <p><b>Quiero</b> = I want. To order politely, say <b>quisiera</b> (I would like) or <b>¿me da…?</b> (can you give me…?).</p>
    <h3>Me gusta</h3>
    <p>“I like it” is <b>me gusta</b>, literally “it pleases me”. With plural things use <b>me gustan</b>: <b>Me gusta el café. Me gustan las manzanas.</b></p>
    <h3>Saying no</h3>
    <p>Put <b>no</b> before the verb: <b>No como carne.</b></p>`, [
    L('Drinks', [
      ['agua', 'water'],
      ['café', 'coffee'],
      ['té', 'tea'],
      ['leche', 'milk'],
      ['jugo', 'juice'],
      ['cerveza', 'beer'],
      ['vino', 'wine'],
    ], [
      ['Quiero un café, por favor.', 'I want a coffee, please.', 'I would like a coffee, please.'],
      ['Bebo agua.', 'I drink water.', 'I am drinking water.'],
      ['¿Quieres té o café?', 'Do you want tea or coffee?', 'Would you like tea or coffee?'],
      ['Quisiera un jugo de naranja.', 'I would like an orange juice.', 'I would like orange juice.'],
      ['Ella no bebe vino.', 'She does not drink wine.', 'She drinks no wine.'],
      ['Un té con leche, por favor.', 'A tea with milk, please.', 'Tea with milk, please.'],
    ]),
    L('Food', [
      ['pan', 'bread'],
      ['queso', 'cheese'],
      ['huevo', 'egg'],
      ['carne', 'meat'],
      ['pescado', 'fish (food)', 'fish'],
      ['manzana', 'apple'],
      ['arroz', 'rice'],
    ], [
      ['Como pan con queso.', 'I eat bread with cheese.', 'I am eating bread with cheese.', 'I eat bread and cheese.'],
      ['Me gusta el arroz.', 'I like rice.', 'I enjoy rice.'],
      ['Me gustan las manzanas.', 'I like apples.', 'I enjoy apples.'],
      ['No como carne.', 'I do not eat meat.', 'I eat no meat.'],
      ['¿Te gusta el pescado?', 'Do you like fish?'],
    ]),
    L('At the restaurant', [
      ['mesa', 'table'],
      ['cuenta', 'bill', 'check'],
      ['menú', 'menu'],
      ['plato', 'dish / plate'],
      ['mesero', 'waiter', 'server'],
      ['restaurante', 'restaurant'],
      ['delicioso', 'delicious'],
    ], [
      ['Una mesa para dos, por favor.', 'A table for two, please.', 'A table for two people, please.'],
      ['La cuenta, por favor.', 'The bill, please.', 'The check, please.'],
      ['¿Me da el menú?', 'Can you give me the menu?', 'Could you give me the menu?', 'Can I have the menu?'],
      ['El pescado está delicioso.', 'The fish is delicious.', 'The fish tastes delicious.', 'The fish is tasty.'],
      ['¿Qué desea?', 'What would you like?', 'What do you want?'],
      ['El plato del día es arroz con pollo.', 'The dish of the day is rice with chicken.', 'The dish of the day is chicken with rice.', "Today's special is rice with chicken."],
    ]),
  ], { title: 'En el café', lines: [
    ['Mesero', 'Buenos días. ¿Qué desea?', 'Good morning. What would you like?'],
    ['Julia', 'Un café con leche, por favor.', 'A coffee with milk, please.'],
    ['Mesero', '¿Y para comer?', 'And to eat?'],
    ['Julia', 'Un pan con queso. ¿Cuánto es?', 'Bread with cheese. How much is it?'],
    ['Mesero', 'Cinco dólares. ¡Buen provecho!', 'Five dollars. Enjoy your meal!'],
  ], q: [['What does Julia drink?', ['Coffee with milk', 'Orange juice', 'Tea']], ['How much does it cost?', ['Five dollars', 'Two dollars', 'Ten dollars']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>Numbers</h3>
    <p>From 16 to 29 numbers are one word: <b>dieciséis, veintidós</b>. From 31 use <b>y</b>: <b>treinta y uno, cuarenta y cinco</b>.</p>
    <h3>Un, una</h3>
    <p><b>Uno</b> becomes <b>un</b> before a masculine noun and <b>una</b> before a feminine one: <b>un día, una semana</b>.</p>
    <h3>On Monday</h3>
    <p>Use <b>el</b> for one day and <b>los</b> for every week: <b>el lunes</b> = on Monday, <b>los lunes</b> = on Mondays. Days and months have no capital letter.</p>`, [
    L('Numbers', [
      ['uno', 'one'],
      ['dos', 'two'],
      ['tres', 'three'],
      ['cuatro', 'four'],
      ['cinco', 'five'],
      ['diez', 'ten'],
    ], [
      ['Tengo tres hermanas.', 'I have three sisters.', 'I have got three sisters.'],
      ['Dos cafés, por favor.', 'Two coffees, please.'],
      ['Hay cinco manzanas.', 'There are five apples.'],
      ['Mi hijo tiene cuatro años.', 'My son is four years old.', 'My son is four.'],
      ['Diez huevos, por favor.', 'Ten eggs, please.'],
    ]),
    L('Days', [
      ['hoy', 'today'],
      ['mañana', 'tomorrow / morning'],
      ['lunes', 'Monday'],
      ['viernes', 'Friday'],
      ['sábado', 'Saturday'],
      ['domingo', 'Sunday'],
      ['semana', 'week'],
    ], [
      ['Hoy es lunes.', 'Today is Monday.', 'It is Monday today.'],
      ['Mañana es sábado.', 'Tomorrow is Saturday.', 'It is Saturday tomorrow.'],
      ['El domingo como con mi familia.', 'On Sunday I eat with my family.', 'On Sunday I am eating with my family.', '=Como con mi familia el domingo.'],
      ['¿Qué día es hoy?', 'What day is it today?', 'What day is today?'],
      ['Trabajo de lunes a viernes.', 'I work from Monday to Friday.', 'I work Monday to Friday.'],
    ]),
    L('Up to 100', [
      ['veinte', 'twenty'],
      ['treinta', 'thirty'],
      ['cincuenta', 'fifty'],
      ['cien', 'one hundred', 'a hundred', '100'],
      ['dólar', 'dollar'],
      ['hora', 'hour / time'],
      ['minuto', 'minute'],
    ], [
      ['Son cincuenta dólares.', 'It is fifty dollars.', 'That is fifty dollars.', 'That will be fifty dollars.'],
      ['Mi padre tiene cincuenta y dos años.', 'My father is fifty-two years old.', 'My father is fifty-two.'],
      ['Una hora tiene sesenta minutos.', 'An hour has sixty minutes.', 'One hour has sixty minutes.'],
      ['¿Qué hora es?', 'What time is it?', 'What is the time?'],
      ['Cuesta treinta dólares.', 'It costs thirty dollars.', 'It is thirty dollars.', 'The price is thirty dollars.'],
      ['Hay cien personas aquí.', 'There are one hundred people here.', 'There are a hundred people here.'],
    ]),
  ], { title: 'Una cita', lines: [
    ['Carla', '¿Qué día es hoy?', 'What day is it today?'],
    ['Hugo', 'Hoy es viernes.', 'Today is Friday.'],
    ['Carla', '¿Comemos mañana en el restaurante?', 'Shall we eat at the restaurant tomorrow?'],
    ['Hugo', 'Sí, ¿a qué hora?', 'Yes, at what time?'],
    ['Carla', 'A las dos.', 'At two.'],
    ['Hugo', 'Perfecto. ¡Hasta mañana!', 'Perfect. See you tomorrow!'],
  ], q: [['What day is tomorrow?', ['Saturday', 'Friday', 'Sunday']], ['When will they eat?', ['At two', 'At ten', 'At five']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>Estar for places</h3>
    <p>To say where something is, use <b>estar</b>: <b>estoy, estás, está, estamos, están</b>. <b>El banco está aquí.</b> Use <b>ser</b> for what something is.</p>
    <h3>Hay</h3>
    <p><b>Hay</b> means both “there is” and “there are”: <b>Hay un parque. Hay dos hoteles.</b></p>
    <h3>Al and del</h3>
    <p><b>a + el = al</b> and <b>de + el = del</b>: <b>Voy al banco. Está al lado del hotel.</b></p>`, [
    L('In the city', [
      ['calle', 'street'],
      ['banco', 'bank'],
      ['hotel', 'hotel'],
      ['parque', 'park'],
      ['tienda', 'shop', 'store'],
      ['escuela', 'school'],
      ['baño', 'bathroom', 'toilet', 'restroom'],
    ], [
      ['¿Dónde está el baño?', 'Where is the bathroom?', 'Where is the toilet?', 'Where is the restroom?'],
      ['Hay un parque en mi calle.', 'There is a park on my street.', 'There is a park in my street.'],
      ['El banco está cerca.', 'The bank is nearby.', 'The bank is near.', 'The bank is close.'],
      ['La escuela está lejos.', 'The school is far.', 'The school is far away.'],
      ['El hotel está al lado de la tienda.', 'The hotel is next to the shop.', 'The hotel is next to the store.'],
    ]),
    L('Directions', [
      ['izquierda', 'left'],
      ['derecha', 'right (side)', 'right'],
      ['derecho', 'straight ahead', 'straight on', 'straight'],
      ['esquina', 'corner'],
      ['cerca', 'near', 'nearby', 'close'],
      ['lejos', 'far', 'far away'],
    ], [
      ['Gire a la izquierda.', 'Turn left.', 'Turn to the left.'],
      ['Está a la derecha.', 'It is on the right.', 'It is to the right.', 'It is on the right side.'],
      ['Siga derecho.', 'Go straight ahead.', 'Go straight on.', 'Keep going straight.', 'Go straight.', 'Continue straight.'],
      ['El hotel está en la esquina.', 'The hotel is on the corner.', 'The hotel is at the corner.'],
      ['¿Está lejos de aquí?', 'Is it far from here?'],
    ]),
    L('Transport', [
      ['autobús', 'bus'],
      ['tren', 'train'],
      ['carro', 'car'],
      ['metro', 'subway', 'metro', 'underground'],
      ['avión', 'plane', 'airplane'],
      ['boleto', 'ticket'],
      ['a pie', 'on foot'],
    ], [
      ['Voy en autobús.', 'I go by bus.', 'I am going by bus.'],
      ['El tren sale a las diez.', 'The train leaves at ten.', 'The train departs at ten.', 'The train leaves at ten o’clock.'],
      ['Vamos a la escuela a pie.', 'We go to school on foot.', 'We walk to school.', 'We are going to school on foot.'],
      ['Un boleto para Lima, por favor.', 'A ticket to Lima, please.', 'One ticket to Lima, please.'],
      ['Mi carro es viejo.', 'My car is old.', 'I have an old car.'],
      ['¿Dónde está la estación de metro?', 'Where is the subway station?', 'Where is the metro station?'],
    ]),
  ], { title: '¿Dónde está el museo?', lines: [
    ['Turista', 'Perdón, ¿dónde está el museo?', 'Excuse me, where is the museum?'],
    ['Señora', 'Siga derecho y gire a la izquierda.', 'Go straight ahead and turn left.'],
    ['Turista', '¿Está lejos?', 'Is it far?'],
    ['Señora', 'No, está a diez minutos a pie.', 'No, it is ten minutes on foot.'],
    ['Turista', '¡Muchas gracias!', 'Thank you very much!'],
    ['Señora', 'De nada.', 'You are welcome.'],
  ], q: [['What is the tourist looking for?', ['The museum', 'The bank', 'The hotel']], ['How far is it?', ['Ten minutes on foot', 'Ten minutes by bus', 'Two hours']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>Three verb groups</h3>
    <p>Verbs end in <b>-ar, -er</b> or <b>-ir</b>. <b>Hablar: hablo, hablas, habla, hablamos, hablan. Comer: como, comes, come, comemos, comen. Vivir: vivo, vives, vive, vivimos, viven.</b></p>
    <h3>One present tense</h3>
    <p><b>Hablo</b> means both “I speak” and “I am speaking”.</p>
    <h3>The personal a</h3>
    <p>Put <b>a</b> before a person who is the object: <b>Llamo a mi madre</b> = I call my mother.</p>`, [
    L('Activities', [
      ['leer', 'to read'],
      ['escribir', 'to write'],
      ['escuchar', 'to listen'],
      ['dormir', 'to sleep'],
      ['comprar', 'to buy'],
      ['llamar', 'to call'],
      ['música', 'music'],
    ], [
      ['Leo un libro.', 'I am reading a book.', 'I read a book.'],
      ['Escucho música en casa.', 'I listen to music at home.', 'I am listening to music at home.'],
      ['Llamo a mi madre los domingos.', 'I call my mother on Sundays.', 'On Sundays I call my mother.', 'I call my mom on Sundays.', 'I phone my mother on Sundays.', '=Los domingos llamo a mi madre.'],
      ['Ella escribe una carta.', 'She is writing a letter.', 'She writes a letter.'],
      ['Compramos pan todos los días.', 'We buy bread every day.', 'Every day we buy bread.'],
      ['El bebé duerme mucho.', 'The baby sleeps a lot.', 'The baby is sleeping a lot.'],
    ]),
    L('Languages', [
      ['hablar', 'to speak', 'to talk'],
      ['español', 'Spanish'],
      ['inglés', 'English'],
      ['idioma', 'language'],
      ['entender', 'to understand'],
      ['un poco', 'a little', 'a bit'],
    ], [
      ['Hablo un poco de español.', 'I speak a little Spanish.', 'I speak a bit of Spanish.'],
      ['¿Hablas inglés?', 'Do you speak English?', 'Can you speak English?'],
      ['No entiendo.', 'I do not understand.', 'I do not get it.'],
      ['Más despacio, por favor.', 'More slowly, please.', 'Slower, please.'],
      ['Aprendo español.', 'I am learning Spanish.', 'I learn Spanish.'],
      ['¿Cómo se dice “dog” en español?', 'How do you say “dog” in Spanish?', 'How does one say “dog” in Spanish?'],
    ]),
    L('Work and study', [
      ['trabajo', 'work / job'],
      ['estudiante', 'student'],
      ['profesor', 'teacher', 'professor'],
      ['médico', 'doctor'],
      ['oficina', 'office'],
      ['universidad', 'university', 'college'],
      ['trabajar', 'to work'],
    ], [
      ['Soy estudiante.', 'I am a student.'],
      ['Mi hermana es médica.', 'My sister is a doctor.', 'My sister is a physician.'],
      ['¿Dónde trabajas?', 'Where do you work?', 'Where are you working?'],
      ['Trabajo en una oficina.', 'I work in an office.', 'I am working in an office.'],
      ['El profesor vive cerca de la universidad.', 'The teacher lives near the university.', 'The professor lives near the university.'],
      ['Me gusta mi trabajo.', 'I like my job.', 'I like my work.'],
    ]),
  ], { title: 'Un nuevo vecino', lines: [
    ['Iván', 'Hola, soy tu vecino. Me llamo Iván.', 'Hi, I am your neighbour. My name is Iván.'],
    ['Claire', 'Mucho gusto. Soy Claire. Hablo un poco de español.', 'Nice to meet you. I am Claire. I speak a little Spanish.'],
    ['Iván', '¡Hablas muy bien! ¿Qué haces?', 'You speak very well! What do you do?'],
    ['Claire', 'Soy profesora de inglés. ¿Y tú?', 'I am an English teacher. And you?'],
    ['Iván', 'Trabajo en un banco.', 'I work in a bank.'],
  ], q: [['What does Claire do?', ['She teaches English', 'She works in a bank', 'She is a doctor']], ['Who is Iván?', ['Her neighbour', 'Her brother', 'Her student']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Colours agree</h3>
    <p>Colours come after the noun and agree with it: <b>una camisa roja, unos zapatos negros</b>. <b>Verde, azul</b> and <b>gris</b> only change in the plural.</p>
    <h3>This and that</h3>
    <p><b>este / esta</b> = this, <b>estos / estas</b> = these, <b>ese / esa</b> = that, <b>esos / esas</b> = those.</p>
    <h3>How much?</h3>
    <p><b>¿Cuánto cuesta?</b> for one thing, <b>¿Cuánto cuestan?</b> for several.</p>`, [
    L('Colours', [
      ['rojo', 'red'],
      ['azul', 'blue'],
      ['verde', 'green'],
      ['amarillo', 'yellow'],
      ['blanco', 'white'],
      ['negro', 'black'],
      ['color', 'colour', 'color'],
    ], [
      ['Mi color favorito es el azul.', 'My favourite colour is blue.', 'My favorite color is blue.', 'Blue is my favourite colour.'],
      ['El carro es rojo.', 'The car is red.'],
      ['Tengo un gato negro.', 'I have a black cat.', 'I have got a black cat.'],
      ['La casa es blanca.', 'The house is white.'],
      ['¿De qué color es?', 'What colour is it?', 'What color is it?'],
      ['Las hojas son verdes.', 'The leaves are green.'],
    ]),
    L('Clothes', [
      ['camisa', 'shirt'],
      ['pantalones', 'trousers', 'pants'],
      ['zapatos', 'shoes'],
      ['vestido', 'dress'],
      ['abrigo', 'coat'],
      ['sombrero', 'hat'],
    ], [
      ['Busco un abrigo.', 'I am looking for a coat.', 'I am searching for a coat.', 'I am looking for an overcoat.'],
      ['Esta camisa es muy grande.', 'This shirt is very big.', 'This shirt is very large.'],
      ['Me gustan estos zapatos.', 'I like these shoes.'],
      ['Ella lleva un vestido rojo.', 'She is wearing a red dress.', 'She wears a red dress.'],
      ['Quiero comprar unos pantalones negros.', 'I want to buy black trousers.', 'I want to buy black pants.', 'I want to buy some black pants.', 'I want to buy some black trousers.'],
    ]),
    L('Prices', [
      ['precio', 'price'],
      ['caro', 'expensive'],
      ['barato', 'cheap', 'inexpensive'],
      ['tarjeta', 'card'],
      ['efectivo', 'cash'],
      ['pagar', 'to pay'],
      ['talla', 'size (clothes)', 'size'],
    ], [
      ['¿Cuánto cuesta?', 'How much does it cost?', 'How much is it?'],
      ['Es demasiado caro.', 'It is too expensive.', 'That is too expensive.', 'It costs too much.'],
      ['¿Puedo pagar con tarjeta?', 'Can I pay by card?', 'Can I pay with a card?', 'Can I pay with card?'],
      ['Pago en efectivo.', 'I pay in cash.', 'I am paying in cash.', 'I pay cash.', 'I am paying cash.'],
      ['¿Tiene una talla más grande?', 'Do you have a bigger size?', 'Do you have a larger size?'],
      ['Estos zapatos son baratos.', 'These shoes are cheap.', 'These shoes are inexpensive.'],
    ]),
  ], { title: 'En la tienda', lines: [
    ['Vendedora', 'Buenas tardes. ¿Busca algo?', 'Good afternoon. Are you looking for something?'],
    ['Andrés', 'Sí, busco una camisa azul.', 'Yes, I am looking for a blue shirt.'],
    ['Vendedora', 'Esta es muy bonita.', 'This one is very pretty.'],
    ['Andrés', '¿Cuánto cuesta?', 'How much does it cost?'],
    ['Vendedora', 'Veinte dólares.', 'Twenty dollars.'],
    ['Andrés', 'Es barata. La compro.', 'It is cheap. I will buy it.'],
  ], q: [['What does Andrés buy?', ['A blue shirt', 'A red coat', 'Black shoes']], ['How much does it cost?', ['Twenty dollars', 'Thirty dollars', 'Fifty dollars']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>Reflexive verbs</h3>
    <p>Many routine verbs take <b>me, te, se, nos</b>: <b>me levanto</b> (I get up), <b>te duchas</b> (you shower), <b>se acuesta</b> (he goes to bed).</p>
    <h3>Telling the time</h3>
    <p><b>Es la una</b>, but <b>son las dos, son las tres</b>. <b>Son las dos y media</b> = 2:30, <b>y cuarto</b> = quarter past, <b>menos cuarto</b> = quarter to.</p>
    <h3>At what time</h3>
    <p><b>¿A qué hora…?</b> gets the answer <b>a las ocho</b>. Add <b>de la mañana, de la tarde, de la noche</b> for a.m. and p.m.</p>`, [
    L('At home', [
      ['casa', 'house / home'],
      ['cocina', 'kitchen'],
      ['dormitorio', 'bedroom'],
      ['cama', 'bed'],
      ['puerta', 'door'],
      ['ventana', 'window'],
      ['silla', 'chair'],
    ], [
      ['La cocina es pequeña.', 'The kitchen is small.', 'The kitchen is little.'],
      ['Hay dos sillas en la cocina.', 'There are two chairs in the kitchen.', '=En la cocina hay dos sillas.'],
      ['El gato está en la cama.', 'The cat is on the bed.', 'The cat is in the bed.', 'The cat is in bed.'],
      ['Abre la ventana, por favor.', 'Open the window, please.', 'Please open the window.'],
      ['La casa tiene tres dormitorios.', 'The house has three bedrooms.', 'The house has got three bedrooms.', 'There are three bedrooms in the house.'],
      ['Cierro la puerta.', 'I close the door.', 'I am closing the door.'],
    ]),
    L('My day', [
      ['levantarse', 'to get up'],
      ['ducharse', 'to have a shower', 'to take a shower', 'to shower'],
      ['desayunar', 'to have breakfast', 'to eat breakfast'],
      ['cenar', 'to have dinner', 'to eat dinner'],
      ['acostarse', 'to go to bed'],
      ['siempre', 'always'],
      ['tarde', 'late / afternoon'],
    ], [
      ['Me levanto a las siete.', 'I get up at seven.', 'I get up at seven o’clock.'],
      ['Desayuno con mis hijos.', 'I have breakfast with my children.', 'I eat breakfast with my children.'],
      ['Él se ducha por la mañana.', 'He showers in the morning.', 'He has a shower in the morning.', 'He takes a shower in the morning.'],
      ['Cenamos a las ocho.', 'We have dinner at eight.', 'We eat dinner at eight.'],
      ['Siempre me acuesto tarde.', 'I always go to bed late.', 'I always go to sleep late.'],
      ['¿A qué hora te levantas?', 'What time do you get up?', 'At what time do you get up?', 'When do you get up?'],
    ]),
    L('Telling the time', [
      ['media', 'half'],
      ['cuarto', 'quarter / room'],
      ['noche', 'night'],
      ['ahora', 'now'],
      ['temprano', 'early'],
      ['en punto', "o'clock exactly", 'exactly', 'sharp', 'on the dot'],
      ['mediodía', 'noon', 'midday'],
    ], [
      ['Son las tres y media.', 'It is half past three.', 'It is three thirty.'],
      ['Es la una.', "It is one o'clock.", 'It is one.'],
      ['Son las seis y cuarto.', 'It is a quarter past six.', 'It is quarter past six.', 'It is six fifteen.'],
      ['La tienda abre a las nueve en punto.', "The shop opens at nine o'clock exactly.", 'The store opens at nine sharp.', 'The shop opens at nine on the dot.', "The shop opens at exactly nine o'clock."],
      ['Como al mediodía.', 'I eat at noon.', 'I eat at midday.', 'I have lunch at noon.'],
      ['Ahora son las diez de la noche.', 'It is now ten at night.', 'Now it is ten at night.', 'It is ten at night now.', 'It is now ten p.m.'],
    ]),
  ], { title: 'Una mañana difícil', lines: [
    ['Mamá', '¡Tomás, son las ocho menos cuarto!', 'Tomás, it is a quarter to eight!'],
    ['Tomás', 'No, mamá. Quiero dormir.', 'No, Mom. I want to sleep.'],
    ['Mamá', 'La escuela empieza a las ocho y media.', 'School starts at half past eight.'],
    ['Tomás', '¡Ay! ¿Dónde están mis zapatos?', 'Oh! Where are my shoes?'],
    ['Mamá', 'Están debajo de la cama.', 'They are under the bed.'],
    ['Tomás', 'Gracias, mamá. Mañana me levanto temprano.', 'Thanks, Mom. Tomorrow I will get up early.'],
  ], q: [['When does school start?', ['At half past eight', 'At a quarter to eight', 'At nine']], ['Where are his shoes?', ['Under the bed', 'In the kitchen', 'By the door']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>Weather with hacer</h3>
    <p>Many weather phrases use <b>hace</b>: <b>hace frío, hace calor, hace sol</b>. But: <b>llueve</b> (it is raining) and <b>nieva</b> (it is snowing).</p>
    <h3>I am hot, I am cold</h3>
    <p>People “have” heat and cold: <b>Tengo frío</b> = I am cold.</p>
    <h3>Playing</h3>
    <p><b>Jugar a</b> is for sports and games (<b>juego al fútbol</b>); <b>tocar</b> is for instruments (<b>toco la guitarra</b>).</p>`, [
    L('Weather', [
      ['sol', 'sun'],
      ['lluvia', 'rain'],
      ['nieve', 'snow'],
      ['viento', 'wind'],
      ['calor', 'heat'],
      ['frío', 'cold'],
      ['tiempo', 'weather / time'],
    ], [
      ['¿Qué tiempo hace?', 'What is the weather like?', 'How is the weather?'],
      ['Hace mucho calor.', 'It is very hot.', 'It is really hot.'],
      ['Hoy hace sol.', 'It is sunny today.', 'Today it is sunny.'],
      ['Llueve mucho aquí.', 'It rains a lot here.', 'It rains much here.', 'Here it rains a lot.', '=Aquí llueve mucho.'],
      ['Tengo frío.', 'I am cold.', 'I feel cold.'],
      ['Hace viento y nieva.', 'It is windy and snowing.', 'It is windy and it is snowing.'],
    ]),
    L('Seasons', [
      ['primavera', 'spring'],
      ['verano', 'summer'],
      ['otoño', 'autumn', 'fall'],
      ['invierno', 'winter'],
      ['mes', 'month'],
      ['playa', 'beach'],
    ], [
      ['En verano vamos a la playa.', 'In summer we go to the beach.', 'In the summer we go to the beach.', '=Vamos a la playa en verano.'],
      ['En invierno hace frío.', 'In winter it is cold.', 'It is cold in winter.', '=Hace frío en invierno.'],
      ['Me gusta la primavera.', 'I like spring.', 'I like the spring.', 'I like springtime.'],
      ['Enero es un mes frío.', 'January is a cold month.'],
      ['En otoño llueve.', 'In autumn it rains.', 'It rains in autumn.', 'In fall it rains.', 'It rains in the fall.', '=Llueve en otoño.'],
    ]),
    L('Hobbies', [
      ['fútbol', 'soccer', 'football'],
      ['guitarra', 'guitar'],
      ['nadar', 'to swim'],
      ['bailar', 'to dance'],
      ['cocinar', 'to cook'],
      ['cine', 'cinema', 'movies', 'movie theater'],
      ['jugar', 'to play (games)', 'to play'],
    ], [
      ['Juego al fútbol los sábados.', 'I play soccer on Saturdays.', 'I play football on Saturdays.', '=Los sábados juego al fútbol.'],
      ['Ella toca la guitarra.', 'She plays the guitar.', 'She is playing the guitar.'],
      ['¿Te gusta bailar?', 'Do you like to dance?', 'Do you like dancing?'],
      ['Mi padre cocina muy bien.', 'My father cooks very well.', 'My father cooks really well.', 'My dad cooks very well.'],
      ['Vamos al cine esta noche.', 'We are going to the cinema tonight.', 'We are going to the movies tonight.', "Let's go to the movies tonight."],
      ['No sé nadar.', 'I cannot swim.', 'I do not know how to swim.'],
    ]),
  ], { title: 'Planes de domingo', lines: [
    ['Paula', '¿Qué tiempo hace?', 'What is the weather like?'],
    ['Diego', 'Llueve y hace frío.', 'It is raining and it is cold.'],
    ['Paula', '¡Qué pena! No podemos ir a la playa.', 'What a pity! We cannot go to the beach.'],
    ['Diego', '¿Vamos al cine?', 'Shall we go to the cinema?'],
    ['Paula', '¡Buena idea! Y después cocinamos en casa.', 'Good idea! And afterwards we will cook at home.'],
  ], q: [["Why don't they go to the beach?", ['It is raining', 'It is too hot', 'It is too far']], ['What will they do first?', ['Go to the cinema', 'Cook at home', 'Play soccer']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The simple past</h3>
    <p>For finished actions use the <b>pretérito</b>: <b>hablé, hablaste, habló, hablamos, hablaron</b>; <b>comí, comiste, comió, comimos, comieron</b>. The accent matters: <b>hablo</b> = I speak, <b>habló</b> = he spoke.</p>
    <h3>Went and was</h3>
    <p><b>Ir</b> and <b>ser</b> share the same past: <b>fui, fuiste, fue, fuimos, fueron</b>. <b>Fui a Perú</b> = I went to Peru.</p>
    <h3>Going to</h3>
    <p><b>Ir a</b> + verb: <b>Voy a viajar</b> = I am going to travel. <b>voy, vas, va, vamos, van</b>.</p>`, [
    L('Yesterday', [
      ['ayer', 'yesterday'],
      ['película', 'film', 'movie'],
      ['visitar', 'to visit'],
      ['ver', 'to see', 'to watch'],
      ['última', 'last (f.)', 'last'],
      ['pasada', 'past, last (f.)', 'last', 'past'],
    ], [
      ['Ayer trabajé mucho.', 'Yesterday I worked a lot.', 'I worked a lot yesterday.', '=Trabajé mucho ayer.'],
      ['Comimos en un restaurante.', 'We ate in a restaurant.', 'We ate at a restaurant.'],
      ['Vi una película muy buena.', 'I saw a very good film.', 'I saw a very good movie.', 'I watched a very good movie.', 'I watched a very good film.'],
      ['¿Qué hiciste ayer?', 'What did you do yesterday?'],
      ['Ella visitó a su abuela.', 'She visited her grandmother.', 'She visited her grandma.'],
      ['La semana pasada fui al médico.', 'Last week I went to the doctor.', 'I went to the doctor last week.', '=Fui al médico la semana pasada.'],
    ]),
    L('Plans', [
      ['próximo', 'next'],
      ['viajar', 'to travel'],
      ['descansar', 'to rest', 'to relax'],
      ['fin de semana', 'weekend'],
      ['plan', 'plan'],
      ['fiesta', 'party'],
    ], [
      ['Mañana voy a descansar.', 'Tomorrow I am going to rest.', 'I am going to rest tomorrow.', '=Voy a descansar mañana.'],
      ['¿Qué vas a hacer este fin de semana?', 'What are you going to do this weekend?', 'What will you do this weekend?', 'What are you doing this weekend?'],
      ['Vamos a hacer una fiesta.', 'We are going to have a party.', 'We are going to throw a party.', 'We will have a party.'],
      ['El próximo año voy a viajar a Chile.', 'Next year I am going to travel to Chile.', 'I am going to travel to Chile next year.'],
      ['Ellos van a comprar una casa.', 'They are going to buy a house.', 'They will buy a house.'],
    ]),
    L('Travel', [
      ['viaje', 'trip', 'journey'],
      ['maleta', 'suitcase'],
      ['pasaporte', 'passport'],
      ['aeropuerto', 'airport'],
      ['mar', 'sea'],
      ['montaña', 'mountain'],
      ['foto', 'photo', 'picture'],
    ], [
      ['El viaje fue largo.', 'The trip was long.', 'The journey was long.'],
      ['¿Dónde está mi pasaporte?', 'Where is my passport?'],
      ['Fuimos a la montaña.', 'We went to the mountains.', 'We went to the mountain.'],
      ['Tomé muchas fotos.', 'I took a lot of photos.', 'I took many photos.', 'I took a lot of pictures.'],
      ['Voy al aeropuerto en taxi.', 'I am going to the airport by taxi.', 'I go to the airport by taxi.'],
      ['Mi maleta es roja.', 'My suitcase is red.', 'My bag is red.'],
    ]),
  ], { title: 'Después de las vacaciones', lines: [
    ['Camila', '¿Adónde fuiste en las vacaciones?', 'Where did you go on holiday?'],
    ['Nicolás', 'Fui a Perú. Visité Cusco.', 'I went to Peru. I visited Cusco.'],
    ['Camila', '¡Genial! ¿Tomaste fotos?', 'Great! Did you take photos?'],
    ['Nicolás', 'Sí, muchas. ¿Y tú?', 'Yes, lots. And you?'],
    ['Camila', 'El próximo año voy a viajar a España.', 'Next year I am going to travel to Spain.'],
  ], q: [['Where did Nicolás go?', ['Peru', 'Spain', 'Chile']], ['What will Camila do next year?', ['Travel to Spain', 'Visit Cusco', 'Stay at home']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'ana': 'Ana (name)', 'daniel': 'Daniel (name)', 'lucía': 'Lucía (name)', 'pablo': 'Pablo (name)', 'luis': 'Luis (name)', 'rosa': 'Rosa (name)',
  'mateo': 'Mateo (name)', 'sofía': 'Sofía (name)', 'coco': 'Coco (name)', 'iván': 'Iván (name)', 'claire': 'Claire (name)', 'tomás': 'Tomás (name)',
  'buenos': 'good (m. pl.)', 'días': 'days', 'señor': 'sir / Mr', 'buenas': 'good (f. pl.)', 'noches': 'nights', 'mamá': 'mom', 'cómo': 'how',
  'estás': '(you) are', 'estoy': '(I) am', 'bien': 'well / fine', 'me': 'me / myself', 'llamo': '(I) call', 'te': 'you / yourself',
  'llamas': '(you) call', 'y': 'and', 'mucho': 'much / a lot', 'gusto': 'pleasure', 'ella': 'she', 'es': '(he, she, it) is', 'él': 'he',
  'somos': '(we) are', 'colombia': 'Colombia', 'una': 'a / one (f.)', 'bonita': 'pretty (f.)', 'mi': 'my', 'se': 'himself / herself / oneself',
  'llama': '(he, she) calls', 'tengo': '(I) have', 'un': 'a / one', 'tienes': '(you) have', 'hermanos': 'brothers / siblings',
  'su': 'his / her / your / their', 'el': 'the (m.)', 'la': 'the (f.) / it', 'tiene': '(he, she) has', 'gatos': 'cats', 'mis': 'my (plural)',
  'amigos': 'friends', 'son': '(they) are', 'perú': 'Peru', 'quién': 'who', 'ese': 'that (m.)', 'no': 'no / not', 'hijos': 'children / sons',
  'cuántos': 'how many', 'muy': 'very', 'alta': 'tall (f.)', 'los': 'the (m. pl.)', 'verdes': 'green (pl.)', 'pero': 'but', 'fuerte': 'strong',
  'esta': 'this (f.)', 'este': 'this (m.)', 'nuestro': 'our', 'qué': 'what / how', 'bonito': 'pretty / cute', 'quiero': '(I) want',
  'por': 'for / by / through', 'favor': 'favour', 'bebo': '(I) drink', 'quieres': '(you) want', 'quisiera': '(I) would like', 'naranja': 'orange',
  'bebe': '(he, she) drinks', 'con': 'with', 'como': '(I) eat / like, as', 'gusta': 'pleases (me gusta = I like)',
  'gustan': 'please (me gustan = I like them)', 'las': 'the (f. pl.)', 'manzanas': 'apples', 'para': 'for / in order to', 'da': '(he, she) gives',
  'está': '(he, she, it) is', 'desea': '(he, she) wishes', 'del': 'of the / from the', 'día': 'day', 'pollo': 'chicken', 'comer': 'to eat',
  'cuánto': 'how much', 'dólares': 'dollars', 'buen': 'good', 'provecho': 'benefit (buen provecho = enjoy your meal)', 'o': 'or', 'en': 'in / on / at',
  'hermanas': 'sisters', 'cafés': 'coffees', 'hay': 'there is / there are', 'huevos': 'eggs', 'familia': 'family', 'a': 'to / at', 'sesenta': 'sixty',
  'minutos': 'minutes', 'cuesta': 'costs', 'personas': 'people', 'aquí': 'here', 'comemos': '(we) eat', 'perfecto': 'perfect', 'hasta': 'until',
  'al': 'to the', 'lado': 'side (al lado de = next to)', 'gire': 'turn (usted)', 'siga': 'continue (usted)', 'voy': '(I) go',
  'sale': '(it) leaves / goes out', 'vamos': "(we) go / let's go", 'pie': 'foot', 'lima': 'Lima', 'estación': 'station', 'perdón': 'excuse me / sorry',
  'museo': 'museum', 'muchas': 'many / lots of (f.)', 'nada': 'nothing (de nada = you are welcome)', 'leo': '(I) read', 'libro': 'book',
  'escucho': '(I) listen', 'domingos': 'Sundays', 'escribe': '(he, she) writes', 'carta': 'letter', 'compramos': '(we) buy', 'todos': 'all / every',
  'bebé': 'baby', 'duerme': '(he, she) sleeps', 'hablo': '(I) speak', 'poco': 'little', 'hablas': '(you) speak', 'entiendo': '(I) understand',
  'más': 'more', 'despacio': 'slowly', 'aprendo': '(I) learn', 'dice': '(he, she) says', 'dog': '(English word)', 'médica': 'doctor (woman)',
  'trabajas': '(you) work', 'vive': '(he, she) lives', 'tu': 'your', 'vecino': 'neighbour', 'haces': '(you) do / make', 'profesora': 'teacher (woman)',
  'favorito': 'favourite', 'blanca': 'white (f.)', 'hojas': 'leaves', 'busco': '(I) look for', 'grande': 'big', 'estos': 'these (m.)',
  'lleva': '(he, she) wears / carries', 'unos': 'some (m.)', 'negros': 'black (m. pl.)', 'demasiado': 'too / too much', 'puedo': '(I) can',
  'pago': '(I) pay', 'baratos': 'cheap (m. pl.)', 'tardes': 'afternoons', 'busca': '(he, she) looks for', 'algo': 'something', 'barata': 'cheap (f.)',
  'compro': '(I) buy', 'pequeña': 'small (f.)', 'sillas': 'chairs', 'abre': 'open! / (he, she, it) opens', 'dormitorios': 'bedrooms',
  'cierro': '(I) close', 'levanto': '(me levanto = I get up)', 'siete': 'seven', 'desayuno': '(I) have breakfast / breakfast',
  'ducha': '(se ducha = he, she showers)', 'cenamos': '(we) have dinner', 'ocho': 'eight', 'acuesto': '(me acuesto = I go to bed)',
  'levantas': '(te levantas = you get up)', 'seis': 'six', 'nueve': 'nine', 'punto': 'point (en punto = exactly)', 'menos': 'less / minus',
  'empieza': '(it) starts', 'ay': 'oh! / ouch!', 'están': '(they) are', 'debajo': 'under (debajo de)', 'hace': '(he, she) does / (weather) it is',
  'llueve': 'it rains', 'nieva': 'it snows', 'enero': 'January', 'juego': '(I) play', 'sábados': 'Saturdays',
  'toca': '(he, she) plays (an instrument)', 'sé': '(I) know', 'pena': 'pity / shame', 'podemos': '(we) can', 'ir': 'to go', 'buena': 'good (f.)',
  'idea': 'idea', 'después': 'afterwards', 'cocinamos': '(we) cook', 'cocina': 'kitchen / (he, she) cooks', 'trabajé': '(I) worked',
  'comimos': '(we) ate', 'vi': '(I) saw', 'hiciste': '(you) did', 'visitó': '(he, she) visited', 'fui': '(I) went / was', 'vas': '(you) go',
  'hacer': 'to do / to make', 'fin': 'end', 'año': 'year', 'chile': 'Chile', 'ellos': 'they', 'van': '(they) go', 'fue': '(it) was / (he, she) went',
  'largo': 'long', 'fuimos': '(we) went', 'tomé': '(I) took', 'fotos': 'photos', 'taxi': 'taxi', 'roja': 'red (f.)', 'adónde': 'where (to)',
  'fuiste': '(you) went', 'vacaciones': 'holidays / vacation', 'visité': '(I) visited', 'cusco': 'Cusco (city in Peru)', 'genial': 'great',
  'tomaste': '(you) took', 'trabajo': '(I) work / job',
});
})();
