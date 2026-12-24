// OpenLingo grammar for Polish: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js; loads after it.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
window.OL_GRAMMAR.pl = {
  pron: ['ja', 'ty', 'on / ona', 'my', 'wy', 'oni / one'],
  topics: [
    { id: 'gender', t: 'Gender: ten, ta, to', lv: 'A1',
      body: `<p>The last letter usually shows the gender. A consonant is masculine (<b>ten dom</b>), <b>-a</b> is feminine (<b>ta kawa</b>), and <b>-o, -e, -ę</b> are neuter (<b>to okno, to imię</b>).</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td></tr><tr><td>this</td><td>ten</td><td>ta</td><td>to</td></tr><tr><td>my</td><td>mój</td><td>moja</td><td>moje</td></tr><tr><td>one</td><td>jeden</td><td>jedna</td><td>jedno</td></tr></table>
<p>Some feminine nouns end in a consonant: <b>ta noc, ta sól, ta miłość</b>. Men can end in <b>-a</b>: <b>ten mężczyzna, ten kolega</b>.</p>`,
      d: [
        ['___ kawa jest zimna.', ['Ta', 'Ten', 'To'], 'This coffee is cold.'],
        ['To jest ___ dom.', ['mój', 'moja', 'moje'], 'This is my house.'],
        ['___ okno jest otwarte.', ['To', 'Ta', 'Ten'], 'This window is open.'],
        ['To była długa ___.', ['noc', 'dzień', 'lato'], 'It was a long night.'],
        ['Mam tylko ___ dziecko.', ['jedno', 'jeden', 'jedna'], 'I have only one child.'],
      ] },
    { id: 'adjagree', t: 'Adjectives: dobry, dobra, dobre', lv: 'A1',
      body: `<p>Adjectives match their noun: <b>dobry sok, dobra kawa, dobre piwo</b>. In the plural use <b>-e</b> for things, animals and women (<b>dobre buty</b>) and a special form for groups with men (<b>dobrzy ludzie</b>).</p>
<p>After <b>k</b> and <b>g</b> write <b>-i</b> and <b>-ie</b>: <b>niski, drogi, wysokie, drogie</b>.</p>`,
      d: [
        ['Moja siostra jest ___.', ['wysoka', 'wysoki', 'wysokie'], 'My sister is tall.'],
        ['To jest ___ sok.', ['dobry', 'dobra', 'dobre'], 'This is good juice.'],
        ['Te buty są ___.', ['drogie', 'drogi', 'droga'], 'These shoes are expensive.'],
        ['Morze jest ___.', ['zimne', 'zimny', 'zimna'], 'The sea is cold.'],
        ['Kupiłem ___ samochód.', ['nowy', 'nowa', 'nowe'], 'I bought a new car.'],
      ] },
    { id: 'present', t: 'The present tense', lv: 'A1',
      body: `<p>Learn the <b>ja</b> and <b>ty</b> forms; the rest follow.</p>
<table><tr><td></td><td>czytać</td><td>robić</td><td>pracować</td></tr><tr><td>ja</td><td>czytam</td><td>robię</td><td>pracuję</td></tr><tr><td>ty</td><td>czytasz</td><td>robisz</td><td>pracujesz</td></tr><tr><td>on, ona</td><td>czyta</td><td>robi</td><td>pracuje</td></tr><tr><td>my</td><td>czytamy</td><td>robimy</td><td>pracujemy</td></tr><tr><td>wy</td><td>czytacie</td><td>robicie</td><td>pracujecie</td></tr><tr><td>oni, one</td><td>czytają</td><td>robią</td><td>pracują</td></tr></table>
<p>One form covers “I read” and “I am reading”. <b>Pan</b> and <b>pani</b> take the <b>on / ona</b> form.</p>`,
      d: [
        ['___ w biurze.', ['Pracuję', 'Pracuje', 'Pracują'], 'I work in an office.'],
        ['Co ty ___?', ['robisz', 'robi', 'robię'], 'What are you doing?'],
        ['Oni ___ gazetę.', ['czytają', 'czytam', 'czytacie'], 'They are reading a newspaper.'],
        ['My ___ po polsku.', ['mówimy', 'mówią', 'mówicie'], 'We speak Polish.'],
        ['Gdzie pani ___?', ['mieszka', 'mieszkasz', 'mieszkam'], 'Where do you live, madam?'],
      ] },
    { id: 'accusative', t: 'Accusative: the object', lv: 'A1',
      body: `<p>The thing you have, see, want or eat goes in the accusative.</p>
<table><tr><td>feminine -a → -ę</td><td>kawa → kawę</td></tr><tr><td>adjective -a → -ą</td><td>dobra → dobrą kawę</td></tr><tr><td>masculine, a person or animal: + -a</td><td>brat → brata, pies → psa</td></tr><tr><td>masculine, a thing: no change</td><td>dom → dom</td></tr><tr><td>neuter: no change</td><td>piwo → piwo</td></tr></table>
<p>It also follows <b>na</b> and <b>w</b> for days and games: <b>w sobotę, grać w piłkę</b>.</p>`,
      d: [
        ['Poproszę ___.', ['herbatę', 'herbata', 'herbaty'], 'A tea, please.'],
        ['Mam ___.', ['brata', 'brat', 'bratem'], 'I have a brother.'],
        ['Kupuję ___ sukienkę.', ['czerwoną', 'czerwona', 'czerwonej'], 'I am buying a red dress.'],
        ['Widzę ___.', ['psa', 'pies', 'psem'], 'I see a dog.'],
        ['Mamy nowy ___.', ['stół', 'stołu', 'stole'], 'We have a new table.'],
      ] },
    { id: 'genitive', t: 'Genitive: nie mam czasu', lv: 'A1',
      body: `<p>The genitive means “of”: <b>dom brata</b> = my brother's house. It also follows:</p>
<p>a negative verb: <b>Mam czas → Nie mam czasu</b>; <b>nie ma</b> (there is no): <b>Nie ma mleka</b>; the prepositions <b>z, do, od, dla, bez, u, obok</b>; and quantities: <b>dużo wody</b>.</p>
<table><tr><td>feminine</td><td>-y, -i</td><td>kawa → kawy, matka → matki</td></tr><tr><td>masculine</td><td>-a, -u</td><td>brat → brata, czas → czasu</td></tr><tr><td>neuter</td><td>-a</td><td>okno → okna</td></tr></table>`,
      d: [
        ['Nie mam ___.', ['czasu', 'czas', 'czasem'], 'I do not have time.'],
        ['Nie ma ___.', ['mleka', 'mleko', 'mlekiem'], 'There is no milk.'],
        ['Jestem z ___.', ['Polski', 'Polska', 'Polskę'], 'I am from Poland.'],
        ['To prezent dla ___.', ['siostry', 'siostrę', 'siostra'], 'It is a present for my sister.'],
        ['Poproszę szklankę ___.', ['wody', 'wodę', 'woda'], 'A glass of water, please.'],
      ] },
    { id: 'locative', t: 'Locative: w domu, na stole', lv: 'A1',
      body: `<p>The locative always follows a preposition: <b>w</b> (in), <b>na</b> (on, at), <b>o</b> (about), <b>po</b> (after), <b>przy</b> (by).</p>
<table><tr><td>-e with a softened consonant</td><td>stół → na stole, szkoła → w szkole, Kraków → w Krakowie</td></tr><tr><td>-u after k, g, ch and soft consonants</td><td>bank → w banku, pokój → w pokoju</td></tr><tr><td>-ce, -dze from -ka, -ga</td><td>Polska → w Polsce, droga → na drodze</td></tr></table>
<p>Learn as phrases: <b>w domu, w pracy, na ulicy, w mieście</b>.</p>`,
      d: [
        ['Mieszkam w ___.', ['Krakowie', 'Kraków', 'Krakowa'], 'I live in Kraków.'],
        ['Kawa jest na ___.', ['stole', 'stół', 'stołu'], 'The coffee is on the table.'],
        ['Dzieci są w ___.', ['szkole', 'szkoła', 'szkołę'], 'The children are at school.'],
        ['Pracuję w ___.', ['banku', 'bank', 'bankiem'], 'I work in a bank.'],
        ['Rozmawiamy o ___.', ['Polsce', 'Polska', 'Polskę'], 'We are talking about Poland.'],
      ] },
    { id: 'past', t: 'The past tense: byłem, byłam', lv: 'A1',
      body: `<p>Replace <b>-ć</b> with <b>-ł</b> and an ending. The form shows who and whether it is a man or a woman.</p>
<table><tr><td></td><td>man</td><td>woman</td></tr><tr><td>I</td><td>byłem</td><td>byłam</td></tr><tr><td>you</td><td>byłeś</td><td>byłaś</td></tr><tr><td>he, she</td><td>był</td><td>była</td></tr><tr><td>we</td><td>byliśmy</td><td>byłyśmy</td></tr><tr><td>you all</td><td>byliście</td><td>byłyście</td></tr><tr><td>they</td><td>byli</td><td>były</td></tr></table>
<p>Use <b>byli</b> if there is at least one man in the group. Neuter: <b>dziecko było</b>. Verbs in <b>-eć</b> change: <b>mieć → miał, miała, mieli</b>.</p>`,
      d: [
        ['Wczoraj Anna ___ w kinie.', ['była', 'był', 'było'], 'Yesterday Anna was at the cinema.'],
        ['Chłopcy ___ w piłkę.', ['grali', 'grały', 'grała'], 'The boys were playing football.'],
        ['Co robiłeś, ___?', ['Marku', 'Aniu', 'mamo'], 'What were you doing, Marek?'],
        ['Dziecko ___ głodne.', ['było', 'był', 'była'], 'The child was hungry.'],
        ['Moje siostry ___ w domu.', ['były', 'byli', 'był'], 'My sisters were at home.'],
      ] },
    { id: 'future', t: 'The future: będę robić, zrobię', lv: 'A2',
      body: `<p>For a process or habit: <b>będę, będziesz, będzie, będziemy, będziecie, będą</b> + imperfective infinitive or past form: <b>będę czytać = będę czytał / czytała</b>.</p>
<p>For one finished action use the perfective verb with present endings: <b>przeczytam</b> = I will read (to the end), <b>kupię</b> = I will buy. Never combine <b>będę</b> with a perfective verb.</p>`,
      d: [
        ['Jutro ___ pracować.', ['będę', 'jestem', 'byłem'], 'Tomorrow I will be working.'],
        ['Zaraz ___ do ciebie.', ['zadzwonię', 'będę zadzwonić', 'dzwoniłem'], 'I will call you in a moment.'],
        ['Będziemy ___ film.', ['oglądać', 'obejrzeć', 'obejrzymy'], 'We will be watching a film.'],
        ['Jutro oni ___ w domu.', ['będą', 'będzie', 'będę'], 'They will be at home tomorrow.'],
        ['W sobotę ___ nowe buty.', ['kupię', 'będę kupić', 'kupiłem'], 'On Saturday I will buy new shoes.'],
      ] },
    { id: 'instrumental', t: 'Instrumental: z kim? czym?', lv: 'A2',
      body: `<p>Use it for “with”, for tools and transport, and for what somebody is: <b>z bratem, piszę długopisem, jadę autobusem, jestem lekarzem</b>.</p>
<table><tr><td>masculine, neuter</td><td>-em</td><td>brat → bratem, mleko → mlekiem</td></tr><tr><td>feminine</td><td>-ą</td><td>siostra → siostrą, dobra kawa → dobrą kawą</td></tr><tr><td>plural</td><td>-ami</td><td>kot → kotami</td></tr></table>
<p>It also follows <b>nad, pod, przed, za, między</b> for a position: <b>pod stołem, za domem</b>.</p>`,
      d: [
        ['Jadę do pracy ___.', ['autobusem', 'autobus', 'autobusie'], 'I go to work by bus.'],
        ['Poproszę kawę z ___.', ['mlekiem', 'mleka', 'mleko'], 'Coffee with milk, please.'],
        ['Ona jest ___.', ['lekarką', 'lekarkę', 'lekarki'], 'She is a doctor.'],
        ['Kot śpi pod ___.', ['stołem', 'stole', 'stołu'], 'The cat is sleeping under the table.'],
        ['Idę do kina z ___.', ['siostrą', 'siostrę', 'siostrze'], 'I am going to the cinema with my sister.'],
      ] },
    { id: 'dative', t: 'Dative: mi, ci, mu, jej', lv: 'A2',
      body: `<p>The dative is the person who receives something: <b>Daj mi klucz. Pomagam bratu.</b></p>
<table><tr><td>me</td><td>you</td><td>him</td><td>her</td><td>us</td><td>you all</td><td>them</td></tr><tr><td>mi</td><td>ci</td><td>mu</td><td>jej</td><td>nam</td><td>wam</td><td>im</td></tr></table>
<p>It also expresses feelings: <b>Jest mi zimno. Podoba mi się.</b> Nouns: men mostly <b>-owi</b> (<b>Markowi</b>), women as in the locative (<b>siostrze, Annie</b>).</p>`,
      d: [
        ['Daj ___ wodę, proszę.', ['mi', 'mnie', 'ja'], 'Give me some water, please.'],
        ['Jest ___ zimno?', ['ci', 'cię', 'ty'], 'Are you cold?'],
        ['Kupiłem ___ prezent, bo ma urodziny.', ['jej', 'ona', 'nią'], 'I bought her a present because it is her birthday.'],
        ['Pomagam ___.', ['bratu', 'brata', 'bratem'], 'I am helping my brother.'],
        ['Podoba ___ się to miasto.', ['nam', 'nas', 'my'], 'We like this city.'],
      ] },
    { id: 'aspect', t: 'Aspect: robić or zrobić', lv: 'A2',
      body: `<p>Most verbs come in pairs. The imperfective shows a process, a habit or an attempt: <b>Pisałem list</b> = I was writing a letter. The perfective shows one completed action: <b>Napisałem list</b> = I wrote it, it is done.</p>
<table><tr><td>robić</td><td>zrobić</td></tr><tr><td>pisać</td><td>napisać</td></tr><tr><td>czytać</td><td>przeczytać</td></tr><tr><td>kupować</td><td>kupić</td></tr><tr><td>brać</td><td>wziąć</td></tr><tr><td>mówić</td><td>powiedzieć</td></tr></table>
<p>After <b>zaczynać, kończyć, lubić</b> only the imperfective is possible.</p>`,
      d: [
        ['Codziennie ___ gazetę.', ['czytałem', 'przeczytałem', 'przeczytam'], 'I used to read the newspaper every day.'],
        ['Nareszcie ___ ten list!', ['napisałam', 'pisałam', 'piszę'], 'I have finally written this letter!'],
        ['Lubię ___.', ['gotować', 'ugotować', 'ugotuję'], 'I like cooking.'],
        ['Kiedy ___ obiad, zadzwonił telefon.', ['robiłem', 'zrobiłem', 'zrobię'], 'While I was making dinner, the phone rang.'],
        ['Nagle on ___: „Nie!”', ['powiedział', 'mówił', 'powiedzieć'], 'Suddenly he said: “No!”'],
      ] },
    { id: 'motion', t: 'Going: idę, chodzę, jadę, jeżdżę', lv: 'A2',
      body: `<p>Polish asks two questions: on foot or by vehicle, and now or regularly?</p>
<table><tr><td></td><td>now, one way</td><td>often, or there and back</td></tr><tr><td>on foot</td><td>iść: idę, idziesz</td><td>chodzić: chodzę, chodzisz</td></tr><tr><td>by vehicle</td><td>jechać: jadę, jedziesz</td><td>jeździć: jeżdżę, jeździsz</td></tr></table>
<p>Prefixes add direction: <b>przyjść</b> come, <b>wyjść</b> go out, <b>wejść</b> go in, <b>przyjechać</b> arrive.</p>`,
      d: [
        ['Teraz ___ do sklepu, zaraz wracam.', ['idę', 'chodzę', 'jeżdżę'], 'I am going to the shop now, I will be right back.'],
        ['Co tydzień ___ na basen pieszo.', ['chodzę', 'idę', 'jadę'], 'Every week I walk to the swimming pool.'],
        ['Jutro ___ pociągiem do Gdańska.', ['jadę', 'idę', 'chodzę'], 'Tomorrow I am going to Gdańsk by train.'],
        ['Zimą zawsze ___ w góry samochodem.', ['jeździmy', 'jedziemy', 'idziemy'], 'In winter we always go to the mountains by car.'],
        ['Pociąg już ___.', ['przyjechał', 'przyszedł', 'chodził'], 'The train has already arrived.'],
      ] },
    { id: 'numbers', t: 'Numbers: dwa koty, pięć kotów', lv: 'A2',
      body: `<p><b>2, 3, 4</b> (and 22, 23, 24, 32 …) take the normal plural and a plural verb: <b>Dwa koty śpią.</b></p>
<p><b>5 to 21</b> (and 25 to 31 …) take the genitive plural and a singular verb: <b>Pięć kotów śpi.</b> So do <b>dużo, mało, kilka, ile</b>.</p>
<p><b>Dwa</b> is for masculine things and animals and for neuter, <b>dwie</b> for feminine: <b>dwa domy, dwie kawy</b>. For men: <b>dwóch braci</b>.</p>`,
      d: [
        ['Mam pięć ___.', ['książek', 'książki', 'książka'], 'I have five books.'],
        ['Poproszę ___ kawy.', ['dwie', 'dwa', 'dwóch'], 'Two coffees, please.'],
        ['Trzy koty ___ na kanapie.', ['śpią', 'śpi', 'spał'], 'Three cats are sleeping on the sofa.'],
        ['To kosztuje dziesięć ___.', ['złotych', 'złote', 'złoty'], 'It costs ten zlotys.'],
        ['W parku ___ dużo ludzi.', ['jest', 'są', 'byli'], 'There are a lot of people in the park.'],
      ] },
    { id: 'comparing', t: 'Comparing: większy, najlepszy', lv: 'A2',
      body: `<p>Add <b>-szy</b> or <b>-ejszy</b>: <b>nowy → nowszy, ładny → ładniejszy</b>. For the most, add <b>naj-</b>: <b>najnowszy</b>. Adverbs take <b>-ej</b>: <b>szybko → szybciej</b>.</p>
<table><tr><td>dobry</td><td>lepszy</td><td>najlepszy</td></tr><tr><td>zły</td><td>gorszy</td><td>najgorszy</td></tr><tr><td>duży</td><td>większy</td><td>największy</td></tr><tr><td>mały</td><td>mniejszy</td><td>najmniejszy</td></tr></table>
<p>“Than” is <b>niż</b> + the same case or <b>od</b> + genitive: <b>starszy niż ja = starszy ode mnie</b>.</p>`,
      d: [
        ['Ten film jest ___ niż tamten.', ['lepszy', 'dobry', 'najlepszy'], 'This film is better than that one.'],
        ['Warszawa jest ___ od Krakowa.', ['większa', 'duża', 'największa'], 'Warsaw is bigger than Kraków.'],
        ['To ___ dzień w moim życiu!', ['najlepszy', 'lepszy niż', 'dobrze'], 'It is the best day of my life!'],
        ['Mów ___, proszę.', ['wolniej', 'wolny', 'najwolniejszy'], 'Speak more slowly, please.'],
        ['Mój brat jest starszy ode ___.', ['mnie', 'ja', 'mną'], 'My brother is older than me.'],
      ] },
    { id: 'commands', t: 'Commands: zrób, nie rób', lv: 'B1',
      body: `<p>Take the <b>ty</b> form without its ending: <b>piszesz → pisz!, robisz → rób!, czytają → czytaj!</b> For several people add <b>-cie</b> (<b>czytajcie</b>), for “let's” add <b>-my</b> (<b>chodźmy</b>).</p>
<p>To ask for one action use the perfective: <b>Zamknij okno!</b> To forbid, use the imperfective: <b>Nie zamykaj okna!</b></p>
<p>Politely: <b>Proszę usiąść</b> or <b>Niech pani usiądzie</b>.</p>`,
      d: [
        ['___ okno, zimno mi!', ['Zamknij', 'Zamykasz', 'Zamknął'], 'Close the window, I am cold!'],
        ['Nie ___ tego!', ['rób', 'robisz', 'zrobić'], 'Do not do that!'],
        ['Dzieci, ___ ciszej!', ['mówcie', 'mów', 'mówmy'], 'Children, speak more quietly!'],
        ['___ do kina!', ['Chodźmy', 'Idę', 'Iść'], 'Let\'s go to the cinema!'],
        ['Niech pan ___.', ['usiądzie', 'usiądź', 'usiąść'], 'Please sit down, sir.'],
      ] },
    { id: 'would', t: 'Would: chciałbym, gdybym miał', lv: 'B1',
      body: `<p>Past form + <b>by</b> + ending: <b>zrobiłbym</b> (man), <b>zrobiłabym</b> (woman), <b>zrobiłbyś, zrobiłby, zrobilibyśmy, zrobiliby</b>.</p>
<p>Unreal conditions use it in both parts, and <b>gdy</b> takes the ending: <b>Gdybym miał czas, poszedłbym z tobą.</b> For real conditions use <b>jeśli</b> with an ordinary tense: <b>Jeśli będę miał czas, pójdę.</b></p>`,
      d: [
        ['„___ kawę”, mówi Anna.', ['Chciałabym', 'Chciałbym', 'Chcieliby'], 'Anna says: “I would like a coffee”.'],
        ['Gdybym ___ pieniądze, kupiłbym dom.', ['miał', 'mam', 'będę miał'], 'If I had money, I would buy a house.'],
        ['___ jutro będzie padać, zostanę w domu.', ['Jeśli', 'Gdyby', 'Żeby'], 'If it rains tomorrow, I will stay at home.'],
        ['Co ___ na moim miejscu?', ['zrobiłbyś', 'zrobisz', 'robisz'], 'What would you do in my place?'],
        ['Gdybyś zadzwonił, ___ na ciebie.', ['zaczekalibyśmy', 'zaczekamy', 'czekamy'], 'If you had called, we would have waited for you.'],
      ] },
    { id: 'zeby', t: 'I want you to: żeby', lv: 'B1',
      body: `<p>If the same person does both things, use the infinitive: <b>Chcę wyjść.</b> If it is someone else, use <b>żeby</b> + past form: <b>Chcę, żebyś wyszedł</b> = I want you to leave.</p>
<p>The endings join it: <b>żebym, żebyś, żeby, żebyśmy, żebyście, żeby</b>. It follows wishes, requests and commands, and also gives a purpose: <b>Uczę się, żeby zdać.</b></p>`,
      d: [
        ['Chcę, żebyś ___.', ['przyszedł', 'przyjdziesz', 'przyjść'], 'I want you to come.'],
        ['Mama prosi, ___ kupił chleb.', ['żebym', 'że', 'czy'], 'Mum is asking me to buy bread.'],
        ['Uczę się, żeby ___ egzamin.', ['zdać', 'zdam', 'zdaję'], 'I am studying in order to pass the exam.'],
        ['Wiem, ___ masz rację.', ['że', 'żeby', 'żebyś'], 'I know that you are right.'],
        ['Powiedz im, żeby ___.', ['poczekali', 'poczekają', 'czekają'], 'Tell them to wait.'],
      ] },
    { id: 'ktory', t: 'Who, which, that: który', lv: 'B1',
      body: `<p><b>Który</b> takes its gender and number from the noun before it and its case from its own clause.</p>
<p><b>film, który widziałem</b>; <b>książka, którą czytam</b>; <b>człowiek, z którym rozmawiam</b>; <b>dom, w którym mieszkam</b>; <b>ludzie, którzy pracują</b>.</p>
<p>A comma always comes before the clause. It cannot be left out as “that” can in English.</p>`,
      d: [
        ['To jest kobieta, ___ mieszka obok.', ['która', 'który', 'którą'], 'This is the woman who lives next door.'],
        ['Książka, ___ czytam, jest nudna.', ['którą', 'która', 'której'], 'The book I am reading is boring.'],
        ['To dom, w ___ się urodziłem.', ['którym', 'który', 'którego'], 'This is the house where I was born.'],
        ['Człowiek, z ___ rozmawiałeś, to mój szef.', ['którym', 'którego', 'który'], 'The man you were talking to is my boss.'],
        ['Znam ludzi, ___ mówią po chińsku.', ['którzy', 'które', 'których'], 'I know people who speak Chinese.'],
      ] },
    { id: 'reported', t: 'Reported speech: że, czy, żeby', lv: 'B1',
      body: `<p>Polish keeps the tense of the original words. “Jestem chory” becomes <b>Powiedział, że jest chory</b> = he said that he was ill.</p>
<p>A yes / no question takes <b>czy</b>: <b>Zapytała, czy mam czas.</b> A command takes <b>żeby</b> + past form: <b>Powiedział, żebym poczekał.</b></p>`,
      d: [
        ['Powiedziała, że ___ zmęczona.', ['jest', 'jestem', 'być'], 'She said that she was tired.'],
        ['Zapytał, ___ mówię po polsku.', ['czy', 'że', 'jeśli'], 'He asked whether I speak Polish.'],
        ['Lekarz powiedział, ___ nie palił.', ['żebym', 'że', 'czy'], 'The doctor told me not to smoke.'],
        ['Nie wiem, ___ on mieszka.', ['gdzie', 'że', 'żeby'], 'I do not know where he lives.'],
        ['Obiecał, że ___ jutro.', ['zadzwoni', 'zadzwonił', 'dzwonił'], 'He promised that he would call tomorrow.'],
      ] },
    { id: 'plurals', t: 'Men in the plural: dobrzy studenci', lv: 'B1',
      body: `<p>The plural has two genders: groups with at least one man, and everything else.</p>
<table><tr><td>with men</td><td>ci dobrzy studenci byli</td></tr><tr><td>everything else</td><td>te dobre studentki, koty, domy były</td></tr></table>
<p>Before the men's ending consonants soften: <b>student → studenci, Polak → Polacy, dobry → dobrzy, wysoki → wysocy</b>. Their accusative equals the genitive: <b>Widzę studentów</b>, but <b>Widzę koty</b>.</p>`,
      d: [
        ['Moi bracia są ___.', ['wysocy', 'wysokie', 'wysoki'], 'My brothers are tall.'],
        ['___ kobiety są lekarkami.', ['Te', 'Ci', 'Ten'], 'These women are doctors.'],
        ['Polacy ___ pierwsi.', ['byli', 'były', 'było'], 'The Poles were first.'],
        ['Znam tych ___.', ['studentów', 'studenci', 'studentami'], 'I know these students.'],
        ['Nasi sąsiedzi są ___.', ['mili', 'miłe', 'miły'], 'Our neighbours are nice.'],
      ] },
    { id: 'gerunds', t: 'While doing: czytając, przeczytawszy', lv: 'B2',
      body: `<p><b>-ąc</b> added to the <b>oni</b> form without its last letter shows two things at once: <b>czytają → czytając</b> = while reading. <b>-wszy, -łszy</b> on a perfective verb shows what came first: <b>przeczytawszy</b> = having read.</p>
<p>Both parts must have the same subject. <b>Idąc do domu, padał deszcz</b> is a famous mistake: the rain was not walking home.</p>`,
      d: [
        ['___ do pracy, słucham radia.', ['Jadąc', 'Jadący', 'Jechał'], 'While travelling to work I listen to the radio.'],
        ['___ list, wyszła z pokoju.', ['Przeczytawszy', 'Czytany', 'Przeczytać'], 'Having read the letter, she left the room.'],
        ['Uczę się, ___ filmy.', ['oglądając', 'oglądający', 'oglądany'], 'I learn by watching films.'],
        ['Kiedy ___ do domu, padał deszcz.', ['szedłem', 'idąc', 'idący'], 'When I was walking home, it was raining.'],
        ['Wyszedł, nie ___ ani słowa.', ['mówiąc', 'mówiący', 'mówił'], 'He left without saying a word.'],
      ] },
    { id: 'passive', t: 'The passive: zrobiony, został, -no', lv: 'B2',
      body: `<p>The participle ends in <b>-ny, -ony</b> or <b>-ty</b>: <b>napisany, zrobiony, otwarty</b>. With <b>być</b> it describes a state (<b>Sklep jest zamknięty</b>), with <b>zostać</b> an event (<b>Sklep został zamknięty</b>). “By” is <b>przez</b> + accusative.</p>
<p>More natural in Polish are the forms without a subject: <b>Zbudowano most</b> = a bridge was built, and <b>się</b>: <b>Tu się nie pali</b> = no smoking here.</p>`,
      d: [
        ['Dom został ___ w 1900 roku.', ['zbudowany', 'zbudował', 'budując'], 'The house was built in 1900.'],
        ['Wiersz napisany ___ Szymborską.', ['przez', 'od', 'z'], 'A poem written by Szymborska.'],
        ['W zeszłym roku ___ nową szkołę.', ['otwarto', 'otwarty', 'otwarta'], 'Last year a new school was opened.'],
        ['Tutaj ___ się po polsku.', ['mówi', 'mówiono', 'mówią'], 'Polish is spoken here.'],
        ['Sklep ___ już zamknięty, wracajmy.', ['jest', 'zostanie', 'ma'], 'The shop is already closed, let us go back.'],
      ] },
    { id: 'although', t: 'Although and despite: chociaż, mimo', lv: 'B2',
      body: `<p><b>chociaż, choć, mimo że</b> + a clause: <b>Chociaż padało, wyszliśmy.</b> The main clause often adds <b>to jednak</b>.</p>
<p><b>mimo</b> or <b>pomimo</b> + genitive: <b>mimo deszczu</b>. <b>choćby</b> or <b>nawet gdyby</b> = even if: <b>Nie zrobię tego, choćbyś prosił.</b></p>`,
      d: [
        ['___ był chory, poszedł do pracy.', ['Chociaż', 'Mimo', 'Ponieważ'], 'Although he was ill, he went to work.'],
        ['Mimo ___ poszliśmy na spacer.', ['deszczu', 'deszcz', 'deszczem'], 'Despite the rain, we went for a walk.'],
        ['Mimo ___ się uczyła, nie zdała.', ['że', 'czy', 'żeby'], 'Even though she studied, she did not pass.'],
        ['Nie wybaczę mu, ___ błagał.', ['choćby', 'chociaż', 'bo'], 'I will not forgive him, even if he begged.'],
        ['Jest zimno, a ___ dzieci się kąpią.', ['mimo to', 'mimo że', 'dlatego'], 'It is cold, and in spite of that the children are swimming.'],
      ] },
    { id: 'verbcase', t: 'Verbs and their cases', lv: 'B2',
      body: `<p>Many verbs demand a certain case or preposition. Learn them together.</p>
<table><tr><td>genitive</td><td>szukać, słuchać, bać się, potrzebować, używać</td></tr><tr><td>dative</td><td>pomagać, ufać, dziękować, wierzyć</td></tr><tr><td>instrumental</td><td>interesować się, zajmować się, kierować</td></tr><tr><td>na + accusative</td><td>czekać, patrzeć, liczyć</td></tr><tr><td>o + locative</td><td>myśleć, marzyć, zapominać</td></tr></table>`,
      d: [
        ['Szukam ___.', ['kluczy', 'klucze', 'kluczom'], 'I am looking for the keys.'],
        ['Interesuję się ___.', ['historią', 'historię', 'historii'], 'I am interested in history.'],
        ['Czekam ___ autobus.', ['na', 'za', 'do'], 'I am waiting for the bus.'],
        ['Nie ufam ___.', ['mu', 'go', 'nim'], 'I do not trust him.'],
        ['Myślę ___ tobie.', ['o', 'na', 'z'], 'I am thinking about you.'],
      ] },
    { id: 'nomatter', t: 'No matter how: jakkolwiek, bez względu na', lv: 'C1',
      body: `<p><b>-kolwiek</b> = -ever: <b>ktokolwiek, cokolwiek, gdziekolwiek, jakkolwiek</b>. With <b>by</b> it sounds more formal: <b>cokolwiek by się stało</b> = whatever may happen.</p>
<p><b>bez względu na to, co / jak / czy …</b> = regardless of what, how, whether. Everyday speech uses <b>nieważne</b>: <b>Nieważne, co mówią.</b></p>
<p>A fixed pattern repeats the verb: <b>chcesz czy nie chcesz</b> = whether you want to or not.</p>`,
      d: [
        ['___ zadzwoni, nie otwieraj.', ['Ktokolwiek', 'Ktoś', 'Nikt'], 'Whoever rings, do not open the door.'],
        ['Bez ___ na to, co powiesz, zostaję.', ['względu', 'wzgląd', 'względem'], 'No matter what you say, I am staying.'],
        ['___ by się stało, zachowaj spokój.', ['Cokolwiek', 'Coś', 'Nic'], 'Whatever happens, keep calm.'],
        ['Znajdę cię, ___ pójdziesz.', ['gdziekolwiek', 'gdzieś', 'nigdzie'], 'I will find you wherever you go.'],
        ['Chcesz ___ nie chcesz, musimy iść.', ['czy', 'że', 'ani'], 'Whether you want to or not, we have to go.'],
      ] },
    { id: 'participles', t: 'Participles: czytający, napisany', lv: 'C1',
      body: `<p><b>-ący</b> replaces “who is doing”: <b>człowiek czytający gazetę = człowiek, który czyta gazetę</b>. <b>-ny, -ty</b> replace “which was done”: <b>list napisany wczoraj</b>. Both take adjective endings and match their noun in case.</p>
<p>They are frequent in writing and rare in conversation. A phrase before the noun needs no comma: <b>stojący w kącie fotel</b>.</p>`,
      d: [
        ['Znasz tę kobietę ___ przy oknie?', ['stojącą', 'stojąca', 'stojąc'], 'Do you know that woman standing by the window?'],
        ['List ___ przez dziadka leży w szufladzie.', ['napisany', 'piszący', 'napisawszy'], 'The letter written by Grandpa is in the drawer.'],
        ['Dzieci ___ w ogrodzie nic nie słyszały.', ['bawiące się', 'bawiący się', 'bawione'], 'The children playing in the garden heard nothing.'],
        ['Rozmawiałem z człowiekiem ___ po japońsku.', ['mówiącym', 'mówiący', 'mówiąc'], 'I talked to a man speaking Japanese.'],
        ['Szukam osób ___ tę piosenkę.', ['znających', 'znające', 'znając'], 'I am looking for people who know this song.'],
      ] },
    { id: 'register', t: 'Register: umrzeć, odejść, zginąć', lv: 'C2',
      body: `<p>Near-synonyms differ in tone. <b>umrzeć</b> is neutral, <b>odejść</b> is gentle, <b>zginąć</b> means by accident or violence, <b>zdechnąć</b> is for animals (and brutal about people), <b>zgon</b> is for documents.</p>
<table><tr><td>formal</td><td>neutral</td><td>casual</td></tr><tr><td>spożywać</td><td>jeść</td><td>wcinać</td></tr><tr><td>uiścić</td><td>zapłacić</td><td>wybulić</td></tr><tr><td>oczekiwać</td><td>czekać</td><td>sterczeć</td></tr><tr><td>małżonek</td><td>mąż</td><td>stary</td></tr></table>`,
      d: [
        ['Trzej żołnierze ___ na wojnie.', ['zginęli', 'zdechli', 'wcięli'], 'Three soldiers were killed in the war.'],
        ['Opłatę należy ___ w kasie urzędu.', ['uiścić', 'wybulić', 'wcinać'], 'The fee is payable at the office cash desk.'],
        ['Babcia spokojnie ___ w zeszłym roku.', ['odeszła', 'zdechła', 'zginęła'], 'Grandma passed away peacefully last year.'],
        ['Stary, ile za to ___?', ['wybuliłeś', 'uiściłeś', 'spożyłeś'], 'Mate, how much did you fork out for that?'],
        ['Lekarz stwierdził ___ o piątej rano.', ['zgon', 'zdechnięcie', 'odejść'], 'The doctor pronounced the death at five in the morning.'],
      ] },
  ],
  // [infinitive, English, six present forms, [he, she, they (with men)] in the past]
  verbs: [
    ['być', 'to be', ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są'], ['był', 'była', 'byli']],
    ['mieć', 'to have', ['mam', 'masz', 'ma', 'mamy', 'macie', 'mają'], ['miał', 'miała', 'mieli']],
    ['robić', 'to do, to make', ['robię', 'robisz', 'robi', 'robimy', 'robicie', 'robią'], ['robił', 'robiła', 'robili']],
    ['czytać', 'to read', ['czytam', 'czytasz', 'czyta', 'czytamy', 'czytacie', 'czytają'], ['czytał', 'czytała', 'czytali']],
    ['pisać', 'to write', ['piszę', 'piszesz', 'pisze', 'piszemy', 'piszecie', 'piszą'], ['pisał', 'pisała', 'pisali']],
    ['mówić', 'to speak, to say', ['mówię', 'mówisz', 'mówi', 'mówimy', 'mówicie', 'mówią'], ['mówił', 'mówiła', 'mówili']],
    ['iść', 'to go (on foot)', ['idę', 'idziesz', 'idzie', 'idziemy', 'idziecie', 'idą'], ['szedł', 'szła', 'szli']],
    ['jechać', 'to go (by vehicle)', ['jadę', 'jedziesz', 'jedzie', 'jedziemy', 'jedziecie', 'jadą'], ['jechał', 'jechała', 'jechali']],
    ['chcieć', 'to want', ['chcę', 'chcesz', 'chce', 'chcemy', 'chcecie', 'chcą'], ['chciał', 'chciała', 'chcieli']],
    ['móc', 'to be able to', ['mogę', 'możesz', 'może', 'możemy', 'możecie', 'mogą'], ['mógł', 'mogła', 'mogli']],
    ['musieć', 'to have to', ['muszę', 'musisz', 'musi', 'musimy', 'musicie', 'muszą'], ['musiał', 'musiała', 'musieli']],
    ['wiedzieć', 'to know (a fact)', ['wiem', 'wiesz', 'wie', 'wiemy', 'wiecie', 'wiedzą'], ['wiedział', 'wiedziała', 'wiedzieli']],
    ['jeść', 'to eat', ['jem', 'jesz', 'je', 'jemy', 'jecie', 'jedzą'], ['jadł', 'jadła', 'jedli']],
    ['pić', 'to drink', ['piję', 'pijesz', 'pije', 'pijemy', 'pijecie', 'piją'], ['pił', 'piła', 'pili']],
    ['spać', 'to sleep', ['śpię', 'śpisz', 'śpi', 'śpimy', 'śpicie', 'śpią'], ['spał', 'spała', 'spali']],
    ['pracować', 'to work', ['pracuję', 'pracujesz', 'pracuje', 'pracujemy', 'pracujecie', 'pracują'], ['pracował', 'pracowała', 'pracowali']],
    ['mieszkać', 'to live (somewhere)', ['mieszkam', 'mieszkasz', 'mieszka', 'mieszkamy', 'mieszkacie', 'mieszkają'], ['mieszkał', 'mieszkała', 'mieszkali']],
    ['lubić', 'to like', ['lubię', 'lubisz', 'lubi', 'lubimy', 'lubicie', 'lubią'], ['lubił', 'lubiła', 'lubili']],
    ['widzieć', 'to see', ['widzę', 'widzisz', 'widzi', 'widzimy', 'widzicie', 'widzą'], ['widział', 'widziała', 'widzieli']],
    ['kupować', 'to buy', ['kupuję', 'kupujesz', 'kupuje', 'kupujemy', 'kupujecie', 'kupują'], ['kupował', 'kupowała', 'kupowali']],
    ['brać', 'to take', ['biorę', 'bierzesz', 'bierze', 'bierzemy', 'bierzecie', 'biorą'], ['brał', 'brała', 'brali']],
    ['dawać', 'to give', ['daję', 'dajesz', 'daje', 'dajemy', 'dajecie', 'dają'], ['dawał', 'dawała', 'dawali']],
    ['myśleć', 'to think', ['myślę', 'myślisz', 'myśli', 'myślimy', 'myślicie', 'myślą'], ['myślał', 'myślała', 'myśleli']],
    ['prosić', 'to ask for', ['proszę', 'prosisz', 'prosi', 'prosimy', 'prosicie', 'proszą'], ['prosił', 'prosiła', 'prosili']],
    ['znać', 'to know (a person, a place)', ['znam', 'znasz', 'zna', 'znamy', 'znacie', 'znają'], ['znał', 'znała', 'znali']],
    ['płacić', 'to pay', ['płacę', 'płacisz', 'płaci', 'płacimy', 'płacicie', 'płacą'], ['płacił', 'płaciła', 'płacili']],
  ],
};
