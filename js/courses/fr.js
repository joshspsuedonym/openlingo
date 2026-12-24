// OpenLingo: French course (European French, CEFR A1 topics following the DELF A1 scope).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative French word order']
// Story:    { title, lines: [[speaker, French, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.fr = {
  id: 'fr',
  name: 'French',
  native: 'Français',
  color: '#1f5fa8',
  tts: ['fr-FR', 'fr-CA', 'fr-BE', 'fr-CH', 'fr'],
  units: [
    {
      title: 'Greetings',
      desc: 'Say hello, introduce yourself, say where you are from',
      tips: `
        <h3>Hello and goodbye</h3>
        <p><b>Bonjour</b> is used all day; switch to <b>bonsoir</b> in the evening. <b>Salut</b> (hi / bye) is only for friends. It is polite to add <b>madame</b> or <b>monsieur</b>: <b>Bonjour, madame !</b></p>
        <h3>Tu and vous</h3>
        <p><b>Tu</b> is “you” for friends, family and children. <b>Vous</b> is “you” for strangers, people you respect, and for more than one person. So: <b>Ça va ?</b> with friends, <b>Comment allez-vous ?</b> with a stranger.</p>
        <h3>The verb être (to be)</h3>
        <table><tr><td>je suis</td><td>I am</td></tr><tr><td>tu es</td><td>you are</td></tr><tr><td>il / elle est</td><td>he / she is</td></tr><tr><td>nous sommes</td><td>we are</td></tr><tr><td>vous êtes</td><td>you are</td></tr><tr><td>ils / elles sont</td><td>they are</td></tr></table>
        <h3>No “a” with jobs</h3>
        <p>French drops the article before a job or status: <b>Je suis étudiant</b> = I am <i>a</i> student.</p>
        <h3>Masculine and feminine</h3>
        <p>Many words for people add <b>-e</b> for a woman: <b>étudiant → étudiante</b>, <b>français → française</b>, <b>américain → américaine</b>. A man says <b>Enchanté</b>, a woman <b>Enchantée</b> (they sound the same).</p>
        <h3>Where you are from</h3>
        <p><b>Je suis de Paris</b> (from a city). With countries: <b>Je viens de France</b> (feminine country), <b>Je viens du Canada</b> (masculine country: de + le = du). <b>J'habite à Paris</b> = I live in Paris.</p>
        <h3>Spelling and sound</h3>
        <p>Most final consonants are silent: <b>vous</b> = “voo”, <b>salut</b> = “salu”. Open the Letters tab for the key sounds.</p>`,
      lessons: [
        {
          title: 'Hello',
          words: [
            ['bonjour', 'hello', 'good morning', 'good day', 'hi'],
            ['salut', 'hi / bye', 'hi', 'bye', 'hello'],
            ['bonsoir', 'good evening'],
            ['merci', 'thank you', 'thanks'],
            ["s'il vous plaît", 'please'],
            ['oui', 'yes'],
            ['non', 'no'],
            ['au revoir', 'goodbye', 'bye'],
          ],
          sents: [
            ['Bonjour, madame !', 'Hello, madam!', 'Good morning, madam!', 'Good day, madam!', 'Hello, ma’am!'],
            ['Comment allez-vous ?', 'How are you?', 'How are you doing?'],
            ['Ça va ?', 'How are you?', 'How is it going?', 'How are things?', 'Are you OK?'],
            ['Ça va bien, merci.', 'I am fine, thank you.', 'I am fine, thanks.', 'I am well, thank you.', 'I am good, thanks.', 'Fine, thanks.', 'Fine, thank you.', 'It is going well, thanks.'],
            ['Oui, merci.', 'Yes, thank you.', 'Yes, thanks.'],
            ['Non, merci.', 'No, thank you.', 'No, thanks.'],
            ['Merci beaucoup !', 'Thank you very much!', 'Thanks a lot!'],
          ],
        },
        {
          title: 'Introductions',
          words: [
            ['je', 'I'],
            ['tu', 'you (informal)', 'you'],
            ['vous', 'you (formal / plural)', 'you'],
            ['il', 'he'],
            ['elle', 'she'],
            ['étudiant', 'student (m.)', 'student'],
            ['étudiante', 'student (f.)', 'student'],
            ['nom', 'name'],
          ],
          sents: [
            ["Je m'appelle Paul.", 'My name is Paul.', 'I am called Paul.'],
            ["Comment tu t'appelles ?", 'What is your name?', 'What are you called?'],
            ['Je suis étudiant.', 'I am a student.', '~Je suis étudiante.'],
            ['Elle est étudiante.', 'She is a student.'],
            ['Enchanté !', 'Nice to meet you!', 'Pleased to meet you!', 'Delighted!'],
            ['Et toi ?', 'And you?', 'What about you?'],
          ],
        },
        {
          title: 'Where are you from?',
          words: [
            ['français', 'French'],
            ['anglais', 'English'],
            ['américain', 'American'],
            ['pays', 'country'],
            ['habiter', 'to live'],
            ['venir', 'to come'],
            ['ville', 'city', 'town'],
          ],
          sents: [
            ['Je suis français.', 'I am French.', '~Je suis française.'],
            ['Elle est américaine.', 'She is American.'],
            ["J'habite à Paris.", 'I live in Paris.', 'I am living in Paris.'],
            ['Tu habites où ?', 'Where do you live?', 'Where are you living?'],
            ['Il est de Montréal.', 'He is from Montreal.', 'He comes from Montreal.'],
            ['Je viens du Canada.', 'I come from Canada.', 'I am from Canada.'],
          ],
        },
      ],
    },
    {
      title: 'Family',
      desc: 'Family, friends, age and describing people',
      tips: `
        <h3>Masculine and feminine nouns</h3>
        <p>Every noun is masculine or feminine. Learn each one with its article: <b>le / un</b> (masculine), <b>la / une</b> (feminine), <b>l'</b> before a vowel, <b>les / des</b> in the plural.</p>
        <h3>My and your</h3>
        <table><tr><td></td><td>masculine</td><td>feminine</td><td>plural</td></tr><tr><td>my</td><td>mon père</td><td>ma mère</td><td>mes parents</td></tr><tr><td>your (tu)</td><td>ton frère</td><td>ta sœur</td><td>tes amis</td></tr></table>
        <p>Before a vowel, feminine words also take <b>mon / ton</b> for easier sound: <b>mon amie</b>.</p>
        <h3>Avoir (to have)</h3>
        <table><tr><td>j'ai</td><td>nous avons</td></tr><tr><td>tu as</td><td>vous avez</td></tr><tr><td>il / elle a</td><td>ils / elles ont</td></tr></table>
        <h3>Age uses avoir</h3>
        <p>French says “I have twenty years”: <b>J'ai vingt ans.</b> Ask: <b>Quel âge as-tu ?</b></p>
        <h3>Adjectives agree</h3>
        <p>Adjectives match the noun, usually adding <b>-e</b> for feminine and <b>-s</b> for plural: <b>petit, petite, petits</b>. Some change more: <b>vieux → vieille</b>, <b>beau → belle</b>, <b>gentil → gentille</b>. Most adjectives come after the noun, but short common ones (grand, petit, beau, jeune, vieux) come before: <b>une grande famille</b>.</p>
        <h3>C'est or il est?</h3>
        <p>Use <b>c'est</b> before a noun with a word like mon / un: <b>C'est mon amie.</b> Use <b>il est / elle est</b> before an adjective: <b>Elle est belle.</b></p>`,
      lessons: [
        {
          title: 'My family',
          words: [
            ['mère', 'mother', 'mom', 'mum'],
            ['père', 'father', 'dad'],
            ['frère', 'brother'],
            ['sœur', 'sister'],
            ['famille', 'family'],
            ['voici', 'here is / this is', 'here is', 'this is'],
            ['mon', 'my (m.)', 'my'],
            ['ma', 'my (f.)', 'my'],
          ],
          sents: [
            ['Voici ma mère.', 'This is my mother.', 'Here is my mother.', 'This is my mom.', 'This is my mum.'],
            ['Voici mon père.', 'This is my father.', 'Here is my father.', 'This is my dad.'],
            ['Mon frère est grand.', 'My brother is tall.', 'My brother is big.'],
            ['Où est ton père ?', 'Where is your father?', 'Where is your dad?'],
            ['Nous avons une grande famille.', 'We have a big family.', 'We have a large family.'],
          ],
        },
        {
          title: 'Friends and children',
          words: [
            ['fils', 'son'],
            ['fille', 'daughter / girl', 'daughter', 'girl'],
            ['ami', 'friend (m.)', 'friend'],
            ['amie', 'friend (f.)', 'friend'],
            ['enfant', 'child', 'kid'],
            ['grand', 'tall / big', 'tall', 'big', 'large'],
            ['petit', 'small / little', 'small', 'little'],
            ['avoir', 'to have'],
          ],
          sents: [
            ["J'ai une sœur.", 'I have a sister.', 'I have one sister.'],
            ['Il a un fils.', 'He has a son.', 'He has one son.'],
            ["C'est mon amie.", 'She is my friend.', 'This is my friend.', 'That is my friend.'],
            ['Paul est mon ami.', 'Paul is my friend.', 'Paul is a friend of mine.'],
            ['Ma fille est petite.', 'My daughter is small.', 'My daughter is little.'],
            ['Vous avez des enfants ?', 'Do you have children?', 'Do you have kids?', 'Do you have any children?'],
          ],
        },
        {
          title: 'Age and looks',
          words: [
            ['âge', 'age'],
            ['an', 'year'],
            ['jeune', 'young'],
            ['vieux', 'old'],
            ['gentil', 'kind / nice', 'kind', 'nice'],
            ['beau', 'beautiful / handsome', 'beautiful', 'handsome', 'good-looking'],
            ['content', 'happy / glad', 'happy', 'glad', 'pleased'],
            ['grand-mère', 'grandmother', 'grandma'],
          ],
          sents: [
            ['Quel âge as-tu ?', 'How old are you?', 'What is your age?'],
            ["J'ai vingt ans.", 'I am twenty years old.', 'I am twenty.', 'I am 20.', 'I am 20 years old.'],
            ['Ma grand-mère est vieille.', 'My grandmother is old.', 'My grandma is old.'],
            ['Il est très gentil.', 'He is very kind.', 'He is very nice.'],
            ['Elle est belle.', 'She is beautiful.', 'She is pretty.'],
            ['Nous sommes contents.', 'We are happy.', 'We are glad.', 'We are pleased.'],
            ['Mon fils est jeune.', 'My son is young.', 'My son is little.'],
          ],
        },
      ],
    },
    {
      title: 'Food and drink',
      desc: 'Order at a café and a restaurant',
      tips: `
        <h3>Some: du, de la, de l'</h3>
        <p>For an amount of something you cannot count, French uses the partitive article: <b>du pain</b> (some bread), <b>de la soupe</b>, <b>de l'eau</b>. English often drops “some”: <b>Je bois de l'eau</b> = I drink water.</p>
        <h3>Likes take le / la</h3>
        <p>After <b>aimer</b> (to like), use the general article: <b>J'aime le thé</b> = I like tea.</p>
        <h3>-er verbs</h3>
        <p>Most verbs end in <b>-er</b> and follow one pattern. The endings -e, -es, -ent are all silent:</p>
        <table><tr><td>je mange</td><td>nous mangeons</td></tr><tr><td>tu manges</td><td>vous mangez</td></tr><tr><td>il / elle mange</td><td>ils / elles mangent</td></tr></table>
        <p><b>Boire</b> (to drink) is irregular: je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent.</p>
        <h3>Negation: ne … pas</h3>
        <p>Wrap the verb: <b>Il ne mange pas.</b> After a negative, du / de la / des become <b>de</b>: <b>Il ne mange pas de viande.</b></p>
        <h3>Polite ordering</h3>
        <p><b>Je voudrais …</b> (I would like) is the polite way to order. <b>L'addition, s'il vous plaît</b> asks for the bill. <b>La carte</b> is the menu; <b>le menu</b> usually means a set meal.</p>`,
      lessons: [
        {
          title: 'Drinks',
          words: [
            ['eau', 'water'],
            ['café', 'coffee', 'café'],
            ['thé', 'tea'],
            ['lait', 'milk'],
            ['jus', 'juice'],
            ['bière', 'beer'],
            ['vin', 'wine'],
          ],
          sents: [
            ["Je bois de l'eau.", 'I drink water.', 'I am drinking water.', 'I drink some water.', 'I am drinking some water.'],
            ['Tu veux un café ?', 'Do you want a coffee?', 'Do you want coffee?', 'Would you like a coffee?', 'Would you like coffee?', 'Do you want some coffee?'],
            ["J'aime le thé.", 'I like tea.', 'I love tea.'],
            ['Le lait est froid.', 'The milk is cold.'],
            ["Un café, s'il vous plaît.", 'A coffee, please.', 'One coffee, please.'],
          ],
        },
        {
          title: 'Food',
          words: [
            ['pain', 'bread'],
            ['fromage', 'cheese'],
            ['viande', 'meat'],
            ['pomme', 'apple'],
            ['poisson', 'fish'],
            ['soupe', 'soup'],
            ['manger', 'to eat'],
          ],
          sents: [
            ['Je mange du pain et du fromage.', 'I eat bread and cheese.', 'I am eating bread and cheese.', 'I eat some bread and some cheese.'],
            ['Il ne mange pas de viande.', 'He does not eat meat.', 'He eats no meat.'],
            ['La pomme est bonne.', 'The apple is good.', 'The apple is tasty.'],
            ['Le poisson est délicieux.', 'The fish is delicious.', 'The fish tastes delicious.', 'The fish is tasty.'],
            ["J'aime la soupe.", 'I like soup.', 'I love soup.', 'I like the soup.', 'I love the soup.'],
          ],
        },
        {
          title: 'At the restaurant',
          words: [
            ['petit-déjeuner', 'breakfast'],
            ['déjeuner', 'lunch'],
            ['dîner', 'dinner'],
            ['carte', 'menu'],
            ['addition', 'bill', 'check'],
            ['serveur', 'waiter'],
            ['je voudrais', 'I would like'],
          ],
          sents: [
            ["Je voudrais la carte, s'il vous plaît.", 'I would like the menu, please.', 'I would like to see the menu, please.'],
            ["L'addition, s'il vous plaît.", 'The bill, please.', 'The check, please.'],
            ['Le petit-déjeuner est à huit heures.', 'Breakfast is at eight o’clock.', 'Breakfast is at eight.', 'The breakfast is at eight o’clock.'],
            ['Nous dînons au restaurant.', 'We have dinner at the restaurant.', 'We are having dinner at the restaurant.', 'We eat dinner at the restaurant.', 'We dine at the restaurant.'],
            ['Je voudrais une soupe.', 'I would like a soup.', 'I would like soup.', 'I would like some soup.'],
            ["C'est délicieux !", 'It is delicious!', 'This is delicious!', 'That is delicious!'],
          ],
        },
      ],
    },
    {
      title: 'Numbers and time',
      desc: 'Count, tell the day, prices up to 100',
      tips: `
        <h3>Numbers</h3>
        <table><tr><td>1 un</td><td>2 deux</td><td>3 trois</td><td>4 quatre</td><td>5 cinq</td></tr><tr><td>6 six</td><td>7 sept</td><td>8 huit</td><td>9 neuf</td><td>10 dix</td></tr><tr><td>20 vingt</td><td>30 trente</td><td>40 quarante</td><td>50 cinquante</td><td>60 soixante</td></tr><tr><td>70 soixante-dix</td><td>80 quatre-vingts</td><td>90 quatre-vingt-dix</td><td>100 cent</td><td></td></tr></table>
        <p>From 70, France counts in twenties: 70 = “sixty-ten”, 80 = “four twenties”. (Belgium and Switzerland say septante, nonante.)</p>
        <h3>Days</h3>
        <p>Days are not capitalised: <b>lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche</b>. <b>Le lundi</b> means “on Mondays” (every Monday); <b>lundi</b> alone means “this Monday”.</p>
        <h3>Time</h3>
        <p><b>Quelle heure est-il ?</b> = What time is it? <b>Il est trois heures</b> = It is three o’clock. <b>À huit heures</b> = at eight.</p>
        <h3>Ne … pas with verbs</h3>
        <p><b>Je ne travaille pas.</b> Before a vowel, ne becomes <b>n'</b>: <b>Je n'aime pas.</b></p>`,
      lessons: [
        {
          title: 'Numbers',
          words: [
            ['un', 'one', 'a'],
            ['deux', 'two'],
            ['trois', 'three'],
            ['quatre', 'four'],
            ['cinq', 'five'],
            ['dix', 'ten'],
          ],
          sents: [
            ["J'ai deux frères.", 'I have two brothers.', 'I have got two brothers.'],
            ["J'ai cinq pommes.", 'I have five apples.', 'I have got five apples.'],
            ["Trois cafés, s'il vous plaît.", 'Three coffees, please.'],
            ['Il a quatre sœurs.', 'He has four sisters.', 'He has got four sisters.'],
          ],
        },
        {
          title: 'Days',
          words: [
            ["aujourd'hui", 'today'],
            ['demain', 'tomorrow'],
            ['hier', 'yesterday'],
            ['heure', 'hour / o’clock', 'hour', 'o’clock', 'time'],
            ['samedi', 'Saturday'],
            ['dimanche', 'Sunday'],
            ['travailler', 'to work'],
          ],
          sents: [
            ['Quelle heure est-il ?', 'What time is it?', 'What is the time?'],
            ["Demain, c'est samedi.", 'Tomorrow is Saturday.', 'It is Saturday tomorrow.'],
            ["Je travaille aujourd'hui.", 'I am working today.', 'I work today.', 'Today I work.', 'Today I am working.', "=Aujourd'hui je travaille."],
            ["Hier, c'était dimanche.", 'Yesterday was Sunday.', 'It was Sunday yesterday.'],
            ["Je ne travaille pas aujourd'hui.", 'I am not working today.', 'I do not work today.', 'Today I do not work.', 'Today I am not working.'],
          ],
        },
        {
          title: 'Up to 100',
          words: [
            ['vingt', 'twenty'],
            ['trente', 'thirty'],
            ['cinquante', 'fifty'],
            ['cent', 'one hundred', 'hundred', 'a hundred'],
            ['lundi', 'Monday'],
            ['mercredi', 'Wednesday'],
            ['vendredi', 'Friday'],
          ],
          sents: [
            ["J'ai trente ans.", 'I am thirty years old.', 'I am thirty.', 'I am 30.', 'I am 30 years old.'],
            ['Le livre coûte vingt euros.', 'The book costs twenty euros.', 'The book is twenty euros.', 'The book costs 20 euros.'],
            ['Le musée est fermé le lundi.', 'The museum is closed on Mondays.', 'The museum is closed on Monday.'],
            ['Nous travaillons du lundi au vendredi.', 'We work from Monday to Friday.', 'We work Monday to Friday.', 'We work from Monday through Friday.'],
            ['Il y a cent personnes.', 'There are one hundred people.', 'There are a hundred people.', 'There are 100 people.'],
            ['Mercredi, je suis libre.', 'On Wednesday I am free.', 'I am free on Wednesday.', 'Wednesday I am free.'],
          ],
        },
      ],
    },
    {
      title: 'Around town',
      desc: 'Places, directions and transport',
      tips: `
        <h3>À + le = au</h3>
        <p><b>À</b> (to, at, in) joins with le and les: <b>à + le = au</b> (au restaurant), <b>à + les = aux</b>. With la and l' nothing changes: <b>à la gare</b>, <b>à l'hôtel</b>.</p>
        <h3>Aller (to go)</h3>
        <table><tr><td>je vais</td><td>nous allons</td></tr><tr><td>tu vas</td><td>vous allez</td></tr><tr><td>il / elle va</td><td>ils / elles vont</td></tr></table>
        <p><b>Allez tout droit</b> is the polite command “Go straight ahead”. <b>Chez moi</b> = at / to my home.</p>
        <h3>Transport</h3>
        <p>Use <b>prendre</b> (to take) with transport: <b>Je prends le bus.</b> Prendre: je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent. “On foot” is <b>à pied</b>; “by car” is <b>en voiture</b>.</p>
        <h3>Il y a</h3>
        <p><b>Il y a</b> = there is / there are: <b>Il y a une gare.</b></p>`,
      lessons: [
        {
          title: 'In the city',
          words: [
            ['maison', 'house', 'home'],
            ['rue', 'street'],
            ['magasin', 'shop', 'store'],
            ['hôtel', 'hotel'],
            ['gare', 'train station', 'station', 'railway station'],
            ['près', 'near', 'close', 'nearby'],
            ['où', 'where'],
          ],
          sents: [
            ["Où est l'hôtel ?", 'Where is the hotel?'],
            ['Paris est une grande ville.', 'Paris is a big city.', 'Paris is a large city.'],
            ["J'habite à Lyon.", 'I live in Lyon.', 'I am living in Lyon.'],
            ['Le magasin est fermé.', 'The shop is closed.', 'The store is closed.'],
            ["La gare est près d'ici.", 'The station is near here.', 'The train station is near here.', 'The station is close to here.', 'The station is nearby.', 'The train station is nearby.'],
          ],
        },
        {
          title: 'Directions',
          words: [
            ['à gauche', 'on the left / to the left', 'on the left', 'to the left', 'left'],
            ['à droite', 'on the right / to the right', 'on the right', 'to the right', 'right'],
            ['tout droit', 'straight ahead', 'straight', 'straight on'],
            ['aéroport', 'airport'],
            ['aller', 'to go'],
            ['chez moi', 'at / to my home', 'home', 'my home', 'at home'],
          ],
          sents: [
            ['Je rentre chez moi.', 'I am going home.', 'I go home.', 'I am going back home.', 'I am returning home.'],
            ['La gare est à gauche.', 'The station is on the left.', 'The train station is on the left.', 'The station is to the left.'],
            ["L'hôtel est à droite.", 'The hotel is on the right.', 'The hotel is to the right.'],
            ['Allez tout droit.', 'Go straight ahead.', 'Go straight.', 'Go straight on.'],
            ["Je vais à l'aéroport.", 'I am going to the airport.', 'I go to the airport.'],
          ],
        },
        {
          title: 'Transport',
          words: [
            ['bus', 'bus'],
            ['train', 'train'],
            ['voiture', 'car'],
            ['métro', 'subway / metro', 'subway', 'metro', 'underground'],
            ['vélo', 'bike', 'bicycle'],
            ['billet', 'ticket'],
            ['à pied', 'on foot'],
          ],
          sents: [
            ['Je prends le bus.', 'I take the bus.', 'I am taking the bus.'],
            ['Elle va au travail à pied.', 'She goes to work on foot.', 'She walks to work.'],
            ["Un billet, s'il vous plaît.", 'A ticket, please.', 'One ticket, please.'],
            ['Le train part à neuf heures.', 'The train leaves at nine o’clock.', 'The train leaves at nine.', 'The train departs at nine o’clock.'],
            ['Nous avons une voiture.', 'We have a car.', 'We have got a car.', 'We own a car.'],
            ['Il prend le métro.', 'He takes the subway.', 'He takes the metro.', 'He is taking the subway.', 'He is taking the metro.', 'He takes the underground.'],
          ],
        },
      ],
    },
    {
      title: 'Daily life',
      desc: 'Everyday actions, languages and work',
      tips: `
        <h3>Irregular verbs you need</h3>
        <table><tr><td></td><td>faire (do)</td><td>lire (read)</td><td>écrire (write)</td><td>dormir (sleep)</td></tr><tr><td>je</td><td>fais</td><td>lis</td><td>écris</td><td>dors</td></tr><tr><td>tu</td><td>fais</td><td>lis</td><td>écris</td><td>dors</td></tr><tr><td>il / elle</td><td>fait</td><td>lit</td><td>écrit</td><td>dort</td></tr><tr><td>ils / elles</td><td>font</td><td>lisent</td><td>écrivent</td><td>dorment</td></tr></table>
        <p>French has one present tense: <b>Je lis</b> = I read / I am reading.</p>
        <h3>Asking questions</h3>
        <p>Three ways, from casual to formal: <b>Tu parles français ?</b> (rising voice) · <b>Est-ce que tu parles français ?</b> · <b>Parles-tu français ?</b> (inversion). <b>Qu'est-ce que tu fais ?</b> = What are you doing?</p>
        <h3>Languages and jobs</h3>
        <p>Languages are masculine and lower-case: <b>le français, l'anglais</b>. After <b>parler</b> the article is usually dropped: <b>Je parle français.</b> Jobs take no article after être: <b>Je suis médecin.</b> Many have a feminine form: <b>professeur → professeure</b>.</p>`,
      lessons: [
        {
          title: 'Activities',
          words: [
            ['lire', 'to read'],
            ['écrire', 'to write'],
            ['dormir', 'to sleep'],
            ['faire', 'to do / to make', 'to do', 'to make'],
            ['livre', 'book'],
            ['lettre', 'letter'],
          ],
          sents: [
            ['Je lis un livre.', 'I am reading a book.', 'I read a book.'],
            ['Elle écrit une lettre.', 'She is writing a letter.', 'She writes a letter.'],
            ['Les enfants dorment.', 'The children are sleeping.', 'The children sleep.', 'The kids are sleeping.'],
            ['Où travailles-tu ?', 'Where do you work?', 'Where are you working?'],
            ["Qu'est-ce que tu fais ?", 'What are you doing?', 'What do you do?'],
          ],
        },
        {
          title: 'Languages',
          words: [
            ['parler', 'to speak', 'to talk'],
            ['apprendre', 'to learn'],
            ['comprendre', 'to understand'],
            ['langue', 'language'],
            ['un peu', 'a little', 'a bit'],
            ['aussi', 'also / too', 'also', 'too'],
          ],
          sents: [
            ['Tu parles français ?', 'Do you speak French?', 'Can you speak French?'],
            ['Je parle un peu français.', 'I speak a little French.', 'I speak a bit of French.'],
            ["J'apprends le français.", 'I am learning French.', 'I learn French.', 'I am studying French.', 'I study French.'],
            ['Je ne comprends pas.', 'I do not understand.', 'I do not get it.'],
            ['Vous parlez anglais ?', 'Do you speak English?', 'Can you speak English?'],
            ['Il parle aussi russe.', 'He also speaks Russian.', 'He speaks Russian too.', 'He speaks Russian as well.'],
          ],
        },
        {
          title: 'Work and study',
          words: [
            ['travail', 'work / job', 'work', 'job'],
            ['bureau', 'office', 'desk'],
            ['université', 'university'],
            ['médecin', 'doctor'],
            ['professeur', 'teacher', 'professor'],
            ['ingénieur', 'engineer'],
            ['collègue', 'colleague', 'coworker'],
          ],
          sents: [
            ['Je suis médecin.', 'I am a doctor.', 'I am a physician.'],
            ['Elle est professeure.', 'She is a teacher.', 'She is a professor.'],
            ['Il travaille dans un bureau.', 'He works in an office.', 'He is working in an office.'],
            ['Mon frère est ingénieur.', 'My brother is an engineer.'],
            ["J'étudie à l'université.", 'I study at the university.', 'I study at university.', 'I am studying at the university.', 'I am studying at university.'],
            ['Mes collègues sont sympas.', 'My colleagues are nice.', 'My coworkers are nice.'],
          ],
        },
      ],
    },
    {
      title: 'Shopping',
      desc: 'Colours, clothes and prices',
      tips: `
        <h3>Colours agree too</h3>
        <p>Colours come <b>after</b> the noun and agree with it: <b>un chat noir</b>, <b>une robe verte</b>, <b>des chaussures noires</b>. Some change more: <b>blanc → blanche</b>. Colours ending in -e (rouge, jaune) stay the same in the feminine.</p>
        <h3>This and these</h3>
        <p><b>ce</b> (m.), <b>cet</b> (m. before a vowel), <b>cette</b> (f.), <b>ces</b> (plural): <b>ce manteau, cette robe, ces chaussures</b>.</p>
        <h3>Asking the price</h3>
        <p><b>C'est combien ?</b> or <b>Combien ça coûte ?</b> = How much is it? <b>Je peux payer par carte ?</b> = Can I pay by card? <b>En espèces</b> = in cash.</p>
        <h3>Pouvoir and vouloir</h3>
        <p>je peux / je veux, tu peux / tu veux, il peut / il veut. Followed by an infinitive: <b>Je veux acheter un manteau.</b></p>`,
      lessons: [
        {
          title: 'Colours',
          words: [
            ['rouge', 'red'],
            ['bleu', 'blue'],
            ['vert', 'green'],
            ['noir', 'black'],
            ['blanc', 'white'],
            ['jaune', 'yellow'],
            ['couleur', 'colour', 'color'],
          ],
          sents: [
            ['La voiture est rouge.', 'The car is red.'],
            ["J'aime le bleu.", 'I like blue.', 'I love blue.', 'I like the color blue.', 'I like the colour blue.'],
            ['La maison est blanche.', 'The house is white.'],
            ['Le ciel est bleu.', 'The sky is blue.'],
            ['Quelle est ta couleur préférée ?', 'What is your favorite color?', 'What is your favourite colour?', 'What is your favorite colour?', 'What is your favourite color?'],
            ['Il a un chat noir.', 'He has a black cat.', 'He has got a black cat.'],
          ],
        },
        {
          title: 'Clothes',
          words: [
            ['chemise', 'shirt'],
            ['pantalon', 'trousers / pants', 'trousers', 'pants'],
            ['robe', 'dress'],
            ['chaussures', 'shoes'],
            ['manteau', 'coat'],
            ['acheter', 'to buy'],
          ],
          sents: [
            ['Je cherche une chemise.', 'I am looking for a shirt.', 'I look for a shirt.'],
            ['Elle achète une robe verte.', 'She is buying a green dress.', 'She buys a green dress.'],
            ['Ces chaussures sont belles.', 'These shoes are beautiful.', 'These shoes are nice.', 'Those shoes are beautiful.'],
            ['Il porte un manteau noir.', 'He is wearing a black coat.', 'He wears a black coat.'],
            ['Je voudrais acheter un pantalon.', 'I would like to buy trousers.', 'I would like to buy a pair of trousers.', 'I would like to buy pants.', 'I would like to buy a pair of pants.'],
          ],
        },
        {
          title: 'Prices',
          words: [
            ['combien', 'how much / how many', 'how much', 'how many'],
            ['euro', 'euro'],
            ['cher', 'expensive'],
            ['prix', 'price'],
            ['payer', 'to pay'],
            ['espèces', 'cash'],
            ['bon marché', 'cheap', 'inexpensive'],
          ],
          sents: [
            ["C'est combien ?", 'How much is it?', 'How much is this?', 'How much is that?'],
            ["C'est trop cher.", 'It is too expensive.', 'That is too expensive.', 'This is too expensive.'],
            ['Ça coûte dix euros.', 'It costs ten euros.', 'That costs ten euros.', 'This costs ten euros.'],
            ['Je peux payer par carte ?', 'Can I pay by card?', 'Can I pay with a card?', 'May I pay by card?', 'Can I pay with card?', 'Is it possible to pay by card?'],
            ['Je paie en espèces.', 'I pay in cash.', 'I am paying in cash.', 'I pay cash.'],
            ['Le prix est bon.', 'The price is good.', 'The price is right.'],
            ['Cette chemise est bon marché.', 'This shirt is cheap.', 'This shirt is inexpensive.'],
          ],
        },
      ],
    },
    {
      title: 'Home and routine',
      desc: 'Your home, your day and telling the time',
      tips: `
        <h3>Reflexive verbs</h3>
        <p>Daily routine uses reflexive verbs, with a pronoun that matches the subject: <b>se lever</b> (to get up) → <b>je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent</b>. Also <b>se coucher</b> (to go to bed), <b>s'appeler</b> (to be called).</p>
        <h3>Telling the time</h3>
        <table><tr><td>Il est huit heures.</td><td>8:00</td></tr><tr><td>Il est huit heures et quart.</td><td>8:15</td></tr><tr><td>Il est huit heures et demie.</td><td>8:30</td></tr><tr><td>Il est neuf heures moins le quart.</td><td>8:45</td></tr><tr><td>Il est midi / minuit.</td><td>12:00</td></tr></table>
        <p>Timetables use the 24-hour clock: <b>dix-huit heures</b> = 6 p.m.</p>
        <h3>How often</h3>
        <p><b>toujours</b> (always), <b>souvent</b> (often), <b>parfois</b> (sometimes), <b>jamais</b> (never, with ne: <b>je ne bois jamais de café</b>). They go right after the verb: <b>Je lis toujours.</b></p>`,
      lessons: [
        {
          title: 'At home',
          words: [
            ['appartement', 'apartment', 'flat'],
            ['chambre', 'bedroom', 'room'],
            ['cuisine', 'kitchen', 'cooking'],
            ['salle de bain', 'bathroom'],
            ['table', 'table'],
            ['lit', 'bed'],
            ['clé', 'key'],
          ],
          sents: [
            ["J'habite dans un appartement.", 'I live in an apartment.', 'I live in a flat.'],
            ['La cuisine est petite.', 'The kitchen is small.', 'The kitchen is little.'],
            ['Il y a deux chambres.', 'There are two bedrooms.', 'There are two rooms.'],
            ['Le lit est confortable.', 'The bed is comfortable.', 'The bed is comfy.'],
            ['La salle de bain est à droite.', 'The bathroom is on the right.', 'The bathroom is to the right.'],
            ['Les clés sont sur la table.', 'The keys are on the table.'],
          ],
        },
        {
          title: 'My day',
          words: [
            ['se lever', 'to get up'],
            ['se coucher', 'to go to bed'],
            ['matin', 'morning'],
            ['soir', 'evening'],
            ['toujours', 'always'],
            ['souvent', 'often'],
            ['tard', 'late'],
          ],
          sents: [
            ['Je me lève à sept heures.', 'I get up at seven o’clock.', 'I get up at seven.', 'I wake up at seven.'],
            ['Le matin, je bois un café.', 'In the morning I drink a coffee.', 'In the morning I drink coffee.', 'I drink a coffee in the morning.', 'I drink coffee in the morning.'],
            ['Elle se couche tard.', 'She goes to bed late.', 'She goes to sleep late.'],
            ['Il travaille tous les jours.', 'He works every day.', 'He works each day.'],
            ['Nous mangeons souvent au restaurant.', 'We often eat at the restaurant.', 'We often eat at restaurants.', 'We often eat out.', 'We eat at the restaurant often.'],
            ['Le soir, je lis toujours.', 'In the evening I always read.', 'I always read in the evening.'],
          ],
        },
        {
          title: 'Telling the time',
          words: [
            ['midi', 'noon', 'midday'],
            ['minuit', 'midnight'],
            ['et demie', 'half past', 'thirty'],
            ['et quart', 'quarter past', 'a quarter past', 'fifteen'],
            ['en retard', 'late (not on time)', 'late'],
            ['tôt', 'early'],
            ['minute', 'minute'],
          ],
          sents: [
            ['Il est huit heures et demie.', 'It is half past eight.', 'It is eight thirty.'],
            ['Il est midi.', 'It is noon.', 'It is midday.', 'It is twelve o’clock.'],
            ['Le film commence à neuf heures et quart.', 'The film starts at a quarter past nine.', 'The movie starts at a quarter past nine.', 'The film starts at nine fifteen.', 'The movie starts at nine fifteen.', 'The movie starts at quarter past nine.', 'The film starts at quarter past nine.'],
            ['Tu es en retard !', 'You are late!', 'You are running late!'],
            ['Je me lève tôt.', 'I get up early.', 'I wake up early.'],
            ['Encore cinq minutes !', 'Five more minutes!', 'Another five minutes!'],
          ],
        },
      ],
    },
    {
      title: 'Weather and free time',
      desc: 'Seasons, weather and hobbies',
      tips: `
        <h3>Weather with faire</h3>
        <p>Most weather uses <b>il fait</b>: <b>il fait beau</b> (it’s nice), <b>il fait chaud</b> (hot), <b>il fait froid</b> (cold). Rain and snow have their own verbs: <b>il pleut</b>, <b>il neige</b>. Ask: <b>Quel temps fait-il ?</b></p>
        <h3>Seasons</h3>
        <p><b>en été, en automne, en hiver</b>, but <b>au printemps</b> (because printemps starts with a consonant sound).</p>
        <h3>Jouer à / jouer de, faire du</h3>
        <p>Sports and games: <b>jouer au football</b>. Instruments: <b>jouer du piano</b>. General activities: <b>faire du sport, faire de la natation</b>.</p>
        <h3>Aimer + infinitive</h3>
        <p><b>J'aime danser</b> = I like dancing / to dance. <b>On</b> means “we” in everyday speech: <b>On regarde un film ?</b> = Shall we watch a film?</p>`,
      lessons: [
        {
          title: 'Weather',
          words: [
            ['temps', 'weather / time', 'weather', 'time'],
            ['soleil', 'sun'],
            ['pluie', 'rain'],
            ['neige', 'snow'],
            ['chaud', 'hot / warm', 'hot', 'warm'],
            ['froid', 'cold'],
          ],
          sents: [
            ["Il fait beau aujourd'hui.", 'The weather is nice today.', 'It is nice today.', 'It is nice out today.', 'The weather is good today.'],
            ['Il pleut.', 'It is raining.', 'It rains.'],
            ['Il neige en hiver.', 'It snows in winter.', 'In winter it snows.'],
            ['Il fait froid.', 'It is cold.'],
            ['Il fait chaud en été.', 'It is hot in summer.', 'It is warm in summer.', 'It is hot in the summer.'],
            ['Quel temps fait-il ?', 'What is the weather like?', 'How is the weather?'],
          ],
        },
        {
          title: 'Seasons',
          words: [
            ['printemps', 'spring'],
            ['été', 'summer'],
            ['automne', 'autumn', 'fall'],
            ['hiver', 'winter'],
            ['mer', 'sea', 'seaside'],
            ['montagne', 'mountain', 'mountains'],
          ],
          sents: [
            ["J'aime le printemps.", 'I like spring.', 'I love spring.', 'I like the spring.'],
            ['En été, nous allons à la mer.', 'In summer we go to the sea.', 'In summer we go to the seaside.', 'In the summer we go to the sea.', 'We go to the sea in summer.', 'We go to the seaside in summer.'],
            ["L'automne est beau ici.", 'Autumn is beautiful here.', 'Fall is beautiful here.', 'The autumn is beautiful here.'],
            ['En hiver, ils vont à la montagne.', 'In winter they go to the mountains.', 'They go to the mountains in winter.', 'In the winter they go to the mountains.'],
            ['La mer est froide.', 'The sea is cold.'],
          ],
        },
        {
          title: 'Hobbies',
          words: [
            ['sport', 'sport', 'sports'],
            ['musique', 'music'],
            ['film', 'film', 'movie'],
            ['jouer', 'to play'],
            ['chanter', 'to sing'],
            ['danser', 'to dance'],
            ['cuisiner', 'to cook'],
          ],
          sents: [
            ['Je joue au football.', 'I play football.', 'I play soccer.', 'I am playing football.', 'I am playing soccer.'],
            ["J'écoute de la musique.", 'I listen to music.', 'I am listening to music.', 'I am listening to some music.'],
            ['Elle aime danser.', 'She likes to dance.', 'She likes dancing.', 'She loves to dance.', 'She loves dancing.'],
            ['On regarde un film ?', 'Shall we watch a film?', 'Shall we watch a movie?', 'Should we watch a movie?', 'Should we watch a film?'],
            ['Mon père cuisine bien.', 'My father cooks well.', 'My dad cooks well.'],
            ['Tu fais du sport ?', 'Do you do sports?', 'Do you play sports?', 'Do you do sport?', 'Do you exercise?'],
          ],
        },
      ],
    },
    {
      title: 'Past and future',
      desc: 'What you did and what you are going to do',
      tips: `
        <h3>The past: passé composé</h3>
        <p>Use <b>avoir</b> in the present + a past participle: <b>j'ai mangé</b> (I ate / I have eaten). Regular participles: <b>-er → -é</b> (manger → mangé), <b>-ir → -i</b> (finir → fini). Common irregular ones: <b>vu</b> (voir), <b>fait</b> (faire), <b>pris</b> (prendre), <b>bu</b> (boire), <b>lu</b> (lire).</p>
        <h3>Être verbs</h3>
        <p>Verbs of movement and change use <b>être</b> instead, and the participle agrees like an adjective: <b>il est allé, elle est allée, ils sont restés</b>. The main ones: aller, venir, partir, arriver, rester, entrer, sortir, naître, mourir.</p>
        <h3>The near future: aller + infinitive</h3>
        <p>The easiest way to talk about the future: <b>Je vais voyager</b> = I am going to travel. <b>Nous allons visiter Rome.</b></p>
        <h3>Time words</h3>
        <p>Past: <b>hier, la semaine dernière, l'année dernière</b>. Future: <b>demain, la semaine prochaine, l'année prochaine</b>. <b>Déjà</b> (already) goes between avoir and the participle: <b>J'ai déjà fini.</b></p>`,
      lessons: [
        {
          title: 'Yesterday',
          words: [
            ['voir', 'to see'],
            ['finir', 'to finish'],
            ['déjà', 'already'],
            ['dernier', 'last'],
            ['rester', 'to stay'],
            ['semaine', 'week'],
          ],
          sents: [
            ["J'ai mangé une pomme.", 'I ate an apple.', 'I have eaten an apple.'],
            ['Hier, il a travaillé.', 'He worked yesterday.', 'Yesterday he worked.'],
            ['Nous avons vu un film.', 'We saw a film.', 'We saw a movie.', 'We have seen a film.', 'We have seen a movie.', 'We watched a movie.', 'We watched a film.'],
            ['Elle est allée à Paris.', 'She went to Paris.', 'She has gone to Paris.'],
            ["J'ai déjà fini.", 'I have already finished.', 'I already finished.'],
            ['Ils sont restés à la maison la semaine dernière.', 'They stayed at home last week.', 'They stayed home last week.', 'Last week they stayed at home.', 'Last week they stayed home.'],
          ],
        },
        {
          title: 'Plans',
          words: [
            ['vacances', 'holidays / vacation', 'holidays', 'holiday', 'vacation'],
            ['voyager', 'to travel'],
            ['prochain', 'next'],
            ['visiter', 'to visit'],
            ['année', 'year (the whole year)', 'year'],
            ['partir', 'to leave', 'to go away'],
          ],
          sents: [
            ['Je vais voyager en été.', 'I am going to travel in summer.', 'I am going to travel in the summer.', 'I will travel in summer.', 'I will travel in the summer.'],
            ['Nous allons visiter Rome.', 'We are going to visit Rome.', 'We will visit Rome.'],
            ['Elle va partir demain.', 'She is going to leave tomorrow.', 'She will leave tomorrow.'],
            ['Les vacances commencent la semaine prochaine.', 'The holidays start next week.', 'The vacation starts next week.', 'The holidays begin next week.', 'The vacation begins next week.'],
            ["L'année prochaine, je vais apprendre le russe.", 'Next year I am going to learn Russian.', 'I am going to learn Russian next year.', 'Next year I will learn Russian.', 'I will learn Russian next year.'],
          ],
        },
        {
          title: 'Travel',
          words: [
            ['passeport', 'passport'],
            ['valise', 'suitcase'],
            ['plage', 'beach'],
            ['musée', 'museum'],
            ['photo', 'photo', 'picture', 'photograph'],
            ['réserver', 'to book', 'to reserve'],
            ['avion', 'plane', 'airplane'],
          ],
          sents: [
            ["J'ai réservé une chambre.", 'I booked a room.', 'I have booked a room.', 'I reserved a room.', 'I have reserved a room.'],
            ['Où est mon passeport ?', 'Where is my passport?'],
            ['La valise est lourde.', 'The suitcase is heavy.'],
            ['Nous allons à la plage.', 'We are going to the beach.', 'We go to the beach.'],
            ['Le musée ouvre à dix heures.', 'The museum opens at ten o’clock.', 'The museum opens at ten.'],
            ['Elle prend des photos.', 'She takes photos.', 'She is taking photos.', 'She takes pictures.', 'She is taking pictures.'],
            ["L'avion part à midi.", 'The plane leaves at noon.', 'The plane departs at noon.', 'The plane leaves at midday.'],
          ],
        },
      ],
    },
  ],
  gloss: {
    'madame': 'madam / Mrs', 'comment': 'how', 'allez-vous': 'are you (going) — comment allez-vous = how are you', 'ça': 'it / that',
    'va': 'goes', 'bien': 'well', 'beaucoup': 'a lot / much', "m'appelle": '(I) call myself — je m\'appelle = my name is',
    'paul': 'Paul (name)', "t'appelles": '(you) call yourself', 'suis': 'am', 'est': 'is', 'enchanté': 'nice to meet you (said by a man)',
    'et': 'and', 'toi': 'you (after a word like “and”)', 'américaine': 'American (f.)', "j'habite": 'I live', 'à': 'in / at / to',
    'paris': 'Paris', 'habites': '(you) live', 'de': 'from / of', 'montréal': 'Montreal', 'viens': '(I) come', 'du': 'from the / some',
    'canada': 'Canada', 'où': 'where', 'ton': 'your (m.)', 'nous': 'we', 'avons': '(we) have', 'une': 'a / one (f.)', 'grande': 'big (f.)',
    "j'ai": 'I have', 'a': 'has', 'un': 'a / one', "c'est": 'it is / this is', 'petite': 'small (f.)', 'avez': '(you) have', 'des': 'some',
    'enfants': 'children', 'quel': 'what / which', 'as-tu': 'do you have', 'vingt': 'twenty', 'ans': 'years', 'vieille': 'old (f.)',
    'très': 'very', 'belle': 'beautiful (f.)', 'sommes': '(we) are', 'contents': 'happy (plural)', 'bois': '(I) drink', "l'eau": 'the water',
    'veux': '(you) want', "j'aime": 'I like / I love', 'le': 'the (m.)', 'la': 'the (f.)', 'mange': 'eat / eats', 'ne': 'not (ne … pas)',
    'pas': 'not (ne … pas)', 'bonne': 'good (f.)', 'délicieux': 'delicious', "l'addition": 'the bill', 'huit': 'eight', 'heures': "o'clock / hours",
    'dînons': '(we) have dinner', 'au': 'at the / to the', 'restaurant': 'restaurant', 'frères': 'brothers', 'pommes': 'apples',
    'cafés': 'coffees', 'sœurs': 'sisters', 'quelle': 'what / which (f.)', 'est-il': 'is it', "c'était": 'it was', 'travaille': '(I) work',
    "j'ai trente": 'I am thirty', 'livre': 'book', 'coûte': 'costs', 'euros': 'euros', 'musée': 'museum', 'fermé': 'closed',
    'travaillons': '(we) work', 'il': 'he / it', 'y': 'there — il y a = there is / there are', 'personnes': 'people', 'je': 'I', 'libre': 'free',
    "l'hôtel": 'the hotel', 'lyon': 'Lyon', "d'ici": 'from here', 'ici': 'here', 'rentre': '(I) go back', 'chez': 'at the home of',
    'moi': 'me', 'gauche': 'left', 'droite': 'right', 'allez': 'go (polite command)', 'tout': 'all — tout droit = straight ahead', 'droit': 'straight',
    'vais': '(I) go / am going', "l'aéroport": 'the airport', 'prends': '(I) take', 'pied': 'foot — à pied = on foot', 'part': 'leaves',
    'neuf': 'nine', 'prend': 'takes', 'lis': '(I) read', 'écrit': 'writes', 'les': 'the (plural)', 'dorment': '(they) sleep',
    'travailles-tu': 'do you work', "qu'est-ce": 'what (is it)', 'que': 'that / what', 'fais': '(you) do', 'parles': '(you) speak',
    'parle': '(I / he) speak(s)', 'peu': 'little — un peu = a little', "j'apprends": 'I learn', 'comprends': '(I) understand',
    'parlez': '(you) speak', 'russe': 'Russian', 'professeure': 'teacher (f.)', 'dans': 'in', "j'étudie": 'I study',
    "l'université": 'the university', 'mes': 'my (plural)', 'collègues': 'colleagues', 'sont': '(they) are', 'sympas': 'nice (casual)',
    'blanche': 'white (f.)', 'ciel': 'sky', 'ta': 'your (f.)', 'préférée': 'favourite (f.)', 'chat': 'cat', 'cherche': '(I) look for',
    'achète': 'buys', 'verte': 'green (f.)', 'ces': 'these / those', 'belles': 'beautiful (f. plural)', 'porte': 'wears', 'voudrais': '(I) would like',
    'trop': 'too', 'peux': '(I) can', 'par': 'by', 'paie': '(I) pay', 'en': 'in', 'bon': 'good', 'cette': 'this (f.)', 'marché': 'market — bon marché = cheap',
    "j'habite dans": 'I live in', 'deux': 'two', 'confortable': 'comfortable', 'salle': 'room', 'bain': 'bath', 'clés': 'keys', 'sur': 'on',
    'me': 'myself', 'lève': 'get up (je me lève)', 'sept': 'seven', 'se': 'oneself', 'couche': 'goes to bed', 'tous': 'all / every — tous les jours = every day',
    'jours': 'days', 'mangeons': '(we) eat', 'demie': 'half', 'commence': 'starts', 'quart': 'quarter', 'es': '(you) are', 'retard': 'delay — en retard = late',
    'encore': 'more / again', 'cinq': 'five', 'minutes': 'minutes', 'fait': 'makes / does — il fait beau = it is nice', 'beau': 'nice / beautiful',
    'pleut': 'it rains', 'neige': 'snows / snow', 'fait-il': 'is it (weather)', 'allons': '(we) go / are going', 'vont': '(they) go',
    'ils': 'they', 'froide': 'cold (f.)', "l'automne": 'autumn', 'joue': '(I) play', 'football': 'football / soccer', "j'écoute": 'I listen to',
    'aime': 'likes / loves', 'on': 'we (casual) / one', 'regarde': 'watch / watches', 'cuisine': 'cooks / kitchen', 'mangé': 'eaten / ate',
    'travaillé': 'worked', 'vu': 'seen / saw', 'allée': 'gone / went (f.)', 'fini': 'finished', 'restés': 'stayed (plural)', 'maison': 'house / home',
    'dernière': 'last (f.)', 'prochaine': 'next (f.)', 'commencent': '(they) start', "l'année": 'the year', 'apprendre': 'to learn',
    'réservé': 'booked', 'lourde': 'heavy (f.)', 'ouvre': 'opens', 'dix': 'ten', 'photos': 'photos', "l'avion": 'the plane',
    'trois': 'three', 'quatre': 'four', 'demain': 'tomorrow', 'samedi': 'Saturday', 'hier': 'yesterday', 'dimanche': 'Sunday',
    'trente': 'thirty', 'cent': 'hundred', 'mercredi': 'Wednesday', 'lundi': 'Monday', 'vendredi': 'Friday', 'ville': 'city',
    'tu': 'you', 'elle': 'she / it', 'mon': 'my', 'ma': 'my', 'mère': 'mother', 'père': 'father', 'frère': 'brother', 'sœur': 'sister',
    'famille': 'family', 'voici': 'here is', 'fils': 'son', 'fille': 'daughter', 'amie': 'friend (f.)', 'ami': 'friend (m.)',
  },
  // Sounds of French: [spelling, sound, hint, example word, example meaning]
  letters: [
    ['é', '/e/', 'like “ay” in “say”, short and pure', 'café', 'coffee'],
    ['è / ê', '/ɛ/', 'like “e” in “bed”', 'mère', 'mother'],
    ['e', '/ə/', 'a light “uh”; usually silent at the end of a word', 'petit', 'small'],
    ['ou', '/u/', 'like “oo” in “food”', 'vous', 'you'],
    ['u', '/y/', 'say “ee” with rounded lips', 'tu', 'you'],
    ['eu', '/ø/', 'say “ay” with rounded lips', 'deux', 'two'],
    ['oi', '/wa/', 'like “wa” in “water”', 'moi', 'me'],
    ['au / eau', '/o/', 'like “o” in “go”, with no glide', 'eau', 'water'],
    ['ai', '/ɛ/', 'like “e” in “bed”', 'lait', 'milk'],
    ['an / en', '/ɑ̃/', 'nasal “ah”: air through the nose, no n sound', 'enfant', 'child'],
    ['on', '/ɔ̃/', 'nasal “oh”, no n sound', 'bonjour', 'hello'],
    ['in / ain', '/ɛ̃/', 'nasal “eh”, no n sound', 'pain', 'bread'],
    ['ch', '/ʃ/', 'like “sh” in “shoe”', 'chat', 'cat'],
    ['gn', '/ɲ/', 'like “ny” in “canyon”', 'montagne', 'mountain'],
    ['j / ge', '/ʒ/', 'like “s” in “pleasure”', 'je', 'I'],
    ['r', '/ʁ/', 'made in the throat, like a soft gargle', 'rouge', 'red'],
    ['ç', '/s/', 'always “s”', 'garçon', 'boy'],
    ['h', 'silent', 'never pronounced', 'homme', 'man'],
    ['qu', '/k/', 'like “k”', 'quatre', 'four'],
    ['ill', '/j/', 'usually like “y” in “yes”', 'fille', 'daughter'],
    ['-s, -t, -d, -x', 'silent', 'most final consonants are not pronounced', 'petit', 'small'],
  ],
};
window.OL_COURSES.fr.sources = [
  'France Éducation International: DELF A1 exam description (topics and tasks)',
  'Council of Europe, CEFR descriptors: A1 topics and can-do statements',
  'French pronunciation guides (nasal vowels, liaison, silent final consonants): Elon.io, Lingvist, Introduction to French (Pressbooks)',
];
Object.assign(window.OL_COURSES.fr.gloss, {
  "s'il": 'if it — s\'il vous plaît = please', 'plaît': 'pleases — s\'il vous plaît = please', 'chambres': 'bedrooms', 'rome': 'Rome',
});

