// OpenLingo: Spanish course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as es.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.es;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts: doler</h3>
    <p><b>Doler</b> works like <b>gustar</b>: <b>Me duele la cabeza</b> (my head hurts), <b>me duelen los pies</b> (my feet hurt).</p>
    <h3>Body parts take “the”</h3>
    <p>Spanish says “the” where English says “my”: <b>Me lavo las manos</b> = I wash my hands.</p>
    <h3>Feeling</h3>
    <p><b>Me siento mejor</b> = I feel better. <b>¿Cómo te sientes?</b> = How do you feel? <b>Tener que</b> + verb = to have to: <b>Tengo que descansar.</b></p>`, [
    L('The body', [
      ['cabeza', 'head'],
      ['mano', 'hand (f.)', 'hand'],
      ['pierna', 'leg'],
      ['estómago', 'stomach', 'tummy', 'belly'],
      ['espalda', 'back'],
      ['diente', 'tooth'],
      ['boca', 'mouth'],
    ], [
      ['Me duele la cabeza.', 'My head hurts.', 'I have a headache.'],
      ['Me duelen las piernas.', 'My legs hurt.', 'My legs are hurting.', 'My legs ache.'],
      ['¿Te duele el estómago?', 'Does your stomach hurt?', 'Do you have a stomach ache?'],
      ['Me lavo las manos.', 'I wash my hands.', 'I am washing my hands.'],
      ['Abra la boca, por favor.', 'Open your mouth, please.', 'Please open your mouth.'],
      ['A mi padre le duele la espalda.', "My father's back hurts.", 'My father has back pain.', "My dad's back hurts."],
    ]),
    L('At the doctor', [
      ['enfermo', 'ill', 'sick'],
      ['fiebre', 'fever', 'temperature'],
      ['medicina', 'medicine', 'medication'],
      ['farmacia', 'pharmacy', 'chemist', 'drugstore'],
      ['gripe', 'flu'],
      ['tos', 'cough'],
      ['hospital', 'hospital'],
    ], [
      ['Estoy enfermo.', 'I am ill.', 'I am sick.', '~Estoy enferma.'],
      ['Tengo fiebre y tos.', 'I have a fever and a cough.', 'I have fever and a cough.', 'I have a temperature and a cough.', 'I have got a fever and a cough.'],
      ['Necesito un médico.', 'I need a doctor.', 'I need to see a doctor.'],
      ['La farmacia está al lado del hospital.', 'The pharmacy is next to the hospital.', 'The drugstore is next to the hospital.'],
      ['Tome esta medicina dos veces al día.', 'Take this medicine twice a day.', 'Take this medicine two times a day.'],
      ['Mi hija tiene gripe.', 'My daughter has the flu.', 'My daughter has flu.'],
    ]),
    L('Staying healthy', [
      ['sano', 'healthy'],
      ['fruta', 'fruit'],
      ['verduras', 'vegetables'],
      ['hacer ejercicio', 'to exercise', 'to do exercise', 'to work out'],
      ['caminar', 'to walk'],
      ['sentirse', 'to feel'],
      ['fumar', 'to smoke'],
    ], [
      ['Como fruta y verduras todos los días.', 'I eat fruit and vegetables every day.', 'I eat fruits and vegetables every day.', 'Every day I eat fruit and vegetables.'],
      ['Hago ejercicio tres veces por semana.', 'I exercise three times a week.', 'I work out three times a week.'],
      ['¿Cómo te sientes?', 'How do you feel?', 'How are you feeling?'],
      ['Me siento mejor.', 'I feel better.', 'I am feeling better.'],
      ['Caminar es bueno para la salud.', 'Walking is good for your health.', 'Walking is good for health.', 'Walking is good for the health.'],
      ['No fumo.', 'I do not smoke.', 'I am a non-smoker.'],
    ]),
  ], { title: 'En el consultorio', lines: [
    ['Doctora', 'Buenos días. ¿Qué le pasa?', 'Good morning. What is the matter?'],
    ['Raúl', 'Me duele la cabeza y tengo tos.', 'My head hurts and I have a cough.'],
    ['Doctora', '¿Tiene fiebre?', 'Do you have a fever?'],
    ['Raúl', 'Sí, desde ayer.', 'Yes, since yesterday.'],
    ['Doctora', 'Es gripe. Tome esta medicina y beba mucha agua.', 'It is the flu. Take this medicine and drink a lot of water.'],
    ['Raúl', '¿Puedo ir al trabajo mañana?', 'Can I go to work tomorrow?'],
    ['Doctora', 'No. Tiene que descansar tres días.', 'No. You have to rest for three days.'],
  ], q: [['What does Raúl have?', ['The flu', 'A broken leg', 'A toothache']], ['How long must he rest?', ['Three days', 'One day', 'A week']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>I would like: me gustaría</h3>
    <p><b>Me gustaría</b> + verb is a polite wish: <b>Me gustaría reservar una habitación.</b></p>
    <h3>Por and para</h3>
    <p><b>Para</b> looks ahead: purpose, destination, deadline (<b>un boleto para Quito</b>). <b>Por</b> is about cause, exchange, time or route (<b>por la noche, por dos noches</b>).</p>
    <h3>Already and still</h3>
    <p><b>ya</b> = already, <b>todavía</b> = still, <b>todavía no</b> = not yet.</p>`, [
    L('At the station', [
      ['andén', 'platform'],
      ['salida', 'departure / exit', 'departure', 'exit'],
      ['llegada', 'arrival'],
      ['retraso', 'delay'],
      ['pasajero', 'passenger'],
      ['ida y vuelta', 'round trip', 'return', 'return trip'],
    ], [
      ['El tren sale del andén dos.', 'The train leaves from platform two.', 'The train departs from platform two.'],
      ['¿A qué hora es la salida?', 'What time is the departure?', 'When is the departure?'],
      ['La llegada es a las cinco.', 'The arrival is at five.', 'Arrival is at five.'],
      ['El vuelo tiene retraso.', 'The flight is delayed.', 'The flight has a delay.'],
      ['Un boleto de ida y vuelta para Quito, por favor.', 'A round-trip ticket to Quito, please.', 'A return ticket to Quito, please.'],
      ['Todos los pasajeros bajan aquí.', 'All the passengers get off here.', 'All passengers get off here.'],
    ]),
    L('At the hotel', [
      ['habitación', 'room (hotel)', 'room'],
      ['reserva', 'reservation', 'booking'],
      ['llave', 'key'],
      ['ascensor', 'elevator', 'lift'],
      ['piso', 'floor (storey)', 'floor', 'storey'],
      ['toalla', 'towel'],
      ['incluido', 'included'],
    ], [
      ['Tengo una reserva a nombre de García.', 'I have a reservation in the name of García.', 'I have a reservation under the name García.', 'I have a booking under the name García.'],
      ['Quisiera una habitación para dos noches.', 'I would like a room for two nights.', 'I would like to have a room for two nights.', 'I want a room for two nights.'],
      ['¿El desayuno está incluido?', 'Is breakfast included?', 'Is the breakfast included?'],
      ['La habitación está en el tercer piso.', 'The room is on the third floor.'],
      ['El ascensor no funciona.', 'The elevator does not work.', 'The lift does not work.', 'The elevator is not working.', 'The elevator is out of order.'],
      ['Aquí tiene la llave.', 'Here is the key.', 'Here is your key.', 'Here you have the key.'],
    ]),
    L('Planning a trip', [
      ['reservar', 'to book', 'to reserve'],
      ['mapa', 'map (m.)', 'map'],
      ['turista', 'tourist'],
      ['extranjero', 'foreign / abroad', 'foreign', 'abroad', 'foreigner'],
      ['isla', 'island'],
      ['barco', 'boat', 'ship'],
      ['equipaje', 'luggage', 'baggage'],
    ], [
      ['Me gustaría reservar un vuelo.', 'I would like to book a flight.', 'I would like to reserve a flight.'],
      ['Necesitamos un mapa de la ciudad.', 'We need a map of the city.', 'We need a city map.'],
      ['Vamos a la isla en barco.', 'We are going to the island by boat.', 'We go to the island by boat.'],
      ['¿Cuántos días vas a quedarte?', 'How many days are you going to stay?', 'How many days will you stay?', 'How many days are you staying?'],
      ['Todavía no tengo el pasaporte.', 'I do not have my passport yet.', 'I do not have the passport yet.', 'I still do not have my passport.'],
      ['Hay muchos turistas en verano.', 'There are many tourists in summer.', 'There are a lot of tourists in summer.', 'There are a lot of tourists in the summer.'],
    ]),
  ], { title: 'En la recepción', lines: [
    ['Recepcionista', 'Buenas tardes. ¿Tiene una reserva?', 'Good afternoon. Do you have a reservation?'],
    ['Irene', 'Sí, a nombre de Irene Vega.', 'Yes, in the name of Irene Vega.'],
    ['Recepcionista', 'Aquí está: una habitación para tres noches.', 'Here it is: a room for three nights.'],
    ['Irene', '¿A qué hora es el desayuno?', 'What time is breakfast?'],
    ['Recepcionista', 'De siete a diez. Está incluido.', 'From seven to ten. It is included.'],
    ['Irene', '¿Hay ascensor? Mi maleta es muy pesada.', 'Is there an elevator? My suitcase is very heavy.'],
    ['Recepcionista', 'Sí, al final del pasillo.', 'Yes, at the end of the corridor.'],
  ], q: [['How long is Irene staying?', ['Three nights', 'One night', 'A week']], ['Why does she ask about the elevator?', ['Her suitcase is heavy', 'Her leg hurts', 'Her room is on the tenth floor']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>To have just done: acabar de</h3>
    <p><b>Acabo de llegar</b> = I have just arrived. <b>Acaba de salir</b> = he has just left.</p>
    <h3>For how long: hace … que</h3>
    <p><b>Hace dos años que trabajo aquí</b> or <b>Trabajo aquí desde hace dos años</b> = I have worked here for two years. Spanish uses the present.</p>
    <h3>Direct objects</h3>
    <p><b>lo, la, los, las</b> = him, her, it, them. They go before the verb: <b>Lo leo</b> = I read it. They attach to an infinitive: <b>Voy a leerlo.</b></p>`, [
    L('At work', [
      ['jefe', 'boss (man)', 'boss'],
      ['compañero', 'colleague / classmate', 'colleague', 'coworker', 'classmate'],
      ['reunión', 'meeting'],
      ['empresa', 'company', 'business', 'firm'],
      ['computadora', 'computer'],
      ['correo', 'email / mail', 'email', 'mail'],
    ], [
      ['Mi jefe es muy amable.', 'My boss is very kind.', 'My boss is very nice.'],
      ['Tenemos una reunión a las once.', 'We have a meeting at eleven.', 'We have got a meeting at eleven.', 'We have a meeting at eleven o’clock.'],
      ['La empresa tiene cien empleados.', 'The company has one hundred employees.', 'The company has a hundred employees.'],
      ['Acabo de enviar el correo.', 'I have just sent the email.', 'I just sent the email.'],
      ['Mi computadora no funciona.', 'My computer does not work.', 'My computer is not working.'],
      ['Almuerzo con mis compañeros.', 'I have lunch with my colleagues.', 'I have lunch with my coworkers.', 'I eat lunch with my coworkers.'],
    ]),
    L('Finding a job', [
      ['buscar', 'to look for', 'to search for'],
      ['experiencia', 'experience'],
      ['entrevista', 'interview'],
      ['sueldo', 'salary', 'pay', 'wage'],
      ['currículum', 'résumé', 'CV', 'resume'],
      ['contrato', 'contract'],
    ], [
      ['Busco trabajo.', 'I am looking for work.', 'I am looking for a job.'],
      ['Mañana tengo una entrevista.', 'I have an interview tomorrow.', 'Tomorrow I have an interview.', '=Tengo una entrevista mañana.'],
      ['El sueldo no es malo.', 'The salary is not bad.', 'The pay is not bad.'],
      ['¿Tiene experiencia?', 'Do you have experience?', 'Do you have any experience?'],
      ['Envié mi currículum la semana pasada.', 'I sent my résumé last week.', 'I sent my CV last week.', '=La semana pasada envié mi currículum.'],
      ['Voy a firmar el contrato hoy.', 'I am going to sign the contract today.', 'I am signing the contract today.'],
    ]),
    L('A working day', [
      ['empezar', 'to start', 'to begin'],
      ['terminar', 'to finish', 'to end'],
      ['ocupado', 'busy'],
      ['descanso', 'break / rest', 'break', 'rest'],
      ['cansado', 'tired'],
      ['ganar', 'to earn / to win', 'to earn', 'to win'],
    ], [
      ['Empiezo a trabajar a las nueve.', 'I start work at nine.', 'I start working at nine.'],
      ['Hoy estoy muy ocupado.', 'I am very busy today.', 'Today I am very busy.', '~Hoy estoy muy ocupada.'],
      ['Hacemos un descanso a las cuatro.', 'We take a break at four.', 'We have a break at four.'],
      ['Hace dos años que trabajo aquí.', 'I have worked here for two years.', 'I have been working here for two years.'],
      ['Termino tarde y llego cansado.', 'I finish late and get home tired.', 'I finish late and arrive tired.'],
      ['Ella gana más que yo.', 'She earns more than I do.', 'She earns more than me.'],
    ]),
  ], { title: 'La entrevista', lines: [
    ['Directora', '¿Por qué quiere trabajar con nosotros?', 'Why do you want to work with us?'],
    ['Óscar', 'Porque me gusta su empresa y tengo experiencia.', 'Because I like your company and I have experience.'],
    ['Directora', '¿Dónde trabaja ahora?', 'Where do you work now?'],
    ['Óscar', 'En un hotel. Trabajo allí desde hace tres años.', 'In a hotel. I have worked there for three years.'],
    ['Directora', '¿Habla inglés?', 'Do you speak English?'],
    ['Óscar', 'Sí, lo hablo todos los días con los turistas.', 'Yes, I speak it every day with the tourists.'],
  ], q: [['Where does Óscar work now?', ['In a hotel', 'In a bank', 'In a school']], ['How long has he worked there?', ['Three years', 'Three months', 'One year']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Polite requests</h3>
    <p><b>¿Podría…?</b> = could you…? and <b>¿Me puede ayudar?</b> = can you help me? Both are friendly and common.</p>
    <h3>Indirect objects</h3>
    <p><b>me, te, le, nos, les</b> = to me, to you, to him or her…: <b>Le envío un paquete</b> = I am sending him a package.</p>
    <h3>Se me rompió</h3>
    <p>For accidents Spanish often says “it broke on me”: <b>Se me rompió el celular</b> = my phone broke.</p>`, [
    L('At the bank', [
      ['dinero', 'money'],
      ['cuenta bancaria', 'bank account'],
      ['cajero', 'ATM / cashier', 'ATM', 'cashier', 'cash machine'],
      ['cambiar', 'to change / to exchange', 'to change', 'to exchange'],
      ['firmar', 'to sign'],
      ['formulario', 'form'],
      ['ayudar', 'to help'],
    ], [
      ['Quiero abrir una cuenta bancaria.', 'I want to open a bank account.', 'I would like to open a bank account.'],
      ['¿Dónde hay un cajero?', 'Where is there an ATM?', 'Where is there a cash machine?', 'Where can I find an ATM?'],
      ['Quisiera cambiar cien euros.', 'I would like to change one hundred euros.', 'I would like to exchange a hundred euros.', 'I would like to change a hundred euros.'],
      ['Firme aquí, por favor.', 'Sign here, please.', 'Please sign here.'],
      ['Hay que llenar este formulario.', 'You have to fill in this form.', 'You have to fill out this form.', 'This form has to be filled in.'],
      ['¿Me puede ayudar?', 'Can you help me?', 'Could you help me?'],
    ]),
    L('At the post office', [
      ['paquete', 'package', 'parcel'],
      ['enviar', 'to send'],
      ['carta', 'letter'],
      ['sello', 'stamp'],
      ['dirección', 'address / direction', 'address', 'direction'],
      ['recibir', 'to receive', 'to get'],
    ], [
      ['Quiero enviar este paquete a Argentina.', 'I want to send this package to Argentina.', 'I want to send this parcel to Argentina.'],
      ['¿Cuál es su dirección?', 'What is your address?', 'What is his address?', 'What is her address?'],
      ['Necesito dos sellos.', 'I need two stamps.'],
      ['Le escribo una carta a mi abuela.', 'I am writing a letter to my grandmother.', 'I am writing my grandmother a letter.', 'I write a letter to my grandmother.'],
      ['Recibí tu carta ayer.', 'I received your letter yesterday.', 'I got your letter yesterday.'],
      ['¿Cuánto tarda en llegar?', 'How long does it take to arrive?', 'How long does it take to get there?'],
    ]),
    L('Repairs', [
      ['reparar', 'to repair', 'to fix'],
      ['roto', 'broken'],
      ['pantalla', 'screen'],
      ['bicicleta', 'bicycle', 'bike'],
      ['listo', 'ready'],
      ['lavadora', 'washing machine', 'washer'],
      ['técnico', 'technician', 'repairman'],
    ], [
      ['Mi bicicleta está rota.', 'My bicycle is broken.', 'My bike is broken.'],
      ['Se me rompió la pantalla.', 'My screen broke.', 'My screen got broken.'],
      ['¿Puede reparar mi celular?', 'Can you repair my cell phone?', 'Can you fix my phone?', 'Can you repair my phone?', 'Can you fix my cell phone?'],
      ['¿Cuándo va a estar listo?', 'When will it be ready?', 'When is it going to be ready?'],
      ['El técnico viene mañana por la tarde.', 'The technician is coming tomorrow afternoon.', 'The technician comes tomorrow afternoon.', 'The technician will come tomorrow afternoon.'],
      ['La lavadora hace un ruido raro.', 'The washing machine is making a strange noise.', 'The washing machine makes a strange noise.', 'The washer is making a strange noise.'],
    ]),
  ], { title: 'El celular roto', lines: [
    ['Cliente', 'Hola. Se me cayó el celular y la pantalla está rota.', 'Hello. I dropped my phone and the screen is broken.'],
    ['Técnica', 'Déjeme ver. Sí, podemos cambiarla.', 'Let me see. Yes, we can replace it.'],
    ['Cliente', '¿Cuánto cuesta?', 'How much does it cost?'],
    ['Técnica', 'Ochenta dólares.', 'Eighty dollars.'],
    ['Cliente', '¿Y cuándo va a estar listo?', 'And when will it be ready?'],
    ['Técnica', 'Mañana a mediodía.', 'Tomorrow at noon.'],
  ], q: [['What is broken?', ['The screen', 'The battery', 'The bicycle']], ['When will it be ready?', ['Tomorrow at noon', 'Tonight', 'In a week']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Commands to a friend</h3>
    <p>For regular verbs, the <b>tú</b> command is the he / she form: <b>corta, mezcla, añade</b>. Irregular: <b>pon</b> (put), <b>haz</b> (do), <b>ven</b> (come), <b>sal</b> (leave), <b>di</b> (say).</p>
    <h3>Impersonal se</h3>
    <p>Recipes often use <b>se</b>: <b>Se cortan las cebollas</b> = you cut the onions.</p>
    <h3>Pronouns on commands</h3>
    <p>They attach to a positive command: <b>Ponlo en la mesa</b> = put it on the table.</p>`, [
    L('At the market', [
      ['tomate', 'tomato'],
      ['cebolla', 'onion'],
      ['ajo', 'garlic'],
      ['papa', 'potato'],
      ['pollo', 'chicken'],
      ['kilo', 'kilo', 'kilogram'],
      ['fresco', 'fresh / cool', 'fresh', 'cool'],
    ], [
      ['Un kilo de tomates, por favor.', 'A kilo of tomatoes, please.', 'One kilo of tomatoes, please.', 'A kilogram of tomatoes, please.'],
      ['El pescado está muy fresco hoy.', 'The fish is very fresh today.', 'Today the fish is very fresh.'],
      ['¿A cuánto están las papas?', 'How much are the potatoes?', 'How much do the potatoes cost?'],
      ['Deme tres cebollas y un ajo.', 'Give me three onions and a head of garlic.', 'Give me three onions and a garlic.', 'Give me three onions and one garlic.'],
      ['¿Algo más?', 'Anything else?', 'Something else?'],
      ['Compramos el pollo en el mercado.', 'We buy the chicken at the market.', 'We bought the chicken at the market.', 'We buy chicken at the market.'],
    ]),
    L('A recipe', [
      ['cortar', 'to cut'],
      ['mezclar', 'to mix'],
      ['añadir', 'to add'],
      ['harina', 'flour'],
      ['azúcar', 'sugar'],
      ['sal', 'salt'],
      ['receta', 'recipe / prescription', 'recipe', 'prescription'],
    ], [
      ['Corta las cebollas.', 'Cut the onions.', 'Chop the onions.'],
      ['Mezcla la harina con los huevos.', 'Mix the flour with the eggs.', 'Mix the flour and the eggs.'],
      ['Añade un poco de sal.', 'Add a little salt.', 'Add a bit of salt.'],
      ['Es una receta de mi abuela.', "It is my grandmother's recipe.", "It is a recipe of my grandmother's.", "It is one of my grandmother's recipes."],
      ['La sopa necesita más ajo.', 'The soup needs more garlic.'],
      ['No pongas demasiado azúcar.', 'Do not put in too much sugar.', 'Do not add too much sugar.', 'Do not put too much sugar.'],
    ]),
    L('In the kitchen', [
      ['cuchillo', 'knife'],
      ['tenedor', 'fork'],
      ['cuchara', 'spoon'],
      ['vaso', 'glass'],
      ['horno', 'oven'],
      ['olla', 'pot', 'cooking pot'],
      ['refrigerador', 'fridge', 'refrigerator'],
    ], [
      ['La leche está en el refrigerador.', 'The milk is in the fridge.', 'The milk is in the refrigerator.'],
      ['Pon los platos en la mesa.', 'Put the plates on the table.', 'Set the plates on the table.'],
      ['Falta un tenedor.', 'A fork is missing.', 'One fork is missing.', 'There is a fork missing.'],
      ['El pan está en el horno.', 'The bread is in the oven.'],
      ['Ten cuidado, la olla está caliente.', 'Be careful, the pot is hot.', 'Careful, the pot is hot.'],
      ['Pásame la sal, por favor.', 'Pass me the salt, please.', 'Please pass me the salt.', 'Pass the salt, please.'],
    ]),
  ], { title: 'La sopa de la abuela', lines: [
    ['Nieta', 'Abuela, ¿cómo se hace tu sopa?', 'Grandma, how do you make your soup?'],
    ['Abuela', 'Es fácil. Primero corta las papas y la cebolla.', 'It is easy. First cut the potatoes and the onion.'],
    ['Nieta', '¿Y después?', 'And then?'],
    ['Abuela', 'Ponlas en la olla con agua y pollo.', 'Put them in the pot with water and chicken.'],
    ['Nieta', '¿Cuánto tiempo?', 'For how long?'],
    ['Abuela', 'Una hora. Y al final, añade sal y mucho amor.', 'An hour. And at the end, add salt and lots of love.'],
  ], q: [['What are they making?', ['Soup', 'Bread', 'A cake']], ['How long does it cook?', ['One hour', 'Ten minutes', 'Three hours']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Estar for feelings</h3>
    <p>Moods and states take <b>estar</b>: <b>Estoy contento, está triste</b>. Character takes <b>ser</b>: <b>Es alegre.</b></p>
    <h3>I think that</h3>
    <p><b>Creo que</b> and <b>me parece que</b> introduce opinions: <b>Creo que tienes razón</b> = I think you are right.</p>
    <h3>Because and that is why</h3>
    <p><b>porque</b> = because, <b>por eso</b> = that is why, <b>como</b> = since: <b>Como llueve, me quedo en casa.</b></p>`, [
    L('Emotions', [
      ['feliz', 'happy'],
      ['triste', 'sad'],
      ['enojado', 'angry', 'mad'],
      ['nervioso', 'nervous'],
      ['miedo', 'fear'],
      ['preocupado', 'worried'],
      ['sonreír', 'to smile'],
    ], [
      ['Estoy muy feliz hoy.', 'I am very happy today.', 'Today I am very happy.'],
      ['¿Por qué estás triste?', 'Why are you sad?', 'How come you are sad?'],
      ['Ella está enojada con su hermano.', 'She is angry with her brother.', 'She is mad at her brother.'],
      ['Tengo miedo de los perros.', 'I am afraid of dogs.', 'I am scared of dogs.'],
      ['Mi madre está preocupada por mí.', 'My mother is worried about me.', 'My mom is worried about me.'],
      ['Siempre me pongo nervioso antes de un examen.', 'I always get nervous before an exam.', 'I always get nervous before a test.', '~Siempre me pongo nerviosa antes de un examen.'],
    ]),
    L('Opinions', [
      ['creer', 'to believe / to think', 'to believe', 'to think'],
      ['opinión', 'opinion'],
      ['razón', 'reason (tener razón = to be right)', 'reason'],
      ['interesante', 'interesting'],
      ['aburrido', 'boring / bored', 'boring', 'bored'],
      ['de acuerdo', 'in agreement', 'okay', 'agreed'],
      ['preferir', 'to prefer'],
    ], [
      ['Creo que tienes razón.', 'I think you are right.', 'I believe you are right.'],
      ['No estoy de acuerdo.', 'I do not agree.', 'I disagree.'],
      ['El libro es interesante, pero largo.', 'The book is interesting but long.', 'The book is interesting, but it is long.'],
      ['La película me pareció aburrida.', 'I found the film boring.', 'I found the movie boring.', 'The movie seemed boring to me.'],
      ['¿Qué opinas?', 'What do you think?', 'What is your opinion?'],
      ['Prefiero quedarme en casa.', 'I prefer to stay at home.', 'I would rather stay at home.', 'I prefer to stay home.', 'I prefer staying at home.'],
    ]),
    L('Reasons', [
      ['porque', 'because'],
      ['por eso', 'that is why', 'therefore'],
      ['problema', 'problem (m.)', 'problem'],
      ['entonces', 'so / then', 'so', 'then'],
      ['importante', 'important'],
      ['explicar', 'to explain'],
    ], [
      ['No vine porque estaba enfermo.', 'I did not come because I was ill.', 'I did not come because I was sick.', '~No vine porque estaba enferma.'],
      ['Es tarde, por eso me voy.', 'It is late, that is why I am leaving.', 'It is late, so I am leaving.'],
      ['Como llueve, me quedo en casa.', 'Since it is raining, I am staying at home.', 'As it is raining, I am staying at home.'],
      ['El problema es el precio.', 'The problem is the price.', 'The price is the problem.'],
      ['¿Me lo puedes explicar?', 'Can you explain it to me?', 'Could you explain it to me?', 'Can you explain that to me?'],
      ['Entonces, ¿qué hacemos?', 'So, what do we do?', 'So what shall we do?', 'Then what do we do?'],
    ]),
  ], { title: 'Un mal día', lines: [
    ['Emma', '¿Qué te pasa? Estás muy callado.', 'What is wrong? You are very quiet.'],
    ['Joel', 'Estoy triste. Mi mejor amigo se va a otro país.', 'I am sad. My best friend is leaving for another country.'],
    ['Emma', 'Lo siento mucho. ¿Por qué se va?', 'I am so sorry. Why is he leaving?'],
    ['Joel', 'Porque encontró trabajo allí.', 'Because he found a job there.'],
    ['Emma', 'Creo que van a hablar todos los días.', 'I think you will talk every day.'],
    ['Joel', 'Tienes razón. Y en verano lo voy a visitar.', 'You are right. And in summer I am going to visit him.'],
  ], q: [['Why is Joel sad?', ['His friend is moving away', 'He lost his job', 'He failed an exam']], ['What will he do in summer?', ['Visit his friend', 'Look for work', 'Stay at home']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>More, less, as</h3>
    <p><b>más alto que</b> = taller than, <b>menos caro que</b> = less expensive than, <b>tan alto como</b> = as tall as, <b>tanto … como</b> = as much … as.</p>
    <h3>Irregular forms</h3>
    <p><b>bueno → mejor, malo → peor, grande → mayor</b> (older), <b>pequeño → menor</b> (younger).</p>
    <h3>The most</h3>
    <p>Add the article: <b>la ciudad más grande del país</b> = the biggest city in the country. After it, “in” is <b>de</b>.</p>`, [
    L('More and less', [
      ['mejor', 'better / best', 'better', 'best'],
      ['peor', 'worse / worst', 'worse', 'worst'],
      ['mayor', 'older / bigger', 'older', 'bigger', 'elder'],
      ['menor', 'younger / smaller', 'younger', 'smaller'],
      ['rápido', 'fast', 'quick'],
      ['igual', 'the same / equal', 'the same', 'equal', 'same'],
    ], [
      ['Mi hermana es mayor que yo.', 'My sister is older than me.', 'My sister is older than I am.'],
      ['El tren es más rápido que el autobús.', 'The train is faster than the bus.', 'Trains are faster than buses.', 'The train is quicker than the bus.'],
      ['Este café es mejor que el otro.', 'This coffee is better than the other one.', 'This coffee is better than the other.'],
      ['Soy tan alto como mi padre.', 'I am as tall as my father.', '~Soy tan alta como mi padre.'],
      ['No tengo tanto tiempo como tú.', 'I do not have as much time as you.', 'I do not have as much time as you do.'],
      ['Para mí es igual.', 'It is all the same to me.', 'It is the same to me.'],
    ]),
    L('The best', [
      ['mundo', 'world'],
      ['favorita', 'favourite (f.)', 'favourite', 'favorite'],
      ['famoso', 'famous'],
      ['difícil', 'difficult', 'hard'],
      ['fácil', 'easy'],
    ], [
      ['Es el mejor restaurante de la ciudad.', 'It is the best restaurant in the city.', 'It is the best restaurant in town.'],
      ['Es la montaña más alta del mundo.', 'It is the highest mountain in the world.', 'It is the tallest mountain in the world.'],
      ['¿Cuál es tu canción favorita?', 'What is your favourite song?', 'What is your favorite song?', 'Which is your favourite song?'],
      ['Fue el día más difícil de mi vida.', 'It was the most difficult day of my life.', 'It was the hardest day of my life.'],
      ['Es una actriz muy famosa.', 'She is a very famous actress.', 'She is a really famous actress.'],
      ['Este ejercicio es facilísimo.', 'This exercise is very easy.', 'This exercise is extremely easy.', 'This exercise is super easy.'],
    ]),
    L('Describing places', [
      ['tranquilo', 'quiet / calm', 'quiet', 'calm'],
      ['ruidoso', 'noisy'],
      ['limpio', 'clean'],
      ['sucio', 'dirty'],
      ['antiguo', 'old / ancient', 'old', 'ancient'],
      ['moderno', 'modern'],
      ['campo', 'countryside / field', 'countryside', 'country', 'field'],
    ], [
      ['El campo es más tranquilo que la ciudad.', 'The countryside is quieter than the city.', 'The country is quieter than the city.'],
      ['Mi calle es muy ruidosa.', 'My street is very noisy.', 'My street is very loud.'],
      ['El centro antiguo es precioso.', 'The old town is beautiful.', 'The old centre is beautiful.', 'The old center is beautiful.'],
      ['Las playas del norte están más limpias.', 'The northern beaches are cleaner.', 'The beaches in the north are cleaner.'],
      ['Vivimos en un edificio moderno.', 'We live in a modern building.', 'We are living in a modern building.'],
      ['Hay menos carros que antes.', 'There are fewer cars than before.', 'There are less cars than before.'],
    ]),
  ], { title: '¿Ciudad o campo?', lines: [
    ['Berta', '¿Te gusta más la ciudad o el campo?', 'Do you prefer the city or the countryside?'],
    ['Simón', 'El campo. Es más tranquilo y más barato.', 'The countryside. It is quieter and cheaper.'],
    ['Berta', 'Pero en la ciudad hay más trabajo.', 'But there is more work in the city.'],
    ['Simón', 'Sí, y también más ruido.', 'Yes, and more noise too.'],
    ['Berta', 'Para mí, lo mejor es vivir cerca de las dos cosas.', 'For me, the best thing is to live near both.'],
    ['Simón', '¡Esa es la mejor idea de todas!', 'That is the best idea of all!'],
  ], q: [['What does Simón prefer?', ['The countryside', 'The city', 'The beach']], ['What does the city have more of, according to Berta?', ['Work', 'Parks', 'Restaurants']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>A or el with feminine words</h3>
    <p>Feminine nouns that start with a stressed “a” take <b>el</b> in the singular: <b>el agua fría, el águila</b>, but <b>las aguas</b>.</p>
    <h3>You must: hay que and deber</h3>
    <p><b>Hay que</b> + verb is general: <b>Hay que reciclar.</b> <b>Deber</b> is personal: <b>Debemos cuidar el agua.</b></p>
    <h3>Nobody, nothing, never</h3>
    <p>After the verb they need <b>no</b>: <b>No veo nada. No hay nadie.</b> Before it, they do not: <b>Nadie lo sabe.</b></p>`, [
    L('Animals', [
      ['pájaro', 'bird'],
      ['caballo', 'horse'],
      ['vaca', 'cow'],
      ['oveja', 'sheep'],
      ['pez', 'fish (alive)', 'fish'],
      ['animal', 'animal'],
      ['peligroso', 'dangerous'],
    ], [
      ['Los caballos corren muy rápido.', 'Horses run very fast.', 'The horses run very fast.'],
      ['Hay un pájaro en el árbol.', 'There is a bird in the tree.'],
      ['¿Es peligroso ese animal?', 'Is that animal dangerous?', '=¿Ese animal es peligroso?'],
      ['Mi tío tiene vacas y ovejas.', 'My uncle has cows and sheep.'],
      ['Los peces viven en el agua.', 'Fish live in water.', 'Fish live in the water.', 'The fish live in the water.'],
      ['Nunca he visto un oso.', 'I have never seen a bear.', 'I never saw a bear.'],
    ]),
    L('Landscapes', [
      ['río', 'river'],
      ['bosque', 'forest', 'woods'],
      ['lago', 'lake'],
      ['árbol', 'tree'],
      ['flor', 'flower'],
      ['cielo', 'sky', 'heaven'],
      ['estrella', 'star'],
    ], [
      ['Nadamos en el lago.', 'We swim in the lake.', 'We swam in the lake.', 'We are swimming in the lake.'],
      ['El bosque está lleno de flores.', 'The forest is full of flowers.', 'The woods are full of flowers.'],
      ['El río es muy largo.', 'The river is very long.'],
      ['Por la noche se ven las estrellas.', 'At night you can see the stars.', 'You can see the stars at night.', '=Se ven las estrellas por la noche.'],
      ['El cielo está nublado.', 'The sky is cloudy.', 'The sky is overcast.'],
      ['Caminamos por el bosque durante dos horas.', 'We walked through the forest for two hours.', 'We walked in the woods for two hours.', 'We walked in the forest for two hours.'],
    ]),
    L('The environment', [
      ['medio ambiente', 'environment'],
      ['basura', 'trash', 'garbage', 'rubbish'],
      ['reciclar', 'to recycle'],
      ['proteger', 'to protect'],
      ['contaminación', 'pollution'],
      ['planeta', 'planet (m.)', 'planet'],
      ['plástico', 'plastic'],
    ], [
      ['Hay que reciclar el plástico.', 'We have to recycle plastic.', 'You have to recycle plastic.', 'Plastic must be recycled.', 'One must recycle plastic.'],
      ['Debemos proteger el medio ambiente.', 'We must protect the environment.', 'We should protect the environment.'],
      ['No tires basura en el río.', 'Do not throw trash in the river.', 'Do not throw garbage in the river.', 'Do not throw rubbish in the river.'],
      ['La contaminación es un problema grave.', 'Pollution is a serious problem.', 'Pollution is a grave problem.'],
      ['Uso menos plástico que antes.', 'I use less plastic than before.'],
      ['Solo tenemos un planeta.', 'We only have one planet.', 'We have only one planet.'],
    ]),
  ], { title: 'Un paseo por el bosque', lines: [
    ['Marina', '¡Mira! Hay un caballo al lado del río.', 'Look! There is a horse next to the river.'],
    ['Esteban', 'Qué bonito. No hagas ruido.', 'How beautiful. Do not make any noise.'],
    ['Marina', '¿Qué es eso? ¿Una bolsa de plástico?', 'What is that? A plastic bag?'],
    ['Esteban', 'Sí. La gente tira basura en todas partes.', 'Yes. People throw trash everywhere.'],
    ['Marina', 'La recojo y la tiramos en casa.', 'I will pick it up and we can throw it away at home.'],
    ['Esteban', 'Buena idea. Hay que cuidar este lugar.', 'Good idea. We have to look after this place.'],
  ], q: [['What do they see by the river?', ['A horse', 'A bear', 'A boat']], ['What does Marina do with the bag?', ['She picks it up', 'She leaves it there', 'She fills it with flowers']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>Se for “people”</h3>
    <p><b>Se</b> makes general statements: <b>Se dice que…</b> = people say that…, <b>Aquí se habla español</b> = Spanish is spoken here.</p>
    <h3>Double pronouns</h3>
    <p>Indirect comes before direct: <b>Te lo envío</b> = I will send it to you. <b>Le</b> and <b>les</b> become <b>se</b> before lo or la: <b>Se lo envío</b> = I will send it to him.</p>
    <h3>Right now: estar + -ndo</h3>
    <p><b>Estoy hablando, estoy comiendo, estoy escribiendo</b>: for something happening at this moment.</p>`, [
    L('The phone', [
      ['celular', 'cell phone', 'mobile phone', 'phone', 'mobile', 'cellphone'],
      ['mensaje', 'message (m.)', 'message'],
      ['batería', 'battery / drums', 'battery', 'drums'],
      ['apagar', 'to turn off', 'to switch off'],
      ['número', 'number'],
      ['contestar', 'to answer'],
    ], [
      ['Te mando un mensaje.', 'I will send you a message.', 'I am sending you a message.'],
      ['Me quedé sin batería.', 'I ran out of battery.', 'My battery died.', 'My battery ran out.'],
      ['Apaga el celular, por favor.', 'Turn off your cell phone, please.', 'Turn off your phone, please.', 'Switch off your phone, please.', 'Turn off the phone, please.'],
      ['¿Cuál es tu número de teléfono?', 'What is your phone number?', 'What is your telephone number?'],
      ['Nadie contesta.', 'Nobody is answering.', 'No one is answering.', 'Nobody answers.', 'No one answers.'],
      ['Estoy hablando por teléfono.', 'I am talking on the phone.', 'I am on the phone.'],
    ]),
    L('The internet', [
      ['red', 'network / net', 'network', 'net'],
      ['contraseña', 'password'],
      ['página', 'page'],
      ['descargar', 'to download'],
      ['conexión', 'connection'],
      ['en línea', 'online'],
    ], [
      ['¿Cuál es la contraseña del wifi?', 'What is the wifi password?', 'What is the password for the wifi?'],
      ['Olvidé mi contraseña.', 'I forgot my password.', 'I have forgotten my password.'],
      ['Compro casi todo en línea.', 'I buy almost everything online.', 'I buy nearly everything online.'],
      ['La conexión es muy lenta.', 'The connection is very slow.', 'The connection is really slow.'],
      ['Voy a descargar la aplicación.', 'I am going to download the app.', 'I will download the app.'],
      ['Lo leí en una página de internet.', 'I read it on a website.', 'I read it on a web page.'],
    ]),
    L('The news', [
      ['noticia', 'news item', 'news', 'piece of news'],
      ['periódico', 'newspaper'],
      ['radio', 'radio (f.)', 'radio'],
      ['suceder', 'to happen', 'to occur'],
      ['gente', 'people'],
      ['televisión', 'television', 'TV'],
    ], [
      ['¿Escuchaste la noticia?', 'Did you hear the news?', 'Have you heard the news?'],
      ['Mi abuelo lee el periódico cada mañana.', 'My grandfather reads the newspaper every morning.', 'My grandfather reads the paper every morning.', 'My grandpa reads the newspaper every morning.'],
      ['¿Qué sucedió?', 'What happened?', 'What has happened?'],
      ['La gente ya no ve la televisión.', 'People no longer watch television.', 'People do not watch TV anymore.', 'People do not watch television anymore.', 'People no longer watch TV.'],
      ['Se dice que va a nevar.', 'People say it is going to snow.', 'They say it is going to snow.', 'It is said that it is going to snow.'],
      ['Escucho la radio mientras cocino.', 'I listen to the radio while I cook.', 'I listen to the radio while cooking.'],
    ]),
  ], { title: 'Sin conexión', lines: [
    ['Papá', 'Hijo, internet no funciona.', 'Son, the internet is not working.'],
    ['Leo', '¿Apagaste el módem?', 'Did you turn off the modem?'],
    ['Papá', 'Sí, y lo encendí otra vez. Nada.', 'Yes, and I turned it on again. Nothing.'],
    ['Leo', 'A ver… Papá, ¡no está enchufado!', "Let's see… Dad, it is not plugged in!"],
    ['Papá', 'Ay, qué vergüenza. No se lo digas a tu madre.', 'Oh, how embarrassing. Do not tell your mother.'],
    ['Leo', 'Demasiado tarde. Ya se lo mandé en un mensaje.', 'Too late. I already sent it to her in a message.'],
  ], q: [['What was the problem?', ['The modem was not plugged in', 'The password was wrong', 'The computer was broken']], ['Who already knows?', ['His mother', 'The technician', 'Nobody']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>The imperfect</h3>
    <p>For habits and background in the past: <b>hablaba, hablabas, hablaba, hablábamos, hablaban</b>; <b>comía, comías, comía, comíamos, comían</b>. Only three are irregular: <b>era</b> (ser), <b>iba</b> (ir), <b>veía</b> (ver).</p>
    <h3>Imperfect or simple past</h3>
    <p><b>Dormía cuando llamaste</b> = I was sleeping when you called. The background is imperfect; the event is pretérito.</p>
    <h3>Used to: soler</h3>
    <p><b>Solía</b> + verb = used to: <b>Solíamos ir a la playa.</b></p>`, [
    L('Childhood', [
      ['infancia', 'childhood'],
      ['pequeño', 'small / little', 'small', 'little'],
      ['juguete', 'toy'],
      ['cuento', 'story (tale)', 'story', 'tale'],
      ['pueblo', 'town / village', 'town', 'village'],
      ['recordar', 'to remember', 'to recall'],
    ], [
      ['Cuando era pequeño, vivía en un pueblo.', 'When I was little, I lived in a village.', 'When I was little, I lived in a small town.', 'When I was small, I lived in a village.', '=Vivía en un pueblo cuando era pequeño.', '~Cuando era pequeña, vivía en un pueblo.', '~Vivía en un pueblo cuando era pequeña.'],
      ['Mi abuela me contaba cuentos.', 'My grandmother used to tell me stories.', 'My grandmother told me stories.'],
      ['Jugábamos en la calle todos los días.', 'We used to play in the street every day.', 'We played in the street every day.'],
      ['No recuerdo su nombre.', 'I do not remember his name.', 'I do not remember her name.', 'I do not remember their name.'],
      ['Este era mi juguete favorito.', 'This was my favourite toy.', 'This was my favorite toy.'],
      ['Íbamos al mar cada verano.', 'We used to go to the sea every summer.', 'We went to the sea every summer.'],
    ]),
    L('Big events', [
      ['nacer', 'to be born'],
      ['casarse', 'to get married', 'to marry'],
      ['morir', 'to die'],
      ['boda', 'wedding'],
      ['conocer', 'to meet / to know', 'to meet', 'to know'],
      ['mudarse', 'to move (house)', 'to move', 'to move house'],
    ], [
      ['Nací en 1990.', 'I was born in 1990.'],
      ['Mis padres se conocieron en una fiesta.', 'My parents met at a party.', 'My parents met each other at a party.'],
      ['Se casaron en mayo.', 'They got married in May.', 'They married in May.'],
      ['Mi abuelo murió el año pasado.', 'My grandfather died last year.', 'My grandfather passed away last year.', 'My grandpa died last year.', '=El año pasado murió mi abuelo.'],
      ['La boda fue inolvidable.', 'The wedding was unforgettable.'],
      ['Nos mudamos a la capital en otoño.', 'We moved to the capital in autumn.', 'We moved to the capital in the fall.'],
    ]),
    L('Then and now', [
      ['antes', 'before'],
      ['mientras', 'while'],
      ['todavía', 'still / yet', 'still', 'yet'],
      ['ya', 'already'],
      ['de repente', 'suddenly', 'all of a sudden'],
      ['vida', 'life'],
    ], [
      ['Antes fumaba, pero ya no.', 'I used to smoke, but not anymore.', 'I smoked before, but not anymore.', 'Before, I smoked, but not anymore.'],
      ['Todavía vivo con mis padres.', 'I still live with my parents.', 'I am still living with my parents.'],
      ['Mientras cenábamos, sonó el teléfono.', 'While we were having dinner, the phone rang.', 'While we were eating dinner, the phone rang.', 'The phone rang while we were having dinner.', '=Sonó el teléfono mientras cenábamos.'],
      ['De repente empezó a llover.', 'Suddenly it started to rain.', 'Suddenly it began to rain.', 'Suddenly it started raining.'],
      ['La vida era más sencilla.', 'Life was simpler.', 'Life used to be simpler.'],
      ['Ya no trabajo allí.', 'I no longer work there.', 'I do not work there anymore.'],
    ]),
  ], { title: 'Cómo se conocieron', lines: [
    ['Nieto', 'Abuelo, ¿cómo conociste a la abuela?', 'Grandpa, how did you meet Grandma?'],
    ['Abuelo', 'Yo tenía veinte años y trabajaba en una panadería.', 'I was twenty and worked in a bakery.'],
    ['Nieto', '¿Y ella iba a comprar pan?', 'And she used to go and buy bread?'],
    ['Abuelo', 'Sí, todos los días. Un día le regalé un pastel.', 'Yes, every day. One day I gave her a cake.'],
    ['Nieto', '¿Y qué dijo?', 'And what did she say?'],
    ['Abuelo', 'Dijo que estaba demasiado dulce. Pero volvió al día siguiente.', 'She said it was too sweet. But she came back the next day.'],
  ], q: [['Where did the grandfather work?', ['In a bakery', 'In a school', 'At the market']], ['What did he give her?', ['A cake', 'A flower', 'A letter']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'duele': 'hurts (me duele = it hurts me)', 'duelen': 'hurt (plural)', 'piernas': 'legs', 'lavo': '(I) wash', 'manos': 'hands',
  'abra': 'open (usted)', 'le': '(to) him / her / you', 'necesito': '(I) need', 'tome': 'take (usted)', 'veces': 'times', 'hago': '(I) do / make',
  'ejercicio': 'exercise', 'sientes': '(you) feel', 'siento': '(I) feel (lo siento = I am sorry)', 'bueno': 'good', 'salud': 'health',
  'fumo': '(I) smoke', 'pasa': 'happens (¿qué te pasa? = what is wrong?)', 'desde': 'since / from', 'beba': 'drink (usted)', 'mucha': 'a lot of (f.)',
  'que': 'that / than / which', 'vuelo': 'flight', 'ida': 'way there (ida y vuelta = round trip)', 'vuelta': 'way back / return',
  'quito': 'Quito (capital of Ecuador)', 'pasajeros': 'passengers', 'bajan': '(they) get off / go down', 'nombre': 'name',
  'garcía': 'García (surname)', 'tercer': 'third', 'funciona': '(it) works', 'gustaría': 'would please (me gustaría = I would like)',
  'necesitamos': '(we) need', 'quedarte': 'to stay (you)', 'muchos': 'many', 'turistas': 'tourists', 'irene': 'Irene (name)', 'vega': 'Vega (surname)',
  'pesada': 'heavy (f.)', 'final': 'end', 'pasillo': 'corridor', 'amable': 'kind / nice', 'tenemos': '(we) have', 'once': 'eleven',
  'empleados': 'employees', 'acabo': '(acabo de = I have just)', 'almuerzo': '(I) have lunch / lunch', 'compañeros': 'colleagues', 'malo': 'bad',
  'envié': '(I) sent', 'empiezo': '(I) start', 'hacemos': '(we) do / make', 'termino': '(I) finish', 'llego': '(I) arrive',
  'gana': '(he, she) earns / wins', 'quiere': '(he, she) wants', 'nosotros': 'we / us', 'trabaja': '(he, she) works', 'allí': 'there',
  'habla': '(he, she) speaks', 'lo': 'it / him / the', 'abrir': 'to open', 'bancaria': 'bank (adj.)', 'euros': 'euros', 'firme': 'sign (usted)',
  'llenar': 'to fill in / to fill', 'puede': '(he, she) can', 'argentina': 'Argentina', 'cuál': 'which / what', 'sellos': 'stamps',
  'escribo': '(I) write', 'recibí': '(I) received', 'tarda': 'takes (time)', 'llegar': 'to arrive', 'rota': 'broken (f.)',
  'rompió': 'broke (se me rompió = it broke)', 'cuándo': 'when?', 'va': '(he, she) goes', 'estar': 'to be', 'viene': '(he, she) comes',
  'ruido': 'noise', 'raro': 'strange', 'cayó': 'fell (se me cayó = I dropped it)', 'déjeme': 'let me', 'cambiarla': 'to change it (f.)',
  'ochenta': 'eighty', 'tomates': 'tomatoes', 'papas': 'potatoes', 'deme': 'give me (usted)', 'cebollas': 'onions', 'mercado': 'market',
  'corta': 'cut', 'mezcla': 'mix', 'añade': 'add', 'sopa': 'soup', 'necesita': '(he, she, it) needs', 'pongas': '(no pongas = do not put)',
  'pon': 'put', 'platos': 'plates / dishes', 'falta': 'is missing', 'ten': 'have (ten cuidado = be careful)', 'cuidado': 'care', 'caliente': 'hot',
  'pásame': 'pass me', 'primero': 'first', 'ponlas': 'put them', 'amor': 'love', 'enojada': 'angry (f.)', 'perros': 'dogs',
  'preocupada': 'worried (f.)', 'mí': 'me (after por, para…)', 'pongo': '(I) put (me pongo = I get / become)', 'examen': 'exam',
  'creo': '(I) think / believe', 'acuerdo': 'agreement (estar de acuerdo = to agree)', 'pareció': 'seemed', 'aburrida': 'boring / bored (f.)',
  'opinas': '(you) think', 'prefiero': '(I) prefer', 'quedarme': 'to stay (me)', 'vine': '(I) came', 'estaba': '(I, he, she) was', 'eso': 'that',
  'quedo': '(me quedo = I stay)', 'puedes': '(you) can', 'callado': 'quiet', 'otro': 'other / another', 'encontró': '(he, she) found',
  'tan': 'so / as', 'tanto': 'so much / as much', 'canción': 'song', 'actriz': 'actress', 'famosa': 'famous (f.)', 'facilísimo': 'very easy',
  'ruidosa': 'noisy (f.)', 'centro': 'centre', 'precioso': 'beautiful', 'playas': 'beaches', 'norte': 'north', 'limpias': 'clean (f. pl.)',
  'vivimos': '(we) live / lived', 'edificio': 'building', 'carros': 'cars', 'vivir': 'to live', 'cosas': 'things', 'esa': 'that (f.)',
  'todas': 'all (f. pl.)', 'caballos': 'horses', 'corren': '(they) run', 'tío': 'uncle', 'vacas': 'cows', 'ovejas': 'sheep (pl.)',
  'peces': 'fish (pl.)', 'viven': '(they) live', 'nunca': 'never', 'he': '(I) have', 'visto': 'seen', 'oso': 'bear', 'nadamos': '(we) swim / swam',
  'lleno': 'full', 'flores': 'flowers', 'ven': '(they) see / come!', 'estrellas': 'stars', 'nublado': 'cloudy', 'caminamos': '(we) walk / walked',
  'durante': 'for / during', 'horas': 'hours', 'debemos': '(we) must', 'medio': 'half / medium',
  'ambiente': 'atmosphere (medio ambiente = environment)', 'tires': '(no tires = do not throw)', 'grave': 'serious', 'uso': '(I) use',
  'solo': 'only / alone', 'mira': 'look', 'hagas': '(no hagas = do not do / make)', 'bolsa': 'bag', 'tira': '(he, she) throws',
  'partes': 'parts (en todas partes = everywhere)', 'recojo': '(I) pick up', 'tiramos': '(we) throw', 'cuidar': 'to look after', 'lugar': 'place',
  'mando': '(I) send', 'quedé': '(me quedé = I stayed / was left)', 'sin': 'without', 'apaga': 'turn off', 'teléfono': 'telephone', 'nadie': 'nobody',
  'contesta': '(he, she) answers', 'hablando': 'talking', 'wifi': 'wifi', 'olvidé': '(I) forgot', 'casi': 'almost', 'todo': 'everything / all',
  'línea': 'line', 'lenta': 'slow (f.)', 'aplicación': 'app', 'leí': '(I) read (past)', 'internet': 'internet', 'escuchaste': '(you) heard',
  'lee': '(he, she) reads', 'cada': 'each / every', 'sucedió': '(it) happened', 've': '(he, she) sees', 'nevar': 'to snow', 'cocino': '(I) cook',
  'apagaste': '(you) turned off', 'módem': 'modem', 'encendí': '(I) turned on', 'otra': 'another / other (f.)', 'vez': 'time (otra vez = again)',
  'papá': 'dad', 'enchufado': 'plugged in', 'vergüenza': 'shame / embarrassment', 'digas': '(no digas = do not say)', 'mandé': '(I) sent',
  'cuando': 'when', 'era': '(I, he, she) was', 'vivía': '(I, he, she) lived', 'contaba': 'told / used to tell', 'cuentos': 'stories',
  'jugábamos': '(we) used to play', 'recuerdo': '(I) remember / memory', 'íbamos': '(we) used to go', 'nací': '(I) was born',
  '1990': 'mil novecientos noventa', 'padres': 'parents', 'conocieron': '(they) met', 'casaron': '(se casaron = they got married)', 'mayo': 'May',
  'murió': '(he, she) died', 'pasado': 'last / past', 'inolvidable': 'unforgettable', 'nos': 'us / ourselves', 'mudamos': '(nos mudamos = we moved)',
  'capital': 'capital', 'fumaba': '(I) used to smoke', 'vivo': '(I) live', 'cenábamos': '(we) were having dinner', 'sonó': 'rang',
  'repente': '(de repente = suddenly)', 'empezó': '(it) started', 'llover': 'to rain', 'sencilla': 'simple (f.)', 'conociste': '(you) met',
  'tenía': '(I, he, she) had', 'trabajaba': '(I, he, she) used to work', 'panadería': 'bakery', 'iba': '(I, he, she) used to go',
  'regalé': '(I) gave (as a present)', 'pastel': 'cake', 'dijo': '(he, she) said', 'dulce': 'sweet', 'volvió': '(he, she) came back',
  'siguiente': 'next / following',
});
})();
