// OpenLingo: Polish course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a story.
// Same formats as pl.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.pl;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>Participles as adjectives</h3>
    <p><b>-ący</b> describes who is doing it: <b>pracujący student</b> = a working student. <b>-ny, -ty</b> describe what was done: <b>podpisana umowa</b> = a signed contract.</p>
    <h3>Applying for</h3>
    <p><b>ubiegać się o</b> or <b>starać się o</b> + accusative = to apply for: <b>Staram się o to stanowisko.</b></p>
    <h3>On condition that</h3>
    <p><b>pod warunkiem że</b> = on condition that: <b>Zgodzę się, pod warunkiem że dostanę podwyżkę.</b></p>`, [
    L('Applying', [
      ['stanowisko', 'position (job)', 'position', 'post'],
      ['kandydat', 'candidate', 'applicant'],
      ['umiejętność', 'skill', 'ability'],
      ['życiorys', 'CV', 'résumé', 'resume'],
      ['wymagania', 'requirements'],
      ['zatrudnić', 'to employ', 'to hire'],
    ], [
      ['Staram się o stanowisko kierownika.', 'I am applying for the position of manager.', "I am applying for the manager's position.", 'I am applying for a manager\'s position.', 'I am applying for a managerial position.'],
      ['Kandydaci muszą znać dwa języki.', 'Candidates must know two languages.', 'Applicants must know two languages.', 'Candidates have to know two languages.'],
      ['Firma zatrudniła dziesięć nowych osób.', 'The company hired ten new people.', 'The company has hired ten new people.', 'The company employed ten new people.', 'The company has taken on ten new people.'],
      ['Proszę przesłać życiorys do piątku.', 'Please send your CV by Friday.', 'Please send your résumé by Friday.', 'Please send in your CV by Friday.', 'Please send your resume by Friday.', '~Proszę wysłać życiorys do piątku.', '~Proszę przesłać CV do piątku.'],
      ['Spełniam wszystkie wymagania.', 'I meet all the requirements.'],
    ]),
    L('Getting ahead', [
      ['awans', 'promotion'],
      ['podwyżka', 'pay rise', 'raise', 'pay raise'],
      ['zadanie', 'task'],
      ['odpowiedzialny', 'responsible'],
      ['doceniać', 'to appreciate', 'to value'],
      ['wydajność', 'efficiency', 'productivity'],
    ], [
      ['Dostała awans po zaledwie roku.', 'She got a promotion after only a year.', 'She got a promotion after just a year.', 'She was promoted after only a year.', 'She was promoted after just a year.'],
      ['Poproszę szefa o podwyżkę.', 'I will ask the boss for a pay rise.', 'I will ask my boss for a raise.', 'I will ask my boss for a pay rise.', 'I will ask the boss for a raise.', '=O podwyżkę poproszę szefa.'],
      ['Nikt nie docenia mojej pracy.', 'Nobody appreciates my work.', 'No one appreciates my work.'],
      ['Kto jest odpowiedzialny za to zadanie?', 'Who is responsible for this task?'],
      ['Przy muzyce pracuję szybciej.', 'I work faster with music.', 'I work faster with music on.', 'I work faster when there is music on.', '=Pracuję szybciej przy muzyce.'],
      ['Zgodzę się, pod warunkiem że dostanę więcej czasu.', 'I will agree, on condition that I get more time.', 'I will agree on condition that I get more time.'],
    ]),
    L('Changing jobs', [
      ['zwolnić', 'to fire / to slow down', 'to fire', 'to slow down', 'to dismiss'],
      ['bezrobocie', 'unemployment'],
      ['emerytura', 'retirement / pension', 'retirement', 'pension'],
      ['ryzyko', 'risk'],
      ['zawód', 'profession / letdown', 'profession', 'occupation'],
      ['złożyć wypowiedzenie', "to hand in one's notice", 'to resign', 'to give notice'],
    ], [
      ['Zwolnili go bez uprzedzenia.', 'They fired him without warning.', 'They dismissed him without notice.', 'They fired him without notice.', 'He was fired without warning.', '=Bez uprzedzenia go zwolnili.'],
      ['Złożyłam wypowiedzenie w poniedziałek.', 'I handed in my notice on Monday.', 'I resigned on Monday.', 'On Monday I handed in my notice.', 'I handed in my resignation on Monday.', '=W poniedziałek złożyłam wypowiedzenie.', '~Złożyłem wypowiedzenie w poniedziałek.', '~W poniedziałek złożyłem wypowiedzenie.'],
      ['Mimo ryzyka postanowił otworzyć własną firmę.', 'Despite the risk, he decided to open his own company.', 'Despite the risk, he decided to start his own company.', 'In spite of the risk, he decided to open his own company.'],
      ['Za dwa lata przechodzę na emeryturę.', 'I am retiring in two years.', 'In two years I am retiring.', 'I will retire in two years.', '=Przechodzę na emeryturę za dwa lata.'],
      ['Nigdy nie żałowałem, że odszedłem.', 'I have never regretted leaving.', 'I never regretted leaving.', 'I have never regretted that I left.', 'I never regretted that I left.', '~Nigdy nie żałowałam, że odeszłam.'],
    ]),
  ], { title: 'Nowy rozdział', lines: [
    ['Szymon', 'Podobno złożyłaś wypowiedzenie?', 'I hear you handed in your notice?'],
    ['Monika', 'Tak. Dziesięć lat pracowałam tak, jakby od tego zależało moje życie.', 'Yes. For ten years I worked as if my life depended on it.'],
    ['Szymon', 'Ale przecież dopiero co dostałaś awans.', 'But you have only just been promoted.'],
    ['Monika', 'Właśnie dlatego. Zrozumiałam, że go nie chcę.', 'That is exactly why. I realised that I did not want it.'],
    ['Szymon', 'I co teraz?', 'And what now?'],
    ['Monika', 'Otwieram piekarnię z kuzynką.', 'I am opening a bakery with my cousin.'],
    ['Szymon', 'Nie boisz się?', 'Are you not afraid?'],
    ['Monika', 'Boję się. Ale bardziej bałam się zostać.', 'I am. But I was more afraid of staying.'],
  ], q: [['How long had Monika worked there?', ['Ten years', 'Two years', 'One year']], ['When did she resign?', ['After a promotion', 'After being fired', 'After an illness']], ['What is she opening?', ['A bakery', 'A law firm', 'A restaurant']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>Allegedly</h3>
    <p><b>podobno</b> = I hear that, <b>rzekomo</b> = allegedly, <b>ponoć</b> = they say. All mean that you have it from others.</p>
    <h3>According to</h3>
    <p><b>według</b> or <b>zdaniem</b> + genitive: <b>według rządu, zdaniem ekspertów</b>.</p>
    <h3>I doubt whether</h3>
    <p><b>wątpię, czy</b> or <b>wątpię, żeby</b> = I doubt that: <b>Wątpię, żeby to była prawda.</b></p>`, [
    L('The news', [
      ['nagłówek', 'headline'],
      ['dziennikarz', 'journalist'],
      ['źródło', 'source / spring (of water)', 'source', 'spring'],
      ['bezstronny', 'impartial', 'unbiased'],
      ['rozpowszechniać', 'to spread', 'to spread (information)'],
      ['wydarzenie', 'event'],
    ], [
      ['Wielu ludzi czyta tylko nagłówki.', 'Many people read only the headlines.', 'Many people only read headlines.', 'Many people only read the headlines.'],
      ['Dziennikarka nie ujawniła źródła.', 'The journalist did not reveal the source.', 'The journalist did not reveal her source.'],
      ['Żadna gazeta nie jest całkiem bezstronna.', 'No newspaper is completely impartial.', 'No newspaper is entirely impartial.'],
      ['Według raportu sytuacja się pogorszyła.', 'According to the report, the situation has got worse.', 'According to the report, the situation has worsened.', 'According to the report, the situation has gotten worse.', 'According to the report, the situation got worse.'],
      ['Rozpowszechniono fałszywe informacje.', 'False information was spread.', 'False information has been spread.', 'Fake news was spread.'],
    ]),
    L('Social networks', [
      ['media społecznościowe', 'social media'],
      ['udostępnić', 'to share (online) / to make available', 'to share', 'to make available'],
      ['komentarz', 'comment'],
      ['oszustwo', 'fraud', 'scam'],
      ['wątpić', 'to doubt'],
      ['prywatność', 'privacy'],
    ], [
      ['Spędzamy za dużo czasu w mediach społecznościowych.', 'We spend too much time on social media.'],
      ['Wątpię, żeby to zdjęcie było prawdziwe.', 'I doubt that this photo is real.', 'I doubt this photo is real.', 'I doubt that this picture is real.'],
      ['Zanim coś udostępnisz, sprawdź źródło.', 'Before you share something, check the source.'],
      ['Nie czytam komentarzy pod artykułami.', 'I do not read the comments under articles.', 'I do not read comments under articles.'],
      ['Uważaj, to może być oszustwo.', 'Be careful, it may be a scam.', 'Be careful, it might be a scam.', 'Be careful, this could be a scam.', 'Watch out, it could be a scam.', 'Be careful, it could be a scam.', 'Be careful, this may be a scam.', 'Be careful, this might be a scam.'],
    ]),
    L('Public opinion', [
      ['ankieta', 'survey', 'questionnaire', 'poll'],
      ['większość', 'majority', 'most'],
      ['mniejszość', 'minority'],
      ['wpływać', 'to influence', 'to affect'],
      ['oburzenie', 'outrage', 'indignation'],
      ['punkt widzenia', 'point of view', 'viewpoint'],
    ], [
      ['Większość ankietowanych jest za.', 'The majority of those surveyed are in favour.', 'Most of those surveyed are in favour.', 'Most of those surveyed are in favor.'],
      ['Reklamy wpływają na nas bardziej, niż myślimy.', 'Advertisements influence us more than we think.', 'Adverts influence us more than we think.', 'Ads influence us more than we think.'],
      ['Słowa ministra wywołały oburzenie.', "The minister's words caused outrage."],
      ['Z mojego punktu widzenia to błąd.', 'From my point of view it is a mistake.', 'From my point of view, this is a mistake.', 'From my point of view, it is an error.'],
      ['Mniejszość też ma prawo głosu.', 'The minority also has the right to speak.', 'The minority has a voice too.'],
    ]),
  ], { title: 'Rekin w metrze', lines: [
    ['Kinga', 'Widziałeś zdjęcie rekina w metrze?', 'Did you see the photo of the shark in the metro?'],
    ['Patryk', 'Tak, udostępniłem je wszystkim.', 'Yes, I shared it with everyone.'],
    ['Kinga', 'Patryk, ono jest fałszywe. Zrobił je komputer.', 'Patryk, it is fake. A computer made it.'],
    ['Patryk', 'Niemożliwe. Było na stronie z wiadomościami.', 'Impossible. It was on a news site.'],
    ['Kinga', 'Ta strona zmyśla wszystko, żeby zarabiać na reklamach.', 'That site makes everything up to earn money from ads.'],
    ['Patryk', 'Ale wstyd. Jak to sprawdziłaś?', 'How embarrassing. How did you check?'],
    ['Kinga', 'Poszukałam oryginału. Zajęło mi to minutę.', 'I looked for the original. It took me a minute.'],
    ['Patryk', 'Już je usuwam. I przepraszam rekina.', 'I am deleting it now. And I apologise to the shark.'],
  ], q: [['What does the photo show?', ['A shark in the metro', 'A lion in a park', 'A flooded street']], ['Why does the site invent news?', ['To earn money from ads', 'For fun', 'By mistake']], ['What does Patryk do in the end?', ['Deletes the photo', 'Shares it again', 'Calls a journalist']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>The more … the more</h3>
    <p><b>im … tym</b> with comparatives: <b>Im mniej śpisz, tym więcej jesz.</b></p>
    <h3>While doing</h3>
    <p><b>-ąc</b> = while doing: <b>Czytając, słucham muzyki.</b> <b>-wszy, -łszy</b> = having done: <b>Przeczytawszy list, wyszła.</b> The subject must be the same in both parts.</p>
    <h3>Thanks to, because of</h3>
    <p><b>dzięki</b> + dative for good results, <b>przez</b> + accusative for bad ones: <b>dzięki tobie, przez ciebie</b>.</p>`, [
    L('Research', [
      ['badanie', 'study / examination', 'study', 'examination', 'research'],
      ['naukowiec', 'scientist'],
      ['odkrycie', 'discovery'],
      ['dowód', 'proof / evidence', 'proof', 'evidence'],
      ['wynik', 'result', 'score'],
      ['doświadczalny', 'experimental'],
    ], [
      ['Badanie trwało ponad dziesięć lat.', 'The study lasted more than ten years.', 'The study lasted over ten years.'],
      ['Wyniki są sprzeczne z teorią.', 'The results contradict the theory.', 'The results are at odds with the theory.'],
      ['To odkrycie było dziełem przypadku.', 'This discovery was a matter of chance.', 'The discovery was a matter of chance.', 'This discovery was an accident.', 'This discovery happened by chance.'],
      ['Naukowcy powtórzyli eksperyment trzy razy.', 'The scientists repeated the experiment three times.', 'Scientists repeated the experiment three times.', '=Naukowcy trzy razy powtórzyli eksperyment.'],
      ['Maria Skłodowska-Curie odkryła polon i rad.', 'Maria Skłodowska-Curie discovered polonium and radium.'],
    ]),
    L('Healthy habits', [
      ['nawyk', 'habit'],
      ['odżywianie', 'nutrition', 'diet'],
      ['szkodliwy', 'harmful'],
      ['zapobiegać', 'to prevent'],
      ['waga', 'weight / scales', 'weight', 'scales'],
      ['uzależnienie', 'addiction'],
    ], [
      ['Trudno zmienić nawyki z całego życia.', 'It is hard to change the habits of a lifetime.', 'It is hard to change lifelong habits.', '~Trudno jest zmienić nawyki z całego życia.'],
      ['Im mniej śpisz, tym więcej jesz.', 'The less you sleep, the more you eat.'],
      ['Palenie jest szkodliwe dla zdrowia.', 'Smoking is harmful to health.', 'Smoking is bad for your health.', 'Smoking is harmful to your health.'],
      ['Ruch zapobiega wielu chorobom.', 'Exercise prevents many diseases.', 'Exercise prevents many illnesses.'],
      ['Schudł, nie głodując.', 'He lost weight without starving.', 'He lost weight without starving himself.', 'He lost weight without going hungry.'],
    ]),
    L('The health system', [
      ['pacjent', 'patient'],
      ['leczenie', 'treatment'],
      ['opieka', 'care'],
      ['pielęgniarka', 'nurse'],
      ['szczepionka', 'vaccine'],
      ['skierowanie', 'referral'],
    ], [
      ['Na wizytę u specjalisty czeka się miesiącami.', 'You wait months for an appointment with a specialist.', 'People wait months to see a specialist.'],
      ['Czy ma pani skierowanie?', 'Do you have a referral?', 'Have you got a referral?', '=Czy pani ma skierowanie?', '~Czy ma pan skierowanie?', '~Czy pan ma skierowanie?', '~Czy masz skierowanie?'],
      ['W całym kraju brakuje pielęgniarek.', 'There is a shortage of nurses all over the country.', 'There is a shortage of nurses throughout the country.', 'There are not enough nurses in the whole country.', 'There is a nationwide shortage of nurses.', '=Pielęgniarek brakuje w całym kraju.', '=Brakuje pielęgniarek w całym kraju.'],
      ['Leczenie przyniosło lepsze skutki, niż oczekiwano.', 'The treatment brought better results than expected.'],
      ['Dzięki szczepionce liczba zachorowań spadła o połowę.', 'Thanks to the vaccine, the number of cases fell by half.', 'Thanks to the vaccine the number of cases fell by half.'],
      ['Pacjenta wypisano ze szpitala wczoraj.', 'The patient was discharged from hospital yesterday.', 'The patient was discharged from the hospital yesterday.', 'The patient was released from hospital yesterday.', '=Wczoraj pacjenta wypisano ze szpitala.', '=Pacjenta wczoraj wypisano ze szpitala.', '=Wczoraj wypisano pacjenta ze szpitala.'],
    ]),
  ], { title: 'Wywiad', lines: [
    ['Dziennikarz', 'Pani doktor, czy to prawda, że śpimy coraz krócej?', 'Doctor, is it true that we are sleeping less and less?'],
    ['Lekarka', 'Tak. A im krócej śpimy, tym gorsze decyzje podejmujemy.', 'Yes. And the less we sleep, the worse the decisions we make.'],
    ['Dziennikarz', 'Na czym polegało badanie?', 'What did the study consist of?'],
    ['Lekarka', 'Poprosiliśmy sto osób, żeby zostawiały telefon poza sypialnią.', 'We asked a hundred people to leave their phone outside the bedroom.'],
    ['Dziennikarz', 'I jaki był wynik?', 'And what was the result?'],
    ['Lekarka', 'Spały o czterdzieści minut dłużej.', 'They slept forty minutes longer.'],
    ['Dziennikarz', 'Pani też tak robi?', 'Do you do that too?'],
    ['Lekarka', 'Próbuję. Ale lekarze to najgorsi pacjenci.', 'I try. But doctors are the worst patients.'],
  ], q: [['What did people have to do?', ['Leave the phone outside the bedroom', 'Stop drinking coffee', 'Walk every day']], ['How much longer did they sleep?', ['Forty minutes', 'Two hours', 'Ten minutes']], ['What does the doctor say about doctors?', ['They are the worst patients', 'They sleep well', 'They never get ill']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>Unless</h3>
    <p><b>chyba że</b> = unless: <b>Będzie za późno, chyba że zaczniemy działać.</b></p>
    <h3>More and more</h3>
    <p><b>coraz</b> + comparative: <b>coraz cieplej</b> = warmer and warmer, <b>coraz więcej</b> = more and more.</p>
    <h3>By 2050</h3>
    <p><b>do 2050 roku</b> = by 2050. Read the last two numbers as ordinals: <b>do dwa tysiące pięćdziesiątego roku</b>.</p>`, [
    L('The climate', [
      ['zmiana klimatu', 'climate change'],
      ['susza', 'drought'],
      ['powódź', 'flood'],
      ['topnieć', 'to melt'],
      ['upał', 'heatwave / heat', 'heatwave', 'heat'],
      ['zagrożenie', 'threat', 'danger'],
    ], [
      ['Lodowce topnieją coraz szybciej.', 'The glaciers are melting faster and faster.', 'Glaciers are melting faster and faster.', 'Glaciers are melting ever faster.', 'The glaciers are melting ever faster.'],
      ['Powodzie zdarzają się częściej niż dwadzieścia lat temu.', 'Floods happen more often than twenty years ago.', 'Floods occur more often than twenty years ago.', 'Floods happen more often than they did twenty years ago.', '~Powodzie zdarzają się częściej niż 20 lat temu.'],
      ['Z powodu suszy zabrakło wody.', 'Because of the drought, the water ran out.', 'Because of the drought there was no water.'],
      ['Będzie za późno, chyba że zaczniemy działać.', 'It will be too late unless we start to act.', 'It will be too late, unless we start acting.'],
      ['Upały męczą zwłaszcza osoby starsze.', 'Heatwaves are especially tiring for older people.', 'The heat is especially tiring for older people.'],
    ]),
    L('Energy', [
      ['węgiel', 'coal'],
      ['źródła odnawialne', 'renewable sources', 'renewables'],
      ['zużycie', 'consumption', 'use'],
      ['elektrownia', 'power station', 'power plant'],
      ['prąd', 'electricity / current', 'electricity', 'current'],
      ['marnować', 'to waste'],
    ], [
      ['Polska odchodzi od węgla.', 'Poland is moving away from coal.'],
      ['Marnujemy jedną trzecią żywności.', 'We waste a third of our food.', 'We waste one third of our food.'],
      ['Na dachu mamy panele słoneczne.', 'We have solar panels on the roof.', '=Mamy panele słoneczne na dachu.', '=Mamy na dachu panele słoneczne.'],
      ['Trzeba zmniejszyć zużycie energii.', 'We must reduce energy consumption.', 'We need to reduce energy consumption.', 'We have to reduce energy consumption.', 'We have to cut energy use.'],
      ['Wczoraj nie było prądu przez trzy godziny.', 'There was no electricity for three hours yesterday.', 'Yesterday there was no electricity for three hours.', 'The power was out for three hours yesterday.', 'We had no electricity for three hours yesterday.', '=Przez trzy godziny nie było wczoraj prądu.', '=Wczoraj przez trzy godziny nie było prądu.'],
      ['Prąd z wiatru jest coraz tańszy.', 'Electricity from wind is getting cheaper and cheaper.', 'Wind power is getting cheaper and cheaper.'],
    ]),
    L('Solutions', [
      ['rozwiązanie', 'solution'],
      ['oczyszczać', 'to purify / to clean', 'to purify', 'to clean'],
      ['środek', 'means / middle', 'means', 'middle', 'measure'],
      ['sadzić', 'to plant'],
      ['ponownie', 'again', 'once more'],
      ['zrównoważony', 'sustainable / balanced', 'sustainable', 'balanced'],
    ], [
      ['Drzewa oczyszczają powietrze.', 'Trees clean the air.', 'Trees purify the air.'],
      ['W jeden weekend posadzono tysiąc drzew.', 'A thousand trees were planted in one weekend.', 'In one weekend a thousand trees were planted.', '=Tysiąc drzew posadzono w jeden weekend.'],
      ['Lepiej używać ponownie, niż wyrzucać.', 'It is better to reuse than to throw away.'],
      ['Do 2050 roku miasto chce być neutralne dla klimatu.', 'By 2050 the city wants to be climate neutral.', 'The city wants to be climate neutral by 2050.', '=Miasto chce być neutralne dla klimatu do 2050 roku.'],
      ['Nie ma jednego prostego rozwiązania.', 'There is no single simple solution.', 'There is no one simple solution.'],
      ['Rząd zapowiedział pilne środki.', 'The government announced urgent measures.', 'The government has announced urgent measures.', 'The government has announced emergency measures.', 'The government announced emergency measures.'],
    ]),
  ], { title: 'Deszczówka', lines: [
    ['Wójt', 'Tego lata przez dwa tygodnie nie mieliśmy wody.', 'This summer we had no water for two weeks.'],
    ['Rolnik', 'A następne będzie gorsze, chyba że coś zrobimy.', 'And the next one will be worse unless we do something.'],
    ['Wójt', 'Proponuję zbierać deszczówkę z dachów.', 'I propose collecting rainwater from the roofs.'],
    ['Sąsiadka', 'A kto za to zapłaci?', 'And who will pay for it?'],
    ['Wójt', 'Połowę daje rząd, pod warunkiem że zaczniemy przed majem.', 'The government pays half, on condition that we start before May.'],
    ['Rolnik', 'Mój dziadek już tak robił. Mam jeszcze jego beczki.', 'My grandfather used to do that. I still have his barrels.'],
    ['Sąsiadka', 'Czyli to nie nowy pomysł, tylko bardzo stary.', 'So it is not a new idea but a very old one.'],
    ['Wójt', 'Najlepsze zwykle takie są.', 'The best ones usually are.'],
  ], q: [['What was the problem in summer?', ['There was no water', 'There was a fire', 'There was a flood']], ['When must they start?', ['Before May', 'After the summer', 'Next year']], ['Who already collected rainwater?', ["The farmer's grandfather", 'The mayor', 'The government']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>Not … but</h3>
    <p>After a negative, “but” is <b>lecz</b> or <b>tylko</b>: <b>Nie jest lekarzem, lecz nauczycielem.</b></p>
    <h3>Not only … but also</h3>
    <p><b>nie tylko …, ale także</b>: <b>Nie tylko pracuje, ale także studiuje.</b></p>
    <h3>The fact that</h3>
    <p><b>to, że …</b> turns a sentence into a noun, and <b>to</b> takes the case: <b>Dziękuję za to, że przyszedłeś. Mimo tego, że …</b></p>`, [
    L('Inequality', [
      ['nierówność', 'inequality'],
      ['bieda', 'poverty'],
      ['bogactwo', 'wealth'],
      ['przepaść', 'gulf / abyss', 'gulf', 'gap', 'abyss'],
      ['klasa średnia', 'middle class'],
      ['bezdomny', 'homeless'],
    ], [
      ['Przepaść między bogatymi a biednymi rośnie.', 'The gulf between rich and poor is growing.', 'The gap between rich and poor is growing.', 'The gap between the rich and the poor is growing.'],
      ['Nie wszyscy mają takie same szanse.', 'Not everyone has the same chances.', 'Not everyone has the same opportunities.', 'Not everyone has equal opportunities.', 'Not everybody has the same chances.', 'Not everybody has the same opportunities.'],
      ['Bieda to nie wybór, lecz pech.', 'Poverty is not a choice but bad luck.', 'Poverty is not a choice, but bad luck.'],
      ['Nierówność zaczyna się w szkole.', 'Inequality begins at school.', 'Inequality starts at school.'],
      ['Bogactwo skupia się w rękach nielicznych.', 'Wealth is concentrated in the hands of a few.', 'Wealth is concentrated in the hands of the few.'],
      ['Bezdomni nocują na dworcu.', 'Homeless people spend the night at the station.', 'The homeless sleep at the station.', 'Homeless people sleep at the station.'],
    ]),
    L('Migration', [
      ['ojczyzna', 'homeland', 'native country'],
      ['uchodźca', 'refugee'],
      ['emigracja', 'emigration'],
      ['tęsknić', 'to miss / to long for', 'to miss', 'to long for'],
      ['obcy', 'foreign / stranger', 'foreign', 'strange', 'stranger'],
      ['korzenie', 'roots'],
    ], [
      ['Tęsknię za ojczyzną, ale moje życie jest tutaj.', 'I miss my homeland, but my life is here.', 'I miss my home country, but my life is here.', 'I miss my country, but my life is here.', '=Tęsknię za ojczyzną, ale tutaj jest moje życie.'],
      ['Uchodźcy uciekli przed wojną.', 'The refugees fled the war.', 'The refugees fled from the war.', 'The refugees have fled the war.', 'Refugees fled from the war.'],
      ['Nie tylko pracuje, ale także studiuje.', 'She not only works but also studies.', 'He not only works but also studies.', 'She not only works, but also studies.', 'He not only works, but also studies.', 'She does not just work, she also studies.', 'He does not just work, he also studies.', '~Nie tylko pracuje, ale również studiuje.'],
      ['Nigdy nie stracił polskiego akcentu.', 'He never lost his Polish accent.'],
      ['Miliony Polaków mieszkają za granicą.', 'Millions of Poles live abroad.'],
      ['To, że się tu urodziłem, nie zmienia moich korzeni.', 'The fact that I was born here does not change my roots.', '~To, że się tu urodziłam, nie zmienia moich korzeni.'],
    ]),
    L('Generations', [
      ['pokolenie', 'generation'],
      ['młodzież', 'young people', 'youth'],
      ['wychować', 'to bring up', 'to raise'],
      ['dorastać', 'to grow up'],
      ['szacunek', 'respect'],
      ['dorosły', 'adult', 'grown-up'],
    ], [
      ['Każde pokolenie uważa, że następne jest gorsze.', 'Every generation thinks that the next one is worse.', 'Every generation thinks the next one is worse.'],
      ['Wychowali mnie dziadkowie.', 'My grandparents raised me.', 'My grandparents brought me up.', 'I was raised by my grandparents.', 'I was brought up by my grandparents.', '=Dziadkowie mnie wychowali.'],
      ['Dorastałem bez internetu i przeżyłem.', 'I grew up without the internet and survived.', 'I grew up without the internet and I survived.', '~Dorastałam bez internetu i przeżyłam.'],
      ['Młodzież nie jest leniwa, tylko inna.', 'Young people are not lazy, just different.', 'Young people are not lazy but different.'],
      ['Ten zwyczaj powoli zanika.', 'This custom is slowly dying out.', 'This custom is slowly disappearing.'],
    ]),
  ], { title: 'Skąd jesteś, babciu?', lines: [
    ['Wnuczka', 'Babciu, dlaczego przyjechałaś do tego kraju?', 'Grandma, why did you come to this country?'],
    ['Babcia', 'Bo w moim nie było pracy, tylko obietnice.', 'Because in mine there was no work, only promises.'],
    ['Wnuczka', 'Czy na początku było trudno?', 'Was it hard at first?'],
    ['Babcia', 'Najtrudniejszy był nie język, lecz cisza w niedziele.', 'The hardest thing was not the language but the silence on Sundays.'],
    ['Wnuczka', 'I nie chciałaś wrócić?', 'And did you not want to go back?'],
    ['Babcia', 'Wróciłam raz. Ulica była ta sama, ale ja nie.', 'I went back once. The street was the same, but I was not.'],
    ['Wnuczka', 'To skąd jesteś?', 'So where are you from?'],
    ['Babcia', 'Stamtąd, gdzie wy jesteście, kochanie.', 'From wherever you all are, darling.'],
  ], q: [['Why did the grandmother leave?', ['There was no work', 'There was a war', 'She wanted to study']], ['What was hardest?', ['Quiet Sundays', 'The language', 'The food']], ['Where does she feel she belongs?', ['With her family', 'In her old street', 'Nowhere']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>Accused of</h3>
    <p><b>oskarżony o</b> + accusative = accused of, <b>skazany na</b> + accusative = sentenced to, <b>winny</b> + genitive = guilty of.</p>
    <h3>Whoever, whatever</h3>
    <p>Add <b>-kolwiek</b>: <b>ktokolwiek</b> whoever, <b>cokolwiek</b> whatever, <b>gdziekolwiek</b> wherever. <b>Ktoś</b> = someone, <b>coś</b> = something.</p>
    <h3>Until</h3>
    <p><b>dopóki … nie</b> = until: <b>Czekaj, dopóki nie wrócę</b> = wait until I come back. The <b>nie</b> is not a negative here.</p>`, [
    L('Rights', [
      ['prawo człowieka', 'human right'],
      ['równość', 'equality'],
      ['protest', 'protest', 'demonstration'],
      ['domagać się', 'to demand'],
      ['głosować', 'to vote'],
      ['strajk', 'strike (labour)', 'strike'],
    ], [
      ['Tysiące ludzi domagały się równości.', 'Thousands of people demanded equality.', 'Thousands of people were demanding equality.', 'Thousands of people called for equality.'],
      ['Polki głosują od 1918 roku.', 'Polish women have voted since 1918.', 'Polish women have been voting since 1918.'],
      ['Pracownicy kolei ogłosili strajk.', 'The railway workers announced a strike.', 'Railway workers have announced a strike.'],
      ['Protest był pokojowy.', 'The protest was peaceful.', 'It was a peaceful protest.', 'The demonstration was peaceful.'],
      ['Dostęp do wody jest prawem człowieka.', 'Access to water is a human right.'],
      ['Każdy ma prawo do własnego zdania.', 'Everyone has the right to their own opinion.', 'Everybody has the right to their own opinion.', 'Everyone is entitled to their own opinion.', '~Każdy ma prawo do swojego zdania.'],
    ]),
    L('The courts', [
      ['sędzia', 'judge'],
      ['sąd', 'court'],
      ['winny', 'guilty'],
      ['niewinny', 'innocent'],
      ['skazać', 'to sentence', 'to convict'],
      ['oskarżony', 'accused', 'defendant'],
    ], [
      ['Sąd uznał go za niewinnego.', 'The court found him innocent.', 'The court found him not guilty.'],
      ['Skazano ją na dwa lata więzienia.', 'She was sentenced to two years in prison.', 'They sentenced her to two years in prison.', 'She got two years in prison.'],
      ['Nie ma wystarczających dowodów.', 'There is not enough evidence.', 'There is no sufficient evidence.', 'There is insufficient evidence.'],
      ['Każdy jest niewinny, dopóki nie udowodni mu się winy.', 'Everyone is innocent until proven guilty.', 'Everybody is innocent until proven guilty.'],
      ['Oskarżony nie przyznał się do winy.', 'The accused pleaded not guilty.', 'The defendant pleaded not guilty.', 'The accused did not admit guilt.'],
    ]),
    L('Crime', [
      ['ukraść', 'to steal'],
      ['złodziej', 'thief'],
      ['przestępstwo', 'crime', 'offence', 'offense'],
      ['ofiara', 'victim'],
      ['aresztować', 'to arrest'],
      ['podejrzany', 'suspicious / suspect', 'suspicious', 'suspect'],
    ], [
      ['Ukradli mi portfel w tramwaju.', 'My wallet was stolen on the tram.', 'They stole my wallet on the tram.', '=W tramwaju ukradli mi portfel.', '=Portfel mi ukradli w tramwaju.'],
      ['Policja aresztowała dwóch podejrzanych.', 'The police arrested two suspects.', 'The police have arrested two suspects.'],
      ['Złodziej wszedł przez balkon.', 'The thief got in through the balcony.', 'The thief came in through the balcony.', 'The thief entered through the balcony.', 'The burglar got in through the balcony.'],
      ['Ofiara nie chciała zeznawać.', 'The victim did not want to testify.'],
      ['Jazda po alkoholu to przestępstwo.', 'Drink-driving is a crime.', 'Drunk driving is a crime.'],
      ['Zgłosiłam kradzież na policji.', 'I reported the theft to the police.', '~Zgłosiłem kradzież na policji.'],
    ]),
  ], { title: 'Świadek', lines: [
    ['Policjant', 'Proszę powiedzieć, co pan widział wczoraj w nocy.', 'Please tell me what you saw last night.'],
    ['Świadek', 'Widziałem mężczyznę, który wychodził przez okno banku.', 'I saw a man coming out of the bank window.'],
    ['Policjant', 'Czy może go pan opisać?', 'Can you describe him?'],
    ['Świadek', 'Wysoki, w kapeluszu. Biegł tak, jakby bolała go noga.', 'Tall, in a hat. He ran as if his leg hurt.'],
    ['Policjant', 'Widział go pan wcześniej?', 'Had you seen him before?'],
    ['Świadek', 'Tak. To ochroniarz z tego banku.', 'Yes. He is the guard at that bank.'],
    ['Policjant', 'Jest pan pewien? To on do nas zadzwonił.', 'Are you sure? He is the one who called us.'],
    ['Świadek', 'To już pan wie, kogo zapytać.', 'Then you know who to ask.'],
  ], q: [['What was the man wearing?', ['A hat', 'A long coat', 'A mask']], ['How did he run?', ['As if his leg hurt', 'Very fast', 'Without shoes']], ['Who called the police?', ['The guard', 'The witness', 'The bank manager']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>If I had known</h3>
    <p>Polish uses the same form for present and past conditions: <b>Gdybym wiedział, nie zainwestowałbym</b> = if I had known, I would not have invested. Context shows the time.</p>
    <h3>Rise and fall</h3>
    <p><b>wzrosnąć o 5%</b> = rise by 5%, <b>spaść do 5%</b> = fall to 5%. <b>o</b> gives the difference, <b>do</b> the result.</p>
    <h3>Whatever happens</h3>
    <p><b>cokolwiek się stanie</b> or <b>bez względu na to, co się stanie</b> = whatever happens.</p>`, [
    L('Business', [
      ['wspólnik', 'business partner', 'partner'],
      ['inwestować', 'to invest'],
      ['zysk', 'profit'],
      ['konkurencja', 'competition'],
      ['klient', 'customer', 'client'],
      ['marka', 'brand'],
    ], [
      ['Mój wspólnik wyłożył połowę pieniędzy.', 'My partner put up half the money.', 'My partner put in half the money.'],
      ['Konkurencja obniżyła ceny.', 'The competition has lowered its prices.', 'The competition lowered its prices.', 'The competition lowered prices.'],
      ['Zysk inwestujemy w nowe maszyny.', 'We invest the profit in new machines.', 'We are investing the profit in new machines.'],
      ['Zadowolony klient to najlepsza reklama.', 'A satisfied customer is the best advertisement.', 'A happy customer is the best advertisement.'],
      ['Ta marka jest znana w całej Europie.', 'This brand is known throughout Europe.', 'This brand is known all over Europe.'],
    ]),
    L('Economic news', [
      ['gospodarka', 'economy'],
      ['inflacja', 'inflation'],
      ['kryzys', 'crisis'],
      ['wzrost', 'growth / height', 'growth', 'increase', 'height'],
      ['handel', 'trade'],
      ['wydatki', 'expenses', 'spending', 'expenditure'],
    ], [
      ['Inflacja zjada nasze oszczędności.', 'Inflation is eating up our savings.', 'Inflation eats our savings.'],
      ['Bezrobocie spadło o dwa procent.', 'Unemployment fell by two per cent.', 'Unemployment fell by two percent.', 'Unemployment has fallen by two percent.'],
      ['Wzrost był niższy, niż przewidywano.', 'Growth was lower than expected.', 'Growth was lower than predicted.', 'Growth was lower than forecast.'],
      ['Kraj wyszedł z kryzysu silniejszy.', 'The country came out of the crisis stronger.'],
      ['Rząd ogranicza wydatki.', 'The government is cutting spending.', 'The government is limiting spending.', 'The government is cutting its spending.', 'The government is reducing spending.'],
    ]),
    L('Starting a business', [
      ['przedsiębiorca', 'entrepreneur'],
      ['porażka', 'failure', 'defeat'],
      ['sukces', 'success'],
      ['założyć', 'to set up / to put on', 'to set up', 'to found', 'to put on'],
      ['negocjować', 'to negotiate'],
      ['straty', 'losses'],
    ], [
      ['Założyli firmę w garażu.', 'They set up the company in a garage.', 'They started the company in a garage.', 'They founded the company in a garage.', '=W garażu założyli firmę.'],
      ['Gdybym znał ryzyko, nie zainwestowałbym.', 'If I had known the risk, I would not have invested.', 'If I knew the risk, I would not invest.', 'Had I known the risk, I would not have invested.', '~Gdybym znała ryzyko, nie zainwestowałabym.'],
      ['Porażka nauczyła mnie więcej niż sukces.', 'Failure taught me more than success.'],
      ['W pierwszym roku mieliśmy same straty.', 'In the first year we had nothing but losses.', 'In the first year we only had losses.', 'We only made losses in the first year.', '~W pierwszym roku miałyśmy same straty.'],
      ['Cokolwiek się stanie, otwieramy w kwietniu.', 'Whatever happens, we are opening in April.', 'Whatever happens, we open in April.'],
      ['Negocjowali cenę do rana.', 'They negotiated the price until morning.'],
    ]),
  ], { title: 'Kawiarnia', lines: [
    ['Aneta', 'Rachunki się nie zgadzają. Znowu straciliśmy pieniądze.', 'The accounts do not add up. We have lost money again.'],
    ['Romek', 'Gdybyśmy nie kupili tej maszyny, byłoby lepiej.', 'If we had not bought that machine, it would be better.'],
    ['Aneta', 'To nie maszyna. Naprzeciwko otworzyli drugą kawiarnię.', 'It is not the machine. They have opened another café across the street.'],
    ['Romek', 'A może obniżymy ceny?', 'Maybe we should lower our prices?'],
    ['Aneta', 'Nie. Oni sprzedają kawę. My sprzedajemy miejsce, w którym chce się zostać.', 'No. They sell coffee. We sell a place where you want to stay.'],
    ['Romek', 'Moglibyśmy robić koncerty w czwartki.', 'We could hold concerts on Thursdays.'],
    ['Aneta', 'I kursy gotowania. Tego konkurencja nie ma.', 'And cooking classes. The competition does not have that.'],
    ['Romek', 'Cokolwiek się stanie, przynajmniej próbowaliśmy.', 'Whatever happens, at least we tried.'],
  ], q: [['What is the real problem, says Aneta?', ['A new competitor', 'An expensive machine', 'High rent']], ['What does she refuse to do?', ['Lower prices', 'Hold concerts', 'Buy a machine']], ['What will happen on Thursdays?', ['Concerts', 'Discounts', 'Cooking classes']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>To like, to please</h3>
    <p><b>podobać się</b> for looks and first impressions: <b>Podoba mi się ten film.</b> <b>Lubić</b> for lasting taste: <b>Lubię kino.</b></p>
    <h3>Similar to</h3>
    <p><b>podobny do</b> + genitive: <b>Jest podobna do matki.</b></p>
    <h3>Though, even though</h3>
    <p><b>choć</b> or <b>chociaż</b> = although. <b>Choćby</b> = even if: <b>Pójdę, choćby padało.</b></p>`, [
    L('Reviews', [
      ['recenzja', 'review'],
      ['fabuła', 'plot'],
      ['scenariusz', 'script', 'screenplay'],
      ['wzruszający', 'moving', 'touching'],
      ['rozczarować', 'to disappoint'],
      ['krytyk', 'critic'],
    ], [
      ['Krytycy byli surowi wobec tego filmu.', 'The critics were hard on this film.', 'The critics were harsh on this film.', 'The critics were hard on this movie.'],
      ['Fabuła jest prosta, ale scenariusz genialny.', 'The plot is simple, but the script is brilliant.', 'The plot is simple, but the screenplay is brilliant.'],
      ['Zakończenie mnie rozczarowało.', 'The ending disappointed me.', 'I was disappointed by the ending.', 'I was disappointed with the ending.', '=Rozczarowało mnie zakończenie.', '=Zakończenie rozczarowało mnie.'],
      ['Choć jest długa, warto ją przeczytać.', 'Although it is long, it is worth reading.', "Although it's long, it is worth reading.", 'Even though it is long, it is worth reading.', '~Chociaż jest długa, warto ją przeczytać.', '~Mimo że jest długa, warto ją przeczytać.'],
      ['To najbardziej wzruszająca scena w filmie.', 'It is the most moving scene in the film.', 'This is the most moving scene in the film.', 'It is the most moving scene in the movie.', 'This is the most moving scene in the movie.'],
    ]),
    L('Taste and style', [
      ['gust', 'taste (style)', 'taste'],
      ['styl', 'style'],
      ['piękno', 'beauty'],
      ['oryginalny', 'original'],
      ['prosty', 'simple / straight', 'simple', 'straight'],
      ['naśladować', 'to imitate'],
    ], [
      ['O gustach się nie dyskutuje.', 'There is no arguing about taste.', 'There is no accounting for taste.', 'You do not argue about taste.', 'You cannot argue about taste.'],
      ['Ma prosty, oszczędny styl.', 'She has a simple, economical style.', 'He has a simple, economical style.'],
      ['Zaczynał od naśladowania mistrzów.', 'He started by imitating the masters.'],
      ['Ta powieść jest podobna do poprzedniej.', 'This novel is similar to the previous one.'],
      ['Piękno jest w oku patrzącego.', 'Beauty is in the eye of the beholder.'],
    ]),
    L('Interpretation', [
      ['znaczenie', 'meaning / importance', 'meaning', 'importance'],
      ['symbol', 'symbol'],
      ['rzeźba', 'sculpture'],
      ['malarstwo', 'painting (the art)', 'painting'],
      ['wyobraźnia', 'imagination'],
      ['sugerować', 'to suggest'],
    ], [
      ['Każdy rozumie ten obraz inaczej.', 'Everyone understands this painting differently.', 'Everybody understands this painting differently.', 'Everyone understands this picture differently.', '=Każdy inaczej rozumie ten obraz.'],
      ['Czerwień sugeruje niebezpieczeństwo.', 'Red suggests danger.'],
      ['Rzeka jest symbolem upływu czasu.', 'The river is a symbol of the passage of time.', 'The river is a symbol of the passing of time.'],
      ['Co autor miał na myśli?', 'What did the author have in mind?', 'What did the author mean?'],
      ['Ta rzeźba nie ma jednego znaczenia.', 'This sculpture does not have one meaning.', 'This sculpture does not have a single meaning.'],
      ['Dzieci mają więcej wyobraźni niż dorośli.', 'Children have more imagination than adults.'],
    ]),
  ], { title: 'Recenzja', lines: [
    ['Gosia', 'Czytałeś już recenzję swojej sztuki?', 'Have you read the review of your play yet?'],
    ['Feliks', 'Boję się. Jest zła?', 'I am afraid to. Is it bad?'],
    ['Gosia', 'Pisze, że fabuła jest niejasna, ale aktorzy wspaniali.', 'He writes that the plot is unclear, but the actors are wonderful.'],
    ['Feliks', 'Niejasna! Na pewno zasnął.', 'Unclear! He must have fallen asleep.'],
    ['Gosia', 'Pisze też, że płakał w ostatniej scenie.', 'He also writes that he cried in the last scene.'],
    ['Feliks', 'Płakał? Naprawdę?', 'He cried? Really?'],
    ['Gosia', '„Od lat żadna sztuka mnie tak nie wzruszyła”, pisze.', '“No play has moved me so much in years”, he writes.'],
    ['Feliks', 'Jaki inteligentny człowiek. Zawsze to mówiłem.', 'What an intelligent man. I have always said so.'],
  ], q: [['What does the critic say about the plot?', ['It is unclear', 'It is boring', 'It is brilliant']], ['What did the critic do in the last scene?', ['He cried', 'He slept', 'He left']], ['Why does Feliks change his mind?', ['The play moved the critic', 'The critic apologised', 'Gosia convinced him']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Centuries and dates</h3>
    <p><b>w dziewiętnastym wieku</b> = in the 19th century, usually written <b>w XIX wieku</b>. <b>w latach sześćdziesiątych</b> = in the sixties.</p>
    <h3>Under partitions</h3>
    <p>Poland disappeared from the map from 1795 to 1918: the time of the <b>zabory</b>. Many books and songs refer to it.</p>
    <h3>Thanks to whom</h3>
    <p>Relative <b>który</b> takes any case: <b>człowiek, dzięki któremu żyję</b>; <b>dom, w którym się urodziłem</b>.</p>`, [
    L('History', [
      ['wojna', 'war'],
      ['wiek', 'century / age', 'century', 'age'],
      ['niepodległość', 'independence'],
      ['wojsko', 'army', 'military'],
      ['król', 'king'],
      ['powstanie', 'uprising / creation', 'uprising', 'creation'],
    ], [
      ['Wojna skończyła się w 1945 roku.', 'The war ended in 1945.', '=W 1945 roku skończyła się wojna.', '=Wojna w 1945 roku się skończyła.'],
      ['Polska odzyskała niepodległość w 1918 roku.', 'Poland regained independence in 1918.', 'Poland regained its independence in 1918.', '=W 1918 roku Polska odzyskała niepodległość.', '=Polska w 1918 roku odzyskała niepodległość.'],
      ['Zamek zbudowano w piętnastym wieku.', 'The castle was built in the fifteenth century.', '=W piętnastym wieku zbudowano zamek.'],
      ['Powstanie warszawskie trwało sześćdziesiąt trzy dni.', 'The Warsaw Uprising lasted sixty-three days.'],
      ['Moja rodzina uciekła z jedną walizką.', 'My family fled with one suitcase.'],
    ]),
    L('Traditions', [
      ['tradycja', 'tradition'],
      ['przodek', 'ancestor'],
      ['Wigilia', 'Christmas Eve'],
      ['opłatek', 'Christmas wafer', 'wafer'],
      ['rzemieślnik', 'craftsman'],
      ['duma', 'pride'],
    ], [
      ['W Wigilię dzielimy się opłatkiem.', 'On Christmas Eve we share the wafer.'],
      ['Przy stole zostawia się jedno wolne miejsce.', 'One empty place is left at the table.', 'One free place is left at the table.'],
      ['Pierwszego listopada odwiedzamy groby bliskich.', 'On the first of November we visit the graves of our loved ones.'],
      ['Mówią o swoim mieście z dumą.', 'They speak of their city with pride.', 'They talk about their city with pride.', 'They speak about their town with pride.'],
      ['Ta tradycja przetrwała dzięki młodym ludziom.', 'This tradition survived thanks to young people.', 'The tradition survived thanks to young people.'],
    ]),
    L('Identity', [
      ['tożsamość', 'identity'],
      ['należeć', 'to belong'],
      ['język ojczysty', 'mother tongue', 'native language'],
      ['mieszanka', 'mixture', 'mix'],
      ['naród', 'nation'],
      ['dziedzictwo', 'heritage'],
    ], [
      ['Kaszubski to język moich dziadków.', 'Kashubian is the language of my grandparents.', "Kashubian is my grandparents' language."],
      ['Jesteśmy mieszanką wielu kultur.', 'We are a mixture of many cultures.', 'We are a mix of many cultures.'],
      ['Czasem czuję, że nie należę do żadnego kraju.', 'Sometimes I feel that I do not belong to any country.', 'Sometimes I feel I do not belong to any country.', 'At times I feel that I do not belong to any country.', '~Czasami czuję, że nie należę do żadnego kraju.'],
      ['Polski jest moim językiem ojczystym.', 'Polish is my mother tongue.', 'Polish is my native language.'],
      ['Bez pamięci nie ma tożsamości.', 'Without memory there is no identity.'],
      ['Dom, w którym się urodziłem, już nie istnieje.', 'The house where I was born no longer exists.', 'The house in which I was born no longer exists.', '~Dom, w którym się urodziłam, już nie istnieje.'],
    ]),
  ], { title: 'Puste miejsce', lines: [
    ['Gość', 'Dla kogo jest ten talerz?', 'Who is this plate for?'],
    ['Pani Jadwiga', 'Dla niespodziewanego gościa. Taka tradycja.', 'For the unexpected guest. It is a tradition.'],
    ['Gość', 'I ktoś kiedyś przyszedł?', 'And has anyone ever come?'],
    ['Pani Jadwiga', 'Przez czterdzieści lat nikt.', 'In forty years, nobody.'],
    ['Gość', 'To trochę smutne.', 'That is a little sad.'],
    ['Pani Jadwiga', 'Mój mąż co roku mówił: „Zobaczysz, kiedyś ktoś zapuka”.', 'My husband said every year: “You will see, one day somebody will knock”.'],
    ['Gość', 'A ja się tylko zgubiłem na śniegu.', 'And I only got lost in the snow.'],
    ['Pani Jadwiga', 'Niech pan siada. Barszcz stygnie.', 'Do sit down. The beetroot soup is getting cold.'],
  ], q: [['Who is the empty plate for?', ['An unexpected guest', 'Her husband', 'Her son']], ['How many guests had come before?', ['None', 'Forty', 'One']], ['How did the visitor get there?', ['He got lost in the snow', 'He was invited', 'He is a neighbour']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Linking ideas</h3>
    <p><b>z jednej strony … z drugiej strony</b> = on the one hand … on the other, <b>jednak</b> = however, <b>zatem</b> = therefore, <b>poza tym</b> = besides.</p>
    <h3>It is not that</h3>
    <p><b>nie chodzi o to, że …, tylko …</b> = it is not that … but …: <b>Nie chodzi o cenę, tylko o zasady.</b></p>
    <h3>However much</h3>
    <p><b>choćbyś nie wiem jak prosił</b> or <b>bez względu na to, jak</b> = however much, no matter how.</p>`, [
    L('Making a case', [
      ['jednak', 'however', 'but'],
      ['zatem', 'therefore', 'thus', 'so'],
      ['poza tym', 'besides', 'apart from that'],
      ['zaleta', 'advantage', 'merit'],
      ['wada', 'disadvantage / fault', 'disadvantage', 'fault', 'drawback'],
      ['przekonać', 'to convince', 'to persuade'],
    ], [
      ['Z jednej strony jest tani, z drugiej zanieczyszcza powietrze.', 'On the one hand it is cheap, on the other it pollutes the air.', 'On one hand it is cheap, on the other it pollutes the air.'],
      ['Ten plan ma więcej zalet niż wad.', 'This plan has more advantages than disadvantages.'],
      ['Twoje argumenty mnie nie przekonują.', 'Your arguments do not convince me.', 'I am not convinced by your arguments.', '=Mnie twoje argumenty nie przekonują.', '=Nie przekonują mnie twoje argumenty.'],
      ['Dane są jasne, jednak nikt nie reaguje.', 'The data are clear, but nobody reacts.', 'The data is clear, however nobody reacts.', 'The data is clear, but nobody reacts.'],
      ['Jest drogi, a poza tym nie działa.', 'It is expensive, and besides, it does not work.', 'It is expensive and besides it does not work.', 'It is expensive, and what is more, it does not work.', 'It is expensive, and apart from that it does not work.'],
      ['Nie ma dowodów, zatem nie mogę go oskarżyć.', 'There is no evidence, therefore I cannot accuse him.', 'There is no evidence, so I cannot accuse him.', 'There is no proof, so I cannot accuse him.'],
    ]),
    L('Disagreeing politely', [
      ['nieporozumienie', 'misunderstanding'],
      ['szanować', 'to respect'],
      ['przerywać', 'to interrupt'],
      ['upierać się', 'to insist (stubbornly)', 'to insist'],
      ['mylić się', 'to be wrong', 'to be mistaken'],
      ['sprzeciw', 'objection', 'opposition'],
    ], [
      ['Szanuję twoje zdanie, ale go nie podzielam.', 'I respect your opinion, but I do not share it.'],
      ['Pozwól mi skończyć, nie przerywaj.', 'Let me finish, do not interrupt.', "Let me finish, don't interrupt."],
      ['Nie chodzi o cenę, tylko o zasady.', 'It is not about the price but about principles.', 'It is not about the price, it is about principles.'],
      ['To chyba nieporozumienie.', 'I think this is a misunderstanding.', 'It is probably a misunderstanding.', 'This is probably a misunderstanding.', 'That is probably a misunderstanding.', 'It must be a misunderstanding.'],
      ['Może się mylę, ale wątpię.', 'Maybe I am wrong, but I doubt it.', 'I may be wrong, but I doubt it.', 'Perhaps I am wrong, but I doubt it.', 'I might be wrong, but I doubt it.', '~Być może się mylę, ale wątpię.'],
      ['Bez względu na to, co powiesz, nie zmienię zdania.', 'No matter what you say, I will not change my mind.', 'Whatever you say, I will not change my mind.'],
    ]),
    L('Finding agreement', [
      ['kompromis', 'compromise'],
      ['porozumienie', 'agreement', 'understanding'],
      ['ustąpić', 'to give in', 'to give way', 'to yield'],
      ['spór', 'dispute'],
      ['rozwiązać', 'to solve / to untie', 'to solve', 'to untie'],
      ['propozycja', 'proposal', 'suggestion'],
    ], [
      ['Po sześciu godzinach osiągnięto porozumienie.', 'After six hours an agreement was reached.', 'An agreement was reached after six hours.'],
      ['Żadna ze stron nie chciała ustąpić.', 'Neither side wanted to give in.', 'Neither of the sides wanted to give way.'],
      ['Musimy znaleźć kompromis.', 'We have to find a compromise.', 'We must find a compromise.', 'We need to find a compromise.', 'We have to compromise.'],
      ['Spór rozwiązano dzięki rozmowie.', 'The dispute was solved by talking.', 'The dispute was resolved by talking.', 'The dispute was resolved thanks to a conversation.'],
      ['To rozsądna propozycja.', 'It is a reasonable proposal.', 'That is a reasonable proposal.', 'This is a reasonable suggestion.'],
    ]),
  ], { title: 'Pies', lines: [
    ['Córka', 'Z jednej strony pies to towarzystwo, z drugiej strony to ruch.', 'On the one hand a dog is company, on the other hand it is exercise.'],
    ['Ojciec', 'Widzę, że przygotowałaś argumenty.', 'I see you have prepared your arguments.'],
    ['Córka', 'Poza tym będę z nim wychodzić codziennie.', 'Besides, I will take it out every day.'],
    ['Ojciec', 'To samo mówiłaś o rybce, a rybka nie musiała wychodzić.', 'You said the same about the fish, and the fish did not need to go out.'],
    ['Córka', 'Miałam osiem lat. Dojrzałam.', 'I was eight. I have matured.'],
    ['Ojciec', 'Nie chodzi o to, że nie lubię psów. Dużo podróżujemy.', 'It is not that I do not like dogs. We travel a lot.'],
    ['Córka', 'A gdybyśmy w weekendy brali psa sąsiadki?', "What if we took the neighbour's dog at weekends?"],
    ['Ojciec', 'No, to jest kompromis.', 'Well, that is a compromise.'],
  ], q: [['What does the daughter want?', ['A dog', 'A fish', 'A trip']], ['Why is the father against it?', ['They travel a lot', 'He is allergic', 'Dogs are expensive']], ['What is the compromise?', ["Taking the neighbour's dog at weekends", 'Buying a smaller dog', 'Getting another fish']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'staram': '(I) try / apply (staram się o = I am applying for)', 'kierownika': 'manager', 'kandydaci': 'candidates', 'muszą': '(they) must',
  'znać': 'to know', 'języki': 'languages', 'zatrudniła': 'hired', 'nowych': 'new', 'osób': 'people / persons', 'przesłać': 'to send',
  'piątku': 'Friday', 'spełniam': '(I) meet (requirements)', 'zaledwie': 'barely / just', 'szefa': 'boss', 'podwyżkę': 'pay rise',
  'docenia': '(he, she) appreciates', 'przy': 'by / with / at', 'muzyce': 'music', 'szybciej': 'faster', 'zgodzę': '(I) will agree',
  'warunkiem': 'condition', 'dostanę': '(I) will get', 'zwolnili': '(they) fired', 'uprzedzenia': 'warning', 'złożyłam': '(I) handed in (woman)',
  'wypowiedzenie': 'notice (of leaving a job)', 'mimo': 'despite', 'ryzyka': 'risk', 'postanowił': '(he) decided', 'własną': 'own', 'firmę': 'company',
  'przechodzę': '(I) move on / go over', 'emeryturę': 'retirement', 'żałowałem': '(I) regretted (man)', 'odszedłem': '(I) left (man)',
  'podobno': 'apparently', 'złożyłaś': '(you) handed in (woman)', 'pracowałam': '(I) worked (woman)', 'jakby': 'as if', 'zależało': 'depended',
  'dostałaś': '(you) got (woman)', 'właśnie': 'exactly / just', 'zrozumiałam': '(I) understood (woman)', 'otwieram': '(I) open', 'piekarnię': 'bakery',
  'kuzynką': 'cousin', 'boję': '(I) am afraid', 'bardziej': 'more', 'bałam': '(I) was afraid (woman)', 'wielu': 'many', 'ludzi': 'people',
  'nagłówki': 'headlines', 'dziennikarka': 'journalist (woman)', 'ujawniła': 'revealed', 'źródła': 'source', 'żadna': 'no / none / neither',
  'całkiem': 'completely', 'bezstronna': 'impartial', 'według': 'according to', 'raportu': 'report', 'sytuacja': 'situation',
  'pogorszyła': 'got worse', 'rozpowszechniono': 'was spread', 'fałszywe': 'false', 'informacje': 'information', 'spędzamy': '(we) spend (time)',
  'mediach': 'media', 'społecznościowych': 'social', 'wątpię': '(I) doubt', 'prawdziwe': 'real', 'zanim': 'before', 'udostępnisz': '(you) will share',
  'sprawdź': 'check!', 'komentarzy': 'comments', 'artykułami': 'articles', 'być': 'to be', 'ankietowanych': 'those surveyed',
  'reklamy': 'advertisements', 'reklamach': 'advertisements', 'wpływają': '(they) influence', 'myślimy': '(we) think', 'ministra': 'minister',
  'wywołały': '(they) caused', 'punktu': 'point', 'widzenia': 'view', 'głosu': 'vote / voice', 'rekina': 'shark', 'metrze': 'metro',
  'udostępniłem': '(I) shared (man)', 'wszystkim': 'everyone', 'patryk': 'Patryk (name)', 'ono': 'it', 'wiadomościami': 'news',
  'zmyśla': '(it) makes up', 'wstyd': 'shame', 'sprawdziłaś': '(you) checked (woman)', 'poszukałam': '(I) looked for (woman)', 'oryginału': 'original',
  'zajęło': 'took (time)', 'minutę': 'minute', 'usuwam': '(I) delete', 'trwało': 'lasted', 'ponad': 'over', 'wyniki': 'results',
  'sprzeczne': 'contradictory', 'teorią': 'theory', 'dziełem': 'work (of)', 'przypadku': 'chance', 'naukowcy': 'scientists',
  'powtórzyli': '(they) repeated', 'eksperyment': 'experiment', 'maria': 'Maria (name)', 'skłodowska-curie': 'Skłodowska-Curie (scientist)',
  'odkryła': 'discovered', 'polon': 'polonium', 'rad': 'radium', 'trudno': 'hard', 'nawyki': 'habits', 'całego': 'whole', 'całym': 'whole',
  'całej': 'whole', 'życia': 'life', 'im': 'the (more, less …)', 'śpisz': '(you) sleep', 'palenie': 'smoking', 'szkodliwe': 'harmful',
  'zdrowia': 'health', 'zapobiega': 'prevents', 'chorobom': 'diseases', 'schudł': '(he) lost weight', 'głodując': 'starving', 'wizytę': 'appointment',
  'u': "at (someone's)", 'specjalisty': 'specialist', 'czeka': '(one) waits', 'miesiącami': 'for months', 'kraju': 'country', 'pielęgniarek': 'nurses',
  'przyniosło': 'brought', 'skutki': 'effects', 'oczekiwano': 'was expected', 'dzięki': 'thanks to', 'szczepionce': 'vaccine', 'liczba': 'number',
  'zachorowań': 'cases of illness', 'spadła': 'fell', 'spadło': 'fell', 'połowę': 'half', 'pacjenta': 'patient', 'wypisano': 'was discharged',
  'szpitala': 'hospital', 'doktor': 'doctor', 'śpimy': '(we) sleep', 'coraz': 'more and more', 'krócej': 'shorter (time)', 'gorsze': 'worse',
  'decyzje': 'decisions', 'podejmujemy': '(we) take / make', 'polegało': 'consisted', 'poprosiliśmy': '(we) asked', 'zostawiały': '(they) left',
  'poza': 'outside / besides', 'sypialnią': 'bedroom', 'spały': '(they) slept', 'dłużej': 'longer', 'próbuję': '(I) try', 'lekarze': 'doctors',
  'najgorsi': 'the worst', 'pacjenci': 'patients', 'lodowce': 'glaciers', 'topnieją': '(they) melt', 'powodzie': 'floods', 'zdarzają': '(they) happen',
  'częściej': 'more often', 'suszy': 'drought', 'zabrakło': 'ran out', 'późno': 'late', 'chyba': 'probably (chyba że = unless)',
  'zaczniemy': '(we) will start', 'działać': 'to act', 'upały': 'heatwaves', 'męczą': '(they) tire', 'zwłaszcza': 'especially', 'osoby': 'people',
  'starsze': 'elderly', 'odchodzi': 'is leaving', 'węgla': 'coal', 'marnujemy': '(we) waste', 'trzecią': 'third', 'żywności': 'food',
  'panele': 'panels', 'słoneczne': 'solar', 'zmniejszyć': 'to reduce', 'energii': 'energy', 'prądu': 'electricity', 'przez': 'through / for / by',
  'wiatru': 'wind', 'tańszy': 'cheaper', 'drzewa': 'trees', 'drzew': 'trees', 'oczyszczają': '(they) purify', 'posadzono': 'were planted',
  'tysiąc': 'thousand', 'używać': 'to use', 'wyrzucać': 'to throw away', '2050': 'two thousand and fifty', 'chce': '(he, she) wants',
  'neutralne': 'neutral', 'klimatu': 'climate', 'prostego': 'simple', 'prosta': 'simple', 'rozwiązania': 'solution', 'rząd': 'government',
  'zapowiedział': 'announced', 'pilne': 'urgent', 'środki': 'measures', 'tygodnie': 'weeks', 'mieliśmy': '(we) had', 'następne': 'next',
  'zrobimy': '(we) will do', 'proponuję': '(I) propose', 'deszczówkę': 'rainwater', 'dachów': 'roofs', 'zapłaci': 'will pay', 'daje': 'gives',
  'majem': 'May', 'robił': '(he) did', 'jego': 'his', 'beczki': 'barrels', 'pomysł': 'idea', 'najlepsze': 'the best', 'zwykle': 'usually',
  'takie': 'such / the same', 'taka': 'such / the same', 'bogatymi': 'the rich', 'biednymi': 'the poor', 'rośnie': 'is growing',
  'same': 'the same / only', 'szanse': 'chances', 'wybór': 'choice', 'lecz': 'but', 'pech': 'bad luck', 'zaczyna': 'begins',
  'skupia': 'is concentrated', 'rękach': 'hands', 'nielicznych': 'the few', 'bezdomni': 'the homeless', 'nocują': '(they) spend the night',
  'dworcu': 'station', 'tęsknię': '(I) miss', 'ojczyzną': 'homeland', 'uchodźcy': 'refugees', 'uciekli': '(they) fled', 'wojną': 'war',
  'także': 'also', 'studiuje': 'studies', 'stracił': '(he) lost', 'akcentu': 'accent', 'miliony': 'millions', 'polaków': 'Poles',
  'mieszkają': '(they) live', 'zmienia': 'changes', 'moich': 'my', 'korzeni': 'roots', 'każde': 'every / each', 'uważa': 'considers',
  'wychowali': '(they) brought up', 'dziadkowie': 'grandparents', 'dziadków': 'grandparents', 'dorastałem': '(I) grew up (man)',
  'internetu': 'internet', 'przeżyłem': '(I) survived (man)', 'leniwa': 'lazy', 'inna': 'different', 'zwyczaj': 'custom', 'zanika': 'is dying out',
  'przyjechałaś': '(you) came (woman)', 'obietnice': 'promises', 'najtrudniejszy': 'the hardest', 'cisza': 'silence', 'niedziele': 'Sundays',
  'chciałaś': '(you) wanted (woman)', 'wrócić': 'to go back', 'wróciłam': '(I) went back (woman)', 'sama': 'the same / alone', 'stamtąd': 'from there',
  'wy': 'you (all)', 'jesteście': '(you all) are', 'kochanie': 'darling', 'domagały': '(they) demanded', 'równości': 'equality',
  'polki': 'Polish women', 'głosują': '(they) vote', '1918': 'nineteen eighteen', 'pracownicy': 'employees', 'kolei': 'railway',
  'ogłosili': '(they) announced', 'pokojowy': 'peaceful', 'dostęp': 'access', 'prawem': 'right', 'człowieka': 'human being',
  'każdy': 'everyone / each', 'własnego': 'own', 'zdania': 'opinion', 'uznał': 'found / recognised (as)', 'niewinnego': 'innocent',
  'skazano': 'was sentenced', 'więzienia': 'prison', 'wystarczających': 'sufficient', 'dowodów': 'evidence', 'dopóki': 'as long as / until',
  'udowodni': 'will prove', 'winy': 'guilt', 'przyznał': 'admitted (przyznać się = to admit)', 'ukradli': '(they) stole', 'tramwaju': 'tram',
  'aresztowała': 'arrested', 'podejrzanych': 'suspects', 'wszedł': 'came in', 'balkon': 'balcony', 'chciała': '(she) wanted', 'zeznawać': 'to testify',
  'jazda': 'driving', 'zgłosiłam': '(I) reported (woman)', 'kradzież': 'theft', 'policji': 'police', 'widział': '(he) saw',
  'widziałem': '(I) saw (man)', 'mężczyznę': 'man', 'wychodził': 'was coming out', 'opisać': 'to describe', 'kapeluszu': 'hat', 'biegł': '(he) ran',
  'bolała': 'hurt', 'ochroniarz': 'guard', 'pewien': 'sure', 'zadzwonił': '(he) called', 'wyłożył': 'put up (money)', 'obniżyła': 'lowered',
  'inwestujemy': '(we) invest', 'maszyny': 'machines', 'zadowolony': 'satisfied', 'reklama': 'advertisement', 'znana': 'well known',
  'europie': 'Europe', 'zjada': 'eats up', 'nasze': 'our', 'procent': 'per cent', 'niższy': 'lower', 'przewidywano': 'was predicted',
  'kryzysu': 'crisis', 'silniejszy': 'stronger', 'ogranicza': 'limits', 'założyli': '(they) founded', 'garażu': 'garage', 'znał': '(he) knew',
  'zainwestowałbym': '(I) would invest (man)', 'nauczyła': 'taught', 'pierwszym': 'first', 'cokolwiek': 'whatever', 'stanie': 'happens',
  'otwieramy': '(we) open', 'kwietniu': 'April', 'negocjowali': '(they) negotiated', 'rana': 'morning', 'zgadzają': '(they) agree / add up',
  'straciliśmy': '(we) lost', 'gdybyśmy': 'if we', 'kupili': '(they) bought', 'byłoby': '(it) would be', 'maszyna': 'machine',
  'naprzeciwko': 'opposite', 'otworzyli': '(they) opened', 'drugą': 'second / other', 'drugiej': 'second / other', 'kawiarnię': 'café',
  'obniżymy': '(we) will lower', 'sprzedają': '(they) sell', 'my': 'we', 'sprzedajemy': '(we) sell', 'którym': 'which', 'moglibyśmy': '(we) could',
  'koncerty': 'concerts', 'czwartki': 'Thursdays', 'kursy': 'courses', 'przynajmniej': 'at least', 'próbowaliśmy': '(we) tried', 'krytycy': 'critics',
  'byli': '(they) were', 'surowi': 'harsh', 'filmu': 'film', 'filmie': 'film', 'genialny': 'brilliant', 'zakończenie': 'ending',
  'rozczarowało': 'disappointed', 'choć': 'although', 'wzruszająca': 'moving', 'gustach': 'tastes', 'dyskutuje': '(one) discusses',
  'oszczędny': 'economical', 'zaczynał': '(he) started', 'naśladowania': 'imitating', 'mistrzów': 'masters', 'podobna': 'similar',
  'poprzedniej': 'previous', 'oku': 'eye', 'patrzącego': 'the one who looks', 'rozumie': 'understands', 'inaczej': 'differently',
  'czerwień': 'red (the colour)', 'sugeruje': 'suggests', 'niebezpieczeństwo': 'danger', 'symbolem': 'symbol', 'upływu': 'passage (of time)',
  'autor': 'author', 'myśli': 'thought / mind', 'znaczenia': 'meaning', 'wyobraźni': 'imagination', 'dorośli': 'adults',
  'czytałeś': '(you) read (man)', 'recenzję': 'review', 'sztuki': 'play / art', 'pisze': 'writes', 'niejasna': 'unclear', 'aktorzy': 'actors',
  'wspaniali': 'wonderful', 'zasnął': '(he) fell asleep', 'płakał': '(he) cried', 'ostatniej': 'last', 'scenie': 'scene',
  'wzruszyła': 'moved (emotionally)', 'inteligentny': 'intelligent', 'mówiłem': '(I) said (man)', 'oskarżyć': 'to accuse',
  '1945': 'nineteen forty-five', 'odzyskała': 'regained', 'piętnastym': 'fifteenth', 'wieku': 'century', 'warszawskie': 'Warsaw (adj.)',
  'rodzina': 'family', 'uciekła': 'fled', 'żadnego': 'any / no', 'walizką': 'suitcase', 'wigilię': 'Christmas Eve', 'dzielimy': '(we) share', 'opłatkiem': 'Christmas wafer',
  'zostawia': 'is left', 'jedno': 'one', 'jednej': 'one', 'wolne': 'free / empty', 'listopada': 'November', 'odwiedzamy': '(we) visit',
  'groby': 'graves', 'bliskich': 'loved ones', 'mówią': '(they) speak', 'swoim': "one's own", 'dumą': 'pride', 'przetrwała': 'survived',
  'młodym': 'young', 'kaszubski': 'Kashubian (language of northern Poland)', 'mieszanką': 'mixture', 'kultur': 'cultures', 'czasem': 'sometimes',
  'nigdzie': 'nowhere', 'należę': '(I) belong', 'językiem': 'language', 'ojczystym': 'native', 'pamięci': 'memory', 'tożsamości': 'identity',
  'istnieje': 'exists', 'niespodziewanego': 'unexpected', 'gościa': 'guest', 'ktoś': 'somebody', 'przyszedł': 'came', 'smutne': 'sad',
  'zobaczysz': 'you will see', 'zapuka': 'will knock', 'zgubiłem': 'got lost (man)', 'śniegu': 'snow', 'niech': 'let (polite command)',
  'siada': 'sits down', 'barszcz': 'beetroot soup', 'stygnie': 'is getting cold', 'zanieczyszcza': 'pollutes', 'zalet': 'advantages',
  'wad': 'disadvantages', 'argumenty': 'arguments', 'przekonują': '(they) convince', 'dane': 'data', 'jasne': 'clear', 'reaguje': 'reacts',
  'szanuję': '(I) respect', 'podzielam': '(I) share (a view)', 'pozwól': 'let / allow', 'skończyć': 'to finish', 'przerywaj': '(do not) interrupt',
  'chodzi': 'is about (chodzi o = it is about)', 'zasady': 'principles', 'mylę': 'am wrong', 'względu': 'regard (bez względu na = regardless of)',
  'powiesz': '(you) will say', 'zmienię': '(I) will change', 'godzinach': 'hours', 'osiągnięto': 'was reached', 'stron': 'sides', 'znaleźć': 'to find',
  'rozwiązano': 'was solved', 'rozmowie': 'conversation', 'rozsądna': 'reasonable', 'towarzystwo': 'company',
  'przygotowałaś': '(you) prepared (woman)', 'wychodzić': 'to go out', 'samo': 'the same', 'mówiłaś': '(you) said (woman)', 'rybce': 'little fish',
  'rybka': 'little fish', 'musiała': 'had to', 'osiem': 'eight', 'dojrzałam': '(I) matured (woman)', 'psów': 'dogs', 'podróżujemy': '(we) travel',
  'brali': '(they) took', 'sąsiadki': 'neighbour', 'no': 'well (filler)',
});
})();
