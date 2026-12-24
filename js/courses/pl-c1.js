// OpenLingo: Polish course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as pl.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.pl;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>Verbal nouns at work</h3>
    <p><b>-nie, -cie</b> build formal phrases: <b>podejmowanie decyzji</b> = decision-making, <b>zarządzanie ludźmi</b> = managing people. The noun after them keeps the case of the verb, but objects turn genitive.</p>
    <h3>Verbs with the instrumental</h3>
    <p><b>kierować, zarządzać, dowodzić, rządzić</b> (all kinds of leading) take the instrumental: <b>Kieruję zespołem.</b></p>
    <h3>Given that</h3>
    <p><b>zważywszy, że</b> = given that, <b>o ile</b> = provided that, <b>wobec</b> + genitive = in view of.</p>`, [
    L('Managing people', [
      ['kierować', 'to lead / to direct', 'to lead', 'to direct', 'to manage'],
      ['zespół', 'team'],
      ['zaufanie', 'trust', 'confidence'],
      ['motywować', 'to motivate'],
      ['autorytet', 'authority (respect)', 'authority'],
      ['przełożony', 'superior', 'supervisor'],
    ], [
      ['Kieruje zespołem dwunastu osób.', 'She leads a team of twelve people.', 'He leads a team of twelve people.', 'She manages a team of twelve people.', 'He manages a team of twelve people.', 'She runs a team of twelve people.', 'He runs a team of twelve people.', '~Kieruje zespołem 12 osób.'],
      ['Zaufanie buduje się latami, a traci w chwilę.', 'Trust takes years to build and a moment to lose.', 'Trust is built over years and lost in a moment.'],
      ['Dobry szef motywuje, a nie straszy.', 'A good boss motivates rather than frightens.', 'A good boss motivates and does not frighten.'],
      ['Autorytetu nie da się narzucić.', 'Authority cannot be imposed.', 'You cannot impose authority.'],
      ['Przełożona zawsze nas wysłucha.', 'Our superior always hears us out.', 'Our supervisor always hears us out.', 'Our supervisor always listens to us.'],
    ]),
    L('Meetings', [
      ['porządek obrad', 'agenda'],
      ['protokół', 'minutes (of a meeting)', 'minutes', 'record'],
      ['przełożyć', 'to postpone / to move', 'to postpone', 'to reschedule', 'to move'],
      ['jednogłośnie', 'unanimously'],
      ['poruszyć', 'to raise (a topic) / to move', 'to raise', 'to bring up', 'to move'],
      ['uczestnik', 'participant'],
    ], [
      ['Kto dziś spisuje protokół?', 'Who is taking the minutes today?', '~Kto dzisiaj spisuje protokół?'],
      ['Decyzję podjęto jednogłośnie.', 'The decision was made unanimously.', 'The decision was taken unanimously.', 'The decision was unanimous.', '=Jednogłośnie podjęto decyzję.', '=Podjęto decyzję jednogłośnie.'],
      ['Zebranie przełożono na czwartek.', 'The meeting was postponed until Thursday.', 'The meeting has been moved to Thursday.', 'The meeting was moved to Thursday.', 'The meeting has been postponed until Thursday.', 'The meeting has been postponed to Thursday.'],
      ['Chciałbym poruszyć jeszcze jedną kwestię.', 'I would like to raise one more issue.', 'I would like to bring up one more issue.', 'I would like to raise another issue.', 'I would like to bring up another issue.', '~Chciałabym poruszyć jeszcze jedną kwestię.'],
      ['Połowa uczestników wyszła przed końcem.', 'Half of the participants left before the end.', 'Half the participants left before the end.'],
    ]),
    L('Making decisions', [
      ['podejmowanie decyzji', 'decision-making'],
      ['priorytet', 'priority'],
      ['wziąć na siebie', 'to take on', 'to take upon oneself'],
      ['wskazany', 'advisable'],
      ['rozważyć', 'to consider', 'to weigh up'],
      ['skutek', 'effect', 'result', 'consequence'],
    ], [
      ['Rozważyliśmy wszystkie możliwości.', 'We considered all the possibilities.', 'We have considered all the options.', 'We considered all the options.', 'We have considered all the possibilities.', '~Rozważyłyśmy wszystkie możliwości.'],
      ['Kto weźmie na siebie odpowiedzialność?', 'Who will take responsibility?'],
      ['Zważywszy, że czasu jest mało, to nasz priorytet.', 'Given that time is short, this is our priority.', 'Given that there is little time, this is our priority.'],
      ['Wskazana byłaby większa ostrożność.', 'Greater caution would be advisable.', 'More caution would be advisable.'],
      ['Nikt nie jest w stanie przewidzieć skutków.', 'Nobody is able to predict the effects.', 'Nobody is able to foresee the consequences.', 'No one can predict the consequences.'],
    ]),
  ], { title: 'Filia w Lublinie', lines: [
    ['Beata', 'Musimy to dziś rozstrzygnąć: otwieramy filię w Lublinie?', 'We have to settle this today: are we opening a branch in Lublin?'],
    ['Marcin', 'Przejrzałem koszty. Przez pierwsze dwa lata będziemy na minusie.', 'I have gone through the costs. For the first two years we will be in the red.'],
    ['Beata', 'Ale są tam świetni fachowcy i mała konkurencja.', 'But there are excellent specialists there and little competition.'],
    ['Marcin', 'Zgoda, choć nie jesteśmy w stanie kierować dwoma zespołami naraz.', 'Agreed, although we are not able to lead two teams at once.'],
    ['Beata', 'Dlatego wskazane byłoby zatrudnić kogoś z okolicy.', 'That is why it would be advisable to hire someone local.'],
    ['Marcin', 'Wobec ryzyka zacząłbym od małego zespołu.', 'In view of the risk, I would start with a small team.'],
    ['Beata', 'Rozsądne. Pięć osób, a za rok ocenimy wyniki.', 'Sensible. Five people, and in a year we will assess the results.'],
    ['Marcin', 'Postanowione. Spiszę protokół.', 'It is decided. I will write the minutes.'],
  ], q: [['What will happen in the first two years?', ['They will lose money', 'Profits will double', 'They will hire fifty people']], ['What worries Marcin?', ['Leading two teams at once', 'The lack of specialists', 'The distance']], ['What do they decide?', ['To start with a small team', 'To wait a year', 'To close the main office']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Conceding</h3>
    <p><b>wprawdzie …, ale …</b> = admittedly … but …, <b>co prawda</b> = it is true that: <b>Wprawdzie jest drogi, ale się opłaca.</b></p>
    <h3>However hard</h3>
    <p><b>jakkolwiek</b>, <b>choćby nie wiem jak</b>: <b>Jakkolwiek przekonująco to brzmi, to nieprawda.</b></p>
    <h3>Not even</h3>
    <p><b>ani</b> = neither, not a single; <b>nawet nie</b> = not even: <b>Nawet nie przeczytał raportu.</b></p>`, [
    L('Making a case', [
      ['twierdzenie', 'claim', 'statement', 'assertion'],
      ['przekonujący', 'convincing', 'persuasive'],
      ['poprzeć', 'to back up', 'to support', 'to back'],
      ['obalić', 'to refute / to overthrow', 'to refute', 'to overthrow', 'to disprove'],
      ['przykład', 'example'],
      ['teza', 'thesis'],
    ], [
      ['Twierdzenie bez dowodów to tylko opinia.', 'A claim without evidence is only an opinion.', 'A claim without proof is just an opinion.'],
      ['Popiera swoje tezy konkretnymi przykładami.', 'She backs up her theses with concrete examples.', 'He backs up his theses with concrete examples.'],
      ['Obaliła jego argument w dwóch zdaniach.', 'She refuted his argument in two sentences.'],
      ['Nie wystarczy mieć rację, trzeba umieć ją uzasadnić.', 'It is not enough to be right, you have to know how to justify it.'],
      ['Jakkolwiek przekonująco to brzmi, to nieprawda.', 'However convincing it sounds, it is not true.'],
    ]),
    L('Rhetoric', [
      ['przemówienie', 'speech (formal)', 'speech'],
      ['mówca', 'speaker'],
      ['słuchacz', 'listener'],
      ['powtórzenie', 'repetition'],
      ['zwięzły', 'concise', 'succinct'],
      ['pusty frazes', 'empty phrase', 'platitude'],
    ], [
      ['Przemówienie poruszyło nawet jego przeciwników.', 'The speech moved even his opponents.'],
      ['Dobry mówca słucha swoich słuchaczy.', 'A good speaker listens to his listeners.', 'A good speaker listens to their audience.', 'A good speaker listens to his audience.', 'A good speaker listens to their listeners.'],
      ['Powtórzenie to najstarsze narzędzie retoryki.', 'Repetition is the oldest tool of rhetoric.'],
      ['Za pięknymi słowami nic się nie kryło.', 'There was nothing behind the beautiful words.', 'Nothing was hidden behind the beautiful words.'],
      ['Im zwięźlej, tym lepiej.', 'The more concise, the better.'],
    ]),
    L('Conceding', [
      ['wprawdzie', 'admittedly'],
      ['przyznać', 'to admit', 'to concede'],
      ['zastrzeżenie', 'reservation (doubt)', 'reservation', 'objection'],
      ['doprecyzować', 'to clarify', 'to specify'],
      ['stanowczy', 'firm / categorical', 'firm', 'categorical', 'resolute'],
      ['słuszność', 'rightness', 'validity'],
    ], [
      ['Wprawdzie jest drogi, ale na dłuższą metę się opłaca.', 'Admittedly it is expensive, but in the long run it pays off.'],
      ['Przyznaję, że o tym nie pomyślałam.', 'I admit that I had not thought of that.', 'I admit that I did not think about that.', 'I admit I had not thought of that.', 'I admit I did not think of that.', 'I admit that I did not think of that.', '~Przyznaję, że o tym nie pomyślałem.'],
      ['Chciałbym doprecyzować to, co mówiłem wczoraj.', 'I would like to clarify what I said yesterday.', '~Chciałabym doprecyzować to, co mówiłam wczoraj.'],
      ['Nawet nie raczył przeczytać raportu.', 'He did not even bother to read the report.', 'He did not even deign to read the report.'],
      ['Mam jedno zastrzeżenie.', 'I have one reservation.', 'I have one objection.'],
    ]),
  ], { title: 'Mowa weselna', lines: [
    ['Lena', 'Słyszałam twoje przemówienie. Ma osiem stron, tato.', 'I heard your speech. It is eight pages long, Dad.'],
    ['Tata', 'Przyznaję, jest trochę długie.', 'I admit it is a little long.'],
    ['Lena', 'Wprawdzie jest piękne, ale zaczyna się od Cesarstwa Rzymskiego.', 'Admittedly it is beautiful, but it starts with the Roman Empire.'],
    ['Tata', 'To dla kontekstu.', 'That is for context.'],
    ['Lena', 'Nikt nie wytrzyma tak długo, choćbyś mówił najpiękniej na świecie.', 'Nobody will last that long, even if you speak more beautifully than anyone in the world.'],
    ['Tata', 'To co mam powiedzieć?', 'So what should I say?'],
    ['Lena', 'Że nas kochasz i że bar jest otwarty.', 'That you love us and that the bar is open.'],
    ['Tata', 'To najbardziej przekonujący argument, jaki słyszałem.', 'That is the most convincing argument I have ever heard.'],
  ], q: [['What is wrong with the speech?', ['It is too long', 'It is too sad', 'It is not finished']], ['Where does it begin?', ['With the Roman Empire', "With Lena's birth", 'With a joke']], ['What should he say?', ['That he loves them and the bar is open', 'That the food is ready', 'That he is sorry']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official impersonals</h3>
    <p><b>Uprasza się o ciszę</b> = silence is requested. <b>Należy wypełnić</b> = one must fill in. <b>Niniejszym zaświadcza się, że …</b> = it is hereby certified that …</p>
    <h3>Formal prepositions</h3>
    <p><b>zgodnie z</b> + instrumental = in accordance with, <b>na mocy</b> + genitive = by virtue of, <b>w związku z</b> + instrumental = in connection with.</p>
    <h3>Whoever breaks the rule</h3>
    <p>Laws begin with <b>Kto …</b>: <b>Kto narusza przepisy, podlega karze</b> = whoever breaks the regulations is liable to a penalty.</p>`, [
    L('Bureaucracy', [
      ['urząd', '(government) office', 'office'],
      ['wniosek', 'application / conclusion', 'application', 'conclusion', 'request'],
      ['urzędnik', 'official', 'clerk', 'civil servant'],
      ['okienko', 'counter / small window', 'counter', 'window'],
      ['zaświadczenie', 'certificate'],
      ['pieczątka', '(rubber) stamp', 'stamp'],
    ], [
      ['Odsyłali mnie od okienka do okienka.', 'They sent me from counter to counter.', 'They sent me from one counter to another.'],
      ['Pani wniosek został odrzucony.', 'Your application has been rejected.', 'Your application was rejected.', '~Pana wniosek został odrzucony.', '~Pański wniosek został odrzucony.', '~Twój wniosek został odrzucony.'],
      ['Bez pieczątki dokument jest nieważny.', 'Without a stamp the document is invalid.', 'The document is not valid without a stamp.', 'A document without a stamp is invalid.', '=Dokument bez pieczątki jest nieważny.', '=Dokument jest nieważny bez pieczątki.'],
      ['Urzędnik nawet nie podniósł wzroku.', 'The official did not even look up.', 'The clerk did not even look up.'],
      ['Załatwienie sprawy trwa do dwóch miesięcy.', 'Dealing with the matter takes up to two months.', 'The matter takes up to two months to settle.'],
    ]),
    L('Rules and regulations', [
      ['ustawa', 'act (law)', 'act', 'law', 'bill'],
      ['naruszyć', 'to violate / to infringe', 'to violate', 'to infringe', 'to break'],
      ['grzywna', 'fine (court)', 'fine'],
      ['wyjątek', 'exception'],
      ['obowiązywać', 'to be in force', 'to apply'],
      ['nadzorować', 'to supervise', 'to oversee'],
    ], [
      ['Ustawa wchodzi w życie pierwszego stycznia.', 'The act comes into force on the first of January.', 'The law comes into force on the first of January.'],
      ['Kto narusza przepisy, podlega karze grzywny.', 'Whoever breaks the regulations is liable to a fine.', 'Whoever violates the regulations is subject to a fine.'],
      ['Zasada obowiązuje wszystkich bez wyjątku.', 'The rule applies to everyone without exception.', 'The rule applies to everybody without exception.'],
      ['Kto nadzoruje nadzorców?', 'Who oversees the overseers?', 'Who supervises the supervisors?'],
      ['Regulamin wyraźnie tego zabrania.', 'The regulations expressly forbid it.', 'The rules expressly forbid this.'],
    ]),
    L('Official language', [
      ['niniejszy', 'this / present (formal)', 'this', 'present'],
      ['zgodnie z', 'in accordance with', 'according to'],
      ['obywatel', 'citizen'],
      ['odwołanie', 'appeal'],
      ['termin', 'deadline / date', 'deadline', 'date', 'term'],
      ['uiścić', 'to pay (formal)', 'to pay'],
    ], [
      ['Opłatę należy uiścić w ciągu czternastu dni.', 'The fee must be paid within fourteen days.'],
      ['Zgodnie z prawem ma pan dziesięć dni na odpowiedź.', 'In accordance with the law, you have ten days to reply.', 'According to the law, you have ten days to reply.', 'According to the law, you have ten days to respond.', 'By law, you have ten days to reply.', '~Zgodnie z prawem ma pani dziesięć dni na odpowiedź.'],
      ['Od decyzji przysługuje odwołanie.', 'The decision may be appealed.', 'There is a right to appeal against the decision.'],
      ['Uprasza się o zachowanie ciszy.', 'You are requested to keep silent.', 'Silence is requested.', 'Please keep quiet.'],
      ['Obywatele zasługują na zrozumiały język.', 'Citizens deserve understandable language.', 'Citizens deserve clear language.'],
    ]),
  ], { title: 'Zaświadczenie o życiu', lines: [
    ['Urzędniczka', 'Brakuje panu zaświadczenia o życiu.', 'You are missing the proof-of-life certificate.'],
    ['Pan Anzelm', 'O życiu? Przecież stoję przed panią.', 'Of life? But I am standing in front of you.'],
    ['Urzędniczka', 'Zgodnie z przepisami musi to być na piśmie.', 'According to the regulations it must be in writing.'],
    ['Pan Anzelm', 'A kto to podpisuje?', 'And who signs it?'],
    ['Urzędniczka', 'Urzędnik, który widział pana żywego.', 'An official who has seen you alive.'],
    ['Pan Anzelm', 'Czy pani mnie widzi?', 'Can you see me?'],
    ['Urzędniczka', 'Oczywiście. Ale zaświadczenia wydaje okienko numer dwanaście.', 'Of course. But certificates are issued at counter number twelve.'],
    ['Pan Anzelm', 'To biegnę, póki to jeszcze prawda.', 'Then I will run, while it is still true.'],
  ], q: [['What document is missing?', ['Proof that he is alive', 'His passport', 'A bank statement']], ["Why can't the official help?", ['It is a different counter', 'She does not believe him', 'The office is closing']], ['What is the joke at the end?', ['He might die before he gets there', 'He has lost his papers', 'He knows the official']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>A tendency</h3>
    <p><b>mieć skłonność do</b> + genitive = to tend to: <b>Mamy skłonność do przesady.</b> <b>Zwykł</b> + infinitive = used to, was in the habit of.</p>
    <h3>Feelings and cases</h3>
    <p><b>zazdrościć komuś czegoś</b> (to envy somebody something): person in the dative, thing in the genitive. <b>Wstydzić się</b> (be ashamed) takes the genitive.</p>
    <h3>However much I</h3>
    <p><b>mimo że</b> = even though; <b>choć staram się, jak mogę</b> = however hard I try.</p>`, [
    L('Emotions', [
      ['gniew', 'anger'],
      ['zazdrość', 'envy / jealousy', 'envy', 'jealousy'],
      ['ulga', 'relief'],
      ['lęk', 'anxiety / fear', 'anxiety', 'fear'],
      ['wstydzić się', 'to be ashamed'],
      ['wzruszenie', 'emotion (being moved)', 'emotion'],
    ], [
      ['Poczułem ogromną ulgę, słysząc jej głos.', 'I felt enormous relief on hearing her voice.', 'I felt huge relief hearing her voice.', 'I felt a huge relief when I heard her voice.', 'I felt an enormous relief when I heard her voice.', '~Poczułam ogromną ulgę, słysząc jej głos.'],
      ['Czasem człowiek musi się po prostu wygadać.', 'Sometimes a person simply has to talk it all out.', 'Sometimes you just need to get it off your chest.'],
      ['Zazdrość mówi więcej o tym, kto ją czuje.', 'Envy says more about the person who feels it.', 'Jealousy says more about the person who feels it.', 'Envy says more about whoever feels it.'],
      ['Nie ma się czego wstydzić.', 'There is nothing to be ashamed of.'],
      ['Strach ma wielkie oczy.', 'Fear has big eyes.', 'Fear makes things look bigger.'],
    ]),
    L('Thinking', [
      ['umysł', 'mind'],
      ['uprzedzenie', 'prejudice', 'bias'],
      ['pamięć', 'memory (ability)', 'memory'],
      ['postrzegać', 'to perceive'],
      ['nieświadomy', 'unconscious / unaware', 'unconscious', 'unaware'],
      ['skłonność', 'tendency', 'inclination'],
    ], [
      ['Pamięć nie nagrywa, lecz odtwarza po swojemu.', 'Memory does not record, it reconstructs in its own way.', 'Memory does not record but reconstructs in its own way.'],
      ['Wszyscy mamy nieświadome uprzedzenia.', 'We all have unconscious prejudices.', 'We all have unconscious biases.'],
      ['Widzimy to, co spodziewamy się zobaczyć.', 'We see what we expect to see.'],
      ['Mamy skłonność do pamiętania złych rzeczy.', 'We have a tendency to remember bad things.', 'We tend to remember bad things.'],
      ['Choć się staram, nie mogę się skupić.', 'Although I try, I cannot concentrate.', 'However hard I try, I cannot focus.'],
    ]),
    L('Behaviour', [
      ['zachowanie', 'behaviour', 'behavior'],
      ['nagroda', 'reward / prize', 'reward', 'prize', 'award'],
      ['poczucie własnej wartości', 'self-esteem'],
      ['odruch', 'reflex / impulse', 'reflex', 'impulse'],
      ['przezwyciężyć', 'to overcome'],
      ['pochwała', 'praise'],
    ], [
      ['Dzieci naśladują zachowanie dorosłych.', 'Children imitate the behaviour of adults.', "Children imitate adults' behavior."],
      ['Pochwała działa lepiej niż kara.', 'Praise works better than punishment.'],
      ['Działał pod wpływem impulsu i od razu pożałował.', 'He acted on impulse and regretted it at once.', 'He acted on impulse and immediately regretted it.', 'He acted on impulse and regretted it immediately.', 'He acted on an impulse and regretted it right away.'],
      ['Przezwyciężyła lęk wysokości.', 'She overcame her fear of heights.'],
      ['To był odruch, nie decyzja.', 'It was a reflex, not a decision.'],
    ]),
  ], { title: 'U terapeuty', lines: [
    ['Terapeutka', 'W zeszłym tygodniu mówiliśmy o tym, że ciągle pan przeprasza.', 'Last week we talked about how you apologise all the time.'],
    ['Ignacy', 'Tak, przepraszam.', 'Yes, sorry.'],
    ['Terapeutka', 'Zauważył pan, że właśnie pan to zrobił?', 'Did you notice that you have just done it?'],
    ['Ignacy', 'Ojej, przepraszam. To znaczy… To silniejsze ode mnie.', 'Oh dear, sorry. I mean… I cannot help it.'],
    ['Terapeutka', 'Od kiedy tak jest?', 'How long has it been like this?'],
    ['Ignacy', 'Od dziecka. U nas w domu kto pierwszy przeprosił, ten jadł kolację w spokoju.', 'Since childhood. In our house, whoever apologised first ate dinner in peace.'],
    ['Terapeutka', 'To wiele wyjaśnia. A przed czym chroni się pan dzisiaj?', 'That explains a lot. And what are you protecting yourself from today?'],
    ['Ignacy', 'Nie wiem. I tym razem nie zamierzam za to przepraszać.', 'I do not know. And this time I do not intend to apologise for it.'],
  ], q: [["What is Ignacy's habit?", ['Apologising all the time', 'Arriving late', 'Lying']], ['Where did it start?', ['At home, as a child', 'At work', 'At school']], ['How does the scene end?', ['He refuses to apologise', 'He leaves angry', 'He falls asleep']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Whose</h3>
    <p><b>którego, której, których</b> = whose; it agrees with the owner: <b>kraj, którego gospodarka zależy od miedzi</b>.</p>
    <h3>Both … and</h3>
    <p><b>zarówno …, jak i …</b> = both … and …: <b>zarówno bogaci, jak i biedni</b>.</p>
    <h3>To the extent that</h3>
    <p><b>o tyle, o ile</b> = only in so far as: <b>Umowa ma sens o tyle, o ile się jej przestrzega.</b></p>`, [
    L('Globalisation', [
      ['globalizacja', 'globalisation', 'globalization'],
      ['towar', 'goods / merchandise', 'goods', 'merchandise', 'product'],
      ['siła robocza', 'workforce', 'labour', 'labor', 'manpower'],
      ['przenieść', 'to move / to transfer', 'to move', 'to transfer', 'to relocate'],
      ['hamować', 'to brake / to slow down', 'to brake', 'to slow down'],
      ['współzależność', 'interdependence'],
    ], [
      ['Firma przeniosła produkcję na inny kontynent.', 'The company moved production to another continent.', 'The company has moved production to another continent.', 'The company relocated production to another continent.', 'The company moved its production to another continent.'],
      ['Towary przekraczają granice, których ludzie nie mogą przekroczyć.', 'Goods cross borders that people cannot cross.'],
      ['Zarówno zwolennicy, jak i przeciwnicy mają trochę racji.', 'Both the supporters and the opponents are partly right.'],
      ['Szukają taniej siły roboczej.', 'They are looking for cheap labour.', 'They are looking for a cheap workforce.', 'They are looking for cheap labor.'],
      ['Jeden statek zahamował światowy handel.', 'A single ship slowed down world trade.', 'One ship slowed down world trade.'],
    ]),
    L('International relations', [
      ['traktat', 'treaty'],
      ['sojusznik', 'ally'],
      ['suwerenność', 'sovereignty'],
      ['dyplomata', 'diplomat'],
      ['groźba', 'threat (spoken)', 'threat'],
      ['pośredniczyć', 'to mediate'],
    ], [
      ['Oba kraje podpisały traktat pokojowy.', 'Both countries signed a peace treaty.', 'Both countries have signed a peace treaty.'],
      ['Wczoraj byli wrogami, dziś są sojusznikami.', 'Yesterday they were enemies, today they are allies.'],
      ['Mały kraj zaproponował, że będzie pośredniczyć.', 'A small country offered to mediate.'],
      ['Sama groźba wystarczyła.', 'The threat alone was enough.', 'The mere threat was enough.'],
      ['Wydalono trzech dyplomatów.', 'Three diplomats were expelled.', 'They expelled three diplomats.', 'Three diplomats have been expelled.'],
    ]),
    L('Development', [
      ['rozwój', 'development'],
      ['surowiec', 'raw material'],
      ['miedź', 'copper'],
      ['pomoc humanitarna', 'humanitarian aid'],
      ['korupcja', 'corruption'],
      ['współpracować', 'to cooperate', 'to collaborate'],
    ], [
      ['To kraj, którego gospodarka zależy od miedzi.', 'It is a country whose economy depends on copper.'],
      ['Korupcja hamuje rozwój.', 'Corruption slows down development.', 'Corruption hampers development.', 'Corruption hinders development.', 'Corruption holds back development.'],
      ['Pomoc nie dotarła do tych, którzy jej potrzebowali.', 'The aid did not reach those who needed it.'],
      ['Sprzedają surowce, a kupują gotowe produkty.', 'They sell raw materials and buy finished products.'],
      ['Nikt nie rozwija się w pojedynkę: trzeba współpracować.', 'Nobody develops alone: we have to cooperate.', 'No one develops alone: one must cooperate.', 'No one develops alone: we have to cooperate.', 'Nobody develops alone: you have to cooperate.'],
    ]),
  ], { title: 'Koszulka', lines: [
    ['Uczennica', 'Proszę pana, skąd jest moja koszulka?', 'Sir, where is my T-shirt from?'],
    ['Nauczyciel', 'Dobre pytanie. Co jest na metce?', 'Good question. What is on the label?'],
    ['Uczennica', '„Wyprodukowano w Bangladeszu”.', '“Made in Bangladesh”.'],
    ['Nauczyciel', 'Ale bawełna wyrosła w Brazylii, a projekt powstał w Szwecji.', 'But the cotton grew in Brazil, and the design was made in Sweden.'],
    ['Uczennica', 'Czyli zwiedziła więcej świata niż ja.', 'So it has seen more of the world than I have.'],
    ['Nauczyciel', 'O wiele więcej. A ile kosztowała?', 'Much more. And how much did it cost?'],
    ['Uczennica', 'Dwadzieścia złotych. Kto na tym zarabia?', 'Twenty zlotys. Who makes money from that?'],
    ['Nauczyciel', 'I to jest właśnie praca domowa na poniedziałek.', 'And that is precisely the homework for Monday.'],
  ], q: [['Where was the cotton grown?', ['Brazil', 'Bangladesh', 'Sweden']], ['What surprises the student?', ['How far the T-shirt has travelled', 'How expensive it was', 'How old it is']], ['What is the homework?', ['Who profits from the T-shirt', 'Drawing a map', 'Designing a label']]] }),

  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>Hence</h3>
    <p><b>stąd</b> = hence: <b>Stąd nieufność wielu ludzi.</b> <b>Wskutek</b> + genitive = as a result of.</p>
    <h3>One may ask</h3>
    <p><b>można by zapytać, czy</b> = one might ask whether; <b>warto zauważyć, że</b> = it is worth noting that.</p>
    <h3>Without someone doing</h3>
    <p><b>nie</b> + <b>-ąc</b> = without doing: <b>nie pytając o zgodę</b> = without asking permission. With a different subject: <b>tak, że nikt o tym nie wie</b>.</p>`, [
    L('Artificial intelligence', [
      ['sztuczna inteligencja', 'artificial intelligence'],
      ['algorytm', 'algorithm'],
      ['stronniczość', 'bias', 'partiality'],
      ['szkolić', 'to train'],
      ['zastąpić', 'to replace'],
      ['narzędzie', 'tool'],
    ], [
      ['Algorytm przejął nasze uprzedzenia.', 'The algorithm took over our prejudices.', 'The algorithm has taken over our biases.'],
      ['Szkolono ją na milionach tekstów.', 'It was trained on millions of texts.'],
      ['Narzędzie samo w sobie nie jest ani dobre, ani złe.', 'A tool in itself is neither good nor bad.'],
      ['Zastąpi nas czy nam pomoże?', 'Will it replace us or help us?'],
      ['Stronniczość kryje się w danych, stąd trudno ją zauważyć.', 'The bias is hidden in the data, hence it is hard to notice.', 'The bias is hidden in the data, so it is hard to notice.'],
    ]),
    L('Privacy', [
      ['ślad', 'trace', 'trail', 'track'],
      ['zgoda', 'consent / agreement', 'consent', 'agreement', 'permission'],
      ['wyciek', 'leak'],
      ['przechowywać', 'to store', 'to keep'],
      ['inwigilacja', 'surveillance'],
      ['śledzić', 'to follow / to track', 'to follow', 'to track'],
    ], [
      ['Wszystko, co robimy w sieci, zostawia ślad.', 'Everything we do online leaves a trace.', 'Everything we do on the internet leaves a trace.'],
      ['Nikt nie czyta regulaminu przed wyrażeniem zgody.', 'Nobody reads the terms before giving consent.', 'No one reads the terms before giving their consent.'],
      ['Wyciek ujawnił dane tysięcy klientów.', 'The leak revealed the data of thousands of customers.', 'A leak exposed the data of thousands of customers.'],
      ['Gdzie są przechowywane nasze zdjęcia?', 'Where are our photos stored?', 'Where are our pictures stored?'],
      ['Stała inwigilacja zmienia nasze zachowanie.', 'Constant surveillance changes our behaviour.', 'Constant surveillance changes our behavior.'],
    ]),
    L('Responsibility', [
      ['odpowiedzialność', 'responsibility'],
      ['etyka', 'ethics'],
      ['przejrzystość', 'transparency'],
      ['rozliczyć', 'to hold to account / to settle', 'to hold to account', 'to settle'],
      ['konsekwencja', 'consequence / consistency', 'consequence', 'consistency'],
      ['przewidzieć', 'to foresee', 'to predict'],
    ], [
      ['Można by zapytać, kto odpowiada za błąd.', 'One might ask who is responsible for the mistake.', 'One could ask who answers for the mistake.'],
      ['Wielkie firmy trzeba rozliczać z ich działań.', 'Big companies must be held to account for their actions.', 'Large companies must be held accountable for their actions.'],
      ['To, że coś jest możliwe, nie znaczy, że jest słuszne.', 'The fact that something is possible does not mean that it is right.', 'Just because something is possible does not mean it is right.'],
      ['Domagamy się przejrzystości, nie obietnic.', 'We demand transparency, not promises.'],
      ['Nikt nie przewidział konsekwencji.', 'Nobody foresaw the consequences.', 'No one foresaw the consequences.'],
    ]),
  ], { title: 'List kondolencyjny', lines: [
    ['Renata', 'Poprosiłam asystenta, żeby napisał list kondolencyjny.', 'I asked the assistant to write the letter of condolence.'],
    ['Oskar', 'Maszynę? Do cioci Elwiry?', 'A machine? To Aunt Elwira?'],
    ['Renata', 'Wyszedł piękny. Lepszy niż wszystko, co ja bym napisała.', 'It turned out beautifully. Better than anything I would have written.'],
    ['Oskar', 'Nie wątpię. Ale ona pomyśli, że to ty.', 'I do not doubt it. But she will think it was you.'],
    ['Renata', 'A komu to szkodzi?', 'And who does that harm?'],
    ['Oskar', 'Może nikomu. Tyle że pociesza nas nie styl, lecz czas, który ktoś nam poświęcił.', 'Perhaps nobody. It is just that what comforts us is not the style but the time someone gave us.'],
    ['Renata', 'To przepiszę go ręcznie.', 'Then I will copy it out by hand.'],
    ['Oskar', 'Albo napisz dwa zdania od siebie. Nawet z błędami.', 'Or write two sentences of your own. Even with mistakes.'],
  ], q: [['What did the assistant write?', ['A letter of condolence', 'A speech', 'A school essay']], ['What comforts people, says Oskar?', ['The time someone gives', 'Beautiful style', 'A long letter']], ['What does he suggest?', ['Writing two sentences herself', 'Sending flowers', 'Using another assistant']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>Literary past participles</h3>
    <p><b>-wszy, -łszy</b> are common in writing: <b>Zamknąwszy książkę, westchnął</b> = having closed the book, he sighed.</p>
    <h3>Word order for emphasis</h3>
    <p>New or important information goes last: <b>Książkę napisała Ola</b> = it was Ola who wrote the book.</p>
    <h3>Idioms with body parts</h3>
    <p><b>mieć nosa</b> = to have a good instinct, <b>mieć dwie lewe ręce</b> = to be all thumbs, <b>trzymać język za zębami</b> = to keep a secret.</p>`, [
    L('Style', [
      ['proza', 'prose'],
      ['przenośnia', 'metaphor'],
      ['narrator', 'narrator'],
      ['ton', 'tone'],
      ['akapit', 'paragraph'],
      ['wątek', '(plot) thread', 'thread', 'plot line'],
    ], [
      ['Narrator okłamuje nas od pierwszego akapitu.', 'The narrator lies to us from the first paragraph.', 'The narrator has been lying to us since the first paragraph.'],
      ['Dobra przenośnia oświetla, zła zasłania.', 'A good metaphor illuminates, a bad one obscures.'],
      ['W ostatnim rozdziale ton zupełnie się zmienia.', 'In the last chapter the tone changes completely.', 'The tone changes completely in the last chapter.'],
      ['Pisanie to przede wszystkim skreślanie.', 'Writing is above all crossing out.'],
      ['Autorka splata trzy wątki w jeden.', 'The author weaves three threads into one.'],
    ]),
    L('Idioms', [
      ['robić z igły widły', 'to make a mountain out of a molehill'],
      ['mieć muchy w nosie', 'to be in a bad mood', 'to be grumpy'],
      ['trafić w dziesiątkę', "to hit the bull's-eye", 'to be spot on'],
      ['bujać w obłokach', 'to have your head in the clouds', 'to be daydreaming'],
      ['wpaść jak śliwka w kompot', 'to get into a mess', 'to get into trouble'],
      ['maczać w czymś palce', 'to have a hand in something'],
    ], [
      ['Nie rób z igły widły!', 'Do not make a mountain out of a molehill!', "Don't make a mountain out of a molehill!"],
      ['Szef ma dzisiaj muchy w nosie.', 'The boss is in a bad mood today.', '=Szef dzisiaj ma muchy w nosie.', '=Dzisiaj szef ma muchy w nosie.', '~Szef ma dziś muchy w nosie.'],
      ['Tym prezentem trafiłaś w dziesiątkę.', 'You were spot on with that present.', "You hit the bull's-eye with that present.", '~Tym prezentem trafiłeś w dziesiątkę.'],
      ['Przepraszam, bujałem w obłokach.', 'Sorry, my head was in the clouds.', 'Sorry, I was daydreaming.', 'Sorry, I had my head in the clouds.', '~Przepraszam, bujałam w obłokach.'],
      ['Na pewno maczał w tym palce.', 'He certainly had a hand in it.', 'He surely had a hand in this.'],
    ]),
    L('The classics', [
      ['klasyka', 'classics'],
      ['rycerz', 'knight'],
      ['wiatrak', 'windmill'],
      ['olbrzym', 'giant'],
      ['szaleństwo', 'madness'],
      ['wieszcz', 'national poet / bard', 'national poet', 'bard'],
    ], [
      ['„Pan Tadeusz” zaczyna się od słów o Litwie.', 'The poem “Pan Tadeusz” begins with words about Lithuania.'],
      ['Don Kichot wziął wiatraki za olbrzymów.', 'Don Quixote took the windmills for giants.', 'Don Quixote mistook the windmills for giants.'],
      ['Klasyka nigdy nie kończy mówić tego, co ma do powiedzenia.', 'A classic never finishes saying what it has to say.'],
      ['W jego szaleństwie jest metoda.', 'There is method in his madness.'],
      ['Mickiewicza nazywa się wieszczem.', 'Mickiewicz is called the national poet.', 'Mickiewicz is called a national poet.'],
    ]),
  ], { title: 'Klub książki', lines: [
    ['Amelia', 'Czy wszyscy skończyli powieść?', 'Has everyone finished the novel?'],
    ['Roman', 'Ja w jeden dzień. Nie mogłem się oderwać.', 'I did, in one day. I could not put it down.'],
    ['Amelia', 'I co sądzisz o narratorze?', 'And what do you think of the narrator?'],
    ['Roman', 'Bardzo uczciwy człowiek. Uwierzyłem mu we wszystko.', 'A very honest man. I believed everything he said.'],
    ['Amelia', 'Roman, narrator jest mordercą.', 'Roman, the narrator is the murderer.'],
    ['Roman', 'Jak to mordercą? Gdzie to jest napisane?', 'What do you mean, the murderer? Where does it say that?'],
    ['Amelia', 'Na ostatniej stronie.', 'On the last page.'],
    ['Roman', 'W moim egzemplarzu brakuje ostatniej strony. Pies ją zjadł.', 'My copy is missing the last page. The dog ate it.'],
  ], q: [['What did Roman think of the narrator?', ['That he was honest', 'That he was boring', 'That he was the murderer']], ['What is the narrator really?', ['The murderer', 'A detective', 'A writer']], ["Why didn't Roman know?", ['His copy lacks the last page', 'He did not read it', 'He fell asleep']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Must have</h3>
    <p><b>Musi być zmęczony</b> = he must be tired (a guess). For the past: <b>Musiał długo czekać</b> = he must have waited a long time, or he had to wait.</p>
    <h3>Until told</h3>
    <p><b>dopóki nie</b> + future: <b>Proszę nic nie jeść, dopóki pana nie zawołamy.</b></p>
    <h3>Regardless</h3>
    <p><b>niezależnie od</b> + genitive = regardless of. <b>Tak czy inaczej</b> = one way or another.</p>`, [
    L('Treatment', [
      ['operacja', 'operation', 'surgery'],
      ['rozpoznanie', 'diagnosis / recognition', 'diagnosis', 'recognition'],
      ['objaw', 'symptom'],
      ['skutek uboczny', 'side effect'],
      ['opieka paliatywna', 'palliative care'],
      ['łagodzić', 'to relieve / to soothe', 'to relieve', 'to ease', 'to soothe'],
    ], [
      ['Rozpoznanie przyszło za późno.', 'The diagnosis came too late.'],
      ['Proszę nic nie jeść, dopóki pana nie zawołamy.', 'Please do not eat anything until we call you.', '~Proszę nic nie jeść, dopóki pani nie zawołamy.'],
      ['Skutki uboczne mijają po kilku dniach.', 'The side effects pass after a few days.', 'The side effects go away after a few days.'],
      ['Opieka paliatywna nie leczy, ale łagodzi ból.', 'Palliative care does not cure, but it relieves pain.'],
      ['Operacja poszła lepiej, niż się spodziewano.', 'The operation went better than expected.'],
    ]),
    L('The health system', [
      ['służba zdrowia', 'health service'],
      ['prywatny', 'private'],
      ['niedobór', 'shortage', 'deficiency'],
      ['dostępny', 'available / accessible', 'available', 'accessible'],
      ['bezpłatny', 'free of charge', 'free'],
      ['oddział ratunkowy', 'emergency department', 'emergency room', 'accident and emergency'],
    ], [
      ['Oddział ratunkowy pęka w szwach.', 'The emergency department is bursting at the seams.', 'The emergency ward is bursting at the seams.', 'The emergency room is bursting at the seams.'],
      ['Dostęp do leczenia nie powinien zależeć od portfela.', 'Access to treatment should not depend on your wallet.'],
      ['Kogo stać, ten leczy się prywatnie.', 'Those who can afford it get private treatment.', 'Whoever can afford it gets treated privately.'],
      ['Na wsi jest niedobór lekarzy.', 'There is a shortage of doctors in the countryside.', 'There is a shortage of doctors in rural areas.'],
      ['Bezpłatne leczenie opłacamy wszyscy.', 'We all pay for free treatment.'],
    ]),
    L('Hard choices', [
      ['dylemat', 'dilemma'],
      ['eutanazja', 'euthanasia'],
      ['narząd', 'organ (of the body)', 'organ'],
      ['wola', 'will'],
      ['godność', 'dignity'],
      ['dawca', 'donor'],
    ], [
      ['Jeden dawca może uratować osiem osób.', 'One donor can save eight people.'],
      ['Spisała swoją ostatnią wolę.', 'She wrote down her last will.', 'She wrote her last will.'],
      ['Spór o eutanazję dzieli kraj.', 'The dispute over euthanasia divides the country.'],
      ['Wszyscy chcemy umrzeć z godnością.', 'We all want to die with dignity.'],
      ['Są dylematy, których nie rozwiąże żadna ustawa.', 'There are dilemmas that no law will solve.'],
    ]),
  ], { title: 'Pytanie', lines: [
    ['Syn', 'Pani doktor, co by pani zrobiła, gdyby to była pani matka?', 'Doctor, what would you do if it were your mother?'],
    ['Lekarka', 'Często słyszę to pytanie i nigdy nie jest łatwe.', 'I often hear that question, and it is never easy.'],
    ['Syn', 'Potrzebuję, żeby ktoś mi powiedział, co jest słuszne.', 'I need someone to tell me what is right.'],
    ['Lekarka', 'Operacja mogłaby dać jej rok, może dwa, ale byłyby ciężkie.', 'The operation could give her a year, maybe two, but they would be hard.'],
    ['Syn', 'A bez operacji?', 'And without the operation?'],
    ['Lekarka', 'Mniej czasu, ale w domu i bez bólu.', 'Less time, but at home and without pain.'],
    ['Syn', 'Jak mam wybrać?', 'How am I supposed to choose?'],
    ['Lekarka', 'Niech pan nie wybiera. Mama nie śpi. Chodźmy ją zapytać.', 'Do not choose. Your mother is awake. Let us go and ask her.'],
  ], q: [['What could the operation give the mother?', ['One or two more years', 'A complete cure', 'A few days']], ['What would no operation mean?', ['Less time, but at home', 'More pain', 'A longer life']], ['What does the doctor suggest?', ['Asking the mother', 'Waiting a week', 'Asking another doctor']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>As soon as</h3>
    <p><b>jak tylko</b> or <b>gdy tylko</b> + future = as soon as: <b>Gdy tylko skończą budowę, otworzą park.</b></p>
    <h3>As it grows</h3>
    <p><b>w miarę jak</b> = as, gradually: <b>W miarę jak miasto rośnie, znikają drzewa.</b></p>
    <h3>Block, kamienica, osiedle</h3>
    <p>A <b>kamienica</b> is an old brick town house with flats, a <b>blok</b> is a modern one, and an <b>osiedle</b> is a housing estate.</p>`, [
    L('Urban planning', [
      ['urbanistyka', 'urban planning'],
      ['pieszy', 'pedestrian'],
      ['osiedle', 'housing estate', 'estate'],
      ['przedmieścia', 'suburbs', 'outskirts'],
      ['ścieżka rowerowa', 'bike path', 'cycle path', 'bike lane'],
      ['korek', 'traffic jam / cork', 'traffic jam', 'cork'],
    ], [
      ['Zamknięto centrum dla samochodów i wrócili piesi.', 'The centre was closed to cars and pedestrians came back.', 'The centre was closed to cars and the pedestrians returned.'],
      ['W miarę jak miasto rośnie, znikają drzewa.', 'As the city grows, the trees disappear.', 'As the city grows, trees disappear.'],
      ['Mieszkać na przedmieściach to stać w korkach.', 'Living in the suburbs means sitting in traffic.', 'To live in the suburbs is to stand in traffic jams.'],
      ['Ścieżka rowerowa podzieliła dzielnicę.', 'The bike path divided the neighbourhood.', 'The cycle path divided the district.'],
      ['Dobra urbanistyka zaczyna od pieszych.', 'Good urban planning starts with pedestrians.'],
    ]),
    L('Buildings', [
      ['kamienica', 'tenement house', 'town house'],
      ['fasada', 'façade', 'facade'],
      ['wieżowiec', 'tower block', 'high-rise', 'skyscraper'],
      ['fundamenty', 'foundations'],
      ['odnowić', 'to renovate', 'to restore'],
      ['zburzyć', 'to demolish', 'to knock down', 'to tear down'],
    ], [
      ['Odnowiono fasadę, ale wnętrze zniszczono.', 'The façade was restored, but the interior was destroyed.', 'The facade was renovated, but the interior was destroyed.'],
      ['Zburzyli kino, żeby postawić biurowiec.', 'They demolished the cinema to put up an office block.', 'They knocked down the cinema to build an office block.'],
      ['Architekt nigdy nie mieszkał w swoich budynkach.', 'The architect has never lived in his own buildings.', 'The architect never lived in his buildings.'],
      ['Bez dobrych fundamentów nie ma wieżowca.', 'Without good foundations there is no tower block.', 'Without good foundations there is no skyscraper.'],
      ['Ta kamienica pamięta czasy przedwojenne.', 'This tenement house remembers pre-war times.', 'This town house dates back to before the war.'],
    ]),
    L('City life', [
      ['przestrzeń publiczna', 'public space'],
      ['anonimowość', 'anonymity'],
      ['zgiełk', 'bustle', 'hustle and bustle', 'din'],
      ['wypierać', 'to push out', 'to displace'],
      ['przechodzień', 'passer-by'],
      ['lokator', 'tenant'],
    ], [
      ['Najem krótkoterminowy wypiera mieszkańców.', 'Short-term rental is pushing out the residents.', 'Short-term rentals are pushing out residents.'],
      ['Lubię anonimowość wielkich miast.', 'I like the anonymity of big cities.'],
      ['Przestrzeń publiczna należy do wszystkich.', 'Public space belongs to everyone.', 'Public space belongs to everybody.'],
      ['Brakuje mi zgiełku mojej dzielnicy.', 'I miss the hustle and bustle of my neighbourhood.', 'I miss the bustle of my district.', 'I miss the bustle of my neighbourhood.', 'I miss the hustle and bustle of my district.'],
      ['Gdy tylko skończą budowę, otworzą park.', 'As soon as they finish construction, they will open the park.'],
    ]),
  ], { title: 'Ostatni lokator', lines: [
    ['Dziennikarka', 'Czy to prawda, że jest pan ostatnim lokatorem?', 'Is it true that you are the last tenant?'],
    ['Pan Eustachy', 'Ostatnim i pierwszym. Wprowadziłem się w 1961 roku.', 'The last and the first. I moved in in 1961.'],
    ['Dziennikarka', 'Proponowano panu duże pieniądze za wyprowadzkę.', 'You have been offered a lot of money to move out.'],
    ['Pan Eustachy', 'Tak. A w miarę jak odmawiam, cena rośnie.', 'Yes. And as I keep refusing, the price goes up.'],
    ['Dziennikarka', 'Czyli pan negocjuje?', 'So you are negotiating?'],
    ['Pan Eustachy', 'Nie. Z tego okna widać ławkę, na której poznałem żonę.', 'No. From this window you can see the bench where I met my wife.'],
    ['Dziennikarka', 'Gdy zburzą dom, usuną też ławkę.', 'When they demolish the house, they will remove the bench too.'],
    ['Pan Eustachy', 'No właśnie. Dopóki tu jestem, stoją i dom, i ławka.', 'Exactly. As long as I am here, both the house and the bench are standing.'],
  ], q: [['How long has he lived there?', ['Since 1961', 'For ten years', 'All his life']], ["Why won't he leave?", ['He can see the bench where he met his wife', 'He wants more money', 'He is too ill to move']], ['What does his staying protect?', ['The house and the bench', 'His pension', 'The other tenants']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>If it were not for</h3>
    <p><b>gdyby nie</b> + nominative = if it were not for: <b>Gdyby nie ty, poddałbym się.</b></p>
    <h3>Abstract nouns in -ość</h3>
    <p><b>-ość</b> makes a feminine noun from an adjective: <b>wolny → wolność, wdzięczny → wdzięczność, sprawiedliwy → sprawiedliwość</b>.</p>
    <h3>What is right</h3>
    <p>The neuter adjective works as a noun: <b>dobro i zło</b> = good and evil, <b>coś ważnego</b> = something important (genitive after <b>coś</b>).</p>`, [
    L('Big questions', [
      ['sens', 'sense / meaning', 'sense', 'meaning', 'point'],
      ['istnienie', 'existence'],
      ['los', 'fate', 'destiny', 'lot'],
      ['wolna wola', 'free will'],
      ['dusza', 'soul'],
      ['wieczność', 'eternity'],
    ], [
      ['Czy istnieje wolna wola, czy wszystko jest losem?', 'Does free will exist, or is everything fate?', 'Is there free will, or is everything fate?', 'Does free will exist, or is everything destiny?'],
      ['Każdy sam nadaje życiu sens.', 'Everyone gives meaning to life themselves.', 'Each person gives life its own meaning.'],
      ['Dziesięć minut u dentysty to wieczność.', "Ten minutes at the dentist's is an eternity.", 'Ten minutes at the dentist is an eternity.'],
      ['Niektóre pytania są cenniejsze niż odpowiedzi.', 'Some questions are more valuable than answers.'],
      ['Grecy spierali się, czy dusza jest nieśmiertelna.', 'The Greeks argued about whether the soul is immortal.', 'The Greeks debated whether the soul is immortal.'],
    ]),
    L('Right and wrong', [
      ['sprawiedliwość', 'justice'],
      ['sumienie', 'conscience'],
      ['dobroć', 'kindness', 'goodness'],
      ['obłuda', 'hypocrisy'],
      ['oceniać', 'to judge / to assess', 'to judge', 'to assess'],
      ['obowiązek', 'duty', 'obligation'],
    ], [
      ['To, co legalne, nie zawsze jest sprawiedliwe.', 'What is legal is not always just.', 'What is legal is not always fair.'],
      ['Dobrze śpi ten, kto ma czyste sumienie.', 'Those with a clear conscience sleep well.', 'He who has a clear conscience sleeps well.', 'Whoever has a clear conscience sleeps well.'],
      ['Łatwo oceniać z daleka.', 'It is easy to judge from a distance.', 'It is easy to judge from afar.', '~Łatwo jest oceniać z daleka.'],
      ['Dobroć nie potrzebuje świadków.', 'Kindness needs no witnesses.', 'Kindness does not need witnesses.'],
      ['Gdybym wiedziała, postąpiłabym inaczej.', 'Had I known, I would have acted differently.', 'If I had known, I would have acted differently.', '~Gdybym wiedział, postąpiłbym inaczej.'],
    ]),
    L('What matters', [
      ['wdzięczność', 'gratitude'],
      ['pokora', 'humility'],
      ['ulotny', 'fleeting', 'ephemeral'],
      ['wolność', 'freedom', 'liberty'],
      ['cenić', 'to value', 'to appreciate'],
      ['poddać się', 'to give up / to surrender', 'to give up', 'to surrender'],
    ], [
      ['Gdyby nie ty, poddałbym się.', 'If it were not for you, I would have given up.', 'If it were not for you, I would give up.', 'Were it not for you, I would have given up.', 'If it had not been for you, I would have given up.', '~Gdyby nie ty, poddałabym się.'],
      ['Zdrowie cenimy dopiero wtedy, gdy je stracimy.', 'We value health only when we lose it.', 'We only value health once we have lost it.'],
      ['To, co ulotne, też bywa cenne.', 'What is fleeting can also be valuable.'],
      ['Zmiana zdania wymaga pokory.', 'Changing your mind takes humility.', "Changing one's mind requires humility."],
      ['Wdzięczność to pamięć serca.', 'Gratitude is the memory of the heart.'],
    ]),
  ], { title: 'Lista', lines: [
    ['Ewa', 'Dziadku, co to za lista na ścianie?', 'Grandpa, what is that list on the wall?'],
    ['Dziadek', 'Rzeczy, które chciałem zrobić przed śmiercią.', 'The things I wanted to do before I died.'],
    ['Ewa', 'Ale prawie wszystkie są skreślone.', 'But almost all of them are crossed out.'],
    ['Dziadek', 'Bo odkryłem, że nie są moje. Przepisałem je z gazety.', 'Because I found out they were not mine. I had copied them from a magazine.'],
    ['Ewa', 'A ta, która została? „Śniadanie z Ewą”.', 'And the one that is left? “Breakfast with Ewa”.'],
    ['Dziadek', 'To robię co sobotę i nigdy tego nie skreślę.', 'I do that every Saturday, and I will never cross it out.'],
    ['Ewa', 'Dziadku, przecież Ewa to ja.', 'Grandpa, but Ewa is me.'],
    ['Dziadek', 'Wiem. Chcesz jeszcze chleba?', 'I know. Would you like more bread?'],
  ], q: [['Why did he cross things out?', ['They were not really his wishes', 'He had done them all', 'He was too old']], ['Where did the list come from?', ['A magazine', 'His wife', 'A film']], ['What is still on the list?', ['Breakfast with Ewa', 'A trip to Greece', 'Learning to swim']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'kieruje': 'leads', 'zespołem': 'team', 'zespołu': 'team', 'dwunastu': 'twelve', 'buduje': 'builds (się = is built)', 'latami': 'for years',
  'traci': 'loses', 'chwilę': 'moment', 'motywuje': 'motivates', 'straszy': 'frightens', 'autorytetu': 'authority',
  'da': '(it) can be (nie da się = it is impossible)', 'narzucić': 'to impose', 'przełożona': 'superior (woman)', 'wysłucha': 'will hear out',
  'spisuje': 'writes down', 'podjęto': 'was taken', 'zebranie': 'meeting', 'przełożono': 'was postponed', 'czwartek': 'Thursday', 'kwestię': 'issue',
  'połowa': 'half', 'uczestników': 'participants', 'wyszła': 'went out', 'końcem': 'end', 'rozważyliśmy': '(we) considered',
  'możliwości': 'possibilities', 'weźmie': 'will take', 'siebie': 'oneself', 'zważywszy': 'given', 'wskazana': 'advisable', 'wskazane': 'advisable',
  'byłaby': 'would be', 'większa': 'greater', 'ostrożność': 'caution', 'skutków': 'effects', 'rozstrzygnąć': 'to settle', 'filię': 'branch',
  'lublinie': 'Lublin', 'przejrzałem': '(I) looked through (man)', 'koszty': 'costs', 'pierwsze': 'first', 'pierwszy': 'first',
  'będziemy': '(we) will be', 'minusie': 'minus (na minusie = in the red)', 'świetni': 'excellent', 'fachowcy': 'specialists', 'mała': 'small',
  'dwoma': 'two', 'zespołami': 'teams', 'naraz': 'at once', 'kogoś': 'someone', 'okolicy': 'area', 'wobec': 'towards / in view of', 'strach': 'fear',
  'zacząłbym': '(I) would start (man)', 'małego': 'small', 'rozsądne': 'reasonable', 'ocenimy': '(we) will assess', 'postanowione': 'decided',
  'spiszę': '(I) will write down', 'opinia': 'opinion', 'popiera': 'supports', 'swoje': "one's own", 'swojemu': "one's own", 'swoją': "one's own",
  'swoich': "one's own", 'tezy': 'theses', 'konkretnymi': 'concrete', 'przykładami': 'examples', 'obaliła': 'refuted', 'zdaniach': 'sentences',
  'wystarczy': 'is enough', 'mieć': 'to have', 'umieć': 'to be able / know how to', 'uzasadnić': 'to justify', 'jakkolwiek': 'however',
  'przekonująco': 'convincingly', 'brzmi': 'sounds', 'nieprawda': 'untruth', 'poruszyło': 'moved', 'przeciwników': 'opponents',
  'przeciwnicy': 'opponents', 'słucha': 'listens', 'słuchaczy': 'listeners', 'najstarsze': 'the oldest', 'retoryki': 'rhetoric',
  'pięknymi': 'beautiful', 'słowami': 'words', 'słów': 'words', 'kryło': 'was hidden', 'zwięźlej': 'more concisely', 'dłuższą': 'longer',
  'metę': 'distance (na dłuższą metę = in the long run)', 'opłaca': 'pays off', 'przyznaję': '(I) admit', 'pomyślałam': '(I) thought (woman)',
  'raczył': 'deigned / bothered', 'tato': 'Dad', 'cesarstwa': 'empire', 'rzymskiego': 'Roman', 'kontekstu': 'context',
  'wytrzyma': 'will last / will bear', 'choćbyś': 'even if you', 'najpiękniej': 'most beautifully', 'świecie': 'world', 'świata': 'world',
  'kochasz': '(you) love', 'bar': 'bar', 'otwarty': 'open', 'słyszałem': '(I) heard (man)', 'odsyłali': '(they) sent away',
  'okienka': 'counter / small window', 'odrzucony': 'rejected', 'pieczątki': 'stamp', 'dokument': 'document', 'nieważny': 'invalid',
  'podniósł': 'raised', 'wzroku': 'gaze / sight', 'załatwienie': 'dealing with', 'sprawy': 'matter', 'trwa': 'lasts',
  'wchodzi': 'comes in (wchodzi w życie = comes into force)', 'stycznia': 'January', 'narusza': 'breaks', 'podlega': 'is subject to',
  'karze': 'penalty', 'grzywny': 'fine', 'zasada': 'rule', 'obowiązuje': 'applies', 'wszystkich': 'everyone', 'wyjątku': 'exception',
  'nadzoruje': 'oversees', 'nadzorców': 'overseers', 'regulamin': 'regulations', 'regulaminu': 'regulations', 'wyraźnie': 'clearly',
  'zabrania': 'forbids', 'opłatę': 'fee', 'należy': 'one must', 'ciągu': 'course (w ciągu = within)', 'czternastu': 'fourteen',
  'zgodnie': 'in accordance', 'decyzji': 'decision / decisions', 'przysługuje': 'is due (as a right)', 'uprasza': 'is requested', 'ciszy': 'silence',
  'obywatele': 'citizens', 'zasługują': '(they) deserve', 'zrozumiały': 'understandable', 'zaświadczenia': 'certificate / certificates',
  'stoję': '(I) stand', 'panią': 'you (madam)', 'przepisami': 'regulations', 'musi': 'must', 'piśmie': 'writing', 'podpisuje': 'signs',
  'żywego': 'alive', 'wydaje': 'issues', 'numer': 'number', 'biegnę': '(I) run', 'póki': 'while / as long as', 'poczułem': '(I) felt (man)',
  'ogromną': 'enormous', 'ulgę': 'relief', 'słysząc': 'hearing', 'głos': 'voice', 'prostu': 'simple (po prostu = simply)',
  'wygadać': 'to talk it all out', 'czuje': 'feels', 'wstydzić': 'to be ashamed', 'wielkie': 'big / great', 'wielkich': 'big / great',
  'nagrywa': 'records', 'odtwarza': 'reconstructs', 'nieświadome': 'unconscious', 'spodziewamy': '(we) expect', 'zobaczyć': 'to see',
  'pamiętania': 'remembering', 'złych': 'bad', 'złe': 'bad', 'skupić': 'to focus', 'naśladują': '(they) imitate', 'dorosłych': 'adults',
  'działał': '(he) acted', 'wpływem': 'influence', 'impulsu': 'impulse', 'pożałował': '(he) regretted', 'przezwyciężyła': 'overcame',
  'wysokości': 'height', 'mówiliśmy': '(we) talked', 'ciągle': 'constantly', 'przeprasza': 'apologises', 'zauważył': 'noticed', 'ojej': 'oh dear',
  'silniejsze': 'stronger', 'dziecka': 'childhood / child', 'przeprosił': 'apologised', 'jadł': '(he) ate', 'wiele': 'a lot', 'wyjaśnia': 'explains',
  'chroni': 'protects', 'zamierzam': '(I) intend', 'przepraszać': 'to apologise', 'przeniosła': 'moved', 'produkcję': 'production',
  'inny': 'another / different', 'kontynent': 'continent', 'towary': 'goods', 'przekraczają': '(they) cross', 'granice': 'borders',
  'których': 'which / whose', 'które': 'which / who', 'którzy': 'which / who', 'mogą': '(they) can', 'przekroczyć': 'to cross', 'zarówno': 'both',
  'zwolennicy': 'supporters', 'racji': 'reason (mieć rację = to be right)', 'szukają': '(they) look for', 'taniej': 'cheap', 'siły': 'force',
  'roboczej': 'labour (adj.)', 'statek': 'ship', 'zahamował': 'slowed down', 'światowy': 'world (adj.)', 'oba': 'both', 'kraje': 'countries',
  'podpisały': '(they) signed', 'wrogami': 'enemies', 'sojusznikami': 'allies', 'zaproponował': 'proposed', 'wystarczyła': 'was enough',
  'wydalono': 'were expelled', 'dyplomatów': 'diplomats', 'zależy': 'depends', 'miedzi': 'copper', 'hamuje': 'slows down', 'pomoc': 'help / aid',
  'dotarła': 'reached', 'tych': 'those', 'potrzebowali': '(they) needed', 'surowce': 'raw materials', 'kupują': '(they) buy', 'produkty': 'products',
  'rozwija': 'develops', 'pojedynkę': 'single-handed (w pojedynkę = alone)', 'koszulka': 'T-shirt', 'dobre': 'good', 'dobrych': 'good',
  'pytanie': 'question', 'metce': 'label', 'wyprodukowano': 'was made', 'bangladeszu': 'Bangladesh', 'bawełna': 'cotton', 'wyrosła': 'grew',
  'brazylii': 'Brazil', 'powstał': 'came into being', 'szwecji': 'Sweden', 'zwiedziła': 'visited (sights)', 'kosztowała': 'cost',
  'domowa': 'home (adj.) (praca domowa = homework)', 'przejął': 'took over', 'szkolono': 'was trained', 'milionach': 'millions', 'tekstów': 'texts',
  'ani': 'neither / nor', 'zastąpi': 'will replace', 'nam': 'to us', 'pomoże': 'will help', 'kryje': 'hides', 'danych': 'data', 'stąd': 'hence',
  'zauważyć': 'to notice', 'robimy': '(we) do', 'sieci': 'net (w sieci = online)', 'wyrażeniem': 'expressing', 'zgody': 'consent',
  'ujawnił': 'revealed', 'tysięcy': 'thousands', 'klientów': 'customers', 'przechowywane': 'kept', 'stała': 'constant', 'można': 'one can',
  'by': 'would', 'odpowiada': 'answers (for)', 'firmy': 'companies', 'rozliczać': 'to hold to account', 'ich': 'their', 'działań': 'actions',
  'możliwe': 'possible', 'słuszne': 'right', 'domagamy': '(we) demand', 'przejrzystości': 'transparency', 'obietnic': 'promises',
  'przewidział': 'foresaw', 'konsekwencji': 'consequences', 'poprosiłam': '(I) asked (woman)', 'asystenta': 'assistant',
  'kondolencyjny': 'of condolence', 'maszynę': 'machine', 'cioci': 'aunt', 'elwiry': 'Elwira (name)', 'napisała': 'wrote', 'pomyśli': 'will think',
  'komu': 'to whom', 'szkodzi': 'harms', 'pociesza': 'comforts', 'czas': 'time', 'poświęcił': 'devoted', 'przepiszę': '(I) will copy out',
  'ręcznie': 'by hand', 'albo': 'or', 'napisz': 'write!', 'błędami': 'mistakes', 'okłamuje': 'lies to', 'akapitu': 'paragraph',
  'oświetla': 'illuminates', 'zasłania': 'obscures', 'rozdziale': 'chapter', 'zupełnie': 'completely', 'pisanie': 'writing',
  'przede': 'before (przede wszystkim = above all)', 'skreślanie': 'crossing out', 'autorka': 'author (woman)', 'splata': 'weaves', 'wątki': 'threads',
  'rób': 'make / do', 'igły': 'needle', 'widły': 'pitchfork', 'muchy': 'flies', 'nosie': 'nose', 'prezentem': 'present',
  'trafiłaś': '(you) hit (woman)', 'dziesiątkę': "ten (bull's-eye)", 'bujałem': '(I) floated (man)', 'obłokach': 'clouds', 'maczał': 'dipped',
  'palce': 'fingers', 'tadeusz': 'Tadeusz (name)', 'litwie': 'Lithuania', 'don': 'Don (title)', 'kichot': 'Quixote', 'wziął': 'took',
  'wiatraki': 'windmills', 'olbrzymów': 'giants', 'kończy': 'finishes', 'powiedzenia': 'saying', 'szaleństwie': 'madness', 'metoda': 'method',
  'mickiewicza': 'Mickiewicz (poet)', 'nazywa': 'is called', 'wieszczem': 'national poet', 'skończyli': '(they) finished', 'oderwać': 'to tear away',
  'sądzisz': '(you) think', 'narratorze': 'narrator', 'uwierzyłem': '(I) believed (man)', 'we': 'in (before some consonants)', 'roman': 'Roman (name)',
  'mordercą': 'murderer', 'egzemplarzu': 'copy (of a book)', 'przyszło': 'came', 'zawołamy': '(we) will call', 'uboczne': 'side (adj.)',
  'mijają': '(they) pass', 'kilku': 'a few', 'dniach': 'days', 'paliatywna': 'palliative', 'leczy': 'cures', 'łagodzi': 'relieves', 'ból': 'pain',
  'bólu': 'pain', 'poszła': 'went', 'spodziewano': 'was expected', 'oddział': 'department', 'ratunkowy': 'rescue (adj.)', 'pęka': 'bursts',
  'szwach': 'seams', 'leczenia': 'treatment', 'zależeć': 'to depend', 'portfela': 'wallet', 'prywatnie': 'privately', 'lekarzy': 'doctors',
  'bezpłatne': 'free of charge', 'opłacamy': '(we) pay for', 'uratować': 'to save', 'spisała': 'wrote down', 'ostatnią': 'last',
  'eutanazję': 'euthanasia', 'dzieli': 'divides', 'godnością': 'dignity', 'dylematy': 'dilemmas', 'rozwiąże': 'will solve', 'łatwe': 'easy',
  'mogłaby': 'could', 'byłyby': '(they) would be', 'ciężkie': 'hard / heavy', 'operacji': 'operation', 'wybrać': 'to choose', 'wybiera': 'chooses',
  'chodźmy': "let's go", 'zamknięto': 'was closed', 'samochodów': 'cars', 'wrócili': '(they) came back', 'piesi': 'pedestrians',
  'pieszych': 'pedestrians', 'miarę': 'measure (w miarę jak = as)', 'znikają': '(they) disappear', 'mieszkać': 'to live', 'przedmieściach': 'suburbs',
  'korkach': 'traffic jams', 'ścieżka': 'path', 'rowerowa': 'bicycle (adj.)', 'podzieliła': 'divided', 'dzielnicę': 'district',
  'dzielnicy': 'district', 'odnowiono': 'was restored', 'fasadę': 'façade', 'wnętrze': 'interior', 'zniszczono': 'was destroyed',
  'zburzyli': '(they) knocked down', 'postawić': 'to put up', 'biurowiec': 'office block', 'architekt': 'architect', 'mieszkał': 'lived',
  'budynkach': 'buildings', 'fundamentów': 'foundations', 'wieżowca': 'tower block', 'pamięta': 'remembers', 'czasy': 'times',
  'przedwojenne': 'pre-war', 'najem': 'rental', 'krótkoterminowy': 'short-term', 'wypiera': 'pushes out', 'mieszkańców': 'residents',
  'miast': 'cities', 'przestrzeń': 'space', 'publiczna': 'public', 'zgiełku': 'bustle', 'gdy': 'when', 'skończą': '(they) will finish',
  'otworzą': '(they) will open', 'lokatorem': 'tenant', 'wprowadziłem': '(I) moved in (man)', '1961': 'nineteen sixty-one',
  'proponowano': 'was offered', 'duże': 'big', 'wyprowadzkę': 'moving out', 'odmawiam': '(I) refuse', 'negocjuje': 'negotiates', 'okna': 'window',
  'poznałem': '(I) met (man)', 'żonę': 'wife', 'zburzą': '(they) will demolish', 'usuną': '(they) will remove', 'stoją': '(they) stand',
  'ławka': 'bench', 'wolna': 'free', 'losem': 'fate', 'nadaje': 'gives', 'niektóre': 'some', 'pytania': 'questions', 'cenniejsze': 'more valuable',
  'odpowiedzi': 'answers', 'grecy': 'Greeks', 'spierali': '(they) debated', 'nieśmiertelna': 'immortal', 'legalne': 'legal', 'sprawiedliwe': 'just',
  'czyste': 'clean / clear', 'daleka': 'distance (z daleka = from afar)', 'wiedziała': '(she) knew', 'postąpiłabym': '(I) would act (woman)',
  'poddałbym': '(I) would give up (man)', 'cenimy': '(we) value', 'wtedy': 'then', 'stracimy': '(we) lose', 'ulotne': 'fleeting',
  'bywa': 'is sometimes', 'cenne': 'valuable', 'zmiana': 'change', 'wymaga': 'requires', 'pokory': 'humility', 'serca': 'heart', 'lista': 'list',
  'ścianie': 'wall', 'zrobić': 'to do', 'skreślone': 'crossed out', 'odkryłem': '(I) discovered (man)', 'przepisałem': '(I) copied out (man)',
  'gazety': 'magazine / newspaper', 'została': 'remained', 'ewą': 'Ewa (name)', 'robię': '(I) do', 'skreślę': '(I) will cross out',
});
})();
