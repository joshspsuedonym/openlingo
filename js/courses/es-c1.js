// OpenLingo: Spanish course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as es.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.es;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>Nouns instead of verbs</h3>
    <p>Formal Spanish turns verbs into nouns: <b>tomar decisiones → la toma de decisiones</b>, <b>gestionar → la gestión</b>, <b>cumplir → el cumplimiento</b>.</p>
    <h3>Given that</h3>
    <p><b>dado que</b> and <b>puesto que</b> + verb, <b>dado / dada</b> + noun: <b>Dada la situación, conviene esperar.</b></p>
    <h3>It is advisable: convenir</h3>
    <p><b>Conviene</b> + infinitive or <b>conviene que</b> + subjunctive: <b>Conviene que lo hablemos</b> = we had better talk about it.</p>`, [
    L('Managing people', [
      ['dirigir', 'to lead / to run', 'to lead', 'to run', 'to direct', 'to manage'],
      ['delegar', 'to delegate'],
      ['motivar', 'to motivate'],
      ['autoridad', 'authority'],
      ['retroalimentación', 'feedback'],
      ['confianza', 'trust / confidence', 'trust', 'confidence'],
    ], [
      ['Un buen líder sabe cuándo delegar.', 'A good leader knows when to delegate.'],
      ['La autoridad no se impone, se gana.', 'Authority is not imposed, it is earned.'],
      ['Sin confianza, ningún equipo funciona por mucho tiempo.', 'Without trust, no team works for long.', 'No team works for long without trust.'],
      ['Los empleados piden retroalimentación con más frecuencia.', 'Employees are asking for feedback more often.', 'Employees ask for feedback more often.', 'Employees are asking for more frequent feedback.'],
      ['Es difícil motivar a quien no cree en el proyecto.', 'It is hard to motivate someone who does not believe in the project.', 'It is difficult to motivate someone who does not believe in the project.', 'It is hard to motivate people who do not believe in the project.'],
    ]),
    L('Meetings', [
      ['orden del día', 'agenda'],
      ['acta', 'minutes (of a meeting)', 'minutes'],
      ['postergar', 'to postpone', 'to put off'],
      ['unanimidad', 'unanimity'],
      ['plantear', 'to raise (a topic)', 'to raise', 'to bring up', 'to pose'],
      ['asistir', 'to attend'],
    ], [
      ['El primer punto del orden del día es el presupuesto.', 'The first item on the agenda is the budget.'],
      ['¿Quién va a redactar el acta?', 'Who is going to write the minutes?', 'Who is going to write up the minutes?', 'Who is going to take the minutes?'],
      ['La decisión se tomó por unanimidad.', 'The decision was made unanimously.', 'The decision was taken unanimously.'],
      ['Quisiera plantear una duda antes de seguir.', 'I would like to raise a question before we go on.', 'I would like to raise a question before continuing.', 'I would like to raise a doubt before continuing.'],
      ['Se postergó la reunión hasta nuevo aviso.', 'The meeting was postponed until further notice.', 'The meeting has been postponed until further notice.'],
      ['La mitad de los convocados no asistió.', 'Half of those invited did not attend.', 'Half of the people called did not attend.'],
    ]),
    L('Making decisions', [
      ['toma de decisiones', 'decision-making'],
      ['asumir', 'to take on / to assume', 'to take on', 'to assume', 'to accept'],
      ['dado que', 'given that', 'since'],
      ['prioridad', 'priority'],
      ['convenir', 'to be advisable / to suit', 'to be advisable', 'to suit'],
      ['desenlace', 'outcome / ending', 'outcome', 'ending'],
    ], [
      ['La toma de decisiones es lo más duro de mi trabajo.', 'Decision-making is the hardest part of my job.', 'Making decisions is the hardest part of my job.'],
      ['Dado que el plazo es corto, esta es nuestra prioridad.', 'Given that the deadline is short, this is our priority.', 'Since the deadline is short, this is our priority.'],
      ['Conviene que lo hablemos con calma.', 'We had better talk about it calmly.', 'It would be best to talk it over calmly.', 'We should talk about it calmly.'],
      ['¿Quién asumirá la responsabilidad si fracasamos?', 'Who will take responsibility if we fail?', 'Who will assume responsibility if we fail?'],
      ['Nadie puede garantizar el desenlace.', 'Nobody can guarantee the outcome.', 'No one can guarantee the outcome.'],
    ]),
  ], { title: 'Una oficina nueva', lines: [
    ['Beatriz', 'Hay que decidirlo hoy: ¿abrimos una oficina en Rosario?', 'We have to decide today: are we opening an office in Rosario?'],
    ['Mauricio', 'He revisado los costos. Los dos primeros años tendríamos pérdidas.', 'I have gone over the costs. For the first two years we would make a loss.'],
    ['Beatriz', 'Pero allí hay muy buenos profesionales y poca competencia.', 'But there are very good professionals there and little competition.'],
    ['Mauricio', 'De acuerdo, aunque no estamos en condiciones de dirigir dos equipos a la vez.', 'Agreed, although we are in no position to lead two teams at once.'],
    ['Beatriz', 'Por eso convendría contratar a alguien de la zona.', 'That is why it would be best to hire someone from the area.'],
    ['Mauricio', 'Dado el riesgo, yo empezaría con un equipo pequeño.', 'Given the risk, I would start with a small team.'],
    ['Beatriz', 'Me parece sensato. Cinco personas, y dentro de un año evaluamos.', 'That seems sensible. Five people, and in a year we assess it.'],
    ['Mauricio', 'Entonces queda decidido. Yo redacto el acta.', 'Then it is decided. I will write the minutes.'],
  ], q: [['What would happen in the first two years?', ['They would make a loss', 'Profits would double', 'They would hire fifty people']], ['What worries Mauricio?', ['Leading two teams at once', 'The lack of professionals', 'The weather in Rosario']], ['What do they decide?', ['To start with a small team', 'To wait a year', 'To close the main office']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Conceding a point</h3>
    <p><b>Si bien</b> = although, and <b>es cierto que … ahora bien</b> = it is true that … that said: <b>Si bien es caro, resulta rentable.</b></p>
    <h3>However + adjective</h3>
    <p><b>Por muy</b> + adjective + <b>que</b> + subjunctive: <b>Por muy convincente que suene, no es cierto.</b></p>
    <h3>Not even</h3>
    <p><b>ni siquiera</b> = not even: <b>Ni siquiera leyó el informe.</b></p>`, [
    L('Making a case', [
      ['argumentar', 'to argue (a case)', 'to argue', 'to make a case'],
      ['convincente', 'convincing', 'persuasive'],
      ['afirmación', 'claim / statement', 'claim', 'statement', 'assertion'],
      ['respaldar', 'to back up', 'to support', 'to back'],
      ['refutar', 'to refute', 'to rebut'],
      ['ejemplo', 'example'],
    ], [
      ['Una afirmación sin pruebas no es más que una opinión.', 'A claim without evidence is nothing more than an opinion.', 'A claim without evidence is just an opinion.'],
      ['Respalda sus ideas con ejemplos concretos.', 'She backs up her ideas with concrete examples.', 'He backs up his ideas with concrete examples.', 'He supports his ideas with concrete examples.', 'She supports her ideas with concrete examples.'],
      ['Por muy convincente que suene, no es cierto.', 'However convincing it may sound, it is not true.', 'No matter how convincing it sounds, it is not true.'],
      ['Refutó el argumento en dos frases.', 'She refuted the argument in two sentences.', 'He refuted the argument in two sentences.'],
      ['No basta con tener razón, hay que saber argumentar.', 'It is not enough to be right, you have to know how to argue.', 'Being right is not enough, you have to know how to argue.'],
    ]),
    L('Rhetoric', [
      ['discurso', 'speech'],
      ['retórica', 'rhetoric'],
      ['exagerar', 'to exaggerate'],
      ['conmover', 'to move (emotionally)', 'to move', 'to touch'],
      ['repetición', 'repetition'],
      ['oyente', 'listener'],
    ], [
      ['El discurso conmovió hasta a sus rivales.', 'The speech moved even her rivals.', 'The speech moved even his rivals.'],
      ['La repetición es la herramienta más vieja de la retórica.', 'Repetition is the oldest tool of rhetoric.', 'Repetition is the oldest tool in rhetoric.'],
      ['Exagera tanto que ya nadie le cree.', 'He exaggerates so much that nobody believes him anymore.', 'She exaggerates so much that nobody believes her anymore.', 'He exaggerates so much that no one believes him anymore.'],
      ['Un buen orador escucha a sus oyentes.', 'A good speaker listens to his listeners.', 'A good speaker listens to their audience.', 'A good speaker listens to their listeners.'],
      ['Detrás de tantas palabras bonitas no había nada.', 'Behind so many pretty words there was nothing.', 'Behind all those pretty words there was nothing.'],
    ]),
    L('Conceding', [
      ['admitir', 'to admit'],
      ['objeción', 'objection'],
      ['si bien', 'although', 'even though'],
      ['matizar', 'to qualify (add nuance)', 'to qualify', 'to clarify'],
      ['rotundo', 'categorical / outright', 'categorical', 'outright', 'emphatic'],
      ['ni siquiera', 'not even'],
    ], [
      ['Si bien es caro, a la larga resulta rentable.', 'Although it is expensive, it pays off in the long run.', 'Although it is expensive, in the long run it is profitable.'],
      ['Admito que no había pensado en esa objeción.', 'I admit that I had not thought of that objection.', 'I admit I had not thought of that objection.'],
      ['Quisiera matizar lo que dije ayer.', 'I would like to qualify what I said yesterday.', 'I would like to clarify what I said yesterday.'],
      ['Ni siquiera se molestó en leer el informe.', 'He did not even bother to read the report.', 'She did not even bother to read the report.'],
      ['La respuesta fue un no rotundo.', 'The answer was an outright no.', 'The answer was a categorical no.', 'The answer was an emphatic no.'],
    ]),
  ], { title: 'El discurso de boda', lines: [
    ['Lorena', 'Escuché tu discurso. Tiene ocho páginas, papá.', 'I heard your speech. It is eight pages long, Dad.'],
    ['Papá', 'Admito que es un poco extenso.', 'I admit it is a little long.'],
    ['Lorena', 'Si bien es muy bonito, empieza con el Imperio romano.', 'Although it is lovely, it starts with the Roman Empire.'],
    ['Papá', 'Es para dar contexto.', 'It is to give context.'],
    ['Lorena', 'Nadie te va a escuchar tanto rato, por muy bien que hables.', 'Nobody will listen to you for that long, however well you speak.'],
    ['Papá', '¿Y qué quieres que diga?', 'And what do you want me to say?'],
    ['Lorena', 'Di que nos quieres y que la barra está abierta.', 'Say that you love us and that the bar is open.'],
    ['Papá', 'Tienes razón. Es el argumento más convincente que he oído.', 'You are right. It is the most convincing argument I have heard.'],
  ], q: [['What is wrong with the speech?', ['It is too long', 'It is too sad', 'It is not finished']], ['Where does the speech begin?', ['With the Roman Empire', "With the bride's birth", 'With a joke']], ['What should he say, according to Lorena?', ['That he loves them and the bar is open', 'That the food is ready', 'That he is sorry']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official se</h3>
    <p>Official texts avoid naming people: <b>Se ruega guardar silencio</b> = silence please; <b>Se le comunica que…</b> = you are hereby informed that…</p>
    <h3>Formal connectors</h3>
    <p><b>en virtud de</b> = by virtue of, <b>conforme a</b> = in accordance with, <b>mediante</b> = by means of.</p>
    <h3>Whoever: quien</h3>
    <p><b>Quien incumpla la norma será multado</b> = whoever breaks the rule will be fined. Laws use the subjunctive for cases that may arise.</p>`, [
    L('Bureaucracy', [
      ['trámite', 'procedure / paperwork', 'procedure', 'paperwork'],
      ['solicitud', 'application / request', 'application', 'request'],
      ['vigente', 'in force / valid', 'in force', 'valid', 'current'],
      ['funcionario', 'civil servant', 'official'],
      ['sello oficial', 'official stamp'],
      ['ventanilla', 'counter / window', 'counter', 'window'],
    ], [
      ['El trámite tarda entre dos y seis meses.', 'The procedure takes between two and six months.', 'The paperwork takes between two and six months.'],
      ['Me mandaron de una ventanilla a otra.', 'They sent me from one counter to another.', 'I was sent from one counter to another.'],
      ['Su solicitud ha sido rechazada por falta de documentos.', 'Your application has been rejected for lack of documents.', 'Your application has been rejected due to missing documents.'],
      ['El pasaporte debe estar vigente.', 'The passport must be valid.'],
      ['El funcionario ni levantó la vista.', 'The official did not even look up.', 'The civil servant did not even look up.'],
    ]),
    L('Rules and regulations', [
      ['norma', 'rule / standard', 'rule', 'standard', 'norm'],
      ['reglamento', 'regulations', 'rules'],
      ['infringir', 'to break (a rule)', 'to break', 'to infringe', 'to violate'],
      ['sanción', 'penalty / sanction', 'penalty', 'sanction'],
      ['vigilar', 'to watch over / to monitor', 'to watch', 'to monitor'],
      ['excepción', 'exception'],
    ], [
      ['Quien infrinja el reglamento perderá la licencia.', 'Whoever breaks the regulations will lose their licence.', 'Whoever breaks the rules will lose their license.', 'Anyone who breaks the regulations will lose their license.'],
      ['La norma se aplica a todos sin excepción.', 'The rule applies to everyone without exception.'],
      ['La sanción puede llegar a mil dólares.', 'The penalty can reach a thousand dollars.', 'The penalty can be as much as one thousand dollars.', 'The penalty can reach one thousand dollars.'],
      ['¿Y quién vigila a los que vigilan?', 'And who watches the watchers?', 'And who watches those who watch?', 'And who monitors those who monitor?'],
      ['El reglamento prohíbe expresamente su uso.', 'The regulations expressly forbid its use.', 'The regulations expressly prohibit its use.'],
    ]),
    L('Official language', [
      ['mediante', 'by means of', 'through'],
      ['conforme a', 'in accordance with', 'according to'],
      ['comunicado', 'official statement', 'statement', 'communiqué'],
      ['el presente', 'this (document)', 'the present'],
      ['ciudadano', 'citizen'],
      ['constar', 'to be on record'],
    ], [
      ['Se le comunica que su solicitud fue aprobada.', 'You are hereby informed that your application was approved.', 'You are informed that your application was approved.', 'We inform you that your application was approved.'],
      ['El pago se realizará mediante transferencia.', 'Payment will be made by bank transfer.', 'Payment will be made by transfer.'],
      ['Conforme a la ley, tiene diez días para responder.', 'In accordance with the law, you have ten days to reply.', 'According to the law, you have ten days to respond.'],
      ['Que conste que yo avisé.', 'Let the record show that I warned you.', 'Just for the record, I did warn you.', 'For the record, I warned you.'],
      ['Los ciudadanos merecen un lenguaje claro.', 'Citizens deserve clear language.'],
    ]),
  ], { title: 'El certificado', lines: [
    ['Funcionaria', 'Le falta el certificado de vida.', 'You are missing the proof-of-life certificate.'],
    ['Anselmo', '¿De vida? Señora, estoy aquí delante.', 'Of life? Madam, I am right here in front of you.'],
    ['Funcionaria', 'Conforme al reglamento, debe constar por escrito.', 'In accordance with the regulations, it must be on record in writing.'],
    ['Anselmo', '¿Y quién lo firma?', 'And who signs it?'],
    ['Funcionaria', 'Un funcionario que lo haya visto con vida.', 'An official who has seen you alive.'],
    ['Anselmo', '¿Usted me está viendo?', 'Are you seeing me?'],
    ['Funcionaria', 'Claro que sí. Pero la ventanilla de certificados es la doce.', 'Of course I am. But the counter for certificates is number twelve.'],
    ['Anselmo', 'Entonces voy corriendo, antes de que deje de ser cierto.', 'Then I will run, before it stops being true.'],
  ], q: [['What document is missing?', ['Proof that he is alive', 'His passport', 'A bank statement']], ["Why can't the official help?", ['It is a different counter', 'She does not believe him', 'The office is closing']], ['What is the joke at the end?', ['He might die before he gets there', 'He has lost his papers', 'He knows the official']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>Tending to</h3>
    <p><b>tender a</b> and <b>soler</b> + infinitive: <b>Tendemos a recordar lo malo</b> = we tend to remember the bad.</p>
    <h3>Verbs of change</h3>
    <p><b>quedarse</b> + adjective for a resulting state: <b>quedarse sorprendido, callado, dormido</b>. <b>Llegar a ser</b> = to become after a long process.</p>
    <h3>As much as</h3>
    <p><b>Por más que</b> + indicative for a fact: <b>Por más que lo intento, no lo consigo</b> = however hard I try, I do not manage it.</p>`, [
    L('Emotions', [
      ['ira', 'anger', 'rage', 'wrath'],
      ['envidia', 'envy'],
      ['alivio', 'relief'],
      ['angustia', 'anguish / distress', 'anguish', 'distress'],
      ['desahogarse', 'to let off steam / to vent', 'to vent', 'to let off steam', 'to get it off your chest'],
      ['soledad', 'loneliness / solitude', 'loneliness', 'solitude'],
    ], [
      ['Sentí un alivio enorme al oír su voz.', 'I felt enormous relief on hearing his voice.', 'I felt enormous relief on hearing her voice.', 'I felt a huge relief when I heard her voice.', 'I felt a huge relief when I heard his voice.'],
      ['A veces uno solo necesita desahogarse.', 'Sometimes you just need to vent.', 'Sometimes one just needs to vent.', 'Sometimes you just need to let off steam.'],
      ['La envidia dice más de quien la siente.', 'Envy says more about the person who feels it.', 'Envy says more about whoever feels it.'],
      ['La soledad elegida no duele.', 'Chosen solitude does not hurt.', 'Solitude does not hurt when it is chosen.'],
      ['No tomes la ira por valentía.', 'Do not mistake anger for courage.', 'Do not mistake anger for bravery.'],
    ]),
    L('Thinking', [
      ['mente', 'mind'],
      ['prejuicio', 'prejudice / bias', 'prejudice', 'bias'],
      ['memoria', 'memory'],
      ['percibir', 'to perceive'],
      ['inconsciente', 'unconscious'],
      ['tender a', 'to tend to'],
    ], [
      ['Tendemos a recordar lo malo mejor que lo bueno.', 'We tend to remember the bad better than the good.', 'We tend to remember bad things better than good things.'],
      ['La memoria no graba, reconstruye.', 'Memory does not record, it reconstructs.'],
      ['Todos tenemos prejuicios inconscientes.', 'We all have unconscious biases.', 'We all have unconscious prejudices.'],
      ['Percibimos lo que esperamos ver.', 'We perceive what we expect to see.'],
      ['La mente se cansa igual que el cuerpo.', 'The mind gets tired just like the body.', 'The mind tires just as the body does.', 'The mind gets tired just as the body does.'],
    ]),
    L('Behaviour', [
      ['comportamiento', 'behaviour', 'behavior'],
      ['adicción', 'addiction'],
      ['recompensa', 'reward'],
      ['autoestima', 'self-esteem'],
      ['impulso', 'impulse'],
      ['superar', 'to overcome / to exceed', 'to overcome', 'to get over', 'to exceed'],
    ], [
      ['Por más que lo intento, no logro concentrarme.', 'However hard I try, I cannot concentrate.', 'No matter how hard I try, I cannot concentrate.', 'However hard I try, I cannot manage to concentrate.'],
      ['Superó su adicción con la ayuda de sus hijos.', 'She overcame her addiction with the help of her children.', 'He overcame his addiction with the help of his children.'],
      ['Actuó por impulso y se arrepintió enseguida.', 'He acted on impulse and regretted it immediately.', 'She acted on impulse and regretted it immediately.', 'He acted on impulse and regretted it at once.'],
      ['Los niños repiten el comportamiento de los adultos.', 'Children repeat the behaviour of adults.', 'Children copy the behaviour of adults.', "Children repeat adults' behavior."],
      ['Un elogio vale más que una recompensa.', 'Praise is worth more than a reward.', 'A compliment is worth more than a reward.'],
    ]),
  ], { title: 'La sesión', lines: [
    ['Terapeuta', 'La semana pasada hablamos de su costumbre de pedir perdón.', 'Last week we talked about your habit of apologising.'],
    ['Ignacio', 'Sí, perdón.', 'Yes, sorry.'],
    ['Terapeuta', '¿Se da cuenta de que acaba de hacerlo?', 'Do you realise you have just done it?'],
    ['Ignacio', 'Ay, perdón. Digo… Es más fuerte que yo.', 'Oh, sorry. I mean… I cannot help it.'],
    ['Terapeuta', '¿Desde cuándo le pasa?', 'How long has this been happening?'],
    ['Ignacio', 'Desde niño. En mi casa, el que pedía perdón primero cenaba tranquilo.', 'Since I was a child. In my house, whoever apologised first had dinner in peace.'],
    ['Terapeuta', 'Eso tiene mucho sentido. ¿Y hoy, de qué se protege?', 'That makes a lot of sense. And today, what are you protecting yourself from?'],
    ['Ignacio', 'No lo sé. Y esta vez no voy a disculparme por no saberlo.', 'I do not know. And this time I am not going to apologise for not knowing.'],
  ], q: [["What is Ignacio's habit?", ['Apologising all the time', 'Arriving late', 'Lying']], ['Where did it start?', ['At home, as a child', 'At work', 'At school']], ['How does the scene end?', ['He refuses to apologise', 'He leaves angry', 'He falls asleep']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Whose: cuyo</h3>
    <p><b>cuyo, cuya, cuyos, cuyas</b> agree with the thing owned: <b>un país cuya economía depende del cobre</b>.</p>
    <h3>As … as: tanto … como</h3>
    <p><b>Tanto los ricos como los pobres</b> = both the rich and the poor.</p>
    <h3>In so far as</h3>
    <p><b>en la medida en que</b> = in so far as: <b>El acuerdo sirve en la medida en que se cumpla.</b></p>`, [
    L('Globalisation', [
      ['globalización', 'globalisation', 'globalization'],
      ['mercancía', 'goods / merchandise', 'goods', 'merchandise'],
      ['mano de obra', 'labour / workforce', 'labour', 'labor', 'workforce', 'manpower'],
      ['trasladar', 'to move / to transfer', 'to move', 'to transfer', 'to relocate'],
      ['frenar', 'to slow down / to brake', 'to slow down', 'to brake', 'to curb'],
      ['interdependencia', 'interdependence'],
    ], [
      ['La empresa trasladó la producción a otro continente.', 'The company moved production to another continent.', 'The company relocated production to another continent.'],
      ['Buscan mano de obra barata.', 'They are looking for cheap labour.', 'They are looking for cheap labor.'],
      ['Las mercancías cruzan fronteras que las personas no pueden cruzar.', 'Goods cross borders that people cannot cross.'],
      ['Tanto los defensores como los críticos tienen algo de razón.', 'Both the supporters and the critics are partly right.', 'Both supporters and critics have a point.', 'Both the defenders and the critics are partly right.'],
      ['Un solo barco atascado frenó el comercio mundial.', 'A single stuck ship slowed down world trade.', 'One stuck ship slowed down world trade.'],
    ]),
    L('International relations', [
      ['tratado', 'treaty'],
      ['aliado', 'ally'],
      ['soberanía', 'sovereignty'],
      ['diplomático', 'diplomat / diplomatic', 'diplomat', 'diplomatic'],
      ['amenaza', 'threat'],
      ['mediar', 'to mediate'],
    ], [
      ['Los dos países firmaron un tratado de paz.', 'The two countries signed a peace treaty.'],
      ['Un país pequeño se ofreció a mediar.', 'A small country offered to mediate.'],
      ['La isla reclama su soberanía desde hace décadas.', 'The island has claimed its sovereignty for decades.', 'The island has been claiming its sovereignty for decades.'],
      ['Ayer eran enemigos; hoy son aliados.', 'Yesterday they were enemies; today they are allies.'],
      ['La amenaza bastó para evitar el conflicto.', 'The threat was enough to avoid the conflict.', 'The threat was enough to prevent the conflict.'],
      ['Expulsaron a tres diplomáticos.', 'They expelled three diplomats.', 'Three diplomats were expelled.'],
    ]),
    L('Development', [
      ['desarrollo', 'development'],
      ['materia prima', 'raw material'],
      ['cobre', 'copper'],
      ['ayuda humanitaria', 'humanitarian aid'],
      ['corrupción', 'corruption'],
      ['cooperar', 'to cooperate'],
    ], [
      ['Es un país cuya economía depende del cobre.', 'It is a country whose economy depends on copper.'],
      ['Exportan materias primas e importan productos caros.', 'They export raw materials and import expensive products.'],
      ['La corrupción frena el desarrollo.', 'Corruption slows down development.', 'Corruption holds back development.', 'Corruption hinders development.'],
      ['La ayuda humanitaria no llegó a quienes la necesitaban.', 'The humanitarian aid did not reach those who needed it.', 'Humanitarian aid did not reach those who needed it.'],
      ['Nadie se desarrolla solo: hay que cooperar.', 'Nobody develops alone: we have to cooperate.', 'No one develops alone: we have to cooperate.', 'Nobody develops alone: you have to cooperate.'],
    ]),
  ], { title: 'La camiseta', lines: [
    ['Alumna', 'Profe, ¿de dónde viene mi camiseta?', 'Teacher, where does my T-shirt come from?'],
    ['Profesor', 'Buena pregunta. ¿Qué dice la etiqueta?', 'Good question. What does the label say?'],
    ['Alumna', 'Hecha en Bangladés.', 'Made in Bangladesh.'],
    ['Profesor', 'Pero el algodón se cultivó en Brasil y el diseño se hizo en Suecia.', 'But the cotton was grown in Brazil and the design was made in Sweden.'],
    ['Alumna', 'O sea que ha viajado más que yo.', 'So it has travelled more than I have.'],
    ['Profesor', 'Muchísimo más. ¿Y cuánto te costó?', 'A great deal more. And how much did it cost you?'],
    ['Alumna', 'Cinco dólares. ¿Quién gana dinero con eso?', 'Five dollars. Who makes money from that?'],
    ['Profesor', 'Esa, justamente, es la tarea para el lunes.', 'That, precisely, is the homework for Monday.'],
  ], q: [['Where was the cotton grown?', ['Brazil', 'Bangladesh', 'Sweden']], ['What surprises the student?', ['How far the T-shirt has travelled', 'How expensive it was', 'How old it is']], ['What is the homework?', ['Who profits from the T-shirt', 'Drawing a map', 'Designing a label']]] }),

  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>As a consequence</h3>
    <p><b>de ahí que</b> + subjunctive = hence: <b>De ahí que muchos desconfíen</b> = hence many people are distrustful.</p>
    <h3>It is worth asking</h3>
    <p><b>cabe preguntarse si</b> = one may ask whether. <b>Cabe destacar que</b> = it is worth noting that.</p>
    <h3>Without + que</h3>
    <p><b>sin que</b> + subjunctive = without someone doing: <b>Nos vigilan sin que lo sepamos.</b></p>`, [
    L('Artificial intelligence', [
      ['inteligencia artificial', 'artificial intelligence'],
      ['algoritmo', 'algorithm'],
      ['sesgo', 'bias'],
      ['entrenar', 'to train'],
      ['sustituir', 'to replace', 'to substitute'],
      ['herramienta', 'tool'],
    ], [
      ['El algoritmo aprendió nuestros prejuicios.', 'The algorithm learned our prejudices.', 'The algorithm learned our biases.'],
      ['La entrenaron con millones de textos.', 'They trained it on millions of texts.', 'It was trained on millions of texts.', 'They trained it with millions of texts.'],
      ['Una herramienta no es buena ni mala por sí misma.', 'A tool is neither good nor bad in itself.'],
      ['¿Nos va a sustituir o nos va a ayudar?', 'Is it going to replace us or help us?', 'Will it replace us or help us?'],
      ['El sesgo está en los datos; de ahí que cueste verlo.', 'The bias is in the data; that is why it is hard to see.', 'The bias is in the data; hence it is hard to see.'],
    ]),
    L('Privacy', [
      ['privacidad', 'privacy'],
      ['rastro', 'trace / trail', 'trace', 'trail'],
      ['consentimiento', 'consent'],
      ['filtración', 'leak (of data)', 'leak'],
      ['almacenar', 'to store'],
      ['vigilancia', 'surveillance'],
    ], [
      ['Nos vigilan sin que lo sepamos.', 'They watch us without our knowing.', 'They are watching us without us knowing it.', 'We are being watched without knowing it.'],
      ['Todo lo que hacemos en línea deja rastro.', 'Everything we do online leaves a trace.', 'Everything we do online leaves a trail.'],
      ['Nadie lee las condiciones antes de dar su consentimiento.', 'Nobody reads the terms before giving their consent.', 'No one reads the terms before giving their consent.'],
      ['Una filtración expuso los datos de miles de clientes.', 'A leak exposed the data of thousands of customers.', 'A leak exposed the data of thousands of clients.'],
      ['¿Dónde se almacenan nuestras fotos?', 'Where are our photos stored?'],
      ['La vigilancia constante cambia nuestra forma de actuar.', 'Constant surveillance changes the way we act.', 'Constant surveillance changes how we act.'],
    ]),
    L('Responsibility', [
      ['responsabilidad', 'responsibility'],
      ['ética', 'ethics'],
      ['transparencia', 'transparency'],
      ['cabe preguntarse', 'one may ask', 'it is worth asking'],
      ['rendir cuentas', 'to be held accountable', 'to be accountable'],
      ['consecuencia', 'consequence'],
    ], [
      ['Cabe preguntarse quién responde por el error.', 'One may ask who answers for the mistake.', 'It is worth asking who is responsible for the error.', 'One may ask who is responsible for the mistake.'],
      ['Las grandes empresas deben rendir cuentas.', 'Big companies must be held accountable.', 'Large companies must be accountable.'],
      ['Que algo sea posible no significa que sea correcto.', 'Just because something is possible does not mean it is right.', 'That something is possible does not mean it is right.'],
      ['Pedimos transparencia, no promesas.', 'We ask for transparency, not promises.', 'We want transparency, not promises.'],
      ['Nadie previó las consecuencias.', 'Nobody foresaw the consequences.', 'No one foresaw the consequences.'],
    ]),
  ], { title: 'El asistente', lines: [
    ['Renata', 'Le pedí al asistente que escribiera la carta de condolencias.', 'I asked the assistant to write the letter of condolence.'],
    ['Octavio', '¿A una máquina? ¿Para la tía Elvira?', 'A machine? For Aunt Elvira?'],
    ['Renata', 'Quedó preciosa. Mejor que cualquier cosa mía.', 'It turned out beautifully. Better than anything of mine.'],
    ['Octavio', 'Eso no lo dudo. Pero ella va a creer que la escribiste tú.', 'I do not doubt that. But she will think you wrote it.'],
    ['Renata', '¿Y qué daño hace?', 'And what harm does it do?'],
    ['Octavio', 'Ninguno, quizás. Aunque lo que consuela no es la prosa, sino el rato que alguien te dedicó.', 'None, perhaps. Although what comforts you is not the prose, but the time someone gave you.'],
    ['Renata', 'Entonces la voy a copiar a mano.', 'Then I will copy it out by hand.'],
    ['Octavio', 'O escribe dos líneas tuyas, con faltas y todo.', 'Or write two lines of your own, mistakes and all.'],
  ], q: [['What did the assistant write?', ['A letter of condolence', 'A speech', 'A school essay']], ['What does Octavio think comforts people?', ['The time someone gives', 'Beautiful prose', 'A long letter']], ['What does he suggest?', ['Writing two lines herself', 'Sending flowers', 'Using another assistant']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>Literary past: -se</h3>
    <p>The past subjunctive has a second form in <b>-se</b>: <b>hablara = hablase, fuera = fuese</b>. It means the same and is common in writing.</p>
    <h3>Adjective before the noun</h3>
    <p>Placing it first adds feeling or changes the meaning: <b>un viejo amigo</b> (a friend of many years), <b>un amigo viejo</b> (an elderly friend); <b>un pobre hombre</b> (an unlucky man), <b>un hombre pobre</b> (a man without money).</p>
    <h3>Idioms with parts of the body</h3>
    <p><b>tomar el pelo</b> = to pull someone's leg, <b>costar un ojo de la cara</b> = to cost a fortune.</p>`, [
    L('Style', [
      ['prosa', 'prose'],
      ['metáfora', 'metaphor'],
      ['narrador', 'narrator'],
      ['tono', 'tone'],
      ['párrafo', 'paragraph'],
      ['conciso', 'concise'],
    ], [
      ['El narrador nos miente desde el primer párrafo.', 'The narrator lies to us from the first paragraph.', 'The narrator has been lying to us since the first paragraph.'],
      ['Una buena metáfora ilumina; una mala estorba.', 'A good metaphor illuminates; a bad one gets in the way.'],
      ['Su prosa es concisa y sin adornos.', 'Her prose is concise and unadorned.', 'His prose is concise and unadorned.', 'Her prose is concise and without ornament.'],
      ['El tono cambia por completo en el último capítulo.', 'The tone changes completely in the last chapter.', 'The tone changes completely in the final chapter.'],
      ['Escribir bien es, sobre todo, tachar.', 'Writing well is, above all, crossing out.', 'To write well is, above all, to cross out.'],
    ]),
    L('Idioms', [
      ['modismo', 'idiom'],
      ['tomar el pelo', "to pull someone's leg", 'to tease'],
      ['meter la pata', 'to put your foot in it', 'to mess up'],
      ['estar en las nubes', 'to have your head in the clouds', 'to be daydreaming'],
      ['dar en el clavo', 'to hit the nail on the head'],
      ['ponerse las pilas', 'to get your act together', 'to get moving'],
    ], [
      ['¿Me estás tomando el pelo?', 'Are you pulling my leg?', 'Are you teasing me?', 'Are you kidding me?'],
      ['Metí la pata al preguntar por su exmarido.', 'I put my foot in it by asking about her ex-husband.', 'I put my foot in it when I asked about her ex-husband.'],
      ['Diste en el clavo con esa observación.', 'You hit the nail on the head with that remark.', 'You hit the nail on the head with that observation.'],
      ['Si no nos ponemos las pilas, no terminamos nunca.', 'If we do not get our act together, we will never finish.', 'If we do not get moving, we will never finish.'],
      ['Perdona, estaba en las nubes.', 'Sorry, my head was in the clouds.', 'Sorry, I was daydreaming.', 'Sorry, I had my head in the clouds.'],
    ]),
    L('The classics', [
      ['clásico', 'classic', 'classical'],
      ['caballero', 'knight / gentleman', 'knight', 'gentleman'],
      ['molino', 'windmill / mill', 'windmill', 'mill'],
      ['gigante', 'giant'],
      ['locura', 'madness'],
      ['cordura', 'sanity'],
    ], [
      ['Don Quijote confundió los molinos con gigantes.', 'Don Quixote mistook the windmills for giants.'],
      ['Un clásico nunca termina de decir lo que tiene que decir.', 'A classic never finishes saying what it has to say.'],
      ['Se volvió loco de tanto leer novelas de caballeros.', 'He went mad from reading so many novels about knights.', 'He went crazy from reading so many novels about knights.', 'He went mad from reading so many knight novels.'],
      ['Hay más cordura en su locura que en nuestra prudencia.', 'There is more sanity in his madness than in our prudence.', 'There is more sanity in his madness than in our caution.'],
      ['Ojalá todos los clásicos fuesen tan divertidos.', 'If only all classics were so entertaining.', 'I wish all classics were so funny.', 'I wish all the classics were this funny.', 'I wish all classics were this entertaining.'],
    ]),
  ], { title: 'El club de lectura', lines: [
    ['Amparo', '¿Todos terminaron la novela?', 'Did everyone finish the novel?'],
    ['Rogelio', 'Yo la terminé en un día. No pude soltarla.', 'I finished it in a day. I could not put it down.'],
    ['Amparo', '¿Y qué opinas del narrador?', 'And what do you think of the narrator?'],
    ['Rogelio', 'Me pareció muy honesto. Le creí todo.', 'He seemed very honest to me. I believed everything he said.'],
    ['Amparo', 'Rogelio, el narrador es el asesino.', 'Rogelio, the narrator is the murderer.'],
    ['Rogelio', '¿Cómo que el asesino? ¿Dónde dice eso?', 'What do you mean, the murderer? Where does it say that?'],
    ['Amparo', 'En la última página.', 'On the last page.'],
    ['Rogelio', 'Metí la pata. A mi ejemplar le falta la última página.', 'I have put my foot in it. My copy is missing the last page.'],
  ], q: [['What did Rogelio think of the narrator?', ['That he was honest', 'That he was boring', 'That he was the murderer']], ['What is the narrator really?', ['The murderer', 'A detective', 'A writer']], ["Why didn't Rogelio know?", ['His copy lacks the last page', 'He did not read it', 'He fell asleep']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Mustn't have / must have</h3>
    <p><b>Debe de</b> + infinitive expresses a guess: <b>Debe de estar cansado</b> = he must be tired. <b>Debe</b> alone is a duty.</p>
    <h3>Until + subjunctive</h3>
    <p><b>hasta que</b> about the future takes the subjunctive: <b>No comas hasta que te avisen.</b></p>
    <h3>Regardless</h3>
    <p><b>independientemente de</b> = regardless of. <b>Sea como sea</b> = be that as it may.</p>`, [
    L('Treatment', [
      ['cirugía', 'surgery'],
      ['diagnóstico', 'diagnosis'],
      ['síntoma', 'symptom'],
      ['efecto secundario', 'side effect'],
      ['cuidados paliativos', 'palliative care'],
      ['aliviar', 'to relieve', 'to ease'],
    ], [
      ['El diagnóstico llegó demasiado tarde.', 'The diagnosis came too late.'],
      ['No coma nada hasta que le avisen.', 'Do not eat anything until they tell you.', 'Do not eat anything until you are told.'],
      ['Los efectos secundarios desaparecen a los pocos días.', 'The side effects disappear after a few days.', 'The side effects go away after a few days.'],
      ['Los cuidados paliativos no curan, pero alivian.', 'Palliative care does not cure, but it relieves.', 'Palliative care does not cure, but it brings relief.'],
      ['La cirugía salió mejor de lo previsto.', 'The surgery went better than expected.'],
    ]),
    L('The health system', [
      ['sanidad', 'health care (system; used in Spain)', 'health care', 'healthcare'],
      ['privado', 'private'],
      ['escasez', 'shortage', 'scarcity'],
      ['colapsar', 'to collapse'],
      ['gratuidad', 'free provision', 'being free of charge'],
      ['acceso', 'access'],
    ], [
      ['Las urgencias están a punto de colapsar.', 'The emergency department is about to collapse.', 'The emergency room is about to collapse.', 'Emergency departments are on the verge of collapse.'],
      ['El acceso a la salud no debería depender del bolsillo.', 'Access to health care should not depend on your wallet.', 'Access to healthcare should not depend on your wallet.'],
      ['Quien puede pagar acude a la sanidad privada.', 'Those who can pay go to private health care.', 'Whoever can pay goes private.', 'Those who can pay turn to private healthcare.'],
      ['Hay escasez de médicos en las zonas rurales.', 'There is a shortage of doctors in rural areas.'],
      ['La gratuidad tiene un precio que pagamos entre todos.', 'Free care has a price that we all pay together.', 'Free care has a price that we all share.'],
      ['Debe de llevar horas esperando.', 'He must have been waiting for hours.', 'She must have been waiting for hours.'],
    ]),
    L('Hard choices', [
      ['dilema', 'dilemma'],
      ['eutanasia', 'euthanasia'],
      ['órgano', 'organ'],
      ['voluntad', 'will (wishes)', 'will', 'wishes'],
      ['dignidad', 'dignity'],
      ['donante', 'donor'],
    ], [
      ['Dejó por escrito su última voluntad.', 'She left her last wishes in writing.', 'He left his last wishes in writing.', 'She put her last wishes in writing.'],
      ['Un solo donante puede salvar ocho vidas.', 'A single donor can save eight lives.', 'One donor can save eight lives.'],
      ['El debate sobre la eutanasia divide al país.', 'The debate about euthanasia divides the country.', 'The debate over euthanasia is dividing the country.', 'The debate on euthanasia divides the country.'],
      ['Todos queremos morir con dignidad.', 'We all want to die with dignity.'],
      ['Hay dilemas que ninguna ley resuelve.', 'There are dilemmas that no law solves.', 'There are dilemmas that no law can solve.', 'Some dilemmas cannot be solved by any law.'],
    ]),
  ], { title: 'La pregunta', lines: [
    ['Hijo', 'Doctora, ¿usted qué haría si fuera su madre?', 'Doctor, what would you do if she were your mother?'],
    ['Doctora', 'Me hacen mucho esa pregunta, y nunca es fácil.', 'I am asked that question a lot, and it is never easy.'],
    ['Hijo', 'Necesito que alguien me diga lo correcto.', 'I need someone to tell me the right thing.'],
    ['Doctora', 'La operación podría darle un año, quizás dos, pero serían duros.', 'The operation could give her a year, maybe two, but they would be hard.'],
    ['Hijo', '¿Y sin operar?', 'And without operating?'],
    ['Doctora', 'Menos tiempo, pero en su casa y sin dolor.', 'Less time, but at home and without pain.'],
    ['Hijo', '¿Y cómo elijo yo eso?', 'And how do I choose that?'],
    ['Doctora', 'No elija usted. Está despierta. Vamos a preguntárselo a ella.', 'You should not choose. She is awake. Let us go and ask her.'],
  ], q: [['What could the operation give the mother?', ['One or two more years', 'A complete cure', 'A few days']], ['What would no operation mean?', ['Less time, but at home', 'More pain', 'A longer life']], ['What does the doctor suggest?', ['Asking the mother', 'Waiting a week', 'Asking another doctor']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>As soon as</h3>
    <p><b>en cuanto, tan pronto como, apenas</b> + subjunctive for the future: <b>En cuanto terminen la obra, nos mudamos.</b></p>
    <h3>Better if</h3>
    <p><b>más vale que</b> + subjunctive = it had better: <b>Más vale que lleguemos temprano.</b></p>
    <h3>To the extent of</h3>
    <p><b>a medida que</b> = as (gradually): <b>A medida que crece la ciudad, desaparecen los árboles.</b></p>`, [
    L('Urban planning', [
      ['urbanismo', 'urban planning'],
      ['peatón', 'pedestrian'],
      ['barrio', 'neighbourhood / district', 'neighbourhood', 'neighborhood', 'district'],
      ['afueras', 'outskirts', 'suburbs'],
      ['ciclovía', 'bike lane', 'cycle lane'],
      ['a medida que', 'as (gradually)', 'as'],
    ], [
      ['Cerraron el centro a los carros y volvieron los peatones.', 'They closed the centre to cars and the pedestrians came back.', 'They closed the center to cars and the pedestrians came back.', 'They closed downtown to cars and pedestrians returned.'],
      ['A medida que crece la ciudad, desaparecen los árboles.', 'As the city grows, the trees disappear.', 'As the city grows, trees disappear.'],
      ['Vivir en las afueras significa pasar horas en el tráfico.', 'Living on the outskirts means spending hours in traffic.', 'Living in the suburbs means spending hours in traffic.'],
      ['La ciclovía dividió al barrio.', 'The bike lane divided the neighbourhood.', 'The bike lane divided the neighborhood.', 'The cycle lane divided the neighbourhood.'],
      ['El buen urbanismo piensa primero en los niños.', 'Good urban planning thinks of children first.', 'Good urban planning thinks about children first.'],
      ['En cuanto terminen la obra, abrirán el parque.', 'As soon as they finish the work, they will open the park.', 'As soon as the work is finished, they will open the park.'],
    ]),
    L('Buildings', [
      ['arquitecto', 'architect'],
      ['fachada', 'façade / front', 'façade', 'facade', 'front'],
      ['rascacielos', 'skyscraper'],
      ['cimientos', 'foundations'],
      ['restaurar', 'to restore'],
      ['derribar', 'to knock down', 'to demolish', 'to tear down'],
    ], [
      ['Restauraron la fachada, pero vaciaron el interior.', 'They restored the façade but gutted the interior.', 'They restored the façade, but emptied the inside.', 'They restored the facade but gutted the inside.'],
      ['Derribaron el cine para construir oficinas.', 'They knocked down the cinema to build offices.', 'They demolished the movie theater to build offices.', 'They tore down the cinema to build offices.'],
      ['El arquitecto nunca ha vivido en sus propios edificios.', 'The architect has never lived in his own buildings.', 'The architect has never lived in their own buildings.'],
      ['Sin buenos cimientos, no hay rascacielos.', 'Without good foundations, there is no skyscraper.', 'Without good foundations, there are no skyscrapers.'],
      ['La casa se cae a pedazos.', 'The house is falling apart.', 'The house is falling to pieces.'],
    ]),
    L('City life', [
      ['vivienda', 'housing / dwelling', 'housing', 'dwelling'],
      ['espacio público', 'public space'],
      ['anonimato', 'anonymity'],
      ['desplazar', 'to displace', 'to move'],
      ['bullicio', 'hustle and bustle', 'bustle'],
      ['banco del parque', 'park bench'],
    ], [
      ['Los apartamentos turísticos desplazan a los vecinos.', 'Tourist flats displace the residents.', 'Tourist apartments displace residents.', 'Holiday flats are displacing the residents.'],
      ['Me gusta el anonimato de las grandes ciudades.', 'I like the anonymity of big cities.', 'I like the anonymity of large cities.'],
      ['Más vale que consigamos vivienda pronto.', 'We had better find housing soon.', 'We had better find a place to live soon.'],
      ['El espacio público es de todos, no de los carros.', 'Public space belongs to everyone, not to cars.', 'Public space is for everyone, not for cars.'],
      ['Extraño el bullicio de mi barrio.', 'I miss the hustle and bustle of my neighbourhood.', 'I miss the hustle and bustle of my neighborhood.', 'I miss the bustle of my neighbourhood.'],
    ]),
  ], { title: 'El último inquilino', lines: [
    ['Periodista', '¿Es verdad que es usted el último vecino del edificio?', 'Is it true that you are the last resident of the building?'],
    ['Eusebio', 'El último y el primero. Llegué en 1961.', 'The last and the first. I arrived in 1961.'],
    ['Periodista', 'Le han ofrecido mucho dinero para que se vaya.', 'You have been offered a lot of money to leave.'],
    ['Eusebio', 'Sí, y a medida que digo que no, sube el precio.', 'Yes, and as I keep saying no, the price goes up.'],
    ['Periodista', '¿Entonces está negociando?', 'So you are negotiating?'],
    ['Eusebio', 'No. Es que desde esa ventana se ve el banco donde conocí a mi mujer.', 'No. It is just that from that window you can see the bench where I met my wife.'],
    ['Periodista', 'Cuando derriben el edificio, también quitarán el banco.', 'When they knock down the building, they will remove the bench too.'],
    ['Eusebio', 'Por eso, joven. Mientras yo esté aquí, los dos siguen en pie.', 'That is why, young man. As long as I am here, both are still standing.'],
  ], q: [['How long has Eusebio lived there?', ['Since 1961', 'For ten years', 'All his life']], ["Why won't he leave?", ['He can see the bench where he met his wife', 'He wants more money', 'He is too ill to move']], ['What does his staying protect?', ['The building and the bench', 'His pension', 'The other tenants']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>Abstract lo</h3>
    <p><b>lo</b> + adjective names an idea: <b>lo justo, lo bello, lo humano</b> = what is just, beautiful, human.</p>
    <h3>Were it not for</h3>
    <p><b>de no ser por</b> or <b>si no fuera por</b> = if it were not for: <b>De no ser por ti, me habría rendido.</b></p>
    <h3>De + infinitive</h3>
    <p><b>De haberlo sabido</b> = had I known (= si lo hubiera sabido).</p>`, [
    L('Big questions', [
      ['sentido', 'meaning / sense', 'meaning', 'sense'],
      ['existencia', 'existence'],
      ['destino', 'fate / destination', 'fate', 'destiny', 'destination'],
      ['libre albedrío', 'free will'],
      ['alma', 'soul'],
      ['eternidad', 'eternity'],
    ], [
      ['¿Existe el libre albedrío o todo es destino?', 'Does free will exist or is everything fate?', 'Is there free will or is everything destiny?', 'Does free will exist, or is everything destiny?'],
      ['Cada cual le da sentido a su existencia.', 'Everyone gives meaning to their own existence.', 'Each person gives meaning to their existence.'],
      ['Diez minutos en el dentista son una eternidad.', "Ten minutes at the dentist's are an eternity.", 'Ten minutes at the dentist is an eternity.'],
      ['Los griegos discutían si el alma muere con el cuerpo.', 'The Greeks debated whether the soul dies with the body.', 'The Greeks argued about whether the soul dies with the body.'],
      ['Hay preguntas que valen más que sus respuestas.', 'There are questions that are worth more than their answers.', 'Some questions are worth more than their answers.'],
    ]),
    L('Right and wrong', [
      ['justicia', 'justice'],
      ['conciencia', 'conscience / awareness', 'conscience', 'awareness'],
      ['bondad', 'goodness / kindness', 'goodness', 'kindness'],
      ['hipocresía', 'hypocrisy'],
      ['juzgar', 'to judge'],
      ['deber moral', 'moral duty'],
    ], [
      ['Lo legal no siempre es lo justo.', 'What is legal is not always what is just.', 'What is legal is not always fair.', 'What is legal is not always just.'],
      ['Duerme bien quien tiene la conciencia tranquila.', 'Those with a clear conscience sleep well.', 'Whoever has a clear conscience sleeps well.', 'He who has a clear conscience sleeps well.'],
      ['Es fácil juzgar desde lejos.', 'It is easy to judge from afar.', 'It is easy to judge from a distance.'],
      ['La bondad no necesita testigos.', 'Kindness needs no witnesses.', 'Goodness does not need witnesses.', 'Kindness does not need witnesses.'],
      ['Predicar una cosa y hacer otra es hipocresía.', 'Preaching one thing and doing another is hypocrisy.', 'To preach one thing and do another is hypocrisy.'],
      ['De haberlo sabido, habría actuado de otra manera.', 'Had I known, I would have acted differently.', 'If I had known, I would have acted differently.'],
    ]),
    L('What matters', [
      ['gratitud', 'gratitude'],
      ['humildad', 'humility'],
      ['efímero', 'fleeting', 'ephemeral'],
      ['plenitud', 'fulfilment / fullness', 'fulfilment', 'fulfillment', 'fullness'],
      ['valorar', 'to value', 'to appreciate'],
      ['rendirse', 'to give up / to surrender', 'to give up', 'to surrender'],
    ], [
      ['De no ser por ti, me habría rendido.', 'If it were not for you, I would have given up.', 'Were it not for you, I would have given up.', 'If it had not been for you, I would have given up.'],
      ['No valoramos la salud hasta que la perdemos.', 'We do not value our health until we lose it.', 'We do not value health until we lose it.', 'We do not appreciate our health until we lose it.'],
      ['Lo efímero también puede ser valioso.', 'What is fleeting can also be valuable.', 'Fleeting things can be valuable too.'],
      ['Hace falta humildad para cambiar de opinión.', 'It takes humility to change your mind.'],
      ['La gratitud es la memoria del corazón.', 'Gratitude is the memory of the heart.'],
    ]),
  ], { title: 'La lista', lines: [
    ['Nieta', 'Abuelo, ¿qué es esa lista en la pared?', 'Grandpa, what is that list on the wall?'],
    ['Abuelo', 'Las cosas que quería hacer antes de morir.', 'The things I wanted to do before I died.'],
    ['Nieta', 'Pero están casi todas tachadas sin hacer.', 'But almost all of them are crossed out and not done.'],
    ['Abuelo', 'Porque descubrí que no eran mías. Las había copiado de una revista.', 'Because I found out they were not mine. I had copied them from a magazine.'],
    ['Nieta', '¿Y la que queda? “Desayunar con Eva”, dice.', 'And the one that is left? “Have breakfast with Eva”, it says.'],
    ['Abuelo', 'Esa la hago todos los sábados y no pienso tacharla nunca.', 'I do that one every Saturday and I never intend to cross it out.'],
    ['Nieta', 'Abuelo, Eva soy yo.', 'Grandpa, I am Eva.'],
    ['Abuelo', 'Ya lo sé. ¿Quieres más pan?', 'I know. Would you like more bread?'],
  ], q: [['Why did he cross things out?', ['They were not really his wishes', 'He had done them all', 'He was too old']], ['Where did the list come from?', ['A magazine', 'His wife', 'A film']], ['What is still on the list?', ['Breakfast with Eva', 'A trip to Greece', 'Learning to swim']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'líder': 'leader', 'sabe': '(he, she) knows', 'impone': '(se impone = is imposed)', 'equipo': 'team', 'piden': '(they) ask for',
  'frecuencia': 'frequency', 'proyecto': 'project', 'orden': 'order (orden del día = agenda)', 'redactar': 'to write up', 'tomó': '(he, she) took',
  'duda': 'doubt / question', 'seguir': 'to continue', 'postergó': '(se postergó = was postponed)', 'convocados': 'those invited',
  'asistió': '(he, she) attended', 'toma': 'taking / (he, she) takes', 'duro': 'hard', 'corto': 'short', 'nuestra': 'our (f.)',
  'conviene': 'it is advisable', 'hablemos': '(subjunctive) we talk', 'calma': 'calm', 'asumirá': '(he, she) will take on', 'fracasamos': '(we) fail',
  'garantizar': 'to guarantee', 'decidirlo': 'to decide it', 'abrimos': '(we) open', 'rosario': 'Rosario (city in Argentina)', 'revisado': 'reviewed',
  'costos': 'costs', 'primeros': 'first (pl.)', 'tendríamos': '(we) would have', 'profesionales': 'professionals', 'poca': 'little (f.)',
  'estamos': '(we) are', 'condiciones': 'conditions', 'equipos': 'teams', 'convendría': 'it would be advisable', 'contratar': 'to hire',
  'zona': 'area', 'empezaría': '(I) would start', 'sensato': 'sensible', 'evaluamos': '(we) assess', 'queda': 'remains / is', 'decidido': 'decided',
  'redacto': '(I) write up', 'respalda': '(he, she) backs up', 'ideas': 'ideas', 'ejemplos': 'examples', 'concretos': 'concrete (pl.)',
  'suene': '(subjunctive) sounds', 'refutó': '(he, she) refuted', 'frases': 'sentences', 'basta': 'it is enough', 'tener': 'to have',
  'saber': 'to know', 'conmovió': 'moved (emotionally)', 'rivales': 'rivals', 'exagera': '(he, she) exaggerates', 'orador': 'speaker',
  'escucha': '(he, she) listens', 'oyentes': 'listeners', 'tantas': 'so many (f.)', 'bonitas': 'pretty (f. pl.)', 'rentable': 'profitable',
  'admito': '(I) admit', 'pensado': 'thought', 'dije': '(I) said', 'ni': 'not even / nor', 'siquiera': 'even (ni siquiera = not even)',
  'molestó': '(se molestó en = bothered to)', 'respuesta': 'answer', 'escuché': '(I) heard', 'páginas': 'pages', 'extenso': 'long', 'romano': 'Roman',
  'dar': 'to give', 'contexto': 'context', 'rato': 'while', 'hables': '(subjunctive) you speak', 'diga': '(subjunctive) I say',
  'barra': 'bar (counter)', 'oído': 'heard / ear', 'sido': 'been', 'rechazada': 'rejected (f.)', 'documentos': 'documents', 'debe': '(he, she) must',
  'levantó': '(he, she) raised', 'vista': 'sight / view (levantar la vista = to look up)', 'infrinja': '(subjunctive) breaks',
  'perderá': '(he, she) will lose', 'licencia': 'licence', 'aplica': '(se aplica = applies)', 'vigila': '(he, she) watches', 'vigilan': '(they) watch',
  'prohíbe': 'forbids', 'expresamente': 'expressly', 'comunica': '(se le comunica = you are informed)', 'aprobada': 'approved (f.)',
  'realizará': '(se realizará = will be made)', 'transferencia': 'transfer', 'conforme': '(conforme a = in accordance with)',
  'conste': '(que conste = let it be on record)', 'avisé': '(I) warned', 'ciudadanos': 'citizens', 'merecen': '(they) deserve', 'lenguaje': 'language',
  'claro': 'clear / of course', 'certificado': 'certificate', 'señora': 'madam / lady', 'delante': 'in front', 'firma': '(he, she) signs / signature',
  'certificados': 'certificates', 'doce': 'twelve', 'corriendo': 'running', 'deje': '(subjunctive) stops / leaves', 'sentí': '(I) felt',
  'enorme': 'huge', 'oír': 'to hear', 'voz': 'voice', 'elegida': 'chosen (f.)', 'valentía': 'courage', 'tendemos': '(we) tend', 'graba': 'records',
  'reconstruye': 'reconstructs', 'prejuicios': 'prejudices', 'inconscientes': 'unconscious (pl.)', 'percibimos': '(we) perceive',
  'esperamos': '(we) expect', 'cansa': '(se cansa = gets tired)', 'cuerpo': 'body', 'logro': '(I) manage / achievement',
  'concentrarme': 'to concentrate (me)', 'superó': '(he, she) overcame', 'actuó': '(he, she) acted', 'arrepintió': '(se arrepintió = regretted)',
  'enseguida': 'immediately', 'niños': 'children', 'repiten': '(they) repeat', 'adultos': 'adults', 'acaba': '(acaba de = has just)',
  'hacerlo': 'to do it', 'digo': '(I) say (digo… = I mean…)', 'pedía': '(he, she) asked for', 'cenaba': '(he, she) had dinner', 'protege': 'protects',
  'disculparme': 'to apologise (me)', 'saberlo': 'to know it', 'trasladó': '(he, she) moved', 'producción': 'production', 'continente': 'continent',
  'mercancías': 'goods', 'cruzan': '(they) cross', 'fronteras': 'borders', 'pueden': '(they) can', 'cruzar': 'to cross', 'defensores': 'defenders',
  'críticos': 'critics', 'atascado': 'stuck', 'frenó': 'slowed down', 'comercio': 'trade', 'mundial': 'world (adj.)', 'países': 'countries',
  'firmaron': '(they) signed', 'paz': 'peace', 'ofreció': '(se ofreció = offered)', 'reclama': 'claims', 'décadas': 'decades', 'eran': '(they) were',
  'enemigos': 'enemies', 'aliados': 'allies', 'bastó': 'was enough', 'expulsaron': '(they) expelled', 'diplomáticos': 'diplomats',
  'cuya': 'whose (f.)', 'economía': 'economy', 'exportan': '(they) export', 'materias': 'materials', 'primas': '(materias primas = raw materials)',
  'e': 'and (before i-)', 'importan': '(they) import / matter', 'productos': 'products', 'caros': 'expensive (pl.)', 'frena': 'slows down',
  'humanitaria': 'humanitarian (f.)', 'quienes': 'those who', 'necesitaban': '(they) needed', 'desarrolla': '(se desarrolla = develops)',
  'profe': 'teacher (informal)', 'camiseta': 'T-shirt', 'pregunta': 'question', 'etiqueta': 'label', 'hecha': 'made (f.)', 'bangladés': 'Bangladesh',
  'algodón': 'cotton', 'cultivó': '(se cultivó = was grown)', 'brasil': 'Brazil', 'diseño': 'design', 'hizo': '(he, she) made', 'suecia': 'Sweden',
  'viajado': 'travelled', 'costó': 'cost (past)', 'justamente': 'precisely', 'entrenaron': '(they) trained', 'millones': 'millions', 'textos': 'texts',
  'cueste': '(subjunctive) is hard / costs', 'verlo': 'to see it', 'sepamos': '(subjunctive) we know', 'deja': 'leaves / lets', 'expuso': 'exposed',
  'clientes': 'customers', 'almacenan': '(they) store', 'constante': 'constant', 'forma': 'way / form', 'actuar': 'to act',
  'cabe': '(cabe preguntarse = one may ask)', 'preguntarse': 'to wonder', 'responde': 'answers', 'error': 'mistake', 'empresas': 'companies',
  'deben': '(they) must', 'rendir': '(rendir cuentas = to be held accountable)', 'posible': 'possible', 'significa': 'means',
  'correcto': 'right / correct', 'previó': '(he, she) foresaw', 'consecuencias': 'consequences', 'asistente': 'assistant',
  'escribiera': '(past subjunctive) wrote', 'condolencias': 'condolences', 'tía': 'aunt', 'elvira': 'Elvira (name)', 'preciosa': 'beautiful (f.)',
  'cosa': 'thing', 'mía': 'mine (f.)', 'escribiste': '(you) wrote', 'daño': 'harm', 'consuela': 'comforts', 'dedicó': '(he, she) devoted',
  'tuyas': 'yours (f. pl.)', 'faltas': 'mistakes', 'miente': '(he, she) lies', 'ilumina': 'illuminates', 'estorba': 'gets in the way',
  'concisa': 'concise (f.)', 'adornos': 'ornaments', 'último': 'last', 'tachar': 'to cross out', 'tomando': 'taking', 'metí': '(I) put in',
  'pata': 'paw / leg (meter la pata = to put your foot in it)', 'exmarido': 'ex-husband',
  'diste': '(you) gave (diste en el clavo = you hit the nail on the head)', 'clavo': 'nail', 'observación': 'remark',
  'pilas': 'batteries (ponerse las pilas = to get moving)', 'terminamos': '(we) finish', 'perdona': 'sorry / forgive', 'nubes': 'clouds',
  'don': 'Don (title)', 'quijote': 'Quixote', 'confundió': '(he, she) confused', 'molinos': 'windmills', 'gigantes': 'giants', 'loco': 'mad / crazy',
  'novelas': 'novels', 'caballeros': 'knights', 'prudencia': 'prudence', 'clásicos': 'classics', 'fuesen': '(past subjunctive) were',
  'divertidos': 'fun / funny (pl.)', 'terminaron': '(they, you all) finished', 'terminé': '(I) finished', 'soltarla': 'to put it down',
  'honesto': 'honest', 'creí': '(I) believed', 'rogelio': 'Rogelio (name)', 'asesino': 'murderer', 'ejemplar': 'copy (of a book)',
  'coma': '(no coma = do not eat, usted)', 'avisen': '(subjunctive) they let you know', 'efectos': 'effects', 'secundarios': 'secondary (pl.)',
  'desaparecen': '(they) disappear', 'pocos': 'few', 'cuidados': 'care (pl.)', 'paliativos': 'palliative (pl.)', 'curan': '(they) cure',
  'alivian': '(they) relieve', 'urgencias': 'emergency department', 'depender': 'to depend', 'bolsillo': 'pocket', 'acude': 'goes / turns to',
  'privada': 'private (f.)', 'zonas': 'areas', 'rurales': 'rural (pl.)', 'pagamos': '(we) pay', 'llevar': 'to carry / to have spent (time)',
  'salvar': 'to save', 'vidas': 'lives', 'debate': 'debate', 'divide': 'divides', 'queremos': '(we) want', 'dilemas': 'dilemmas',
  'ninguna': 'no / none (f.)', 'resuelve': 'solves', 'hacen': '(they) do / make', 'operación': 'operation', 'darle': 'to give him / her',
  'serían': '(they) would be', 'duros': 'hard (pl.)', 'operar': 'to operate', 'dolor': 'pain', 'elijo': '(I) choose',
  'elija': '(no elija = do not choose, usted)', 'despierta': 'awake (f.)', 'preguntárselo': 'to ask him / her about it', 'cerraron': '(they) closed',
  'peatones': 'pedestrians', 'crece': 'grows', 'tráfico': 'traffic', 'carril': 'lane', 'bici': 'bike', 'dividió': 'divided', 'piensa': 'thinks',
  'terminen': '(subjunctive) they finish', 'abrirán': '(they) will open', 'restauraron': '(they) restored', 'vaciaron': '(they) emptied',
  'interior': 'interior', 'derribaron': '(they) knocked down', 'oficinas': 'offices', 'vivido': 'lived', 'propios': 'own (pl.)',
  'edificios': 'buildings', 'cae': 'falls (se cae = is falling)', 'pedazos': 'pieces', 'pisos': 'flats / floors', 'turísticos': 'tourist (adj. pl.)',
  'desplazan': '(they) displace', 'ciudades': 'cities', 'consigamos': '(subjunctive) we get', 'pronto': 'soon', 'espacio': 'space',
  '1961': 'mil novecientos sesenta y uno', 'ofrecido': 'offered', 'vaya': '(subjunctive) goes / wow', 'sube': 'goes up', 'negociando': 'negotiating',
  'conocí': '(I) met', 'derriben': '(subjunctive) they knock down', 'quitarán': '(they) will remove', 'existe': 'exists', 'libre': 'free',
  'albedrío': '(libre albedrío = free will)', 'cual': 'which (cada cual = each person)', 'dentista': 'dentist', 'griegos': 'Greeks',
  'discutían': '(they) debated', 'muere': 'dies', 'preguntas': 'questions', 'valen': '(they) are worth', 'respuestas': 'answers', 'legal': 'legal',
  'justo': 'fair / just', 'tranquila': 'calm (f.)', 'testigos': 'witnesses', 'predicar': 'to preach', 'haberlo': '(de haberlo sabido = had I known)',
  'actuado': 'acted', 'ti': 'you (after a preposition)', 'rendido': 'given up', 'valoramos': '(we) value', 'perdemos': '(we) lose',
  'valioso': 'valuable', 'corazón': 'heart', 'tachadas': 'crossed out (f. pl.)', 'descubrí': '(I) found out', 'mías': 'mine (f. pl.)',
  'copiado': 'copied', 'revista': 'magazine', 'eva': 'Eva (name)', 'pienso': '(I) think (no pienso = I do not intend to)',
  'tacharla': 'to cross it out', 'apartamentos': 'apartments',
});
})();
