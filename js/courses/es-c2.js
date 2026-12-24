// OpenLingo: Spanish course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as es.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.es;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>Softening a claim</h3>
    <p><b>diría que</b> = I would say, <b>cuando menos</b> = to say the least, <b>por así decirlo</b> = so to speak, <b>en cierto modo</b> = in a way.</p>
    <h3>Litotes: not bad at all</h3>
    <p>Denying the opposite is a favourite understatement: <b>No está nada mal</b> = it is very good. <b>No es precisamente un genio</b> = he is far from clever.</p>
    <h3>Ironic word order</h3>
    <p><b>¡Menudo amigo!</b>, <b>¡Vaya ayuda!</b> and <b>¡Bonita hora de llegar!</b> praise in form and complain in meaning.</p>`, [
    L('Hedging', [
      ['por así decirlo', 'so to speak'],
      ['en cierto modo', 'in a way'],
      ['cuando menos', 'to say the least / at least', 'to say the least', 'at least'],
      ['presunto', 'alleged'],
      ['aparentemente', 'apparently'],
    ], [
      ['Es, por así decirlo, un genio incomprendido.', 'He is, so to speak, a misunderstood genius.'],
      ['La explicación es, cuando menos, curiosa.', 'The explanation is curious, to say the least.', 'The explanation is, to say the least, curious.'],
      ['En cierto modo, los dos tienen razón.', 'In a way, they are both right.', 'In a way, both are right.'],
      ['El presunto culpable estaba de viaje.', 'The alleged culprit was away travelling.', 'The alleged culprit was away on a trip.', 'The alleged culprit was travelling.'],
      ['Yo diría que no le entusiasmó la idea.', 'I would say he was not thrilled with the idea.', 'I would say she was not thrilled with the idea.', 'I would say he was not keen on the idea.'],
    ]),
    L('Irony', [
      ['ironía', 'irony'],
      ['menudo', 'what a … (ironic) / small', 'what a', 'small'],
      ['sarcasmo', 'sarcasm'],
      ['guiño', 'wink'],
      ['tomarse en serio', 'to take seriously'],
    ], [
      ['¡Menudo amigo tienes!', 'Some friend you have!', 'What a friend you have!'],
      ['¡Bonita hora de llegar!', 'A fine time to arrive!', 'A fine time to turn up!', 'What a time to arrive!'],
      ['La ironía no siempre se entiende por escrito.', 'Irony is not always understood in writing.', 'Irony does not always come across in writing.'],
      ['Se toma todo en serio, hasta los chistes.', 'He takes everything seriously, even jokes.', 'She takes everything seriously, even jokes.'],
    ]),
    L('Understatement', [
      ['nada mal', 'not bad at all'],
      ['quedarse corto', 'to fall short / to understate', 'to fall short', 'to understate'],
      ['precisamente', 'precisely', 'exactly'],
      ['modestia', 'modesty'],
      ['discreto', 'discreet / modest', 'discreet', 'modest', 'unremarkable'],
    ], [
      ['Para ser tu primera novela, no está nada mal.', 'For your first novel, it is not bad at all.', 'For a first novel, it is not bad at all.'],
      ['No es precisamente barato.', 'It is not exactly cheap.'],
      ['Decir que llovió es quedarse corto.', 'To say it rained is an understatement.', 'To say that it rained is an understatement.', 'Saying it rained is an understatement.'],
      ['Modestia aparte, me quedó riquísimo.', 'Modesty aside, it turned out delicious.', 'Modesty aside, it came out delicious.'],
      ['Tuvo un éxito más bien discreto.', 'It had rather modest success.', 'It was a rather modest success.', 'He had rather modest success.'],
    ]),
  ], { title: 'La cena de la suegra', lines: [
    ['Suegra', '¿Y qué te pareció el pescado?', 'And what did you think of the fish?'],
    ['Yerno', 'Tenía… mucha personalidad.', 'It had… a lot of personality.'],
    ['Suegra', '¿Personalidad?', 'Personality?'],
    ['Yerno', 'Quiero decir que no me ha dejado indiferente.', 'I mean that it has not left me indifferent.'],
    ['Suegra', 'En esta casa, cuando algo está malo, se dice.', 'In this house, when something is bad, we say so.'],
    ['Yerno', 'En ese caso, señora, ¿tiene usted pan?', 'In that case, madam, do you have any bread?'],
  ], q: [['What did the son-in-law really think of the fish?', ['It was bad', 'It was excellent', 'It was too small']], ['How does he first express it?', ['With a polite evasion', 'With a joke about fishermen', 'With silence']], ['What does he finally ask for?', ['Bread', 'More fish', 'The recipe']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>The writer steps back</h3>
    <p>Academic Spanish prefers <b>se</b> or <b>nosotros</b>: <b>se analizan los datos</b>, <b>consideramos que</b>.</p>
    <h3>Signposting</h3>
    <p><b>en primer lugar</b> = firstly, <b>a continuación</b> = next, <b>por último</b> = lastly, <b>en resumidas cuentas</b> = in short.</p>
    <h3>The latter, the former</h3>
    <p><b>este último</b> = the latter, <b>aquel</b> = the former, <b>dicho estudio</b> = the said study.</p>`, [
    L('Structure', [
      ['introducción', 'introduction'],
      ['a continuación', 'next / below', 'next', 'below'],
      ['hipótesis', 'hypothesis'],
      ['abordar', 'to address / to tackle', 'to address', 'to tackle'],
      ['en resumidas cuentas', 'in short', 'all in all'],
    ], [
      ['A continuación se presentan los resultados.', 'The results are presented below.', 'The results are presented next.'],
      ['Este artículo aborda un problema poco estudiado.', 'This article addresses a little-studied problem.', 'This paper addresses an understudied problem.', 'This article tackles a little-studied problem.'],
      ['La hipótesis no se confirmó.', 'The hypothesis was not confirmed.'],
      ['En resumidas cuentas, falta más investigación.', 'In short, more research is needed.', 'All in all, more research is needed.'],
    ]),
    L('Argument', [
      ['premisa', 'premise'],
      ['sostener', 'to maintain / to hold', 'to maintain', 'to hold', 'to argue'],
      ['contraejemplo', 'counterexample'],
      ['cabe señalar', 'it should be noted', 'it is worth noting'],
      ['desprenderse', 'to follow from / to come off', 'to follow', 'to come off', 'to come away'],
    ], [
      ['Cabe señalar que la muestra es pequeña.', 'It should be noted that the sample is small.', 'It is worth noting that the sample is small.'],
      ['La autora sostiene que el lenguaje moldea el pensamiento.', 'The author argues that language shapes thought.', 'The author maintains that language shapes thought.'],
      ['De estos datos se desprende una conclusión incómoda.', 'An uncomfortable conclusion follows from these data.', 'An uncomfortable conclusion follows from this data.'],
      ['Basta un contraejemplo para invalidar la premisa.', 'One counterexample is enough to invalidate the premise.', 'A single counterexample is enough to invalidate the premise.'],
    ]),
    L('Sources', [
      ['bibliografía', 'bibliography'],
      ['citar', 'to cite', 'to quote'],
      ['plagio', 'plagiarism'],
      ['nota al pie', 'footnote'],
      ['dicho estudio', 'the said study', 'said study', 'that study'],
    ], [
      ['Sin citar la fuente, es plagio.', 'Without citing the source, it is plagiarism.', 'If you do not cite the source, it is plagiarism.'],
      ['Lo mejor del libro está en las notas al pie.', 'The best part of the book is in the footnotes.', 'The best of the book is in the footnotes.'],
      ['Dicho estudio ha sido muy criticado.', 'That study has been heavily criticised.', 'The said study has been much criticized.', 'That study has been heavily criticized.'],
      ['La bibliografía ocupa más que el texto.', 'The bibliography takes up more space than the text.', 'The bibliography is longer than the text.'],
      ['Muchos lo citan, pero pocos lo han leído.', 'Many cite him, but few have read him.', 'Many cite it, but few have read it.', 'Many quote him, but few have read him.'],
    ]),
  ], { title: 'La tesis', lines: [
    ['Directora', 'He leído su tercer capítulo.', 'I have read your third chapter.'],
    ['Doctorando', '¿Y qué le pareció?', 'And what did you think?'],
    ['Directora', 'Tiene ideas originales e ideas bien fundamentadas.', 'It has original ideas and well-founded ideas.'],
    ['Doctorando', '¡Muchas gracias!', 'Thank you very much!'],
    ['Directora', 'Lástima que las originales no estén fundamentadas y las fundamentadas no sean originales.', 'A pity that the original ones are not well founded and the well-founded ones are not original.'],
    ['Doctorando', 'Entiendo. Vuelvo a la biblioteca.', 'I see. Back to the library I go.'],
    ['Directora', 'Llévese un abrigo. Va para largo.', 'Take a coat. It is going to be a long job.'],
  ], q: [['What is wrong with the original ideas?', ['They are not well founded', 'They are too long', 'They are copied']], ['What is wrong with the well-founded ideas?', ['They are not original', 'They are too difficult', 'They are out of date']], ['What does the coat suggest?', ['He will be there for a long time', 'The library is closed', 'She wants him to leave the country']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Conditions with de</h3>
    <p><b>De no llegar a un acuerdo, iremos a juicio</b> = failing an agreement, we will go to court.</p>
    <h3>Provided that</h3>
    <p><b>siempre y cuando</b> + subjunctive = provided that: <b>Firmo, siempre y cuando cambien la cláusula.</b></p>
    <h3>Diplomatic past</h3>
    <p>The imperfect softens a request: <b>Quería proponerles algo</b> = I wanted to propose something to you.</p>`, [
    L('At the table', [
      ['regatear', 'to haggle'],
      ['contraoferta', 'counteroffer'],
      ['cláusula', 'clause'],
      ['margen de maniobra', 'room for manoeuvre', 'room for maneuver', 'leeway'],
      ['siempre y cuando', 'provided that', 'as long as'],
    ], [
      ['Firmo, siempre y cuando cambien esa cláusula.', 'I will sign, provided that you change that clause.', 'I will sign, as long as they change that clause.', 'I will sign as long as you change that clause.'],
      ['No tenemos mucho margen de maniobra.', 'We do not have much room for manoeuvre.', 'We do not have much room for maneuver.', 'We do not have much leeway.'],
      ['Su contraoferta nos tomó por sorpresa.', 'Their counteroffer took us by surprise.', 'Your counteroffer took us by surprise.', 'His counteroffer took us by surprise.'],
      ['Aquí no se regatea: el precio es fijo.', 'There is no haggling here: the price is fixed.', 'We do not haggle here: the price is fixed.'],
    ]),
    L('Diplomacy', [
      ['tregua', 'truce'],
      ['portavoz', 'spokesperson'],
      ['tensar', 'to strain / to tighten', 'to strain', 'to tighten'],
      ['represalia', 'retaliation', 'reprisal'],
      ['limar asperezas', 'to smooth things over', 'to iron out differences'],
    ], [
      ['Se reunieron en secreto para limar asperezas.', 'They met in secret to smooth things over.', 'They met secretly to iron out their differences.', 'They met in secret to iron out their differences.'],
      ['La tregua duró lo que un suspiro.', 'The truce lasted no longer than a sigh.', 'The truce lasted as long as a sigh.'],
      ['El portavoz habló una hora sin decir nada.', 'The spokesperson spoke for an hour without saying anything.', 'The spokesman talked for an hour without saying anything.'],
      ['No conviene tensar demasiado la cuerda.', 'It is best not to push things too far.', 'It is not wise to stretch the rope too tight.', 'It is better not to push your luck.'],
    ]),
    L('Compromise', [
      ['concesión', 'concession'],
      ['a regañadientes', 'reluctantly', 'grudgingly'],
      ['a cambio de', 'in exchange for'],
      ['dar su brazo a torcer', 'to give in / to back down', 'to give in', 'to back down'],
      ['estancarse', 'to stall', 'to stagnate', 'to reach a deadlock'],
    ], [
      ['Aceptó a regañadientes.', 'He accepted reluctantly.', 'She accepted reluctantly.', 'She agreed grudgingly.', 'He agreed grudgingly.'],
      ['Nadie quiere dar su brazo a torcer.', 'Nobody wants to back down.', 'Nobody wants to give in.', 'No one wants to give in.', 'No one wants to back down.'],
      ['Cedieron en el precio a cambio de más tiempo.', 'They gave way on the price in exchange for more time.', 'They gave in on the price in exchange for more time.'],
      ['Las conversaciones se estancaron por un detalle.', 'The talks stalled over a detail.', 'The talks stalled because of a detail.'],
      ['Toda concesión tiene un precio.', 'Every concession has a price.'],
    ]),
  ], { title: 'La herencia', lines: [
    ['Mediadora', 'Entonces, ¿quién se queda con la casa?', 'So, who keeps the house?'],
    ['Gonzalo', 'Ella, siempre y cuando yo me quede con el piano.', 'She does, provided that I keep the piano.'],
    ['Leticia', 'Tú no tocas el piano.', 'You do not play the piano.'],
    ['Gonzalo', 'Tampoco tú, y sin embargo lo quieres.', 'Neither do you, and yet you want it.'],
    ['Mediadora', '¿Puedo preguntar qué tiene de especial ese piano?', 'May I ask what is so special about that piano?'],
    ['Leticia', 'Que mamá lo tocaba cuando discutíamos, para no oírnos.', 'That Mom used to play it when we argued, so as not to hear us.'],
  ], q: [['What do both of them want?', ['The piano', 'The house', 'The car']], ['Who plays the piano now?', ['Neither of them', 'Leticia', 'Gonzalo']], ['Why did their mother play it?', ['To drown out their arguments', 'To earn money', 'To teach them']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Legal passive</h3>
    <p>Legal Spanish keeps the full passive: <b>El acusado fue absuelto</b> = the defendant was acquitted. <b>Queda absuelto</b> = is hereby acquitted.</p>
    <h3>Old future subjunctive</h3>
    <p>Laws still show forms in <b>-re</b>: <b>quien cometiere un delito</b> = whoever should commit a crime. Read it as <b>cometa</b>.</p>
    <h3>It is up to</h3>
    <p><b>corresponder a</b> = to be up to: <b>La carga de la prueba corresponde a la acusación.</b></p>`, [
    L('The trial', [
      ['acusado', 'defendant / accused', 'defendant', 'accused'],
      ['fiscal', 'prosecutor'],
      ['declarar', 'to testify / to declare', 'to testify', 'to declare'],
      ['jurado', 'jury'],
      ['bajo juramento', 'under oath'],
    ], [
      ['El acusado se negó a declarar.', 'The defendant refused to testify.', 'The accused refused to testify.'],
      ['Mintió bajo juramento.', 'He lied under oath.', 'She lied under oath.'],
      ['El jurado deliberó durante tres días.', 'The jury deliberated for three days.'],
      ['La fiscal pidió diez años de prisión.', 'The prosecutor asked for ten years in prison.', 'The prosecutor requested ten years in prison.'],
    ]),
    L('Evidence', [
      ['indicio', 'sign / piece of evidence', 'sign', 'clue', 'indication'],
      ['coartada', 'alibi'],
      ['huella dactilar', 'fingerprint'],
      ['carga de la prueba', 'burden of proof'],
      ['verosímil', 'plausible', 'credible'],
    ], [
      ['Su coartada se vino abajo en cinco minutos.', 'His alibi collapsed in five minutes.', 'Her alibi collapsed in five minutes.', 'His alibi fell apart in five minutes.', 'Her alibi fell apart in five minutes.'],
      ['Un indicio no es una prueba.', 'A clue is not proof.', 'An indication is not proof.'],
      ['La carga de la prueba corresponde a la acusación.', 'The burden of proof lies with the prosecution.', 'The burden of proof falls on the prosecution.'],
      ['No había ni una sola huella dactilar.', 'There was not a single fingerprint.'],
      ['Es una versión verosímil, lo cual no la hace cierta.', 'It is a plausible version, which does not make it true.', 'It is a plausible account, which does not make it true.'],
    ]),
    L('The verdict', [
      ['veredicto', 'verdict'],
      ['absolver', 'to acquit'],
      ['apelar', 'to appeal'],
      ['atenuante', 'mitigating circumstance', 'mitigating factor'],
      ['sentencia', 'sentence / ruling', 'sentence', 'ruling', 'judgment'],
    ], [
      ['El veredicto cayó como un balde de agua fría.', 'The verdict came as a shock.', 'The verdict was like a bucket of cold water.', 'The verdict hit like a bucket of cold water.'],
      ['Fue absuelta por falta de pruebas.', 'She was acquitted for lack of evidence.', 'She was acquitted due to lack of evidence.'],
      ['La defensa piensa apelar la sentencia.', 'The defence intends to appeal the sentence.', 'The defense intends to appeal the ruling.', 'The defence plans to appeal the sentence.'],
      ['El juez consideró su edad un atenuante.', 'The judge considered his age a mitigating factor.', 'The judge considered her age a mitigating factor.', 'The judge considered his age a mitigating circumstance.'],
      ['La justicia lenta no es justicia.', 'Slow justice is not justice.', 'Justice delayed is justice denied.'],
    ]),
  ], { title: 'El loro', lines: [
    ['Abogada', 'Señoría, llamo a declarar al loro.', 'Your Honour, I call the parrot to testify.'],
    ['Jueza', '¿Habla usted en serio?', 'Are you serious?'],
    ['Abogada', 'Era el único presente la noche del robo.', 'He was the only one present on the night of the robbery.'],
    ['Loro', '¡Date prisa, Ernesto, que viene alguien!', 'Hurry up, Ernesto, someone is coming!'],
    ['Jueza', 'Señor Ernesto Salas, ¿tiene algo que decir?', 'Mr Ernesto Salas, do you have anything to say?'],
    ['Ernesto', 'Que ese pájaro no ha prestado juramento.', 'That that bird has not taken an oath.'],
  ], q: [['Who is called as a witness?', ['A parrot', 'A neighbour', 'A child']], ['What does the witness give away?', ["The thief's name", 'The place', 'The time']], ["What is Ernesto's objection?", ['The witness is not under oath', 'The witness is lying', 'The witness is too young']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Whether … or</h3>
    <p><b>ya sea … o</b> = whether … or: <b>ya sea por azar o por diseño</b>.</p>
    <h3>Not that … but</h3>
    <p><b>no porque</b> + subjunctive, <b>sino porque</b> + indicative: <b>No porque sea fácil, sino porque importa.</b></p>
    <h3>Hardly</h3>
    <p><b>difícilmente</b> or <b>mal puede</b> = can hardly: <b>Mal puede enseñar quien no aprende.</b></p>`, [
    L('Method', [
      ['azar', 'chance', 'randomness'],
      ['correlación', 'correlation'],
      ['variable', 'variable'],
      ['ensayo clínico', 'clinical trial'],
      ['falible', 'fallible'],
    ], [
      ['Correlación no implica causalidad.', 'Correlation does not imply causation.'],
      ['El azar también favorece a quien está preparado.', 'Chance also favours those who are prepared.', 'Chance also favors the prepared.', 'Luck also favours whoever is prepared.'],
      ['La ciencia es falible, y ahí está su fuerza.', 'Science is fallible, and therein lies its strength.', 'Science is fallible, and that is its strength.'],
      ['El ensayo clínico se detuvo antes de tiempo.', 'The clinical trial was stopped early.', 'The clinical trial was stopped ahead of time.'],
    ]),
    L('Proof and doubt', [
      ['certeza', 'certainty'],
      ['escéptico', 'sceptical / sceptic', 'sceptical', 'skeptical', 'sceptic', 'skeptic'],
      ['conjetura', 'conjecture', 'guess'],
      ['irrefutable', 'irrefutable'],
      ['poner en duda', 'to call into question', 'to question'],
    ], [
      ['Poner en duda no es lo mismo que negar.', 'Calling into question is not the same as denying.', 'To question is not the same as to deny.', 'Questioning is not the same as denying.'],
      ['Tenemos indicios, no certezas.', 'We have indications, not certainties.', 'We have clues, not certainties.'],
      ['Es una conjetura elegante, pero conjetura al fin.', 'It is an elegant conjecture, but a conjecture all the same.', 'It is an elegant conjecture, but still a conjecture.'],
      ['Una teoría irrefutable no es ciencia.', 'An irrefutable theory is not science.', 'A theory that cannot be refuted is not science.'],
      ['Me mantengo escéptica hasta ver los datos.', 'I remain sceptical until I see the data.', 'I remain skeptical until I see the data.'],
    ]),
    L('Knowledge', [
      ['sabiduría', 'wisdom'],
      ['ignorancia', 'ignorance'],
      ['erudito', 'scholar', 'learned', 'erudite'],
      ['saber de sobra', 'to know full well'],
      ['divulgación', 'popularisation (of science)', 'popularisation', 'popularization', 'outreach'],
    ], [
      ['Saber mucho no es lo mismo que tener sabiduría.', 'Knowing a lot is not the same as having wisdom.', 'To know a lot is not the same as being wise.'],
      ['Investiga no porque sea fácil, sino porque importa.', 'She does research not because it is easy, but because it matters.', 'He does research not because it is easy, but because it matters.'],
      ['Sabes de sobra a qué me refiero.', 'You know full well what I mean.', 'You know perfectly well what I am referring to.', 'You know full well what I am referring to.'],
      ['La ignorancia se cura leyendo; la soberbia, no.', 'Ignorance is cured by reading; arrogance is not.', 'Ignorance can be cured by reading; arrogance cannot.'],
    ]),
  ], { title: 'El eclipse', lines: [
    ['Niño', 'Maestra, ¿cómo saben que mañana habrá un eclipse?', 'Teacher, how do they know there will be an eclipse tomorrow?'],
    ['Maestra', 'Porque llevamos siglos midiendo el cielo.', 'Because we have been measuring the sky for centuries.'],
    ['Niño', '¿Y si se equivocan?', 'And what if they are wrong?'],
    ['Maestra', 'Entonces aprenderíamos algo nuevo, y eso sería todavía mejor.', 'Then we would learn something new, and that would be even better.'],
    ['Niño', 'Mi abuelo dice que lo sabe porque le duele la rodilla.', 'My grandfather says he knows because his knee hurts.'],
    ['Maestra', 'Pues mañana comparamos los dos métodos.', 'Well, tomorrow we will compare the two methods.'],
  ], q: [['Why can they predict the eclipse?', ['Centuries of measurements', 'A lucky guess', 'An old legend']], ['What if the prediction were wrong?', ['They would learn something new', 'The teacher would be fired', 'Nobody would notice']], ["What is the grandfather's method?", ['His knee', 'A telescope', 'A calendar']]] }),

  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs are often cut short</h3>
    <p>People say half and let you finish: <b>A buen entendedor…</b> (pocas palabras bastan) = a word to the wise.</p>
    <h3>Quien, el que</h3>
    <p>Many proverbs begin with “he who”: <b>Quien mucho abarca, poco aprieta</b> = do not bite off more than you can chew.</p>
    <h3>Idioms bend like verbs</h3>
    <p>Only the verb changes: <b>me costó un ojo de la cara, nos costará un ojo de la cara.</b></p>`, [
    L('Proverbs', [
      ['refrán', 'proverb', 'saying'],
      ['abarcar', 'to take on / to embrace', 'to take on', 'to embrace', 'to cover'],
      ['madrugar', 'to get up early'],
      ['ajeno', "someone else's", "other people's"],
      ['tropezar', 'to trip', 'to stumble'],
    ], [
      ['Quien mucho abarca, poco aprieta.', 'Do not bite off more than you can chew.', 'He who grasps at too much holds little.', 'He who takes on too much achieves little.'],
      ['A quien madruga, Dios lo ayuda.', 'The early bird catches the worm.', 'God helps those who get up early.'],
      ['Más vale tarde que nunca.', 'Better late than never.'],
      ['No hay mal que por bien no venga.', 'Every cloud has a silver lining.', 'Every bad thing brings something good.'],
    ]),
    L('Idioms of feeling', [
      ['estar harto', 'to be fed up'],
      ['ponerse rojo', 'to blush', 'to go red'],
      ['tener ganas de', 'to feel like'],
      ['dar pena', 'to make sad / to be a shame', 'to make sad', 'to be a shame'],
      ['partirse de risa', 'to split your sides laughing', 'to crack up', 'to laugh your head off'],
    ], [
      ['Estoy harta de repetir lo mismo.', 'I am fed up with repeating the same thing.', 'I am sick of repeating the same thing.', 'I am tired of repeating the same thing.', '~Estoy harto de repetir lo mismo.'],
      ['Se puso rojo como un tomate.', 'He went as red as a beetroot.', 'He went as red as a tomato.', 'He turned red as a tomato.', 'He turned as red as a beet.'],
      ['No tengo ganas de salir hoy.', 'I do not feel like going out today.'],
      ['Nos partimos de risa con la anécdota.', 'We laughed our heads off at the story.', 'We cracked up at the anecdote.', 'We split our sides laughing at the anecdote.'],
      ['Me da pena tirar estas cartas.', 'It makes me sad to throw away these letters.', 'It is a shame to throw away these letters.'],
    ]),
    L('Idioms of deceit', [
      ['dar gato por liebre', 'to rip someone off', 'to sell a pig in a poke'],
      ['hacerse el tonto', 'to play dumb', 'to act dumb'],
      ['lavarse las manos', "to wash one's hands of it", 'to wash your hands of it'],
      ['tirar la toalla', 'to throw in the towel'],
      ['por si las moscas', 'just in case'],
    ], [
      ['Me dieron gato por liebre en ese taller.', 'They ripped me off at that garage.', 'I got ripped off at that garage.', 'They ripped me off at that workshop.'],
      ['No te hagas el tonto, sabes de qué hablo.', 'Do not play dumb, you know what I am talking about.'],
      ['Llevo paraguas, por si las moscas.', 'I am taking an umbrella, just in case.', 'I carry an umbrella, just in case.', 'I am carrying an umbrella, just in case.'],
      ['Estuve a punto de tirar la toalla.', 'I was about to throw in the towel.', 'I nearly threw in the towel.', 'I was on the verge of throwing in the towel.'],
    ]),
  ], { title: 'La abuela y los refranes', lines: [
    ['Nieto', 'Abuela, no quiero ir a trabajar.', 'Grandma, I do not want to go to work.'],
    ['Abuela', 'A quien madruga, Dios lo ayuda.', 'God helps those who get up early.'],
    ['Nieto', 'Pero no por mucho madrugar amanece más temprano.', 'But getting up earlier does not make the sun rise any sooner.'],
    ['Abuela', 'Camarón que se duerme, se lo lleva la corriente.', 'The shrimp that falls asleep is carried off by the current.'],
    ['Nieto', 'Abuela, hay un refrán para todo.', 'Grandma, there is a proverb for everything.'],
    ['Abuela', 'Claro. Por eso siempre tengo razón.', 'Of course. That is why I am always right.'],
  ], q: [['What does the grandson want?', ['To stay in bed', 'To learn proverbs', 'To go fishing']], ['What does the shrimp proverb warn against?', ['Being idle', 'Eating seafood', 'Swimming at night']], ['Why is the grandmother always right?', ['There is a proverb for everything', 'She is a teacher', 'She never argues']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Fillers</h3>
    <p><b>o sea</b> (I mean), <b>este…</b> (um, in Latin America), <b>pues</b> (well), <b>a ver</b> (let's see), <b>digamos</b> (let's say) buy time and soften.</p>
    <h3>Slang changes at every border</h3>
    <p>“Cool” is <b>chévere</b> (Caribbean, Andes), <b>padre</b> (Mexico), <b>bacán</b> (Chile, Peru), <b>copado</b> (Argentina), <b>guay</b> (Spain).</p>
    <h3>Vos</h3>
    <p>In Argentina, Uruguay and much of Central America, <b>vos</b> replaces <b>tú</b>: <b>vos tenés, vos sos, ¿qué hacés?</b></p>`, [
    L('Fillers', [
      ['o sea', 'I mean', 'in other words'],
      ['a ver', "let's see"],
      ['digamos', "let's say"],
      ['en fin', 'anyway', 'oh well'],
      ['total que', 'so in the end', 'long story short'],
    ], [
      ['O sea, ¿no vas a venir?', 'I mean, you are not coming?', 'So you are not coming?', 'In other words, you are not going to come?'],
      ['A ver, explícame eso otra vez.', "Let's see, explain that to me again."],
      ['Fue, digamos, una noche movida.', "It was, let's say, an eventful night.", "It was, let's say, a lively night."],
      ['Total que perdimos el autobús.', 'So in the end we missed the bus.', 'Long story short, we missed the bus.'],
      ['En fin, así es la vida.', 'Oh well, that is life.', 'Anyway, such is life.', 'Anyway, that is life.'],
    ]),
    L('Slang', [
      ['chévere', 'cool', 'great'],
      ['plata', 'money (slang) / silver', 'money', 'silver', 'cash'],
      ['chamba', 'job (slang)', 'job', 'work'],
      ['güey', 'dude (Mexico)', 'dude', 'mate'],
      ['chisme', 'gossip'],
    ], [
      ['¡Qué chévere tu casa!', 'Your house is so cool!', 'What a cool house you have!', 'How cool your house is!'],
      ['Este mes ando sin plata.', 'I am broke this month.', 'I have no money this month.'],
      ['Güey, conseguí chamba.', 'Dude, I got a job.', 'Dude, I found a job.'],
      ['Cuéntame el chisme completo.', 'Tell me all the gossip.', 'Tell me the whole gossip.'],
      ['No manches, ¿en serio?', 'No way, seriously?', 'You are kidding, really?', 'No way, really?'],
    ]),
    L('Reactions', [
      ['qué va', 'no way', 'not at all'],
      ['ni idea', 'no idea'],
      ['ni modo', 'oh well (Mexico)', 'oh well', 'too bad', 'nothing to be done'],
      ['no me digas', "you don't say", 'no way'],
      ['dale', 'okay, go ahead', 'okay', 'ok', 'go ahead', 'come on'],
    ], [
      ['¿Cansada yo? ¡Qué va!', 'Tired, me? Not at all!', 'Me, tired? No way!', 'Me, tired? Not at all!'],
      ['¿Que se casó? ¡No me digas!', "He got married? You don't say!", "She got married? You don't say!", 'She got married? No way!', 'He got married? No way!'],
      ['Ya cerraron. Ni modo, volvemos mañana.', 'They have closed already. Oh well, we will come back tomorrow.', 'They already closed. Oh well, we will come back tomorrow.'],
      ['Ni idea de dónde dejé las llaves.', 'No idea where I left the keys.', 'I have no idea where I left the keys.', 'No idea where I left my keys.'],
      ['Dale, nos vemos a las nueve.', 'Okay, see you at nine.', 'OK, I will see you at nine.'],
    ]),
  ], { title: 'El audio', lines: [
    ['Pau', 'Te mandé un audio de siete minutos.', 'I sent you a seven-minute voice message.'],
    ['Memo', 'O sea, un pódcast.', 'You mean a podcast.'],
    ['Pau', '¿Y lo escuchaste?', 'And did you listen to it?'],
    ['Memo', 'A ver… digamos que escuché el principio.', "Let's see… let's say I heard the beginning."],
    ['Pau', '¡Pues al final te decía que me caso!', 'Well, at the end I told you I am getting married!'],
    ['Memo', '¡No me digas! Espérate, lo pongo desde el minuto seis.', "You don't say! Hold on, I will play it from minute six."],
  ], q: [['How long was the message?', ['Seven minutes', 'One minute', 'Half an hour']], ['What was the big news?', ['Pau is getting married', 'Pau has a new job', 'Pau is moving']], ['What had Memo done?', ['Listened only to the start', 'Listened to all of it', 'Deleted it']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Free word order in verse</h3>
    <p>Poetry moves words for rhythm: <b>Del monte en la ladera</b> = en la ladera del monte. Find the verb first, then its subject.</p>
    <h3>Counting syllables</h3>
    <p>Vowels merge across words (<b>sinalefa</b>), and a line ending on a stressed syllable counts one more: that is how Spanish verse is measured.</p>
    <h3>Forms</h3>
    <p>A <b>soneto</b> has fourteen lines of eleven syllables; a <b>romance</b> has lines of eight with vowel rhyme in the even lines.</p>`, [
    L('Verse', [
      ['verso', 'line (of a poem)', 'line', 'verse'],
      ['estrofa', 'stanza'],
      ['rima', 'rhyme'],
      ['soneto', 'sonnet'],
      ['recitar', 'to recite'],
    ], [
      ['Un soneto tiene catorce versos.', 'A sonnet has fourteen lines.'],
      ['Mi abuelo recitaba estrofas enteras de memoria.', 'My grandfather used to recite whole stanzas from memory.', 'My grandfather used to recite entire stanzas by heart.', 'My grandfather would recite whole stanzas by heart.'],
      ['La rima ayuda a recordar.', 'Rhyme helps you remember.', 'Rhyme helps us remember.', 'Rhyme helps one remember.'],
      ['Cada verso respira a su propio ritmo.', 'Each line breathes at its own pace.', 'Each line breathes to its own rhythm.', 'Every line breathes at its own rhythm.'],
    ]),
    L('Images', [
      ['ceniza', 'ash'],
      ['sombra', 'shadow / shade', 'shadow', 'shade'],
      ['espejo', 'mirror'],
      ['marea', 'tide'],
      ['susurrar', 'to whisper'],
    ], [
      ['La marea borra lo que escribe la arena.', 'The tide erases what the sand writes.'],
      ['Somos la sombra de lo que callamos.', 'We are the shadow of what we leave unsaid.', 'We are the shadow of what we keep silent.'],
      ['El viento susurra tu nombre entre las cañas.', 'The wind whispers your name among the reeds.'],
      ['Del fuego solo quedó ceniza, y de la ceniza, un jardín.', 'Of the fire only ash remained, and of the ash, a garden.', 'Only ash was left of the fire, and of the ash, a garden.'],
    ]),
    L('Style', [
      ['cadencia', 'cadence'],
      ['sutil', 'subtle'],
      ['cursi', 'corny / tacky', 'corny', 'cheesy', 'tacky'],
      ['evocar', 'to evoke'],
      ['desgarrador', 'heart-rending', 'heartbreaking'],
    ], [
      ['Hay una línea muy fina entre lo tierno y lo cursi.', 'There is a very fine line between tender and corny.', 'There is a fine line between the tender and the corny.', 'There is a very fine line between tender and cheesy.'],
      ['El poema evoca una infancia que nunca existió.', 'The poem evokes a childhood that never existed.'],
      ['Es una canción sencilla y, sin embargo, desgarradora.', 'It is a simple and yet heartbreaking song.', 'It is a simple song and yet heartbreaking.'],
      ['Lee en voz alta para oír la cadencia.', 'Read aloud to hear the cadence.', 'Read out loud to hear the cadence.'],
    ]),
  ], { title: 'El taller de poesía', lines: [
    ['Profesora', '¿Quién quiere leer su poema?', 'Who wants to read their poem?'],
    ['Vicente', 'El mío es muy corto. Dice así: “Te fuiste. / Quedó tu taza”, y ya.', 'Mine is very short. It goes: “You left. / Your cup remained”, and that is it.'],
    ['Profesora', '¿Y nada más?', 'And nothing else?'],
    ['Vicente', 'Tenía veinte versos sobre la soledad. Los fui quitando.', 'I had twenty lines about loneliness. I kept taking them out.'],
    ['Profesora', '¿Por qué dejaste la taza?', 'Why did you leave the cup?'],
    ['Vicente', 'Porque es lo único que de verdad sigue ahí.', 'Because it is the only thing that is really still there.'],
  ], q: [['How did Vicente write his poem?', ['By cutting it down', 'By copying it', 'By adding lines']], ['What is left of the person who went away?', ['A cup', 'A letter', 'A song']], ['Why is the cup there?', ['It is the one real detail', 'It rhymes', 'The teacher asked for it']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>Long-lasting past</h3>
    <p><b>Fue</b> looks at the whole life, <b>era</b> describes it from inside: <b>Fue maestra cuarenta años</b>, <b>Era una mujer callada.</b></p>
    <h3>May they: que + subjunctive</h3>
    <p>Wishes for the dead and the future: <b>Que en paz descanse</b> = may he rest in peace, <b>Que no se repita</b> = may it not happen again.</p>
    <h3>However many</h3>
    <p><b>por muchos años que pasen</b> = however many years go by.</p>`, [
    L('Remembrance', [
      ['homenaje', 'tribute', 'homage'],
      ['olvido', 'oblivion / forgetting', 'oblivion', 'forgetting'],
      ['desaparecido', 'missing person', 'missing', 'disappeared'],
      ['conmemorar', 'to commemorate'],
      ['cicatriz', 'scar'],
    ], [
      ['Por muchos años que pasen, no la olvidaremos.', 'However many years go by, we will not forget her.', 'No matter how many years go by, we will not forget her.'],
      ['Las madres siguen buscando a los desaparecidos.', 'The mothers are still searching for the disappeared.', 'The mothers are still looking for the missing.', 'The mothers keep searching for the disappeared.'],
      ['Un país sin memoria repite sus errores.', 'A country without memory repeats its mistakes.'],
      ['La cicatriz cuenta lo que la herida calla.', 'The scar tells what the wound keeps silent.', 'The scar tells what the wound does not say.'],
    ]),
    L('Heritage', [
      ['patrimonio', 'heritage'],
      ['legado', 'legacy'],
      ['ruina', 'ruin'],
      ['saqueo', 'looting', 'plundering'],
      ['perdurar', 'to endure', 'to last'],
    ], [
      ['El saqueo de las ruinas empezó hace siglos.', 'The looting of the ruins began centuries ago.', 'The looting of the ruins started centuries ago.'],
      ['Las piedras perduran; las voces hay que cuidarlas.', 'Stones endure; voices have to be looked after.', 'Stones last; voices must be cared for.'],
      ['Una lengua también es patrimonio.', 'A language is heritage too.', 'A language is also heritage.'],
      ['El museo aún no ha devuelto las piezas.', 'The museum has not returned the pieces yet.', 'The museum still has not returned the pieces.'],
    ]),
    L('Legacy', [
      ['testamento', 'will (document)', 'will', 'testament'],
      ['descendiente', 'descendant'],
      ['en vida', 'while alive', "in one's lifetime"],
      ['dejar huella', 'to leave a mark'],
      ['trascender', 'to transcend / to go beyond', 'to transcend', 'to go beyond'],
    ], [
      ['No dejó dinero, pero dejó huella.', 'She left no money, but she left her mark.', 'He left no money, but he left his mark.'],
      ['Los homenajes, mejor en vida.', 'Tributes are better while you are alive.', 'Tributes are better given in life.', 'Better to pay tribute while people are alive.'],
      ['En el testamento solo había una receta.', 'In the will there was only a recipe.', 'There was only a recipe in the will.'],
      ['Que en paz descanse.', 'May he rest in peace.', 'May she rest in peace.'],
      ['Sus alumnos son su verdadero legado.', 'His students are his true legacy.', 'Her students are her true legacy.', 'Her pupils are her real legacy.'],
    ]),
  ], { title: 'La cinta', lines: [
    ['Nora', 'Encontré una cinta en el cajón del abuelo.', "I found a tape in Grandpa's drawer."],
    ['Tío', '¿Una cinta? ¿Y todavía se oye?', 'A tape? And can you still hear it?'],
    ['Nora', 'Sí. Es la abuela cantando mientras lava los platos.', 'Yes. It is Grandma singing while she washes the dishes.'],
    ['Tío', 'Ella nunca quiso que la grabaran.', 'She never wanted to be recorded.'],
    ['Nora', 'Se nota. “¿Qué haces ahí con ese aparato?”, dice al final.', 'You can tell. “What are you doing there with that contraption?” she says at the end.'],
    ['Tío', 'Ponla otra vez. Desde el principio.', 'Play it again. From the beginning.'],
  ], q: [['What is on the tape?', ['The grandmother singing', 'A speech', 'A radio programme']], ['Did she know she was being recorded?', ['Not until the end', 'Yes, from the start', 'She made it herself']], ['What does the uncle want?', ['To hear it again', 'To throw it away', 'To sell it']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Ser and estar that change meaning</h3>
    <p><b>ser listo</b> = clever, <b>estar listo</b> = ready; <b>ser rico</b> = rich, <b>estar rico</b> = tasty; <b>ser malo</b> = bad, <b>estar malo</b> = ill or off; <b>ser consciente</b> = aware, <b>estar consciente</b> = awake.</p>
    <h3>Same idea, three registers</h3>
    <p><b>fallecer</b> (formal), <b>morir</b> (neutral), <b>estirar la pata</b> (slang) all mean “to die”.</p>
    <h3>False friends</h3>
    <p><b>embarazada</b> = pregnant, <b>éxito</b> = success, <b>constipado</b> = having a cold, <b>actualmente</b> = currently, <b>realizar</b> = to carry out.</p>`, [
    L('Near-synonyms', [
      ['actualmente', 'currently', 'at present', 'nowadays'],
      ['en realidad', 'actually', 'in reality', 'in fact'],
      ['realizar', 'to carry out'],
      ['embarazada', 'pregnant'],
      ['darse por vencido', 'to give up'],
    ], [
      ['Actualmente vive en Lima; en realidad, nunca se fue.', 'She currently lives in Lima; in fact, she never left.', 'He currently lives in Lima; actually, he never left.', 'She currently lives in Lima; actually, she never left.'],
      ['Es muy listo, pero nunca está listo.', 'He is very clever, but he is never ready.', 'He is very smart, but he is never ready.'],
      ['Está embarazada, no avergonzada.', 'She is pregnant, not embarrassed.'],
      ['La sopa está rica; el cocinero es rico.', 'The soup is tasty; the cook is rich.', 'The soup is delicious; the cook is rich.'],
      ['No se dio por vencida hasta el final.', 'She did not give up until the end.'],
    ]),
    L('Register', [
      ['fallecer', 'to pass away'],
      ['estirar la pata', 'to kick the bucket'],
      ['coloquial', 'colloquial', 'informal'],
      ['atentamente', 'sincerely / attentively', 'yours sincerely', 'sincerely', 'attentively'],
      ['ruego', '(I) request / plea', 'I request', 'plea', 'request'],
    ], [
      ['Le ruego que acepte mis disculpas.', 'Please accept my apologies.', 'I beg you to accept my apologies.'],
      ['Mi tatarabuelo estiró la pata a los cien años.', 'My great-great-grandfather kicked the bucket at a hundred.', 'My great-great-grandfather kicked the bucket at one hundred.'],
      ['Falleció en su domicilio, rodeada de los suyos.', 'She passed away at home, surrounded by her family.', 'She passed away at home, surrounded by her loved ones.'],
      ['Nadie firma un mensaje de amor con “atentamente”.', 'Nobody signs a love message “yours sincerely”.', 'No one signs a love message with “sincerely”.', 'Nobody signs a love message with “sincerely”.'],
    ]),
    L('Sounding native', [
      ['matices', 'nuances'],
      ['soltura', 'ease / fluency', 'ease', 'fluency'],
      ['naturalidad', 'naturalness'],
      ['al fin y al cabo', 'after all', 'at the end of the day'],
      ['quedar mucho por', 'to have a long way to go', 'to have a lot left to'],
    ], [
      ['Habla con soltura, aunque se le escapa algún error.', 'She speaks fluently, although the odd mistake slips out.', 'He speaks fluently, although the odd mistake slips out.', 'She speaks with ease, although she makes the odd mistake.'],
      ['Al fin y al cabo, el idioma es de quien lo usa.', 'After all, a language belongs to whoever uses it.', 'After all, language belongs to those who use it.', 'At the end of the day, a language belongs to those who use it.'],
      ['Soñar en otro idioma es la mejor señal.', 'Dreaming in another language is the best sign.'],
      ['Los matices no se estudian, se contagian.', 'Nuances are not studied, they are caught.', 'You do not study nuances, you catch them.'],
      ['Nos queda mucho por aprender, y qué suerte.', 'We still have a lot to learn, and how lucky we are.', 'We have a lot left to learn, and how lucky.'],
    ]),
  ], { title: 'La última clase', lines: [
    ['Profesora', 'Hoy terminamos. ¿Alguna pregunta?', 'Today we finish. Any questions?'],
    ['Alumno', 'Una sola. ¿Cuándo voy a dejar de tener acento?', 'Just one. When will I stop having an accent?'],
    ['Profesora', '¿Y para qué quiere dejar de tenerlo?', 'And why do you want to stop having one?'],
    ['Alumno', 'Para que no me pregunten de dónde soy.', 'So that people do not ask me where I am from.'],
    ['Profesora', 'Su acento dice que habla, por lo menos, dos idiomas. Yo que usted, presumiría.', 'Your accent says that you speak at least two languages. If I were you, I would show it off.'],
    ['Alumno', 'Entonces no tengo más preguntas. Muchas gracias por todo.', 'Then I have no more questions. Thank you for everything.'],
  ], q: [['What does the student want to lose?', ['His accent', 'His fear', 'His notes']], ['How does the teacher see it?', ['As proof that he speaks two languages', 'As a serious problem', 'As a sign of laziness']], ['What would she do in his place?', ['Show it off', 'Practise more', 'Change teachers']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'decirlo': 'to say it', 'genio': 'genius', 'incomprendido': 'misunderstood', 'explicación': 'explanation', 'curiosa': 'curious (f.)', 'modo': 'way',
  'diría': '(I) would say', 'entusiasmó': 'thrilled', 'entiende': '(se entiende = is understood)', 'chistes': 'jokes', 'llovió': 'it rained',
  'aparte': 'aside', 'riquísimo': 'delicious', 'tuvo': '(he, she, it) had', 'personalidad': 'personality', 'dejado': 'left',
  'indiferente': 'indifferent', 'caso': 'case', 'continuación': '(a continuación = below / next)', 'presentan': '(they) present',
  'artículo': 'article', 'aborda': 'addresses', 'estudiado': 'studied', 'confirmó': 'confirmed', 'resumidas': '(en resumidas cuentas = in short)',
  'señalar': 'to point out', 'muestra': 'sample / shows', 'sostiene': '(he, she) maintains', 'moldea': 'shapes', 'pensamiento': 'thought',
  'desprende': '(se desprende = follows from)', 'conclusión': 'conclusion', 'incómoda': 'uncomfortable (f.)', 'invalidar': 'to invalidate',
  'notas': 'notes', 'criticado': 'criticised', 'ocupa': 'takes up', 'texto': 'text', 'citan': '(they) cite', 'leído': 'read',
  'originales': 'original (pl.)', 'fundamentadas': 'well founded (f. pl.)', 'lástima': 'pity', 'sean': '(subjunctive) are', 'vuelvo': '(I) go back',
  'llévese': 'take with you (usted)', 'firmo': '(I) sign', 'margen': 'margin', 'maniobra': 'manoeuvre', 'regatea': '(se regatea = people haggle)',
  'fijo': 'fixed', 'reunieron': '(se reunieron = they met)', 'limar': 'to file down', 'asperezas': 'rough edges', 'suspiro': 'sigh',
  'habló': '(he, she) spoke', 'cuerda': 'rope', 'aceptó': '(he, she) accepted', 'regañadientes': '(a regañadientes = reluctantly)', 'brazo': 'arm',
  'torcer': 'to twist', 'cedieron': '(they) gave way', 'cambio': 'change (a cambio de = in exchange for)', 'conversaciones': 'talks',
  'estancaron': '(se estancaron = they stalled)', 'detalle': 'detail', 'quede': '(subjunctive) stays / keeps', 'piano': 'piano', 'tocas': '(you) play',
  'tampoco': 'neither', 'especial': 'special', 'tocaba': '(he, she) used to play', 'discutíamos': '(we) used to argue', 'oírnos': 'to hear us',
  'mintió': '(he, she) lied', 'juramento': 'oath', 'deliberó': 'deliberated', 'pidió': '(he, she) asked for', 'prisión': 'prison', 'abajo': 'down',
  'carga': 'burden / load', 'corresponde': 'belongs to / is up to', 'acusación': 'prosecution', 'sola': 'single / alone (f.)',
  'dactilar': '(huella dactilar = fingerprint)', 'versión': 'version', 'cierta': 'true (f.)', 'balde': 'bucket', 'fría': 'cold (f.)',
  'absuelta': 'acquitted (f.)', 'defensa': 'defence', 'consideró': '(he, she) considered', 'edad': 'age', 'señoría': 'Your Honour', 'loro': 'parrot',
  'presente': 'present', 'robo': 'robbery', 'date': '(date prisa = hurry up)', 'prisa': 'hurry', 'ernesto': 'Ernesto (name)',
  'salas': 'Salas (surname)', 'prestado': '(prestar juramento = to take an oath)', 'implica': 'implies', 'causalidad': 'causation',
  'favorece': 'favours', 'ciencia': 'science', 'fuerza': 'strength', 'ensayo': 'trial / essay', 'clínico': 'clinical', 'poner': 'to put',
  'indicios': 'signs', 'certezas': 'certainties', 'elegante': 'elegant', 'mantengo': '(I) keep (me mantengo = I remain)',
  'escéptica': 'sceptical (f.)', 'investiga': '(he, she) researches', 'importa': 'matters', 'sobra': '(de sobra = more than enough)',
  'refiero': '(me refiero a = I mean)', 'cura': 'cures', 'leyendo': 'reading', 'soberbia': 'arrogance', 'maestra': 'teacher (woman)',
  'eclipse': 'eclipse', 'siglos': 'centuries', 'midiendo': 'measuring', 'equivocan': '(se equivocan = they are wrong)',
  'aprenderíamos': '(we) would learn', 'rodilla': 'knee', 'comparamos': '(we) compare', 'métodos': 'methods', 'abarca': '(he, she) takes on',
  'aprieta': '(he, she) squeezes', 'madruga': '(he, she) gets up early', 'dios': 'God', 'venga': '(subjunctive) comes', 'harta': 'fed up (f.)',
  'ganas': 'desire (tener ganas de = to feel like)', 'partimos': '(nos partimos = we split)', 'risa': 'laughter', 'anécdota': 'anecdote',
  'tirar': 'to throw (away)', 'estas': 'these (f.)', 'cartas': 'letters', 'liebre': 'hare', 'taller': 'workshop / garage', 'tonto': 'silly / fool',
  'paraguas': 'umbrella', 'moscas': 'flies', 'estuve': '(I) was', 'amanece': 'dawns', 'camarón': 'shrimp', 'corriente': 'current',
  'explícame': 'explain to me', 'movida': 'eventful (f.)', 'total': 'total (total que = long story short)', 'ando': '(I) walk / am',
  'conseguí': '(I) got', 'manches': '(no manches = no way, Mexico)', 'cansada': 'tired (f.)', 'casó': '(se casó = got married)',
  'volvemos': '(we) come back', 'dejé': '(I) left', 'llaves': 'keys', 'vemos': '(we) see', 'audio': 'voice message', 'pódcast': 'podcast',
  'decía': '(I, he, she) was saying', 'espérate': 'wait', 'catorce': 'fourteen', 'versos': 'lines (of a poem)', 'recitaba': '(he, she) used to recite',
  'estrofas': 'stanzas', 'enteras': 'whole (f. pl.)', 'propio': 'own', 'ritmo': 'rhythm', 'borra': 'erases', 'arena': 'sand',
  'callamos': '(we) keep silent', 'susurra': 'whispers', 'cañas': 'reeds', 'fuego': 'fire', 'fina': 'fine / thin (f.)', 'tierno': 'tender',
  'evoca': 'evokes', 'existió': 'existed', 'desgarradora': 'heartbreaking (f.)', 'taza': 'cup', 'quitando': 'removing', 'dejaste': '(you) left',
  'pasen': '(subjunctive) pass', 'olvidaremos': '(we) will forget', 'madres': 'mothers', 'buscando': 'looking for', 'desaparecidos': 'missing people',
  'repite': 'repeats', 'errores': 'mistakes', 'calla': 'keeps silent', 'ruinas': 'ruins', 'piedras': 'stones', 'perduran': '(they) endure',
  'voces': 'voices', 'cuidarlas': 'to look after them', 'aún': 'still / yet', 'devuelto': 'returned', 'piezas': 'pieces', 'homenajes': 'tributes',
  'descanse': '(subjunctive) rests', 'alumnos': 'students', 'verdadero': 'true', 'encontré': '(I) found', 'cinta': 'tape', 'cajón': 'drawer',
  'cantando': 'singing', 'lava': '(he, she) washes', 'grabaran': '(past subjunctive) they recorded', 'aparato': 'device', 'ponla': 'play it / put it',
  'realidad': 'reality (en realidad = actually)', 'avergonzada': 'embarrassed (f.)', 'rica': 'tasty / rich (f.)', 'cocinero': 'cook',
  'rico': 'rich / tasty', 'vencida': 'defeated (darse por vencida = to give up)', 'acepte': '(subjunctive) accepts',
  'tatarabuelo': 'great-great-grandfather', 'estiró': 'stretched (estiró la pata = kicked the bucket)', 'falleció': '(he, she) passed away',
  'domicilio': 'home', 'rodeada': 'surrounded (f.)', 'suyos': '(los suyos = his / her loved ones)', 'escapa': 'escapes', 'algún': 'some',
  'cabo': 'end (al fin y al cabo = after all)', 'usa': 'uses', 'soñar': 'to dream', 'señal': 'sign', 'estudian': '(se estudian = are studied)',
  'contagian': '(se contagian = are caught)', 'aprender': 'to learn', 'alguna': 'any / some (f.)', 'dejar': 'to leave (dejar de = to stop)',
  'tenerlo': 'to have it', 'pregunten': '(subjunctive) they ask', 'idiomas': 'languages', 'presumiría': '(I) would show off', '/': '(line break)',
});
})();