// Stories: [speaker, French, English]; questions: [question, [correct, wrong, wrong]]
[
  { title: 'Une nouvelle amie', lines: [
    ['Léa', 'Salut ! Je suis Léa. Et toi ?', 'Hi! I am Léa. And you?'],
    ['Tom', 'Salut, Léa ! Je m\'appelle Tom.', 'Hi, Léa! My name is Tom.'],
    ['Léa', 'Tu viens d\'où, Tom ?', 'Where are you from, Tom?'],
    ['Tom', 'Je viens de Londres. Je suis anglais.', 'I come from London. I am English.'],
    ['Léa', 'Enchantée ! Moi, j\'habite à Lyon.', 'Nice to meet you! I live in Lyon.'],
  ], q: [['Where is Tom from?', ['London', 'Lyon', 'Paris']], ['Where does Léa live?', ['Lyon', 'London', 'Nice']]] },
  { title: 'La photo de famille', lines: [
    ['Hugo', 'Voici une photo de ma famille.', 'Here is a photo of my family.'],
    ['Chloé', "C'est qui ?", 'Who is that?'],
    ['Hugo', "C'est mon frère Lucas. Il a vingt ans.", 'That is my brother Lucas. He is twenty.'],
    ['Chloé', 'Il est grand ! Et la petite fille ?', 'He is tall! And the little girl?'],
    ['Hugo', "C'est ma sœur. Elle est très gentille.", 'That is my sister. She is very kind.'],
  ], q: [['How old is Lucas?', ['Twenty', 'Ten', 'Thirty']], ['What is Hugo’s sister like?', ['Very kind', 'Very tall', 'Very old']]] },
  { title: 'Au restaurant', lines: [
    ['Serveur', 'Bonsoir ! Voici la carte.', 'Good evening! Here is the menu.'],
    ['Emma', 'Merci. Je voudrais une soupe et du poisson.', 'Thank you. I would like a soup and some fish.'],
    ['Serveur', 'Et comme boisson ?', 'And to drink?'],
    ['Emma', "De l'eau, s'il vous plaît. Je ne bois pas de vin.", 'Water, please. I do not drink wine.'],
    ['Emma', "C'est délicieux ! L'addition, s'il vous plaît.", 'It is delicious! The bill, please.'],
  ], q: [['What does Emma drink?', ['Water', 'Wine', 'Coffee']], ['What does she order?', ['Soup and fish', 'Bread and cheese', 'Meat']]] },
  { title: 'Samedi', lines: [
    ['Inès', 'Tu travailles samedi ?', 'Are you working on Saturday?'],
    ['Louis', 'Non, je travaille du lundi au vendredi.', 'No, I work Monday to Friday.'],
    ['Inès', 'Super ! On va au cinéma samedi ?', 'Great! Shall we go to the cinema on Saturday?'],
    ['Louis', "D'accord ! À quelle heure ?", 'OK! At what time?'],
    ['Inès', 'À huit heures.', 'At eight.'],
    ['Louis', 'Parfait. À samedi !', 'Perfect. See you on Saturday!'],
  ], q: [['When does Louis work?', ['Monday to Friday', 'Every day', 'On Saturday']], ['What time do they meet?', ['Eight', 'Nine', 'Noon']]] },
  { title: 'Où est la gare ?', lines: [
    ['Touriste', 'Excusez-moi, où est la gare ?', 'Excuse me, where is the station?'],
    ['Femme', 'Allez tout droit, puis à gauche.', 'Go straight ahead, then left.'],
    ['Touriste', "C'est loin ?", 'Is it far?'],
    ['Femme', "Non, c'est près. Dix minutes à pied.", 'No, it is close. Ten minutes on foot.'],
    ['Touriste', 'Merci beaucoup !', 'Thank you very much!'],
    ['Femme', 'De rien !', 'You are welcome!'],
  ], q: [['How far is the station?', ['Ten minutes on foot', 'Ten minutes by bus', 'An hour']], ['Which way does the tourist turn?', ['Left', 'Right', 'Back']]] },
  { title: 'Les langues', lines: [
    ['Nina', 'Tu parles anglais ?', 'Do you speak English?'],
    ['Paul', "Oui, et j'apprends le russe.", 'Yes, and I am learning Russian.'],
    ['Nina', "Le russe ? C'est difficile !", 'Russian? That is hard!'],
    ['Paul', "Pas trop. J'étudie tous les soirs.", 'Not too hard. I study every evening.'],
    ['Nina', 'Bravo ! Moi, je parle un peu italien.', 'Well done! I speak a little Italian.'],
  ], q: [['Which language is Paul learning?', ['Russian', 'Italian', 'English']], ['When does Paul study?', ['Every evening', 'Every morning', 'On Sundays']]] },
  { title: 'Une nouvelle chemise', lines: [
    ['Vendeuse', 'Bonjour ! Je peux vous aider ?', 'Hello! Can I help you?'],
    ['Client', 'Oui, je cherche une chemise bleue.', 'Yes, I am looking for a blue shirt.'],
    ['Vendeuse', 'Cette chemise bleue coûte quarante euros.', 'This blue shirt costs forty euros.'],
    ['Client', "C'est un peu cher. Et la chemise blanche ?", 'It is a bit expensive. And the white shirt?'],
    ['Vendeuse', 'Vingt euros.', 'Twenty euros.'],
    ['Client', 'Parfait, je la prends. Je peux payer par carte ?', 'Perfect, I will take it. Can I pay by card?'],
  ], q: [['Which shirt does he buy?', ['The white one', 'The blue one', 'The red one']], ['How much does it cost?', ['20 euros', '40 euros', '10 euros']]] },
  { title: 'Le matin', lines: [
    ['Lucas', 'Je me lève à six heures tous les jours.', 'I get up at six every day.'],
    ['Manon', "À six heures ? C'est tôt !", 'At six? That is early!'],
    ['Lucas', 'Oui, je prends le train à sept heures.', 'Yes, I take the train at seven.'],
    ['Manon', 'Moi, je me lève à huit heures et demie.', 'I get up at half past eight.'],
    ['Lucas', "Et tu n'es pas en retard ?", 'And you are not late?'],
    ['Manon', 'Non, je travaille chez moi !', 'No, I work at home!'],
  ], q: [['What time does Lucas get up?', ['Six', 'Seven', 'Half past eight']], ['Why is Manon not late?', ['She works at home', 'She takes the train', 'She gets up early']]] },
  { title: 'Il pleut à Paris', lines: [
    ['Julie', 'Quel temps fait-il à Nice ?', 'What is the weather like in Nice?'],
    ['Théo', 'Il fait beau et chaud. Je vais à la plage !', 'It is nice and warm. I am going to the beach!'],
    ['Julie', 'Ici, à Paris, il pleut.', 'Here in Paris it is raining.'],
    ['Théo', 'Tu aimes la pluie ?', 'Do you like the rain?'],
    ['Julie', 'Non ! Je reste à la maison et je regarde un film.', 'No! I am staying at home and watching a film.'],
  ], q: [['What is the weather like in Paris?', ['Rainy', 'Sunny and warm', 'Snowy']], ['What is Julie doing?', ['Watching a film at home', 'Going to the beach', 'Playing football']]] },
  { title: 'Après les vacances', lines: [
    ['Camille', 'Où es-tu allé pendant les vacances ?', 'Where did you go during the holidays?'],
    ['Nathan', "Je suis allé en Italie. J'ai visité Rome.", 'I went to Italy. I visited Rome.'],
    ['Camille', 'Génial ! Tu as pris des photos ?', 'Great! Did you take photos?'],
    ['Nathan', 'Oui, beaucoup ! Et toi ?', 'Yes, lots! And you?'],
    ['Camille', "L'année prochaine, je vais voyager au Japon.", 'Next year I am going to travel to Japan.'],
  ], q: [['Where did Nathan go?', ['Italy', 'Japan', 'Spain']], ['What will Camille do next year?', ['Travel to Japan', 'Visit Rome', 'Stay at home']]] },
].forEach((s, u) => { window.OL_COURSES.fr.units[u].story = s; });
