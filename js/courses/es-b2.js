// OpenLingo: Spanish course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a story.
// Same formats as es.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.es;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>As if: como si</h3>
    <p><b>Como si</b> always takes the past subjunctive: <b>Habla como si fuera el jefe</b> = he talks as if he were the boss.</p>
    <h3>Spend time doing</h3>
    <p><b>Llevar</b> + time + <b>sin</b> + infinitive: <b>Llevo un año sin tomar vacaciones</b> = I have not had a holiday for a year.</p>
    <h3>Despite: a pesar de</h3>
    <p><b>A pesar de</b> + noun or infinitive, <b>a pesar de que</b> + verb: <b>A pesar de su edad, sigue trabajando.</b></p>`, [
    L('Applying', [
      ['solicitar', 'to apply for / to request', 'to apply for', 'to request'],
      ['puesto', 'position (job)', 'position', 'job', 'post'],
      ['requisito', 'requirement'],
      ['habilidad', 'skill', 'ability'],
      ['candidato', 'candidate', 'applicant'],
      ['disponible', 'available'],
    ], [
      ['Solicité el puesto de coordinadora.', 'I applied for the position of coordinator.', 'I applied for the job of coordinator.', 'I applied for the coordinator position.'],
      ['Hablar portugués es un requisito indispensable.', 'Speaking Portuguese is an essential requirement.'],
      ['Buscan a alguien con habilidades de comunicación.', 'They are looking for someone with communication skills.', 'They are looking for somebody with communication skills.'],
      ['De los cien candidatos, solo entrevistaron a cinco.', 'Of the hundred candidates, they only interviewed five.', 'Out of a hundred candidates, they only interviewed five.', 'Of the one hundred candidates, they interviewed only five.'],
      ['Estaría disponible a partir de marzo.', 'I would be available from March.', 'I would be available from March onwards.', 'I would be available starting in March.'],
    ]),
    L('Getting ahead', [
      ['ascenso', 'promotion'],
      ['reconocer', 'to recognise / to admit', 'to recognise', 'to recognize', 'to admit', 'to acknowledge'],
      ['desempeño', 'performance (at work)', 'performance'],
      ['exigente', 'demanding'],
      ['aumento', 'rise / increase', 'raise', 'rise', 'increase'],
      ['horario', 'schedule / timetable', 'schedule', 'timetable'],
    ], [
      ['Le dieron un ascenso después de solo un año.', 'She got a promotion after only one year.', 'He got a promotion after only one year.', 'She was promoted after just one year.', 'He was promoted after just one year.'],
      ['Voy a pedir un aumento de sueldo.', 'I am going to ask for a raise.', 'I am going to ask for a pay rise.'],
      ['Mi jefa es exigente, pero justa.', 'My boss is demanding but fair.'],
      ['Nadie reconoce el trabajo que hace.', 'Nobody recognises the work she does.', 'No one recognizes the work he does.', 'Nobody acknowledges the work he does.', 'Nobody recognizes the work she does.'],
      ['Con un horario flexible rindo mucho más.', 'With a flexible schedule I get much more done.', 'I get much more done with a flexible schedule.', 'With flexible hours I am much more productive.'],
      ['Evalúan nuestro desempeño cada seis meses.', 'They evaluate our performance every six months.', 'Our performance is evaluated every six months.'],
    ]),
    L('Changing jobs', [
      ['despedir', 'to fire / to say goodbye to', 'to fire', 'to dismiss', 'to lay off'],
      ['desempleo', 'unemployment'],
      ['jubilarse', 'to retire'],
      ['arriesgarse', 'to take a risk'],
      ['rumbo', 'direction / course', 'direction', 'course'],
      ['arrepentirse', 'to regret'],
    ], [
      ['Lo despidieron sin previo aviso.', 'They fired him without warning.', 'He was fired without notice.', 'They fired him without notice.', 'He was fired without warning.'],
      ['A pesar del miedo, decidí arriesgarme.', 'Despite the fear, I decided to take the risk.', 'In spite of my fear, I decided to take a risk.', 'Despite my fear, I decided to take the risk.'],
      ['A los cuarenta le dio un nuevo rumbo a su vida.', 'At forty she gave her life a new direction.', 'At forty he gave his life a new direction.', 'At forty he changed the course of his life.'],
      ['Me jubilaré antes de los sesenta y cinco.', 'I will retire before sixty-five.', 'I will retire before I am sixty-five.'],
      ['Nunca me he arrepentido de haberme ido.', 'I have never regretted leaving.', 'I have never regretted having left.'],
    ]),
  ], { title: 'De abogada a panadera', lines: [
    ['Sergio', '¿Es verdad que renunciaste al bufete?', 'Is it true that you resigned from the law firm?'],
    ['Miriam', 'Sí. Llevaba diez años trabajando como si mi vida dependiera de ello.', 'Yes. I had spent ten years working as if my life depended on it.'],
    ['Sergio', 'Pero acababan de darte un ascenso.', 'But they had just given you a promotion.'],
    ['Miriam', 'Precisamente. Me di cuenta de que no lo quería.', 'Exactly. I realised that I did not want it.'],
    ['Sergio', '¿Y ahora qué vas a hacer?', 'And what are you going to do now?'],
    ['Miriam', 'Voy a abrir una panadería con mi prima.', 'I am going to open a bakery with my cousin.'],
    ['Sergio', '¡Qué valiente! ¿No te da miedo?', 'How brave! Are you not scared?'],
    ['Miriam', 'Mucho. Pero me daba más miedo quedarme.', 'Very. But staying scared me more.'],
  ], q: [["What was Miriam's old job?", ['Lawyer', 'Baker', 'Accountant']], ['When did she decide to leave?', ['After getting a promotion', 'After being fired', 'After an illness']], ['Who is she opening the bakery with?', ['Her cousin', 'Sergio', 'Her sister']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>According to</h3>
    <p><b>según</b> = according to: <b>según el gobierno</b>. <b>Al parecer</b> and <b>por lo visto</b> = apparently.</p>
    <h3>Doubt + subjunctive</h3>
    <p><b>Dudo que, no creo que, es posible que</b> + subjunctive: <b>No creo que sea verdad.</b> But <b>creo que es verdad.</b></p>
    <h3>News conditional</h3>
    <p>Reports use the conditional for unconfirmed facts: <b>El presidente estaría enfermo</b> = the president is reportedly ill.</p>`, [
    L('The news', [
      ['titular', 'headline'],
      ['periodista', 'journalist'],
      ['fuente', 'source / fountain', 'source', 'fountain'],
      ['portada', 'front page / cover', 'front page', 'cover'],
      ['imparcial', 'impartial', 'unbiased'],
      ['difundir', 'to spread / to broadcast', 'to spread', 'to broadcast'],
    ], [
      ['Mucha gente solo lee los titulares.', 'Many people only read the headlines.', 'A lot of people only read the headlines.'],
      ['La periodista no quiso revelar sus fuentes.', 'The journalist refused to reveal her sources.', 'The journalist would not reveal her sources.', 'The journalist did not want to reveal her sources.'],
      ['La noticia salió en la portada de todos los periódicos.', 'The news was on the front page of every newspaper.', 'The news appeared on the front page of all the newspapers.'],
      ['Difundieron la noticia sin comprobarla.', 'They spread the news without checking it.'],
      ['Ningún medio es totalmente imparcial.', 'No media outlet is completely impartial.', 'No news outlet is totally unbiased.', 'No media outlet is totally impartial.'],
      ['Según el informe, la situación ha empeorado.', 'According to the report, the situation has got worse.', 'According to the report, the situation has gotten worse.', 'According to the report, the situation has worsened.'],
    ]),
    L('Social networks', [
      ['redes sociales', 'social media', 'social networks'],
      ['seguidor', 'follower'],
      ['compartir', 'to share'],
      ['publicar', 'to publish / to post', 'to publish', 'to post'],
      ['engañar', 'to deceive', 'to trick', 'to fool'],
      ['dudar', 'to doubt'],
    ], [
      ['Pasamos demasiado tiempo en las redes sociales.', 'We spend too much time on social media.'],
      ['Dudo que esa foto sea real.', 'I doubt that photo is real.', 'I doubt that that photo is real.'],
      ['Antes de compartir algo, comprueba si es cierto.', 'Before sharing something, check whether it is true.', 'Before you share something, check if it is true.'],
      ['Tiene un millón de seguidores y ningún amigo.', 'She has a million followers and no friends.', 'He has a million followers and no friends.'],
      ['No publiques fotos de otros sin su permiso.', 'Do not post photos of others without their permission.', 'Do not post photos of other people without their permission.'],
    ]),
    L('Public opinion', [
      ['encuesta', 'survey / poll', 'survey', 'poll'],
      ['mayoría', 'majority', 'most'],
      ['influir', 'to influence'],
      ['polémica', 'controversy'],
      ['tema', 'topic (m.)', 'topic', 'subject', 'issue'],
      ['punto de vista', 'point of view', 'viewpoint'],
    ], [
      ['Según la encuesta, la mayoría está a favor.', 'According to the survey, the majority are in favour.', 'According to the poll, the majority is in favor.', 'According to the survey, most people are in favour.'],
      ['Sus palabras provocaron una gran polémica.', 'His words caused a great controversy.', 'Her words caused a great controversy.', 'His words sparked a huge controversy.'],
      ['Los medios influyen en lo que pensamos.', 'The media influence what we think.'],
      ['No creo que cambien de opinión.', 'I do not think they will change their minds.', 'I do not think they will change their mind.'],
      ['Es un tema delicado para mucha gente.', 'It is a sensitive subject for many people.', 'It is a delicate topic for many people.', 'It is a sensitive issue for a lot of people.'],
    ]),
  ], { title: 'La foto falsa', lines: [
    ['Tamara', '¿Viste la foto del tiburón en el metro?', 'Did you see the photo of the shark in the subway?'],
    ['Elías', 'Sí, la compartí con todo el mundo.', 'Yes, I shared it with everyone.'],
    ['Tamara', 'Elías, es falsa. La hicieron con una computadora.', 'Elías, it is fake. They made it with a computer.'],
    ['Elías', 'No puede ser. Salió en una página de noticias.', 'It cannot be. It was on a news site.'],
    ['Tamara', 'Esa página se inventa todo para ganar visitas.', 'That site makes everything up to get visits.'],
    ['Elías', 'Qué vergüenza. ¿Y cómo lo comprobaste?', 'How embarrassing. And how did you check it?'],
    ['Tamara', 'Busqué la imagen original. Tardé un minuto.', 'I looked for the original image. It took me a minute.'],
    ['Elías', 'Voy a borrarla y a pedir perdón.', 'I am going to delete it and apologise.'],
  ], q: [['What does the photo show?', ['A shark in the subway', 'A lion in a park', 'A flooded street']], ['Why does the site invent news?', ['To get visits', 'For fun', 'By mistake']], ['What will Elías do?', ['Delete the photo', 'Share it again', 'Write to the newspaper']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>The more … the more</h3>
    <p><b>cuanto más … más</b>, <b>cuanto menos … mejor</b>: <b>Cuanto menos duermes, más comes.</b></p>
    <h3>Lo + adverb of degree</h3>
    <p><b>Lo bien que</b> = how well: <b>Me sorprende lo rápido que pasa el tiempo.</b></p>
    <h3>Neuter demonstratives</h3>
    <p><b>esto, eso, aquello</b> refer to ideas, not things: <b>Eso no demuestra nada.</b></p>`, [
    L('Research', [
      ['investigación', 'research / investigation', 'research', 'investigation'],
      ['demostrar', 'to prove / to show', 'to prove', 'to show', 'to demonstrate'],
      ['descubrimiento', 'discovery'],
      ['experimento', 'experiment'],
      ['resultado', 'result'],
      ['laboratorio', 'laboratory', 'lab'],
    ], [
      ['Los resultados contradicen la teoría.', 'The results contradict the theory.'],
      ['La investigación duró más de una década.', 'The research lasted more than a decade.', 'The research took more than a decade.'],
      ['El estudio demuestra que caminar alarga la vida.', 'The study shows that walking prolongs life.', 'The study shows that walking lengthens life.', 'The study proves that walking extends your life.'],
      ['Fue un descubrimiento por pura casualidad.', 'It was a discovery by pure chance.', 'It was discovered by pure chance.'],
      ['Repitieron el experimento en otro laboratorio.', 'They repeated the experiment in another laboratory.', 'They repeated the experiment in another lab.'],
    ]),
    L('Healthy habits', [
      ['hábito', 'habit'],
      ['alimentación', 'diet / nutrition', 'diet', 'nutrition'],
      ['dañino', 'harmful'],
      ['prevenir', 'to prevent'],
      ['peso', 'weight'],
      ['envejecimiento', 'ageing', 'aging'],
    ], [
      ['Cuesta cambiar los hábitos de toda la vida.', 'It is hard to change lifelong habits.', 'It is difficult to change lifelong habits.'],
      ['Una buena alimentación previene muchas enfermedades.', 'A good diet prevents many diseases.', 'A good diet prevents many illnesses.'],
      ['El tabaco es dañino incluso en pequeñas cantidades.', 'Tobacco is harmful even in small amounts.', 'Tobacco is harmful even in small quantities.'],
      ['Cuanto menos duermes, más comes.', 'The less you sleep, the more you eat.'],
      ['Bajó de peso sin pasar hambre.', 'She lost weight without going hungry.', 'He lost weight without going hungry.'],
    ]),
    L('The health system', [
      ['paciente', 'patient'],
      ['tratamiento', 'treatment'],
      ['lista de espera', 'waiting list'],
      ['enfermero', 'nurse (man)', 'nurse'],
      ['atención', 'care / attention', 'care', 'attention'],
      ['vacuna', 'vaccine'],
    ], [
      ['Hay una larga lista de espera para operarse.', 'There is a long waiting list for surgery.', 'There is a long waiting list to have surgery.'],
      ['El tratamiento funcionó mejor de lo que esperábamos.', 'The treatment worked better than we expected.'],
      ['Faltan enfermeros en todo el país.', 'There is a shortage of nurses all over the country.', 'There is a shortage of nurses throughout the country.', 'There are not enough nurses in the whole country.'],
      ['La atención médica debería ser un derecho.', 'Health care should be a right.', 'Medical care should be a right.'],
      ['La vacuna redujo los casos a la mitad.', 'The vaccine cut cases by half.', 'The vaccine halved the number of cases.', 'The vaccine reduced cases by half.'],
      ['Al paciente le dieron el alta ayer.', 'The patient was discharged yesterday.'],
    ]),
  ], { title: 'El reto del sueño', lines: [
    ['Periodista', 'Doctora, ¿es cierto que dormimos menos que antes?', 'Doctor, is it true that we sleep less than before?'],
    ['Doctora', 'Sí, y cuanto menos dormimos, peor decidimos.', 'Yes, and the less we sleep, the worse our decisions.'],
    ['Periodista', '¿Qué descubrieron en su investigación?', 'What did you discover in your research?'],
    ['Doctora', 'Pedimos a cien personas que dejaran el celular fuera del dormitorio.', 'We asked a hundred people to leave their phones outside the bedroom.'],
    ['Periodista', '¿Y cuáles fueron los resultados?', 'And what were the results?'],
    ['Doctora', 'Dormían cuarenta minutos más por noche.', 'They slept forty minutes more per night.'],
    ['Periodista', '¿Usted también lo hace?', 'Do you do that too?'],
    ['Doctora', 'Lo intento. Los médicos somos pésimos pacientes.', 'I try. We doctors are terrible patients.'],
  ], q: [['What did people have to do?', ['Leave the phone outside the bedroom', 'Stop drinking coffee', 'Walk every day']], ['How much more did they sleep?', ['Forty minutes', 'Two hours', 'Ten minutes']], ['What does the doctor say about doctors?', ['They are terrible patients', 'They sleep very well', 'They never get ill']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>Unless and as long as</h3>
    <p><b>a menos que</b> = unless and <b>siempre que</b> or <b>con tal de que</b> = as long as, all with the subjunctive: <b>A menos que actuemos, será tarde.</b></p>
    <h3>To become</h3>
    <p><b>volverse</b> (a lasting change), <b>ponerse</b> (a passing state), <b>convertirse en</b> (+ noun), <b>hacerse</b> (by effort): <b>El río se convirtió en un desierto.</b></p>
    <h3>By the year</h3>
    <p><b>Para 2050</b> = by 2050. <b>Dentro de</b> = in (from now).</p>`, [
    L('The climate', [
      ['cambio climático', 'climate change'],
      ['sequía', 'drought'],
      ['inundación', 'flood'],
      ['temperatura', 'temperature'],
      ['derretirse', 'to melt'],
      ['incendio', 'fire (disaster)', 'fire'],
    ], [
      ['La sequía ha vaciado los embalses.', 'The drought has emptied the reservoirs.'],
      ['Los glaciares se derriten cada vez más rápido.', 'The glaciers are melting faster and faster.', 'Glaciers are melting faster and faster.'],
      ['El incendio obligó a evacuar tres pueblos.', 'The fire forced the evacuation of three villages.', 'The fire forced three towns to be evacuated.', 'The fire forced three villages to be evacuated.'],
      ['Las inundaciones son más frecuentes que hace veinte años.', 'Floods are more frequent than twenty years ago.', 'Floods are more frequent than they were twenty years ago.'],
      ['A menos que actuemos ya, será demasiado tarde.', 'Unless we act now, it will be too late.'],
    ]),
    L('Energy', [
      ['energía', 'energy'],
      ['petróleo', 'oil (petroleum)', 'oil', 'petroleum'],
      ['renovable', 'renewable'],
      ['consumo', 'consumption'],
      ['panel solar', 'solar panel'],
      ['desperdiciar', 'to waste'],
    ], [
      ['Las energías renovables son cada vez más baratas.', 'Renewable energy is getting cheaper and cheaper.', 'Renewable energies are getting cheaper and cheaper.'],
      ['Pusimos paneles solares en el techo.', 'We put solar panels on the roof.', 'We installed solar panels on the roof.'],
      ['El país depende del petróleo.', 'The country depends on oil.'],
      ['Hay que reducir el consumo, no solo cambiar la fuente.', 'We have to reduce consumption, not just change the source.', 'We must reduce consumption, not just change the source.'],
      ['Desperdiciamos un tercio de la comida.', 'We waste a third of our food.', 'We waste a third of the food.'],
      ['No me había dado cuenta de cuánta luz gastamos.', 'I had not realised how much electricity we use.', 'I had not realized how much electricity we use.'],
    ]),
    L('Solutions', [
      ['huella', 'footprint', 'print'],
      ['sostenible', 'sustainable'],
      ['medida', 'measure / measurement', 'measure', 'measurement'],
      ['plantar', 'to plant'],
      ['reutilizar', 'to reuse'],
      ['gobierno', 'government'],
    ], [
      ['El gobierno anunció medidas urgentes.', 'The government announced urgent measures.'],
      ['Reutilizar es mejor que reciclar.', 'Reusing is better than recycling.'],
      ['Para 2050 la ciudad quiere ser sostenible.', 'By 2050 the city wants to be sustainable.', 'The city wants to be sustainable by 2050.'],
      ['Plantaron mil árboles en un solo fin de semana.', 'They planted a thousand trees in a single weekend.', 'They planted a thousand trees in just one weekend.'],
      ['Comer menos carne reduce tu huella ecológica.', 'Eating less meat reduces your ecological footprint.'],
      ['Las medidas no servirán a menos que todos participen.', 'The measures will not work unless everyone takes part.', 'The measures will not work unless everybody participates.'],
    ]),
  ], { title: 'La reunión del pueblo', lines: [
    ['Alcaldesa', 'Este verano nos quedamos sin agua dos semanas.', 'This summer we ran out of water for two weeks.'],
    ['Agricultor', 'Y el próximo será peor, a menos que hagamos algo.', 'And the next one will be worse, unless we do something.'],
    ['Alcaldesa', 'Propongo recoger el agua de lluvia de los techos.', 'I propose collecting rainwater from the roofs.'],
    ['Vecina', '¿Y quién lo va a pagar?', 'And who is going to pay for it?'],
    ['Alcaldesa', 'La mitad la pone el gobierno, siempre que empecemos antes de mayo.', 'The government will pay half, as long as we start before May.'],
    ['Agricultor', 'Mi abuelo ya lo hacía. Todavía tengo sus tanques.', 'My grandfather used to do it. I still have his tanks.'],
    ['Vecina', 'Entonces no es una idea nueva, sino una muy vieja.', 'Then it is not a new idea, but a very old one.'],
    ['Alcaldesa', 'Las mejores suelen serlo.', 'The best ones usually are.'],
  ], q: [['What was the problem in summer?', ['They ran out of water', 'There was a fire', 'There was a flood']], ['When do they have to start?', ['Before May', 'After the summer', 'Next year']], ['Who already collected rainwater?', ["The farmer's grandfather", 'The mayor', 'The government']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>But rather: sino</h3>
    <p>After a negative, “but” is <b>sino</b>: <b>No es rico, sino famoso.</b> Before a verb use <b>sino que</b>.</p>
    <h3>Not only … but also</h3>
    <p><b>No solo … sino también</b>: <b>No solo trabaja, sino que también estudia.</b></p>
    <h3>The fact that</h3>
    <p><b>El hecho de que</b> usually takes the subjunctive: <b>El hecho de que sea legal no lo hace justo.</b></p>`, [
    L('Inequality', [
      ['desigualdad', 'inequality'],
      ['pobreza', 'poverty'],
      ['riqueza', 'wealth'],
      ['brecha', 'gap'],
      ['oportunidad', 'opportunity', 'chance'],
      ['clase media', 'middle class'],
    ], [
      ['La brecha entre ricos y pobres sigue creciendo.', 'The gap between rich and poor keeps growing.', 'The gap between rich and poor is still growing.'],
      ['No todos tienen las mismas oportunidades.', 'Not everyone has the same opportunities.', 'Not everybody has the same opportunities.'],
      ['La clase media se está reduciendo.', 'The middle class is shrinking.'],
      ['Nacer pobre no es una elección, sino una lotería.', 'Being born poor is not a choice, but a lottery.', 'Being born poor is not a choice but a lottery.'],
      ['La riqueza se concentra en muy pocas manos.', 'Wealth is concentrated in very few hands.'],
      ['La desigualdad empieza en la escuela.', 'Inequality starts at school.', 'Inequality begins at school.'],
    ]),
    L('Migration', [
      ['frontera', 'border'],
      ['migrante', 'migrant'],
      ['refugiado', 'refugee'],
      ['raíz', 'root'],
      ['acento', 'accent'],
      ['nostalgia', 'homesickness / nostalgia', 'homesickness', 'nostalgia'],
    ], [
      ['Cruzaron la frontera con solo una mochila.', 'They crossed the border with only a backpack.', 'They crossed the border with just one backpack.'],
      ['Echo de menos mi tierra, pero mi vida está aquí.', 'I miss my homeland, but my life is here.', 'I miss my country, but my life is here.'],
      ['Los refugiados huyeron de la guerra.', 'The refugees fled the war.', 'The refugees fled from the war.'],
      ['No solo trabaja, sino que también estudia.', 'She not only works, but also studies.', 'He not only works, but also studies.', 'He does not just work, he also studies.'],
      ['Nunca perdió el acento de su país.', 'He never lost the accent of his country.', 'She never lost the accent of her country.', 'He never lost his native accent.'],
      ['El hecho de que haya nacido aquí no cambia mis raíces.', 'The fact that I was born here does not change my roots.'],
    ]),
    L('Generations', [
      ['generación', 'generation'],
      ['juventud', 'youth'],
      ['criar', 'to raise (children)', 'to raise', 'to bring up'],
      ['crecer', 'to grow', 'to grow up'],
      ['costumbre', 'custom / habit', 'custom', 'habit'],
      ['respeto', 'respect'],
    ], [
      ['Cada generación cree que la siguiente es peor.', 'Every generation thinks the next one is worse.', 'Each generation believes the next one is worse.'],
      ['Me criaron mis abuelos.', 'My grandparents raised me.', 'I was raised by my grandparents.', 'My grandparents brought me up.'],
      ['Crecí sin internet y sobreviví.', 'I grew up without the internet and survived.', 'I grew up without internet and I survived.'],
      ['Es una costumbre que se está perdiendo.', 'It is a custom that is dying out.', 'It is a custom that is being lost.'],
      ['Los jóvenes no son perezosos, sino distintos.', 'Young people are not lazy, but different.', 'Young people are not lazy, just different.'],
    ]),
  ], { title: 'Dos países', lines: [
    ['Nieta', 'Abuela, ¿por qué viniste a este país?', 'Grandma, why did you come to this country?'],
    ['Abuela', 'Porque en el mío no había trabajo, solo promesas.', 'Because in mine there was no work, only promises.'],
    ['Nieta', '¿Fue difícil al principio?', 'Was it hard at first?'],
    ['Abuela', 'Lo más difícil no fue el idioma, sino el silencio de los domingos.', 'The hardest thing was not the language, but the silence of Sundays.'],
    ['Nieta', '¿Y no quisiste volver?', 'And did you not want to go back?'],
    ['Abuela', 'Volví una vez. Mi calle era la misma, pero yo no.', 'I went back once. My street was the same, but I was not.'],
    ['Nieta', 'Entonces, ¿de dónde eres?', 'So, where are you from?'],
    ['Abuela', 'De donde estén ustedes, mi amor.', 'From wherever you all are, my love.'],
  ], q: [['Why did the grandmother leave her country?', ['There was no work', 'There was a war', 'She wanted to study']], ['What was hardest for her?', ['Quiet Sundays', 'The language', 'The food']], ['Where does she feel she belongs?', ['With her family', 'In her old street', 'Nowhere']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>Past subjunctive after a past verb</h3>
    <p>When the main verb is past, the subjunctive moves back too: <b>Quiero que venga → Quería que viniera.</b></p>
    <h3>Passive with se</h3>
    <p><b>Se aprobó la ley</b> = the law was passed. With people as victims: <b>Se detuvo a dos personas.</b></p>
    <h3>Someone, anyone</h3>
    <p><b>alguien</b> = someone, <b>quienquiera que</b> = whoever, <b>cualquiera</b> = anyone at all.</p>`, [
    L('Rights', [
      ['derecho humano', 'human right'],
      ['igualdad', 'equality'],
      ['manifestación', 'demonstration / protest', 'demonstration', 'protest'],
      ['exigir', 'to demand', 'to require'],
      ['votar', 'to vote'],
      ['huelga', 'strike (labour)', 'strike'],
    ], [
      ['Miles de personas exigieron igualdad.', 'Thousands of people demanded equality.'],
      ['En México las mujeres no pudieron votar hasta 1953.', 'In Mexico women could not vote until 1953.', 'In Mexico, women were not able to vote until 1953.', 'Women in Mexico could not vote until 1953.'],
      ['Los conductores están en huelga.', 'The drivers are on strike.'],
      ['La manifestación fue pacífica.', 'The demonstration was peaceful.', 'The protest was peaceful.'],
      ['Pedían que se respetaran sus derechos.', 'They asked for their rights to be respected.', 'They were asking for their rights to be respected.', 'They demanded that their rights be respected.'],
      ['El agua limpia es un derecho humano.', 'Clean water is a human right.'],
    ]),
    L('The courts', [
      ['juez', 'judge'],
      ['juicio', 'trial / judgement', 'trial', 'judgement', 'judgment'],
      ['culpable', 'guilty', 'culprit'],
      ['inocente', 'innocent'],
      ['condenar', 'to sentence / to condemn', 'to sentence', 'to condemn', 'to convict'],
      ['prueba', 'proof / test', 'proof', 'evidence', 'test'],
    ], [
      ['El juez lo declaró inocente.', 'The judge declared him innocent.', 'The judge found him not guilty.'],
      ['La condenaron a dos años de cárcel.', 'She was sentenced to two years in prison.', 'They sentenced her to two years in prison.'],
      ['No hay pruebas suficientes contra él.', 'There is not enough evidence against him.'],
      ['El juicio duró tres semanas.', 'The trial lasted three weeks.'],
      ['Todos somos inocentes hasta que se demuestre lo contrario.', 'We are all innocent until proven otherwise.', 'Everyone is innocent until proven guilty.', 'We are all innocent until proven guilty.'],
    ]),
    L('Crime', [
      ['robar', 'to steal / to rob', 'to steal', 'to rob'],
      ['ladrón', 'thief', 'robber', 'burglar'],
      ['delito', 'crime / offence', 'crime', 'offence', 'offense'],
      ['víctima', 'victim'],
      ['detener', 'to arrest / to stop', 'to arrest', 'to stop', 'to detain'],
      ['sospechoso', 'suspicious / suspect', 'suspicious', 'suspect'],
    ], [
      ['Me robaron la cartera en el autobús.', 'My wallet was stolen on the bus.', 'They stole my wallet on the bus.', 'Someone stole my wallet on the bus.'],
      ['La policía detuvo a dos sospechosos.', 'The police arrested two suspects.'],
      ['El ladrón entró por el balcón.', 'The thief got in through the balcony.', 'The burglar came in through the balcony.', 'The thief entered through the balcony.'],
      ['Descargar esa película es un delito.', 'Downloading that film is a crime.', 'Downloading that movie is a crime.'],
      ['La víctima no quiso denunciar.', 'The victim did not want to press charges.', 'The victim did not want to report it.'],
      ['Le pidieron que describiera al ladrón.', 'They asked her to describe the thief.', 'They asked him to describe the thief.'],
    ]),
  ], { title: 'El testigo', lines: [
    ['Policía', 'Cuénteme qué vio anoche.', 'Tell me what you saw last night.'],
    ['Testigo', 'Vi a un hombre que salía por la ventana del banco.', 'I saw a man coming out of the window of the bank.'],
    ['Policía', '¿Podría describirlo?', 'Could you describe him?'],
    ['Testigo', 'Era alto, llevaba sombrero y corría como si le doliera una pierna.', 'He was tall, he was wearing a hat and he ran as if his leg hurt.'],
    ['Policía', '¿Lo había visto antes?', 'Had you seen him before?'],
    ['Testigo', 'Sí. Es el guardia del banco.', "Yes. He is the bank's guard."],
    ['Policía', '¿Está seguro? Él fue quien nos llamó.', 'Are you sure? He was the one who called us.'],
    ['Testigo', 'Pues entonces ya saben a quién preguntarle.', 'Well, then you know who to ask.'],
  ], q: [['What was the man wearing?', ['A hat', 'A coat', 'A mask']], ['How did he run?', ['As if his leg hurt', 'Very fast', 'Without shoes']], ['Who called the police?', ['The guard', 'The witness', 'The bank manager']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>If I had known</h3>
    <p>Unreal past: <b>si hubiera</b> + participle, <b>habría</b> + participle: <b>Si hubiera sabido, no habría invertido</b> = if I had known, I would not have invested.</p>
    <h3>Increase and decrease</h3>
    <p><b>aumentar un 5 %</b> = to rise by 5%, <b>una caída del 5 %</b> = a fall of 5%.</p>
    <h3>Whatever happens</h3>
    <p>Repeated subjunctives: <b>pase lo que pase</b> = whatever happens, <b>cueste lo que cueste</b> = whatever it costs.</p>`, [
    L('Business', [
      ['socio', 'partner (business) / member', 'partner', 'member'],
      ['invertir', 'to invest'],
      ['beneficio', 'benefit / profit', 'benefit', 'profit'],
      ['competencia', 'competition / competence', 'competition', 'competence'],
      ['cliente', 'customer / client', 'customer', 'client'],
      ['marca', 'brand / mark', 'brand', 'mark'],
    ], [
      ['Mi socio puso la mitad del dinero.', 'My partner put in half the money.', 'My business partner put up half the money.'],
      ['La competencia bajó los precios.', 'The competition lowered its prices.', 'The competition lowered their prices.', 'Our competitors lowered their prices.'],
      ['Invertimos todos los beneficios en la empresa.', 'We invested all the profits in the company.', 'We invest all the profits in the company.'],
      ['Un cliente satisfecho vale más que cualquier anuncio.', 'A satisfied customer is worth more than any advertisement.', 'A happy customer is worth more than any ad.'],
      ['La marca es conocida en toda América Latina.', 'The brand is known throughout Latin America.', 'The brand is well known all over Latin America.'],
    ]),
    L('Economic news', [
      ['inflación', 'inflation'],
      ['crisis', 'crisis'],
      ['crecimiento', 'growth'],
      ['deuda pública', 'public debt', 'national debt'],
      ['mercado laboral', 'job market', 'labour market', 'labor market'],
      ['aumentar', 'to increase', 'to rise'],
    ], [
      ['La inflación se come los sueldos.', 'Inflation eats up wages.', 'Inflation eats away at salaries.', 'Inflation is eating up salaries.'],
      ['El desempleo aumentó un dos por ciento.', 'Unemployment rose by two percent.', 'Unemployment increased by two percent.'],
      ['El país salió de la crisis más fuerte.', 'The country came out of the crisis stronger.'],
      ['El crecimiento fue menor de lo previsto.', 'Growth was lower than expected.', 'Growth was smaller than expected.', 'Growth was slower than expected.'],
      ['La deuda pública preocupa a los economistas.', 'Public debt worries economists.', 'The national debt worries economists.'],
    ]),
    L('Starting a business', [
      ['emprendedor', 'entrepreneur'],
      ['fracaso', 'failure'],
      ['éxito', 'success'],
      ['riesgo', 'risk'],
      ['pérdida', 'loss'],
      ['negociar', 'to negotiate'],
    ], [
      ['Si hubiera sabido el riesgo, no habría invertido.', 'If I had known the risk, I would not have invested.', '=No habría invertido si hubiera sabido el riesgo.'],
      ['Aprendió más del fracaso que del éxito.', 'She learned more from failure than from success.', 'He learned more from failure than from success.'],
      ['El primer año solo tuvimos pérdidas.', 'The first year we only had losses.', 'In the first year we only made losses.'],
      ['Pase lo que pase, abriremos en abril.', 'Whatever happens, we will open in April.', 'No matter what happens, we will open in April.'],
      ['Negociaron el precio durante horas.', 'They negotiated the price for hours.'],
      ['Todo emprendedor corre riesgos.', 'Every entrepreneur takes risks.'],
    ]),
  ], { title: 'La cafetería', lines: [
    ['Amelia', 'Las cuentas no salen. Perdimos dinero otra vez.', 'The numbers do not add up. We lost money again.'],
    ['Ramiro', 'Si no hubiéramos comprado esa máquina, estaríamos mejor.', 'If we had not bought that machine, we would be better off.'],
    ['Amelia', 'La máquina no es el problema. Abrieron otra cafetería enfrente.', 'The machine is not the problem. Another café opened across the street.'],
    ['Ramiro', '¿Y si bajamos los precios?', 'What if we lower our prices?'],
    ['Amelia', 'No. Ellos venden café. Nosotros vendemos un lugar donde quedarse.', 'No. They sell coffee. We sell a place to stay.'],
    ['Ramiro', 'Podríamos organizar conciertos los jueves.', 'We could organise concerts on Thursdays.'],
    ['Amelia', 'Y cursos de cocina. Eso no lo tiene la competencia.', 'And cooking classes. The competition does not have that.'],
    ['Ramiro', 'Pase lo que pase, lo habremos intentado.', 'Whatever happens, we will have tried.'],
  ], q: [['What is the real problem, says Amelia?', ['A new competitor', 'An expensive machine', 'High rent']], ['What does Amelia refuse to do?', ['Lower prices', 'Organise concerts', 'Buy a machine']], ['What will happen on Thursdays?', ['Concerts', 'Discounts', 'Cooking classes']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>Seem and look like</h3>
    <p><b>parecer</b> = to seem, <b>parecerse a</b> = to look like: <b>Se parece a su primera novela.</b></p>
    <h3>Emphasis with lo … que</h3>
    <p><b>Lo bien que escribe</b> = how well she writes. <b>No sabes lo divertida que es.</b></p>
    <h3>Although: aunque</h3>
    <p><b>Aunque</b> + indicative states a fact; + subjunctive waves it aside: <b>Aunque sea largo, léelo</b> = even if it is long, read it.</p>`, [
    L('Reviews', [
      ['crítica', 'review / criticism', 'review', 'criticism'],
      ['argumento', 'plot / argument', 'plot', 'argument'],
      ['guion', 'script', 'screenplay'],
      ['emocionante', 'exciting / moving', 'exciting', 'moving', 'thrilling'],
      ['decepcionar', 'to disappoint'],
      ['director', 'director / head', 'director', 'head', 'principal'],
    ], [
      ['La crítica fue muy dura con la película.', 'The critics were very hard on the film.', 'The critics were very hard on the movie.', 'The review was very hard on the film.'],
      ['El argumento es simple, pero el guion es brillante.', 'The plot is simple, but the script is brilliant.'],
      ['El final me decepcionó.', 'The ending disappointed me.', 'I was disappointed by the ending.', 'The end disappointed me.'],
      ['Aunque sea largo, léelo.', 'Even if it is long, read it.', 'Even though it may be long, read it.'],
      ['Es la película más emocionante del año.', 'It is the most exciting film of the year.', 'It is the most exciting movie of the year.', 'It is the most moving film of the year.'],
    ]),
    L('Taste and style', [
      ['gusto', 'taste', 'pleasure'],
      ['estilo', 'style'],
      ['belleza', 'beauty'],
      ['raro', 'strange / rare', 'strange', 'odd', 'weird', 'rare'],
      ['sencillo', 'simple', 'plain'],
      ['copiar', 'to copy'],
    ], [
      ['Sobre gustos no hay nada escrito.', 'There is no accounting for taste.', 'There is no accounting for tastes.'],
      ['Se parece a su primera novela.', 'It is like her first novel.', 'It resembles his first novel.', 'It is similar to her first novel.', 'It resembles her first novel.', 'It is like his first novel.'],
      ['Tiene un estilo sencillo y directo.', 'She has a simple and direct style.', 'He has a simple and direct style.', 'He has a simple, direct style.', 'She has a simple, direct style.'],
      ['No sabes lo divertida que es esa serie.', 'You do not know how funny that series is.', 'You have no idea how funny that series is.', 'You have no idea how fun that series is.'],
      ['Empezó copiando a los grandes maestros.', 'He started by copying the great masters.', 'She started by copying the great masters.'],
    ]),
    L('Interpretation', [
      ['significado', 'meaning'],
      ['símbolo', 'symbol'],
      ['interpretar', 'to interpret / to perform', 'to interpret', 'to perform', 'to play'],
      ['escultura', 'sculpture'],
      ['pintura', 'painting / paint', 'painting', 'paint'],
      ['sugerir', 'to suggest'],
    ], [
      ['Cada uno interpreta el cuadro a su manera.', 'Everyone interprets the painting in their own way.', 'Each person interprets the painting in their own way.'],
      ['El color rojo sugiere peligro.', 'The colour red suggests danger.', 'The color red suggests danger.'],
      ['El río es un símbolo del paso del tiempo.', 'The river is a symbol of the passage of time.', 'The river is a symbol of the passing of time.'],
      ['La escultura no tiene un significado único.', 'The sculpture does not have a single meaning.', 'The sculpture has no single meaning.'],
      ['¿Qué habrá querido decir el autor?', 'What could the author have meant?', 'I wonder what the author meant.', 'What might the author have meant?'],
      ['La pintura todavía está fresca.', 'The paint is still wet.', 'The paint is still fresh.'],
    ]),
  ], { title: 'La crítica', lines: [
    ['Olga', '¿Ya leíste la crítica de tu obra?', 'Have you read the review of your play yet?'],
    ['Fabián', 'No me atrevo. ¿Es mala?', 'I do not dare. Is it bad?'],
    ['Olga', 'Dice que el argumento es confuso, pero que los actores están magníficos.', 'It says the plot is confusing, but that the actors are magnificent.'],
    ['Fabián', '¡Confuso! Seguro que se durmió.', 'Confusing! I bet he fell asleep.'],
    ['Olga', 'También dice que lloró en la última escena.', 'It also says he cried in the last scene.'],
    ['Fabián', '¿Que lloró? ¿De verdad?', 'He cried? Really?'],
    ['Olga', '“Hacía años que el teatro no me hacía llorar”, dice aquí.', '“It had been years since the theatre made me cry”, it says here.'],
    ['Fabián', 'Qué hombre tan inteligente. Siempre lo he dicho.', 'What an intelligent man. I have always said so.'],
  ], q: [['What does the critic say about the plot?', ['It is confusing', 'It is boring', 'It is brilliant']], ['What did the critic do in the last scene?', ['He cried', 'He slept', 'He left']], ['Why does Fabián change his mind?', ["The critic praised the play's effect", 'The critic apologised', 'Olga convinced him']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Dates and centuries</h3>
    <p><b>el siglo XIX</b> (diecinueve) = the 19th century. <b>en los años sesenta</b> = in the sixties. <b>a. C. / d. C.</b> = BC / AD.</p>
    <h3>Once done</h3>
    <p>A participle can open a sentence: <b>Terminada la guerra, volvieron a casa</b> = once the war was over, they went home.</p>
    <h3>By + -ing</h3>
    <p>A gerund shows how: <b>Conservan su lengua hablándola en casa</b> = they preserve their language by speaking it at home.</p>`, [
    L('History', [
      ['guerra', 'war'],
      ['siglo', 'century'],
      ['independencia', 'independence'],
      ['ejército', 'army'],
      ['imperio', 'empire'],
      ['huir', 'to flee', 'to run away', 'to escape'],
    ], [
      ['La guerra terminó hace casi un siglo.', 'The war ended almost a century ago.'],
      ['México celebra su independencia en septiembre.', 'Mexico celebrates its independence in September.'],
      ['El imperio inca construyó caminos por toda la montaña.', 'The Inca empire built roads all over the mountains.', 'The Inca empire built roads throughout the mountains.'],
      ['Mi familia huyó con lo que llevaba puesto.', 'My family fled with the clothes on their backs.', 'My family fled with only the clothes they were wearing.'],
      ['Terminada la guerra, los soldados volvieron a casa.', 'Once the war was over, the soldiers went home.', 'When the war was over, the soldiers returned home.'],
    ]),
    L('Traditions', [
      ['tradición', 'tradition'],
      ['antepasado', 'ancestor'],
      ['ofrenda', 'offering'],
      ['artesano', 'craftsman', 'artisan'],
      ['orgullo', 'pride'],
      ['heredar', 'to inherit'],
    ], [
      ['En noviembre ponemos una ofrenda para nuestros muertos.', 'In November we set up an offering for our dead.', 'In November we put up an offering for our dead.'],
      ['Heredé este anillo de mi bisabuela.', 'I inherited this ring from my great-grandmother.'],
      ['Los artesanos tejen como lo hacían sus antepasados.', 'The craftsmen weave the way their ancestors did.', 'The artisans weave as their ancestors did.'],
      ['La tradición se mantiene viva gracias a los jóvenes.', 'The tradition is kept alive thanks to young people.', 'The tradition stays alive thanks to young people.', 'The tradition is kept alive by young people.'],
      ['Hablan de su pueblo con orgullo.', 'They speak of their town with pride.', 'They talk about their village with pride.', 'They speak about their town with pride.'],
    ]),
    L('Identity', [
      ['identidad', 'identity'],
      ['pertenecer', 'to belong'],
      ['lengua materna', 'mother tongue', 'native language'],
      ['mezcla', 'mixture', 'mix'],
      ['patria', 'homeland', 'native land'],
      ['indígena', 'indigenous'],
    ], [
      ['Mi lengua materna es el quechua.', 'My mother tongue is Quechua.', 'My native language is Quechua.'],
      ['Conservan su lengua hablándola en casa.', 'They preserve their language by speaking it at home.', 'They keep their language by speaking it at home.'],
      ['Somos una mezcla de muchas culturas.', 'We are a mixture of many cultures.', 'We are a mix of many cultures.'],
      ['A veces siento que no pertenezco a ningún lugar.', 'Sometimes I feel that I do not belong anywhere.', 'Sometimes I feel I do not belong anywhere.', 'Sometimes I feel like I do not belong anywhere.'],
      ['Los pueblos indígenas defienden su tierra.', 'Indigenous peoples defend their land.', 'The indigenous peoples are defending their land.'],
      ['La patria es donde uno se siente en casa.', 'Home is where you feel at home.', 'Your homeland is where you feel at home.', "One's homeland is where one feels at home."],
    ]),
  ], { title: 'El altar', lines: [
    ['Turista', 'Perdone, ¿de quién es la foto del altar?', 'Excuse me, whose photo is that on the altar?'],
    ['Refugio', 'De mi marido. Esta noche viene a cenar.', "My husband's. He is coming to dinner tonight."],
    ['Turista', '¿Cómo dice?', 'I beg your pardon?'],
    ['Refugio', 'Es Día de Muertos. Le puse su plato preferido y un poco de tequila.', 'It is the Day of the Dead. I put out his favourite dish and a little tequila.'],
    ['Turista', 'Ah, entiendo. ¿Y no le da tristeza?', 'Ah, I see. And does it not make you sad?'],
    ['Refugio', 'Un poco. Pero más triste sería olvidarlo.', 'A little. But forgetting him would be sadder.'],
    ['Turista', 'En mi país no hablamos de los muertos.', 'In my country we do not talk about the dead.'],
    ['Refugio', 'Pobrecitos. ¡Con lo que les gusta la conversación!', 'Poor things. And they do so love a chat!'],
  ], q: [['Who is in the photo?', ["Refugio's husband", "Refugio's son", 'A saint']], ['What did she put on the altar?', ['His favourite food and tequila', 'Flowers and books', 'A letter']], ['What would be sadder, for Refugio?', ['Forgetting him', 'Eating alone', 'Leaving home']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Linking ideas</h3>
    <p><b>por un lado … por otro</b> = on the one hand … on the other, <b>sin embargo</b> = however, <b>por lo tanto</b> = therefore, <b>además</b> = moreover.</p>
    <h3>Rejecting a claim</h3>
    <p><b>No es que</b> + subjunctive: <b>No es que sea malo, es que es caro</b> = it is not that it is bad, it is that it is expensive.</p>
    <h3>Even if</h3>
    <p><b>Por mucho que</b> + subjunctive = however much: <b>Por mucho que insistas, no iré.</b></p>`, [
    L('Making a case', [
      ['sin embargo', 'however', 'nevertheless'],
      ['por lo tanto', 'therefore', 'so'],
      ['además', 'besides / moreover', 'besides', 'moreover', 'in addition'],
      ['ventaja', 'advantage'],
      ['desventaja', 'disadvantage'],
      ['convencer', 'to convince', 'to persuade'],
    ], [
      ['Por un lado es barato; por otro, contamina.', 'On the one hand it is cheap; on the other, it pollutes.'],
      ['El plan tiene más ventajas que desventajas.', 'The plan has more advantages than disadvantages.'],
      ['Sus razones no me convencen.', 'His reasons do not convince me.', 'Her reasons do not convince me.', 'Their reasons do not convince me.'],
      ['Es caro y, además, no funciona.', 'It is expensive and, besides, it does not work.', 'It is expensive and, moreover, it does not work.'],
      ['Los datos son claros; sin embargo, nadie actúa.', 'The data are clear; however, nobody acts.', 'The data is clear; however, no one acts.', 'The data is clear; however, nobody is acting.'],
      ['No hay pruebas; por lo tanto, no puedo acusarlo.', 'There is no evidence; therefore, I cannot accuse him.', 'There is no proof; therefore, I cannot accuse him.'],
    ]),
    L('Disagreeing politely', [
      ['matiz', 'nuance'],
      ['malentendido', 'misunderstanding'],
      ['respetar', 'to respect'],
      ['interrumpir', 'to interrupt'],
      ['insistir', 'to insist'],
      ['equivocado', 'mistaken / wrong', 'mistaken', 'wrong'],
    ], [
      ['Respeto tu opinión, pero no la comparto.', 'I respect your opinion, but I do not share it.'],
      ['Déjame terminar, no me interrumpas.', 'Let me finish, do not interrupt me.'],
      ['No es que sea malo, es que es caro.', 'It is not that it is bad, it is that it is expensive.', 'It is not that it is bad, it is just expensive.'],
      ['Creo que hay un malentendido.', 'I think there is a misunderstanding.', 'I think there has been a misunderstanding.'],
      ['Por mucho que insistas, no voy a cambiar de idea.', 'However much you insist, I am not going to change my mind.', 'No matter how much you insist, I am not going to change my mind.'],
      ['Quizás esté equivocada, pero lo dudo.', 'Maybe I am wrong, but I doubt it.', 'Perhaps I am mistaken, but I doubt it.', 'I may be wrong, but I doubt it.'],
    ]),
    L('Finding agreement', [
      ['ceder', 'to give in / to yield', 'to give in', 'to yield', 'to give way'],
      ['acuerdo', 'agreement', 'deal'],
      ['punto medio', 'middle ground'],
      ['compromiso', 'commitment / compromise', 'commitment', 'compromise'],
      ['conflicto', 'conflict'],
      ['resolver', 'to solve / to resolve', 'to solve', 'to resolve'],
    ], [
      ['Llegamos a un acuerdo después de seis horas.', 'We reached an agreement after six hours.'],
      ['Ninguno de los dos quiso ceder.', 'Neither of them wanted to give in.', 'Neither of the two wanted to give in.', 'Neither of them would give in.'],
      ['Hay que buscar un punto medio.', 'We have to look for a middle ground.', 'We have to find a middle ground.', 'We need to find a middle ground.'],
      ['El conflicto se resolvió hablando.', 'The conflict was resolved by talking.', 'The conflict was solved by talking.'],
      ['Es un compromiso serio, no una promesa vacía.', 'It is a serious commitment, not an empty promise.'],
    ]),
  ], { title: 'La mascota', lines: [
    ['Hija', 'Por un lado, un perro nos haría compañía; por otro, haríamos más ejercicio.', 'On the one hand, a dog would keep us company; on the other, we would exercise more.'],
    ['Padre', 'Veo que has preparado tus argumentos.', 'I see you have prepared your arguments.'],
    ['Hija', 'Además, yo lo sacaría a pasear todos los días.', 'Besides, I would take it for a walk every day.'],
    ['Padre', 'Eso dijiste del pez, y el pez no necesitaba pasear.', 'You said that about the fish, and the fish did not need walks.'],
    ['Hija', 'Tenía ocho años. He madurado.', 'I was eight. I have matured.'],
    ['Padre', 'No es que no me gusten los perros, es que viajamos mucho.', 'It is not that I do not like dogs, it is that we travel a lot.'],
    ['Hija', '¿Y si cuidamos el de la vecina los fines de semana?', "What if we look after the neighbour's at weekends?"],
    ['Padre', 'Mira, eso sí es un punto medio.', 'Now that is a middle ground.'],
  ], q: [['What does the daughter want?', ['A dog', 'A fish', 'A trip']], ['Why is the father against it?', ['They travel a lot', 'He is allergic', 'Dogs are expensive']], ['What is the compromise?', ["Looking after the neighbour's dog", 'Buying a smaller dog', 'Getting another fish']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'solicité': '(I) applied for', 'coordinadora': 'coordinator (woman)', 'portugués': 'Portuguese', 'indispensable': 'essential',
  'buscan': '(they) look for', 'alguien': 'someone', 'habilidades': 'skills', 'comunicación': 'communication', 'candidatos': 'candidates',
  'entrevistaron': '(they) interviewed', 'estaría': '(I, he, she) would be', 'dieron': '(they) gave', 'pedir': 'to ask for', 'jefa': 'boss (woman)',
  'justa': 'fair (f.)', 'reconoce': '(he, she) recognises', 'flexible': 'flexible', 'rindo': '(I) perform / get things done',
  'evalúan': '(they) evaluate', 'despidieron': '(they) fired', 'previo': 'prior (sin previo aviso = without warning)', 'aviso': 'notice / warning',
  'pesar': '(a pesar de = despite)', 'decidí': '(I) decided', 'arriesgarme': 'to take a risk (me)', 'cuarenta': 'forty',
  'jubilaré': '(me jubilaré = I will retire)', 'arrepentido': 'regretted', 'haberme': 'to have (me)', 'ido': 'gone',
  'verdad': 'truth (¿es verdad? = is it true?)', 'renunciaste': '(you) resigned', 'bufete': 'law firm',
  'llevaba': '(I, he, she) had spent (time) / was wearing', 'trabajando': 'working', 'dependiera': '(past subjunctive) depended', 'ello': 'it / that',
  'acababan': '(acababan de = they had just)', 'darte': 'to give you', 'precisamente': 'exactly', 'di': '(me di cuenta = I realised) / say!',
  'prima': 'cousin (woman)', 'valiente': 'brave', 'daba': 'gave (me daba miedo = it scared me)', 'titulares': 'headlines',
  'quiso': '(he, she) wanted (no quiso = refused)', 'revelar': 'to reveal', 'fuentes': 'sources', 'salió': '(he, she, it) came out',
  'periódicos': 'newspapers', 'difundieron': '(they) spread', 'comprobarla': 'to check it', 'ningún': 'no / not any', 'totalmente': 'totally',
  'según': 'according to', 'informe': 'report', 'situación': 'situation', 'empeorado': 'got worse', 'pasamos': '(we) spend (time)',
  'redes': 'networks', 'sociales': 'social (pl.)', 'dudo': '(I) doubt', 'sea': '(subjunctive) is', 'real': 'real', 'comprueba': 'check',
  'cierto': 'true', 'seguidores': 'followers', 'publiques': '(no publiques = do not post)', 'otros': 'others', 'permiso': 'permission',
  'palabras': 'words', 'provocaron': '(they) caused', 'gran': 'great / big', 'medios': 'media / means', 'influyen': '(they) influence',
  'pensamos': '(we) think', 'cambien': '(subjunctive) they change', 'delicado': 'delicate', 'viste': '(you) saw', 'tiburón': 'shark',
  'compartí': '(I) shared', 'elías': 'Elías (name)', 'falsa': 'fake (f.)', 'ser': 'to be', 'noticias': 'news', 'inventa': '(se inventa = makes up)',
  'comprobaste': '(you) checked', 'busqué': '(I) looked for', 'imagen': 'image', 'original': 'original', 'tardé': '(I) took (time)',
  'borrarla': 'to delete it', 'resultados': 'results', 'contradicen': '(they) contradict', 'teoría': 'theory', 'duró': 'lasted', 'década': 'decade',
  'estudio': 'study / (I) study', 'demuestra': 'shows / proves', 'alarga': 'lengthens', 'pura': 'pure (f.)', 'casualidad': 'chance / coincidence',
  'repitieron': '(they) repeated', 'hábitos': 'habits', 'previene': 'prevents', 'enfermedades': 'diseases', 'tabaco': 'tobacco', 'incluso': 'even',
  'pequeñas': 'small (f. pl.)', 'cantidades': 'amounts', 'duermes': '(you) sleep', 'comes': '(you) eat',
  'pasar': 'to pass (pasar hambre = to go hungry)', 'hambre': 'hunger', 'larga': 'long (f.)', 'lista': 'list', 'espera': 'wait',
  'operarse': 'to have an operation', 'funcionó': 'worked', 'esperábamos': '(we) expected', 'faltan': 'are missing', 'enfermeros': 'nurses',
  'debería': 'should', 'redujo': 'reduced', 'casos': 'cases', 'mitad': 'half', 'doctora': 'doctor (woman)', 'dormimos': '(we) sleep',
  'decidimos': '(we) decide', 'descubrieron': '(they) discovered', 'dejaran': '(past subjunctive) they left', 'cuáles': 'which (pl.)',
  'dormían': '(they) slept', 'usted': 'you (formal)', 'intento': '(I) try', 'médicos': 'doctors', 'pésimos': 'terrible (pl.)', 'pacientes': 'patients',
  'vaciado': 'emptied', 'embalses': 'reservoirs', 'glaciares': 'glaciers', 'derriten': '(se derriten = they melt)', 'obligó': '(he, she, it) forced',
  'evacuar': 'to evacuate', 'pueblos': 'towns / peoples', 'inundaciones': 'floods', 'frecuentes': 'frequent (pl.)', 'actuemos': '(subjunctive) we act',
  'será': '(it) will be', 'energías': 'energies', 'renovables': 'renewable (pl.)', 'baratas': 'cheap (f. pl.)', 'pusimos': '(we) put',
  'paneles': 'panels', 'solares': 'solar (pl.)', 'depende': 'depends', 'desperdiciamos': '(we) waste', 'comida': 'food / meal', 'dado': 'given',
  'cuánta': 'how much (f.)', 'anunció': 'announced', 'medidas': 'measures', 'urgentes': 'urgent (pl.)', '2050': 'dos mil cincuenta',
  'plantaron': '(they) planted', 'árboles': 'trees', 'reduce': 'reduces', 'ecológica': 'ecological (f.)', 'servirán': '(they) will be useful',
  'participen': '(subjunctive) they take part', 'hagamos': '(subjunctive) we do', 'propongo': '(I) propose', 'recoger': 'to collect',
  'techos': 'roofs', 'pone': '(he, she, it) puts / says (in writing)', 'hacía': '(he, she) used to do / (hacía años = for years)', 'tanques': 'tanks',
  'sino': 'but rather', 'vieja': 'old (f.)', 'mejores': 'best / better (pl.)', 'suelen': '(they) usually do', 'serlo': 'to be so', 'entre': 'between',
  'ricos': 'rich (pl.)', 'pobres': 'poor (pl.)', 'sigue': '(he, she, it) continues', 'creciendo': 'growing', 'tienen': '(they) have',
  'mismas': 'same (f. pl.)', 'oportunidades': 'opportunities', 'reduciendo': 'shrinking', 'pobre': 'poor', 'elección': 'choice / election',
  'concentra': '(se concentra = is concentrated)', 'pocas': 'few (f.)', 'cruzaron': '(they) crossed', 'mochila': 'backpack',
  'echo': '(echo de menos = I miss)', 'tierra': 'land / earth', 'refugiados': 'refugees', 'huyeron': '(they) fled', 'estudia': '(he, she) studies',
  'haya': '(subjunctive of haber) has / have', 'nacido': 'born', 'cambia': 'changes', 'raíces': 'roots', 'cree': '(he, she) believes',
  'criaron': '(they) raised', 'abuelos': 'grandparents', 'crecí': '(I) grew up', 'sobreviví': '(I) survived', 'perdiendo': 'losing',
  'jóvenes': 'young people', 'perezosos': 'lazy (pl.)', 'distintos': 'different (pl.)', 'viniste': '(you) came', 'mío': 'mine', 'promesas': 'promises',
  'principio': 'beginning', 'silencio': 'silence', 'quisiste': '(you) wanted', 'volver': 'to go back', 'volví': '(I) went back', 'misma': 'same (f.)',
  'donde': 'where', 'estén': '(subjunctive) they / you all are', 'ustedes': 'you (all)', 'miles': 'thousands', 'exigieron': '(they) demanded',
  'mujeres': 'women', 'pudieron': '(they) could', '1953': 'mil novecientos cincuenta y tres', 'conductores': 'drivers', 'pacífica': 'peaceful (f.)',
  'pedían': '(they) asked for', 'respetaran': '(past subjunctive) they respected', 'derechos': 'rights', 'limpia': 'clean (f.)', 'humano': 'human',
  'declaró': '(he, she) declared', 'condenaron': '(they) sentenced', 'pruebas': 'evidence / tests', 'suficientes': 'enough (pl.)',
  'inocentes': 'innocent (pl.)', 'demuestre': '(subjunctive) is proven', 'contrario': 'opposite', 'robaron': '(they) stole', 'cartera': 'wallet',
  'detuvo': '(he, she) arrested', 'sospechosos': 'suspects', 'entró': '(he, she) came in', 'denunciar': 'to report (a crime)',
  'describiera': '(past subjunctive) described', 'cuénteme': 'tell me (usted)', 'vio': '(he, she) saw', 'salía': '(he, she) was coming out',
  'describirlo': 'to describe him', 'corría': '(he, she) was running', 'doliera': '(past subjunctive) hurt', 'guardia': 'guard', 'quien': 'who',
  'saben': '(they) know', 'preguntarle': 'to ask him / her', 'puso': '(he, she) put', 'invertimos': '(we) invest / invested', 'beneficios': 'profits',
  'satisfecho': 'satisfied', 'anuncio': 'advertisement', 'conocida': 'known (f.)', 'américa': 'America', 'latina': 'Latin (f.)',
  'come': '(he, she) eats', 'sueldos': 'salaries', 'aumentó': 'rose', 'previsto': 'expected', 'pública': 'public (f.)', 'preocupa': 'worries',
  'economistas': 'economists', 'hubiera': '(past subjunctive of haber) had', 'sabido': 'known', 'habría': 'would have', 'invertido': 'invested',
  'aprendió': '(he, she) learned', 'tuvimos': '(we) had', 'pérdidas': 'losses', 'pase': '(subjunctive) happens (pase lo que pase = whatever happens)',
  'abriremos': '(we) will open', 'abril': 'April', 'negociaron': '(they) negotiated', 'corre': 'runs', 'riesgos': 'risks',
  'cuentas': 'accounts / sums', 'salen': '(they) come out', 'perdimos': '(we) lost', 'hubiéramos': '(past subjunctive) we had', 'comprado': 'bought',
  'máquina': 'machine', 'estaríamos': '(we) would be', 'abrieron': '(they) opened', 'cafetería': 'café', 'enfrente': 'opposite / across the street',
  'bajamos': '(we) lower', 'venden': '(they) sell', 'vendemos': '(we) sell', 'quedarse': 'to stay', 'podríamos': '(we) could',
  'conciertos': 'concerts', 'jueves': 'Thursday', 'cursos': 'courses', 'habremos': '(we) will have', 'intentado': 'tried', 'simple': 'simple',
  'brillante': 'brilliant', 'decepcionó': 'disappointed', 'léelo': 'read it', 'sobre': 'about / on', 'gustos': 'tastes', 'directo': 'direct',
  'sabes': '(you) know', 'divertida': 'fun / funny (f.)', 'serie': 'series', 'copiando': 'copying', 'grandes': 'big / great (pl.)',
  'maestros': 'masters / teachers', 'interpreta': '(he, she) interprets', 'manera': 'way', 'sugiere': 'suggests', 'peligro': 'danger',
  'paso': 'passage / step', 'único': 'only / single', 'habrá': 'will have (¿qué habrá…? = I wonder what…)', 'querido': 'wanted / dear',
  'decir': 'to say (querer decir = to mean)', 'fresca': 'fresh (f.)', 'leíste': '(you) read', 'atrevo': '(me atrevo = I dare)', 'mala': 'bad (f.)',
  'confuso': 'confusing', 'actores': 'actors', 'magníficos': 'magnificent (pl.)', 'durmió': '(he, she) slept', 'lloró': '(he, she) cried',
  'escena': 'scene', 'teatro': 'theatre', 'llorar': 'to cry', 'inteligente': 'intelligent', 'dicho': 'said', 'terminó': 'ended',
  'celebra': 'celebrates', 'septiembre': 'September', 'inca': 'Inca', 'construyó': '(he, she, it) built', 'caminos': 'roads / paths',
  'huyó': '(he, she) fled', 'terminada': 'finished (f.)', 'soldados': 'soldiers', 'volvieron': '(they) went back', 'noviembre': 'November',
  'ponemos': '(we) put', 'nuestros': 'our (pl.)', 'muertos': 'dead (pl.)', 'heredé': '(I) inherited', 'anillo': 'ring',
  'bisabuela': 'great-grandmother', 'artesanos': 'craftsmen', 'tejen': '(they) weave', 'hacían': '(they) used to do', 'antepasados': 'ancestors',
  'mantiene': 'keeps', 'viva': 'alive (f.)', 'hablan': '(they) speak', 'lengua': 'language / tongue', 'materna': 'maternal (f.)', 'quechua': 'Quechua',
  'conservan': '(they) preserve', 'hablándola': 'speaking it', 'culturas': 'cultures', 'pertenezco': '(I) belong', 'indígenas': 'indigenous (pl.)',
  'defienden': '(they) defend', 'siente': '(he, she) feels', 'perdone': 'excuse me (usted)', 'altar': 'altar', 'marido': 'husband',
  'preferido': 'favourite', 'tequila': 'tequila', 'ah': 'ah', 'tristeza': 'sadness', 'sería': 'would be', 'olvidarlo': 'to forget him',
  'hablamos': '(we) speak', 'pobrecitos': 'poor things', 'les': '(to) them', 'conversación': 'conversation', 'contamina': 'pollutes',
  'ventajas': 'advantages', 'desventajas': 'disadvantages', 'razones': 'reasons', 'convencen': '(they) convince', 'datos': 'data',
  'claros': 'clear (pl.)', 'embargo': '(sin embargo = however)', 'actúa': '(he, she) acts', 'acusarlo': 'to accuse him', 'comparto': '(I) share',
  'déjame': 'let me', 'interrumpas': '(no me interrumpas = do not interrupt me)', 'insistas': '(subjunctive) you insist',
  'esté': '(subjunctive) is / am', 'equivocada': 'mistaken (f.)', 'llegamos': '(we) arrive / arrived', 'ninguno': 'none / neither',
  'resolvió': '(se resolvió = was resolved)', 'serio': 'serious', 'promesa': 'promise', 'vacía': 'empty (f.)', 'compañía': 'company',
  'haríamos': '(we) would do', 'veo': '(I) see', 'has': '(you) have', 'preparado': 'prepared', 'tus': 'your (pl.)', 'argumentos': 'arguments',
  'sacaría': '(I) would take out', 'pasear': 'to go for a walk', 'dijiste': '(you) said', 'necesitaba': 'needed', 'madurado': 'matured',
  'gusten': '(subjunctive) please', 'viajamos': '(we) travel', 'cuidamos': '(we) look after', 'vecina': 'neighbour (woman)',
  'fines': 'ends (fines de semana = weekends)', 'echar': 'to throw',
});
})();
