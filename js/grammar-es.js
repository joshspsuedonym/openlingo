// OpenLingo grammar for Spanish: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js; loads after it.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
window.OL_GRAMMAR.es = {
  pron: ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'],
  topics: [
    { id: 'gender', t: 'El and la: gender and articles', lv: 'A1',
      body: `<p>Every noun is masculine or feminine. Most nouns in <b>-o</b> are masculine (<b>el libro</b>) and most in <b>-a, -ción, -dad</b> are feminine (<b>la casa, la canción, la ciudad</b>). Learn the exceptions with their article: <b>el día, el mapa, el problema, la mano, la foto</b>.</p>
<table><tr><td></td><td>masculine</td><td>feminine</td></tr><tr><td>the</td><td>el, los</td><td>la, las</td></tr><tr><td>a, some</td><td>un, unos</td><td>una, unas</td></tr></table>
<p>Feminine nouns that begin with a stressed <b>a</b> take <b>el</b> in the singular: <b>el agua fría</b>.</p>`,
      d: [
        ['___ problema es grande.', ['El', 'La', 'Una'], 'The problem is big.'],
        ['Tengo ___ mano fría.', ['la', 'el', 'los'], 'My hand is cold.'],
        ['Es ___ canción muy bonita.', ['una', 'un', 'unos'], 'It is a very pretty song.'],
        ['___ agua está fría.', ['El', 'La', 'Los'], 'The water is cold.'],
        ['Hoy es ___ día perfecto.', ['un', 'una', 'unas'], 'Today is a perfect day.'],
      ] },
    { id: 'adjagree', t: 'Adjectives: agreement and place', lv: 'A1',
      body: `<p>Adjectives match their noun in gender and number and usually follow it: <b>un gato negro, una casa blanca, unos zapatos negros</b>. Adjectives in <b>-e</b> or a consonant only change for the plural: <b>grande, grandes; fácil, fáciles</b>.</p>
<p><b>Bueno, malo</b> and <b>grande</b> shorten before a singular noun: <b>un buen día, un mal día, una gran ciudad</b>.</p>`,
      d: [
        ['Mi hermana es ___.', ['alta', 'alto', 'altos'], 'My sister is tall.'],
        ['Tengo dos gatos ___.', ['negros', 'negro', 'negras'], 'I have two black cats.'],
        ['Es un ___ amigo.', ['buen', 'bueno', 'buena'], 'He is a good friend.'],
        ['Las preguntas son ___.', ['fáciles', 'fácil', 'fácilas'], 'The questions are easy.'],
        ['Lima es una ___ ciudad.', ['gran', 'grande', 'grandes'], 'Lima is a great city.'],
      ] },
    { id: 'serestar', t: 'Ser and estar: two verbs for “to be”', lv: 'A1',
      body: `<p><b>Ser</b> says what something is: identity, origin, job, time. <b>Soy médico. Es de Perú. Son las tres.</b></p>
<p><b>Estar</b> says where it is or how it is now: <b>Estoy en casa. Está cansada.</b></p>
<table><tr><td>ser</td><td>soy, eres, es, somos, sois, son</td></tr><tr><td>estar</td><td>estoy, estás, está, estamos, estáis, están</td></tr></table>
<p>Events use <b>ser</b> for their place: <b>La fiesta es en mi casa.</b></p>`,
      d: [
        ['Mi madre ___ de Colombia.', ['es', 'está', 'estás'], 'My mother is from Colombia.'],
        ['El baño ___ a la derecha.', ['está', 'es', 'son'], 'The bathroom is on the right.'],
        ['Hoy ___ muy cansado.', ['estoy', 'soy', 'es'], 'I am very tired today.'],
        ['___ las cinco.', ['Son', 'Están', 'Está'], 'It is five o\'clock.'],
        ['La fiesta ___ en mi casa.', ['es', 'está', 'son'], 'The party is at my house.'],
      ] },
    { id: 'present', t: 'The present tense', lv: 'A1',
      body: `<p>Drop <b>-ar, -er, -ir</b> and add the ending. The ending shows who, so the pronoun is usually left out.</p>
<table><tr><td></td><td>hablar</td><td>comer</td><td>vivir</td></tr><tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr><tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr><tr><td>él, usted</td><td>habla</td><td>come</td><td>vive</td></tr><tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr><tr><td>ellos, ustedes</td><td>hablan</td><td>comen</td><td>viven</td></tr></table>`,
      d: [
        ['Nosotros ___ en un apartamento.', ['vivimos', 'vivemos', 'viven'], 'We live in an apartment.'],
        ['¿Tú ___ español?', ['hablas', 'habla', 'hablan'], 'Do you speak Spanish?'],
        ['Mis hijos ___ mucha fruta.', ['comen', 'coman', 'comemos'], 'My children eat a lot of fruit.'],
        ['Yo ___ en una oficina.', ['trabajo', 'trabaja', 'trabajas'], 'I work in an office.'],
        ['Ustedes ___ muy bien.', ['escriben', 'escribes', 'escribimos'], 'You all write very well.'],
      ] },
    { id: 'gustar', t: 'Gustar: me gusta, te gustan', lv: 'A1',
      body: `<p><b>Me gusta el café</b> literally says “coffee pleases me”. The thing you like is the subject, so the verb is <b>gusta</b> for one thing or an action and <b>gustan</b> for several.</p>
<table><tr><td>me</td><td>te</td><td>le</td><td>nos</td><td>os</td><td>les</td></tr></table>
<p>Name the person with <b>a</b>: <b>A Marta le gustan los perros.</b> The same pattern works for <b>encantar, doler, interesar, faltar</b>.</p>`,
      d: [
        ['Me ___ los gatos.', ['gustan', 'gusta', 'gusto'], 'I like cats.'],
        ['A mi padre ___ gusta cocinar.', ['le', 'lo', 'se'], 'My father likes to cook.'],
        ['¿Te ___ bailar?', ['gusta', 'gustan', 'gustas'], 'Do you like dancing?'],
        ['Nos ___ la cabeza.', ['duele', 'duelen', 'dolemos'], 'Our heads hurt.'],
        ['A ellos ___ encanta la playa.', ['les', 'los', 'le'], 'They love the beach.'],
      ] },
    { id: 'stemchange', t: 'Stem-changing verbs: quiero, puedo, pido', lv: 'A1',
      body: `<p>In many verbs the stressed vowel changes in every form except <b>nosotros</b> and <b>vosotros</b>.</p>
<table><tr><td>e → ie</td><td>querer: quiero, quieres, quiere, queremos, quieren</td></tr><tr><td>o → ue</td><td>poder: puedo, puedes, puede, podemos, pueden</td></tr><tr><td>e → i</td><td>pedir: pido, pides, pide, pedimos, piden</td></tr></table>
<p><b>Jugar</b> is the only verb with u → ue: <b>juego</b>.</p>`,
      d: [
        ['Yo no ___ dormir.', ['puedo', 'podo', 'puede'], 'I cannot sleep.'],
        ['¿Qué ___ tú?', ['quieres', 'queres', 'quiere'], 'What do you want?'],
        ['Nosotros ___ una pizza.', ['pedimos', 'pidemos', 'pidimos'], 'We order a pizza.'],
        ['Los niños ___ en el parque.', ['juegan', 'jugan', 'juegamos'], 'The children play in the park.'],
        ['La película ___ a las ocho.', ['empieza', 'empeza', 'empiezas'], 'The film starts at eight.'],
      ] },
    { id: 'reflexive', t: 'Reflexive verbs: me levanto', lv: 'A2',
      body: `<p>Daily routines often use a pronoun that matches the subject: <b>me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan</b>.</p>
<p>With an infinitive the pronoun can go before the first verb or on the end: <b>Me voy a duchar = Voy a ducharme.</b> Parts of the body take the article, not “my”: <b>Me lavo las manos.</b></p>`,
      d: [
        ['Yo ___ a las siete.', ['me levanto', 'levanto', 'se levanta'], 'I get up at seven.'],
        ['¿A qué hora ___ ustedes?', ['se acuestan', 'te acuestas', 'nos acostamos'], 'What time do you all go to bed?'],
        ['Tienes que ___ las manos.', ['lavarte', 'lavarse', 'lavarme'], 'You have to wash your hands.'],
        ['Mi hermano ___ Luis.', ['se llama', 'llama', 'me llamo'], 'My brother is called Luis.'],
        ['Nosotros ___ en diez minutos.', ['nos vestimos', 'se visten', 'vestimos'], 'We get dressed in ten minutes.'],
      ] },
    { id: 'objpron', t: 'Object pronouns: lo, la, le, se lo', lv: 'A2',
      body: `<p>Direct objects: <b>me, te, lo / la, nos, os, los / las</b>. Indirect objects: <b>me, te, le, nos, os, les</b>. They go before a conjugated verb: <b>La veo. Le escribo.</b></p>
<p>With both, the indirect one comes first, and <b>le</b> or <b>les</b> becomes <b>se</b> before <b>lo, la, los, las</b>: <b>Se lo doy.</b></p>
<p>They attach to infinitives, gerunds and positive commands: <b>comprarlo, dámelo</b>.</p>`,
      d: [
        ['¿El libro? ___ tengo aquí.', ['Lo', 'La', 'Le'], 'The book? I have it here.'],
        ['¿Las llaves? No ___ encuentro.', ['las', 'los', 'les'], 'The keys? I cannot find them.'],
        ['A Juan ___ escribo mañana.', ['le', 'la', 'los'], 'I will write to Juan tomorrow.'],
        ['¿El regalo? ___ di ayer a mi madre.', ['Se lo', 'Le lo', 'Lo le'], 'The present? I gave it to my mother yesterday.'],
        ['Quiero ___ ahora.', ['comprarlo', 'lo comprar', 'comprar lo'], 'I want to buy it now.'],
      ] },
    { id: 'preterite', t: 'The preterite: hablé, comí, fui', lv: 'A2',
      body: `<p>The preterite tells finished past events.</p>
<table><tr><td>-ar</td><td>hablé, hablaste, habló, hablamos, hablasteis, hablaron</td></tr><tr><td>-er, -ir</td><td>comí, comiste, comió, comimos, comisteis, comieron</td></tr><tr><td>ser, ir</td><td>fui, fuiste, fue, fuimos, fuisteis, fueron</td></tr></table>
<p>Irregular stems share one set of endings without accents: <b>tuve, estuve, pude, puse, hice (hizo), vine, quise, dije (dijeron), traje (trajeron)</b>.</p>`,
      d: [
        ['Ayer ___ con mi jefe.', ['hablé', 'hablo', 'hablaba'], 'Yesterday I spoke with my boss.'],
        ['Ellos ___ al cine el sábado.', ['fueron', 'fuimos', 'van'], 'They went to the cinema on Saturday.'],
        ['¿Qué ___ tú anoche?', ['hiciste', 'haciste', 'hizo'], 'What did you do last night?'],
        ['Mis padres me ___ la verdad.', ['dijeron', 'dijieron', 'decieron'], 'My parents told me the truth.'],
        ['Ana ___ que trabajar.', ['tuvo', 'tenió', 'tuve'], 'Ana had to work.'],
      ] },
    { id: 'imperf', t: 'Imperfect or preterite?', lv: 'A2',
      body: `<p>The imperfect describes the background: habits, scenes, feelings, age and time. <b>-ar: hablaba, hablabas, hablaba, hablábamos, hablaban. -er, -ir: comía, comías, comía, comíamos, comían.</b> Only three verbs are irregular: <b>era, iba, veía</b>.</p>
<p>The preterite moves the story forward: <b>Dormía cuando sonó el teléfono</b> = I was sleeping when the phone rang.</p>`,
      d: [
        ['Cuando era niño, ___ en el campo.', ['vivía', 'viví', 'vivo'], 'When I was a child, I used to live in the countryside.'],
        ['Dormía cuando ___ el teléfono.', ['sonó', 'sonaba', 'suena'], 'I was sleeping when the phone rang.'],
        ['___ las tres de la tarde.', ['Eran', 'Fueron', 'Estaban'], 'It was three in the afternoon.'],
        ['Todos los veranos ___ a la playa.', ['íbamos', 'fuimos', 'iremos'], 'Every summer we used to go to the beach.'],
        ['De repente, ella ___ la puerta.', ['abrió', 'abría', 'abre'], 'Suddenly, she opened the door.'],
      ] },
    { id: 'perfect', t: 'The perfect: he comido', lv: 'A2',
      body: `<p><b>he, has, ha, hemos, habéis, han</b> + participle (<b>-ado, -ido</b>): <b>¿Has estado en Cuba?</b> The participle never changes here, and nothing goes between the two parts.</p>
<p>Irregular participles: <b>hecho, dicho, visto, escrito, abierto, puesto, roto, vuelto, muerto</b>.</p>
<p>In Latin America the preterite is more common for recent events: <b>¿Ya comiste?</b> In much of Spain people say <b>¿Ya has comido?</b></p>`,
      d: [
        ['Nunca ___ en Chile.', ['he estado', 'he estada', 'soy estado'], 'I have never been to Chile.'],
        ['¿Has ___ esta película?', ['visto', 'veído', 'viendo'], 'Have you seen this film?'],
        ['Ellas han ___ una carta.', ['escrito', 'escribido', 'escritas'], 'They have written a letter.'],
        ['Todavía no ___ la tarea.', ['hemos hecho', 'hemos hacido', 'tenemos hacer'], 'We have not done the homework yet.'],
        ['¿Quién ha ___ la ventana?', ['roto', 'rompido', 'rompiendo'], 'Who has broken the window?'],
      ] },
    { id: 'future', t: 'The future: voy a hablar, hablaré', lv: 'A2',
      body: `<p>For plans, say <b>ir a</b> + infinitive: <b>Voy a viajar.</b> The simple future adds endings to the whole infinitive: <b>hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán</b>.</p>
<p>Irregular stems: <b>tendr-, pondr-, vendr-, saldr-, podr-, sabr-, habr-, har-, dir-, querr-</b>.</p>
<p>The simple future also guesses about now: <b>¿Dónde estará?</b> = I wonder where he is.</p>`,
      d: [
        ['Mañana ___ a visitar a Ana.', ['voy', 'vamos', 'va'], 'Tomorrow I am going to visit Ana.'],
        ['El año que viene ___ más tiempo.', ['tendré', 'teneré', 'tuve'], 'Next year I will have more time.'],
        ['Ellos ___ la verdad.', ['dirán', 'decirán', 'dicerán'], 'They will tell the truth.'],
        ['¿Qué hora ___?', ['será', 'estará', 'serán'], 'I wonder what time it is.'],
        ['Nosotros lo ___ juntos.', ['haremos', 'haceremos', 'harán'], 'We will do it together.'],
      ] },
    { id: 'compare', t: 'Comparing: más que, tan como', lv: 'A2',
      body: `<p><b>más … que</b> (more than), <b>menos … que</b> (less than), <b>tan</b> + adjective <b>… como</b>, <b>tanto/a/os/as</b> + noun <b>… como</b> (as much, as many as).</p>
<p>Irregular: <b>mejor, peor, mayor, menor</b>. Before a number, say <b>más de</b>: <b>más de cien personas</b>.</p>
<p>“The most … in”: <b>la ciudad más grande del país</b>.</p>`,
      d: [
        ['Mi casa es más pequeña ___ la tuya.', ['que', 'de', 'como'], 'My house is smaller than yours.'],
        ['Este vino es ___ que el otro.', ['mejor', 'bien', 'mejores'], 'This wine is better than the other.'],
        ['No soy ___ alto como tú.', ['tan', 'tanto', 'más'], 'I am not as tall as you.'],
        ['Vinieron más ___ cien personas.', ['de', 'que', 'como'], 'More than a hundred people came.'],
        ['Es la playa más bonita ___ país.', ['del', 'que el', 'como el'], 'It is the most beautiful beach in the country.'],
      ] },
    { id: 'porpara', t: 'Por and para', lv: 'B1',
      body: `<p><b>Para</b> looks ahead: purpose, destination, deadline, recipient. <b>Es para ti. Salgo para Lima. Es para el lunes. Estudio para aprender.</b></p>
<p><b>Por</b> looks at the cause or the way: reason, exchange, duration, route, “by”. <b>Gracias por todo. Pagué diez dólares por el libro. Caminamos por el parque. Escrito por ella.</b></p>`,
      d: [
        ['Este regalo es ___ ti.', ['para', 'por', 'a'], 'This present is for you.'],
        ['Gracias ___ la cena.', ['por', 'para', 'de'], 'Thank you for the dinner.'],
        ['Pagué mil pesos ___ el boleto.', ['por', 'para', 'en'], 'I paid a thousand pesos for the ticket.'],
        ['Necesito el informe ___ el lunes.', ['para', 'por', 'hasta que'], 'I need the report by Monday.'],
        ['El libro fue escrito ___ una periodista.', ['por', 'para', 'con'], 'The book was written by a journalist.'],
      ] },
    { id: 'commands', t: 'Commands: habla, no hables, hable', lv: 'B1',
      body: `<p>The positive <b>tú</b> command looks like the él form: <b>habla, come, abre</b>. Eight are short: <b>di, haz, ve, pon, sal, sé, ten, ven</b>.</p>
<p><b>Usted, ustedes</b> and every negative command use the subjunctive: <b>hable, hablen, no hables, no comas</b>.</p>
<p>Pronouns follow a positive command and come before a negative one: <b>Dímelo. No me lo digas.</b></p>`,
      d: [
        ['___ la verdad, por favor.', ['Di', 'Dice', 'Dices'], 'Tell the truth, please. (to a friend)'],
        ['No ___ tan rápido.', ['hables', 'habla', 'hablas'], 'Do not talk so fast. (to a friend)'],
        ['Señora, ___ aquí.', ['siéntese', 'siéntate', 'te sientes'], 'Madam, sit down here.'],
        ['Es un secreto: no ___.', ['se lo digas', 'díselo', 'digas se lo'], 'It is a secret: do not tell her.'],
        ['___ aquí ahora mismo.', ['Ven', 'Viene', 'Vienes'], 'Come here right now. (to a friend)'],
      ] },
    { id: 'subjpres', t: 'The present subjunctive: quiero que vengas', lv: 'B1',
      body: `<p>After wishes, feelings, doubt and advice about <b>someone else</b>, the verb after <b>que</b> goes into the subjunctive. Take the yo form, drop <b>-o</b> and swap the vowel: <b>hablar → hable, hables, hable, hablemos, hablen; comer → coma; tener → tenga</b>.</p>
<p>Irregular: <b>sea, esté, vaya, haya, sepa, dé</b>.</p>
<p>With the same subject, use the infinitive: <b>Quiero ir</b>, but <b>Quiero que vayas</b>.</p>`,
      d: [
        ['Quiero que ___ conmigo.', ['vengas', 'vienes', 'venir'], 'I want you to come with me.'],
        ['Espero que ___ bien.', ['estés', 'estás', 'estar'], 'I hope you are well.'],
        ['Quiero ___ a casa.', ['ir', 'que voy', 'vaya'], 'I want to go home.'],
        ['Es importante que ustedes lo ___.', ['sepan', 'saben', 'saber'], 'It is important that you all know it.'],
        ['No creo que ___ verdad.', ['sea', 'es', 'está'], 'I do not think it is true.'],
      ] },
    { id: 'whensubj', t: 'Cuando, para que, antes de que', lv: 'B1',
      body: `<p><b>Cuando, hasta que, en cuanto</b> take the subjunctive when they point to the future, and the indicative for habits and the past: <b>Cuando llegue, te llamo. Cuando llego, siempre te llamo.</b></p>
<p><b>Para que, antes de que, sin que, a menos que</b> always take the subjunctive.</p>`,
      d: [
        ['Cuando ___ a casa, te llamaré.', ['llegue', 'llego', 'llegaré'], 'When I get home, I will call you.'],
        ['Cuando ___ a casa, siempre ceno.', ['llego', 'llegue', 'llegara'], 'When I get home, I always have dinner.'],
        ['Te lo explico para que lo ___.', ['entiendas', 'entiendes', 'entender'], 'I am explaining it so that you understand.'],
        ['Vámonos antes de que ___.', ['llueva', 'llueve', 'lloverá'], 'Let us go before it rains.'],
        ['Esperé hasta que ___ el tren.', ['llegó', 'llegue', 'llegar'], 'I waited until the train arrived.'],
      ] },
    { id: 'conditional', t: 'The conditional and si: si tuviera, iría', lv: 'B1',
      body: `<p>The conditional adds <b>-ía</b> endings to the future stem: <b>hablaría, tendría, haría</b>.</p>
<table><tr><td>possible</td><td>Si tengo tiempo, voy / iré.</td></tr><tr><td>imagined</td><td>Si tuviera tiempo, iría.</td></tr></table>
<p>The past subjunctive comes from the ellos preterite without <b>-ron</b>: <b>tuvieron → tuviera, fueron → fuera</b>. Never put the conditional or the present subjunctive after <b>si</b> = if.</p>`,
      d: [
        ['Si ___ dinero, compraría una casa.', ['tuviera', 'tendría', 'tenga'], 'If I had money, I would buy a house.'],
        ['Si llueve, ___ en casa.', ['nos quedaremos', 'nos quedáramos', 'nos quedemos'], 'If it rains, we will stay at home.'],
        ['Yo en tu lugar ___ con ella.', ['hablaría', 'hablara', 'hable'], 'In your place I would talk to her.'],
        ['¿Qué harías si ___ invisible?', ['fueras', 'serías', 'eres'], 'What would you do if you were invisible?'],
        ['Si ___ tiempo, te ayudo.', ['tengo', 'tenga', 'tendré'], 'If I have time, I will help you.'],
      ] },
    { id: 'pluperfect', t: 'Had done and reported speech', lv: 'B1',
      body: `<p><b>había, habías, había, habíamos, habíais, habían</b> + participle = had done: <b>Cuando llegué, ya se había ido.</b></p>
<p>When you report words in the past, tenses step back:</p>
<table><tr><td>“Estoy cansada.”</td><td>Dijo que estaba cansada.</td></tr><tr><td>“Iré mañana.”</td><td>Dijo que iría al día siguiente.</td></tr><tr><td>“Ya comí.”</td><td>Dijo que ya había comido.</td></tr></table>`,
      d: [
        ['Cuando llegué, el tren ya ___.', ['había salido', 'ha salido', 'haya salido'], 'When I arrived, the train had already left.'],
        ['Me dijo que ___ al día siguiente.', ['vendría', 'vendrá', 'venga'], 'He told me he would come the next day.'],
        ['Dijo que ___ hambre.', ['tenía', 'tenga', 'tener'], 'She said she was hungry.'],
        ['Nunca ___ el mar antes de ese día.', ['habíamos visto', 'hemos visto', 'habíamos vistos'], 'We had never seen the sea before that day.'],
        ['Preguntó ___ había llegado alguien.', ['si', 'que', 'cual'], 'He asked whether anyone had arrived.'],
      ] },
    { id: 'relatives', t: 'Que, quien, lo que, donde', lv: 'B2',
      body: `<p><b>Que</b> joins most clauses, for people and things, and is never left out: <b>el libro que leí</b>. After a preposition use <b>el que, la que, los que, las que</b>, or <b>quien</b> for people: <b>la mujer con la que hablé, la amiga con quien viajo</b>.</p>
<p><b>Lo que</b> = what, the thing that: <b>No entiendo lo que dices.</b></p>`,
      d: [
        ['El libro ___ leí es bueno.', ['que', 'quien', 'lo que'], 'The book I read is good.'],
        ['No entiendo ___ dices.', ['lo que', 'que', 'el que'], 'I do not understand what you are saying.'],
        ['Es la amiga con ___ viajo.', ['quien', 'lo que', 'cual'], 'She is the friend I travel with.'],
        ['La casa en ___ nací ya no existe.', ['la que', 'quien', 'lo que'], 'The house I was born in no longer exists.'],
        ['El pueblo ___ vivo es pequeño.', ['donde', 'quien', 'lo que'], 'The village where I live is small.'],
      ] },
    { id: 'sepassive', t: 'Se: se vende, se me olvidó', lv: 'B2',
      body: `<p><b>Se</b> + verb avoids naming who acts, and the verb agrees with the thing: <b>Se vende casa. Se venden casas. Se habla español.</b></p>
<p>For accidents, add the person affected: <b>Se me cayó el vaso</b> = I dropped the glass (it fell on me, so to speak). <b>Se nos olvidaron las llaves.</b></p>`,
      d: [
        ['Aquí ___ español.', ['se habla', 'se hablan', 'es hablando'], 'Spanish is spoken here.'],
        ['___ apartamentos.', ['Se alquilan', 'Se alquila', 'Son alquilan'], 'Apartments for rent.'],
        ['Se me ___ las llaves.', ['olvidaron', 'olvidó', 'olvidé'], 'I forgot the keys.'],
        ['A Juan se ___ cayó el plato.', ['le', 'lo', 'me'], 'Juan dropped the plate.'],
        ['¿Cómo ___ esta palabra?', ['se escribe', 'se escriben', 'es escribir'], 'How is this word spelled?'],
      ] },
    { id: 'subjpast', t: 'The past subjunctive: quería que vinieras', lv: 'B2',
      body: `<p>When the first verb is in the past or the conditional, the subjunctive after it moves back too:</p>
<table><tr><td>Quiero que vengas.</td><td>Quería que vinieras.</td></tr><tr><td>Es raro que no llame.</td><td>Era raro que no llamara.</td></tr></table>
<p><b>Como si</b> always takes it: <b>Habla como si fuera experto.</b> So does <b>ojalá</b> for unlikely wishes: <b>Ojalá pudiera ir.</b></p>`,
      d: [
        ['Quería que me ___.', ['ayudaras', 'ayudes', 'ayudarías'], 'I wanted you to help me.'],
        ['Habla como si lo ___ todo.', ['supiera', 'sabe', 'sepa'], 'He talks as if he knew everything.'],
        ['Me pidieron que ___ temprano.', ['llegara', 'llegué', 'llegaría'], 'They asked me to arrive early.'],
        ['Ojalá ___ ir contigo, pero no puedo.', ['pudiera', 'puedo', 'podría'], 'I wish I could go with you, but I cannot.'],
        ['Era necesario que todos ___.', ['firmaran', 'firman', 'firmarían'], 'It was necessary for everyone to sign.'],
      ] },
    { id: 'ifpast', t: 'If I had known: si hubiera sabido', lv: 'B2',
      body: `<p>For a past that did not happen: <b>si hubiera</b> + participle, <b>habría</b> + participle.</p>
<p><b>Si hubiera sabido, no habría venido.</b> = If I had known, I would not have come.</p>
<p>If the result is about now, use the simple conditional: <b>Si hubiera estudiado, tendría otro trabajo.</b> Formal shortcut: <b>De haberlo sabido, no habría venido.</b></p>`,
      d: [
        ['Si ___ antes, no habría perdido el tren.', ['hubiera salido', 'habría salido', 'había salido'], 'If I had left earlier, I would not have missed the train.'],
        ['Si me hubieras llamado, te ___.', ['habría ayudado', 'he ayudado', 'haya ayudado'], 'If you had called me, I would have helped you.'],
        ['Si hubiera estudiado, hoy ___ médico.', ['sería', 'fuera', 'sea'], 'If I had studied, I would be a doctor today.'],
        ['De ___ sabido, no habría ido.', ['haberlo', 'hubiera', 'lo haber'], 'Had I known, I would not have gone.'],
        ['Ojalá no lo ___ dicho.', ['hubiera', 'habría', 'había'], 'I wish I had not said it.'],
      ] },
    { id: 'periphrases', t: 'Seguir, llevar, acabar de, volver a', lv: 'B2',
      body: `<p>Spanish packs a lot into verb pairs:</p>
<table><tr><td>seguir + -ndo</td><td>to keep doing</td></tr><tr><td>llevar + time + -ndo</td><td>to have been doing for</td></tr><tr><td>acabar de + inf.</td><td>to have just done</td></tr><tr><td>volver a + inf.</td><td>to do again</td></tr><tr><td>dejar de + inf.</td><td>to stop doing</td></tr><tr><td>soler + inf.</td><td>to usually do</td></tr></table>`,
      d: [
        ['Llevo dos años ___ español.', ['estudiando', 'estudiar', 'estudiado'], 'I have been studying Spanish for two years.'],
        ['Acabo ___ llegar.', ['de', 'a', 'en'], 'I have just arrived.'],
        ['No vuelvas ___ hacerlo.', ['a', 'de', 'por'], 'Do not do it again.'],
        ['Mi padre dejó ___ fumar.', ['de', 'a', 'que'], 'My father stopped smoking.'],
        ['Sigue ___ en el mismo lugar.', ['trabajando', 'trabajar', 'a trabajar'], 'She is still working in the same place.'],
      ] },
    { id: 'concession', t: 'Aunque, por más que, sea como sea', lv: 'C1',
      body: `<p><b>Aunque</b> + indicative gives a fact as new: <b>Aunque es caro, lo compro.</b> With the subjunctive it says the fact does not matter: <b>Aunque sea caro, lo compro</b> = even if it is expensive.</p>
<p><b>Por muy</b> + adjective <b>+ que</b> and <b>por mucho que</b> usually take the subjunctive for “no matter how”. Repeated subjunctives mean “whatever”: <b>digan lo que digan, sea como sea, pase lo que pase</b>.</p>`,
      d: [
        ['Iré aunque ___ mañana.', ['llueva', 'lloviendo', 'llover'], 'I will go even if it rains tomorrow.'],
        ['Por muy difícil que ___, lo haré.', ['sea', 'ser', 'siendo'], 'However difficult it may be, I will do it.'],
        ['Digan lo que ___, no me importa.', ['digan', 'dicen', 'decir'], 'Whatever they say, I do not care.'],
        ['Pase lo que ___, estaré aquí.', ['pase', 'pasa', 'pasará'], 'Whatever happens, I will be here.'],
        ['___ mucho que insistas, no iré.', ['Por', 'Para', 'De'], 'However much you insist, I will not go.'],
      ] },
    { id: 'cuyo', t: 'Cuyo, el cual, lo cual', lv: 'C1',
      body: `<p><b>Cuyo, cuya, cuyos, cuyas</b> = whose. It agrees with the thing owned, not the owner: <b>un autor cuyas novelas admiro</b>.</p>
<p><b>El cual, la cual, los cuales, las cuales</b> replace <b>que</b> in formal writing, mostly after long prepositions: <b>la ventana a través de la cual entró</b>.</p>
<p><b>Lo cual</b> refers to a whole idea: <b>Llegó tarde, lo cual me molestó.</b></p>`,
      d: [
        ['Es un autor ___ novelas admiro.', ['cuyas', 'cuyo', 'quien'], 'He is an author whose novels I admire.'],
        ['Llegó tarde, ___ me molestó.', ['lo cual', 'el cual', 'cuyo'], 'He arrived late, which annoyed me.'],
        ['Es un país ___ economía crece.', ['cuya', 'cuyo', 'que su'], 'It is a country whose economy is growing.'],
        ['Son las razones por ___ renunció.', ['las cuales', 'lo cual', 'cuyas'], 'They are the reasons for which she resigned.'],
        ['Conocí a una mujer ___ hijos viven en Quito.', ['cuyos', 'cuya', 'quienes'], 'I met a woman whose children live in Quito.'],
      ] },
    { id: 'adjplace', t: 'Before or after: un viejo amigo', lv: 'C2',
      body: `<p>Some adjectives change meaning with their place:</p>
<table><tr><td></td><td>before</td><td>after</td></tr><tr><td>viejo</td><td>long-standing</td><td>elderly</td></tr><tr><td>pobre</td><td>unlucky</td><td>without money</td></tr><tr><td>grande</td><td>great (gran)</td><td>big</td></tr><tr><td>mismo</td><td>same</td><td>-self</td></tr><tr><td>único</td><td>only</td><td>unique</td></tr></table>
<p>Other adjectives placed first sound literary and present the quality as natural: <b>la blanca nieve</b>.</p>`,
      d: [
        ['Nos conocemos desde niños: es un ___.', ['viejo amigo', 'amigo viejo', 'amigo de viejo'], 'We have known each other since childhood: he is an old friend.'],
        ['Perdió a su familia: es un ___.', ['pobre hombre', 'hombre pobre', 'pobres hombre'], 'He lost his family: he is an unfortunate man.'],
        ['No tiene hermanos: es ___.', ['hijo único', 'único hijo', 'solo hijo'], 'He has no brothers or sisters: he is an only child.'],
        ['Mide dos metros: es un ___.', ['hombre grande', 'gran hombre', 'grande hombre'], 'He is two metres tall: he is a big man.'],
        ['El presidente ___ abrió la puerta.', ['mismo', 'misma', 'mismos'], 'The president himself opened the door.'],
      ] },
  ],
  verbs: [
    ['ser', 'to be (what)', ['soy', 'eres', 'es', 'somos', 'sois', 'son'], ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron']],
    ['estar', 'to be (where, how)', ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'], ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron']],
    ['tener', 'to have', ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'], ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron']],
    ['ir', 'to go', ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron']],
    ['hacer', 'to do, to make', ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'], ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron']],
    ['hablar', 'to speak', ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'], ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron']],
    ['comer', 'to eat', ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'], ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron']],
    ['vivir', 'to live', ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'], ['viví', 'viviste', 'vivió', 'vivimos', 'vivisteis', 'vivieron']],
    ['poder', 'to be able to', ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'], ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron']],
    ['querer', 'to want', ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'], ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron']],
    ['decir', 'to say', ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'], ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron']],
    ['venir', 'to come', ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'], ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron']],
    ['saber', 'to know', ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'], ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron']],
    ['dar', 'to give', ['doy', 'das', 'da', 'damos', 'dais', 'dan'], ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron']],
    ['ver', 'to see', ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron']],
    ['poner', 'to put', ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'], ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron']],
    ['pedir', 'to ask for', ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'], ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron']],
    ['dormir', 'to sleep', ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'], ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron']],
    ['trabajar', 'to work', ['trabajo', 'trabajas', 'trabaja', 'trabajamos', 'trabajáis', 'trabajan'], ['trabajé', 'trabajaste', 'trabajó', 'trabajamos', 'trabajasteis', 'trabajaron']],
    ['comprar', 'to buy', ['compro', 'compras', 'compra', 'compramos', 'compráis', 'compran'], ['compré', 'compraste', 'compró', 'compramos', 'comprasteis', 'compraron']],
    ['estudiar', 'to study', ['estudio', 'estudias', 'estudia', 'estudiamos', 'estudiáis', 'estudian'], ['estudié', 'estudiaste', 'estudió', 'estudiamos', 'estudiasteis', 'estudiaron']],
    ['llegar', 'to arrive', ['llego', 'llegas', 'llega', 'llegamos', 'llegáis', 'llegan'], ['llegué', 'llegaste', 'llegó', 'llegamos', 'llegasteis', 'llegaron']],
    ['aprender', 'to learn', ['aprendo', 'aprendes', 'aprende', 'aprendemos', 'aprendéis', 'aprenden'], ['aprendí', 'aprendiste', 'aprendió', 'aprendimos', 'aprendisteis', 'aprendieron']],
    ['beber', 'to drink', ['bebo', 'bebes', 'bebe', 'bebemos', 'bebéis', 'beben'], ['bebí', 'bebiste', 'bebió', 'bebimos', 'bebisteis', 'bebieron']],
    ['escribir', 'to write', ['escribo', 'escribes', 'escribe', 'escribimos', 'escribís', 'escriben'], ['escribí', 'escribiste', 'escribió', 'escribimos', 'escribisteis', 'escribieron']],
    ['abrir', 'to open', ['abro', 'abres', 'abre', 'abrimos', 'abrís', 'abren'], ['abrí', 'abriste', 'abrió', 'abrimos', 'abristeis', 'abrieron']],
  ],
};
