// OpenLingo: Spanish course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as es.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.es;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>Looking for something that may not exist</h3>
    <p>After an unknown person or thing, use the subjunctive: <b>Busco un apartamento que tenga balcón</b> (I want one, I have not found it yet). But: <b>Vivo en un apartamento que tiene balcón.</b></p>
    <h3>Forming the subjunctive</h3>
    <p>Take the <b>yo</b> form, drop <b>-o</b> and swap the vowel: <b>tengo → tenga, hablo → hable, vivo → viva</b>.</p>
    <h3>Needs doing</h3>
    <p><b>Hay que</b> + verb: <b>Hay que pintar la pared</b> = the wall needs painting.</p>`, [
    L('Renting', [
      ['alquilar', 'to rent'],
      ['alquiler', 'rent'],
      ['apartamento', 'apartment', 'flat'],
      ['dueño', 'owner / landlord', 'owner', 'landlord'],
      ['inquilino', 'tenant'],
      ['luminoso', 'bright (full of light)', 'bright', 'sunny'],
    ], [
      ['Busco un apartamento que tenga balcón.', 'I am looking for an apartment that has a balcony.', 'I am looking for a flat with a balcony.', 'I am looking for an apartment with a balcony.'],
      ['El alquiler incluye el agua y la luz.', 'The rent includes water and electricity.'],
      ['¿Cuánto es el depósito?', 'How much is the deposit?'],
      ['La sala es amplia y luminosa.', 'The living room is spacious and bright.', 'The living room is large and bright.'],
      ['El dueño quiere un contrato de un año.', 'The landlord wants a one-year contract.', 'The owner wants a one-year contract.', 'The landlord wants a one-year lease.'],
      ['Los inquilinos anteriores se fueron en junio.', 'The previous tenants left in June.'],
    ]),
    L('Problems at home', [
      ['calefacción', 'heating'],
      ['gotera', 'leak (in a roof)', 'leak'],
      ['plomero', 'plumber'],
      ['arreglar', 'to fix / to arrange', 'to fix', 'to repair', 'to arrange'],
      ['pared', 'wall'],
      ['techo', 'ceiling / roof', 'ceiling', 'roof'],
    ], [
      ['La calefacción dejó de funcionar.', 'The heating stopped working.'],
      ['Hay una gotera en el techo del baño.', 'There is a leak in the bathroom ceiling.'],
      ['Hay que llamar al plomero.', 'We have to call the plumber.', 'We need to call the plumber.', 'You have to call the plumber.'],
      ['El dueño prometió arreglarlo cuanto antes.', 'The landlord promised to fix it as soon as possible.', 'The owner promised to fix it as soon as possible.'],
      ['Las paredes son tan finas que se oye todo.', 'The walls are so thin that you can hear everything.'],
    ]),
    L('Moving', [
      ['mudanza', 'move (change of home)', 'move', 'moving'],
      ['caja', 'box'],
      ['mueble', 'piece of furniture', 'furniture'],
      ['vecindario', 'neighbourhood', 'neighborhood'],
      ['empacar', 'to pack'],
      ['acostumbrarse', 'to get used to'],
    ], [
      ['La mudanza es el sábado que viene.', 'The move is next Saturday.'],
      ['Ya empacamos casi todas las cajas.', 'We have already packed almost all the boxes.', 'We already packed almost all the boxes.'],
      ['¿Me ayudas a mover este mueble?', 'Will you help me move this piece of furniture?', 'Can you help me move this piece of furniture?'],
      ['Poco a poco nos acostumbramos al vecindario.', 'Little by little we are getting used to the neighbourhood.', 'We are gradually getting used to the neighborhood.', 'Little by little we are getting used to the neighborhood.'],
      ['Cuando termine la mudanza, haremos una fiesta.', 'When the move is over, we will have a party.', 'When the move is finished, we will have a party.', '=Haremos una fiesta cuando termine la mudanza.'],
    ]),
  ], { title: 'La visita', lines: [
    ['Agente', 'Este es el apartamento. Tiene dos dormitorios y un balcón.', 'This is the apartment. It has two bedrooms and a balcony.'],
    ['Valeria', 'Es muy luminoso. ¿El edificio es tranquilo?', 'It is very bright. Is the building quiet?'],
    ['Agente', 'Sí, aunque las paredes son un poco finas.', 'Yes, although the walls are a little thin.'],
    ['Valeria', '¿Y esa mancha en el techo?', 'And that stain on the ceiling?'],
    ['Agente', 'Hubo una gotera, pero ya la arreglaron.', 'There was a leak, but they have already fixed it.'],
    ['Valeria', 'Me interesa, pero quiero que me lo pongan por escrito.', 'I am interested, but I want that in writing.'],
  ], q: [['What is wrong with the walls?', ['They are thin', 'They are damp', 'They need paint']], ['What does Valeria want in writing?', ['That the leak was fixed', 'The number of bedrooms', 'The name of the neighbours']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>The present perfect</h3>
    <p><b>he, has, ha, hemos, han</b> + <b>-ado / -ido</b>: <b>He aprobado</b> = I have passed. Irregular: <b>hecho, dicho, visto, escrito, puesto, vuelto</b>. Latin America often prefers the simple past: <b>Ya aprobé.</b></p>
    <h3>To keep doing: seguir + -ndo</h3>
    <p><b>Sigo estudiando</b> = I am still studying. <b>Llevo dos años estudiando español</b> = I have been studying Spanish for two years.</p>
    <h3>The more, the more</h3>
    <p><b>Cuanto más practicas, mejor hablas</b> = The more you practise, the better you speak.</p>`, [
    L('Studying', [
      ['asignatura', 'subject (school)', 'subject'],
      ['nota', 'grade / note', 'grade', 'mark', 'note'],
      ['aprobar', 'to pass (an exam) / to approve', 'to pass', 'to approve'],
      ['reprobar', 'to fail (an exam)', 'to fail'],
      ['carrera', 'degree / career / race', 'degree', 'career', 'race'],
      ['tarea', 'homework / task', 'homework', 'task'],
    ], [
      ['He aprobado todas las asignaturas.', 'I have passed all my subjects.', 'I have passed all the subjects.', 'I passed all my subjects.'],
      ['Si repruebas, puedes repetir el examen.', 'If you fail, you can retake the exam.', 'If you fail, you can repeat the exam.'],
      ['Sacó la mejor nota de la clase.', 'She got the best grade in the class.', 'He got the best grade in the class.', 'She got the best mark in the class.'],
      ['¿Qué carrera estudias?', 'What are you majoring in?', 'What degree are you doing?', 'What do you study?', 'What are you studying?'],
      ['Todavía no he hecho la tarea.', 'I have not done my homework yet.', 'I still have not done my homework.', 'I have not done the homework yet.'],
      ['Estudió toda la noche y se quedó dormida en el examen.', 'She studied all night and fell asleep in the exam.', 'She studied all night and fell asleep during the exam.'],
    ]),
    L('Courses', [
      ['inscribirse', 'to enrol / to sign up', 'to enrol', 'to enroll', 'to sign up', 'to register'],
      ['beca', 'scholarship', 'grant'],
      ['gratuito', 'free (of charge)', 'free'],
      ['matrícula', 'tuition fee / registration', 'tuition', 'registration', 'tuition fee'],
      ['plazo', 'deadline / period', 'deadline', 'time limit', 'period'],
      ['título', 'degree certificate / title', 'title', 'degree', 'diploma'],
    ], [
      ['Me inscribí en un curso de fotografía.', 'I signed up for a photography course.', 'I enrolled in a photography course.'],
      ['El plazo termina el viernes.', 'The deadline is Friday.', 'The deadline is on Friday.', 'The deadline ends on Friday.'],
      ['Gracias a la beca, pudo estudiar en el extranjero.', 'Thanks to the scholarship, she was able to study abroad.', 'Thanks to the scholarship, he was able to study abroad.', 'Thanks to the scholarship, he could study abroad.', 'Thanks to the scholarship, she could study abroad.'],
      ['La matrícula es cara, pero el curso vale la pena.', 'The tuition is expensive, but the course is worth it.', 'The tuition fee is expensive, but the course is worth it.'],
      ['La biblioteca ofrece clases gratuitas.', 'The library offers free classes.'],
    ]),
    L('Learning a language', [
      ['practicar', 'to practise', 'to practice'],
      ['pronunciación', 'pronunciation'],
      ['equivocarse', 'to make a mistake / to be wrong', 'to make a mistake', 'to be wrong'],
      ['traducir', 'to translate'],
      ['fluidez', 'fluency'],
      ['memorizar', 'to memorise', 'to memorize'],
    ], [
      ['Llevo dos años estudiando español.', 'I have been studying Spanish for two years.'],
      ['No tengas miedo de equivocarte.', 'Do not be afraid of making mistakes.', 'Do not be afraid to make mistakes.', 'Do not be afraid of being wrong.'],
      ['Cuanto más practicas, mejor hablas.', 'The more you practise, the better you speak.', 'The more you practice, the better you speak.'],
      ['No traduzcas palabra por palabra.', 'Do not translate word for word.'],
      ['Quiero hablar con más fluidez.', 'I want to speak more fluently.'],
    ]),
  ], { title: 'El examen de manejo', lines: [
    ['Bruno', '¡Aprobé el examen de manejo!', 'I passed the driving test!'],
    ['Inés', '¡Felicidades! ¿Era la primera vez?', 'Congratulations! Was it the first time?'],
    ['Bruno', 'La cuarta. Las tres primeras me puse muy nervioso.', 'The fourth. The first three times I got very nervous.'],
    ['Inés', '¿Y qué cambió esta vez?', 'And what changed this time?'],
    ['Bruno', 'Practiqué con mi abuela todos los días. Ella grita más que cualquier examinador.', 'I practised with my grandmother every day. She shouts more than any examiner.'],
    ['Inés', 'Entonces el examen te pareció fácil.', 'Then the test seemed easy to you.'],
  ], q: [['How many times did Bruno take the test?', ['Four', 'One', 'Three']], ['Who helped him practise?', ['His grandmother', 'Inés', 'The examiner']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Formal commands</h3>
    <p>For <b>usted</b> and <b>ustedes</b>, commands use the subjunctive: <b>hable, coma, escriba, venga, diga</b>; plural <b>hablen, coman</b>.</p>
    <h3>I want you to: quiero que</h3>
    <p>When one person wants another to act, use <b>que</b> + subjunctive: <b>Quiero que me devuelvan el dinero.</b></p>
    <h3>It turns out that</h3>
    <p><b>Resulta que</b> introduces a surprise or explanation: <b>Resulta que el paquete estaba vacío.</b></p>`, [
    L('Returning things', [
      ['devolver', 'to return (give back)', 'to return', 'to give back'],
      ['recibo', 'receipt'],
      ['reembolso', 'refund'],
      ['defecto', 'defect / fault', 'defect', 'fault', 'flaw'],
      ['garantía', 'guarantee / warranty', 'guarantee', 'warranty'],
      ['probarse', 'to try on'],
    ], [
      ['Quisiera devolver estos zapatos.', 'I would like to return these shoes.'],
      ['¿Tiene el recibo?', 'Do you have the receipt?'],
      ['La licuadora tiene un defecto.', 'The blender has a defect.', 'The blender is faulty.'],
      ['La garantía dura dos años.', 'The guarantee lasts two years.', 'The warranty lasts two years.'],
      ['Quiero que me devuelvan el dinero.', 'I want my money back.', 'I want you to give me my money back.', 'I want you to refund my money.'],
      ['No me los probé en la tienda.', 'I did not try them on in the shop.', 'I did not try them on in the store.'],
    ]),
    L('Making a complaint', [
      ['queja', 'complaint'],
      ['quejarse', 'to complain'],
      ['gerente', 'manager'],
      ['disculpa', 'apology'],
      ['solución', 'solution'],
      ['servicio', 'service'],
    ], [
      ['Quiero presentar una queja.', 'I want to make a complaint.'],
      ['¿Podría hablar con el gerente?', 'Could I speak to the manager?', 'Could I speak with the manager?', 'Could I talk to the manager?'],
      ['Llevamos una hora esperando.', 'We have been waiting for an hour.'],
      ['El servicio fue pésimo.', 'The service was terrible.', 'The service was awful.'],
      ['Le pedimos disculpas por las molestias.', 'We apologise for the inconvenience.', 'We apologize for the inconvenience.'],
      ['Espero que encuentren una solución.', 'I hope you find a solution.', 'I hope they find a solution.'],
    ]),
    L('Shopping online', [
      ['pedido', 'order (purchase)', 'order'],
      ['envío', 'shipping / delivery', 'shipping', 'delivery', 'shipment'],
      ['oferta', 'offer / sale', 'offer', 'sale', 'special offer'],
      ['cancelar', 'to cancel'],
      ['vacío', 'empty'],
      ['descuento', 'discount'],
    ], [
      ['Mi pedido todavía no ha llegado.', 'My order has not arrived yet.', 'My order still has not arrived.'],
      ['El envío es gratis a partir de treinta dólares.', 'Shipping is free from thirty dollars.', 'Shipping is free over thirty dollars.', 'Delivery is free from thirty dollars.'],
      ['Resulta que el paquete estaba vacío.', 'It turns out that the package was empty.', 'It turns out the package was empty.'],
      ['Me hicieron un descuento del diez por ciento.', 'They gave me a ten percent discount.', 'They gave me a discount of ten percent.'],
      ['Quiero cancelar mi suscripción.', 'I want to cancel my subscription.'],
    ]),
  ], { title: 'Atención al cliente', lines: [
    ['Agente', 'Buenas tardes, ¿en qué puedo ayudarle?', 'Good afternoon, how can I help you?'],
    ['Pilar', 'Pedí una lámpara y me mandaron una tostadora.', 'I ordered a lamp and you sent me a toaster.'],
    ['Agente', 'Lo siento mucho. ¿Me da el número de pedido?', 'I am very sorry. Can you give me the order number?'],
    ['Pilar', 'Sí. Ya llamé tres veces por lo mismo.', 'Yes. I have already called three times about the same thing.'],
    ['Agente', 'Le enviaremos la lámpara mañana, sin costo.', 'We will send you the lamp tomorrow, at no cost.'],
    ['Pilar', '¿Y qué hago con la tostadora?', 'And what do I do with the toaster?'],
    ['Agente', 'Quédesela, con nuestras disculpas.', 'Keep it, with our apologies.'],
  ], q: [['What did Pilar order?', ['A lamp', 'A toaster', 'A blender']], ['What happens to the toaster?', ['She keeps it', 'She sends it back', 'She pays for it']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Emotion + subjunctive</h3>
    <p>After feelings about someone else's action use the subjunctive: <b>Me alegro de que estés aquí. Siento que no puedas venir.</b></p>
    <h3>Each other</h3>
    <p>Plural reflexives can mean “each other”: <b>Se quieren</b> = they love each other. <b>Nos vemos</b> = see you.</p>
    <h3>Quedar</h3>
    <p><b>Quedamos en vernos a las ocho</b> = we agreed to meet at eight. <b>Quedar bien con alguien</b> = to make a good impression on someone.</p>`, [
    L('Invitations', [
      ['invitar', 'to invite'],
      ['aceptar', 'to accept'],
      ['rechazar', 'to refuse / to reject', 'to refuse', 'to reject', 'to turn down'],
      ['regalo', 'present / gift', 'present', 'gift'],
      ['cumpleaños', 'birthday'],
      ['celebrar', 'to celebrate'],
    ], [
      ['¿Quieres venir a mi cumpleaños?', 'Do you want to come to my birthday?', 'Do you want to come to my birthday party?', 'Would you like to come to my birthday?'],
      ['Nos invitaron a cenar en su casa.', 'They invited us to dinner at their house.', 'They invited us to have dinner at their house.', 'They invited us to dinner at their place.'],
      ['Siento que no puedas venir.', 'I am sorry you cannot come.', 'I am sorry that you cannot come.'],
      ['Quedamos en vernos a las ocho.', 'We agreed to meet at eight.'],
      ['No hace falta que traigas nada.', 'You do not need to bring anything.', 'There is no need to bring anything.'],
    ]),
    L('Arguments and apologies', [
      ['discutir', 'to argue / to discuss', 'to argue', 'to discuss'],
      ['pelea', 'fight / quarrel', 'fight', 'quarrel', 'argument'],
      ['perdonar', 'to forgive'],
      ['confiar', 'to trust'],
      ['mentira', 'lie (untruth)', 'lie'],
      ['culpa', 'fault / guilt', 'fault', 'blame', 'guilt'],
    ], [
      ['Discutimos por una tontería.', 'We argued over something silly.', 'We argued about something silly.', 'We argued over nothing.'],
      ['No fue culpa tuya.', 'It was not your fault.'],
      ['Perdóname, no quería ofenderte.', 'Forgive me, I did not mean to offend you.', 'I am sorry, I did not mean to offend you.'],
      ['Ya no confío en él.', 'I do not trust him anymore.', 'I no longer trust him.'],
      ['Me molesta que me digan mentiras.', 'It bothers me when people lie to me.', 'It annoys me when people tell me lies.', 'It bothers me when people tell me lies.'],
      ['Hicieron las paces al día siguiente.', 'They made up the next day.', 'They made peace the next day.'],
    ]),
    L('Love', [
      ['enamorarse', 'to fall in love'],
      ['pareja', 'couple / partner', 'couple', 'partner'],
      ['abrazo', 'hug'],
      ['beso', 'kiss'],
      ['extrañar', 'to miss (someone)', 'to miss'],
      ['separarse', 'to separate / to split up', 'to separate', 'to split up', 'to break up'],
    ], [
      ['Se enamoraron en un viaje a Chile.', 'They fell in love on a trip to Chile.'],
      ['Te extraño mucho.', 'I miss you a lot.', 'I miss you very much.'],
      ['Me alegro de que estés aquí.', 'I am glad you are here.', 'I am glad that you are here.', 'I am happy you are here.'],
      ['Llevan diez años juntos.', 'They have been together for ten years.'],
      ['Se separaron, pero siguen siendo amigos.', 'They split up, but they are still friends.', 'They separated, but they are still friends.', 'They broke up, but they are still friends.'],
    ]),
  ], { title: 'El cumpleaños olvidado', lines: [
    ['Rita', '¿Estás enojado conmigo?', 'Are you angry with me?'],
    ['Álvaro', 'No. Bueno, un poco. Ayer fue mi cumpleaños.', 'No. Well, a little. Yesterday was my birthday.'],
    ['Rita', '¡Ay, no! Se me olvidó por completo. Perdóname.', 'Oh no! I completely forgot. Forgive me.'],
    ['Álvaro', 'No pasa nada. Me dolió, pero te entiendo.', 'It is all right. It hurt me, but I understand you.'],
    ['Rita', 'Te invito a cenar esta noche. Elige tú el lugar.', 'I will take you out for dinner tonight. You choose the place.'],
    ['Álvaro', 'Entonces quiero ir al restaurante más caro de la ciudad.', 'Then I want to go to the most expensive restaurant in the city.'],
  ], q: [['Why was Álvaro upset?', ['Rita forgot his birthday', 'Rita lied to him', 'Rita was late']], ['How will Rita make up for it?', ['She will take him to dinner', 'She will buy him a book', 'She will throw a party']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>Relative words</h3>
    <p><b>que</b> = that, who, which. After a preposition: <b>el libro del que te hablé</b> (the book I told you about), <b>la chica con la que vivo</b>. <b>Cuyo</b> = whose.</p>
    <h3>Lo + adjective</h3>
    <p><b>Lo mejor</b> = the best thing, <b>lo interesante</b> = the interesting part, <b>lo que</b> = what: <b>Lo que más me gustó fue el final.</b></p>
    <h3>Passive with ser</h3>
    <p><b>La novela fue escrita en 1967</b> = the novel was written in 1967. In speech, <b>se escribió</b> is more common.</p>`, [
    L('Film and theatre', [
      ['obra', 'play / work (of art)', 'play', 'work'],
      ['escenario', 'stage'],
      ['actor', 'actor'],
      ['entrada', 'ticket / entrance', 'ticket', 'entrance', 'entry'],
      ['público', 'audience / public', 'audience', 'public'],
      ['estreno', 'premiere / opening', 'premiere', 'opening'],
    ], [
      ['Las entradas se agotaron en una hora.', 'The tickets sold out in an hour.'],
      ['El público aplaudió durante cinco minutos.', 'The audience applauded for five minutes.', 'The audience clapped for five minutes.'],
      ['Lo que más me gustó fue el final.', 'What I liked most was the ending.', 'What I liked best was the ending.'],
      ['El actor olvidó sus líneas en el estreno.', 'The actor forgot his lines at the premiere.', 'The actor forgot his lines on opening night.'],
      ['La obra dura casi tres horas.', 'The play lasts almost three hours.', 'The play lasts nearly three hours.'],
    ]),
    L('Books', [
      ['novela', 'novel'],
      ['autor', 'author', 'writer'],
      ['personaje', 'character (in a story)', 'character'],
      ['capítulo', 'chapter'],
      ['poema', 'poem (m.)', 'poem'],
      ['biblioteca', 'library'],
    ], [
      ['Este es el libro del que te hablé.', 'This is the book I told you about.', 'This is the book that I told you about.'],
      ['No me cuentes el final.', 'Do not tell me the ending.', 'Do not tell me the end.'],
      ['La autora describe la vida en el campo.', 'The author describes life in the countryside.', 'The author describes country life.'],
      ['El personaje principal es un detective jubilado.', 'The main character is a retired detective.'],
      ['La novela fue escrita en la cárcel.', 'The novel was written in prison.', 'The novel was written in jail.'],
      ['Leí el primer capítulo y no pude parar.', 'I read the first chapter and could not stop.', 'I read the first chapter and I could not stop.'],
    ]),
    L('Music and art', [
      ['exposición', 'exhibition'],
      ['cuadro', 'painting (picture)', 'painting', 'picture'],
      ['pintor', 'painter'],
      ['concierto', 'concert'],
      ['letra', 'lyrics / letter (of the alphabet)', 'lyrics', 'letter'],
      ['ensayar', 'to rehearse', 'to practise', 'to practice'],
    ], [
      ['La exposición estará abierta hasta marzo.', 'The exhibition will be open until March.'],
      ['No entiendo la letra, pero me encanta la melodía.', 'I do not understand the lyrics, but I love the melody.', 'I do not understand the lyrics, but I love the tune.'],
      ['La banda ensaya en nuestro garaje.', 'The band rehearses in our garage.', 'The band practices in our garage.', 'The band is rehearsing in our garage.'],
      ['Este cuadro vale una fortuna.', 'This painting is worth a fortune.'],
      ['Fue el mejor concierto que he visto.', 'It was the best concert I have seen.', 'It was the best concert I have ever seen.'],
    ]),
  ], { title: 'En el museo', lines: [
    ['Lola', '¿Qué te parece este cuadro?', 'What do you think of this painting?'],
    ['Gael', 'Sinceramente, mi sobrino pinta mejor.', 'Honestly, my nephew paints better.'],
    ['Lola', '¡Shh! La pintora está detrás de nosotros.', 'Shh! The painter is behind us.'],
    ['Pintora', 'No se preocupe. ¿Cuántos años tiene su sobrino?', 'Do not worry. How old is your nephew?'],
    ['Gael', 'Cinco. Lo siento muchísimo.', 'Five. I am so very sorry.'],
    ['Pintora', 'Es el mejor elogio que me han hecho. Quería pintar como una niña.', 'It is the best compliment I have been given. I wanted to paint like a child.'],
  ], q: [['Who overhears Gael?', ['The painter', 'A guard', 'His nephew']], ['How does the painter react?', ['She takes it as a compliment', 'She gets angry', 'She leaves']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>So that: para que</h3>
    <p><b>Para que</b> always takes the subjunctive: <b>Lo explico para que todos entiendan.</b> With the same person, use <b>para</b> + infinitive.</p>
    <h3>It is important that</h3>
    <p><b>Es importante que, es mejor que, es necesario que</b> + subjunctive: <b>Es importante que votes.</b></p>
    <h3>Forbidden and allowed</h3>
    <p><b>Se prohíbe fumar</b> or <b>prohibido fumar</b> = no smoking. <b>Está permitido</b> = it is allowed.</p>`, [
    L('Volunteering', [
      ['voluntario', 'volunteer'],
      ['donar', 'to donate'],
      ['ayuda', 'help (noun)', 'help', 'aid'],
      ['apoyar', 'to support'],
      ['anciano', 'elderly person', 'old man', 'elderly man'],
      ['organizar', 'to organise', 'to organize'],
    ], [
      ['Trabajo como voluntaria en un comedor.', 'I work as a volunteer in a soup kitchen.', 'I volunteer at a soup kitchen.'],
      ['Donamos la ropa que ya no usamos.', 'We donate the clothes we no longer use.', 'We donate the clothes we no longer wear.', 'We donate the clothes that we do not wear anymore.'],
      ['Los ancianos agradecen mucho las visitas.', 'Elderly people really appreciate the visits.', 'The elderly really appreciate the visits.'],
      ['Organizamos una colecta para el refugio de animales.', 'We organised a collection for the animal shelter.', 'We organized a collection for the animal shelter.', 'We are organizing a collection for the animal shelter.'],
      ['Cualquier ayuda es bienvenida.', 'Any help is welcome.'],
    ]),
    L('Your town', [
      ['alcalde', 'mayor'],
      ['habitante', 'inhabitant', 'resident'],
      ['mejorar', 'to improve'],
      ['seguro', 'safe / sure / insurance', 'safe', 'sure', 'insurance'],
      ['plaza', 'square'],
      ['construir', 'to build'],
    ], [
      ['El alcalde prometió mejorar el transporte.', 'The mayor promised to improve transport.', 'The mayor promised to improve transportation.', 'The mayor promised to improve public transport.'],
      ['Están construyendo un puente nuevo.', 'They are building a new bridge.'],
      ['Me siento seguro caminando de noche.', 'I feel safe walking at night.', '~Me siento segura caminando de noche.'],
      ['El pueblo tiene apenas dos mil habitantes.', 'The town has barely two thousand inhabitants.', 'The village has barely two thousand inhabitants.', 'The town has only two thousand inhabitants.'],
      ['Los domingos hay música en la plaza.', 'On Sundays there is music in the square.', '=Hay música en la plaza los domingos.'],
    ]),
    L('Rules and laws', [
      ['ley', 'law'],
      ['regla', 'rule'],
      ['multa', 'fine (penalty)', 'fine'],
      ['prohibido', 'forbidden', 'prohibited'],
      ['permitir', 'to allow', 'to permit'],
      ['cumplir', 'to comply with / to fulfil', 'to comply', 'to obey', 'to fulfil', 'to fulfill'],
    ], [
      ['Está prohibido estacionar aquí.', 'Parking is forbidden here.', 'It is forbidden to park here.', 'Parking is not allowed here.'],
      ['Me pusieron una multa por exceso de velocidad.', 'I got a fine for speeding.', 'I got a speeding ticket.', 'I was fined for speeding.'],
      ['Es importante que todos cumplan las reglas.', 'It is important that everyone follows the rules.', 'It is important for everyone to follow the rules.'],
      ['Lo explico para que todos entiendan.', 'I am explaining it so that everyone understands.', 'I explain it so that everyone understands.', 'I am explaining it so everybody understands.'],
      ['La nueva ley entra en vigor en enero.', 'The new law comes into force in January.', 'The new law takes effect in January.'],
      ['¿Se permiten perros en el parque?', 'Are dogs allowed in the park?'],
    ]),
  ], { title: 'El huerto del barrio', lines: [
    ['Teresa', '¿Qué van a hacer con el terreno vacío?', 'What are they going to do with the empty plot?'],
    ['Fermín', 'El alcalde quiere un estacionamiento.', 'The mayor wants a car park.'],
    ['Teresa', '¿Y si hacemos un huerto para todos?', 'What if we make a vegetable garden for everyone?'],
    ['Fermín', 'Necesitaríamos muchas firmas.', 'We would need a lot of signatures.'],
    ['Teresa', 'Pues empecemos hoy. Yo hablo con los vecinos.', 'Then let us start today. I will talk to the neighbours.'],
    ['Fermín', 'Y yo escribo la carta para que la lea el alcalde.', 'And I will write the letter for the mayor to read.'],
  ], q: [['What does the mayor want to build?', ['A car park', 'A vegetable garden', 'A school']], ['What will Teresa do?', ['Talk to the neighbours', 'Write the letter', 'Plant tomatoes']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>If + present</h3>
    <p>Real conditions: <b>Si ahorro, compraré un carro</b>. After <b>si</b>, never use the future or the present subjunctive.</p>
    <h3>The future</h3>
    <p>Add <b>-é, -ás, -á, -emos, -án</b> to the infinitive: <b>pagaré, pagarás…</b> Irregular stems: <b>tendr-, podr-, har-, dir-, saldr-, vendr-</b>.</p>
    <h3>Owe and lend</h3>
    <p><b>Deber</b> = to owe or must: <b>Me debes diez dólares.</b> <b>Prestar</b> = to lend; “to borrow” is <b>pedir prestado</b>.</p>`, [
    L('Saving', [
      ['ahorrar', 'to save (money)', 'to save'],
      ['gastar', 'to spend'],
      ['presupuesto', 'budget'],
      ['gasto', 'expense', 'spending'],
      ['ahorros', 'savings'],
      ['lujo', 'luxury'],
    ], [
      ['Ahorro cien dólares cada mes.', 'I save one hundred dollars every month.', 'I save a hundred dollars a month.', 'I save a hundred dollars every month.'],
      ['Gastamos más de lo que ganamos.', 'We spend more than we earn.'],
      ['Si ahorro bastante, compraré un carro.', 'If I save enough, I will buy a car.'],
      ['Tenemos que reducir los gastos.', 'We have to reduce our expenses.', 'We have to cut expenses.', 'We have to reduce expenses.', 'We have to cut costs.'],
      ['Perdió todos sus ahorros en un mal negocio.', 'He lost all his savings in a bad deal.', 'She lost all her savings in a bad deal.', 'He lost all his savings in a bad business deal.'],
      ['El presupuesto no alcanza para lujos.', 'The budget does not stretch to luxuries.', 'There is no room for luxuries in the budget.'],
    ]),
    L('Prices and income', [
      ['subir', 'to go up / to raise', 'to go up', 'to raise', 'to rise', 'to climb'],
      ['bajar', 'to go down / to lower', 'to go down', 'to lower'],
      ['ingreso', 'income'],
      ['impuesto', 'tax'],
      ['propina', 'tip (money)', 'tip'],
      ['factura', 'invoice / bill', 'invoice', 'bill'],
    ], [
      ['Los precios han subido mucho este año.', 'Prices have gone up a lot this year.', 'Prices have risen a lot this year.'],
      ['La factura de la luz bajó en verano.', 'The electricity bill went down in summer.', 'The electricity bill went down in the summer.'],
      ['¿La propina está incluida?', 'Is the tip included?', 'Is service included?'],
      ['Casi un tercio de mi sueldo se va en impuestos.', 'Almost a third of my salary goes on taxes.', 'Almost a third of my salary goes to taxes.'],
      ['Mis ingresos dependen de la temporada.', 'My income depends on the season.'],
    ]),
    L('Lending and paying', [
      ['prestar', 'to lend'],
      ['deuda', 'debt'],
      ['deber', 'to owe / must', 'to owe', 'must', 'should'],
      ['préstamo', 'loan'],
      ['interés', 'interest'],
      ['devolución', 'return / repayment', 'return', 'repayment', 'refund'],
    ], [
      ['¿Me prestas veinte dólares?', 'Can you lend me twenty dollars?', 'Will you lend me twenty dollars?', 'Could you lend me twenty dollars?'],
      ['Te los devolveré el lunes.', 'I will give them back to you on Monday.', 'I will give it back to you on Monday.', 'I will pay you back on Monday.'],
      ['Me debes una cena.', 'You owe me a dinner.', 'You owe me dinner.'],
      ['Pidieron un préstamo para comprar la casa.', 'They took out a loan to buy the house.'],
      ['Por fin pagué todas mis deudas.', 'I finally paid all my debts.', 'I finally paid off all my debts.', 'At last I paid all my debts.'],
      ['Nunca mezcles dinero y amistad.', 'Never mix money and friendship.'],
    ]),
  ], { title: 'El vaso de los ahorros', lines: [
    ['Noa', '¿Qué es ese frasco lleno de monedas?', 'What is that jar full of coins?'],
    ['Hernán', 'Cada vez que no compro un café, pongo el dinero ahí.', 'Every time I do not buy a coffee, I put the money there.'],
    ['Noa', '¿Y funciona?', 'And does it work?'],
    ['Hernán', 'En seis meses he ahorrado trescientos dólares.', 'In six months I have saved three hundred dollars.'],
    ['Noa', '¡Increíble! ¿Qué vas a hacer con ellos?', 'Incredible! What are you going to do with them?'],
    ['Hernán', 'Comprarme una buena cafetera.', 'Buy myself a good coffee machine.'],
  ], q: [['What does Hernán do instead of buying coffee?', ['He puts money in a jar', 'He drinks tea', 'He lends money']], ['What will he buy?', ['A coffee machine', 'A car', 'A trip']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>The conditional</h3>
    <p>Add <b>-ía, -ías, -ía, -íamos, -ían</b> to the infinitive: <b>viajaría, comería</b>. It uses the same irregular stems as the future: <b>tendría, haría</b>.</p>
    <h3>Unreal if</h3>
    <p><b>Si tuviera dinero, viajaría</b> = If I had money, I would travel. After <b>si</b>, use the past subjunctive: take <b>tuvieron</b>, drop <b>-ron</b>, add <b>-ra</b>: <b>tuviera, fuera, pudiera, hablara</b>.</p>
    <h3>Hopefully: ojalá</h3>
    <p><b>Ojalá</b> + subjunctive: <b>Ojalá haga sol</b> = I hope it is sunny.</p>`, [
    L('Wishes', [
      ['deseo', 'wish'],
      ['sueño', 'dream / sleepiness', 'dream', 'sleep'],
      ['esperanza', 'hope'],
      ['ojalá', 'hopefully / I wish', 'hopefully', 'I wish', "let's hope"],
      ['suerte', 'luck'],
      ['lograr', 'to achieve / to manage to', 'to achieve', 'to manage'],
    ], [
      ['Ojalá haga sol mañana.', 'I hope it is sunny tomorrow.', 'Hopefully it will be sunny tomorrow.', "Let's hope it is sunny tomorrow."],
      ['Mi sueño es abrir una librería.', 'My dream is to open a bookshop.', 'My dream is to open a bookstore.'],
      ['Que tengas mucha suerte.', 'I wish you lots of luck.', 'Good luck.', 'May you have lots of luck.'],
      ['Con esfuerzo, lo vas a lograr.', 'With effort, you are going to achieve it.', 'With effort, you will achieve it.', 'With effort, you will manage it.'],
      ['Pide un deseo y sopla las velas.', 'Make a wish and blow out the candles.'],
    ]),
    L('What would you do?', [
      ['lotería', 'lottery'],
      ['imaginar', 'to imagine'],
      ['renunciar', 'to resign / to give up', 'to resign', 'to quit', 'to give up'],
      ['libertad', 'freedom'],
      ['atreverse', 'to dare'],
      ['quizás', 'maybe / perhaps', 'maybe', 'perhaps'],
    ], [
      ['Si tuviera más tiempo, aprendería a pintar.', 'If I had more time, I would learn to paint.', '=Aprendería a pintar si tuviera más tiempo.'],
      ['¿Qué harías si ganaras la lotería?', 'What would you do if you won the lottery?'],
      ['Yo no renunciaría a mi trabajo.', 'I would not quit my job.', 'I would not give up my job.'],
      ['Si fuera tú, hablaría con ella.', 'If I were you, I would talk to her.', 'If I were you, I would speak to her.'],
      ['Nunca me atrevería a saltar en paracaídas.', 'I would never dare to do a parachute jump.', 'I would never dare to go skydiving.'],
    ]),
    L('The future', [
      ['futuro', 'future'],
      ['envejecer', 'to grow old', 'to age'],
      ['meta', 'goal', 'aim'],
      ['optimista', 'optimistic'],
      ['predecir', 'to predict'],
      ['robot', 'robot'],
    ], [
      ['Dentro de diez años viviremos en otro lugar.', 'In ten years we will live somewhere else.', 'In ten years we will be living somewhere else.'],
      ['Nadie puede predecir el futuro.', 'Nobody can predict the future.', 'No one can predict the future.'],
      ['Quiero envejecer cerca del mar.', 'I want to grow old near the sea.', 'I want to grow old by the sea.'],
      ['Soy optimista: todo saldrá bien.', 'I am optimistic: everything will turn out well.', 'I am an optimist: everything will be fine.', 'I am optimistic: everything will be fine.'],
      ['¿Los robots harán nuestro trabajo?', 'Will robots do our work?', 'Will robots do our jobs?'],
    ]),
  ], { title: 'El boleto de lotería', lines: [
    ['Ximena', 'Si ganaras un millón, ¿qué harías?', 'If you won a million, what would you do?'],
    ['Ulises', 'Dejaría de trabajar y viajaría por el mundo.', 'I would stop working and travel around the world.'],
    ['Ximena', '¿No te aburrirías?', 'Would you not get bored?'],
    ['Ulises', 'Quizás después de cinco años. ¿Y tú?', 'Maybe after five years. And you?'],
    ['Ximena', 'Yo pagaría la casa y seguiría dando clases. Me gusta mi vida.', 'I would pay off the house and go on teaching. I like my life.'],
    ['Ulises', 'Entonces tú ya ganaste.', 'Then you have already won.'],
  ], q: [['What would Ulises do?', ['Stop working and travel', 'Buy a big house', 'Give the money away']], ["What is Ximena's job?", ['Teacher', 'Doctor', 'Travel agent']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>The past before the past</h3>
    <p><b>había</b> + <b>-ado / -ido</b>: <b>Cuando llegué, el tren ya había salido</b> = when I arrived, the train had already left.</p>
    <h3>Reported speech</h3>
    <p>The tense steps back: “Estoy cansado” → <b>Dijo que estaba cansado</b>. “Iré” → <b>Dijo que iría.</b></p>
    <h3>Was doing</h3>
    <p><b>Estaba cruzando la calle cuando…</b> = I was crossing the street when…</p>`, [
    L('Accidents', [
      ['accidente', 'accident'],
      ['caerse', 'to fall', 'to fall down', 'to fall over'],
      ['herida', 'wound / injury', 'wound', 'injury'],
      ['ambulancia', 'ambulance'],
      ['chocar', 'to crash', 'to collide'],
      ['testigo', 'witness'],
    ], [
      ['Me caí de la bicicleta.', 'I fell off my bike.', 'I fell off my bicycle.', 'I fell off the bike.'],
      ['Un camión chocó contra un poste.', 'A truck crashed into a post.', 'A lorry crashed into a post.', 'A truck crashed into a pole.'],
      ['Estaba cruzando la calle cuando oí un grito.', 'I was crossing the street when I heard a scream.', 'I was crossing the street when I heard a shout.'],
      ['La ambulancia llegó en cinco minutos.', 'The ambulance arrived in five minutes.'],
      ['Por suerte, nadie resultó herido.', 'Luckily, nobody was hurt.', 'Luckily, no one was injured.', 'Luckily, nobody was injured.', 'Fortunately, nobody was hurt.'],
    ]),
    L('Surprises', [
      ['sorpresa', 'surprise'],
      ['darse cuenta', 'to realise', 'to realize', 'to notice'],
      ['extraño', 'strange / stranger', 'strange', 'stranger', 'odd'],
      ['esconder', 'to hide'],
      ['gritar', 'to shout', 'to scream', 'to yell'],
      ['increíble', 'incredible', 'unbelievable'],
    ], [
      ['Cuando llegué, el tren ya había salido.', 'When I arrived, the train had already left.', 'When I got there, the train had already left.'],
      ['No se dio cuenta de nada.', 'He did not notice anything.', 'She did not notice anything.', 'He did not realise anything.'],
      ['Escondimos los regalos debajo de la cama.', 'We hid the presents under the bed.', 'We hid the gifts under the bed.'],
      ['¡Qué sorpresa verte aquí!', 'What a surprise to see you here!'],
      ['Oímos un ruido extraño en el jardín.', 'We heard a strange noise in the garden.', 'We heard a strange noise in the yard.'],
    ]),
    L('What people said', [
      ['preguntar', 'to ask'],
      ['responder', 'to answer / to reply', 'to answer', 'to reply', 'to respond'],
      ['prometer', 'to promise'],
      ['rumor', 'rumour', 'rumor'],
      ['secreto', 'secret'],
      ['negar', 'to deny'],
    ], [
      ['Me preguntó si estaba casada.', 'He asked me if I was married.', 'She asked me if I was married.', 'He asked me whether I was married.', '~Me preguntó si estaba casado.'],
      ['Dijo que llegaría a tiempo.', 'He said he would arrive on time.', 'She said she would arrive on time.', 'He said he would be on time.', 'She said she would be on time.'],
      ['Le prometí guardar el secreto.', 'I promised him to keep the secret.', 'I promised her to keep the secret.', 'I promised to keep her secret.', 'I promised him I would keep the secret.'],
      ['El ministro negó los rumores.', 'The minister denied the rumours.', 'The minister denied the rumors.'],
      ['Me contaron que habías vuelto.', 'They told me you had come back.', 'They told me that you had come back.', 'I was told you had come back.'],
    ]),
  ], { title: 'La llave perdida', lines: [
    ['Celia', 'No vas a creer lo que me pasó anoche.', 'You are not going to believe what happened to me last night.'],
    ['Darío', 'Cuéntame.', 'Tell me.'],
    ['Celia', 'Había perdido la llave, así que entré por la ventana.', 'I had lost my key, so I got in through the window.'],
    ['Darío', '¿Y qué pasó?', 'And what happened?'],
    ['Celia', 'Había un señor en la sala, viendo la televisión. ¡Me había equivocado de casa!', 'There was a man in the living room watching television. I had got the wrong house!'],
    ['Darío', '¿Llamó a la policía?', 'Did he call the police?'],
    ['Celia', 'No, me preparó un té y me acompañó hasta mi puerta.', 'No, he made me some tea and walked me to my door.'],
  ], q: [['How did Celia get in?', ['Through the window', 'With a key', 'Through the garage']], ['What did the man do?', ['He made her tea', 'He called the police', 'He shouted at her']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>Advice + subjunctive</h3>
    <p><b>Te recomiendo que, te aconsejo que, te sugiero que</b> + subjunctive: <b>Te recomiendo que duermas más.</b></p>
    <h3>Softer advice</h3>
    <p><b>Deberías</b> = you should. <b>Yo que tú</b> + conditional = if I were you: <b>Yo que tú, llamaría.</b></p>
    <h3>When + future</h3>
    <p><b>Cuando</b> about the future takes the subjunctive: <b>Cuando tengas tiempo, llámame.</b></p>`, [
    L('Giving advice', [
      ['consejo', 'advice / piece of advice', 'advice', 'piece of advice', 'tip'],
      ['recomendar', 'to recommend'],
      ['aconsejar', 'to advise'],
      ['evitar', 'to avoid'],
      ['decisión', 'decision'],
      ['paciencia', 'patience'],
    ], [
      ['Te recomiendo que duermas más.', 'I recommend that you sleep more.', 'I recommend you sleep more.'],
      ['Deberías hablar con un abogado.', 'You should talk to a lawyer.', 'You should speak to a lawyer.'],
      ['Yo que tú, no lo haría.', 'If I were you, I would not do it.'],
      ['No tomes decisiones cuando estés enojado.', 'Do not make decisions when you are angry.'],
      ['Ten paciencia, todo llega.', 'Be patient, everything comes in time.', 'Be patient, everything comes.', 'Have patience, everything comes.'],
    ]),
    L('Stress and problems', [
      ['estrés', 'stress'],
      ['ansiedad', 'anxiety'],
      ['respirar', 'to breathe'],
      ['relajarse', 'to relax'],
      ['agotado', 'exhausted', 'worn out'],
      ['enfrentar', 'to face', 'to confront'],
    ], [
      ['Estoy agotada, necesito vacaciones.', 'I am exhausted, I need a holiday.', 'I am exhausted, I need a vacation.', '~Estoy agotado, necesito vacaciones.'],
      ['Respira hondo y cuenta hasta diez.', 'Take a deep breath and count to ten.', 'Breathe deeply and count to ten.'],
      ['El estrés afecta la calidad del sueño.', 'Stress affects the quality of sleep.', 'Stress affects sleep quality.'],
      ['Hay que enfrentar los problemas de uno en uno.', 'You have to face problems one at a time.', 'We have to face problems one by one.', 'Problems must be faced one at a time.'],
      ['Salir a correr me ayuda a relajarme.', 'Going for a run helps me relax.', 'Going running helps me relax.', 'Going for a run helps me to relax.'],
    ]),
    L('Recommendations', [
      ['ruta', 'route'],
      ['imprescindible', 'essential / not to be missed', 'essential', 'indispensable'],
      ['ambiente', 'atmosphere / environment', 'atmosphere', 'environment'],
      ['probar', 'to try / to taste', 'to try', 'to taste'],
      ['aprovechar', 'to make the most of', 'to take advantage of'],
      ['perderse', 'to get lost / to miss out on', 'to get lost', 'to miss'],
    ], [
      ['Tienes que probar el ceviche.', 'You have to try the ceviche.'],
      ['Ese bar tiene un ambiente estupendo.', 'That bar has a great atmosphere.'],
      ['Cuando tengas tiempo, visita el casco antiguo.', 'When you have time, visit the old town.', 'When you have time, visit the old quarter.'],
      ['No te pierdas el mercado del sábado.', 'Do not miss the Saturday market.'],
      ['Hay que aprovechar el buen tiempo.', 'We should make the most of the good weather.', 'We have to make the most of the good weather.', 'You have to make the most of the good weather.'],
    ]),
  ], { title: 'Demasiado trabajo', lines: [
    ['Gustavo', 'No duermo bien desde hace semanas.', 'I have not been sleeping well for weeks.'],
    ['Nadia', '¿Es por el trabajo?', 'Is it because of work?'],
    ['Gustavo', 'Sí. Contesto correos hasta la medianoche.', 'Yes. I answer emails until midnight.'],
    ['Nadia', 'Te aconsejo que apagues el celular a las nueve.', 'I advise you to turn off your phone at nine.'],
    ['Gustavo', '¿Y si mi jefe me escribe?', 'And if my boss writes to me?'],
    ['Nadia', 'Le contestas por la mañana. Nadie se ha muerto por un correo.', 'You answer in the morning. Nobody has ever died because of an email.'],
  ], q: [['Why does Gustavo sleep badly?', ['He works until midnight', 'His neighbours are noisy', 'He drinks too much coffee']], ['What does Nadia advise?', ['Turning off the phone at nine', 'Changing jobs', 'Taking medicine']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'tenga': '(subjunctive of tener) has / have', 'balcón': 'balcony', 'incluye': 'includes', 'luz': 'light / electricity', 'depósito': 'deposit',
  'sala': 'living room', 'amplia': 'spacious (f.)', 'luminosa': 'bright (f.)', 'inquilinos': 'tenants', 'anteriores': 'previous (pl.)',
  'fueron': '(they) were / went (se fueron = they left)', 'junio': 'June', 'dejó': '(dejó de = stopped) / left', 'funcionar': 'to work (machines)',
  'prometió': '(he, she) promised', 'arreglarlo': 'to fix it', 'cuanto': 'as much as (cuanto antes = as soon as possible; cuanto más = the more)',
  'paredes': 'walls', 'finas': 'thin (f. pl.)', 'oye': '(se oye = one hears)', 'empacamos': '(we) packed', 'cajas': 'boxes', 'ayudas': '(you) help',
  'mover': 'to move', 'acostumbramos': '(nos acostumbramos = we get used to)', 'termine': '(subjunctive) finishes', 'haremos': '(we) will do / make',
  'aunque': 'although', 'mancha': 'stain', 'hubo': 'there was', 'arreglaron': '(they) fixed', 'interesa': 'interests (me interesa = I am interested)',
  'pongan': '(subjunctive) put', 'escrito': 'written (por escrito = in writing)', 'aprobado': 'passed', 'asignaturas': 'subjects',
  'si': 'if / whether', 'repruebas': '(you) fail', 'repetir': 'to repeat', 'sacó': '(he, she) got / took out', 'clase': 'class',
  'estudias': '(you) study', 'hecho': 'done / made', 'estudió': '(he, she) studied', 'toda': 'all / whole (f.)',
  'quedó': '(se quedó = stayed; quedarse dormida = to fall asleep)', 'dormida': 'asleep (f.)', 'inscribí': '(me inscribí = I signed up)',
  'curso': 'course', 'fotografía': 'photography', 'termina': '(it) ends', 'pudo': '(he, she) could', 'estudiar': 'to study',
  'cara': 'expensive (f.) / face', 'vale': 'is worth (vale la pena = it is worth it)', 'ofrece': '(he, she, it) offers', 'clases': 'classes',
  'gratuitas': 'free (f. pl.)', 'llevo': '(I) have spent (time) / carry', 'estudiando': 'studying', 'tengas': '(subjunctive) you have',
  'equivocarte': 'to make a mistake (you)', 'practicas': '(you) practise', 'traduzcas': '(no traduzcas = do not translate)', 'palabra': 'word',
  'aprobé': '(I) passed', 'manejo': 'driving', 'felicidades': 'congratulations', 'primera': 'first (f.)', 'cuarta': 'fourth (f.)',
  'primeras': 'first (f. pl.)', 'puse': '(I) put (me puse = I became)', 'cambió': '(it) changed', 'practiqué': '(I) practised',
  'grita': '(he, she) shouts', 'cualquier': 'any', 'examinador': 'examiner', 'licuadora': 'blender', 'dura': 'lasts / hard (f.)',
  'devuelvan': '(subjunctive) they give back', 'probé': '(I) tried (me probé = I tried on)', 'presentar': 'to present / to file',
  'podría': 'could / would be able to', 'llevamos': '(we) have spent (time) / carry', 'esperando': 'waiting', 'pésimo': 'terrible',
  'pedimos': '(we) ask for / order', 'disculpas': 'apologies', 'molestias': 'inconvenience', 'espero': '(I) hope / wait',
  'encuentren': '(subjunctive) they find', 'ha': '(he, she, it) has', 'llegado': 'arrived', 'gratis': 'free (of charge)',
  'partir': 'to leave (a partir de = from)', 'resulta': '(it) turns out', 'hicieron': '(they) did / made', 'ciento': 'hundred (por ciento = per cent)',
  'suscripción': 'subscription', 'ayudarle': 'to help you (usted)', 'pedí': '(I) ordered / asked for', 'lámpara': 'lamp', 'mandaron': '(they) sent',
  'tostadora': 'toaster', 'llamé': '(I) called', 'mismo': 'same', 'enviaremos': '(we) will send', 'costo': 'cost', 'quédesela': 'keep it (usted)',
  'nuestras': 'our (f. pl.)', 'venir': 'to come', 'invitaron': '(they) invited', 'puedas': '(subjunctive) you can', 'quedamos': '(we) agreed / stayed',
  'vernos': 'to see each other', 'traigas': '(subjunctive) you bring', 'discutimos': '(we) argued / argue', 'tontería': 'silly thing',
  'tuya': 'yours (f.)', 'perdóname': 'forgive me', 'quería': '(I, he, she) wanted', 'ofenderte': 'to offend you', 'confío': '(I) trust',
  'molesta': 'bothers', 'digan': '(subjunctive) they say', 'mentiras': 'lies', 'paces': '(hacer las paces = to make up)',
  'enamoraron': '(se enamoraron = they fell in love)', 'extraño': 'strange / (I) miss', 'alegro': '(me alegro = I am glad)',
  'estés': '(subjunctive) you are', 'llevan': '(they) have spent (time) / carry', 'juntos': 'together', 'separaron': '(se separaron = they split up)',
  'siguen': '(they) continue', 'siendo': 'being', 'conmigo': 'with me', 'olvidó': '(he, she) forgot (se me olvidó = I forgot)', 'completo': 'complete',
  'dolió': 'hurt (past)', 'invito': '(I) invite', 'elige': 'choose', 'entradas': 'tickets', 'agotaron': '(se agotaron = sold out)',
  'aplaudió': 'applauded', 'gustó': 'pleased (me gustó = I liked it)', 'sus': 'his / her / their (pl.)', 'líneas': 'lines', 'hablé': '(I) spoke',
  'cuentes': '(no cuentes = do not tell)', 'autora': 'author (woman)', 'describe': 'describes', 'principal': 'main', 'detective': 'detective',
  'jubilado': 'retired', 'escrita': 'written (f.)', 'cárcel': 'prison', 'primer': 'first', 'pude': '(I) could', 'parar': 'to stop',
  'estará': '(it) will be', 'abierta': 'open (f.)', 'marzo': 'March', 'encanta': 'delights (me encanta = I love it)', 'melodía': 'melody',
  'banda': 'band', 'ensaya': 'rehearses', 'garaje': 'garage', 'fortuna': 'fortune', 'parece': 'seems', 'sinceramente': 'honestly', 'sobrino': 'nephew',
  'pinta': '(he, she) paints', 'shh': 'shh!', 'pintora': 'painter (woman)', 'detrás': 'behind', 'preocupe': '(no se preocupe = do not worry)',
  'muchísimo': 'very much', 'elogio': 'compliment', 'han': '(they) have', 'pintar': 'to paint', 'voluntaria': 'volunteer (woman)',
  'comedor': 'dining room / soup kitchen', 'donamos': '(we) donate', 'ropa': 'clothes', 'usamos': '(we) use', 'ancianos': 'elderly people',
  'agradecen': '(they) appreciate', 'visitas': 'visits', 'organizamos': '(we) organise / organised', 'colecta': 'collection', 'refugio': 'shelter',
  'animales': 'animals', 'bienvenida': 'welcome (f.)', 'transporte': 'transport', 'construyendo': 'building', 'puente': 'bridge', 'nuevo': 'new',
  'caminando': 'walking', 'apenas': 'barely', 'mil': 'thousand', 'habitantes': 'inhabitants', 'estacionar': 'to park',
  'pusieron': '(they) put (me pusieron una multa = I got a fine)', 'exceso': 'excess', 'velocidad': 'speed',
  'cumplan': '(subjunctive) they follow / obey', 'reglas': 'rules', 'explico': '(I) explain', 'entiendan': '(subjunctive) they understand',
  'nueva': 'new (f.)', 'entra': 'enters (entra en vigor = comes into force)', 'vigor': 'force', 'permiten': '(se permiten = are allowed)',
  'terreno': 'plot of land', 'estacionamiento': 'car park / parking lot', 'huerto': 'vegetable garden', 'necesitaríamos': '(we) would need',
  'firmas': 'signatures', 'pues': 'well / then', 'empecemos': 'let us start', 'vecinos': 'neighbours', 'lea': '(subjunctive) he, she reads',
  'ahorro': '(I) save', 'gastamos': '(we) spend', 'ganamos': '(we) earn', 'bastante': 'enough / quite', 'compraré': '(I) will buy',
  'reducir': 'to reduce', 'gastos': 'expenses', 'perdió': '(he, she) lost', 'mal': 'bad / badly', 'negocio': 'business / deal',
  'alcanza': 'is enough / reaches', 'lujos': 'luxuries', 'precios': 'prices', 'subido': 'gone up', 'bajó': 'went down', 'incluida': 'included (f.)',
  'tercio': 'third (1/3)', 'impuestos': 'taxes', 'ingresos': 'income', 'dependen': '(they) depend', 'temporada': 'season', 'prestas': '(you) lend',
  'devolveré': '(I) will give back', 'debes': '(you) owe / must', 'cena': 'dinner', 'pidieron': '(they) asked for', 'pagué': '(I) paid',
  'deudas': 'debts', 'mezcles': '(no mezcles = do not mix)', 'amistad': 'friendship', 'frasco': 'jar', 'monedas': 'coins', 'ahí': 'there',
  'meses': 'months', 'ahorrado': 'saved', 'trescientos': 'three hundred', 'comprarme': 'to buy myself', 'cafetera': 'coffee machine',
  'haga': '(subjunctive) does / makes', 'librería': 'bookshop', 'esfuerzo': 'effort', 'pide': 'ask for / (he, she) asks for', 'sopla': 'blow',
  'velas': 'candles', 'tuviera': '(past subjunctive) had', 'aprendería': '(I) would learn', 'harías': '(you) would do',
  'ganaras': '(past subjunctive) you won', 'renunciaría': '(I) would quit', 'fuera': '(past subjunctive) were / outside', 'hablaría': '(I) would talk',
  'atrevería': '(me atrevería = I would dare)', 'saltar': 'to jump', 'paracaídas': 'parachute', 'dentro': 'within / inside',
  'viviremos': '(we) will live', 'saldrá': '(it) will turn out / go out', 'robots': 'robots', 'harán': '(they) will do', 'millón': 'million',
  'dejaría': '(dejaría de = I would stop)', 'viajaría': '(I) would travel', 'aburrirías': '(te aburrirías = you would get bored)',
  'pagaría': '(I) would pay', 'seguiría': '(I) would continue', 'dando': 'giving', 'ganaste': '(you) won', 'caí': '(me caí = I fell)',
  'camión': 'truck / lorry', 'chocó': 'crashed', 'contra': 'against', 'poste': 'post', 'cruzando': 'crossing', 'oí': '(I) heard',
  'grito': 'scream / shout', 'llegó': '(he, she, it) arrived', 'resultó': 'turned out to be', 'herido': 'injured', 'llegué': '(I) arrived',
  'había': 'there was / had (había salido = had left)', 'salido': 'left / gone out', 'dio': '(he, she) gave (se dio cuenta = he, she realised)',
  'escondimos': '(we) hid', 'regalos': 'presents', 'verte': 'to see you', 'oímos': '(we) heard', 'jardín': 'garden', 'preguntó': '(he, she) asked',
  'casada': 'married (f.)', 'llegaría': 'would arrive', 'prometí': '(I) promised', 'guardar': 'to keep', 'ministro': 'minister',
  'negó': '(he, she) denied', 'rumores': 'rumours', 'contaron': '(they) told', 'habías': '(you) had', 'vuelto': 'come back', 'pasó': '(it) happened',
  'anoche': 'last night', 'cuéntame': 'tell me', 'perdido': 'lost', 'así': 'so / like this (así que = so)', 'entré': '(I) went in',
  'viendo': 'watching', 'equivocado': 'wrong / mistaken', 'llamó': '(he, she) called', 'policía': 'police', 'preparó': '(he, she) prepared',
  'acompañó': '(he, she) went with', 'recomiendo': '(I) recommend', 'duermas': '(subjunctive) you sleep', 'deberías': '(you) should',
  'abogado': 'lawyer', 'haría': '(I, he, she) would do', 'tomes': '(no tomes = do not take)', 'decisiones': 'decisions',
  'llega': '(he, she, it) arrives', 'agotada': 'exhausted (f.)', 'respira': 'breathe', 'hondo': 'deep / deeply', 'afecta': 'affects',
  'calidad': 'quality', 'problemas': 'problems', 'salir': 'to go out', 'correr': 'to run', 'relajarme': 'to relax (me)',
  'ceviche': 'ceviche (raw fish in lime juice)', 'bar': 'bar', 'estupendo': 'great', 'visita': 'visit', 'casco': '(casco antiguo = old town) / helmet',
  'pierdas': '(no te pierdas = do not miss)', 'duermo': '(I) sleep', 'semanas': 'weeks', 'contesto': '(I) answer', 'correos': 'emails',
  'medianoche': 'midnight', 'aconsejo': '(I) advise', 'apagues': '(subjunctive) you turn off', 'contestas': '(you) answer', 'muerto': 'died / dead',
});
})();
