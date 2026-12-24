// OpenLingo: Polish course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as pl.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.pl;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>If I had: the conditional</h3>
    <p>Add <b>by</b> to the past form: <b>chciałbym, mógłbym, byłoby</b>. <b>Gdybym miał ogród, sadziłbym kwiaty</b> = if I had a garden, I would plant flowers.</p>
    <h3>Without</h3>
    <p><b>bez</b> + genitive: <b>bez windy, bez balkonu</b>.</p>
    <h3>On which floor?</h3>
    <p><b>parter</b> = ground floor, <b>pierwsze piętro</b> = one floor up. <b>Mieszkam na parterze, na drugim piętrze.</b></p>`, [
    L('Renting', [
      ['wynająć', 'to rent (from or to someone)', 'to rent', 'to rent out'],
      ['czynsz', 'rent'],
      ['kaucja', 'deposit'],
      ['właściciel', 'owner', 'landlord'],
      ['parter', 'ground floor', 'first floor'],
      ['umeblowany', 'furnished'],
    ], [
      ['Chcemy wynająć mieszkanie z balkonem.', 'We want to rent a flat with a balcony.', 'We want to rent an apartment with a balcony.'],
      ['Czynsz płaci się do dziesiątego.', 'The rent is due by the tenth.', 'The rent is paid by the tenth.'],
      ['Właściciel nie zgadza się na psy.', 'The owner does not allow dogs.', 'The landlord does not allow dogs.'],
      ['Czy mieszkanie jest umeblowane?', 'Is the flat furnished?', 'Is the apartment furnished?', '~Czy to mieszkanie jest umeblowane?'],
      ['Kaucja wynosi dwa tysiące złotych.', 'The deposit is two thousand zlotys.', 'The deposit comes to two thousand zlotys.'],
      ['Mieszkam na parterze, więc nie potrzebuję windy.', 'I live on the ground floor, so I do not need a lift.', 'I live on the ground floor, so I do not need an elevator.'],
    ]),
    L('Problems at home', [
      ['ogrzewanie', 'heating'],
      ['hałas', 'noise'],
      ['sufit', 'ceiling'],
      ['przeciekać', 'to leak'],
      ['gniazdko', 'socket (electric)', 'socket', 'outlet'],
      ['narzędzia', 'tools'],
    ], [
      ['Ogrzewanie nie działa od wczoraj.', 'The heating has not worked since yesterday.', 'The heating has not been working since yesterday.', 'The heating has been off since yesterday.', '=Od wczoraj nie działa ogrzewanie.'],
      ['Dach przecieka, kiedy pada.', 'The roof leaks when it rains.'],
      ['Sąsiad z góry robi straszny hałas.', 'The neighbour upstairs makes a terrible noise.', 'The neighbor upstairs makes a terrible noise.', 'The upstairs neighbour makes a terrible noise.', 'The upstairs neighbor makes a terrible noise.', 'The neighbour upstairs is making a terrible noise.'],
      ['Na suficie jest mokra plama.', 'There is a wet stain on the ceiling.', 'There is a wet patch on the ceiling.'],
      ['Kto ma narzędzia?', 'Who has tools?', 'Who has the tools?'],
    ]),
    L('Moving', [
      ['pudło', 'box', 'cardboard box'],
      ['meble', 'furniture'],
      ['pakować', 'to pack'],
      ['dzielnica', 'district', 'neighbourhood', 'neighborhood'],
      ['urządzić', 'to furnish / to arrange', 'to furnish', 'to arrange'],
      ['okolica', 'area', 'surroundings'],
    ], [
      ['Spakowaliśmy wszystko w czterdzieści pudeł.', 'We packed everything into forty boxes.', '~Spakowałyśmy wszystko w czterdzieści pudeł.'],
      ['Meble przyjadą dopiero w piątek.', 'The furniture will not come until Friday.', 'The furniture will only come on Friday.', 'The furniture will not arrive until Friday.', 'The furniture will only arrive on Friday.', '=Meble dopiero w piątek przyjadą.', '=Dopiero w piątek przyjadą meble.'],
      ['To spokojna okolica.', 'It is a quiet area.', 'This is a quiet area.'],
      ['Musimy jeszcze urządzić kuchnię.', 'We still have to furnish the kitchen.', 'We still have to fit out the kitchen.', '=Jeszcze musimy urządzić kuchnię.'],
      ['Gdybym miał więcej pieniędzy, kupiłbym dom.', 'If I had more money, I would buy a house.', '~Gdybym miała więcej pieniędzy, kupiłabym dom.'],
    ]),
  ], { title: 'Oglądanie mieszkania', lines: [
    ['Agentka', 'Proszę, oto salon.', 'Here you are, this is the living room.'],
    ['Klient', 'To jest salon? Myślałem, że to szafa.', 'This is the living room? I thought it was a wardrobe.'],
    ['Agentka', 'Jest bardzo przytulny. Łatwo go sprzątać.', 'It is very cosy. It is easy to clean.'],
    ['Klient', 'A gdzie jest okno?', 'And where is the window?'],
    ['Agentka', 'W kuchni. Widać z niego park.', 'In the kitchen. You can see the park from it.'],
    ['Klient', 'Widzę tylko ścianę.', 'I can only see a wall.'],
    ['Agentka', 'Park jest za ścianą.', 'The park is behind the wall.'],
  ], q: [['What does the client think of the living room?', ['It is tiny', 'It is too bright', 'It is expensive']], ['Where is the window?', ['In the kitchen', 'In the living room', 'In the bathroom']], ['What can he see from it?', ['A wall', 'A park', 'The street']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>To pass and to take</h3>
    <p><b>zdawać egzamin</b> = to take an exam, <b>zdać egzamin</b> = to pass it. Only the perfective means success.</p>
    <h3>Whether</h3>
    <p>Indirect yes / no questions use <b>czy</b>: <b>Nie wiem, czy zdałem</b> = I do not know whether I passed.</p>
    <h3>The verbal noun</h3>
    <p><b>-nie</b> or <b>-cie</b> makes a noun from a verb: <b>czytać → czytanie</b> (reading), <b>pisać → pisanie, pić → picie</b>.</p>`, [
    L('Studying', [
      ['egzamin', 'exam', 'examination'],
      ['ocena', 'mark / grade', 'mark', 'grade'],
      ['zdać', 'to pass (an exam)', 'to pass'],
      ['przedmiot', 'subject / object', 'subject', 'object'],
      ['notatki', 'notes'],
      ['uczeń', 'pupil', 'student'],
    ], [
      ['Zdałam egzamin na prawo jazdy!', 'I passed my driving test!', 'I passed the driving test!', 'I passed my driving exam!', '~Zdałem egzamin na prawo jazdy!'],
      ['Nie wiem, czy zdałem.', 'I do not know whether I passed.', 'I do not know if I passed.', '~Nie wiem, czy zdałam.'],
      ['Moim ulubionym przedmiotem była historia.', 'My favourite subject was history.', 'My favorite subject was history.', 'History was my favourite subject.', 'History was my favorite subject.'],
      ['Czy mogę pożyczyć twoje notatki?', 'Can I borrow your notes?', 'May I borrow your notes?', '~Mogę pożyczyć twoje notatki?'],
      ['Uczniowie boją się tego nauczyciela.', 'The pupils are afraid of this teacher.', 'The students are afraid of that teacher.', 'The pupils are afraid of that teacher.', 'The students are afraid of this teacher.'],
      ['Dostał złą ocenę z matematyki.', 'He got a bad mark in maths.', 'He got a bad grade in math.', 'He got a poor mark in maths.', 'He got a bad mark in math.'],
    ]),
    L('Courses', [
      ['kurs', 'course'],
      ['zapisać się', 'to sign up', 'to enrol', 'to enroll'],
      ['zajęcia', 'classes', 'class'],
      ['wykład', 'lecture'],
      ['poziom', 'level'],
      ['obowiązkowy', 'compulsory', 'mandatory', 'obligatory'],
    ], [
      ['Zapisałem się na kurs gotowania.', 'I signed up for a cooking course.', 'I signed up for a cooking class.', 'I enrolled in a cooking course.', '~Zapisałam się na kurs gotowania.'],
      ['Zajęcia odbywają się dwa razy w tygodniu.', 'The classes take place twice a week.', 'Classes take place twice a week.', '~Zajęcia są dwa razy w tygodniu.'],
      ['Na jakim poziomie jest ten kurs?', 'What level is this course?'],
      ['Wykład był tak nudny, że zasnęłam.', 'The lecture was so boring that I fell asleep.', '~Wykład był tak nudny, że zasnąłem.', '~Wykład był taki nudny, że zasnęłam.', '~Wykład był taki nudny, że zasnąłem.'],
      ['Obecność jest obowiązkowa.', 'Attendance is compulsory.', 'Attendance is mandatory.'],
    ]),
    L('Learning a language', [
      ['wymowa', 'pronunciation'],
      ['błąd', 'mistake', 'error'],
      ['słownik', 'dictionary'],
      ['tłumaczyć', 'to translate / to explain', 'to translate', 'to explain'],
      ['ćwiczenie', 'exercise'],
      ['płynnie', 'fluently'],
    ], [
      ['Popełniam dużo błędów, ale mówię.', 'I make many mistakes, but I speak.', 'I make a lot of mistakes, but I speak.', 'I make a lot of mistakes, but I am speaking.'],
      ['Polska wymowa jest trudna tylko na początku.', 'Polish pronunciation is difficult only at the beginning.', 'Polish pronunciation is only hard at the beginning.'],
      ['Czytanie pomaga zapamiętać słowa.', 'Reading helps you remember words.', 'Reading helps to remember words.'],
      ['Czy może pan mówić wolniej?', 'Can you speak more slowly?', 'Could you speak more slowly?', 'Can you speak slower?', 'Could you speak slower?', '=Czy pan może mówić wolniej?', '~Czy może pani mówić wolniej?', '~Czy możesz mówić wolniej?'],
      ['Po dwóch latach mówi już płynnie.', 'After two years she already speaks fluently.', 'After two years he already speaks fluently.'],
    ]),
  ], { title: 'Egzamin z polskiego', lines: [
    ['Egzaminator', 'Proszę opowiedzieć o swojej rodzinie.', 'Please tell me about your family.'],
    ['Lucas', 'Mam dwa brata i jeden siostrę.', 'I have two brother and one sisters.'],
    ['Egzaminator', 'Dwóch braci i jedną siostrę.', 'Two brothers and one sister.'],
    ['Lucas', 'Naprawdę? Pan też?', 'Really? You too?'],
    ['Egzaminator', 'Nie, poprawiam pana.', 'No, I am correcting you.'],
    ['Lucas', 'Przepraszam, jestem zdenerwowany.', 'Sorry, I am nervous.'],
    ['Egzaminator', 'Rozumiem. Proszę mówić dalej.', 'I understand. Please go on.'],
    ['Lucas', 'Moja siostra też zdaje dziś egzamin. Na lekarza.', 'My sister is taking an exam today too. To become a doctor.'],
    ['Egzaminator', 'To zdanie było bez błędu!', 'That sentence had no mistakes!'],
  ], q: [['What does Lucas get wrong?', ['The word endings', 'The time', 'His own name']], ['What does he misunderstand?', ['He thinks the examiner has the same family', 'He thinks he has failed', 'He thinks the exam is over']], ['What is his sister doing today?', ['Taking an exam', 'Visiting a doctor', 'Travelling']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>I would like to complain</h3>
    <p><b>Chciałbym złożyć reklamację</b> = I would like to make a complaint. <b>Zwrot</b> is a return, <b>reklamacja</b> is a complaint about a fault.</p>
    <h3>The passive with zostać</h3>
    <p><b>Paczka została wysłana</b> = the parcel was sent. <b>zostać</b> + a perfective participle describes one event; <b>być</b> describes a state: <b>Paczka jest otwarta.</b></p>
    <h3>Instead of</h3>
    <p><b>zamiast</b> + genitive: <b>Zamiast koszuli dostałem spodnie.</b></p>`, [
    L('Returning things', [
      ['zwrócić', 'to return (something)', 'to return', 'to give back'],
      ['paragon', 'receipt'],
      ['wymienić', 'to exchange', 'to replace'],
      ['uszkodzony', 'damaged'],
      ['gwarancja', 'guarantee', 'warranty'],
      ['dziura', 'hole'],
    ], [
      ['Chciałabym zwrócić ten sweter.', 'I would like to return this sweater.', 'I would like to return this jumper.', '~Chciałbym zwrócić ten sweter.', '~Chciałabym oddać ten sweter.', '~Chciałbym oddać ten sweter.'],
      ['Nie mam paragonu.', 'I do not have the receipt.', 'I do not have a receipt.'],
      ['Czy mogę wymienić go na większy?', 'Can I exchange it for a bigger one?', 'Can I exchange it for a larger one?', '~Mogę wymienić go na większy?'],
      ['W rękawie jest dziura.', 'There is a hole in the sleeve.', 'The sleeve has a hole in it.'],
      ['Gwarancja skończyła się wczoraj.', 'The guarantee ran out yesterday.', 'The warranty ended yesterday.', 'The warranty expired yesterday.', 'The guarantee expired yesterday.', 'The warranty ran out yesterday.', '=Gwarancja wczoraj się skończyła.', '=Wczoraj skończyła się gwarancja.'],
      ['Paczka była uszkodzona.', 'The parcel was damaged.', 'The package was damaged.'],
    ]),
    L('Making a complaint', [
      ['reklamacja', 'complaint (about a product)', 'complaint'],
      ['obsługa', 'service (staff)', 'service', 'staff'],
      ['kierownik', 'manager'],
      ['niezadowolony', 'dissatisfied', 'unhappy'],
      ['cierpliwość', 'patience'],
      ['obiecać', 'to promise'],
    ], [
      ['Chcę rozmawiać z kierownikiem.', 'I want to speak to the manager.', 'I want to talk to the manager.', 'I would like to speak to the manager.', 'I want to speak with the manager.'],
      ['Obsługa była bardzo niemiła.', 'The service was very unpleasant.', 'The staff were very unpleasant.', 'The staff was very unpleasant.'],
      ['Czekam na odpowiedź od miesiąca.', 'I have been waiting for an answer for a month.', 'I have been waiting for a reply for a month.', 'I have been waiting for a response for a month.', '=Od miesiąca czekam na odpowiedź.'],
      ['Obiecali mi zwrot pieniędzy.', 'They promised me a refund.'],
      ['Tracę cierpliwość.', 'I am losing my patience.', 'I am losing patience.'],
      ['Jestem niezadowolona z tej usługi.', 'I am dissatisfied with this service.', 'I am unhappy with this service.', 'I am not satisfied with this service.', 'I am not happy with this service.', '~Jestem niezadowolony z tej usługi.'],
    ]),
    L('Shopping online', [
      ['zamówić', 'to order'],
      ['zamówienie', 'order'],
      ['dostawa', 'delivery'],
      ['koszyk', 'basket', 'cart'],
      ['promocja', 'special offer', 'promotion', 'sale'],
      ['za darmo', 'for free', 'free'],
    ], [
      ['Zamówiłem książkę, a dostałem lampę.', 'I ordered a book and got a lamp.', 'I ordered a book but got a lamp.', '~Zamówiłam książkę, a dostałam lampę.'],
      ['Dostawa jest za darmo.', 'Delivery is free.', 'The delivery is free of charge.', '~Dostawa jest darmowa.', '~Dostawa jest bezpłatna.'],
      ['Zamówienie zostało wysłane wczoraj.', 'The order was sent yesterday.', 'The order was shipped yesterday.', '=Wczoraj zamówienie zostało wysłane.', '=Zamówienie wczoraj zostało wysłane.'],
      ['Mam w koszyku trzy rzeczy.', 'I have three things in my basket.', 'I have three things in my cart.', '=W koszyku mam trzy rzeczy.', '=Mam trzy rzeczy w koszyku.'],
      ['Zamiast koszuli przysłali mi spodnie.', 'Instead of a shirt they sent me trousers.', 'Instead of a shirt they sent me pants.', 'They sent me trousers instead of a shirt.', 'They sent me pants instead of a shirt.', '=Przysłali mi spodnie zamiast koszuli.'],
    ]),
  ], { title: 'Reklamacja', lines: [
    ['Klient', 'Chciałbym zareklamować ten parasol. Przecieka.', 'I would like to complain about this umbrella. It leaks.'],
    ['Sprzedawca', 'Kiedy go pan kupił?', 'When did you buy it?'],
    ['Klient', 'W zeszłym tygodniu. Użyłem go raz.', 'Last week. I used it once.'],
    ['Sprzedawca', 'W deszczu?', 'In the rain?'],
    ['Klient', 'Oczywiście, że w deszczu! To parasol!', 'Of course in the rain! It is an umbrella!'],
    ['Sprzedawca', 'Tu jest napisane: „parasol przeciwsłoneczny”.', 'It says here: “sun umbrella”.'],
    ['Klient', 'Kto w listopadzie sprzedaje parasole przeciwsłoneczne?', 'Who sells sun umbrellas in November?'],
    ['Sprzedawca', 'Dlatego była promocja.', 'That is why it was on offer.'],
  ], q: [['What is wrong with the umbrella?', ['It lets water through', 'It does not open', 'It is the wrong colour']], ['What kind of umbrella is it?', ['A sun umbrella', "A child's umbrella", 'A golf umbrella']], ['Why was it cheap?', ['Nobody needs it in November', 'It was damaged', 'It was old']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Each other</h3>
    <p><b>się</b> also means “each other”: <b>Znamy się od lat</b> = we have known each other for years. With a preposition use <b>siebie, sobą, sobie</b>: <b>Rozmawiamy ze sobą.</b></p>
    <h3>Let's</h3>
    <p>The “we” form alone makes a suggestion: <b>Chodźmy!</b> Let's go! <b>Zróbmy przerwę.</b> Let's take a break.</p>
    <h3>Let him: niech</h3>
    <p><b>Niech przyjdzie</b> = let him come. It is also the polite command: <b>Niech pani usiądzie</b> = please sit down.</p>`, [
    L('Invitations', [
      ['zaprosić', 'to invite'],
      ['impreza', 'party'],
      ['gość', 'guest'],
      ['umówić się', 'to arrange to meet', 'to make a date', 'to make an appointment'],
      ['spóźnić się', 'to be late'],
      ['zaproszenie', 'invitation'],
    ], [
      ['Zapraszam cię na kolację.', 'I am inviting you to dinner.', 'I invite you to dinner.', '~Zapraszam pana na kolację.', '~Zapraszam panią na kolację.'],
      ['Umówmy się na siódmą.', "Let's meet at seven.", 'Let us meet at seven.', 'Let us arrange to meet at seven.', '~Spotkajmy się o siódmej.'],
      ['Goście zostali do trzeciej w nocy.', 'The guests stayed until three in the morning.', 'The guests stayed until three at night.', 'The guests stayed until three a.m.'],
      ['Dziękuję za zaproszenie, ale nie mogę przyjść.', 'Thank you for the invitation, but I cannot come.', 'Thanks for the invitation, but I cannot come.', '~Dzięki za zaproszenie, ale nie mogę przyjść.'],
      ['Przyjdź, kiedy chcesz.', 'Come whenever you want.', 'Come when you want.', 'Come any time you like.', 'Come whenever you like.'],
    ]),
    L('Arguments and apologies', [
      ['kłócić się', 'to argue', 'to quarrel'],
      ['przeprosić', 'to apologise', 'to apologize'],
      ['wybaczyć', 'to forgive'],
      ['wina', 'fault / guilt', 'fault', 'guilt'],
      ['pogodzić się', 'to make up', 'to make peace'],
      ['obrazić się', 'to take offence', 'to be offended', 'to take offense'],
    ], [
      ['Kłócimy się o głupoty.', 'We argue about silly things.', 'We argue about nonsense.', 'We are arguing about silly things.', 'We argue about stupid things.', 'We quarrel about silly things.'],
      ['To nie moja wina.', 'It is not my fault.', 'This is not my fault.', '~To nie jest moja wina.'],
      ['Przepraszam, nie chciałem cię obrazić.', 'I am sorry, I did not want to offend you.', 'Sorry, I did not mean to offend you.', 'I am sorry, I did not mean to offend you.', 'Sorry, I did not want to offend you.', '~Przepraszam, nie chciałam cię obrazić.'],
      ['Nie rozmawiają ze sobą od roku.', 'They have not spoken to each other for a year.', 'They have not talked to each other for a year.', 'They have not been speaking to each other for a year.', '=Od roku nie rozmawiają ze sobą.', '=Od roku ze sobą nie rozmawiają.'],
      ['W końcu się pogodzili.', 'In the end they made up.', 'They finally made up.', 'They made up in the end.', 'They made up eventually.', '=Pogodzili się w końcu.'],
      ['Nigdy mu tego nie wybaczę.', 'I will never forgive him for that.', 'I will never forgive him for this.', '=Nigdy mu nie wybaczę tego.', '=Nigdy tego mu nie wybaczę.'],
    ]),
    L('Love', [
      ['miłość', 'love'],
      ['kochać', 'to love'],
      ['zakochać się', 'to fall in love'],
      ['związek', 'relationship'],
      ['ufać', 'to trust'],
      ['zazdrosny', 'jealous'],
    ], [
      ['Zakochałem się od pierwszego wejrzenia.', 'I fell in love at first sight.', 'It was love at first sight.', '~Zakochałam się od pierwszego wejrzenia.'],
      ['Kocham cię.', 'I love you.'],
      ['Są ze sobą od dziesięciu lat.', 'They have been together for ten years.', '=Od dziesięciu lat są ze sobą.', '~Są razem od dziesięciu lat.'],
      ['Ona mu nie ufa.', 'She does not trust him.'],
      ['Mój chłopak jest zazdrosny o mojego kota.', 'My boyfriend is jealous of my cat.'],
    ]),
  ], { title: 'Przeprosiny', lines: [
    ['Justyna', 'Przepraszam za wczoraj.', 'I am sorry about yesterday.'],
    ['Darek', 'To ja przepraszam. To była moja wina.', 'I am the one who is sorry. It was my fault.'],
    ['Justyna', 'Nie, moja. Nie powinnam była tego mówić.', 'No, mine. I should not have said that.'],
    ['Darek', 'Ale miałaś rację.', 'But you were right.'],
    ['Justyna', 'Nie, to ty miałeś rację!', 'No, you were right!'],
    ['Darek', 'Justyna, znowu się kłócimy.', 'Justyna, we are arguing again.'],
    ['Justyna', 'Wiem. Ale teraz jest milej.', 'I know. But it is nicer now.'],
  ], q: [['What are they doing at first?', ['Apologising to each other', 'Planning a trip', 'Saying goodbye']], ['What do they argue about now?', ['Whose fault it was', 'Who will cook', 'Who is older']], ['How does Justyna feel about this argument?', ['It is nicer', 'It is worse', 'It is boring']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>It is worth</h3>
    <p><b>warto</b> + infinitive = it is worth: <b>Warto zobaczyć tę wystawę.</b> The past is <b>warto było</b>.</p>
    <h3>About</h3>
    <p><b>o</b> + locative: <b>film o miłości, książka o wojnie</b>.</p>
    <h3>By whom</h3>
    <p>A book <b>by</b> someone is just the genitive: <b>wiersze Szymborskiej, film Wajdy</b>. In the passive use <b>przez</b>: <b>napisany przez Lema</b>.</p>`, [
    L('Film and theatre', [
      ['aktor', 'actor'],
      ['reżyser', 'director (film, theatre)', 'director'],
      ['scena', 'stage / scene', 'stage', 'scene'],
      ['widz', 'viewer', 'spectator'],
      ['sztuka', 'art / play', 'art', 'play'],
      ['rola', 'role', 'part'],
    ], [
      ['Kto gra główną rolę?', 'Who plays the main role?', 'Who is playing the lead role?', 'Who plays the lead?'],
      ['Sztuka trwała cztery godziny.', 'The play lasted four hours.'],
      ['Widzowie bili brawo na stojąco.', 'The audience gave a standing ovation.'],
      ['To film o samotności.', 'It is a film about loneliness.', 'It is a movie about loneliness.', 'This is a film about loneliness.', '~To jest film o samotności.'],
      ['Reżyser wyszedł na scenę.', 'The director came out on stage.', 'The director came onto the stage.'],
    ]),
    L('Books', [
      ['powieść', 'novel'],
      ['pisarz', 'writer'],
      ['wiersz', 'poem'],
      ['rozdział', 'chapter'],
      ['bohater', 'hero / main character', 'hero', 'character'],
      ['biblioteka', 'library'],
    ], [
      ['Ostatni rozdział jest najlepszy.', 'The last chapter is the best.', 'The final chapter is the best.', 'The last chapter is the best one.'],
      ['Lubię wiersze Szymborskiej.', "I like Szymborska's poems.", 'I like the poems of Szymborska.'],
      ['Główny bohater ginie na końcu.', 'The main character dies at the end.', 'The hero dies at the end.', 'The main character dies in the end.', '=Na końcu ginie główny bohater.', '=Główny bohater na końcu ginie.'],
      ['Oddaj książkę do biblioteki!', 'Take the book back to the library!', 'Return the book to the library!', 'Give the book back to the library!'],
      ['Olga Tokarczuk dostała Nagrodę Nobla.', 'Olga Tokarczuk won the Nobel Prize.', 'Olga Tokarczuk got the Nobel Prize.', 'Olga Tokarczuk received the Nobel Prize.'],
      ['Warto przeczytać tę powieść.', 'This novel is worth reading.', 'It is worth reading this novel.'],
    ]),
    L('Music and art', [
      ['wystawa', 'exhibition'],
      ['obraz', 'painting / picture', 'painting', 'picture'],
      ['piosenka', 'song'],
      ['koncert', 'concert'],
      ['śpiewać', 'to sing'],
      ['muzeum', 'museum'],
    ], [
      ['Śpiewam tylko pod prysznicem.', 'I only sing in the shower.', 'I sing only in the shower.', '=Tylko pod prysznicem śpiewam.'],
      ['W poniedziałki muzeum jest zamknięte.', 'The museum is closed on Mondays.', 'On Mondays the museum is closed.', 'The museum is not open on Mondays.', '=Muzeum jest zamknięte w poniedziałki.', '=Muzeum w poniedziałki jest zamknięte.'],
      ['Ten obraz został namalowany w Krakowie.', 'This picture was painted in Kraków.', 'This painting was painted in Kraków.'],
      ['Byliśmy na koncercie muzyki Chopina.', "We went to a concert of Chopin's music.", "We were at a concert of Chopin's music.", '~Byłyśmy na koncercie muzyki Chopina.'],
      ['Nie mogę zapomnieć tej piosenki.', 'I cannot forget this song.', 'I cannot forget that song.', 'I am not able to forget this song.'],
    ]),
  ], { title: 'W muzeum', lines: [
    ['Iza', 'Jak ci się podoba ten obraz?', 'How do you like this painting?'],
    ['Michał', 'Bardzo głęboki. Czuję w nim samotność.', 'Very deep. I feel loneliness in it.'],
    ['Iza', 'A ta linia?', 'And this line?'],
    ['Michał', 'To granica między życiem a śmiercią.', 'It is the border between life and death.'],
    ['Pracownik', 'Przepraszam państwa, muszę to zabrać.', 'Excuse me, I have to take this away.'],
    ['Michał', 'Dlaczego?', 'Why?'],
    ['Pracownik', 'To jest drabina. Zmieniamy żarówkę.', 'It is a ladder. We are changing a light bulb.'],
  ], q: [['What does Michał feel in the “painting”?', ['Loneliness', 'Joy', 'Anger']], ['What is it really?', ['A ladder', 'A sculpture', 'A window']], ['What is the worker doing?', ['Changing a light bulb', 'Hanging a picture', 'Selling tickets']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>You can, you may not</h3>
    <p><b>można</b> = one can, <b>nie wolno</b> = it is forbidden, <b>należy</b> = one should (formal): <b>Tu nie wolno parkować.</b></p>
    <h3>People do: się</h3>
    <p><b>Tutaj mówi się po polsku</b> = Polish is spoken here. <b>Nie robi się tego</b> = it is not done.</p>
    <h3>They did (no names)</h3>
    <p><b>-no, -to</b> forms say that somebody did it, without saying who: <b>Zbudowano most</b> = a bridge was built. <b>Zamknięto sklep</b> = the shop was closed down.</p>`, [
    L('Volunteering', [
      ['wolontariusz', 'volunteer'],
      ['potrzebować', 'to need'],
      ['zbierać', 'to collect', 'to gather'],
      ['schronisko', 'shelter / mountain hostel', 'shelter', 'hostel'],
      ['wspólny', 'common / shared', 'common', 'shared', 'joint'],
      ['starszy', 'older / elderly', 'older', 'elderly'],
    ], [
      ['Co miesiąc zbieramy jedzenie dla schroniska.', 'Every month we collect food for the shelter.', 'We collect food for the shelter every month.', '=Zbieramy co miesiąc jedzenie dla schroniska.'],
      ['Wolontariusze pomagają starszym ludziom.', 'Volunteers help elderly people.', 'The volunteers help elderly people.', 'Volunteers help older people.'],
      ['Potrzebujemy więcej rąk do pracy.', 'We need more hands.', 'We need more helping hands.', 'We need more people to help.'],
      ['Mamy wspólny cel.', 'We have a common goal.', 'We have a shared goal.'],
      ['Ona pomaga, nie oczekując niczego w zamian.', 'She helps without expecting anything in return.'],
    ]),
    L('Your town', [
      ['mieszkaniec', 'resident', 'inhabitant'],
      ['ratusz', 'town hall', 'city hall'],
      ['budynek', 'building'],
      ['burmistrz', 'mayor'],
      ['most', 'bridge'],
      ['plac', 'square'],
    ], [
      ['Zbudowano nowy most.', 'A new bridge was built.', 'A new bridge has been built.', 'They have built a new bridge.', 'They built a new bridge.'],
      ['Mieszkańcy chcą więcej zieleni.', 'The residents want more greenery.', 'Residents want more green space.'],
      ['Na placu stoi stary ratusz.', 'The old town hall stands on the square.', 'An old town hall stands in the square.', 'There is an old town hall on the square.', '=Stary ratusz stoi na placu.'],
      ['Burmistrz obiecał nowe ławki.', 'The mayor promised new benches.'],
      ['W tym budynku była kiedyś fabryka.', 'There used to be a factory in this building.', 'This building was once a factory.', 'There was once a factory in this building.', '=Kiedyś w tym budynku była fabryka.', '=W tym budynku kiedyś była fabryka.'],
    ]),
    L('Rules and laws', [
      ['prawo jazdy', 'driving licence', "driver's license"],
      ['mandat', 'fine (ticket)', 'fine', 'ticket'],
      ['zakaz', 'ban', 'prohibition'],
      ['przepisy', 'regulations / rules', 'regulations', 'rules'],
      ['kara', 'punishment / penalty', 'punishment', 'penalty'],
      ['pozwolenie', 'permit', 'permission'],
    ], [
      ['Tu nie wolno parkować.', 'You may not park here.', 'Parking is not allowed here.', 'You are not allowed to park here.', 'You cannot park here.', 'You must not park here.', '=Nie wolno tu parkować.', '~Tutaj nie wolno parkować.'],
      ['Dostałam mandat za prędkość.', 'I got a speeding ticket.', 'I got a fine for speeding.', 'I was fined for speeding.', '~Dostałem mandat za prędkość.'],
      ['Czy ma pan prawo jazdy?', 'Do you have a driving licence?', "Do you have a driver's license?", 'Have you got a driving licence?', '=Czy pan ma prawo jazdy?', '~Czy ma pani prawo jazdy?', '~Czy pani ma prawo jazdy?', '~Czy masz prawo jazdy?'],
      ['Potrzebne jest pozwolenie na budowę.', 'A building permit is needed.', 'You need a building permit.'],
      ['Przepisy zmieniają się co roku.', 'The regulations change every year.', 'The rules change every year.', '=Co roku zmieniają się przepisy.', '=Przepisy co roku się zmieniają.'],
      ['W Polsce nie pije się alkoholu na ulicy.', 'In Poland you do not drink alcohol in the street.', 'In Poland people do not drink alcohol in the street.'],
    ]),
  ], { title: 'Ławka', lines: [
    ['Pani Zofia', 'Panie burmistrzu, prosimy o ławkę od pięciu lat.', 'Mr Mayor, we have been asking for a bench for five years.'],
    ['Burmistrz', 'Potrzebne jest pozwolenie.', 'A permit is needed.'],
    ['Pani Zofia', 'Mamy pozwolenie.', 'We have a permit.'],
    ['Burmistrz', 'I projekt.', 'And a design.'],
    ['Pani Zofia', 'Mamy trzy.', 'We have three.'],
    ['Burmistrz', 'To czego państwu brakuje?', 'So what is missing?'],
    ['Pani Zofia', 'Ławki. Zmęczyłam się staniem.', 'The bench. I am tired of standing.'],
  ], q: [['How long have they been asking?', ['Five years', 'Five months', 'A year']], ['What do they already have?', ['A permit and designs', 'The bench', 'The money']], ['Why does Zofia want the bench?', ['She is tired of standing', 'She wants to sell it', 'It is for tourists']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>Numbers with nouns</h3>
    <p>Large numbers from five up take the genitive plural: <b>tysiąc złotych, pięć tysięcy złotych, milion ludzi</b>.</p>
    <h3>Can afford</h3>
    <p><b>stać mnie na</b> + accusative = I can afford: <b>Nie stać mnie na ten samochód.</b> The person is in the accusative.</p>
    <h3>To lend, to borrow</h3>
    <p><b>pożyczyć komuś</b> = to lend to someone, <b>pożyczyć od kogoś</b> = to borrow from someone.</p>`, [
    L('Saving', [
      ['oszczędzać', 'to save (money)', 'to save'],
      ['wydawać', 'to spend / to publish', 'to spend', 'to publish'],
      ['oszczędności', 'savings'],
      ['budżet', 'budget'],
      ['stać na', 'to afford', 'can afford'],
      ['zbędny', 'unnecessary'],
    ], [
      ['Oszczędzam na wakacje.', 'I am saving for a holiday.', 'I am saving up for a holiday.', 'I am saving for a vacation.', 'I am saving for the holidays.', 'I am saving up for the holidays.', 'I am saving up for a vacation.'],
      ['Nie stać nas na nowy samochód.', 'We cannot afford a new car.', 'We cannot afford to buy a new car.'],
      ['Wydaję za dużo na jedzenie.', 'I spend too much on food.'],
      ['Co miesiąc odkładam dwieście złotych.', 'Every month I put aside two hundred zlotys.', 'I put aside two hundred zlotys every month.', 'I save two hundred zlotys every month.', '=Odkładam co miesiąc dwieście złotych.'],
      ['Nasz budżet jest napięty.', 'Our budget is tight.'],
      ['Wydała wszystkie oszczędności na podróż.', 'She spent all her savings on the trip.', 'She spent all her savings on a trip.'],
    ]),
    L('Prices and income', [
      ['cena', 'price'],
      ['zniżka', 'discount', 'reduction'],
      ['podatek', 'tax'],
      ['zarabiać', 'to earn'],
      ['wzrosnąć', 'to rise', 'to grow'],
      ['opłata', 'fee', 'charge'],
    ], [
      ['Ceny znowu wzrosły.', 'Prices have gone up again.', 'Prices have risen again.', 'Prices rose again.', '=Znowu wzrosły ceny.', '~Ceny znów wzrosły.'],
      ['Studenci mają zniżkę.', 'Students get a discount.', 'Students have a discount.'],
      ['Ile zarabia nauczyciel?', 'How much does a teacher earn?', 'How much does a teacher make?'],
      ['Podatki płacimy do końca kwietnia.', 'We pay taxes by the end of April.', 'Taxes are due by the end of April.', 'We pay our taxes by the end of April.'],
      ['Za parkowanie jest dodatkowa opłata.', 'There is an extra charge for parking.', 'There is an additional fee for parking.', 'There is an additional charge for parking.', 'There is an extra fee for parking.', '=Jest dodatkowa opłata za parkowanie.'],
    ]),
    L('Lending and paying', [
      ['pożyczyć', 'to lend / to borrow', 'to lend', 'to borrow'],
      ['oddać', 'to give back / to give away', 'to give back', 'to give away'],
      ['dług', 'debt'],
      ['kredyt', 'loan (from a bank)', 'loan', 'credit'],
      ['rata', 'instalment', 'installment'],
      ['rachunki', 'bills'],
    ], [
      ['Pożycz mi sto złotych.', 'Lend me a hundred zlotys.', 'Lend me one hundred zlotys.'],
      ['Oddam ci w piątek.', 'I will pay you back on Friday.', 'I will give it back to you on Friday.', 'I will return it to you on Friday.', '=W piątek ci oddam.'],
      ['Mamy kredyt na trzydzieści lat.', 'We have a thirty-year mortgage.', 'We have a thirty-year loan.', 'We have a loan for thirty years.'],
      ['Kupił telewizor na raty.', 'He bought a television in instalments.', 'He bought a TV in installments.', 'He bought a TV on instalments.'],
      ['Wreszcie spłaciłem długi.', 'I have finally paid off my debts.', 'I finally paid off my debts.', '=Spłaciłem wreszcie długi.', '~Wreszcie spłaciłam długi.', '~W końcu spłaciłem długi.', '~W końcu spłaciłam długi.'],
      ['Kto płaci rachunki?', 'Who pays the bills?', 'Who is paying the bills?'],
    ]),
  ], { title: 'Pożyczka', lines: [
    ['Rafał', 'Pożyczysz mi pięćdziesiąt złotych?', 'Will you lend me fifty zlotys?'],
    ['Dorota', 'A oddałeś mi poprzednie pięćdziesiąt?', 'And did you give me back the previous fifty?'],
    ['Rafał', 'Nie, ale jeśli mi pożyczysz sto, od razu oddam ci pięćdziesiąt.', 'No, but if you lend me a hundred, I will give you back fifty at once.'],
    ['Dorota', 'Czyli będziesz mi winien…', 'So you will owe me…'],
    ['Rafał', 'Tylko sto. Jak uczciwy człowiek.', 'Only a hundred. Like an honest man.'],
    ['Dorota', 'Powinieneś pracować w banku.', 'You should work in a bank.'],
    ['Rafał', 'Pracowałem. Dlatego nie mam pieniędzy.', 'I did. That is why I have no money.'],
  ], q: [['How much does Rafał want at first?', ['Fifty zlotys', 'A hundred zlotys', 'Five zlotys']], ['Did he pay back the last loan?', ['No', 'Yes', 'Only half']], ['Where did he use to work?', ['In a bank', 'In a shop', 'At a school']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>Would</h3>
    <p>The endings are movable: <b>zrobiłbym, zrobiłabym, zrobiłbyś, zrobiłby, zrobilibyśmy</b>. After <b>gdy</b> they join it: <b>gdybym, gdybyś, gdyby</b>.</p>
    <h3>I want you to</h3>
    <p>To want somebody else to do something takes <b>żeby</b> + past form: <b>Chcę, żebyś przyszedł</b> = I want you to come.</p>
    <h3>Wishes</h3>
    <p><b>Życzę ci szczęścia</b> = I wish you luck. The thing wished is in the genitive: <b>zdrowia, miłości, pieniędzy</b>.</p>`, [
    L('Wishes', [
      ['marzenie', 'dream (wish)', 'dream'],
      ['życzenie', 'wish'],
      ['szczęście', 'happiness / luck', 'happiness', 'luck'],
      ['mieć nadzieję', 'to hope'],
      ['spełnić się', 'to come true'],
      ['żałować', 'to regret'],
    ], [
      ['Mam nadzieję, że będzie słońce.', 'I hope it will be sunny.', 'I hope there will be sun.', 'I hope that it will be sunny.'],
      ['Moje marzenie się spełniło.', 'My dream came true.', 'My dream has come true.', '=Spełniło się moje marzenie.'],
      ['Życzę ci dużo szczęścia.', 'I wish you a lot of happiness.', 'I wish you lots of luck.', 'I wish you much happiness.', 'I wish you a lot of luck.', 'I wish you all the best of luck.'],
      ['Niczego nie żałuję.', 'I regret nothing.', 'I do not regret anything.'],
      ['Pomyśl życzenie!', 'Make a wish!'],
    ]),
    L('What would you do?', [
      ['wygrać', 'to win'],
      ['loteria', 'lottery'],
      ['nagle', 'suddenly'],
      ['milion', 'million'],
      ['rzucić', 'to throw / to quit', 'to throw', 'to quit'],
      ['odważny', 'brave', 'courageous'],
    ], [
      ['Co byś zrobił, gdybyś wygrał milion?', 'What would you do if you won a million?', '~Co byś zrobiła, gdybyś wygrała milion?', '~Co zrobiłbyś, gdybyś wygrał milion?', '~Co zrobiłabyś, gdybyś wygrała milion?'],
      ['Rzuciłabym pracę i pojechała do Japonii.', 'I would quit my job and go to Japan.', 'I would leave my job and go to Japan.', '~Rzuciłbym pracę i pojechał do Japonii.'],
      ['Gdybym był odważniejszy, powiedziałbym jej prawdę.', 'If I were braver, I would tell her the truth.', 'If I was braver, I would tell her the truth.', '~Gdybym była odważniejsza, powiedziałabym jej prawdę.'],
      ['Na twoim miejscu bym poczekała.', 'In your place I would wait.', 'If I were you, I would wait.', 'If I were in your place, I would wait.', '~Na twoim miejscu bym poczekał.', '~Na twoim miejscu poczekałabym.', '~Na twoim miejscu poczekałbym.'],
      ['Gdyby nie deszcz, poszlibyśmy na spacer.', 'If it were not for the rain, we would go for a walk.', 'If it was not for the rain, we would go for a walk.', '~Gdyby nie deszcz, poszłybyśmy na spacer.'],
    ]),
    L('The future', [
      ['cel', 'goal / aim', 'goal', 'aim'],
      ['osiągnąć', 'to achieve', 'to reach'],
      ['decyzja', 'decision'],
      ['szansa', 'chance', 'opportunity'],
      ['zostać', 'to become / to stay', 'to become', 'to stay'],
      ['postanowienie', 'resolution / decision to do something', 'resolution'],
    ], [
      ['Chcę, żebyś była szczęśliwa.', 'I want you to be happy.', '~Chcę, żebyś był szczęśliwy.'],
      ['Kim chcesz zostać?', 'What do you want to be?', 'What do you want to become?'],
      ['Osiągnęła swój cel.', 'She achieved her goal.', 'She has achieved her goal.', 'She reached her goal.'],
      ['Podjęliśmy trudną decyzję.', 'We made a difficult decision.', 'We made a hard decision.', 'We have made a difficult decision.', '~Podjęłyśmy trudną decyzję.'],
      ['Druga szansa zdarza się rzadko.', 'A second chance rarely comes.', 'A second chance rarely happens.', 'Second chances are rare.', 'You rarely get a second chance.', '=Druga szansa rzadko się zdarza.'],
    ]),
  ], { title: 'Gdybym wygrał', lines: [
    ['Zbyszek', 'Gdybym wygrał na loterii, kupiłbym jacht.', 'If I won the lottery, I would buy a yacht.'],
    ['Krystyna', 'Przecież boisz się wody.', 'But you are afraid of water.'],
    ['Zbyszek', 'Stałby w ogrodzie.', 'It would stand in the garden.'],
    ['Krystyna', 'Nie mamy ogrodu.', 'We do not have a garden.'],
    ['Zbyszek', 'Kupiłbym ogród.', 'I would buy a garden.'],
    ['Krystyna', 'A kupiłeś los?', 'And have you bought a ticket?'],
    ['Zbyszek', 'Nie. Szkoda pieniędzy.', 'No. It is a waste of money.'],
  ], q: [['What would Zbyszek buy?', ['A yacht', 'A car', 'A plane']], ['What is he afraid of?', ['Water', 'Heights', 'Dogs']], ["Why won't he win?", ['He has not bought a ticket', 'He lost the ticket', 'He always has bad luck']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>Reported speech</h3>
    <p>Polish keeps the tense of the original words: <b>Powiedział, że jest chory</b> = he said that he was ill (he said “I am ill”).</p>
    <h3>Told to</h3>
    <p>A reported command uses <b>żeby</b>: <b>Powiedziała, żebym poczekał</b> = she told me to wait.</p>
    <h3>While and when</h3>
    <p><b>Kiedy spałem, zadzwonił telefon</b>: the long background is imperfective, the event is perfective.</p>`, [
    L('Accidents', [
      ['złamać', 'to break (a bone, a rule)', 'to break'],
      ['upaść', 'to fall', 'to fall down'],
      ['karetka', 'ambulance'],
      ['ranny', 'injured', 'wounded'],
      ['pożar', 'fire (disaster)', 'fire'],
      ['ratować', 'to rescue', 'to save'],
    ], [
      ['Złamał rękę na nartach.', 'He broke his arm skiing.', 'He broke his arm while skiing.', 'He broke his hand while skiing.'],
      ['Upadłam na lodzie.', 'I fell on the ice.', 'I slipped on the ice.', '~Upadłem na lodzie.'],
      ['Karetka przyjechała po pięciu minutach.', 'The ambulance came after five minutes.', 'The ambulance arrived after five minutes.', 'The ambulance came five minutes later.', 'The ambulance arrived in five minutes.', '=Po pięciu minutach przyjechała karetka.'],
      ['Na szczęście nikt nie był ranny.', 'Fortunately nobody was hurt.', 'Luckily no one was injured.', 'Fortunately nobody was injured.', 'Luckily nobody was hurt.', 'Fortunately no one was hurt.', 'Fortunately no one was injured.', 'Luckily no one was hurt.', 'Luckily nobody was injured.', '=Nikt na szczęście nie był ranny.'],
      ['Strażacy uratowali kota z pożaru.', 'The firefighters rescued a cat from the fire.', 'The firefighters saved a cat from the fire.'],
    ]),
    L('Surprises', [
      ['niespodzianka', 'surprise'],
      ['zdziwiony', 'surprised', 'astonished'],
      ['dziwny', 'strange', 'odd', 'weird'],
      ['zniknąć', 'to disappear', 'to vanish'],
      ['okazać się', 'to turn out'],
      ['niesamowity', 'incredible', 'amazing'],
    ], [
      ['Kiedy wróciłem, drzwi były otwarte.', 'When I came back, the door was open.', 'When I got back, the door was open.', 'When I returned, the door was open.', '~Kiedy wróciłam, drzwi były otwarte.', '~Gdy wróciłem, drzwi były otwarte.', '~Gdy wróciłam, drzwi były otwarte.'],
      ['Okazało się, że to był wiatr.', 'It turned out that it was the wind.', 'It turned out to be the wind.', 'It turned out that this was the wind.'],
      ['Mój portfel zniknął.', 'My wallet disappeared.', 'My wallet has disappeared.', 'My wallet has vanished.', 'My wallet is gone.', '=Zniknął mój portfel.'],
      ['Usłyszeliśmy dziwny dźwięk.', 'We heard a strange sound.', 'We heard a strange noise.', '~Usłyszałyśmy dziwny dźwięk.'],
      ['Byłam zdziwiona, że mnie pamiętasz.', 'I was surprised that you remembered me.', 'I was surprised that you remember me.', '~Byłem zdziwiony, że mnie pamiętasz.'],
    ]),
    L('What people said', [
      ['powiedzieć', 'to say / to tell (once)', 'to say', 'to tell'],
      ['zapytać', 'to ask'],
      ['odpowiedzieć', 'to answer', 'to reply'],
      ['plotka', 'rumour / gossip', 'rumour', 'gossip', 'rumor'],
      ['tajemnica', 'secret', 'mystery'],
      ['kłamać', 'to lie'],
    ], [
      ['Powiedział, że jest chory.', 'He said that he was ill.', 'He said he was sick.', 'He said he was ill.'],
      ['Zapytała mnie, gdzie mieszkam.', 'She asked me where I lived.', 'She asked me where I live.', '~Spytała mnie, gdzie mieszkam.'],
      ['Mama powiedziała, żebym na nią poczekał.', 'Mum told me to wait for her.', 'My mum told me to wait for her.', 'Mom told me to wait for her.', '~Mama powiedziała, żebym na nią poczekała.'],
      ['Nie mów nikomu, to tajemnica.', 'Do not tell anyone, it is a secret.', "Don't tell anyone, it is a secret.", 'Do not tell anybody, it is a secret.', '~Nie mów nikomu, to sekret.'],
      ['Wiedziałam, że kłamiesz.', 'I knew that you were lying.', 'I knew you were lying.', '~Wiedziałem, że kłamiesz.'],
    ]),
  ], { title: 'Włamanie', lines: [
    ['Sąsiadka', 'W nocy słyszałam hałas w pana mieszkaniu.', 'Last night I heard a noise in your flat.'],
    ['Leon', 'Mnie nie było. Co pani zrobiła?', 'I was not in. What did you do?'],
    ['Sąsiadka', 'Zadzwoniłam na policję.', 'I called the police.'],
    ['Leon', 'I kogo znaleźli?', 'And who did they find?'],
    ['Sąsiadka', 'Pana kota. Oglądał telewizję.', 'Your cat. He was watching television.'],
    ['Leon', 'To niemożliwe. Pilot był w szufladzie.', 'That is impossible. The remote control was in the drawer.'],
    ['Sąsiadka', 'Policjant też tak powiedział. Napisał to w raporcie.', 'The policeman said so too. He wrote it in the report.'],
  ], q: [['What did the neighbour hear?', ['A noise in the flat', 'A scream', 'Music in the street']], ['Who was in the flat?', ['The cat', 'A burglar', 'Leon']], ['What does Leon find strange?', ['The remote was in the drawer', 'The door was open', 'The cat was gone']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>You had better</h3>
    <p><b>Lepiej</b> + verb: <b>Lepiej zostań w domu</b> = you had better stay at home. <b>Radzę ci …</b> = I advise you to …</p>
    <h3>Negative commands</h3>
    <p>“Do not” takes the imperfective: <b>Zrób to!</b> Do it! <b>Nie rób tego!</b> Do not do it! <b>Kup → Nie kupuj.</b></p>
    <h3>However, although</h3>
    <p><b>jednak</b> = however, <b>chociaż</b> = although: <b>Chociaż padało, poszliśmy.</b></p>`, [
    L('Giving advice', [
      ['rada', 'advice / council', 'advice', 'council', 'piece of advice'],
      ['spróbować', 'to try'],
      ['lepiej', 'better / had better', 'better', 'had better'],
      ['martwić się', 'to worry'],
      ['poczekać', 'to wait (a while)', 'to wait'],
      ['słuszny', 'right / fair', 'right', 'fair', 'correct'],
    ], [
      ['Nie martw się, wszystko będzie dobrze.', 'Do not worry, everything will be fine.', "Don't worry, everything will be all right.", 'Do not worry, everything will be all right.', 'Do not worry, everything will be OK.', 'Do not worry, it will all be fine.', 'Do not worry, everything is going to be fine.'],
      ['Lepiej zostań w domu.', 'You had better stay at home.', 'It is better to stay at home.', 'Better stay at home.', 'You should stay at home instead.', '=Zostań lepiej w domu.'],
      ['Spróbuj jeszcze raz.', 'Try again.', 'Try once more.', 'Try one more time.', 'Have another try.', '=Jeszcze raz spróbuj.'],
      ['Dam ci dobrą radę.', 'I will give you some good advice.', 'I will give you good advice.'],
      ['Nie kupuj tego, to strata pieniędzy.', 'Do not buy it, it is a waste of money.', "Don't buy it, it is a waste of money.", 'Do not buy that, it is a waste of money.', 'Do not buy this, it is a waste of money.', '=Tego nie kupuj, to strata pieniędzy.'],
    ]),
    L('Stress and problems', [
      ['problem', 'problem'],
      ['poradzić sobie', 'to manage', 'to cope'],
      ['stres', 'stress'],
      ['spokój', 'calm / peace', 'calm', 'peace'],
      ['wsparcie', 'support'],
      ['przesadzać', 'to exaggerate / to overdo it', 'to exaggerate', 'to overdo it'],
    ], [
      ['Poradzisz sobie, jestem pewna.', 'You will manage, I am sure.', 'You will cope, I am sure.', 'You will be fine, I am sure.', '=Jestem pewna, poradzisz sobie.', '~Poradzisz sobie, jestem pewien.', '~Dasz radę, jestem pewna.', '~Dasz radę, jestem pewien.'],
      ['Potrzebuję trochę spokoju.', 'I need a little peace.', 'I need some peace.', 'I need some peace and quiet.'],
      ['Rozmowa z przyjacielem pomaga na stres.', 'Talking to a friend helps with stress.'],
      ['Nie przesadzaj, to tylko deszcz.', 'Do not exaggerate, it is only rain.', "Don't exaggerate, it is only rain.", 'Do not exaggerate, it is just rain.'],
      ['Chociaż miała problemy, nigdy nie narzekała.', 'Although she had problems, she never complained.'],
    ]),
    L('Recommendations', [
      ['polecić', 'to recommend'],
      ['warto', 'it is worth'],
      ['unikać', 'to avoid'],
      ['rozczarowany', 'disappointed'],
      ['koniecznie', 'definitely / without fail', 'definitely', 'without fail', 'absolutely'],
      ['wyjątkowy', 'exceptional', 'unique', 'special'],
    ], [
      ['Czy możesz polecić dobrą restaurację?', 'Can you recommend a good restaurant?', 'Could you recommend a good restaurant?', '~Możesz polecić dobrą restaurację?', '~Czy może pan polecić dobrą restaurację?', '~Czy może pani polecić dobrą restaurację?'],
      ['Koniecznie spróbujcie żurku!', 'You must try żurek!', 'You absolutely must try żurek!', 'You definitely must try żurek!', 'Be sure to try żurek!', 'Make sure you try żurek!'],
      ['Unikaj centrum w weekendy.', 'Avoid the centre at weekends.', 'Avoid the center on weekends.', 'Avoid the city centre at weekends.', 'Avoid the city center on weekends.', '=W weekendy unikaj centrum.'],
      ['Byliśmy trochę rozczarowani.', 'We were a little disappointed.', 'We were a bit disappointed.', '~Byłyśmy trochę rozczarowane.'],
      ['Warto przyjść wcześniej.', 'It is worth coming earlier.', 'It is worth coming early.'],
    ]),
  ], { title: 'Dobra rada', lines: [
    ['Hubert', 'Nie mogę spać. Co mi radzisz?', 'I cannot sleep. What do you advise me?'],
    ['Alina', 'Nie pij kawy po południu.', 'Do not drink coffee in the afternoon.'],
    ['Hubert', 'Nie piję.', 'I do not.'],
    ['Alina', 'Nie patrz w telefon przed snem.', 'Do not look at your phone before sleep.'],
    ['Hubert', 'Nie patrzę.', 'I do not.'],
    ['Alina', 'To może weź nudną książkę.', 'Then maybe take a boring book.'],
    ['Hubert', 'Mam nawet twoją. Czytam ją od tygodnia.', 'I even have yours. I have been reading it for a week.'],
    ['Alina', 'I co?', 'And?'],
    ['Hubert', 'Śpię jak dziecko.', 'I sleep like a baby.'],
  ], q: [["What is Hubert's problem?", ['He cannot sleep', 'He drinks too much coffee', 'He has lost his phone']], ['Who wrote the boring book?', ['Alina', 'Hubert', 'A doctor']], ['Does the book help?', ['Yes, he sleeps like a baby', 'No, not at all', 'He has not read it']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'balkonem': 'balcony', 'płaci': '(he, she) pays', 'dziesiątego': 'tenth', 'zgadza': 'agrees', 'psy': 'dogs', 'umeblowane': 'furnished',
  'wynosi': 'comes to', 'tysiące': 'thousands', 'parterze': 'ground floor', 'potrzebuję': '(I) need', 'windy': 'lift', 'dach': 'roof',
  'przecieka': '(it) leaks', 'robi': '(he, she) does / makes', 'straszny': 'terrible', 'suficie': 'ceiling', 'mokra': 'wet', 'plama': 'stain',
  'spakowaliśmy': '(we) packed', 'czterdzieści': 'forty', 'pudeł': 'boxes', 'przyjadą': '(they) will come', 'dopiero': 'only / not until',
  'piątek': 'Friday', 'spokojna': 'quiet', 'musimy': '(we) must', 'kuchnię': 'kitchen', 'gdybym': 'if I (would)', 'miał': 'had',
  'kupiłbym': '(I) would buy (man)', 'oto': 'here is', 'salon': 'living room', 'myślałem': '(I) thought (man)', 'szafa': 'wardrobe',
  'przytulny': 'cosy', 'łatwo': 'easily', 'sprzątać': 'to clean', 'okno': 'window', 'niego': 'it / him', 'widzę': '(I) see', 'ścianę': 'wall',
  'ścianą': 'wall', 'zdałam': '(I) passed (woman)', 'jazdy': 'driving', 'wiem': '(I) know', 'zdałem': '(I) passed (man)', 'ulubionym': 'favourite',
  'przedmiotem': 'subject', 'historia': 'history', 'uczniowie': 'pupils', 'boją': '(they) are afraid', 'nauczyciela': 'teacher', 'dostał': '(he) got',
  'złą': 'bad', 'ocenę': 'mark', 'matematyki': 'maths', 'zapisałem': '(I) signed up (man)', 'gotowania': 'cooking', 'odbywają': '(they) take place',
  'jakim': 'what', 'poziomie': 'level', 'zasnęłam': '(I) fell asleep (woman)', 'obecność': 'attendance', 'obowiązkowa': 'compulsory',
  'popełniam': '(I) make (mistakes)', 'błędów': 'mistakes', 'trudna': 'difficult', 'początku': 'beginning', 'czytanie': 'reading', 'pomaga': 'helps',
  'zapamiętać': 'to remember', 'słowa': 'words', 'może': 'can / maybe', 'wolniej': 'more slowly', 'latach': 'years',
  'opowiedzieć': 'to tell (a story)', 'swojej': "one's own", 'rodzinie': 'family', 'braci': 'brothers', 'jedną': 'one', 'poprawiam': '(I) correct',
  'dalej': 'further / on', 'zdaje': 'is taking (an exam)', 'lekarza': 'doctor', 'zdanie': 'sentence', 'bez': 'without', 'błędu': 'mistake',
  'paragonu': 'receipt', 'rękawie': 'sleeve', 'skończyła': 'ended', 'uszkodzona': 'damaged', 'kierownikiem': 'manager', 'niemiła': 'unpleasant',
  'czekam': '(I) wait', 'odpowiedź': 'answer', 'miesiąca': 'month', 'obiecali': '(they) promised', 'zwrot': 'return / refund',
  'tracę': '(I) am losing', 'niezadowolona': 'dissatisfied', 'usługi': 'service', 'zamówiłem': '(I) ordered (man)', 'lampę': 'lamp',
  'darmo': 'free (za darmo = for free)', 'zostało': 'was (passive)', 'został': 'was (passive)', 'wysłane': 'sent', 'koszyku': 'basket',
  'rzeczy': 'things', 'zamiast': 'instead of', 'koszuli': 'shirt', 'przysłali': '(they) sent', 'zareklamować': 'to complain about (a product)',
  'kupił': '(he) bought', 'używałem': '(I) used (man)', 'raz': 'once / time', 'napisane': 'written', 'przeciwsłoneczny': 'sun (adj.)',
  'przeciwsłoneczne': 'sun (adj.)', 'listopadzie': 'November', 'sprzedaje': '(he, she) sells', 'parasole': 'umbrellas', 'zapraszam': '(I) invite',
  'kolację': 'dinner (evening)', 'umówmy': "let's arrange to meet", 'siódmą': "seventh / seven o'clock", 'goście': 'guests',
  'zostali': '(they) stayed', 'przyjdź': 'come!', 'kłócimy': '(we) argue', 'głupoty': 'silly things', 'chciałem': '(I) wanted (man)',
  'obrazić': 'to offend', 'rozmawiają': '(they) talk', 'ze': 'with', 'sobą': 'each other / oneself', 'sobie': 'each other / oneself',
  'końcu': 'end (w końcu = in the end)', 'pogodzili': '(they) made up', 'mu': 'him / to him', 'wybaczę': '(I) will forgive',
  'zakochałem': '(I) fell in love (man)', 'pierwszego': 'first', 'wejrzenia': 'glance', 'kocham': '(I) love', 'dziesięciu': 'ten',
  'ufa': '(he, she) trusts', 'powinnam': '(I) should (woman)', 'miałaś': '(you) had (woman)', 'miałeś': '(you) had (man)', 'justyna': 'Justyna (name)',
  'milej': 'nicer', 'gra': '(he, she) plays', 'główną': 'main', 'główny': 'main', 'rolę': 'role', 'trwała': 'lasted', 'widzowie': 'the audience',
  'bili': '(they) beat (bili brawo = applauded)', 'brawo': 'bravo', 'stojąco': 'standing (na stojąco = standing up)', 'samotności': 'loneliness',
  'samotność': 'loneliness', 'wyszedł': 'came out', 'scenę': 'stage', 'ostatni': 'last', 'wiersze': 'poems', 'szymborskiej': 'Szymborska (poet)',
  'ginie': 'dies / perishes', 'oddaj': 'give back', 'biblioteki': 'library', 'olga': 'Olga (name)', 'tokarczuk': 'Tokarczuk (writer)',
  'dostała': '(she) got', 'nagrodę': 'prize', 'nobla': 'Nobel', 'przeczytać': 'to read (to the end)', 'śpiewam': '(I) sing', 'prysznicem': 'shower',
  'poniedziałki': 'Mondays', 'zamknięte': 'closed', 'namalowany': 'painted', 'koncercie': 'concert', 'chopina': 'Chopin (composer)',
  'zapomnieć': 'to forget', 'piosenki': 'song', 'podoba': 'pleases (podoba mi się = I like it)', 'głęboki': 'deep', 'czuję': '(I) feel',
  'nim': 'it / him', 'linia': 'line', 'między': 'between', 'życiem': 'life', 'śmiercią': 'death', 'państwa': 'you (ladies and gentlemen)',
  'państwu': 'you (ladies and gentlemen)', 'zabrać': 'to take away', 'drabina': 'ladder', 'zmieniamy': '(we) change', 'żarówkę': 'light bulb',
  'zbieramy': '(we) collect', 'jedzenie': 'food', 'schroniska': 'shelter', 'wolontariusze': 'volunteers', 'starszym': 'elderly', 'ludziom': 'people',
  'potrzebujemy': '(we) need', 'rąk': 'hands', 'oczekując': 'expecting', 'niczego': 'nothing', 'zamian': 'exchange (w zamian = in return)',
  'zbudowano': 'was built', 'mieszkańcy': 'residents', 'chcą': '(they) want', 'zieleni': 'greenery', 'placu': 'square', 'obiecał': '(he) promised',
  'nowe': 'new', 'ławki': 'benches / bench', 'budynku': 'building', 'fabryka': 'factory', 'parkować': 'to park', 'dostałam': '(I) got (woman)',
  'prędkość': 'speed', 'potrzebne': 'needed', 'budowę': 'building work', 'zmieniają': '(they) change', 'alkoholu': 'alcohol', 'burmistrzu': 'mayor',
  'prosimy': '(we) ask', 'ławkę': 'bench', 'pięciu': 'five', 'projekt': 'design', 'zmęczyłam': '(I) got tired (woman)', 'staniem': 'standing',
  'oszczędzam': '(I) save', 'nas': 'us', 'wydaję': '(I) spend', 'odkładam': '(I) put aside', 'nasz': 'our', 'napięty': 'tight',
  'wydała': '(she) spent', 'ceny': 'prices', 'wzrosły': '(they) rose', 'studenci': 'students', 'mają': '(they) have', 'zniżkę': 'discount',
  'zarabia': '(he, she) earns', 'podatki': 'taxes', 'płacimy': '(we) pay', 'końca': 'end', 'kwietnia': 'April', 'parkowanie': 'parking',
  'dodatkowa': 'additional', 'pożycz': 'lend', 'oddam': '(I) will give back', 'trzydzieści': 'thirty', 'telewizor': 'television set',
  'raty': 'instalments', 'wreszcie': 'finally', 'spłaciłem': '(I) paid off (man)', 'pożyczysz': '(you) will lend', 'oddałeś': '(you) gave back (man)',
  'poprzednie': 'previous', 'razu': 'time (od razu = at once)', 'czyli': 'that is / so', 'winien': 'owing (winien = owes)', 'uczciwy': 'honest',
  'człowiek': 'human being / man', 'banku': 'bank', 'pracowałem': '(I) worked (man)', 'nadzieję': 'hope', 'spełniło': 'came true',
  'życzę': '(I) wish (someone something)', 'szczęścia': 'luck / happiness', 'żałuję': '(I) regret', 'pomyśl': 'think of', 'byś': '(you) would',
  'gdybyś': 'if you', 'wygrał': '(he) won', 'rzuciłabym': '(I) would quit (woman)', 'pojechała': '(she) went', 'japonii': 'Japan',
  'odważniejszy': 'braver', 'powiedziałbym': '(I) would say (man)', 'prawdę': 'truth', 'twoim': 'your', 'twoją': 'your', 'miejscu': 'place',
  'bym': '(I) would', 'poczekała': 'waited (woman)', 'gdyby': 'if (it were)', 'poszlibyśmy': '(we) would go', 'żebyś': 'that you / so that you',
  'szczęśliwa': 'happy', 'kim': 'who / what', 'osiągnęła': '(she) achieved', 'podjęliśmy': '(we) took (a decision)', 'trudną': 'difficult',
  'decyzję': 'decision', 'druga': 'second', 'zdarza': 'happens', 'rzadko': 'rarely', 'loterii': 'lottery', 'jacht': 'yacht',
  'przecież': 'but / after all', 'boisz': '(you) are afraid', 'stałby': 'would stand', 'ogrodzie': 'garden', 'ogrodu': 'garden',
  'kupiłeś': '(you) bought (man)', 'los': 'lottery ticket / fate', 'szkoda': 'pity / waste', 'złamał': '(he) broke', 'rękę': 'arm / hand',
  'nartach': 'skis', 'upadłam': '(I) fell (woman)', 'lodzie': 'ice', 'przyjechała': '(she, it) arrived', 'minutach': 'minutes', 'nikt': 'nobody',
  'strażacy': 'firefighters', 'uratowali': '(they) rescued', 'pożaru': 'fire', 'wróciłem': '(I) came back (man)', 'drzwi': 'door',
  'były': '(they) were', 'otwarte': 'open', 'okazało': 'it turned out', 'portfel': 'wallet', 'zniknął': 'disappeared', 'usłyszeliśmy': '(we) heard',
  'zdziwiona': 'surprised', 'pamiętasz': '(you) remember', 'powiedział': '(he) said', 'zapytała': '(she) asked', 'mama': 'Mum',
  'powiedziała': '(she) said', 'żebym': 'that I / so that I', 'poczekał': 'waited', 'mów': 'say / speak', 'nikomu': 'nobody',
  'wiedziałam': '(I) knew (woman)', 'kłamiesz': '(you) lie', 'słyszałam': '(I) heard (woman)', 'zrobiła': '(she) did',
  'zadzwoniłam': '(I) called (woman)', 'policję': 'police', 'kogo': 'whom', 'znaleźli': '(they) found', 'oglądał': '(he) watched',
  'niemożliwe': 'impossible', 'pilot': 'remote control', 'szufladzie': 'drawer', 'policjant': 'policeman', 'napisał': '(he) wrote',
  'raporcie': 'report', 'martw': '(do not) worry', 'zostań': 'stay', 'spróbuj': 'try', 'dam': '(I) will give', 'dobrą': 'good', 'radę': 'advice',
  'kupuj': '(do not) buy', 'strata': 'loss / waste', 'poradzisz': '(you) will manage', 'pewna': 'sure', 'spokoju': 'peace', 'przyjacielem': 'friend',
  'przesadzaj': '(do not) exaggerate', 'chociaż': 'although', 'miała': '(she) had', 'problemy': 'problems', 'narzekała': '(she) complained',
  'możesz': '(you) can', 'restaurację': 'restaurant', 'spróbujcie': 'try (to several people)', 'żurku': 'żurek (sour rye soup)', 'unikaj': 'avoid',
  'centrum': 'centre', 'weekendy': 'weekends', 'rozczarowani': 'disappointed', 'wcześniej': 'earlier', 'radzisz': '(you) advise',
  'pij': '(do not) drink', 'południu': 'noon (po południu = in the afternoon)', 'patrz': '(do not) look', 'snem': 'sleep', 'patrzę': '(I) look',
  'nudną': 'boring', 'nawet': 'even', 'ją': 'her / it', 'śpię': '(I) sleep', 'użyłem': '(I) used (man)',
});
})();
