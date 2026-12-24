// OpenLingo: Polish course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as pl.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.pl;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts</h3>
    <p><b>Boli mnie głowa</b> = my head hurts (“the head hurts me”). For several things: <b>Bolą mnie nogi.</b></p>
    <h3>Should</h3>
    <p><b>Powinienem</b> (man) or <b>powinnam</b> (woman) = I should. <b>Powinien pan odpoczywać</b> = you should rest.</p>
    <h3>I must, I may</h3>
    <p><b>Muszę</b> = I must, <b>mogę</b> = I can or may, <b>nie wolno</b> = it is not allowed. All take the infinitive.</p>`, [
    L('The body', [
      ['głowa', 'head'],
      ['ręka', 'hand / arm', 'hand', 'arm'],
      ['noga', 'leg / foot', 'leg', 'foot'],
      ['plecy', 'back'],
      ['brzuch', 'stomach', 'belly'],
      ['ząb', 'tooth'],
      ['boleć', 'to hurt'],
    ], [
      ['Boli mnie głowa.', 'My head hurts.', 'I have a headache.', '=Głowa mnie boli.', 'My head is hurting.'],
      ['Bolą mnie nogi.', 'My legs hurt.', 'My feet hurt.', 'My legs ache.', 'My feet ache.', 'My legs are hurting.', '=Nogi mnie bolą.'],
      ['Mam zimne ręce.', 'My hands are cold.', 'I have cold hands.'],
      ['On ma szerokie plecy.', 'He has a broad back.'],
      ['Czy boli cię brzuch?', 'Does your stomach hurt?', 'Do you have a stomach ache?', 'Does your belly hurt?', 'Do you have a tummy ache?', '~Boli cię brzuch?', '~Czy brzuch cię boli?'],
      ['Muszę iść do dentysty.', 'I have to go to the dentist.', 'I must go to the dentist.', 'I need to go to the dentist.', '~Muszę pójść do dentysty.'],
    ]),
    L('At the doctor', [
      ['chory', 'ill / sick', 'ill', 'sick'],
      ['gorączka', 'fever', 'temperature'],
      ['kaszel', 'cough'],
      ['lekarstwo', 'medicine'],
      ['recepta', 'prescription'],
      ['przychodnia', 'clinic', 'health centre'],
      ['powinien', '(he) should', 'should'],
    ], [
      ['Jestem chory i mam gorączkę.', 'I am ill and I have a fever.', 'I am sick and I have a fever.', 'I am ill and I have a temperature.', 'I am ill and have a fever.', 'I am sick and have a fever.', '~Jestem chora i mam gorączkę.'],
      ['Od kiedy pan kaszle?', 'How long have you been coughing?', 'Since when have you been coughing?', '~Od kiedy pani kaszle?', '~Od kiedy kaszlesz?', '~Jak długo pan kaszle?', '~Jak długo pani kaszle?'],
      ['Proszę brać to lekarstwo trzy razy dziennie.', 'Please take this medicine three times a day.', 'Take this medicine three times a day.', '=Proszę to lekarstwo brać trzy razy dziennie.', '~Proszę brać ten lek trzy razy dziennie.'],
      ['Powinna pani odpoczywać.', 'You should rest.', 'You ought to rest.', '=Pani powinna odpoczywać.', '~Powinien pan odpoczywać.', '~Powinnaś odpoczywać.', '~Powinieneś odpoczywać.'],
      ['Dostałem receptę na antybiotyk.', 'I got a prescription for an antibiotic.', 'I was given a prescription for an antibiotic.', '~Dostałam receptę na antybiotyk.'],
      ['Jestem uczulony na orzechy.', 'I am allergic to nuts.', 'I have a nut allergy.', '~Jestem uczulona na orzechy.', '~Mam alergię na orzechy.'],
    ]),
    L('Staying healthy', [
      ['zdrowy', 'healthy'],
      ['ćwiczyć', 'to exercise', 'to practise'],
      ['palić', 'to smoke / to burn', 'to smoke', 'to burn'],
      ['sen', 'sleep / dream', 'sleep', 'dream'],
      ['warzywa', 'vegetables'],
      ['ruch', 'movement / traffic', 'movement', 'exercise', 'traffic'],
      ['odpoczywać', 'to rest'],
    ], [
      ['Codziennie jem warzywa.', 'I eat vegetables every day.', 'Every day I eat vegetables.', '=Jem codziennie warzywa.', '=Jem warzywa codziennie.', '~Jem warzywa każdego dnia.'],
      ['Mój ojciec już nie pali.', 'My father no longer smokes.', 'My father does not smoke any more.', 'My father does not smoke anymore.', 'My dad no longer smokes.'],
      ['Sen jest bardzo ważny.', 'Sleep is very important.'],
      ['Ćwiczę dwa razy w tygodniu.', 'I exercise twice a week.', 'I work out twice a week.', 'I train twice a week.', '=Dwa razy w tygodniu ćwiczę.'],
      ['Powinieneś pić więcej wody.', 'You should drink more water.', 'You ought to drink more water.', '~Powinnaś pić więcej wody.'],
      ['Ruch to zdrowie.', 'Exercise is health.', 'Movement is health.'],
    ]),
  ], { title: 'U lekarza', lines: [
    ['Lekarka', 'Dzień dobry. Co panu dolega?', 'Good morning. What is the matter?'],
    ['Pacjent', 'Boli mnie wszystko: głowa, plecy, nogi…', 'Everything hurts: my head, my back, my legs…'],
    ['Lekarka', 'Od kiedy?', 'Since when?'],
    ['Pacjent', 'Od niedzieli. Przebiegłem maraton.', 'Since Sunday. I ran a marathon.'],
    ['Lekarka', 'Maraton! A ile pan ćwiczył?', 'A marathon! And how much did you train?'],
    ['Pacjent', 'Ćwiczyłem? Oglądałem maratony w telewizji.', 'Train? I watched marathons on television.'],
    ['Lekarka', 'Nie potrzebuje pan lekarstwa. Potrzebuje pan kanapy.', 'You do not need medicine. You need a sofa.'],
  ], q: [['What hurts?', ['Everything', 'Only his head', 'His tooth']], ['What did he do on Sunday?', ['He ran a marathon', 'He watched television', 'He slept']], ['What does the doctor prescribe?', ['A sofa', 'Medicine', 'More exercise']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Going and arriving</h3>
    <p>Prefixes change the verb: <b>jechać</b> (go), <b>przyjechać</b> (arrive), <b>wyjechać</b> (leave), <b>pojechać</b> (set off). On foot: <b>iść, przyjść, wyjść, pójść</b>.</p>
    <h3>Often or now</h3>
    <p><b>Idę do kina</b> = I am on my way now. <b>Chodzę do kina</b> = I go regularly. By vehicle: <b>jadę</b> now, <b>jeżdżę</b> regularly.</p>
    <h3>From … to</h3>
    <p><b>z Warszawy do Krakowa</b> = from Warsaw to Kraków. Both take the genitive.</p>`, [
    L('At the station', [
      ['peron', 'platform'],
      ['odjazd', 'departure'],
      ['przyjazd', 'arrival'],
      ['opóźniony', 'delayed'],
      ['przesiadka', 'change (of trains)', 'change', 'connection'],
      ['miejsce', 'place / seat', 'place', 'seat'],
    ], [
      ['Z którego peronu odjeżdża pociąg do Gdańska?', 'Which platform does the train to Gdańsk leave from?', 'From which platform does the train to Gdańsk leave?', 'What platform does the train to Gdańsk leave from?', 'What platform does the train to Gdańsk depart from?', 'Which platform does the train to Gdańsk depart from?'],
      ['Pociąg jest opóźniony o godzinę.', 'The train is an hour late.', 'The train is delayed by an hour.', 'The train is one hour late.', 'The train is one hour delayed.', '~Pociąg ma godzinę opóźnienia.'],
      ['Czy to miejsce jest zajęte?', 'Is this seat taken?', 'Is this place taken?'],
      ['Poproszę bilet w obie strony.', 'A return ticket, please.', 'A round-trip ticket, please.', '~Poproszę bilet powrotny.'],
      ['Mam przesiadkę w Poznaniu.', 'I have a change in Poznań.', 'I change trains in Poznań.', 'I have a connection in Poznań.', 'I have to change in Poznań.', 'I change in Poznań.', '=W Poznaniu mam przesiadkę.'],
      ['O której przyjeżdża autobus?', 'What time does the bus arrive?', 'When does the bus arrive?', 'When is the bus arriving?', 'What time is the bus arriving?'],
    ]),
    L('At the hotel', [
      ['recepcja', 'reception', 'front desk'],
      ['klucz', 'key'],
      ['piętro', 'floor (storey)', 'floor', 'storey'],
      ['noc', 'night'],
      ['pokój dwuosobowy', 'double room'],
      ['ręcznik', 'towel'],
      ['rezerwacja', 'booking', 'reservation'],
    ], [
      ['Mam rezerwację na dwie noce.', 'I have a booking for two nights.', 'I have a reservation for two nights.'],
      ['Czy śniadanie jest wliczone w cenę?', 'Is breakfast included?', 'Is breakfast included in the price?', 'Is breakfast included in the cost?', '~Czy śniadanie jest w cenie?'],
      ['Pokój jest na trzecim piętrze.', 'The room is on the third floor.'],
      ['Zgubiłam klucz do pokoju.', 'I lost the room key.', 'I have lost my room key.', 'I lost my room key.', 'I have lost the room key.', '~Zgubiłem klucz do pokoju.'],
      ['W łazience nie ma ręczników.', 'There are no towels in the bathroom.'],
      ['Czy jest wolny pokój dwuosobowy?', 'Is there a double room available?', 'Is there a free double room?', 'Do you have a double room available?', '~Czy jest wolny pokój dla dwóch osób?'],
    ]),
    L('Planning a trip', [
      ['zwiedzać', 'to visit (sights) / to tour', 'to visit', 'to tour', 'to go sightseeing'],
      ['zabytek', 'historic building', 'monument'],
      ['zamek', 'castle'],
      ['plaża', 'beach'],
      ['mapa', 'map'],
      ['granica', 'border'],
      ['za granicą', 'abroad'],
    ], [
      ['Chcemy zwiedzić zamek w Malborku.', 'We want to visit the castle in Malbork.'],
      ['Byłeś kiedyś za granicą?', 'Have you ever been abroad?', 'Have you ever been to a foreign country?', '~Byłaś kiedyś za granicą?', '~Czy byłeś kiedyś za granicą?', '~Czy byłaś kiedyś za granicą?'],
      ['W Krakowie jest dużo zabytków.', 'There are many historic buildings in Kraków.', 'There are a lot of historic buildings in Kraków.', 'There are many monuments in Kraków.', 'There are many historic monuments in Kraków.', 'There are lots of historic buildings in Kraków.', '=Dużo zabytków jest w Krakowie.', '~W Krakowie jest wiele zabytków.'],
      ['Leżeliśmy cały dzień na plaży.', 'We lay on the beach all day.', 'We spent all day lying on the beach.', 'We lay on the beach the whole day.', '=Cały dzień leżeliśmy na plaży.', '=Leżeliśmy na plaży cały dzień.', '~Leżałyśmy cały dzień na plaży.', '~Cały dzień leżałyśmy na plaży.'],
      ['Nie zapomnij paszportu!', 'Do not forget your passport!', 'Do not forget the passport!'],
      ['Jeżdżę w góry każdej zimy.', 'I go to the mountains every winter.', 'Every winter I go to the mountains.', '=Każdej zimy jeżdżę w góry.', '~Co zimę jeżdżę w góry.'],
    ]),
  ], { title: 'W hotelu', lines: [
    ['Gość', 'Dzień dobry. Mam rezerwację na nazwisko Nowak.', 'Good afternoon. I have a booking under the name Nowak.'],
    ['Recepcja', 'Mamy dzisiaj sześciu panów Nowaków.', 'We have six Mr Nowaks today.'],
    ['Gość', 'Jan Nowak.', 'Jan Nowak.'],
    ['Recepcja', 'Trzech.', 'Three.'],
    ['Gość', 'Z Poznania.', 'From Poznań.'],
    ['Recepcja', 'Dwóch. Czy ma pan żółtą walizkę?', 'Two. Do you have a yellow suitcase?'],
    ['Gość', 'Tak. Skąd pani wie?', 'Yes. How do you know?'],
    ['Recepcja', 'Ten drugi Jan Nowak poszedł z nią do pokoju.', 'The other Jan Nowak has gone up to his room with it.'],
  ], q: [["What is the guest's surname?", ['Nowak', 'Poznań', 'Malbork']], ['How many Jan Nowaks from Poznań are there?', ['Two', 'Three', 'Six']], ['Where is his suitcase?', ['With the other Jan Nowak', 'At the station', 'In the taxi']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Jobs in the instrumental</h3>
    <p><b>Jestem inżynierem. Chcę zostać lekarką.</b> “To be” and “to become” both take the instrumental: <b>-em</b> for men, <b>-ą</b> for women.</p>
    <h3>Have you done it yet?</h3>
    <p><b>już</b> = already, <b>jeszcze nie</b> = not yet. With a finished action use the perfective: <b>Już napisałam raport.</b></p>
    <h3>With whom?</h3>
    <p><b>z</b> + instrumental: <b>z szefem, z koleżanką, z klientami</b>.</p>`, [
    L('At work', [
      ['szef', 'boss'],
      ['firma', 'company', 'firm'],
      ['spotkanie', 'meeting'],
      ['komputer', 'computer'],
      ['zajęty', 'busy / taken', 'busy', 'taken', 'occupied'],
      ['raport', 'report'],
    ], [
      ['Mam spotkanie z szefem.', 'I have a meeting with the boss.', 'I have a meeting with my boss.'],
      ['Firma ma trzydziestu pracowników.', 'The company has thirty employees.', 'The company employs thirty people.', 'The firm has thirty employees.'],
      ['Jestem teraz zajęta.', 'I am busy now.', 'I am busy right now.', '=Teraz jestem zajęta.', '~Jestem teraz zajęty.', '~Teraz jestem zajęty.'],
      ['Czy napisałeś już raport?', 'Have you written the report yet?', 'Did you write the report yet?', 'Have you already written the report?', '=Czy już napisałeś raport?', '~Czy napisałaś już raport?', '~Czy już napisałaś raport?', '~Napisałeś już raport?', '~Napisałaś już raport?'],
      ['Mój komputer nie działa.', 'My computer is not working.', 'My computer does not work.', 'My computer is broken.'],
      ['Pracujemy w tym samym biurze.', 'We work in the same office.'],
    ]),
    L('Finding a job', [
      ['szukać', 'to look for'],
      ['doświadczenie', 'experience'],
      ['rozmowa', 'conversation / interview', 'conversation', 'interview', 'talk'],
      ['ogłoszenie', 'advert', 'ad', 'announcement'],
      ['umowa', 'contract', 'agreement'],
      ['pensja', 'salary', 'pay'],
    ], [
      ['Szukam pracy.', 'I am looking for a job.', 'I am looking for work.'],
      ['Jutro mam rozmowę o pracę.', 'I have a job interview tomorrow.', 'Tomorrow I have a job interview.', 'Tomorrow I have an interview for a job.', '=Mam jutro rozmowę o pracę.'],
      ['Czy ma pani doświadczenie?', 'Do you have experience?', 'Do you have any experience?', 'Have you got any experience?', '=Czy pani ma doświadczenie?', '~Czy ma pan doświadczenie?', '~Czy pan ma doświadczenie?', '~Czy masz doświadczenie?'],
      ['Znalazłem ogłoszenie w internecie.', 'I found the advert on the internet.', 'I found an ad on the internet.', 'I found the advert online.', 'I found an advert on the internet.', 'I found the ad online.', 'I found an ad online.', '=W internecie znalazłem ogłoszenie.', '~Znalazłam ogłoszenie w internecie.'],
      ['Pensja jest niska, ale praca ciekawa.', 'The salary is low, but the work is interesting.', 'The pay is low, but the job is interesting.', 'The salary is low, but the job is interesting.'],
      ['Podpisałam umowę na rok.', 'I signed a contract for a year.', 'I signed a one-year contract.', '~Podpisałem umowę na rok.'],
    ]),
    L('A working day', [
      ['zaczynać', 'to start / to begin', 'to start', 'to begin'],
      ['kończyć', 'to finish / to end', 'to finish', 'to end'],
      ['przerwa', 'break'],
      ['zmęczony', 'tired'],
      ['urlop', 'leave (from work)', 'leave', 'holiday', 'vacation'],
      ['pomagać', 'to help'],
    ], [
      ['Zaczynam pracę o ósmej.', 'I start work at eight.', 'I begin work at eight.', 'I start working at eight.', '=O ósmej zaczynam pracę.'],
      ['O której kończysz?', 'What time do you finish?', 'When do you finish?', 'When are you finishing?', 'What time are you finishing?', '~O której pan kończy?', '~O której pani kończy?'],
      ['Mamy pół godziny przerwy.', 'We have a half-hour break.', "We have half an hour's break.", 'We have a thirty-minute break.'],
      ['Po pracy jestem zmęczony.', 'After work I am tired.', 'I am tired after work.', '=Jestem zmęczony po pracy.', '~Po pracy jestem zmęczona.', '~Jestem zmęczona po pracy.'],
      ['W lipcu biorę urlop.', 'I am taking leave in July.', 'In July I am taking leave.', 'I am taking a holiday in July.', 'I am taking a vacation in July.', 'In July I am taking a holiday.', 'In July I am taking a vacation.', '=Biorę urlop w lipcu.'],
      ['Koledzy zawsze mi pomagają.', 'My colleagues always help me.', 'My co-workers always help me.', 'My coworkers always help me.', '=Koledzy mi zawsze pomagają.', '=Zawsze pomagają mi koledzy.'],
    ]),
  ], { title: 'Pierwszy dzień', lines: [
    ['Szefowa', 'Witamy w firmie! To jest pana biurko.', 'Welcome to the company! This is your desk.'],
    ['Igor', 'Dziękuję. A gdzie jest komputer?', 'Thank you. And where is the computer?'],
    ['Szefowa', 'Jutro będzie.', 'It will be here tomorrow.'],
    ['Igor', 'A telefon?', 'And the telephone?'],
    ['Szefowa', 'W przyszłym tygodniu.', 'Next week.'],
    ['Igor', 'To co mam dzisiaj robić?', 'So what should I do today?'],
    ['Szefowa', 'Widzi pan ten ekspres do kawy? On działa.', 'Do you see that coffee machine? It works.'],
  ], q: [["What is Igor's problem?", ['He has no computer or phone', 'He is late', 'He has no desk']], ['When will the computer come?', ['Tomorrow', 'Next week', 'Next month']], ['What does work?', ['The coffee machine', 'The telephone', 'The lift']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Could you …?</h3>
    <p><b>Czy mógłby pan …?</b> (to a man) and <b>Czy mogłaby pani …?</b> (to a woman) are the polite way to ask.</p>
    <h3>To someone: the dative</h3>
    <p><b>Daj mi</b> = give me, <b>pomóż mu</b> = help him, <b>powiedz jej</b> = tell her. Nouns: <b>bratu, siostrze</b>; many men take <b>-owi</b>: <b>Markowi</b>.</p>
    <h3>You need to</h3>
    <p><b>trzeba</b> + infinitive = one needs to: <b>Trzeba wypełnić formularz.</b></p>`, [
    L('At the bank', [
      ['konto', 'account'],
      ['karta', 'card'],
      ['gotówka', 'cash'],
      ['bankomat', 'cash machine', 'ATM'],
      ['otworzyć', 'to open'],
      ['hasło', 'password'],
      ['podpis', 'signature'],
    ], [
      ['Chciałabym otworzyć konto.', 'I would like to open an account.', 'I would like to open a bank account.', '~Chciałbym otworzyć konto.', '~Chciałabym założyć konto.', '~Chciałbym założyć konto.'],
      ['Gdzie jest najbliższy bankomat?', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the closest ATM?', 'Where is the closest cash machine?', 'Where is the nearest cashpoint?'],
      ['Bankomat zjadł moją kartę.', 'The cash machine ate my card.', 'The ATM ate my card.', 'The cash machine swallowed my card.', 'The ATM swallowed my card.'],
      ['Czy mogę zapłacić gotówką?', 'Can I pay in cash?', 'Can I pay cash?', 'May I pay in cash?', 'Can I pay with cash?', '~Czy można zapłacić gotówką?', '~Mogę zapłacić gotówką?'],
      ['Zapomniałem hasła.', 'I forgot the password.', 'I have forgotten the password.', 'I forgot my password.', 'I have forgotten my password.', '~Zapomniałam hasła.'],
      ['Tutaj potrzebny jest pański podpis.', 'Your signature is needed here.', 'We need your signature here.', '=Tutaj jest potrzebny pański podpis.', '~Tutaj potrzebny jest pani podpis.', '~Tu potrzebny jest pański podpis.'],
    ]),
    L('At the post office', [
      ['poczta', 'post office / mail', 'post office', 'mail', 'post'],
      ['list polecony', 'registered letter'],
      ['paczka', 'parcel', 'package'],
      ['znaczek', 'stamp'],
      ['adres', 'address'],
      ['wysłać', 'to send'],
    ], [
      ['Chcę wysłać paczkę do Londynu.', 'I want to send a parcel to London.', 'I want to send a package to London.', 'I want to post a parcel to London.'],
      ['Ile kosztuje znaczek do Anglii?', 'How much is a stamp to England?', 'How much does a stamp to England cost?', 'How much is a stamp for England?', 'How much does a stamp for England cost?'],
      ['Na paczce nie ma adresu.', 'There is no address on the parcel.', 'There is no address on the package.', 'The parcel has no address on it.', '=Nie ma adresu na paczce.'],
      ['Proszę wypełnić ten formularz.', 'Please fill in this form.', 'Fill in this form, please.', 'Please fill out this form.', 'Please complete this form.', '=Ten formularz proszę wypełnić.'],
      ['Kolejka na poczcie jest bardzo długa.', 'The queue at the post office is very long.', 'The line at the post office is very long.'],
      ['Daj mi swój nowy adres.', 'Give me your new address.'],
    ]),
    L('Repairs', [
      ['naprawić', 'to repair', 'to fix'],
      ['zepsuty', 'broken (not working)', 'broken', 'out of order'],
      ['pralka', 'washing machine'],
      ['lodówka', 'fridge', 'refrigerator'],
      ['światło', 'light'],
      ['hydraulik', 'plumber'],
      ['winda', 'lift', 'elevator'],
    ], [
      ['Pralka jest zepsuta.', 'The washing machine is broken.'],
      ['Czy mógłby pan naprawić kran?', 'Could you repair the tap?', 'Could you fix the tap?', 'Could you fix the faucet?', 'Could you mend the tap?', '=Czy pan mógłby naprawić kran?', '~Czy może pan naprawić kran?', '~Czy mógłbyś naprawić kran?'],
      ['Winda znowu nie działa.', 'The lift is out of order again.', 'The lift is not working again.', 'The elevator is not working again.', 'The lift is broken again.', 'The elevator is out of order again.', 'The elevator is broken again.', '=Znowu nie działa winda.', '=Znowu winda nie działa.'],
      ['Zadzwoń po hydraulika!', 'Call a plumber!', 'Call the plumber!'],
      ['Trzeba kupić nową lodówkę.', 'We need to buy a new fridge.', 'You need to buy a new fridge.', 'We have to buy a new fridge.', 'You have to buy a new fridge.'],
      ['W kuchni nie ma światła.', 'There is no light in the kitchen.', '=Nie ma światła w kuchni.'],
    ]),
  ], { title: 'Hydraulik', lines: [
    ['Pani Halina', 'Dzień dobry, kran cieknie od tygodnia.', 'Good morning, the tap has been dripping for a week.'],
    ['Hydraulik', 'Zobaczymy… O nie.', "Let's see… Oh no."],
    ['Pani Halina', 'Co się stało?', 'What happened?'],
    ['Hydraulik', 'Kto to ostatnio naprawiał?', 'Who repaired this last time?'],
    ['Pani Halina', 'Mój mąż.', 'My husband.'],
    ['Hydraulik', 'A czym? Gumą do żucia?', 'And with what? Chewing gum?'],
    ['Pani Halina', 'Miętową. Mówił, że jest najlepsza.', 'Mint. He said it was the best.'],
  ], q: [['How long has the tap been dripping?', ['A week', 'A day', 'A month']], ['Who repaired it last time?', ['Her husband', 'The plumber', 'Her son']], ['What did he use?', ['Chewing gum', 'Tape', 'A new pipe']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>How much?</h3>
    <p>Quantities take the genitive: <b>kilogram ziemniaków, szklanka mąki, trochę soli, pół litra mleka</b>.</p>
    <h3>Recipe commands</h3>
    <p>Take the short form: <b>pokrój</b> (cut), <b>dodaj</b> (add), <b>wymieszaj</b> (mix), <b>gotuj</b> (cook). To several people add <b>-cie</b>: <b>dodajcie</b>.</p>
    <h3>Until</h3>
    <p><b>aż</b> = until: <b>Gotuj, aż ziemniaki będą miękkie.</b></p>`, [
    L('At the market', [
      ['ziemniak', 'potato'],
      ['cebula', 'onion'],
      ['pomidor', 'tomato'],
      ['ogórek', 'cucumber'],
      ['truskawka', 'strawberry'],
      ['świeży', 'fresh'],
      ['kapusta', 'cabbage'],
    ], [
      ['Poproszę kilogram ziemniaków.', 'A kilo of potatoes, please.', 'A kilogram of potatoes, please.'],
      ['Czy te truskawki są świeże?', 'Are these strawberries fresh?'],
      ['Pomidory są teraz tanie.', 'Tomatoes are cheap now.', 'Tomatoes are cheap right now.', '=Teraz pomidory są tanie.'],
      ['Nie lubię cebuli.', 'I do not like onion.', 'I do not like onions.', 'I dislike onions.'],
      ['Kupiłam kapustę i ogórki.', 'I bought cabbage and cucumbers.', 'I bought a cabbage and cucumbers.', '~Kupiłem kapustę i ogórki.'],
      ['Na targu wszystko jest świeższe.', 'Everything is fresher at the market.', 'At the market everything is fresher.', '=Wszystko jest świeższe na targu.'],
    ]),
    L('A recipe', [
      ['mąka', 'flour'],
      ['cukier', 'sugar'],
      ['sól', 'salt'],
      ['masło', 'butter'],
      ['dodać', 'to add'],
      ['pokroić', 'to cut up', 'to cut', 'to slice', 'to chop'],
      ['mieszać', 'to mix / to stir', 'to mix', 'to stir'],
    ], [
      ['Dodaj dwie szklanki mąki.', 'Add two glasses of flour.', 'Add two cups of flour.'],
      ['Pokrój cebulę i czosnek.', 'Cut up the onion and garlic.', 'Chop the onion and garlic.', 'Cut the onion and garlic.'],
      ['W zupie brakuje soli.', 'The soup needs salt.', 'There is not enough salt in the soup.', 'The soup lacks salt.', 'The soup is missing salt.', '=W zupie soli brakuje.', '=Brakuje soli w zupie.'],
      ['Mieszaj powoli.', 'Stir slowly.', 'Mix slowly.', '=Powoli mieszaj.'],
      ['Gotuj ziemniaki dwadzieścia minut.', 'Boil the potatoes for twenty minutes.', 'Cook the potatoes for twenty minutes.'],
      ['Zapomniałam o cukrze!', 'I forgot about the sugar!', 'I forgot the sugar!', '~Zapomniałem o cukrze!'],
    ]),
    L('In the kitchen', [
      ['gotować', 'to cook / to boil', 'to cook', 'to boil'],
      ['piec', 'to bake'],
      ['nóż', 'knife'],
      ['widelec', 'fork'],
      ['łyżka', 'spoon'],
      ['talerz', 'plate'],
      ['garnek', 'pot', 'saucepan'],
    ], [
      ['Moja babcia piecze najlepszy sernik.', 'My grandmother bakes the best cheesecake.'],
      ['Brakuje jednego widelca.', 'One fork is missing.', 'There is one fork missing.', 'A fork is missing.', 'We are one fork short.', '=Jednego widelca brakuje.'],
      ['Ten nóż jest ostry.', 'This knife is sharp.'],
      ['Kto umyje talerze?', 'Who will wash the plates?', 'Who is going to wash the plates?', 'Who will do the dishes?', 'Who will wash the dishes?', '~Kto pozmywa talerze?'],
      ['Garnek jest gorący, uważaj!', 'The pot is hot, be careful!', 'The pot is hot, watch out!', '~Uważaj, garnek jest gorący!'],
      ['Umiesz gotować?', 'Can you cook?', 'Do you know how to cook?', '~Czy umiesz gotować?', '~Potrafisz gotować?'],
    ]),
  ], { title: 'Przepis babci', lines: [
    ['Wnuczka', 'Babciu, ile mąki dać do pierogów?', 'Grandma, how much flour do I put in the pierogi?'],
    ['Babcia', 'Tyle, ile trzeba.', 'As much as you need.'],
    ['Wnuczka', 'A ile wody?', 'And how much water?'],
    ['Babcia', 'Trochę. Ale nie za dużo.', 'A little. But not too much.'],
    ['Wnuczka', 'A jak długo gotować?', 'And how long do I cook them?'],
    ['Babcia', 'Aż będą gotowe.', 'Until they are ready.'],
    ['Wnuczka', 'Babciu, to nie jest przepis!', 'Grandma, that is not a recipe!'],
    ['Babcia', 'To nie jest przepis. To jest sześćdziesiąt lat praktyki.', 'It is not a recipe. It is sixty years of practice.'],
  ], q: [['What are they making?', ['Pierogi', 'Bread', 'Cheesecake']], ["What is the problem with Grandma's recipe?", ['It has no exact amounts', 'It is too long', 'It is in English']], ['How long has Grandma been making them?', ['Sixty years', 'Six years', 'Sixteen years']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>How are you feeling?</h3>
    <p><b>Czuję się dobrze / źle</b> = I feel well / bad. <b>Jest mi smutno</b> = I feel sad, <b>jest mi zimno</b> = I am cold: a feeling comes to you, in the dative.</p>
    <h3>I think that</h3>
    <p><b>Myślę, że …</b> and <b>uważam, że …</b> = I think that. Polish always puts a comma before <b>że</b>.</p>
    <h3>Because and so</h3>
    <p><b>bo</b> and <b>ponieważ</b> = because (<b>bo</b> is everyday). <b>więc</b> and <b>dlatego</b> = so, that is why.</p>`, [
    L('Emotions', [
      ['szczęśliwy', 'happy'],
      ['smutny', 'sad'],
      ['zły', 'angry / bad', 'angry', 'bad', 'cross'],
      ['bać się', 'to be afraid'],
      ['płakać', 'to cry'],
      ['śmiać się', 'to laugh'],
      ['zdenerwowany', 'nervous / upset', 'nervous', 'upset'],
    ], [
      ['Dlaczego jesteś smutna?', 'Why are you sad?', '~Dlaczego jesteś smutny?', '~Czemu jesteś smutna?', '~Czemu jesteś smutny?'],
      ['Ona boi się pająków.', 'She is afraid of spiders.', 'She is scared of spiders.', '=Ona się boi pająków.'],
      ['Dziecko płacze, bo jest głodne.', 'The child is crying because he is hungry.', 'The child is crying because it is hungry.', 'The baby is crying because it is hungry.', 'The child is crying because she is hungry.', 'The baby is crying because he is hungry.', 'The baby is crying because she is hungry.'],
      ['Jestem na ciebie zły.', 'I am angry with you.', 'I am angry at you.', 'I am mad at you.', '=Jestem zły na ciebie.', '~Jestem na ciebie zła.', '~Jestem zła na ciebie.'],
      ['Śmialiśmy się cały wieczór.', 'We laughed all evening.', 'We laughed the whole evening.', 'We were laughing all evening.', '=Cały wieczór się śmialiśmy.', '=Cały wieczór śmialiśmy się.', '~Śmiałyśmy się cały wieczór.'],
      ['Przed egzaminem byłam zdenerwowana.', 'I was nervous before the exam.', 'Before the exam I was nervous.', '=Byłam zdenerwowana przed egzaminem.', '~Przed egzaminem byłem zdenerwowany.', '~Byłem zdenerwowany przed egzaminem.'],
    ]),
    L('Opinions', [
      ['myśleć', 'to think'],
      ['uważać', 'to consider / to be careful', 'to consider', 'to be careful', 'to believe'],
      ['nudny', 'boring'],
      ['ciekawy', 'interesting / curious', 'interesting', 'curious'],
      ['racja', 'right (mieć rację = to be right)', 'right', 'reason'],
      ['zgadzać się', 'to agree'],
      ['moim zdaniem', 'in my opinion'],
    ], [
      ['Myślę, że masz rację.', 'I think you are right.', 'I think that you are right.', 'I believe you are right.', '~Uważam, że masz rację.'],
      ['Nie zgadzam się z tobą.', 'I do not agree with you.', 'I disagree with you.'],
      ['Moim zdaniem ten film jest nudny.', 'In my opinion this film is boring.', 'In my opinion, this movie is boring.', 'In my opinion, this film is boring.', 'I think this film is boring.', '=Ten film jest moim zdaniem nudny.', '~Według mnie ten film jest nudny.'],
      ['To bardzo ciekawa książka.', 'It is a very interesting book.', 'This is a very interesting book.', 'That is a very interesting book.'],
      ['Co o tym myślisz?', 'What do you think about it?', 'What do you think about this?', 'What do you think of it?', 'What do you think of this?', '=Co myślisz o tym?'],
      ['Wolę herbatę niż kawę.', 'I prefer tea to coffee.', 'I prefer tea over coffee.'],
    ]),
    L('Reasons', [
      ['dlaczego', 'why'],
      ['bo', 'because (everyday)', 'because'],
      ['więc', 'so', 'therefore'],
      ['dlatego', 'that is why', 'therefore'],
      ['powód', 'reason'],
      ['żeby', 'in order to / so that', 'in order to', 'so that'],
    ], [
      ['Nie poszedłem do pracy, bo byłem chory.', 'I did not go to work because I was ill.', 'I did not go to work because I was sick.', 'I did not go to work, as I was ill.', '~Nie poszłam do pracy, bo byłam chora.', '~Nie poszedłem do pracy, ponieważ byłem chory.', '~Nie poszłam do pracy, ponieważ byłam chora.'],
      ['Pada, więc zostajemy w domu.', 'It is raining, so we are staying at home.', 'It is raining, so we are staying home.'],
      ['Uczę się polskiego, żeby rozmawiać z babcią.', 'I am learning Polish to talk to my grandmother.', 'I am learning Polish to talk with my grandmother.', 'I am learning Polish in order to talk to my grandmother.', 'I am studying Polish to talk to my grandmother.', 'I am learning Polish so that I can talk to my grandmother.'],
      ['Nie masz powodu, żeby się bać.', 'You have no reason to be afraid.'],
      ['Autobus nie przyjechał, dlatego się spóźniłam.', 'The bus did not come, that is why I was late.', 'The bus did not come, so I was late.', 'The bus did not come, which is why I was late.', 'The bus did not come, that is why I am late.', '~Autobus nie przyjechał, dlatego się spóźniłem.'],
      ['Dlaczego nic nie mówisz?', 'Why are you not saying anything?', 'Why do you not say anything?', 'Why are you saying nothing?', '~Czemu nic nie mówisz?'],
    ]),
  ], { title: 'Wszystko w porządku', lines: [
    ['Paweł', 'Co się stało? Jesteś zła?', 'What happened? Are you angry?'],
    ['Marta', 'Nie. Wszystko w porządku.', 'No. Everything is fine.'],
    ['Paweł', 'Na pewno?', 'Are you sure?'],
    ['Marta', 'Na pewno.', 'Quite sure.'],
    ['Paweł', 'To dobrze. Idę oglądać mecz.', 'Good. I am going to watch the match.'],
    ['Marta', 'Jaki jest dzisiaj dzień, Pawle?', 'What day is it today, Paweł?'],
    ['Paweł', 'Środa… O nie. Twoje urodziny!', 'Wednesday… Oh no. Your birthday!'],
    ['Marta', 'Teraz jestem zła.', 'Now I am angry.'],
  ], q: [['What does Marta say at first?', ['That everything is fine', 'That she is ill', 'That she is angry']], ['What did Paweł forget?', ['Her birthday', 'The match', 'To buy tickets']], ['What did he want to do?', ['Watch a match', 'Cook dinner', 'Go shopping']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>-er: -szy</h3>
    <p><b>stary → starszy, nowy → nowszy, ładny → ładniejszy</b>. Irregular: <b>dobry → lepszy, zły → gorszy, duży → większy, mały → mniejszy</b>.</p>
    <h3>Than</h3>
    <p><b>niż</b> + nominative or <b>od</b> + genitive: <b>Jestem starszy niż brat = Jestem starszy od brata.</b></p>
    <h3>The most</h3>
    <p>Add <b>naj-</b>: <b>najstarszy, najlepszy, największy</b>.</p>
    <h3>As … as</h3>
    <p><b>tak … jak</b> or <b>taki … jak</b>: <b>Jest tak wysoki jak ojciec.</b></p>`, [
    L('More and less', [
      ['lepszy', 'better'],
      ['gorszy', 'worse'],
      ['więcej', 'more'],
      ['mniej', 'less', 'fewer'],
      ['niż', 'than'],
      ['taki sam', 'the same'],
    ], [
      ['Moja siostra jest starsza ode mnie.', 'My sister is older than me.', 'My sister is older than I am.', '~Moja siostra jest starsza niż ja.'],
      ['Ten hotel jest lepszy niż tamten.', 'This hotel is better than that one.', '~Ten hotel jest lepszy od tamtego.'],
      ['Zarabiam mniej niż ty.', 'I earn less than you.', 'I make less than you.', '~Zarabiam mniej od ciebie.'],
      ['Kraków jest mniejszy od Warszawy.', 'Kraków is smaller than Warsaw.', 'Krakow is smaller than Warsaw.', '~Kraków jest mniejszy niż Warszawa.'],
      ['Mamy taki sam samochód.', 'We have the same car.'],
      ['Dzisiaj jest cieplej niż wczoraj.', 'It is warmer today than yesterday.', 'Today it is warmer than yesterday.', 'It is warmer today than it was yesterday.', '~Dziś jest cieplej niż wczoraj.'],
    ]),
    L('The best', [
      ['najlepszy', 'the best', 'best'],
      ['najgorszy', 'the worst', 'worst'],
      ['najbardziej', 'the most', 'most'],
      ['prawie', 'almost', 'nearly'],
      ['świat', 'world'],
    ], [
      ['To najlepszy dzień w moim życiu.', 'This is the best day of my life.', 'It is the best day of my life.', '~To jest najlepszy dzień w moim życiu.'],
      ['Kto jest najwyższy w klasie?', 'Who is the tallest in the class?', 'Who is the tallest in class?'],
      ['To był najgorszy film roku.', 'It was the worst film of the year.', 'That was the worst film of the year.', 'It was the worst movie of the year.'],
      ['Wisła jest najdłuższą rzeką w Polsce.', 'The Vistula is the longest river in Poland.'],
      ['Najbardziej lubię piątki.', 'I like Fridays the most.', 'I like Fridays best.', 'Most of all I like Fridays.', '=Lubię najbardziej piątki.', '=Lubię piątki najbardziej.', '=Piątki lubię najbardziej.'],
      ['Prawie wszyscy przyszli.', 'Almost everyone came.', 'Nearly everyone came.', 'Almost everybody came.', 'Nearly everybody came.'],
    ]),
    L('Describing places', [
      ['cichy', 'quiet'],
      ['głośny', 'loud', 'noisy'],
      ['czysty', 'clean'],
      ['brudny', 'dirty'],
      ['nowoczesny', 'modern'],
      ['bezpieczny', 'safe'],
      ['wieś', 'village / countryside', 'village', 'countryside', 'country'],
    ], [
      ['Na wsi jest ciszej niż w mieście.', 'It is quieter in the country than in the city.', 'It is quieter in the countryside than in the city.'],
      ['Ta dzielnica jest bezpieczna.', 'This district is safe.', 'This neighbourhood is safe.', 'This neighborhood is safe.', 'This area is safe.'],
      ['Ulice są czystsze niż dawniej.', 'The streets are cleaner than before.', 'The streets are cleaner than they used to be.'],
      ['Mieszkamy w nowoczesnym bloku.', 'We live in a modern block of flats.', 'We live in a modern apartment block.', 'We live in a modern apartment building.'],
      ['Rzeka jest bardzo brudna.', 'The river is very dirty.'],
      ['Nasi sąsiedzi są zbyt głośni.', 'Our neighbours are too loud.', 'Our neighbors are too loud.', 'Our neighbours are too noisy.', 'Our neighbors are too noisy.'],
    ]),
  ], { title: 'Miasto czy wieś?', lines: [
    ['Basia', 'Na wsi jest spokojniej. I powietrze jest lepsze.', 'It is calmer in the country. And the air is better.'],
    ['Robert', 'A w mieście są kina, teatry, restauracje…', 'And in the city there are cinemas, theatres, restaurants…'],
    ['Basia', 'Kiedy ostatnio byłeś w teatrze?', 'When were you last at the theatre?'],
    ['Robert', 'Dwa lata temu.', 'Two years ago.'],
    ['Basia', 'A w kinie?', 'And at the cinema?'],
    ['Robert', 'Dobrze, dobrze. Ale na wsi nie ma pizzy na telefon.', 'All right, all right. But in the country you cannot order pizza by phone.'],
    ['Basia', 'To jest twój najlepszy argument?', 'Is that your best argument?'],
    ['Robert', 'Najlepszy i najsmaczniejszy.', 'The best and the tastiest.'],
  ], q: [['What does Basia like about the country?', ['It is calmer and the air is better', 'It is cheaper', 'There are more shops']], ['When was Robert last at the theatre?', ['Two years ago', 'Last week', 'Never']], ["What is Robert's argument for the city?", ['Pizza delivery', 'Good schools', 'His work']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Animals in the accusative</h3>
    <p>Masculine animals behave like people: <b>Widzę konia, psa, niedźwiedzia</b>, not <b>koń</b>.</p>
    <h3>Many, few</h3>
    <p><b>dużo, mało, kilka, wiele</b> take the genitive plural: <b>dużo ptaków, kilka drzew</b>.</p>
    <h3>Where exactly?</h3>
    <p><b>nad rzeką</b> by the river, <b>pod drzewem</b> under the tree, <b>za domem</b> behind the house, <b>przed domem</b> in front of the house: all instrumental.</p>`, [
    L('Animals', [
      ['zwierzę', 'animal'],
      ['ptak', 'bird'],
      ['koń', 'horse'],
      ['krowa', 'cow'],
      ['niedźwiedź', 'bear'],
      ['bocian', 'stork'],
      ['dziki', 'wild'],
    ], [
      ['Dzieci kochają zwierzęta.', 'Children love animals.'],
      ['W lesie żyją dzikie zwierzęta.', 'Wild animals live in the forest.', 'There are wild animals living in the forest.', 'Wild animals are living in the forest.', '=Dzikie zwierzęta żyją w lesie.', '~W lesie mieszkają dzikie zwierzęta.'],
      ['Widziałam niedźwiedzia w Tatrach.', 'I saw a bear in the Tatras.', '~Widziałem niedźwiedzia w Tatrach.'],
      ['Bociany wracają na wiosnę.', 'The storks come back in spring.', 'Storks return in spring.', 'Storks come back in spring.', 'The storks return in spring.', '=Na wiosnę wracają bociany.', '~Bociany wracają wiosną.'],
      ['Krowy jedzą trawę.', 'Cows eat grass.', 'The cows are eating grass.'],
      ['Na dachu siedzą trzy ptaki.', 'Three birds are sitting on the roof.', 'There are three birds sitting on the roof.', '=Trzy ptaki siedzą na dachu.'],
    ]),
    L('Landscapes', [
      ['las', 'forest', 'wood'],
      ['rzeka', 'river'],
      ['jezioro', 'lake'],
      ['drzewo', 'tree'],
      ['niebo', 'sky / heaven', 'sky', 'heaven'],
      ['wyspa', 'island'],
      ['pole', 'field'],
    ], [
      ['Chodzimy do lasu na grzyby.', 'We go to the forest to pick mushrooms.', 'We go mushroom picking in the forest.', 'We go to the forest for mushrooms.', '=Na grzyby chodzimy do lasu.'],
      ['Dom stoi nad jeziorem.', 'The house stands by the lake.', 'The house is by the lake.'],
      ['Pod drzewem śpi pies.', 'A dog is sleeping under the tree.', 'A dog sleeps under the tree.', '=Pies śpi pod drzewem.'],
      ['W nocy widać gwiazdy na niebie.', 'At night you can see the stars in the sky.', 'At night you can see stars in the sky.', 'You can see the stars in the sky at night.', '=W nocy na niebie widać gwiazdy.'],
      ['Na Mazurach jest dużo jezior.', 'There are many lakes in Masuria.', 'There are a lot of lakes in Masuria.', '~Na Mazurach jest wiele jezior.'],
      ['Za wsią są pola i łąki.', 'Behind the village there are fields and meadows.', 'There are fields and meadows behind the village.'],
    ]),
    L('The environment', [
      ['środowisko', 'environment'],
      ['śmieci', 'rubbish', 'trash', 'garbage', 'litter'],
      ['powietrze', 'air'],
      ['zanieczyszczenie', 'pollution'],
      ['chronić', 'to protect'],
      ['ziemia', 'earth / ground', 'earth', 'ground', 'soil'],
      ['segregować', 'to sort (waste)', 'to sort'],
    ], [
      ['Trzeba chronić środowisko.', 'We must protect the environment.', 'We need to protect the environment.', 'We have to protect the environment.', 'One must protect the environment.', '~Musimy chronić środowisko.'],
      ['Segregujemy śmieci.', 'We sort our rubbish.', 'We sort our waste.', 'We sort our trash.', 'We sort the rubbish.', 'We sort the waste.', 'We recycle.'],
      ['Zimą powietrze jest bardzo zanieczyszczone.', 'In winter the air is very polluted.', 'The air is very polluted in winter.', '=Powietrze jest zimą bardzo zanieczyszczone.'],
      ['Nie zostawiaj śmieci w lesie!', 'Do not leave rubbish in the forest!', 'Do not leave litter in the forest!', 'Do not leave trash in the forest!'],
      ['Używam mniej plastiku.', 'I use less plastic.'],
      ['Ziemia jest naszym domem.', 'The Earth is our home.', 'Earth is our home.'],
    ]),
  ], { title: 'Niedźwiedź', lines: [
    ['Przewodnik', 'Proszę o ciszę. W tym lesie żyją niedźwiedzie.', 'Quiet, please. Bears live in this forest.'],
    ['Turystka', 'A co robić, kiedy widzimy niedźwiedzia?', 'And what do we do when we see a bear?'],
    ['Przewodnik', 'Nie biegać. Stać spokojnie.', 'Do not run. Stand calmly.'],
    ['Turystka', 'A jeśli podejdzie bliżej?', 'And if it comes closer?'],
    ['Przewodnik', 'Powoli odejść.', 'Walk away slowly.'],
    ['Turystka', 'A pan co zrobił ostatnim razem?', 'And what did you do last time?'],
    ['Przewodnik', 'Ja? Biegłem jak nigdy w życiu.', 'Me? I ran like never before in my life.'],
  ], q: [['What lives in the forest?', ['Bears', 'Wolves', 'Horses']], ['What should you do when you see one?', ['Stand calmly', 'Run', 'Shout']], ['What did the guide do last time?', ['He ran', 'He stood still', 'He took a photo']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>If</h3>
    <p><b>jeśli</b> = if, for something real: <b>Jeśli masz czas, zadzwoń.</b> For the future, use the future in both parts: <b>Jeśli będę miał czas, zadzwonię.</b></p>
    <h3>Who, which: który</h3>
    <p><b>który</b> changes like an adjective: <b>telefon, który kupiłem</b>; <b>aplikacja, która nie działa</b>. A comma always comes before it.</p>
    <h3>Everyday verbs</h3>
    <p><b>włączyć</b> switch on, <b>wyłączyć</b> switch off, <b>kliknąć</b> click, <b>pobrać</b> download, <b>zapisać</b> save.</p>`, [
    L('The phone', [
      ['telefon', 'telephone', 'phone'],
      ['wiadomość', 'message / piece of news', 'message', 'news'],
      ['ładowarka', 'charger'],
      ['ekran', 'screen'],
      ['aplikacja', 'app', 'application'],
      ['włączyć', 'to switch on', 'to turn on'],
    ], [
      ['Bateria jest prawie pusta.', 'The battery is almost empty.', 'The battery is nearly empty.'],
      ['Wyślij mi wiadomość.', 'Send me a message.', 'Send a message to me.'],
      ['Czy masz ładowarkę?', 'Do you have a charger?', 'Have you got a charger?', '~Masz ładowarkę?'],
      ['Telefon, który kupiłem, już nie działa.', 'The phone I bought no longer works.', 'The phone that I bought no longer works.', 'The phone I bought does not work any more.', 'The phone I bought has stopped working.', 'The phone I bought does not work anymore.', '~Telefon, który kupiłam, już nie działa.'],
      ['Ekran jest pęknięty.', 'The screen is cracked.'],
      ['Proszę wyłączyć telefony.', 'Please switch off your phones.', 'Please turn off your phones.', 'Switch off your phones, please.'],
    ]),
    L('The internet', [
      ['strona', 'page / side', 'page', 'side', 'website'],
      ['zdjęcie', 'photo', 'picture'],
      ['plik', 'file'],
      ['pobrać', 'to download'],
      ['usunąć', 'to delete', 'to remove'],
      ['połączenie', 'connection / call', 'connection', 'call'],
    ], [
      ['Internet dzisiaj wolno działa.', 'The internet is slow today.', 'The internet is working slowly today.', '=Dzisiaj internet wolno działa.', '=Internet wolno dzisiaj działa.', '=Internet działa dzisiaj wolno.'],
      ['Znalazłam to na tej stronie.', 'I found it on this page.', 'I found it on this website.', 'I found this on this page.', '~Znalazłem to na tej stronie.'],
      ['Przypadkiem usunąłem wszystkie zdjęcia.', 'I accidentally deleted all the photos.', 'I deleted all the photos by accident.', 'I accidentally deleted all my photos.', '~Przypadkiem usunęłam wszystkie zdjęcia.', '~Przypadkowo usunąłem wszystkie zdjęcia.', '~Przypadkowo usunęłam wszystkie zdjęcia.'],
      ['Nie mogę otworzyć tego pliku.', 'I cannot open this file.', "I can't open this file."],
      ['Jeśli nie masz hasła, kliknij tutaj.', 'If you do not have a password, click here.'],
      ['Jakie jest hasło do wi-fi?', 'What is the wi-fi password?', 'What is the password for the wi-fi?'],
    ]),
    L('The news', [
      ['gazeta', 'newspaper'],
      ['artykuł', 'article'],
      ['prawda', 'truth'],
      ['świadek', 'witness'],
      ['wypadek', 'accident'],
      ['wybory', 'election', 'elections'],
    ], [
      ['Codziennie czytam wiadomości.', 'I read the news every day.', 'Every day I read the news.', '=Czytam codziennie wiadomości.', '=Czytam wiadomości codziennie.'],
      ['Czy to prawda?', 'Is it true?', 'Is that true?', 'Is this true?', '~To prawda?', '~Czy to jest prawda?'],
      ['Na autostradzie był wypadek.', 'There was an accident on the motorway.', 'There was an accident on the highway.', 'There has been an accident on the motorway.', '=Był wypadek na autostradzie.'],
      ['Artykuł, który przeczytałem, był za długi.', 'The article I read was too long.', 'The article that I read was too long.', '~Artykuł, który przeczytałam, był za długi.', '~Artykuł, który przeczytałem, był zbyt długi.'],
      ['W niedzielę są wybory.', 'The election is on Sunday.', 'There is an election on Sunday.', 'The elections are on Sunday.', '=Wybory są w niedzielę.'],
      ['Policja szuka świadków.', 'The police are looking for witnesses.'],
    ]),
  ], { title: 'Dziadek i telefon', lines: [
    ['Dziadek', 'Mój telefon jest zepsuty. Nic nie słyszę.', 'My phone is broken. I cannot hear anything.'],
    ['Wnuczka', 'Daj, zobaczę. Dziadku, jest wyłączony dźwięk.', 'Give it here, I will have a look. Grandpa, the sound is off.'],
    ['Dziadek', 'A dlaczego ekran jest czarny?', 'And why is the screen black?'],
    ['Wnuczka', 'Bo bateria jest pusta.', 'Because the battery is empty.'],
    ['Dziadek', 'A ta aplikacja? Też nie działa.', 'And this app? It does not work either.'],
    ['Wnuczka', 'To nie jest aplikacja. To jest naklejka.', 'That is not an app. It is a sticker.'],
    ['Dziadek', 'Dlatego nie mogłem jej otworzyć!', 'That is why I could not open it!'],
  ], q: [["Why can't he hear anything?", ['The sound is off', 'He is asleep', 'The phone is broken']], ['Why is the screen black?', ['The battery is empty', 'It is cracked', 'It is night']], ['What is the “app” really?', ['A sticker', 'A photo', 'A game']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Used to: the imperfective past</h3>
    <p>Habits and background take the imperfective: <b>W dzieciństwie mieszkałem na wsi. Codziennie chodziliśmy do lasu.</b></p>
    <h3>One event: the perfective past</h3>
    <p>Single, finished events take the perfective: <b>urodziłem się</b> I was born, <b>poznałam</b> I met, <b>przeprowadziliśmy się</b> we moved.</p>
    <h3>When and ago</h3>
    <p><b>kiedy</b> or <b>gdy</b> = when, <b>dwa lata temu</b> = two years ago, <b>w 1990 roku</b> = in 1990.</p>`, [
    L('Childhood', [
      ['dzieciństwo', 'childhood'],
      ['urodzić się', 'to be born'],
      ['zabawka', 'toy'],
      ['bawić się', 'to play (children) / to have fun', 'to play', 'to have fun'],
      ['pamiętać', 'to remember'],
      ['marzyć', 'to dream (wish)', 'to dream'],
    ], [
      ['Urodziłem się w Łodzi.', 'I was born in Łódź.', 'I was born in Lodz.', '~Urodziłam się w Łodzi.'],
      ['W dzieciństwie mieszkaliśmy na wsi.', 'In my childhood we lived in the country.', 'As children we lived in the countryside.', 'In childhood we lived in the country.', 'We lived in the countryside when we were children.', '~W dzieciństwie mieszkałyśmy na wsi.'],
      ['Bawiliśmy się na podwórku do wieczora.', 'We played in the yard until evening.', 'We played in the courtyard until evening.', 'We played in the yard until the evening.', 'We used to play in the yard until evening.', '~Bawiłyśmy się na podwórku do wieczora.'],
      ['Pamiętam zapach chleba mojej babci.', "I remember the smell of my grandmother's bread."],
      ['Marzyłam o białym koniu.', 'I dreamed of a white horse.', 'I dreamt of a white horse.', 'I dreamed about a white horse.', '~Marzyłem o białym koniu.'],
      ['To była moja ulubiona zabawka.', 'It was my favourite toy.', 'It was my favorite toy.', 'That was my favourite toy.', 'That was my favorite toy.'],
    ]),
    L('Big events', [
      ['ślub', 'wedding'],
      ['poznać', 'to get to know / to meet (first time)', 'to get to know', 'to meet'],
      ['przeprowadzić się', 'to move house', 'to move'],
      ['umrzeć', 'to die'],
      ['życie', 'life'],
      ['zmienić', 'to change'],
    ], [
      ['Poznaliśmy się na studiach.', 'We met at university.', 'We met in college.', 'We got to know each other at university.', '~Poznałyśmy się na studiach.'],
      ['Moi rodzice wzięli ślub w 1985 roku.', 'My parents got married in 1985.'],
      ['Dziadek umarł pięć lat temu.', 'Grandfather died five years ago.', 'Grandpa died five years ago.', 'My grandfather died five years ago.', '=Pięć lat temu umarł dziadek.', '~Dziadek zmarł pięć lat temu.'],
      ['Przeprowadziliśmy się do Wrocławia.', 'We moved to Wrocław.', 'We have moved to Wrocław.', '~Przeprowadziłyśmy się do Wrocławia.'],
      ['Ta podróż zmieniła moje życie.', 'That journey changed my life.', 'This trip changed my life.', 'This journey changed my life.'],
      ['Kiedy się poznaliście?', 'When did you meet?', '~Kiedy się poznałyście?'],
    ]),
    L('Then and now', [
      ['kiedyś', 'once / some day', 'once', 'some day', 'ever'],
      ['dawniej', 'in the past', 'formerly'],
      ['nadal', 'still'],
      ['już nie', 'no longer', 'not any more'],
      ['przyszłość', 'future'],
      ['wspomnienie', 'memory (of an event)', 'memory'],
    ], [
      ['Kiedyś nie było telefonów komórkowych.', 'Once there were no mobile phones.', 'There used to be no mobile phones.', 'Once there were no cell phones.', 'There were no mobile phones in the past.', 'In the past there were no mobile phones.', 'There did not use to be mobile phones.'],
      ['Nadal mieszkam w tym samym domu.', 'I still live in the same house.', 'I am still living in the same house.', '~Wciąż mieszkam w tym samym domu.'],
      ['Już nie gram na pianinie.', 'I no longer play the piano.', 'I do not play the piano any more.', 'I do not play the piano anymore.', '=Nie gram już na pianinie.'],
      ['Dawniej ludzie pisali listy.', 'In the past people wrote letters.', 'People used to write letters.', '~Kiedyś ludzie pisali listy.'],
      ['Mam piękne wspomnienia z tamtych lat.', 'I have beautiful memories of those years.', 'I have wonderful memories of those years.', 'I have beautiful memories from those years.'],
      ['Kto wie, co będzie w przyszłości?', 'Who knows what will happen in the future?', 'Who knows what the future will bring?'],
    ]),
  ], { title: 'Stare zdjęcie', lines: [
    ['Wnuk', 'Babciu, kto to jest na tym zdjęciu?', 'Grandma, who is this in the photo?'],
    ['Babcia', 'To ja. Miałam osiemnaście lat.', 'That is me. I was eighteen.'],
    ['Wnuk', 'A ten chłopak z gitarą?', 'And that boy with the guitar?'],
    ['Babcia', 'Grał co wieczór pod moim oknem.', 'He played under my window every evening.'],
    ['Wnuk', 'Jakie to romantyczne! To dziadek?', 'How romantic! Is it Grandpa?'],
    ['Babcia', 'Nie. Dziadek to był sąsiad, który prosił go o ciszę.', 'No. Grandpa was the neighbour who asked him to be quiet.'],
    ['Wnuk', 'I wybrałaś dziadka?', 'And you chose Grandpa?'],
    ['Babcia', 'Oczywiście. Tamten okropnie grał.', 'Of course. The other one played terribly.'],
  ], q: [['How old was Grandma in the photo?', ['Eighteen', 'Eight', 'Eighty']], ['What did the boy do every evening?', ['Played the guitar under her window', 'Wrote her letters', 'Sang in a bar']], ['Who was Grandpa?', ['The neighbour who wanted quiet', 'The boy with the guitar', 'The photographer']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'boli': '(it) hurts', 'bolą': '(they) hurt', 'nogi': 'legs / feet', 'zimne': 'cold', 'ręce': 'hands', 'szerokie': 'broad', 'cię': 'you',
  'muszę': '(I) must', 'dentysty': 'dentist', 'gorączkę': 'fever', 'od': 'from / since / than', 'kaszle': '(he, she) coughs', 'brać': 'to take',
  'razy': 'times', 'dziennie': 'daily', 'powinna': '(she) should', 'dostałem': '(I) got (man)', 'receptę': 'prescription', 'antybiotyk': 'antibiotic',
  'uczulony': 'allergic', 'orzechy': 'nuts', 'codziennie': 'every day', 'już': 'already (już nie = no longer)', 'pali': '(he, she) smokes',
  'ważny': 'important', 'ćwiczę': '(I) exercise', 'tygodniu': 'week', 'tygodnia': 'week', 'powinieneś': '(you) should', 'pić': 'to drink',
  'wody': 'water', 'zdrowie': 'health', 'panu': 'you (sir, dative)', 'dolega': 'is the matter', 'niedzieli': 'Sunday',
  'przebiegłem': '(I) ran (a distance)', 'maraton': 'marathon', 'ćwiczył': 'exercised', 'ćwiczyłem': '(I) exercised', 'oglądałem': '(I) watched (man)',
  'maratony': 'marathons', 'telewizji': 'television', 'potrzebuje': '(he, she) needs', 'lekarstwa': 'medicine', 'kanapy': 'sofa', 'którego': 'which',
  'który': 'which', 'peronu': 'platform', 'odjeżdża': '(it) departs', 'godzinę': 'hour', 'godziny': 'hour', 'zajęte': 'taken', 'obie': 'both',
  'strony': 'sides / directions', 'przesiadkę': 'change (of trains)', 'poznaniu': 'Poznań', 'poznania': 'Poznań', 'przyjeżdża': '(it) arrives',
  'rezerwację': 'booking', 'noce': 'nights', 'wliczone': 'included', 'cenę': 'price', 'trzecim': 'third', 'piętrze': 'floor',
  'zgubiłam': '(I) lost (woman)', 'łazience': 'bathroom', 'ręczników': 'towels', 'dwuosobowy': 'double (for two people)', 'chcemy': '(we) want',
  'zwiedzić': 'to visit (sights)', 'malborku': 'Malbork (town with a castle)', 'byłeś': '(you) were (man)', 'granicą': 'border (za granicą = abroad)',
  'krakowie': 'Kraków', 'kraków': 'Kraków', 'zabytków': 'historic buildings', 'leżeliśmy': '(we) lay', 'cały': 'whole / all', 'plaży': 'beach',
  'zapomnij': '(do not) forget', 'paszportu': 'passport', 'jeżdżę': '(I) go (regularly, by vehicle)', 'każdej': 'every', 'zimy': 'winter',
  'nazwisko': 'surname', 'nowak': 'Nowak (surname)', 'nowaków': 'Nowak (surname)', 'mamy': '(we) have', 'sześciu': 'six', 'panów': 'gentlemen',
  'jan': 'Jan (name)', 'trzech': 'three (people)', 'dwóch': 'two (people)', 'żółtą': 'yellow', 'walizkę': 'suitcase', 'wie': '(he, she) knows',
  'drugi': 'second / other', 'pojechał': '(he) went (by vehicle)', 'nią': 'her / it', 'szefem': 'boss', 'trzydziestu': 'thirty',
  'pracowników': 'employees', 'zajęta': 'busy', 'napisałeś': '(you) wrote (man)', 'działa': '(it) works', 'pracujemy': '(we) work', 'tym': 'this / it',
  'samym': 'the same', 'sam': 'the same', 'szukam': '(I) look for', 'rozmowę': 'conversation', 'pracę': 'work', 'znalazłem': '(I) found',
  'znalazłam': '(I) found', 'internecie': 'internet', 'internet': 'internet', 'niska': 'low', 'ciekawa': 'interesting',
  'podpisałam': '(I) signed (woman)', 'umowę': 'contract', 'zaczynam': '(I) start', 'kończysz': '(you) finish', 'przerwy': 'break', 'lipcu': 'July',
  'biorę': '(I) take', 'koledzy': 'colleagues / friends', 'pomagają': '(they) help', 'witamy': '(we) welcome', 'firmie': 'company',
  'pana': 'you / your (sir)', 'biurko': 'desk', 'będzie': '(it) will be', 'przyszłym': 'next', 'widzi': '(he, she) sees', 'ekspres': 'coffee machine',
  'chciałabym': 'I would like (woman)', 'najbliższy': 'nearest', 'zjadł': '(he) ate', 'moją': 'my', 'moje': 'my', 'kartę': 'card',
  'zapłacić': 'to pay', 'gotówką': 'cash', 'zapomniałem': '(I) forgot', 'zapomniałam': '(I) forgot', 'hasła': 'password', 'potrzebny': 'needed',
  'pański': 'your (sir)', 'chcę': '(I) want', 'paczkę': 'parcel', 'paczce': 'parcel', 'londynu': 'London', 'adresu': 'address',
  'wypełnić': 'to fill in', 'formularz': 'form', 'kolejka': 'queue', 'poczcie': 'post office', 'długa': 'long', 'długi': 'long', 'daj': 'give',
  'swój': "one's own", 'zepsuta': 'broken', 'mógłby': 'could (polite)', 'kran': 'tap', 'znowu': 'again', 'zadzwoń': 'phone!', 'hydraulika': 'plumber',
  'trzeba': 'one needs to', 'kupić': 'to buy', 'lodówkę': 'fridge', 'światła': 'light', 'cieknie': '(it) drips', 'zobaczymy': 'we will see',
  'stało': 'happened (co się stało? = what happened?)', 'ostatnio': 'last / recently', 'naprawiał': 'was repairing', 'mąż': 'husband',
  'czym': 'with what', 'gumą': '(chewing) gum', 'żucia': 'chewing', 'miętową': 'mint', 'mówił': '(he) said', 'że': 'that', 'najlepsza': 'the best',
  'ziemniaków': 'potatoes', 'ziemniaki': 'potatoes', 'truskawki': 'strawberries', 'świeże': 'fresh', 'pomidory': 'tomatoes', 'tanie': 'cheap',
  'cebuli': 'onion', 'cebulę': 'onion', 'kupiłam': '(I) bought', 'kupiłem': '(I) bought', 'kapustę': 'cabbage', 'ogórki': 'cucumbers',
  'targu': 'market', 'świeższe': 'fresher', 'dodaj': 'add', 'szklanki': 'glasses', 'mąki': 'flour', 'pokrój': 'cut up', 'czosnek': 'garlic',
  'soli': 'salt', 'mieszaj': 'stir', 'powoli': 'slowly', 'wolno': 'slowly / allowed (nie wolno = not allowed)', 'gotuj': 'cook / boil', 'cukrze': 'sugar', 'piecze': '(he, she) bakes',
  'sernik': 'cheesecake', 'brakuje': 'is missing', 'widelca': 'fork', 'ostry': 'sharp', 'umyje': '(he, she) will wash', 'talerze': 'plates',
  'gorący': 'hot', 'uważaj': 'be careful', 'umiesz': '(you) can / know how to', 'dać': 'to give / to put in', 'pierogów': 'pierogi (dumplings)',
  'tyle': 'as much', 'długo': 'long (time)', 'aż': 'until', 'będą': '(they) will be', 'gotowe': 'ready', 'przepis': 'recipe', 'praktyki': 'practice',
  'smutna': 'sad', 'boi': 'is afraid', 'pająków': 'spiders', 'płacze': '(he, she) cries', 'głodne': 'hungry', 'śmialiśmy': '(we) laughed',
  'wieczór': 'evening', 'wieczora': 'evening', 'przed': 'before / in front of', 'egzaminem': 'exam', 'byłam': '(I) was (woman)',
  'zdenerwowana': 'nervous', 'myślę': '(I) think', 'rację': 'right (mieć rację = to be right)', 'zgadzam': '(I) agree', 'tobą': 'you',
  'moim': 'my (moim zdaniem = in my opinion)', 'zdaniem': 'opinion', 'myślisz': '(you) think', 'wolę': '(I) prefer', 'poszedłem': '(I) went (man)',
  'zostajemy': '(we) stay', 'rozmawiać': 'to talk', 'babcią': 'grandma', 'powodu': 'reason', 'bać': 'to be afraid', 'przyjechał': 'arrived',
  'spóźniłam': 'was late', 'nic': 'nothing', 'mówisz': '(you) say', 'zła': 'angry', 'porządku': 'order (w porządku = all right)',
  'pewno': 'certain (na pewno = for sure)', 'mecz': 'match', 'pawle': 'Paweł (name)', 'środa': 'Wednesday', 'twoje': 'your', 'starsza': 'older',
  'ode': 'than / from', 'hotel': 'hotel', 'tamten': 'that one', 'zarabiam': '(I) earn', 'mniejszy': 'smaller', 'taki': 'the same (taki sam) / such',
  'cieplej': 'warmer', 'życiu': 'life', 'najwyższy': 'the tallest', 'klasie': 'class', 'wisła': 'Vistula', 'najdłuższą': 'the longest',
  'rzeką': 'river', 'piątki': 'Fridays', 'wszyscy': 'everyone', 'przyszli': '(they) came', 'wsi': 'village / countryside',
  'wsią': 'village / countryside', 'ciszej': 'quieter', 'dzielnica': 'district', 'bezpieczna': 'safe', 'ulice': 'streets', 'czystsze': 'cleaner',
  'mieszkamy': '(we) live', 'nowoczesnym': 'modern', 'bloku': 'block of flats', 'brudna': 'dirty', 'nasi': 'our', 'naszym': 'our',
  'sąsiedzi': 'neighbours', 'zbyt': 'too', 'głośni': 'loud', 'spokojniej': 'calmer', 'lepsze': 'better', 'kina': 'cinemas', 'teatry': 'theatres',
  'restauracje': 'restaurants', 'teatrze': 'theatre', 'temu': 'ago', 'pizzy': 'pizza', 'argument': 'argument', 'najsmaczniejszy': 'the tastiest',
  'kochają': '(they) love', 'zwierzęta': 'animals', 'lesie': 'forest', 'lasu': 'forest', 'żyją': '(they) live', 'dzikie': 'wild',
  'widziałam': '(I) saw (woman)', 'niedźwiedzia': 'bear', 'tatrach': 'Tatra mountains', 'bociany': 'storks', 'wracają': '(they) come back',
  'wiosnę': 'spring', 'krowy': 'cows', 'jedzą': '(they) eat', 'trawę': 'grass', 'dachu': 'roof', 'siedzą': '(they) sit', 'ptaki': 'birds',
  'chodzimy': '(we) go (regularly)', 'grzyby': 'mushrooms', 'stoi': 'stands', 'jeziorem': 'lake', 'pod': 'under', 'drzewem': 'tree', 'nocy': 'night',
  'widać': 'can be seen', 'gwiazdy': 'stars', 'niebie': 'sky', 'mazurach': 'Masuria (lake district)', 'jezior': 'lakes', 'pola': 'fields',
  'łąki': 'meadows', 'segregujemy': '(we) sort', 'zanieczyszczone': 'polluted', 'zostawiaj': '(do not) leave', 'używam': '(I) use',
  'plastiku': 'plastic', 'domem': 'home', 'ciszę': 'silence', 'niedźwiedzie': 'bears', 'widzimy': '(we) see', 'biegać': 'to run', 'stać': 'to stand',
  'spokojnie': 'calmly', 'jeśli': 'if', 'podejdzie': 'comes up', 'bliżej': 'closer', 'odejść': 'to walk away', 'zrobił': '(he) did',
  'ostatnim': 'last', 'razem': 'together / time (ostatnim razem = last time)', 'biegłem': '(I) ran (man)', 'bateria': 'battery', 'pusta': 'empty', 'wyślij': 'send', 'ładowarkę': 'charger',
  'pęknięty': 'cracked', 'wyłączyć': 'to switch off', 'telefony': 'telephones', 'telefonów': 'telephones',
  'przypadkiem': 'chance (przypadkiem = by accident)', 'usunąłem': '(I) deleted (man)', 'wszystkie': 'all', 'zdjęcia': 'photos', 'tego': 'this',
  'pliku': 'file', 'kliknij': 'click', 'jakie': 'what / what kind of', 'wi-fi': 'wi-fi', 'wiadomości': 'news / messages', 'autostradzie': 'motorway',
  'przeczytałem': '(I) read (man, finished)', 'policja': 'police', 'szuka': 'is looking for', 'świadków': 'witnesses', 'słyszę': '(I) hear',
  'zobaczę': 'I will see', 'dziadku': 'Grandpa', 'dziadka': 'Grandpa', 'wyłączony': 'switched off', 'dźwięk': 'sound', 'naklejka': 'sticker',
  'mogłem': '(I) could (man)', 'urodziłem': 'was born (man)', 'łodzi': 'Łódź', 'dzieciństwie': 'childhood', 'mieszkaliśmy': '(we) lived',
  'bawiliśmy': '(we) played', 'podwórku': 'yard', 'pamiętam': '(I) remember', 'zapach': 'smell', 'chleba': 'bread', 'marzyłam': '(I) dreamed (woman)',
  'białym': 'white', 'koniu': 'horse', 'poznaliśmy': '(we) met', 'studiach': 'university studies', 'moi': 'my (people)', 'rodzice': 'parents',
  'wzięli': '(they) took (wzięli ślub = got married)', '1985': 'nineteen eighty-five', 'umarł': '(he) died', 'przeprowadziliśmy': '(we) moved house',
  'wrocławia': 'Wrocław', 'zmieniła': '(it) changed', 'poznaliście': '(you all) met', 'komórkowych': 'mobile', 'pianinie': 'piano', 'ludzie': 'people',
  'pisali': '(they) wrote', 'listy': 'letters', 'piękne': 'beautiful', 'wspomnienia': 'memories', 'tamtych': 'those', 'przyszłości': 'future',
  'zdjęciu': 'photo', 'miałam': '(I) had / was (age) (woman)', 'osiemnaście': 'eighteen', 'chłopak': 'boy / lad', 'gitarą': 'guitar', 'grał': 'played',
  'oknem': 'window', 'romantyczne': 'romantic', 'sąsiad': 'neighbour', 'prosił': 'asked', 'go': 'him', 'wybrałaś': '(you) chose (woman)',
  'okropnie': 'terribly', 'zupie': 'soup',
});
})();
