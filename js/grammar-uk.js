// OpenLingo grammar for Ukrainian: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js; loads after it.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
window.OL_GRAMMAR.uk = {
  pron: ['я', 'ти', 'він / вона', 'ми', 'ви', 'вони'],
  topics: [
    { id: 'gender', t: 'Gender: цей, ця, це', lv: 'A1',
      body: `<p>The last letter usually shows the gender. A consonant or <b>-й</b> is masculine (<b>цей дім</b>), <b>-а, -я</b> is feminine (<b>ця кава</b>), and <b>-о, -е</b> is neuter (<b>це вікно</b>).</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td></tr><tr><td>this</td><td>цей</td><td>ця</td><td>це</td></tr><tr><td>my</td><td>мій</td><td>моя</td><td>моє</td></tr><tr><td>one</td><td>один</td><td>одна</td><td>одне</td></tr></table>
<p>Some feminine nouns end in a consonant: <b>ця ніч, ця сіль, ця любов</b>. Many nouns in <b>-ння, -ття</b> are neuter: <b>це життя</b>. Men can end in <b>-а, -о</b>: <b>цей колега, мій тато</b>.</p>`,
      d: [
        ['___ кава холодна.', ['Ця', 'Цей', 'Це'], 'This coffee is cold.'],
        ['Це ___ дім.', ['мій', 'моя', 'моє'], 'This is my house.'],
        ['___ вікно відчинене.', ['Це', 'Ця', 'Цей'], 'This window is open.'],
        ['Це була довга ___.', ['ніч', 'день', 'літо'], 'It was a long night.'],
        ['У мене тільки ___ питання.', ['одне', 'один', 'одна'], 'I have only one question.'],
      ] },
    { id: 'adjagree', t: 'Adjectives: добрий, добра, добре', lv: 'A1',
      body: `<p>Adjectives match their noun: <b>добрий сік, добра кава, добре молоко</b>. The plural has one form for every gender: <b>добрі люди, добрі книжки</b>.</p>
<p>A small soft group has <b>-ій, -я, -є, -і</b>: <b>синій, синя, синє, сині</b>; <b>останній, остання, останнє</b>.</p>`,
      d: [
        ['Моя сестра ___.', ['висока', 'високий', 'високе'], 'My sister is tall.'],
        ['Це ___ сік.', ['добрий', 'добра', 'добре'], 'This is good juice.'],
        ['Ці черевики ___.', ['дорогі', 'дорогий', 'дорога'], 'These shoes are expensive.'],
        ['Море ___.', ['холодне', 'холодний', 'холодна'], 'The sea is cold.'],
        ['У неї ___ сукня.', ['синя', 'синій', 'синє'], 'She has a blue dress.'],
      ] },
    { id: 'present', t: 'The present tense', lv: 'A1',
      body: `<p>There are two patterns. Learn the <b>я</b> and <b>ти</b> forms; the rest follow.</p>
<table><tr><td></td><td>читати</td><td>говорити</td><td>працювати</td></tr><tr><td>я</td><td>читаю</td><td>говорю</td><td>працюю</td></tr><tr><td>ти</td><td>читаєш</td><td>говориш</td><td>працюєш</td></tr><tr><td>він, вона</td><td>читає</td><td>говорить</td><td>працює</td></tr><tr><td>ми</td><td>читаємо</td><td>говоримо</td><td>працюємо</td></tr><tr><td>ви</td><td>читаєте</td><td>говорите</td><td>працюєте</td></tr><tr><td>вони</td><td>читають</td><td>говорять</td><td>працюють</td></tr></table>
<p>One form covers “I read” and “I am reading”. “To be” is normally left out: <b>Я студент</b> = I am a student.</p>`,
      d: [
        ['Я ___ в офісі.', ['працюю', 'працює', 'працюють'], 'I work in an office.'],
        ['Що ти ___?', ['робиш', 'робить', 'роблю'], 'What are you doing?'],
        ['Вони ___ газету.', ['читають', 'читаю', 'читаєте'], 'They are reading a newspaper.'],
        ['Ми ___ українською.', ['говоримо', 'говорять', 'говорите'], 'We speak Ukrainian.'],
        ['Де ви ___?', ['живете', 'живеш', 'живу'], 'Where do you live? (polite)'],
      ] },
    { id: 'have', t: 'I have: у мене є, я маю', lv: 'A1',
      body: `<p>Two ways are equally normal: <b>У мене є брат</b> (literally “at me there is a brother”) and <b>Я маю брата</b>.</p>
<table><tr><td>у мене</td><td>у тебе</td><td>у нього</td><td>у неї</td><td>у нас</td><td>у вас</td><td>у них</td></tr><tr><td>I have</td><td>you have</td><td>he has</td><td>she has</td><td>we have</td><td>you have</td><td>they have</td></tr></table>
<p>“Do not have” is <b>немає</b> + genitive: <b>У мене немає часу</b>. Leave out <b>є</b> when you describe the thing: <b>У неї сині очі.</b></p>`,
      d: [
        ['У ___ є сестра.', ['мене', 'я', 'мені'], 'I have a sister.'],
        ['У нас ___ машини.', ['немає', 'є', 'не'], 'We do not have a car.'],
        ['Вона ___ собаку.', ['має', 'маю', 'мають'], 'She has a dog.'],
        ['У ___ є квиток? (you, informal)', ['тебе', 'тобі', 'ти'], 'Do you have a ticket?'],
        ['Ми ___ час.', ['маємо', 'мають', 'маєте'], 'We have time.'],
      ] },
    { id: 'accusative', t: 'Accusative: the object', lv: 'A1',
      body: `<p>The thing you have, see, want or eat goes in the accusative.</p>
<table><tr><td>feminine -а → -у, -я → -ю</td><td>кава → каву, вишня → вишню</td></tr><tr><td>adjective -а → -у</td><td>добра → добру каву</td></tr><tr><td>masculine, a person or animal: + -а, -я</td><td>брат → брата, кіт → кота</td></tr><tr><td>masculine, a thing: no change</td><td>дім → дім</td></tr><tr><td>neuter: no change</td><td>вікно → вікно</td></tr></table>
<p>It also follows <b>у</b> and <b>на</b> for movement: <b>у школу, на роботу</b>, and days: <b>у суботу</b>.</p>`,
      d: [
        ['Я п\'ю ___.', ['каву', 'кава', 'кави'], 'I drink coffee.'],
        ['Я бачу ___.', ['брата', 'брат', 'братом'], 'I see my brother.'],
        ['Я купую ___ сукню.', ['червону', 'червона', 'червоної'], 'I am buying a red dress.'],
        ['Ми побачимося в ___.', ['суботу', 'субота', 'суботою'], 'We will see each other on Saturday.'],
        ['Ми маємо новий ___.', ['стіл', 'стола', 'столі'], 'We have a new table.'],
      ] },
    { id: 'genitive', t: 'Genitive: немає часу', lv: 'A1',
      body: `<p>The genitive means “of”: <b>дім брата</b> = my brother's house. It also follows <b>немає</b> (there is no), the prepositions <b>з, до, від, для, без, біля</b>, and quantities: <b>багато води</b>.</p>
<table><tr><td>feminine</td><td>-и, -і</td><td>кава → кави, вулиця → вулиці</td></tr><tr><td>masculine</td><td>-а, -у</td><td>брат → брата, час → часу</td></tr><tr><td>neuter</td><td>-а, -я</td><td>вікно → вікна, море → моря</td></tr></table>
<p>After <b>не</b> + verb both genitive and accusative occur: <b>Я не п'ю кави</b> or <b>Я не п'ю каву</b>.</p>`,
      d: [
        ['У мене немає ___.', ['часу', 'час', 'часом'], 'I do not have time.'],
        ['Немає ___.', ['молока', 'молоко', 'молоком'], 'There is no milk.'],
        ['Я з ___.', ['України', 'Україна', 'Україну'], 'I am from Ukraine.'],
        ['Це подарунок для ___.', ['сестри', 'сестру', 'сестра'], 'It is a present for my sister.'],
        ['Склянку ___, будь ласка.', ['води', 'воду', 'вода'], 'A glass of water, please.'],
      ] },
    { id: 'locative', t: 'Locative: у школі, на столі', lv: 'A1',
      body: `<p>The locative always follows a preposition: <b>у / в</b> (in), <b>на</b> (on, at), <b>по</b> (around), <b>при</b> (by).</p>
<table><tr><td>most nouns: -і</td><td>школа → у школі, стіл → на столі, місто → у місті</td></tr><tr><td>к → ц, г → з, х → с</td><td>книжка → у книжці, дорога → на дорозі</td></tr><tr><td>many masculine nouns in -к: -у</td><td>будинок → у будинку, ринок → на ринку</td></tr></table>
<p>Use <b>у / в</b> + locative for where you are and <b>у / в, до</b> for where you go: <b>Я в школі. Я йду до школи.</b> “About” is <b>про</b> + accusative: <b>про Київ</b>.</p>`,
      d: [
        ['Я живу у ___.', ['Львові', 'Львів', 'Львова'], 'I live in Lviv.'],
        ['Кава на ___.', ['столі', 'стіл', 'столом'], 'The coffee is on the table.'],
        ['Діти в ___.', ['школі', 'школа', 'школу'], 'The children are at school.'],
        ['Ми купуємо овочі на ___.', ['ринку', 'ринок', 'ринком'], 'We buy vegetables at the market.'],
        ['Що написано в ___?', ['книжці', 'книжкі', 'книжку'], 'What is written in the book?'],
      ] },
    { id: 'past', t: 'The past tense: був, була, були', lv: 'A1',
      body: `<p>Replace <b>-ти</b> with <b>-в, -ла, -ло, -ли</b>. The form shows gender and number, never the person, so keep the pronoun.</p>
<table><tr><td>a man</td><td>я, ти, він читав</td></tr><tr><td>a woman</td><td>я, ти, вона читала</td></tr><tr><td>neuter</td><td>воно читало</td></tr><tr><td>plural, and polite ви</td><td>ми, ви, вони читали</td></tr></table>
<p>Some men's forms have no <b>-в</b>: <b>ішов</b> but <b>ніс, міг, допоміг</b>.</p>`,
      d: [
        ['Учора Оля ___ в кіно.', ['була', 'був', 'було'], 'Yesterday Olya was at the cinema.'],
        ['Хлопці ___ у футбол.', ['грали', 'грав', 'грала'], 'The boys were playing football.'],
        ['Дитя ___ голодне.', ['було', 'був', 'була'], 'The child was hungry.'],
        ['Він ___ мені.', ['допоміг', 'допомогла', 'допомогли'], 'He helped me.'],
        ['Пані Ірино, де ви ___?', ['були', 'був', 'було'], 'Mrs Iryna, where were you?'],
      ] },
    { id: 'future', t: 'The future: буду робити, робитиму, зроблю', lv: 'A2',
      body: `<p>For a process or habit there are two equal forms: <b>буду робити</b> and the one-word <b>робитиму</b>.</p>
<table><tr><td>я</td><td>буду читати</td><td>читатиму</td></tr><tr><td>ти</td><td>будеш читати</td><td>читатимеш</td></tr><tr><td>він, вона</td><td>буде читати</td><td>читатиме</td></tr><tr><td>ми</td><td>будемо читати</td><td>читатимемо</td></tr><tr><td>ви</td><td>будете читати</td><td>читатимете</td></tr><tr><td>вони</td><td>будуть читати</td><td>читатимуть</td></tr></table>
<p>For one finished action use the perfective verb with present endings: <b>прочитаю</b> = I will read (to the end). Never combine <b>буду</b> with a perfective verb.</p>`,
      d: [
        ['Завтра я ___ працювати.', ['буду', 'є', 'був'], 'Tomorrow I will be working.'],
        ['Я зараз тобі ___.', ['подзвоню', 'буду подзвонити', 'дзвонив'], 'I will call you in a moment.'],
        ['Увечері ми ___ фільм.', ['дивитимемося', 'дивилися', 'будемо подивитися'], 'In the evening we will be watching a film.'],
        ['Завтра вони ___ вдома.', ['будуть', 'буде', 'буду'], 'They will be at home tomorrow.'],
        ['У суботу я ___ нові черевики.', ['куплю', 'буду купити', 'купив'], 'On Saturday I will buy new shoes.'],
      ] },
    { id: 'instrumental', t: 'Instrumental: з ким? чим?', lv: 'A2',
      body: `<p>Use it for “with”, for tools and transport, and for jobs after <b>бути, стати, працювати</b>: <b>з братом, пишу ручкою, їду автобусом, працюю лікарем</b>.</p>
<table><tr><td>masculine, neuter</td><td>-ом, -ем</td><td>брат → братом, лікар → лікарем, молоко → молоком</td></tr><tr><td>feminine</td><td>-ою, -ею</td><td>сестра → сестрою, вулиця → вулицею</td></tr><tr><td>plural</td><td>-ами, -ями</td><td>коти → котами</td></tr></table>
<p>It also follows <b>над, під, перед, за, між</b> for a position: <b>під столом, за будинком</b>.</p>`,
      d: [
        ['Я їду на роботу ___.', ['автобусом', 'автобус', 'автобусі'], 'I go to work by bus.'],
        ['Каву з ___, будь ласка.', ['молоком', 'молока', 'молоко'], 'Coffee with milk, please.'],
        ['Вона працює ___.', ['лікаркою', 'лікарку', 'лікарки'], 'She works as a doctor.'],
        ['Кіт спить під ___.', ['столом', 'столі', 'стола'], 'The cat is sleeping under the table.'],
        ['Я йду в кіно із ___.', ['сестрою', 'сестру', 'сестрі'], 'I am going to the cinema with my sister.'],
      ] },
    { id: 'dative', t: 'Dative: мені, тобі, йому, їй', lv: 'A2',
      body: `<p>The dative is the person who receives something: <b>Дай мені ключ. Я допомагаю братові.</b></p>
<table><tr><td>me</td><td>you</td><td>him</td><td>her</td><td>us</td><td>you all</td><td>them</td></tr><tr><td>мені</td><td>тобі</td><td>йому</td><td>їй</td><td>нам</td><td>вам</td><td>їм</td></tr></table>
<p>It also expresses feelings and age: <b>Мені холодно. Мені подобається Київ. Мені тридцять років.</b> Nouns: men mostly <b>-ові, -еві</b> or <b>-у</b> (<b>братові, брату</b>), women as in the locative (<b>сестрі, Олі</b>).</p>`,
      d: [
        ['Дай ___ води, будь ласка.', ['мені', 'мене', 'я'], 'Give me some water, please.'],
        ['___ холодно?', ['Тобі', 'Тебе', 'Ти'], 'Are you cold?'],
        ['Я купив ___ подарунок, бо в неї день народження.', ['їй', 'вона', 'її'], 'I bought her a present because it is her birthday.'],
        ['Я допомагаю ___.', ['братові', 'брата', 'братом'], 'I am helping my brother.'],
        ['___ подобається це місто.', ['Нам', 'Нас', 'Ми'], 'We like this city.'],
      ] },
    { id: 'aspect', t: 'Aspect: робити or зробити', lv: 'A2',
      body: `<p>Most verbs come in pairs. The imperfective shows a process, a habit or an attempt: <b>Я писав листа</b> = I was writing a letter. The perfective shows one completed action: <b>Я написав листа</b> = I wrote it, it is done.</p>
<table><tr><td>робити</td><td>зробити</td></tr><tr><td>писати</td><td>написати</td></tr><tr><td>читати</td><td>прочитати</td></tr><tr><td>купувати</td><td>купити</td></tr><tr><td>брати</td><td>взяти</td></tr><tr><td>говорити</td><td>сказати</td></tr></table>
<p>After <b>починати, закінчувати, любити</b> use the imperfective.</p>`,
      d: [
        ['Я щодня ___ газету.', ['читав', 'прочитав', 'прочитаю'], 'I used to read the newspaper every day.'],
        ['Нарешті я ___ цього листа!', ['написала', 'писала', 'пишу'], 'I have finally written this letter!'],
        ['Я люблю ___.', ['готувати', 'приготувати', 'приготую'], 'I like cooking.'],
        ['Коли я ___ обід, задзвонив телефон.', ['готував', 'приготував', 'приготую'], 'While I was making lunch, the phone rang.'],
        ['Раптом він ___: «Ні!»', ['сказав', 'говорив', 'сказати'], 'Suddenly he said: “No!”'],
      ] },
    { id: 'motion', t: 'Going: іду, ходжу, їду, їжджу', lv: 'A2',
      body: `<p>Ukrainian asks two questions: on foot or by vehicle, and now or regularly?</p>
<table><tr><td></td><td>now, one way</td><td>often, or there and back</td></tr><tr><td>on foot</td><td>іти: іду, ідеш</td><td>ходити: ходжу, ходиш</td></tr><tr><td>by vehicle</td><td>їхати: їду, їдеш</td><td>їздити: їжджу, їздиш</td></tr></table>
<p>Prefixes add direction: <b>прийти</b> come, <b>вийти</b> go out, <b>увійти</b> go in, <b>приїхати</b> arrive. After a vowel <b>іду</b> becomes <b>йду</b>.</p>`,
      d: [
        ['Зараз я ___ до магазину, скоро повернуся.', ['йду', 'ходжу', 'їжджу'], 'I am going to the shop now, I will be back soon.'],
        ['Щотижня я ___ до басейну пішки.', ['ходжу', 'йду', 'їду'], 'Every week I walk to the swimming pool.'],
        ['Завтра я ___ поїздом до Одеси.', ['їду', 'йду', 'ходжу'], 'Tomorrow I am going to Odesa by train.'],
        ['Узимку ми завжди ___ в гори машиною.', ['їздимо', 'їдемо', 'йдемо'], 'In winter we always go to the mountains by car.'],
        ['Поїзд уже ___.', ['приїхав', 'прийти', 'ходив'], 'The train has already arrived.'],
      ] },
    { id: 'numbers', t: 'Numbers: два коти, п\'ять котів', lv: 'A2',
      body: `<p><b>2, 3, 4</b> (and 22, 23, 24, 32 …) take the normal plural: <b>два коти, три книжки</b>.</p>
<p><b>5 to 20</b> (and 25 to 30 …) take the genitive plural: <b>п'ять котів, десять книжок</b>. So do <b>багато, мало, кілька, скільки</b>. Numbers ending in 1 (but not 11) take the singular: <b>двадцять один рік</b>.</p>
<p><b>Два</b> is for masculine and neuter, <b>дві</b> for feminine: <b>два доми, дві кави</b>.</p>`,
      d: [
        ['У мене п\'ять ___.', ['книжок', 'книжки', 'книжка'], 'I have five books.'],
        ['___ кави, будь ласка.', ['Дві', 'Два', 'Двох'], 'Two coffees, please.'],
        ['На дивані сплять три ___.', ['коти', 'котів', 'кіт'], 'Three cats are sleeping on the sofa.'],
        ['Це коштує десять ___.', ['гривень', 'гривні', 'гривня'], 'It costs ten hryvnias.'],
        ['Їй двадцять один ___.', ['рік', 'роки', 'років'], 'She is twenty-one years old.'],
      ] },
    { id: 'vocative', t: 'Vocative: Олю! Друже! Пане Іване!', lv: 'A2',
      body: `<p>When you call or greet someone, the name changes. In Ukrainian this is everyday good manners.</p>
<table><tr><td>-а → -о</td><td>мама → мамо, Оксана → Оксано</td></tr><tr><td>-я → -ю, -є</td><td>Оля → Олю, Марія → Маріє</td></tr><tr><td>consonant → -е</td><td>Іван → Іване, друг → друже, пан → пане</td></tr><tr><td>-ко, -к, -ь, -й → -у, -ю</td><td>Марко → Марку, син → сину, Андрій → Андрію</td></tr></table>
<p>Both words change: <b>пане лікарю, пані Олено</b> (<b>пані</b> itself never changes).</p>`,
      d: [
        ['Привіт, ___!', ['Олю', 'Оля', 'Олі'], 'Hi, Olya!'],
        ['Добрий день, ___ Іване!', ['пане', 'пан', 'пана'], 'Good afternoon, Mr Ivan!'],
        ['___, де мої ключі?', ['Мамо', 'Мама', 'Маму'], 'Mum, where are my keys?'],
        ['Дякую, ___!', ['друже', 'друг', 'другом'], 'Thank you, my friend!'],
        ['___, іди сюди!', ['Андрію', 'Андрій', 'Андрія'], 'Andrii, come here!'],
      ] },
    { id: 'comparing', t: 'Comparing: більший, найкращий', lv: 'A2',
      body: `<p>Add <b>-іший</b> or <b>-ший</b>: <b>новий → новіший, молодий → молодший</b>. For the most, add <b>най-</b>: <b>найновіший</b>. Adverbs end in <b>-ше, -іше</b>: <b>швидко → швидше</b>.</p>
<table><tr><td>добрий</td><td>кращий</td><td>найкращий</td></tr><tr><td>поганий</td><td>гірший</td><td>найгірший</td></tr><tr><td>великий</td><td>більший</td><td>найбільший</td></tr><tr><td>малий</td><td>менший</td><td>найменший</td></tr></table>
<p>“Than” is <b>ніж</b> + the same case, or <b>за</b> + accusative, or <b>від</b> + genitive: <b>старший, ніж я = старший за мене = старший від мене</b>.</p>`,
      d: [
        ['Київ ___, ніж Львів.', ['більший', 'великий', 'найбільший'], 'Kyiv is bigger than Lviv.'],
        ['Це ___ борщ у місті!', ['найкращий', 'кращий', 'добре'], 'This is the best borshch in town!'],
        ['Мій брат старший за ___.', ['мене', 'я', 'мені'], 'My brother is older than me.'],
        ['Говоріть, будь ласка, ___.', ['повільніше', 'повільний', 'повільніший'], 'Please speak more slowly.'],
        ['Сьогодні погода ___, ніж учора.', ['гірша', 'погана', 'найгірша'], 'The weather is worse today than yesterday.'],
      ] },
    { id: 'imperative', t: 'Commands: читай, читайте, ходімо', lv: 'B1',
      body: `<p>Start from the <b>вони</b> form: <b>читають → читай</b>, <b>пишуть → пиши</b>, <b>роблять → роби</b>. For plural or polite <b>ви</b>, add <b>-те</b> after <b>-й</b> (<b>читай → читайте</b>). Replace final <b>-и</b> with <b>-іть</b> (<b>пиши → пишіть</b>, <b>роби → робіть</b>).</p>
<p>“Let us” has its own ending: <b>ходімо</b> (let's go), <b>читаймо, зробімо</b>. “Let him” is <b>хай</b> or <b>нехай</b>: <b>Хай увійде.</b></p>
<p>Negative commands normally use the imperfective: <b>Зачини вікно!</b> but <b>Не зачиняй вікна!</b></p>`,
      d: [
        ['Олю, ___ мені, будь ласка!', ['допоможи', 'допоможіть', 'допомагаєш'], 'Olya, help me, please!'],
        ['Пане Іване, ___ тут.', ['сідайте', 'сідай', 'сідаєш'], 'Mr Ivan, sit here.'],
        ['___ додому, вже пізно!', ['Ходімо', 'Ходять', 'Ходить'], 'Let us go home, it is late!'],
        ['Не ___ про ключі!', ['забувай', 'забуваєш', 'забути'], 'Do not forget about the keys!'],
        ['___ він сам це зробить.', ['Хай', 'Щоб', 'Якби'], 'Let him do it himself.'],
      ] },
    { id: 'conditional', t: 'If: якщо and якби', lv: 'B1',
      body: `<p><b>Якщо</b> is for real possibilities, with the future or present: <b>Якщо буде дощ, я залишуся вдома.</b></p>
<p><b>Якби</b> is for unreal ones, with past forms and <b>би / б</b> in the other half: <b>Якби я мав час, я прийшов би</b> = if I had time, I would come. Use <b>би</b> after a consonant and <b>б</b> after a vowel: <b>прийшов би, прийшла б</b>.</p>`,
      d: [
        ['___ буде дощ, ми залишимося вдома.', ['Якщо', 'Якби', 'Щоб'], 'If it rains, we will stay at home.'],
        ['Якби я мала гроші, я ___ б цей дім.', ['купила', 'куплю', 'купую'], 'If I had money, I would buy this house.'],
        ['Якби він знав, він ___ би нам.', ['сказав', 'скаже', 'сказати'], 'If he knew, he would tell us.'],
        ['Якщо ти ___, зателефонуй мені.', ['запізнишся', 'запізнився б', 'запізнювався'], 'If you are going to be late, call me.'],
        ['Я прийшла ___, але я хвора.', ['б', 'є', 'хай'], 'I would come, but I am ill.'],
      ] },
    { id: 'who', t: 'Which, who: який, що', lv: 'B1',
      body: `<p><b>Який</b> agrees with its noun in gender and number, but takes its case from its own clause. There is always a comma before it.</p>
<table><tr><td>subject</td><td>жінка, яка тут працює</td></tr><tr><td>object</td><td>жінка, яку я знаю</td></tr><tr><td>genitive</td><td>людина, якої я боюся</td></tr><tr><td>with</td><td>друг, з яким я живу</td></tr><tr><td>in</td><td>дім, у якому я живу</td></tr></table>
<p><b>Що</b> can replace it as subject or object and never changes: <b>книжка, що лежить на столі</b>.</p>`,
      d: [
        ['Це жінка, ___ працює зі мною.', ['яка', 'яку', 'який'], 'This is the woman who works with me.'],
        ['Де книжка, ___ я купив?', ['яку', 'яка', 'який'], 'Where is the book that I bought?'],
        ['Це друг, з ___ я живу.', ['яким', 'який', 'якого'], 'This is the friend I live with.'],
        ['Це дім, у ___ я народилася.', ['якому', 'який', 'якого'], 'This is the house in which I was born.'],
        ['Люди, ___ тут живуть, дуже милі.', ['які', 'який', 'яким'], 'The people who live here are very nice.'],
      ] },
    { id: 'reported', t: 'Reported speech: що, чи, щоб', lv: 'B1',
      body: `<p>Ukrainian keeps the original tense: <b>Він сказав, що працює</b> = he said that he was working.</p>
<table><tr><td>statement</td><td>що</td><td>Вона сказала, що прийде.</td></tr><tr><td>yes/no question</td><td>чи</td><td>Він запитав, чи я маю час.</td></tr><tr><td>request or wish</td><td>щоб + past form</td><td>Мама хоче, щоб я подзвонив.</td></tr></table>
<p>Never use <b>якщо</b> for “whether”: only <b>чи</b> is right.</p>`,
      d: [
        ['Він запитав, ___ я маю час.', ['чи', 'якщо', 'щоб'], 'He asked whether I had time.'],
        ['Вона сказала, що ___ завтра.', ['прийде', 'прийшла', 'прийти'], 'She said that she would come tomorrow.'],
        ['Я хочу, ___ ти був щасливий.', ['щоб', 'що', 'чи'], 'I want you to be happy.'],
        ['Мама попросила, щоб я ___ хліб.', ['купив', 'куплю', 'купую'], 'Mum asked me to buy bread.'],
        ['Він сказав, ___ любить Київ.', ['що', 'щоб', 'чи'], 'He said that he loved Kyiv.'],
      ] },
    { id: 'prefixes', t: 'Verb prefixes: ви-, при-, пере-, до-', lv: 'B1',
      body: `<p>A prefix turns one verb into many. Most have a steady core meaning.</p>
<table><tr><td>в-, у-</td><td>in</td><td>увійти go in</td></tr><tr><td>ви-</td><td>out</td><td>вийти go out</td></tr><tr><td>при-</td><td>arriving</td><td>прийти come</td></tr><tr><td>від-</td><td>away</td><td>відійти move away</td></tr><tr><td>пере-</td><td>across, again</td><td>перейти cross, переписати rewrite</td></tr><tr><td>до-</td><td>up to, finishing</td><td>дочитати read to the end</td></tr><tr><td>під-</td><td>up to, under</td><td>підійти come up, підписати sign</td></tr></table>`,
      d: [
        ['Він ___ з дому о восьмій.', ['вийшов', 'увійшов', 'підійшов'], 'He left the house at eight.'],
        ['Обережно ___ вулицю!', ['переходьте', 'виходьте', 'приходьте'], 'Cross the street carefully!'],
        ['Треба ___ цей текст, тут багато помилок.', ['переписати', 'підписати', 'дописати'], 'This text has to be rewritten, there are many mistakes.'],
        ['___, будь ласка, договір тут.', ['Підпишіть', 'Перепишіть', 'Опишіть'], 'Please sign the contract here.'],
        ['Я ще не ___ книжку до кінця.', ['дочитала', 'перечитала', 'зачитала'], 'I have not finished reading the book yet.'],
      ] },
    { id: 'plural', t: 'Plural cases: друзям, з друзями, про друзів', lv: 'B1',
      body: `<p>In the plural all genders share most endings.</p>
<table><tr><td>dative</td><td>-ам, -ям</td><td>містам, друзям</td></tr><tr><td>instrumental</td><td>-ами, -ями</td><td>містами, друзями</td></tr><tr><td>locative</td><td>-ах, -ях</td><td>у містах, у горах</td></tr></table>
<p>The genitive is the hard one: masculine <b>-ів</b> (<b>братів, столів</b>), feminine and neuter mostly no ending, often with an extra vowel (<b>книжок, сестер, вікон, міст</b>). People and many animals use the genitive as the accusative: <b>Я бачу друзів.</b></p>`,
      d: [
        ['Я розмовляю з ___.', ['друзями', 'друзям', 'друзів'], 'I am talking with friends.'],
        ['Улітку ми були в ___.', ['горах', 'горами', 'горам'], 'In summer we were in the mountains.'],
        ['У неї багато ___.', ['сестер', 'сестри', 'сестрам'], 'She has many sisters.'],
        ['Він купив квіти ___.', ['сестрам', 'сестрами', 'сестрах'], 'He bought flowers for his sisters.'],
        ['Я добре знаю твоїх ___.', ['братів', 'брати', 'братам'], 'I know your brothers well.'],
      ] },
    { id: 'gerunds', t: 'While doing, having done: читаючи, прочитавши', lv: 'B2',
      body: `<p><b>-учи, -ючи, -ачи, -ячи</b> on an imperfective verb = while doing: <b>читаючи, говорячи</b>. <b>-вши, -ши</b> on a perfective verb = having done: <b>прочитавши, прийшовши</b>.</p>
<p>These forms never change. Both actions must have the same subject: <b>Повертаючись додому, я зустріла друга.</b> With <b>не</b> they mean “without”: <b>не питаючи</b> = without asking.</p>`,
      d: [
        ['___ додому, я зустріла Олю.', ['Повертаючись', 'Повернувшись', 'Повертатися'], 'While going home, I met Olya.'],
        ['___ листа, він довго мовчав.', ['Прочитавши', 'Читаючий', 'Прочитати'], 'Having read the letter, he was silent for a long time.'],
        ['Він вийшов, нічого не ___.', ['сказавши', 'сказав', 'сказати'], 'He went out without saying anything.'],
        ['Не ___ мови, важко знайти роботу.', ['знаючи', 'знав', 'знати'], 'Without knowing the language, it is hard to find work.'],
        ['___ музику, вона прибирає кімнату.', ['Слухаючи', 'Послухавши', 'Слухала'], 'She tidies the room while listening to music.'],
      ] },
    { id: 'passive', t: 'Passive: зроблений, зроблено', lv: 'B2',
      body: `<p><b>-ний, -тий</b> makes an adjective from a finished action: <b>написаний лист, відкрите вікно</b>. It agrees with its noun.</p>
<p>The forms in <b>-но, -то</b> are typically Ukrainian. They never change, and the thing done stays in the accusative: <b>Роботу зроблено. Книжку написано 1990 року.</b></p>
<p>In speech the <b>вони</b> form without a pronoun is the most natural: <b>Дім збудували торік.</b></p>`,
      d: [
        ['Роботу ___.', ['зроблено', 'зроблений', 'зробити'], 'The work has been done.'],
        ['Це ___ від руки лист.', ['написаний', 'написано', 'написати'], 'This is a handwritten letter.'],
        ['___ вже відкрито.', ['Школу', 'Школою', 'Школі'], 'The school has already been opened.'],
        ['Цей міст ___ торік.', ['збудували', 'збудувати', 'збудувавши'], 'This bridge was built last year.'],
        ['Двері були ___.', ['зачинені', 'зачинено', 'зачинити'], 'The door was closed.'],
      ] },
    { id: 'indefinite', t: 'Someone, anyone: хтось, хто-небудь, будь-хто', lv: 'B2',
      body: `<table><tr><td>-сь</td><td>one that exists, unknown</td><td>Хтось дзвонив.</td></tr><tr><td>-небудь</td><td>any one, not yet decided</td><td>Купи що-небудь.</td></tr><tr><td>будь-</td><td>any at all, all are fine</td><td>Приходь у будь-який час.</td></tr><tr><td>де-</td><td>some, a few</td><td>Дехто не згоден.</td></tr><tr><td>ні-</td><td>none, with не</td><td>Ніхто не знає.</td></tr></table>
<p>Negatives add up: <b>Ніхто ніколи нічого не казав</b> = nobody ever said anything. A preposition splits <b>ні-</b>: <b>ні з ким, ні про що</b>.</p>`,
      d: [
        ['___ дзвонив, але не сказав, хто він.', ['Хтось', 'Ніхто', 'Будь-хто'], 'Somebody rang but did not say who he was.'],
        ['Приходь у ___ час, я завжди вдома.', ['будь-який', 'ніякий', 'деякий'], 'Come at any time, I am always at home.'],
        ['Я ні з ___ не говорила.', ['ким', 'кого', 'кому'], 'I did not talk to anybody.'],
        ['Ніхто нічого ___ знає.', ['не', 'ні', 'немає'], 'Nobody knows anything.'],
        ['___ вважає, що це помилка.', ['Дехто', 'Ніхто', 'Нікого'], 'Some people think that it is a mistake.'],
      ] },
    { id: 'euphony', t: 'Sound rules: у / в, і / й, з / із / зі', lv: 'C1',
      body: `<p>Ukrainian avoids piles of consonants and piles of vowels, so small words change shape.</p>
<table><tr><td>у</td><td>between consonants, at the start before a consonant</td><td>він у Києві</td></tr><tr><td>в</td><td>between vowels, or after a vowel</td><td>вона в Одесі</td></tr><tr><td>і</td><td>after a consonant</td><td>брат і сестра</td></tr><tr><td>й</td><td>between vowels</td><td>Оля й Андрій</td></tr><tr><td>зі, із</td><td>before several consonants or з, с, ш</td><td>зі мною, із сестрою</td></tr></table>
<p>The same happens at the start of words: <b>учитель / вчитель, іти / йти, увесь / ввесь</b>. Good writers follow it; nobody will misunderstand you if you do not.</p>`,
      d: [
        ['Вона живе ___ Одесі.', ['в', 'у', 'із'], 'She lives in Odesa.'],
        ['Він народився ___ Львові.', ['у', 'з', 'й'], 'He was born in Lviv.'],
        ['Ходи ___ мною!', ['зі', 'й', 'у'], 'Come with me!'],
        ['Оля ___ Андрій уже тут.', ['й', 'в', 'з'], 'Olya and Andrii are already here.'],
        ['Брат ___ сестра вчаться разом.', ['і', 'й', 'у'], 'The brother and sister study together.'],
      ] },
    { id: 'register', t: 'Register: formal, neutral, colloquial', lv: 'C2',
      body: `<table><tr><td>formal</td><td>neutral</td><td>colloquial</td></tr><tr><td>здійснити оплату</td><td>заплатити</td><td>скинутися (to chip in)</td></tr><tr><td>у зв'язку з тим, що</td><td>тому що, бо</td><td>бо</td></tr><tr><td>прошу повідомити</td><td>скажіть, будь ласка</td><td>скажи</td></tr><tr><td>автомобіль</td><td>машина</td><td>тачка</td></tr></table>
<p>Careful Ukrainian also avoids phrases copied word for word from Russian: say <b>брати участь</b>, not “приймати участь”; <b>наступного тижня</b>, not “на наступному тижні”; <b>на жаль</b>, not “к сожалінню”.</p>`,
      d: [
        ['Вона завжди ___ участь у дебатах.', ['бере', 'приймає', 'робить'], 'She always takes part in the debates.'],
        ['___ повідомити нас про ваше рішення. (formal letter)', ['Просимо', 'Гайда', 'Давай'], 'Please inform us of your decision.'],
        ['Класна в тебе ___! (to a friend)', ['тачка', 'особа', 'установа'], 'You have got a cool car!'],
        ['Ми побачимося ___ тижня.', ['наступного', 'наступному', 'наступним'], 'We will see each other next week.'],
        ['У ___ з ремонтом бібліотеку зачинено. (notice)', ['зв\'язку', 'справі', 'році'], 'The library is closed due to repairs.'],
      ] },
  ],
  verbs: [
    ['мати', 'to have', ['маю', 'маєш', 'має', 'маємо', 'маєте', 'мають'], ['мав', 'мала', 'мали']],
    ['хотіти', 'to want', ['хочу', 'хочеш', 'хоче', 'хочемо', 'хочете', 'хочуть'], ['хотів', 'хотіла', 'хотіли']],
    ['могти', 'to be able to', ['можу', 'можеш', 'може', 'можемо', 'можете', 'можуть'], ['міг', 'могла', 'могли']],
    ['мусити', 'to have to', ['мушу', 'мусиш', 'мусить', 'мусимо', 'мусите', 'мусять'], ['мусив', 'мусила', 'мусили']],
    ['знати', 'to know', ['знаю', 'знаєш', 'знає', 'знаємо', 'знаєте', 'знають'], ['знав', 'знала', 'знали']],
    ['робити', 'to do', ['роблю', 'робиш', 'робить', 'робимо', 'робите', 'роблять'], ['робив', 'робила', 'робили']],
    ['говорити', 'to speak', ['говорю', 'говориш', 'говорить', 'говоримо', 'говорите', 'говорять'], ['говорив', 'говорила', 'говорили']],
    ['читати', 'to read', ['читаю', 'читаєш', 'читає', 'читаємо', 'читаєте', 'читають'], ['читав', 'читала', 'читали']],
    ['писати', 'to write', ['пишу', 'пишеш', 'пише', 'пишемо', 'пишете', 'пишуть'], ['писав', 'писала', 'писали']],
    ['іти', 'to go (on foot)', ['іду', 'ідеш', 'іде', 'ідемо', 'ідете', 'ідуть'], ['ішов', 'ішла', 'ішли']],
    ['ходити', 'to walk (often)', ['ходжу', 'ходиш', 'ходить', 'ходимо', 'ходите', 'ходять'], ['ходив', 'ходила', 'ходили']],
    ['їхати', 'to go (by transport)', ['їду', 'їдеш', 'їде', 'їдемо', 'їдете', 'їдуть'], ['їхав', 'їхала', 'їхали']],
    ['їсти', 'to eat', ['їм', 'їси', 'їсть', 'їмо', 'їсте', 'їдять'], ['їв', 'їла', 'їли']],
    ['пити', 'to drink', ['п\'ю', 'п\'єш', 'п\'є', 'п\'ємо', 'п\'єте', 'п\'ють'], ['пив', 'пила', 'пили']],
    ['жити', 'to live', ['живу', 'живеш', 'живе', 'живемо', 'живете', 'живуть'], ['жив', 'жила', 'жили']],
    ['працювати', 'to work', ['працюю', 'працюєш', 'працює', 'працюємо', 'працюєте', 'працюють'], ['працював', 'працювала', 'працювали']],
    ['купувати', 'to buy', ['купую', 'купуєш', 'купує', 'купуємо', 'купуєте', 'купують'], ['купував', 'купувала', 'купували']],
    ['брати', 'to take', ['беру', 'береш', 'бере', 'беремо', 'берете', 'беруть'], ['брав', 'брала', 'брали']],
    ['давати', 'to give', ['даю', 'даєш', 'дає', 'даємо', 'даєте', 'дають'], ['давав', 'давала', 'давали']],
    ['бачити', 'to see', ['бачу', 'бачиш', 'бачить', 'бачимо', 'бачите', 'бачать'], ['бачив', 'бачила', 'бачили']],
    ['любити', 'to love', ['люблю', 'любиш', 'любить', 'любимо', 'любите', 'люблять'], ['любив', 'любила', 'любили']],
    ['спати', 'to sleep', ['сплю', 'спиш', 'спить', 'спимо', 'спите', 'сплять'], ['спав', 'спала', 'спали']],
    ['чекати', 'to wait', ['чекаю', 'чекаєш', 'чекає', 'чекаємо', 'чекаєте', 'чекають'], ['чекав', 'чекала', 'чекали']],
    ['допомагати', 'to help', ['допомагаю', 'допомагаєш', 'допомагає', 'допомагаємо', 'допомагаєте', 'допомагають'], ['допомагав', 'допомагала', 'допомагали']],
    ['пам\'ятати', 'to remember', ['пам\'ятаю', 'пам\'ятаєш', 'пам\'ятає', 'пам\'ятаємо', 'пам\'ятаєте', 'пам\'ятають'], ['пам\'ятав', 'пам\'ятала', 'пам\'ятали']],
    ['вчитися', 'to learn', ['вчуся', 'вчишся', 'вчиться', 'вчимося', 'вчитеся', 'вчаться'], ['вчився', 'вчилася', 'вчилися']],
  ],
};
