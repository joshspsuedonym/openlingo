// OpenLingo: Polish course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as pl.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.pl;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>Particles of tone</h3>
    <p><b>chyba</b> (I think), <b>raczej</b> (rather), <b>niby</b> (supposedly), <b>bodaj</b> (if I am not mistaken) and <b>poniekąd</b> (in a way) soften a claim. Leaving them out can sound harsh.</p>
    <h3>Not bad = good</h3>
    <p>Understatement is normal praise: <b>nie najgorzej</b> = not the worst, that is, quite well. <b>Może być</b> = it will do.</p>
    <h3>Irony signals</h3>
    <p><b>No pięknie!</b> or <b>Ładna historia!</b> usually mean the opposite: “Oh, great.”</p>`, [
    L('Hedging', [
      ['poniekąd', 'in a way', 'in a sense'],
      ['bodaj', 'if I am not mistaken', 'perhaps'],
      ['raczej', 'rather', 'more likely'],
      ['o ile wiem', 'as far as I know'],
      ['bez mała', 'almost (literary)', 'almost', 'nearly'],
    ], [
      ['Ma poniekąd rację.', 'He is right, in a way.', 'In a way, he is right.', 'She is right, in a way.', 'In a way, she is right.', '=Poniekąd ma rację.'],
      ['O ile wiem, nikt tego nie sprawdził.', 'As far as I know, nobody has checked it.', 'As far as I know, nobody checked it.', 'As far as I know, no one has checked it.', 'As far as I know, no one checked it.'],
      ['To raczej nie był przypadek.', 'It was probably not a coincidence.', 'That was hardly a coincidence.'],
      ['Czekaliśmy bez mała trzy godziny.', 'We waited for almost three hours.', 'We waited nearly three hours.', 'We waited almost three hours.', 'We waited for nearly three hours.', '~Czekałyśmy bez mała trzy godziny.'],
      ['Śmiem wątpić.', 'I beg to differ.', 'I dare to doubt it.'],
    ]),
    L('Irony', [
      ['z przekąsem', 'sarcastically / wryly', 'sarcastically', 'wryly', 'ironically'],
      ['aluzja', 'allusion', 'hint'],
      ['drwić', 'to mock', 'to jeer'],
      ['niby', 'supposedly / as if', 'supposedly', 'as if'],
      ['dwuznaczny', 'ambiguous'],
    ], [
      ['„Geniusz”, powiedziała z przekąsem.', 'She said sarcastically: “A genius”.', '“Genius,” she said wryly.'],
      ['Niby pomaga, a tylko przeszkadza.', 'He is supposedly helping, but he is only in the way.', 'She is supposedly helping, but she is only getting in the way.'],
      ['Nie zrozumiał aluzji.', 'He did not get the hint.', 'He did not understand the allusion.', 'He did not take the hint.'],
      ['Żart był dwuznaczny i nikt się nie zaśmiał.', 'The joke was ambiguous and nobody laughed.'],
    ]),
    L('Understatement', [
      ['niedopowiedzenie', 'understatement / something left unsaid', 'understatement'],
      ['oględnie', 'tactfully', 'guardedly'],
      ['powściągliwy', 'restrained', 'reserved'],
      ['nie najgorzej', 'not too badly', 'not bad'],
      ['mówiąc delikatnie', 'to put it mildly'],
    ], [
      ['Mówiąc delikatnie, nie był zachwycony.', 'To put it mildly, he was not delighted.', 'To put it mildly, he was not thrilled.'],
      ['„Nie najgorzej” to u niej najwyższa pochwała.', 'Her highest praise is “not too bad”.', 'From her, “not too bad” is the highest praise.'],
      ['Wyraził się bardzo oględnie.', 'He expressed himself very tactfully.', 'He put it very tactfully.', 'He expressed himself very guardedly.'],
      ['Jej proza żyje niedopowiedzeniami.', 'Her prose lives on what is left unsaid.', 'Her prose thrives on things left unsaid.'],
      ['Jest powściągliwy w pochwałach.', 'He is sparing with praise.', 'He is restrained in his praise.'],
    ]),
  ], { title: 'Kolacja u teściowej', lines: [
    ['Teściowa', 'I jak pierogi?', 'So, how are the pierogi?'],
    ['Bartek', 'Nie najgorsze.', 'Not the worst.'],
    ['Teściowa', 'Nie najgorsze?', 'Not the worst?'],
    ['Agata', 'Mamo, on jest z Poznania. To znaczy, że są wyśmienite.', 'Mum, he is from Poznań. That means they are exquisite.'],
    ['Teściowa', 'A co mówi, jak mu nie smakuje?', 'And what does he say when he does not like something?'],
    ['Agata', '„Ciekawe”.', '“Interesting”.'],
    ['Teściowa', 'Wczoraj powiedział, że moja zupa jest ciekawa.', 'Yesterday he said that my soup was interesting.'],
    ['Bartek', 'To ja może pozmywam.', 'Maybe I will do the washing-up.'],
  ], q: [['What does “not the worst” mean from Bartek?', ['It is excellent', 'It is bad', 'He is not hungry']], ['What does he say when he dislikes food?', ['Interesting', 'Nothing', 'Not the worst']], ['What did he say about the soup?', ['It was interesting', 'It was exquisite', 'It was salty']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>The author's “we”</h3>
    <p>Polish papers avoid “I”: <b>w pracy przedstawiono</b> (the paper presents), <b>przyjęto, że</b> (it was assumed that), <b>jak widzimy</b>.</p>
    <h3>Signposts</h3>
    <p><b>po pierwsze, po drugie</b> firstly, secondly; <b>co więcej</b> what is more; <b>innymi słowy</b> in other words; <b>reasumując</b> to sum up.</p>
    <h3>Commas</h3>
    <p>A comma comes before every clause with <b>że, który, aby, ponieważ, gdy</b>. It follows grammar, not breathing.</p>`, [
    L('Structure', [
      ['wstęp', 'introduction / admission', 'introduction', 'admission'],
      ['przypis', 'footnote'],
      ['streszczenie', 'abstract / summary', 'abstract', 'summary'],
      ['reasumując', 'to sum up', 'in summary'],
      ['rozprawa', 'dissertation / (court) hearing', 'dissertation', 'treatise', 'hearing'],
    ], [
      ['We wstępie przedstawiono cel pracy.', 'The introduction presents the aim of the paper.', 'The aim of the paper is presented in the introduction.'],
      ['Najciekawsze rzeczy kryją się w przypisach.', 'The most interesting things are hidden in the footnotes.'],
      ['Streszczenie nie może przekraczać jednej strony.', 'The abstract may not exceed one page.', 'The abstract must not exceed one page.'],
      ['Reasumując, hipotezy nie potwierdzono.', 'To sum up, the hypothesis was not confirmed.', 'In summary, the hypothesis was not confirmed.'],
    ]),
    L('Argument', [
      ['hipoteza', 'hypothesis'],
      ['założenie', 'assumption', 'premise'],
      ['wnioskować', 'to infer', 'to conclude'],
      ['niezbity', 'irrefutable', 'indisputable'],
      ['wykazać', 'to demonstrate', 'to show'],
    ], [
      ['Całe rozumowanie opiera się na błędnym założeniu.', 'The whole line of reasoning rests on a false assumption.', 'The whole argument is based on a false assumption.'],
      ['Z tych danych nie można wnioskować o przyczynach.', 'One cannot infer causes from these data.', 'You cannot infer causes from this data.'],
      ['Autorka wykazała, że różnica jest istotna.', 'The author demonstrated that the difference is significant.', 'The author showed that the difference is significant.'],
      ['Przedstawił niezbite dowody.', 'He presented irrefutable evidence.', 'He presented irrefutable proof.'],
    ]),
    L('Sources', [
      ['cytat', 'quotation', 'quote'],
      ['powoływać się', 'to cite', 'to refer to', 'to invoke'],
      ['bibliografia', 'bibliography'],
      ['plagiat', 'plagiarism'],
      ['wiarygodny', 'reliable', 'credible'],
    ], [
      ['Powołuje się na źródła, których nikt nie widział.', 'He cites sources that nobody has seen.', 'She cites sources that nobody has seen.'],
      ['Cytat wyrwano z kontekstu.', 'The quotation was taken out of context.', 'The quote was taken out of context.'],
      ['Bibliografia liczy sto pozycji.', 'The bibliography has a hundred items.', 'The bibliography contains one hundred entries.'],
      ['Oskarżono go o plagiat.', 'He was accused of plagiarism.'],
      ['To mało wiarygodne źródło.', 'It is not a very reliable source.', 'This is not a very reliable source.'],
    ]),
  ], { title: 'Promotorka', lines: [
    ['Promotorka', 'Przeczytałam pana rozdział.', 'I have read your chapter.'],
    ['Doktorant', 'I co pani profesor sądzi?', 'And what do you think, Professor?'],
    ['Promotorka', 'Pierwsze zdanie ma dziewięćdziesiąt słów.', 'The first sentence has ninety words.'],
    ['Doktorant', 'Chciałem być precyzyjny.', 'I wanted to be precise.'],
    ['Promotorka', 'Orzeczenia szukałam do drugiej strony.', 'I was looking for the verb until the second page.'],
    ['Doktorant', 'Znalazła je pani?', 'Did you find it?'],
    ['Promotorka', 'W przypisie.', 'In a footnote.'],
  ], q: [['What is wrong with the first sentence?', ['It is far too long', 'It is copied', 'It has no subject']], ['What was the supervisor looking for?', ['The verb', 'The title', 'A quotation']], ['Where did she find it?', ['In a footnote', 'On the first page', 'In the bibliography']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Softening a refusal</h3>
    <p><b>obawiam się, że …</b> = I am afraid that, <b>nie sposób się zgodzić z …</b> = one cannot agree with, <b>pozwolę sobie zauważyć</b> = allow me to point out.</p>
    <h3>Provided that</h3>
    <p><b>o ile</b> = provided that, <b>pod warunkiem że</b> = on condition that, <b>chyba że</b> = unless.</p>
    <h3>Give and take</h3>
    <p><b>pójść komuś na rękę</b> = to accommodate somebody; <b>postawić na swoim</b> = to get one's way.</p>`, [
    L('At the table', [
      ['ustępstwo', 'concession'],
      ['stawka', 'stake / rate', 'stake', 'rate'],
      ['impas', 'deadlock', 'impasse', 'stalemate'],
      ['targować się', 'to haggle', 'to bargain'],
      ['postawić na swoim', "to get one's own way", 'to get your way'],
    ], [
      ['Każde ustępstwo ma swoją cenę.', 'Every concession has its price.'],
      ['Rozmowy utknęły w impasie.', 'The talks have reached a deadlock.', 'The talks are stuck in a deadlock.', 'The talks reached an impasse.'],
      ['Zawsze musi postawić na swoim.', 'She always has to get her own way.', 'He always has to get his own way.'],
      ['Stawka jest zbyt wysoka, żeby się spieszyć.', 'The stakes are too high to rush.'],
    ]),
    L('Diplomacy', [
      ['rozejm', 'truce', 'ceasefire'],
      ['rzecznik', 'spokesperson', 'spokesman'],
      ['zerwać', 'to break off', 'to sever', 'to tear off'],
      ['poufny', 'confidential'],
      ['kuluary', 'behind the scenes (lobby)', 'behind the scenes', 'lobby', 'corridors'],
    ], [
      ['Rzecznik odmówił komentarza.', 'The spokesperson declined to comment.', 'The spokesman declined to comment.'],
      ['Najważniejsze ustalenia zapadają w kuluarach.', 'The most important arrangements are made behind the scenes.', 'The most important decisions are made behind the scenes.'],
      ['Oba państwa zerwały stosunki dyplomatyczne.', 'The two states broke off diplomatic relations.', 'Both states severed diplomatic relations.'],
      ['Rozejm przetrwał zaledwie dobę.', 'The truce lasted barely a day.', 'The ceasefire lasted barely twenty-four hours.'],
    ]),
    L('Compromise', [
      ['ugoda', 'settlement'],
      ['obopólny', 'mutual'],
      ['pójść na rękę', 'to accommodate (someone)', 'to accommodate', 'to meet halfway'],
      ['wilk syty i owca cała', 'everyone is happy (the wolf is full and the sheep is whole)', 'everyone is happy'],
      ['ugrać', 'to gain (in negotiation)', 'to gain', 'to win'],
    ], [
      ['Zawarto ugodę na korzyść obu stron.', 'A settlement was reached to the benefit of both sides.', 'A settlement was reached that benefits both sides.'],
      ['Wydawca poszedł autorce na rękę.', 'The publisher accommodated the author.', 'The publisher met the author halfway.'],
      ['Więcej już nie ugramy.', 'We will not gain any more.', 'We are not going to gain anything more.'],
      ['Lepszy chudy kompromis niż tłusty proces.', 'Better a lean compromise than a fat lawsuit.', 'A lean compromise is better than a fat lawsuit.'],
      ['Rozstali się za obopólną zgodą.', 'They parted by mutual agreement.', 'They parted by mutual consent.'],
    ]),
  ], { title: 'Pchli targ', lines: [
    ['Kupująca', 'Ile za ten zegar?', 'How much for this clock?'],
    ['Sprzedawca', 'Trzysta. To antyk.', 'Three hundred. It is an antique.'],
    ['Kupująca', 'Z tyłu jest napisane „Made in China”.', 'On the back it says “Made in China”.'],
    ['Sprzedawca', 'Chiny to bardzo stara cywilizacja.', 'China is a very old civilisation.'],
    ['Kupująca', 'Pięćdziesiąt.', 'Fifty.'],
    ['Sprzedawca', 'Sto i dorzucę historię o hrabinie.', 'A hundred, and I will throw in a story about a countess.'],
    ['Kupująca', 'Osiemdziesiąt, ale historia ma być smutna.', 'Eighty, but the story has to be sad.'],
    ['Sprzedawca', 'Hrabina też się targowała.', 'The countess used to haggle too.'],
  ], q: [['What gives the clock away?', ['It says “Made in China”', 'It does not work', 'It has no hands']], ['What does the seller offer to add?', ['A story', 'A box', 'A second clock']], ['What does the buyer demand?', ['A sad story', 'A receipt', 'A guarantee']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Court formulas</h3>
    <p><b>Wysoki Sądzie</b> = Your Honour, <b>w imieniu Rzeczypospolitej Polskiej</b> = in the name of the Republic of Poland (every verdict opens with it), <b>wnoszę o</b> = I move for.</p>
    <h3>Charge and article</h3>
    <p><b>zarzut</b> + genitive = a charge of: <b>zarzut kradzieży</b>. <b>z artykułu 278</b> = under article 278.</p>
    <h3>Beyond doubt</h3>
    <p><b>nie ulega wątpliwości, że …</b> = there is no doubt that; <b>ponad wszelką wątpliwość</b> = beyond all doubt.</p>`, [
    L('The trial', [
      ['prokurator', 'prosecutor'],
      ['obrońca', 'defence counsel', 'defender', 'defense counsel'],
      ['zarzut', 'charge / reproach', 'charge', 'accusation', 'reproach'],
      ['zeznanie', 'testimony'],
      ['ława oskarżonych', 'dock (in court)', 'dock'],
    ], [
      ['Prokurator zażądał pięciu lat więzienia.', 'The prosecutor demanded five years in prison.'],
      ['Obrońca wniósł o uniewinnienie.', 'The defence counsel moved for an acquittal.', 'The defence moved for acquittal.', 'The defense moved for acquittal.'],
      ['Zeznania świadków wzajemnie się wykluczają.', "The witnesses' testimonies contradict each other.", "The witnesses' statements are mutually exclusive."],
      ['Postawiono mu zarzut oszustwa.', 'He was charged with fraud.'],
    ]),
    L('Evidence', [
      ['poszlaka', 'circumstantial evidence', 'clue'],
      ['alibi', 'alibi'],
      ['odcisk palca', 'fingerprint'],
      ['krzywoprzysięstwo', 'perjury'],
      ['wątpliwość', 'doubt (noun)', 'doubt'],
    ], [
      ['Proces opierał się na samych poszlakach.', 'The trial rested on circumstantial evidence alone.', 'The trial was based purely on circumstantial evidence.'],
      ['Ma niepodważalne alibi.', 'He has a cast-iron alibi.', 'She has an unshakeable alibi.', 'He has an unshakeable alibi.'],
      ['Na klamce znaleziono odciski palców.', 'Fingerprints were found on the door handle.'],
      ['Wątpliwości rozstrzyga się na korzyść oskarżonego.', 'Doubts are resolved in favour of the accused.', 'Doubt is resolved in favour of the accused.', 'Doubts are resolved in favor of the defendant.'],
      ['Za krzywoprzysięstwo grozi więzienie.', 'Perjury is punishable by imprisonment.', 'Perjury is punishable by prison.'],
    ]),
    L('The verdict', [
      ['wyrok', 'verdict / sentence', 'verdict', 'sentence', 'judgment'],
      ['uniewinnić', 'to acquit'],
      ['w zawieszeniu', 'suspended (sentence)', 'suspended'],
      ['okoliczności łagodzące', 'mitigating circumstances', 'extenuating circumstances'],
      ['prawomocny', 'final (legally binding)', 'final', 'legally binding'],
    ], [
      ['Wyrok nie jest jeszcze prawomocny.', 'The verdict is not yet final.', 'The verdict is not final yet.'],
      ['Sąd wziął pod uwagę okoliczności łagodzące.', 'The court took mitigating circumstances into account.', 'The court took the mitigating circumstances into account.'],
      ['Dostał rok w zawieszeniu na trzy lata.', 'He got a year, suspended for three years.', 'He was given one year suspended for three years.'],
      ['Uniewinniono ją z braku dowodów.', 'She was acquitted for lack of evidence.', 'She was acquitted due to lack of evidence.', 'She was acquitted because of a lack of evidence.'],
      ['Sprawiedliwości stało się zadość.', 'Justice has been done.', 'Justice was done.'],
    ]),
  ], { title: 'Kogut przed sądem', lines: [
    ['Sędzia', 'Czego dotyczy sprawa?', 'What is the case about?'],
    ['Powód', 'Kogut sąsiadki pieje o czwartej rano, Wysoki Sądzie.', "My neighbour's cockerel crows at four in the morning, Your Honour."],
    ['Sędzia', 'Co na to pozwana?', 'What does the defendant say to that?'],
    ['Pozwana', 'Zegarka mu nie kupię, Wysoki Sądzie.', 'I am not going to buy him a watch, Your Honour.'],
    ['Powód', 'Mam nagranie!', 'I have a recording!'],
    ['Sędzia', 'Skąd pewność, że to ten kogut?', 'How can you be sure it is this cockerel?'],
    ['Powód', 'Poznaję go po głosie.', 'I recognise him by his voice.'],
    ['Sędzia', 'Sąd zarządza przerwę. I śniadanie.', 'The court orders a recess. And breakfast.'],
  ], q: [['What is the case about?', ['A crowing cockerel', 'A stolen watch', 'A broken fence']], ['What evidence does the plaintiff have?', ['A recording', 'A photo', 'A witness']], ['How does he recognise the cockerel?', ['By its voice', 'By its colour', 'By its size']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Impersonal claims</h3>
    <p><b>przyjmuje się, że</b> = it is assumed that, <b>okazuje się, że</b> = it turns out that, <b>nie wiadomo, czy</b> = it is not known whether.</p>
    <h3>Although: aczkolwiek</h3>
    <p><b>aczkolwiek</b> and <b>jakkolwiek</b> are formal words for “although”: <b>Metoda jest prosta, aczkolwiek kosztowna.</b></p>
    <h3>Correlation</h3>
    <p><b>Z tego, że …, nie wynika, że …</b> = from the fact that … it does not follow that …</p>`, [
    L('Method', [
      ['próba', 'sample / attempt', 'sample', 'attempt', 'trial'],
      ['zmienna', 'variable'],
      ['pomiar', 'measurement'],
      ['powtarzalny', 'repeatable', 'replicable'],
      ['grupa kontrolna', 'control group'],
    ], [
      ['Wynik, którego nie da się powtórzyć, nie jest wynikiem.', 'A result that cannot be repeated is not a result.'],
      ['Próba była zbyt mała, żeby cokolwiek z niej wnioskować.', 'The sample was too small to conclude anything from it.', 'The sample was too small to infer anything from it.'],
      ['Grupa kontrolna dostała placebo.', 'The control group got a placebo.', 'The control group received a placebo.'],
      ['Każdy pomiar jest obarczony błędem.', 'Every measurement carries an error.', 'Every measurement is subject to error.'],
    ]),
    L('Proof and doubt', [
      ['podważyć', 'to undermine / to call into question', 'to undermine', 'to call into question', 'to challenge'],
      ['przyczyna', 'cause'],
      ['zbieg okoliczności', 'coincidence'],
      ['sceptyczny', 'sceptical', 'skeptical'],
      ['wynikać', 'to follow (from)', 'to follow', 'to result'],
    ], [
      ['Nowe dane podważyły starą teorię.', 'New data undermined the old theory.', 'The new data called the old theory into question.'],
      ['Związek to jeszcze nie przyczyna.', 'A connection is not yet a cause.', 'A correlation is not a cause.'],
      ['Z tego, że nie widać, nie wynika, że nie ma.', 'Just because you cannot see it does not mean it is not there.', 'From the fact that it cannot be seen it does not follow that it does not exist.'],
      ['To coś więcej niż zbieg okoliczności.', 'It is more than a coincidence.', 'This is more than a coincidence.'],
      ['Pozostaję sceptyczna.', 'I remain sceptical.', 'I remain skeptical.', '~Pozostaję sceptyczny.'],
    ]),
    L('Knowledge', [
      ['wiedza', 'knowledge'],
      ['niewiedza', 'ignorance'],
      ['dociekliwy', 'inquisitive', 'inquiring'],
      ['przełom', 'breakthrough'],
      ['zgłębiać', 'to explore in depth', 'to study in depth', 'to delve into'],
    ], [
      ['Im więcej wiem, tym lepiej widzę swoją niewiedzę.', 'The more I know, the better I see my own ignorance.'],
      ['Kopernik wstrzymał Słońce, ruszył Ziemię.', 'Copernicus stopped the Sun and moved the Earth.', 'Copernicus stopped the Sun, moved the Earth.'],
      ['Przełomy rzadko przychodzą na zamówienie.', 'Breakthroughs rarely come to order.', 'Breakthroughs rarely come on demand.'],
      ['Dociekliwe dziecko to początek naukowca.', 'An inquisitive child is the beginning of a scientist.'],
    ]),
  ], { title: 'Dlaczego?', lines: [
    ['Córka', 'Tato, dlaczego niebo jest niebieskie?', 'Dad, why is the sky blue?'],
    ['Tata', 'Bo powietrze rozprasza światło niebieskie bardziej niż czerwone.', 'Because the air scatters blue light more than red.'],
    ['Córka', 'Dlaczego?', 'Why?'],
    ['Tata', 'Bo niebieskie ma krótszą falę.', 'Because blue has a shorter wavelength.'],
    ['Córka', 'Dlaczego?', 'Why?'],
    ['Tata', 'Taka jest natura światła.', 'That is the nature of light.'],
    ['Córka', 'Czyli nie wiesz.', 'So you do not know.'],
    ['Tata', 'Gratuluję. Właśnie odkryłaś filozofię.', 'Congratulations. You have just discovered philosophy.'],
  ], q: [['What does the girl keep asking?', ['Why', 'When', 'How much']], ['What does she conclude?', ['Her father does not know', 'The sky is not blue', 'Light has no colour']], ['What has she discovered, says her father?', ['Philosophy', 'Physics', 'A new colour']]] }),

  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs</h3>
    <p>Poles often quote only the first half and leave the rest to you: <b>Gdzie kucharek sześć …</b> (… tam nie ma co jeść) = too many cooks.</p>
    <h3>Half-serious</h3>
    <p>A proverb can end an argument or gently mock. Adding <b>jak to mówią</b> (as they say) softens it.</p>
    <h3>Fixed grammar</h3>
    <p>Idioms keep old forms: <b>co kraj, to obyczaj</b> = every country has its customs. Do not change the words.</p>`, [
    L('Proverbs', [
      ['przysłowie', 'proverb'],
      ['obyczaj', 'custom (of a people)', 'custom'],
      ['kucharka', 'cook (woman)', 'cook'],
      ['mądry', 'wise', 'clever'],
      ['kłamstwo', 'lie'],
    ], [
      ['Gdzie kucharek sześć, tam nie ma co jeść.', 'Too many cooks spoil the broth.', 'Where there are six cooks, there is nothing to eat.'],
      ['Co kraj, to obyczaj.', 'Every country has its customs.', 'Other countries, other customs.'],
      ['Mądry Polak po szkodzie.', 'It is easy to be wise after the event.', 'A Pole is wise after the damage.'],
      ['Kłamstwo ma krótkie nogi.', 'Lies have short legs.', 'A lie has short legs.', 'A lie does not get far.'],
    ]),
    L('Idioms of feeling', [
      ['spaść z nieba', 'to be a godsend', 'to come out of the blue'],
      ['mieć serce na dłoni', 'to be warm-hearted', 'to have a heart of gold'],
      ['wyjść z siebie', 'to lose your temper', 'to be beside yourself'],
      ['kamień spadł mi z serca', 'that is a load off my mind', 'what a relief'],
      ['mieć motyle w brzuchu', 'to have butterflies in your stomach'],
    ], [
      ['Ta praca spadła mi z nieba.', 'That job was a godsend.', 'This job was a godsend to me.'],
      ['Kiedy zadzwoniła, kamień spadł mi z serca.', 'When she called, it was a load off my mind.', 'When she rang, it was a weight off my mind.'],
      ['Dziadek ma serce na dłoni.', 'Grandpa is warm-hearted.', 'Grandpa has a heart of gold.', 'Grandfather has a heart of gold.'],
      ['Ze złości prawie wyszłam z siebie.', 'I was almost beside myself with anger.', 'I nearly lost my temper completely.', '~Ze złości prawie wyszedłem z siebie.'],
      ['Przed każdym koncertem mam motyle w brzuchu.', 'Before every concert I have butterflies in my stomach.', 'I have butterflies in my stomach before every concert.'],
    ]),
    L('Idioms of deceit', [
      ['wyprowadzić w pole', 'to hoodwink', 'to take someone in', 'to deceive'],
      ['robić kogoś w konia', 'to make a fool of someone', 'to take someone for a ride'],
      ['nabić w butelkę', 'to trick', 'to dupe', 'to con'],
      ['owijać w bawełnę', 'to beat about the bush', 'to beat around the bush'],
      ['lać wodę', 'to waffle', 'to pad things out'],
    ], [
      ['Nie owijaj w bawełnę, mów wprost.', 'Do not beat about the bush, say it straight.', "Don't beat around the bush, say it straight."],
      ['Dałam się nabić w butelkę.', 'I let myself be tricked.', 'I let myself be duped.', 'I got conned.', 'I got tricked.', 'I was conned.', '~Dałem się nabić w butelkę.'],
      ['Na egzaminie lał wodę przez dziesięć minut.', 'In the exam he waffled for ten minutes.', 'He waffled for ten minutes in the exam.'],
      ['Robią nas w konia.', 'They are making fools of us.', 'They are taking us for a ride.'],
    ]),
  ], { title: 'Przysłowia', lines: [
    ['Szefowa', 'Panie Kowalski, znowu spóźniony.', 'Mr Kowalski, late again.'],
    ['Kowalski', 'Lepiej późno niż wcale.', 'Better late than never.'],
    ['Szefowa', 'Kto rano wstaje, temu Pan Bóg daje.', 'God gives to those who get up early.'],
    ['Kowalski', 'Co nagle, to po diable.', 'More haste, less speed.'],
    ['Szefowa', 'Bez pracy nie ma kołaczy.', 'No work, no cake.'],
    ['Kowalski', 'Nie samym chlebem człowiek żyje.', 'Man does not live by bread alone.'],
    ['Szefowa', 'Kończy się pana umowa.', 'Your contract is ending.'],
    ['Kowalski', 'Na to nie znam przysłowia.', 'I do not know a proverb for that.'],
  ], q: [['Why does the boss start?', ['Kowalski is late', 'Kowalski is asleep', 'Kowalski wants a rise']], ['How do they argue?', ['With proverbs', 'In writing', 'By phone']], ['What silences Kowalski?', ['News about his contract', 'A free breakfast', 'A better proverb']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>No means yes</h3>
    <p><b>No</b> is a relaxed “yeah”, not a refusal: <b>No, jasne.</b> = Yeah, sure. <b>No co ty!</b> = No way!</p>
    <h3>Little words</h3>
    <p><b>w sumie</b> (all in all, actually), <b>jakby</b> (like), <b>znaczy</b> (I mean), <b>nie?</b> (right?) fill the gaps in speech.</p>
    <h3>Shrinking words</h3>
    <p>Diminutives show warmth or irony: <b>kawka, chwilka, pieniążki</b>. <b>Kawusia</b> is even sweeter.</p>`, [
    L('Fillers', [
      ['w sumie', 'actually / all in all', 'actually', 'all in all'],
      ['jasne', 'sure'],
      ['serio', 'seriously', 'really'],
      ['spoko', 'cool (relaxed)', 'cool', 'no worries'],
      ['dosłownie', 'literally'],
    ], [
      ['W sumie możemy iść.', 'Actually, we can go.', 'We might as well go.'],
      ['No jasne, że pamiętam!', 'Of course I remember!', 'Yeah, sure I remember!'],
      ['Serio? Nie żartujesz?', 'Seriously? You are not joking?', 'Really? You are not joking?'],
      ['Spoko, damy radę.', 'No worries, we will manage.', 'Cool, we will manage.'],
      ['Wyszłam dosłownie na minutkę.', 'I went out for literally one minute.', 'I literally stepped out for a minute.', '~Wyszedłem dosłownie na minutkę.'],
    ]),
    L('Slang', [
      ['kasa', 'cash (slang) / till', 'cash', 'dough', 'money', 'till'],
      ['ogarnąć', 'to get a grip on / to sort out', 'to sort out', 'to get a grip on', 'to grasp'],
      ['obciach', 'embarrassment (slang)', 'embarrassment', 'cringe'],
      ['wkurzyć', 'to tick off', 'to annoy', 'to piss off'],
      ['ściemniać', 'to bluff', 'to fib', 'to kid'],
    ], [
      ['Nie mam kasy do pierwszego.', 'I have no cash until payday.', 'I am broke until the first of the month.', 'I have no money until the first.'],
      ['Ogarnij pokój, zanim przyjdą goście.', 'Sort out your room before the guests come.', 'Tidy up the room before the guests come.'],
      ['Tańczący wujek to totalny obciach.', 'A dancing uncle is a total embarrassment.', 'The dancing uncle is a total embarrassment.', 'A dancing uncle is totally embarrassing.'],
      ['Nie ściemniaj, widziałam cię.', 'Do not fib, I saw you.', "Don't kid me, I saw you.", 'Stop bluffing, I saw you.', 'Stop lying, I saw you.', '~Nie ściemniaj, widziałem cię.'],
      ['Wkurzyło mnie to.', 'That annoyed me.', 'It ticked me off.', 'It annoyed me.'],
    ]),
    L('Reactions', [
      ['masakra', 'disaster (exclamation)', 'disaster', 'nightmare'],
      ['ale jaja', "you're kidding", "that's wild"],
      ['daj spokój', 'come off it / drop it', 'come off it', 'drop it', 'give it a rest'],
      ['nie ma sprawy', 'no problem'],
      ['trudno', 'too bad / oh well', 'too bad', 'oh well', 'tough'],
    ], [
      ['Daj spokój, to nic wielkiego.', 'Come off it, it is no big deal.', 'Drop it, it is no big deal.'],
      ['Trudno, pójdziemy pieszo.', 'Oh well, we will walk.', 'Too bad, we will go on foot.', 'Oh well, we will go on foot.', 'Never mind, we will walk.'],
      ['Dzięki za pomoc! Nie ma sprawy.', 'Thanks for the help! No problem.'],
      ['Ale jaja, spotkałem ją w Japonii!', "You're kidding, I met her in Japan!", "That's wild, I ran into her in Japan!", '~Ale jaja, spotkałam ją w Japonii!'],
      ['Rano na drodze była masakra.', 'The road was a nightmare this morning.', 'It was a nightmare on the road this morning.'],
    ]),
  ], { title: 'Nauczyciel i slang', lines: [
    ['Pan Henryk', 'Uczeń napisał mi: „Spoko, ogarnę”.', 'A pupil wrote to me: “Spoko, ogarnę”.'],
    ['Julka', 'To znaczy, że zrobi, dziadku.', 'It means he will do it, Grandpa.'],
    ['Pan Henryk', 'Co zrobi?', 'Do what?'],
    ['Julka', 'Wszystko. „Ogarnąć” to wszystko.', 'Everything. “Ogarnąć” is everything.'],
    ['Pan Henryk', 'Sprzątanie?', 'Tidying up?'],
    ['Julka', 'Też. I zadanie, i życie.', 'That too. And homework, and life.'],
    ['Pan Henryk', 'Odpisałem mu: „Zatem niezwłocznie proszę ogarnąć”.', 'I wrote back: “Then kindly get it sorted forthwith”.'],
    ['Julka', 'Dziadku, jesteś legendą.', 'Grandpa, you are a legend.'],
  ], q: [['What did the pupil mean?', ['That he would do it', 'That he was ill', 'That he had no time']], ['What can “ogarnąć” mean, says Julka?', ['Almost anything', 'Only tidying', 'Only homework']], ["What is funny about Henryk's answer?", ['He mixes slang and formal style', 'He writes in English', 'He uses only emojis']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Verse</h3>
    <p><b>trzynastozgłoskowiec</b>, the thirteen-syllable line of “Pan Tadeusz”, breaks after the seventh syllable: <b>Litwo! Ojczyzno moja! | ty jesteś jak zdrowie.</b></p>
    <h3>The vocative</h3>
    <p>Poems call out with the vocative case: <b>ojczyzno!, matko!, nocy!</b> In daily life it survives in names and titles: <b>Aniu!, panie doktorze!</b></p>
    <h3>Inversion</h3>
    <p>Putting the adjective or verb in an unusual place slows the reader: <b>Ciemna noc</b>, but <b>noc ciemna</b>.</p>`, [
    L('Verse', [
      ['zwrotka', 'stanza', 'verse'],
      ['rym', 'rhyme'],
      ['wers', 'line (of verse)', 'line'],
      ['sylaba', 'syllable'],
      ['deklamować', 'to recite'],
    ], [
      ['Każdy wers ma trzynaście sylab.', 'Every line has thirteen syllables.', 'Each line has thirteen syllables.'],
      ['Ostatniej zwrotki nikt nie zna na pamięć.', 'Nobody knows the last stanza by heart.', 'Nobody knows the last verse by heart.'],
      ['Rym bywa klatką, a bywa skrzydłem.', 'Rhyme is sometimes a cage and sometimes a wing.', 'A rhyme can be a cage, and it can be a wing.'],
      ['Deklamowała cicho, jakby do siebie.', 'She recited quietly, as if to herself.'],
    ]),
    L('Images', [
      ['porównanie', 'comparison / simile', 'comparison', 'simile'],
      ['cień', 'shadow / shade', 'shadow', 'shade'],
      ['otchłań', 'abyss', 'depths'],
      ['zmierzch', 'dusk', 'twilight'],
      ['szept', 'whisper'],
    ], [
      ['Zmierzch zapadał powoli jak kurtyna.', 'Dusk fell slowly like a curtain.', 'Dusk was falling slowly, like a curtain.'],
      ['Jej szept był głośniejszy niż krzyk.', 'Her whisper was louder than a scream.', 'Her whisper was louder than a shout.'],
      ['Cień drzewa sięgał naszego okna.', 'The shadow of the tree reached our window.', "The tree's shadow reached our window."],
      ['Nic dwa razy się nie zdarza.', 'Nothing happens twice.', 'Nothing ever happens twice.'],
    ]),
    L('Style', [
      ['górnolotny', 'high-flown', 'lofty', 'grandiose'],
      ['zwięzłość', 'brevity', 'conciseness'],
      ['wydźwięk', 'overtone / import', 'overtone', 'overall effect'],
      ['archaizm', 'archaism'],
      ['dosadny', 'blunt', 'forceful'],
    ], [
      ['Zwięzłość jest siostrą talentu.', 'Brevity is the sister of talent.'],
      ['Tłumacz zachował rytm, ale zgubił żart.', 'The translator kept the rhythm but lost the joke.'],
      ['Użył dosadnego słowa i miał rację.', 'He used a blunt word and he was right.'],
      ['Archaizmy nadają tekstowi powagę.', 'Archaisms give the text gravity.', 'Archaisms lend gravity to the text.'],
    ]),
  ], { title: 'Wieczór poetycki', lines: [
    ['Poeta', 'Teraz przeczytam wiersz pod tytułem „Cisza”.', 'Now I will read a poem entitled “Silence”.'],
    ['Gospodyni', 'Prosimy.', 'Please do.'],
    ['Poeta', '…', '…'],
    ['Słuchacz', 'Już się zaczął?', 'Has it started yet?'],
    ['Słuchaczka', 'Ciii. To druga zwrotka.', 'Shh. This is the second stanza.'],
    ['Poeta', 'Dziękuję.', 'Thank you.'],
    ['Słuchacz', 'Szczerze? Najlepszy wiersz, jaki dziś słyszałem.', 'Honestly? The best poem I have heard today.'],
  ], q: [['What is the poem called?', ['Silence', 'Night', 'The curtain']], ['What does the poet do?', ['He says nothing', 'He sings', 'He forgets the words']], ['What does the listener think?', ['It was the best one today', 'It was too long', 'It did not rhyme']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>Remembering</h3>
    <p><b>ku pamięci</b> + genitive = in memory of. <b>świętej pamięci</b> (<b>śp.</b>) before a name means “the late”.</p>
    <h3>So that it never happens again</h3>
    <p><b>oby</b> + past form = may it: <b>Oby to się nigdy nie powtórzyło.</b> <b>Niech spoczywa w pokoju</b> = may he rest in peace.</p>
    <h3>The generation of</h3>
    <p><b>ci, którzy …</b> = those who: <b>Ci, którzy przeżyli, długo milczeli.</b></p>`, [
    L('Remembrance', [
      ['pomnik', 'monument', 'memorial'],
      ['upamiętnić', 'to commemorate'],
      ['ocalały', 'survivor'],
      ['żałoba', 'mourning'],
      ['milczenie', 'silence (not speaking)', 'silence'],
    ], [
      ['Ci, którzy przeżyli, długo milczeli.', 'Those who survived were silent for a long time.', 'Those who survived kept silent for a long time.'],
      ['Pierwszego sierpnia o siedemnastej Warszawa staje.', 'On the first of August at five in the afternoon Warsaw stops.', 'On the first of August at 5 p.m. Warsaw stands still.'],
      ['Milczenie też jest świadectwem.', 'Silence is a testimony too.', 'Silence is also a testimony.'],
      ['Oby to się nigdy nie powtórzyło.', 'May it never happen again.', 'May this never happen again.'],
    ]),
    L('Heritage', [
      ['spuścizna', 'legacy', 'heritage'],
      ['pamiątka', 'souvenir / keepsake', 'souvenir', 'keepsake', 'memento'],
      ['przekazywać', 'to pass on', 'to hand down'],
      ['zapomnienie', 'oblivion'],
      ['ocalić', 'to save (from loss)', 'to save', 'to rescue'],
    ], [
      ['Przepis przekazywano z matki na córkę.', 'The recipe was handed down from mother to daughter.', 'The recipe was passed down from mother to daughter.'],
      ['Chciała ocalić te piosenki od zapomnienia.', 'She wanted to save those songs from oblivion.', 'She wanted to save these songs from oblivion.'],
      ['Zegarek to jedyna pamiątka po ojcu.', 'The watch is the only keepsake of my father.', 'The watch is the only memento of my father.'],
      ['Każdy dom ma swoją szufladę bez dna.', 'Every home has its bottomless drawer.'],
    ]),
    L('Legacy', [
      ['potomność', 'posterity'],
      ['testament', 'will (document)', 'will', 'testament'],
      ['przemijać', 'to pass away (time)', 'to pass', 'to fade'],
      ['niezatarty', 'indelible'],
      ['po sobie', 'behind (after oneself)', 'behind', 'after oneself'],
    ], [
      ['Wszystko przemija, nawet najdłuższa żmija.', 'Everything passes, even the longest viper.', 'Everything passes, even the longest snake.'],
      ['Nie zostawił testamentu, tylko długi.', 'He left no will, only debts.', 'He did not leave a will, only debts.'],
      ['Zostawiła po sobie sto listów i jeden sekret.', 'She left behind a hundred letters and one secret.'],
      ['Wywarł na mnie niezatarte wrażenie.', 'He made an indelible impression on me.', 'He left an indelible impression on me.'],
      ['Śpieszmy się kochać ludzi, tak szybko odchodzą.', 'Let us hurry to love people, they leave so quickly.', 'Let us hurry to love people, they go so quickly.'],
    ]),
  ], { title: 'Pudełko', lines: [
    ['Notariuszka', 'Pani babcia zostawiła pani to pudełko.', 'Your grandmother left you this box.'],
    ['Hania', 'Jest zamknięte na klucz.', 'It is locked.'],
    ['Notariuszka', 'Klucza nie ma w testamencie.', 'There is no key in the will.'],
    ['Hania', 'Zawsze powtarzała: „Klucz jest tam, gdzie słodko”.', 'She always used to say: “The key is where it is sweet”.'],
    ['Notariuszka', 'W cukiernicy?', 'In the sugar bowl?'],
    ['Hania', 'Pojechałyśmy tam. Był.', 'We went there. It was.'],
    ['Notariuszka', 'I co było w pudełku?', 'And what was in the box?'],
    ['Hania', 'Druga cukiernica. Babcia nie mogła się rozstać z żartem.', 'Another sugar bowl. Grandma could not part with a joke.'],
  ], q: [['What did the grandmother leave?', ['A locked box', 'A house', 'A letter']], ['Where was the key?', ['In the sugar bowl', 'In the will', 'In a drawer']], ['What was in the box?', ['Another sugar bowl', 'Money', 'Jewellery']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Prefixes change everything</h3>
    <p>From <b>pisać</b>: <b>zapisać</b> note down, <b>podpisać</b> sign, <b>przepisać</b> copy or prescribe, <b>opisać</b> describe, <b>wypisać</b> write out, <b>dopisać</b> add.</p>
    <h3>High, neutral, low</h3>
    <p><b>zgon / śmierć</b>, <b>spożywać / jeść / żreć</b>, <b>małżonka / żona</b>. Calling your own wife <b>małżonka</b> sounds comic.</p>
    <h3>Numbers of people</h3>
    <p>A mixed group takes collective numbers: <b>dwoje ludzi, troje dzieci, czworo przyjaciół</b>.</p>`, [
    L('Near-synonyms', [
      ['odróżnić', 'to distinguish', 'to tell apart'],
      ['odcień', 'shade / tint', 'shade', 'tint'],
      ['bliskoznaczny', 'near-synonymous', 'similar in meaning'],
      ['dosłowny', 'literal'],
      ['podtekst', 'subtext', 'undertone'],
    ], [
      ['„Samotny” i „sam” to nie to samo.', 'The words “lonely” and “alone” are not the same.'],
      ['Nie każdy odróżnia mądrość od wiedzy.', 'Not everyone can tell wisdom from knowledge.', 'Not everyone distinguishes wisdom from knowledge.'],
      ['Każde słowo ma swój odcień.', 'Every word has its own shade.', 'Each word has its own shade.'],
      ['Dosłowny przekład zabił dowcip.', 'The literal translation killed the joke.'],
      ['Czytaj podtekst, nie tylko tekst.', 'Read the subtext, not only the text.', 'Read the subtext, not just the text.'],
    ]),
    L('Register', [
      ['potoczny', 'colloquial', 'informal'],
      ['wytworny', 'refined', 'elegant'],
      ['wulgarny', 'vulgar'],
      ['spożywać', 'to consume (formal)', 'to consume'],
      ['małżonka', 'spouse (wife, formal)', 'spouse', 'wife'],
    ], [
      ['Zapytał, czy małżonka spożywa wieprzowinę.', 'He asked whether my wife consumes pork.', 'He asked if the spouse consumes pork.'],
      ['W potocznej mowie nikt tak nie mówi.', 'Nobody talks like that in colloquial speech.', 'In colloquial speech nobody says that.'],
      ['Raz jest wytworny, raz wulgarny.', 'One moment he is refined, the next vulgar.', 'Sometimes he is refined, sometimes vulgar.'],
      ['Poczucia stylu nie zastąpi żaden słownik.', 'No dictionary can replace a sense of style.', 'No dictionary will replace a feeling for style.'],
    ]),
    L('Sounding native', [
      ['wyczucie', 'feel / intuition', 'feel', 'intuition', 'sense'],
      ['naleciałość', 'trace (of an accent)', 'trace', 'influence'],
      ['przejęzyczenie', 'slip of the tongue'],
      ['obyty', 'at ease / worldly', 'worldly', 'at ease'],
      ['biegły', 'proficient / expert', 'proficient', 'expert'],
    ], [
      ['To było przejęzyczenie, słowo daję.', 'It was a slip of the tongue, I give you my word.', 'That was a slip of the tongue, I swear.'],
      ['Mówi biegle, choć z lekką naleciałością.', 'She speaks fluently, though with a slight trace of an accent.', 'He speaks fluently, though with a slight accent.'],
      ['Do przecinków trzeba mieć wyczucie.', 'You need a feel for commas.'],
      ['Śnię już po polsku.', 'I already dream in Polish.', 'I dream in Polish now.', '=Już śnię po polsku.'],
      ['W Szczebrzeszynie chrząszcz brzmi w trzcinie.', 'In Szczebrzeszyn a beetle buzzes in the reeds.'],
    ]),
  ], { title: 'Ostatnia lekcja', lines: [
    ['Nauczycielka', 'Nie mam już pana czego uczyć.', 'I have nothing more to teach you.'],
    ['Emil', 'Niemożliwe. Wczoraj w piekarni nikt mnie nie zrozumiał.', 'Impossible. Yesterday at the bakery nobody understood me.'],
    ['Nauczycielka', 'A co pan powiedział?', 'And what did you say?'],
    ['Emil', '„Czy mógłbym nabyć pieczywo pszenne?”', '“Might I acquire some wheaten bread”?'],
    ['Nauczycielka', 'Trzeba było powiedzieć: „Dwie bułki”.', 'You should have said: “Two rolls”.'],
    ['Emil', 'Tego nie ma w podręczniku.', 'That is not in the textbook.'],
    ['Nauczycielka', 'Widzi pan? Teraz naprawdę skończyliśmy.', 'You see? Now we have really finished.'],
  ], q: [['Why did nobody understand Emil?', ['He was too formal', 'He had a strong accent', 'He spoke English']], ['What should he have said?', ['“Two rolls”', '“Good evening”', '“White bread, please”']], ['When is the course really over?', ['When he learns to speak simply', 'When he passes an exam', 'When the book ends']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'sprawdził': '(he) checked', 'przypadek': 'accident / coincidence', 'czekaliśmy': '(we) waited', 'śmiem': '(I) dare', 'geniusz': 'genius',
  'przekąsem': 'sting (z przekąsem = wryly)', 'przeszkadza': 'gets in the way', 'zrozumiał': 'understood', 'aluzji': 'hint / allusion', 'żart': 'joke',
  'dowcip': 'joke', 'zaśmiał': 'laughed', 'mówiąc': 'speaking', 'delikatnie': 'delicately', 'zachwycony': 'delighted', 'najgorzej': 'worst',
  'najgorsze': 'worst', 'niej': 'her', 'najwyższa': 'highest', 'wyraził': 'expressed', 'żyje': 'lives', 'niedopowiedzeniami': 'things left unsaid',
  'pochwałach': 'praise', 'wyśmienite': 'exquisite', 'smakuje': 'tastes good (to someone)', 'ciekawe': 'interesting', 'pozmywam': '(I) will wash up',
  'wstępie': 'introduction', 'przedstawiono': 'was presented', 'najciekawsze': 'most interesting', 'kryją': '(they) hide', 'przypisach': 'footnotes',
  'przypisie': 'footnote', 'przekraczać': 'to exceed', 'hipotezy': 'hypothesis', 'potwierdzono': 'was confirmed', 'całe': 'whole',
  'rozumowanie': 'reasoning', 'opiera': 'rests', 'błędnym': 'false', 'założeniu': 'assumption', 'przyczynach': 'causes', 'wykazała': 'demonstrated',
  'różnica': 'difference', 'istotna': 'significant', 'przedstawił': 'presented', 'niezbite': 'irrefutable', 'dowody': 'evidence', 'powołuje': 'cites',
  'wyrwano': 'was torn out', 'liczy': 'counts / numbers', 'pozycji': 'items', 'oskarżono': 'was accused', 'wiarygodne': 'reliable',
  'przeczytałam': '(I) read (woman, finished)', 'profesor': 'professor', 'sądzi': 'thinks', 'dziewięćdziesiąt': 'ninety', 'precyzyjny': 'precise',
  'orzeczenia': 'verb (of the sentence)', 'szukałam': '(I) looked for (woman)', 'znalazła': 'found', 'rozmowy': 'talks', 'utknęły': '(they) got stuck',
  'impasie': 'deadlock', 'wysoka': 'high', 'spieszyć': 'to hurry', 'odmówił': 'declined', 'komentarza': 'comment',
  'najważniejsze': 'the most important', 'ustalenia': 'arrangements', 'zapadają': '(they) are made (decisions)', 'kuluarach': 'behind the scenes',
  'zerwały': '(they) broke off', 'stosunki': 'relations', 'dyplomatyczne': 'diplomatic', 'przetrwał': 'survived / lasted', 'dobę': 'twenty-four hours',
  'zawarto': 'was concluded', 'ugodę': 'settlement', 'korzyść': 'benefit', 'obu': 'both', 'wydawca': 'publisher', 'poszedł': 'went',
  'autorce': 'author (woman)', 'ugramy': '(we) will gain', 'chudy': 'lean / thin', 'tłusty': 'fat', 'proces': 'trial / process',
  'rozstali': '(they) parted', 'obopólną': 'mutual', 'zgodą': 'agreement', 'zegar': 'clock', 'trzysta': 'three hundred', 'antyk': 'antique',
  'tyłu': 'back (z tyłu = on the back)', 'made': '(English) made', 'in': '(English) in', 'china': 'China', 'chiny': 'China', 'stara': 'old',
  'starą': 'old', 'cywilizacja': 'civilisation', 'dorzucę': '(I) will throw in', 'historię': 'story', 'hrabinie': 'countess', 'hrabina': 'countess',
  'osiemdziesiąt': 'eighty', 'targowała': 'haggled', 'zażądał': 'demanded', 'wniósł': 'moved for / brought in', 'uniewinnienie': 'acquittal',
  'zeznania': 'testimonies', 'wzajemnie': 'mutually', 'wykluczają': '(they) exclude', 'postawiono': 'was set / was brought (a charge)',
  'oszustwa': 'fraud', 'opierał': 'rested', 'samych': 'mere / only', 'poszlakach': 'clues', 'niepodważalne': 'unshakeable', 'klamce': 'door handle',
  'znaleziono': '(it) was found', 'odciski': 'prints', 'palców': 'fingers', 'wątpliwości': 'doubts', 'rozstrzyga': 'resolves',
  'oskarżonego': 'the accused', 'grozi': 'threatens', 'więzienie': 'prison', 'uwagę': 'attention (wziąć pod uwagę = to take into account)',
  'okoliczności': 'circumstances', 'łagodzące': 'mitigating', 'zawieszeniu': 'suspension', 'uniewinniono': 'was acquitted', 'braku': 'lack',
  'sprawiedliwości': 'justice', 'zadość': 'enough (stać się zadość = to be done, satisfied)', 'dotyczy': 'concerns', 'sprawa': 'case / matter',
  'kogut': 'cockerel', 'pieje': 'crows', 'czwartej': "fourth / four o'clock", 'sądzie': 'court (Wysoki Sądzie = Your Honour)',
  'pozwana': 'the defendant (woman)', 'zegarka': 'watch', 'zegarek': 'watch', 'nagranie': 'recording', 'pewność': 'certainty',
  'poznaję': '(I) recognise', 'głosie': 'voice', 'zarządza': 'orders', 'przerwę': 'break', 'powtórzyć': 'to repeat', 'wynikiem': 'result',
  'grupa': 'group', 'kontrolna': 'control (adj.)', 'placebo': 'placebo', 'obarczony': 'burdened', 'błędem': 'error', 'podważyły': '(they) undermined',
  'teorię': 'theory', 'wynika': 'follows', 'zbieg': 'coming together (zbieg okoliczności = coincidence)', 'pozostaję': '(I) remain',
  'sceptyczna': 'sceptical', 'niewiedzę': 'ignorance', 'kopernik': 'Copernicus', 'wstrzymał': 'stopped', 'ruszył': 'moved', 'ziemię': 'Earth',
  'przełomy': 'breakthroughs', 'przychodzą': '(they) come', 'dociekliwe': 'inquisitive', 'początek': 'beginning', 'naukowca': 'scientist',
  'rozprasza': 'scatters', 'krótszą': 'shorter', 'falę': 'wave', 'natura': 'nature', 'wiesz': '(you) know',
  'gratuluję': '(I) congratulate / congratulations', 'odkryłaś': '(you) discovered (woman)', 'filozofię': 'philosophy', 'kucharek': 'cooks',
  'sześć': 'six', 'polak': 'Pole', 'szkodzie': 'damage', 'krótkie': 'short', 'nieba': 'heaven / sky', 'zadzwoniła': '(she) called', 'kamień': 'stone',
  'spadł': 'fell', 'serce': 'heart', 'dłoni': 'palm of the hand', 'złości': 'anger', 'wyszłam': '(I) went out (woman)', 'każdym': 'every',
  'koncertem': 'concert', 'motyle': 'butterflies', 'brzuchu': 'stomach', 'owijaj': '(do not) wrap', 'bawełnę': 'cotton wool',
  'wprost': 'straight / directly', 'dałam': '(I) let / gave (woman)', 'nabić': 'to stick on', 'butelkę': 'bottle', 'egzaminie': 'exam',
  'lał': '(he) poured (lał wodę = waffled)', 'robią': '(they) make', 'konia': 'horse', 'kowalski': 'Kowalski (surname)', 'spóźniony': 'late',
  'wcale': 'at all (lepiej późno niż wcale = better late than never)', 'wstaje': 'gets up', 'bóg': 'God', 'diable': 'devil',
  'kołaczy': 'cakes (old word)', 'chlebem': 'bread', 'znam': '(I) know', 'przysłowia': 'proverb', 'sumie': 'sum (w sumie = actually)',
  'możemy': '(we) can', 'żartujesz': '(you) are joking', 'damy': '(we) will give (damy radę = we will manage)', 'minutkę': 'minute (affectionate)',
  'kasy': 'cash', 'ogarnij': 'sort out', 'przyjdą': '(they) will come', 'tańczący': 'dancing', 'wujek': 'uncle', 'totalny': 'total',
  'ściemniaj': '(do not) fib', 'wkurzyło': 'annoyed', 'wielkiego': 'big (nic wielkiego = no big deal)', 'pójdziemy': '(we) will go',
  'pieszo': 'on foot', 'jaja': "jokes (ale jaja = you're kidding)", 'drodze': 'road', 'ogarnę': '(I) will sort (it) out', 'zrobi': 'will do',
  'sprzątanie': 'tidying up', 'odpisałem': '(I) wrote back (man)', 'niezwłocznie': 'without delay', 'legendą': 'legend', 'trzynaście': 'thirteen',
  'sylab': 'syllables', 'zwrotki': 'stanza', 'zna': 'knows', 'klatką': 'cage', 'skrzydłem': 'wing', 'deklamowała': '(she) recited', 'cicho': 'quietly',
  'zapadał': 'was falling', 'kurtyna': 'curtain', 'głośniejszy': 'louder', 'krzyk': 'scream', 'sięgał': 'reached', 'naszego': 'our',
  'siostrą': 'sister', 'talentu': 'talent', 'tłumacz': 'translator', 'zachował': 'kept', 'rytm': 'rhythm', 'zgubił': 'lost', 'użył': 'used',
  'dosadnego': 'blunt', 'archaizmy': 'archaisms', 'nadają': '(they) give', 'tekstowi': 'text', 'tekst': 'text', 'powagę': 'gravity',
  'przeczytam': '(I) will read', 'tytułem': 'title', 'zaczął': 'started', 'ciii': 'shh', 'szczerze': 'honestly', 'przeżyli': '(they) survived',
  'milczeli': '(they) were silent', 'sierpnia': 'August', 'siedemnastej': 'seventeenth (17:00 = 5 p.m.)', 'warszawa': 'Warsaw', 'staje': 'stops',
  'świadectwem': 'testimony', 'oby': 'may (it)', 'powtórzyło': 'repeated', 'przekazywano': 'was handed down', 'matki': 'mother', 'córkę': 'daughter',
  'zapomnienia': 'oblivion', 'jedyna': 'only', 'ojcu': 'father', 'szufladę': 'drawer', 'dna': 'bottom', 'przemija': 'passes',
  'najdłuższa': 'the longest', 'żmija': 'viper', 'zostawił': '(he) left', 'testamentu': 'will', 'testamencie': 'will', 'zostawiła': '(she) left',
  'listów': 'letters', 'sekret': 'secret', 'wywarł': 'made (an impression)', 'niezatarte': 'indelible', 'wrażenie': 'impression',
  'śpieszmy': 'let us hurry', 'szybko': 'quickly', 'odchodzą': '(they) leave', 'pudełko': 'box', 'pudełku': 'box', 'klucza': 'key',
  'powtarzała': '(she) used to repeat', 'słodko': 'sweetly / sweet', 'cukiernicy': 'sugar bowl', 'cukiernica': 'sugar bowl',
  'pojechałyśmy': '(we) went (by vehicle)', 'mogła': '(she) could', 'rozstać': 'to part', 'żartem': 'joke', 'samotny': 'lonely',
  'odróżnia': 'distinguishes', 'mądrość': 'wisdom', 'wiedzy': 'knowledge', 'przekład': 'translation', 'zabił': 'killed', 'czytaj': 'read!',
  'zapytał': '(he) asked', 'spożywa': 'consumes', 'wieprzowinę': 'pork', 'potocznej': 'colloquial', 'mowie': 'speech', 'poczucia': 'sense',
  'stylu': 'style', 'żaden': 'no / none', 'daję': '(I) give', 'biegle': 'fluently', 'lekką': 'light / slight', 'naleciałością': 'trace (of an accent)',
  'przecinków': 'commas', 'śnię': '(I) dream', 'szczebrzeszynie': 'Szczebrzeszyn (town)', 'chrząszcz': 'beetle', 'trzcinie': 'reeds',
  'uczyć': 'to teach', 'piekarni': 'bakery', 'mógłbym': '(I) could (man)', 'nabyć': 'to acquire', 'pieczywo': 'bread and rolls', 'pszenne': 'wheaten',
  'bułki': 'rolls', 'podręczniku': 'textbook', 'skończyliśmy': '(we) finished',
});
})();
