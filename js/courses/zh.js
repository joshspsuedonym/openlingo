// OpenLingo: Mandarin Chinese course (Simplified characters, Hanyu Pinyin).
// Word:     [characters, pinyin, english, ...accepted alternatives]
// Sentence: [words separated by |, pinyin per word separated by |, english, ...accepted alternatives, '=alternative word order']
// Pinyin follows textbook practice: 不 and 一 are written with their changed tones (不客气 bú kèqi, 一个 yí ge).
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.zh = {
  id: 'zh',
  name: 'Chinese',
  native: '中文',
  color: '#1f5fa8',
  tts: ['zh-CN', 'cmn-CN', 'cmn-Hans-CN', 'zh-TW', 'cmn-TW'],
  units: [
    {
      title: 'Greetings',
      desc: 'Say hello and introduce yourself',
      tips: `
        <h3>Tones</h3>
        <p>Mandarin has four tones and a neutral tone. The tone changes the meaning: <b>mā</b> 妈 mother, <b>má</b> 麻 hemp, <b>mǎ</b> 马 horse, <b>mà</b> 骂 to scold. Practise them in the Letters tab.</p>
        <h3>Pinyin</h3>
        <p>Pinyin is the official way to write Chinese sounds with Latin letters. Some letters sound different from English: <b>x</b> ≈ “sh” with a smile, <b>q</b> ≈ “ch” with a smile, <b>zh</b> ≈ “j” in “jar”, <b>c</b> = “ts”.</p>
        <h3>Tone changes</h3>
        <p>不 <b>bù</b> becomes <b>bú</b> before a 4th tone: 不客气 <b>bú kèqi</b>. Two 3rd tones in a row: the first is said as a 2nd tone, so 你好 <b>nǐ hǎo</b> sounds like “ní hǎo” (pinyin still writes nǐ).</p>
        <h3>Simple grammar</h3>
        <p>Verbs never change and there are no articles. 是 <b>shì</b> links two nouns: 我是学生 = I am a student. Put 吗 <b>ma</b> at the end to make a yes/no question: 你是老师吗？</p>
        <p>Question words stay where the answer would go: 你叫什么名字？ (you – called – what – name?)</p>`,
      lessons: [
        {
          title: 'Hello',
          words: [
            ['你好', 'nǐ hǎo', 'hello', 'hi'],
            ['谢谢', 'xièxie', 'thank you', 'thanks'],
            ['再见', 'zàijiàn', 'goodbye', 'bye'],
            ['对不起', 'duìbuqǐ', 'sorry', 'I am sorry'],
            ['没关系', 'méi guānxi', 'it’s okay', 'no problem', 'never mind', 'it does not matter', 'that is okay'],
            ['早上好', 'zǎoshang hǎo', 'good morning'],
            ['很', 'hěn', 'very'],
            ['好', 'hǎo', 'good / well', 'good', 'well', 'fine'],
          ],
          sents: [
            ['你|好|吗？', 'nǐ|hǎo|ma', 'How are you?', 'How are you doing?'],
            ['我|很|好，|谢谢。', 'wǒ|hěn|hǎo|xièxie', 'I am fine, thank you.', 'I am fine, thanks.', 'I am very well, thank you.', 'I am very well, thanks.', 'I am well, thank you.', 'I am good, thank you.', 'I am good, thanks.'],
            ['谢谢|你！', 'xièxie|nǐ', 'Thank you!', 'Thanks!'],
            ['不|客气。', 'bú|kèqi', 'You are welcome.', 'Do not mention it.', 'Not at all.'],
            ['再见，|老师！', 'zàijiàn|lǎoshī', 'Goodbye, teacher!', 'Bye, teacher!'],
          ],
        },
        {
          title: 'Introductions',
          words: [
            ['我', 'wǒ', 'I / me', 'I', 'me'],
            ['你', 'nǐ', 'you'],
            ['他', 'tā', 'he / him', 'he', 'him'],
            ['她', 'tā', 'she / her', 'she', 'her'],
            ['是', 'shì', 'to be', 'is', 'am', 'are', 'yes'],
            ['叫', 'jiào', 'to be called', 'to call'],
            ['名字', 'míngzi', 'name'],
            ['学生', 'xuésheng', 'student'],
            ['老师', 'lǎoshī', 'teacher'],
            ['中国', 'Zhōngguó', 'China'],
          ],
          sents: [
            ['我|叫|李明。', 'wǒ|jiào|Lǐ Míng', 'My name is Li Ming.', 'I am called Li Ming.'],
            ['你|叫|什么|名字？', 'nǐ|jiào|shénme|míngzi', 'What is your name?', 'What are you called?'],
            ['我|是|学生。', 'wǒ|shì|xuésheng', 'I am a student.'],
            ['他|是|中国|人。', 'tā|shì|Zhōngguó|rén', 'He is Chinese.', 'He is a Chinese person.', 'He is from China.'],
            ['你|是|老师|吗？', 'nǐ|shì|lǎoshī|ma', 'Are you a teacher?'],
            ['很|高兴|认识|你。', 'hěn|gāoxìng|rènshi|nǐ', 'Nice to meet you.', 'Pleased to meet you.', 'Glad to meet you.', 'Very nice to meet you.', 'I am very happy to meet you.', 'I am glad to meet you.'],
          ],
        },
      ],
    },
    {
      title: 'Family',
      desc: 'Talk about the people close to you',
      tips: `
        <h3>Possession with 的</h3>
        <p>的 <b>de</b> works like “’s”: 我的朋友 = my friend, 老师的书 = the teacher’s book. With close family and home it is usually left out: 我妈妈, 我家.</p>
        <h3>Adjectives and 很</h3>
        <p>Adjectives act as verbs, so no 是 is needed. They normally take 很 <b>hěn</b>, which is often just a link and not a strong “very”: 我哥哥很高 = My older brother is tall.</p>
        <h3>Brothers and sisters</h3>
        <table><tr><td>哥哥 gēge</td><td>older brother</td></tr><tr><td>弟弟 dìdi</td><td>younger brother</td></tr><tr><td>姐姐 jiějie</td><td>older sister</td></tr><tr><td>妹妹 mèimei</td><td>younger sister</td></tr></table>
        <h3>Counting people</h3>
        <p>我家有五口人 = There are five people in my family. 口 <b>kǒu</b> (mouth) is the measure word for family members.</p>`,
      lessons: [
        {
          title: 'My family',
          words: [
            ['妈妈', 'māma', 'mom', 'mother', 'mum'],
            ['爸爸', 'bàba', 'dad', 'father'],
            ['哥哥', 'gēge', 'older brother', 'big brother', 'elder brother'],
            ['姐姐', 'jiějie', 'older sister', 'big sister', 'elder sister'],
            ['弟弟', 'dìdi', 'younger brother', 'little brother'],
            ['妹妹', 'mèimei', 'younger sister', 'little sister'],
            ['家', 'jiā', 'family / home', 'family', 'home', 'house'],
            ['这', 'zhè', 'this'],
          ],
          sents: [
            ['这|是|我|妈妈。', 'zhè|shì|wǒ|māma', 'This is my mom.', 'This is my mother.', 'This is my mum.'],
            ['这|是|我|爸爸。', 'zhè|shì|wǒ|bàba', 'This is my dad.', 'This is my father.'],
            ['我|哥哥|很|高。', 'wǒ|gēge|hěn|gāo', 'My older brother is tall.', 'My older brother is very tall.', 'My big brother is tall.', 'My elder brother is tall.'],
            ['你|爸爸|在|哪儿？', 'nǐ|bàba|zài|nǎr', 'Where is your dad?', 'Where is your father?'],
            ['我|家|有|五|口|人。', 'wǒ|jiā|yǒu|wǔ|kǒu|rén', 'There are five people in my family.', 'My family has five people.'],
          ],
        },
        {
          title: 'Friends and children',
          words: [
            ['朋友', 'péngyou', 'friend'],
            ['儿子', 'érzi', 'son'],
            ['女儿', 'nǚ’ér', 'daughter'],
            ['孩子', 'háizi', 'child', 'kid', 'children'],
            ['有', 'yǒu', 'to have', 'have', 'has', 'there is'],
            ['的', 'de', '(possessive particle)', '’s', 'of'],
            ['大', 'dà', 'big', 'large'],
            ['小', 'xiǎo', 'small / young', 'small', 'little', 'young'],
          ],
          sents: [
            ['她|是|我|的|朋友。', 'tā|shì|wǒ|de|péngyou', 'She is my friend.', 'She is a friend of mine.'],
            ['他|有|一|个|儿子。', 'tā|yǒu|yí|ge|érzi', 'He has a son.', 'He has one son.'],
            ['我|有|一|个|姐姐。', 'wǒ|yǒu|yí|ge|jiějie', 'I have an older sister.', 'I have one older sister.', 'I have a big sister.', 'I have an elder sister.'],
            ['我|女儿|很|小。', 'wǒ|nǚ’ér|hěn|xiǎo', 'My daughter is little.', 'My daughter is small.', 'My daughter is young.', 'My daughter is very young.'],
            ['你|有|孩子|吗？', 'nǐ|yǒu|háizi|ma', 'Do you have children?', 'Do you have kids?', 'Do you have any children?', 'Do you have a child?'],
          ],
        },
      ],
    },
    {
      title: 'Food and drink',
      desc: 'Order at a café and talk about food',
      tips: `
        <h3>Verbs never change</h3>
        <p>我吃, 你吃, 他吃: the verb is the same for everyone, and also for past and future. Time words do the work instead.</p>
        <h3>Saying no</h3>
        <p>Put 不 <b>bù</b> before the verb: 他不吃肉 = He does not eat meat.</p>
        <h3>Wanting and liking</h3>
        <table><tr><td>要 yào</td><td>to want (to have)</td><td>我要咖啡</td></tr><tr><td>想 xiǎng</td><td>would like to</td><td>我想吃面条</td></tr><tr><td>喜欢 xǐhuan</td><td>to like (doing)</td><td>我喜欢喝茶</td></tr></table>
        <h3>Measure words</h3>
        <p>Drinks are counted in cups: 一杯牛奶 <b>yì bēi niúnǎi</b> = a glass of milk.</p>`,
      lessons: [
        {
          title: 'Drinks',
          words: [
            ['水', 'shuǐ', 'water'],
            ['咖啡', 'kāfēi', 'coffee'],
            ['茶', 'chá', 'tea'],
            ['牛奶', 'niúnǎi', 'milk'],
            ['果汁', 'guǒzhī', 'juice'],
            ['喝', 'hē', 'to drink', 'drink'],
            ['要', 'yào', 'to want', 'want'],
            ['喜欢', 'xǐhuan', 'to like', 'like'],
          ],
          sents: [
            ['我|喝|水。', 'wǒ|hē|shuǐ', 'I drink water.', 'I am drinking water.'],
            ['你|要|咖啡|吗？', 'nǐ|yào|kāfēi|ma', 'Do you want coffee?', 'Do you want some coffee?', 'Do you want a coffee?', 'Would you like coffee?', 'Would you like some coffee?', 'Would you like a coffee?'],
            ['我|喜欢|喝|茶。', 'wǒ|xǐhuan|hē|chá', 'I like to drink tea.', 'I like drinking tea.', 'I like tea.'],
            ['我|要|一|杯|牛奶。', 'wǒ|yào|yì|bēi|niúnǎi', 'I want a glass of milk.', 'I would like a glass of milk.', 'I want a cup of milk.', 'I would like a cup of milk.'],
            ['他|不|喝|咖啡。', 'tā|bù|hē|kāfēi', 'He does not drink coffee.', 'He drinks no coffee.'],
          ],
        },
        {
          title: 'Food',
          words: [
            ['米饭', 'mǐfàn', 'rice', 'cooked rice'],
            ['面条', 'miàntiáo', 'noodles'],
            ['苹果', 'píngguǒ', 'apple'],
            ['肉', 'ròu', 'meat'],
            ['鱼', 'yú', 'fish'],
            ['吃', 'chī', 'to eat', 'eat'],
            ['好吃', 'hǎochī', 'delicious', 'tasty'],
            ['想', 'xiǎng', 'would like to', 'to want to', 'want to'],
          ],
          sents: [
            ['我|吃|米饭。', 'wǒ|chī|mǐfàn', 'I eat rice.', 'I am eating rice.'],
            ['他|不|吃|肉。', 'tā|bù|chī|ròu', 'He does not eat meat.', 'He eats no meat.'],
            ['苹果|很|好吃。', 'píngguǒ|hěn|hǎochī', 'The apple is delicious.', 'Apples are delicious.', 'The apples are delicious.', 'The apple is tasty.', 'Apples are tasty.', 'The apple is very tasty.', 'Apples are very tasty.', 'The apple is very delicious.'],
            ['我|想|吃|面条。', 'wǒ|xiǎng|chī|miàntiáo', 'I want to eat noodles.', 'I would like to eat noodles.', 'I would like noodles.', 'I want noodles.'],
            ['鱼|很|好吃。', 'yú|hěn|hǎochī', 'The fish is delicious.', 'Fish is delicious.', 'The fish is tasty.', 'Fish is tasty.', 'The fish is very tasty.', 'The fish is very delicious.'],
          ],
        },
      ],
    },
    {
      title: 'Numbers and time',
      desc: 'Count things and talk about days',
      tips: `
        <h3>Measure words</h3>
        <p>Between a number and a noun you need a measure word. The most common is 个 <b>ge</b>: 五个苹果 = five apples. Others: 杯 <b>bēi</b> (cup), 口 <b>kǒu</b> (family members).</p>
        <h3>Two: 二 or 两?</h3>
        <p>Count with 二 <b>èr</b> (一, 二, 三…). For “two of something” use 两 <b>liǎng</b>: 两个哥哥 = two older brothers.</p>
        <h3>一 changes tone</h3>
        <p>一 is <b>yī</b> on its own, <b>yí</b> before a 4th tone (一个 yí ge) and <b>yì</b> before other tones (一杯 yì bēi).</p>
        <h3>Time and days</h3>
        <p>现在几点？ = What time is it now? → 现在三点 = It is three o’clock. Days of the week are “week” + number: 星期一 Monday … 星期六 Saturday, and 星期天 Sunday. Time words go at the start or right after the subject: 今天我工作 / 我今天工作.</p>`,
      lessons: [
        {
          title: 'Numbers',
          words: [
            ['一', 'yī', 'one'],
            ['二', 'èr', 'two'],
            ['三', 'sān', 'three'],
            ['四', 'sì', 'four'],
            ['五', 'wǔ', 'five'],
            ['十', 'shí', 'ten'],
            ['两', 'liǎng', 'two (of something)', 'two'],
            ['个', 'gè', '(measure word)'],
          ],
          sents: [
            ['我|有|两|个|哥哥。', 'wǒ|yǒu|liǎng|ge|gēge', 'I have two older brothers.', 'I have two big brothers.', 'I have two elder brothers.'],
            ['我|有|五|个|苹果。', 'wǒ|yǒu|wǔ|ge|píngguǒ', 'I have five apples.', 'I have got five apples.'],
            ['三|杯|咖啡。', 'sān|bēi|kāfēi', 'Three cups of coffee.', 'Three coffees.'],
            ['他|有|四|个|妹妹。', 'tā|yǒu|sì|ge|mèimei', 'He has four younger sisters.', 'He has four little sisters.'],
          ],
        },
        {
          title: 'Days',
          words: [
            ['今天', 'jīntiān', 'today'],
            ['明天', 'míngtiān', 'tomorrow'],
            ['昨天', 'zuótiān', 'yesterday'],
            ['现在', 'xiànzài', 'now'],
            ['点', 'diǎn', 'o’clock'],
            ['星期六', 'xīngqīliù', 'Saturday'],
            ['星期天', 'xīngqītiān', 'Sunday'],
            ['工作', 'gōngzuò', 'to work / job', 'to work', 'work', 'job'],
          ],
          sents: [
            ['现在|几|点？', 'xiànzài|jǐ|diǎn', 'What time is it now?', 'What time is it?'],
            ['现在|三|点。', 'xiànzài|sān|diǎn', 'It is three o’clock now.', 'It is now three o’clock.', 'It is three o’clock.'],
            ['明天|是|星期六。', 'míngtiān|shì|xīngqīliù', 'Tomorrow is Saturday.', 'It is Saturday tomorrow.'],
            ['今天|我|工作。', 'jīntiān|wǒ|gōngzuò', 'I am working today.', 'Today I work.', 'I work today.', 'Today I am working.', '=我|今天|工作。'],
            ['昨天|是|星期天。', 'zuótiān|shì|xīngqītiān', 'Yesterday was Sunday.', 'It was Sunday yesterday.'],
          ],
        },
      ],
    },
    {
      title: 'Around town',
      desc: 'Find your way around the city',
      tips: `
        <h3>Where is it? 在</h3>
        <p>在 <b>zài</b> means “to be at / in”: 酒店在哪儿？ = Where is the hotel? 火车站在左边 = The train station is on the left.</p>
        <h3>Place comes before the action</h3>
        <p>我在北京工作 = I work in Beijing (I – at Beijing – work). With 住 (to live) you can also say 我住在北京.</p>
        <h3>Change with 了</h3>
        <p>了 <b>le</b> at the end shows that something has changed: 商店关门了 = The shop has closed / is closed now.</p>
        <h3>Going</h3>
        <p>去 <b>qù</b> = to go (to a place): 我去机场. 回 <b>huí</b> = to go back: 我回家 = I am going home.</p>`,
      lessons: [
        {
          title: 'In the city',
          words: [
            ['北京', 'Běijīng', 'Beijing'],
            ['商店', 'shāngdiàn', 'shop', 'store'],
            ['酒店', 'jiǔdiàn', 'hotel'],
            ['火车站', 'huǒchēzhàn', 'train station', 'station', 'railway station'],
            ['学校', 'xuéxiào', 'school'],
            ['哪儿', 'nǎr', 'where'],
            ['住', 'zhù', 'to live', 'live'],
          ],
          sents: [
            ['酒店|在|哪儿？', 'jiǔdiàn|zài|nǎr', 'Where is the hotel?'],
            ['北京|很|大。', 'Běijīng|hěn|dà', 'Beijing is big.', 'Beijing is very big.', 'Beijing is large.', 'Beijing is very large.'],
            ['我|住|在|北京。', 'wǒ|zhù|zài|Běijīng', 'I live in Beijing.', 'I am living in Beijing.'],
            ['商店|关门|了。', 'shāngdiàn|guānmén|le', 'The shop is closed.', 'The store is closed.', 'The shop has closed.', 'The store has closed.'],
            ['学校|很|近。', 'xuéxiào|hěn|jìn', 'The school is close.', 'The school is near.', 'The school is nearby.', 'The school is very close.', 'The school is very near.', 'The school is close by.'],
          ],
        },
        {
          title: 'Directions',
          words: [
            ['左边', 'zuǒbian', 'left side', 'left', 'the left', 'on the left'],
            ['右边', 'yòubian', 'right side', 'right', 'the right', 'on the right'],
            ['去', 'qù', 'to go', 'go'],
            ['回', 'huí', 'to return', 'to go back', 'return'],
            ['机场', 'jīchǎng', 'airport'],
            ['一直', 'yìzhí', 'straight ahead', 'straight'],
            ['走', 'zǒu', 'to walk / to go', 'to walk', 'to go', 'walk'],
          ],
          sents: [
            ['我|回|家。', 'wǒ|huí|jiā', 'I am going home.', 'I go home.', 'I am going back home.', 'I go back home.'],
            ['火车站|在|左边。', 'huǒchēzhàn|zài|zuǒbian', 'The train station is on the left.', 'The station is on the left.'],
            ['酒店|在|右边。', 'jiǔdiàn|zài|yòubian', 'The hotel is on the right.', 'The hotel is to the right.', 'The hotel is on the right side.'],
            ['一直|走。', 'yìzhí|zǒu', 'Go straight ahead.', 'Go straight.'],
            ['我|去|机场。', 'wǒ|qù|jīchǎng', 'I am going to the airport.', 'I go to the airport.'],
          ],
        },
      ],
    },
    {
      title: 'Daily life',
      desc: 'Everyday actions and languages',
      tips: `
        <h3>Doing something right now: 在</h3>
        <p>Put 在 <b>zài</b> before a verb to show an action in progress: 我在看书 = I am reading (a book). 你在做什么？ = What are you doing?</p>
        <h3>Can: 会</h3>
        <p>会 <b>huì</b> means “can” for skills you have learned: 我会说中文 = I can speak Chinese. 一点儿 <b>yìdiǎnr</b> = a little.</p>
        <h3>Plural people: 们</h3>
        <p>Add 们 <b>men</b> to words for people: 孩子们 = the children, 我们 = we, 你们 = you (plural). Things have no plural form.</p>
        <h3>One verb, many meanings</h3>
        <p>看 <b>kàn</b> covers “look”, “watch” and “read”: 看书 read a book, 看电视 watch TV.</p>`,
      lessons: [
        {
          title: 'Activities',
          words: [
            ['看', 'kàn', 'to look / to read / to watch', 'to look', 'to read', 'to watch', 'to see'],
            ['书', 'shū', 'book'],
            ['写', 'xiě', 'to write', 'write'],
            ['睡觉', 'shuìjiào', 'to sleep', 'sleep'],
            ['做', 'zuò', 'to do / to make', 'to do', 'to make'],
            ['汉字', 'Hànzì', 'Chinese characters', 'Chinese character'],
            ['什么', 'shénme', 'what'],
          ],
          sents: [
            ['我|在|看|书。', 'wǒ|zài|kàn|shū', 'I am reading a book.', 'I am reading.', 'I am reading books.'],
            ['她|在|写|汉字。', 'tā|zài|xiě|Hànzì', 'She is writing Chinese characters.', 'She is writing characters.'],
            ['孩子们|在|睡觉。', 'háizimen|zài|shuìjiào', 'The children are sleeping.', 'The kids are sleeping.', 'Children are sleeping.'],
            ['你|在|哪儿|工作？', 'nǐ|zài|nǎr|gōngzuò', 'Where do you work?', 'Where are you working?'],
            ['你|在|做|什么？', 'nǐ|zài|zuò|shénme', 'What are you doing?', 'What are you up to?'],
          ],
        },
        {
          title: 'Languages',
          words: [
            ['说', 'shuō', 'to speak / to say', 'to speak', 'to say', 'speak'],
            ['学习', 'xuéxí', 'to study / to learn', 'to study', 'to learn'],
            ['中文', 'Zhōngwén', 'Chinese (language)', 'Chinese'],
            ['英文', 'Yīngwén', 'English (language)', 'English'],
            ['会', 'huì', 'can (know how to)', 'can'],
            ['一点儿', 'yìdiǎnr', 'a little', 'a bit'],
            ['懂', 'dǒng', 'to understand', 'understand'],
          ],
          sents: [
            ['你|会|说|中文|吗？', 'nǐ|huì|shuō|Zhōngwén|ma', 'Can you speak Chinese?', 'Do you speak Chinese?'],
            ['我|会|说|一点儿|中文。', 'wǒ|huì|shuō|yìdiǎnr|Zhōngwén', 'I can speak a little Chinese.', 'I speak a little Chinese.', 'I can speak a bit of Chinese.', 'I speak a bit of Chinese.'],
            ['我|学习|中文。', 'wǒ|xuéxí|Zhōngwén', 'I study Chinese.', 'I am studying Chinese.', 'I learn Chinese.', 'I am learning Chinese.'],
            ['我|不|懂。', 'wǒ|bù|dǒng', 'I do not understand.', 'I do not get it.'],
            ['你|会|说|英文|吗？', 'nǐ|huì|shuō|Yīngwén|ma', 'Can you speak English?', 'Do you speak English?'],
          ],
        },
      ],
    },
  ],
  gloss: {
    '吗': '(question particle)', '客气': 'polite — 不客气 = you’re welcome', '不': 'not / no', '李明': 'Li Ming (name)',
    '人': 'person', '高兴': 'happy / glad', '认识': 'to know / to meet (someone)', '高': 'tall', '在': 'at / in; (doing) now',
    '口': '(measure word for family members)', '一': 'one', '杯': 'cup / glass (measure word)', '关门': 'to close (a door, a shop)',
    '了': '(shows a change)', '近': 'near / close', '孩子们': 'children', '几': 'how many / what (number)',
  },
  // Tone drills: [characters for tones 1–4, pinyin for tones 1–4]
  tones: [
    ['妈麻马骂', ['mā', 'má', 'mǎ', 'mà'], ['mother', 'hemp', 'horse', 'to scold']],
    ['八拔把爸', ['bā', 'bá', 'bǎ', 'bà'], ['eight', 'to pull out', 'to hold', 'dad']],
    ['衣姨椅意', ['yī', 'yí', 'yǐ', 'yì'], ['clothes', 'aunt', 'chair', 'meaning']],
    ['诗十史是', ['shī', 'shí', 'shǐ', 'shì'], ['poem', 'ten', 'history', 'to be']],
  ],
  // Pinyin sounds that differ from English: [pinyin, hint, example characters, example pinyin, meaning]
  letters: [
    ['b', 'like “p” in “spin” (no puff of air)', '八', 'bā', 'eight'],
    ['p', 'like “p” in “pin” (with a puff of air)', '朋', 'péng', 'friend (in 朋友)'],
    ['d', 'like “t” in “stop”', '大', 'dà', 'big'],
    ['t', 'like “t” in “top”', '他', 'tā', 'he'],
    ['g', 'like “k” in “skin”', '哥', 'gē', 'older brother'],
    ['k', 'like “k” in “kite”', '看', 'kàn', 'to look'],
    ['h', 'like “ch” in Scottish “loch”, but softer', '好', 'hǎo', 'good'],
    ['j', 'like “j” in “jeep”, tongue flat', '家', 'jiā', 'home'],
    ['q', 'like “ch” in “cheap”, with a smile', '去', 'qù', 'to go'],
    ['x', 'like “sh” in “she”, with a smile', '谢', 'xiè', 'thank'],
    ['zh', 'like “j” in “jar”, tongue curled back', '中', 'zhōng', 'middle'],
    ['ch', 'like “ch” in “church”, tongue curled back', '吃', 'chī', 'to eat'],
    ['sh', 'like “sh” in “shirt”, tongue curled back', '是', 'shì', 'to be'],
    ['r', 'between “r” in “run” and “s” in “pleasure”', '人', 'rén', 'person'],
    ['z', 'like “ds” in “kids”', '在', 'zài', 'at'],
    ['c', 'like “ts” in “cats”, with a puff of air', '菜', 'cài', 'dish / vegetable'],
    ['ü', 'say “ee” with rounded lips', '女', 'nǚ', 'woman'],
    ['e', 'like “u” in “duh”', '喝', 'hē', 'to drink'],
    ['ai', 'like “eye”', '爱', 'ài', 'love'],
    ['ei', 'like “ay” in “say”', '没', 'méi', 'not have'],
    ['ao', 'like “ow” in “cow”', '好', 'hǎo', 'good'],
    ['ou', 'like “o” in “go”', '有', 'yǒu', 'to have'],
  ],
};
