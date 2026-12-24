// OpenLingo: Chinese course, part 2. Adds a third lesson to units 1–6, units 7–10, a story for every unit and more hints.
// Loaded after zh.js. New lessons are appended so saved progress keeps its ids.
// Story lines: [speaker, characters, pinyin, English]
{
const C = window.OL_COURSES.zh;
const L3 = [
  {
    title: 'Where are you from?',
    tip: `<h3>Nationality = country + 人</h3><p>美国人 American, 英国人 British, 法国人 French, 中国人 Chinese. Ask <b>你是哪国人？</b> (you are which-country person?).</p><h3>呢 for “and you?”</h3><p>Put 呢 <b>ne</b> after a word to bounce the question back: 我是学生，你呢？ = I am a student, and you?</p>`,
    words: [
      ['美国', 'Měiguó', 'America', 'USA', 'United States'],
      ['英国', 'Yīngguó', 'Britain / UK', 'Britain', 'UK', 'England'],
      ['法国', 'Fǎguó', 'France'],
      ['俄罗斯', 'Éluósī', 'Russia'],
      ['哪', 'nǎ', 'which'],
      ['国', 'guó', 'country'],
      ['呢', 'ne', '(question particle: and …?)'],
    ],
    sents: [
      ['你|是|哪|国|人？', 'nǐ|shì|nǎ|guó|rén', 'Which country are you from?', 'What is your nationality?', 'Where are you from?'],
      ['我|是|美国|人。', 'wǒ|shì|Měiguó|rén', 'I am American.', 'I am from America.', 'I am from the USA.'],
      ['她|是|法国|人。', 'tā|shì|Fǎguó|rén', 'She is French.', 'She is from France.'],
      ['我|住|在|英国。', 'wǒ|zhù|zài|Yīngguó', 'I live in Britain.', 'I live in the UK.', 'I live in England.'],
      ['我|是|学生，|你|呢？', 'wǒ|shì|xuésheng|nǐ|ne', 'I am a student, and you?', 'I am a student, what about you?'],
      ['俄罗斯|很|大。', 'Éluósī|hěn|dà', 'Russia is big.', 'Russia is very big.', 'Russia is large.'],
    ],
  },
  {
    title: 'Age and looks',
    tip: `<h3>Age</h3><p>No verb is needed: <b>我二十岁</b> = I am twenty (years old). Ask adults <b>你多大？</b>; ask children 你几岁？ and older people 您多大年纪？</p><h3>Numbers 11–99</h3><p>Build them like maths: 十一 = 11, 二十 = 20 (two tens), 二十五 = 25, 八十 = 80.</p>`,
    words: [
      ['岁', 'suì', 'years old', 'year of age'],
      ['多大', 'duō dà', 'how old', 'how big'],
      ['年轻', 'niánqīng', 'young'],
      ['老', 'lǎo', 'old'],
      ['漂亮', 'piàoliang', 'beautiful', 'pretty'],
      ['帅', 'shuài', 'handsome'],
      ['爷爷', 'yéye', 'grandfather', 'grandpa'],
      ['奶奶', 'nǎinai', 'grandmother', 'grandma'],
    ],
    sents: [
      ['你|多大？', 'nǐ|duō dà', 'How old are you?', 'What is your age?'],
      ['我|二十|岁。', 'wǒ|èrshí|suì', 'I am twenty years old.', 'I am twenty.', 'I am 20.', 'I am 20 years old.'],
      ['我|爷爷|很|老。', 'wǒ|yéye|hěn|lǎo', 'My grandfather is old.', 'My grandpa is old.', 'My grandfather is very old.'],
      ['他|很|帅。', 'tā|hěn|shuài', 'He is handsome.', 'He is very handsome.'],
      ['她|很|漂亮。', 'tā|hěn|piàoliang', 'She is beautiful.', 'She is pretty.', 'She is very beautiful.', 'She is very pretty.'],
      ['我|奶奶|八十|岁。', 'wǒ|nǎinai|bāshí|suì', 'My grandmother is eighty years old.', 'My grandmother is eighty.', 'My grandma is eighty.', 'My grandma is eighty years old.'],
      ['你|妈妈|很|年轻！', 'nǐ|māma|hěn|niánqīng', 'Your mom is young!', 'Your mother is young!', 'Your mom is very young!', 'Your mother is very young!'],
    ],
  },
  {
    title: 'At the restaurant',
    tip: `<h3>Meals</h3><p>早饭 breakfast, 午饭 lunch, 晚饭 dinner (饭 = meal, cooked rice). 吃饭 = to eat a meal.</p><h3>Ordering</h3><p>请 <b>qǐng</b> + verb = please: 请给我菜单 (please give me the menu). 点菜 = to order dishes. In China you call 服务员！ (waiter) and pay with 买单！ (the bill!).</p><h3>Time before the verb</h3><p>When something happens goes before the verb: 我们八点吃早饭 (we eight o’clock eat breakfast).</p>`,
    words: [
      ['早饭', 'zǎofàn', 'breakfast'],
      ['午饭', 'wǔfàn', 'lunch'],
      ['晚饭', 'wǎnfàn', 'dinner', 'supper'],
      ['菜单', 'càidān', 'menu'],
      ['服务员', 'fúwùyuán', 'waiter', 'waitress', 'server'],
      ['买单', 'mǎidān', 'to pay the bill', 'the bill', 'check please'],
      ['点菜', 'diǎncài', 'to order (food)', 'to order'],
    ],
    sents: [
      ['请|给|我|菜单。', 'qǐng|gěi|wǒ|càidān', 'Please give me the menu.', 'The menu, please.'],
      ['服务员，|买单！', 'fúwùyuán|mǎidān', 'Waiter, the bill!', 'Waiter, the check!', 'Waiter, the bill, please!', 'Waiter, the check, please!'],
      ['我们|八|点|吃|早饭。', 'wǒmen|bā|diǎn|chī|zǎofàn', 'We eat breakfast at eight.', 'We have breakfast at eight.', 'We eat breakfast at eight o’clock.', 'We have breakfast at eight o’clock.'],
      ['我们|在|饭馆|吃|晚饭。', 'wǒmen|zài|fànguǎn|chī|wǎnfàn', 'We eat dinner at the restaurant.', 'We have dinner at the restaurant.', 'We are having dinner at a restaurant.', 'We have dinner at a restaurant.', 'We eat dinner at a restaurant.'],
      ['我|想|点菜。', 'wǒ|xiǎng|diǎncài', 'I would like to order.', 'I want to order.', 'I would like to order food.'],
      ['午饭|很|好吃。', 'wǔfàn|hěn|hǎochī', 'Lunch is delicious.', 'The lunch is delicious.', 'Lunch is very tasty.', 'Lunch is tasty.'],
    ],
  },
  {
    title: 'Dates and weekdays',
    tip: `<h3>Weekdays are numbered</h3><p>星期一 Monday, 星期二 Tuesday … 星期六 Saturday, and 星期天 (or 星期日) Sunday. “From Monday to Friday” = 从星期一到星期五, or simply 星期一到星期五.</p><h3>Dates</h3><p>Big to small: year, month, day. 号 <b>hào</b> is the day of the month: 今天几号？ = What is the date today? 有空 <b>yǒu kòng</b> = to be free.</p><h3>Money</h3><p>The yuan is called 块 <b>kuài</b> in speech: 二十块 = 20 yuan. 本 is the measure word for books.</p>`,
    words: [
      ['二十', 'èrshí', 'twenty'],
      ['三十', 'sānshí', 'thirty'],
      ['一百', 'yìbǎi', 'one hundred', 'a hundred', 'hundred'],
      ['星期一', 'xīngqīyī', 'Monday'],
      ['星期三', 'xīngqīsān', 'Wednesday'],
      ['星期五', 'xīngqīwǔ', 'Friday'],
      ['号', 'hào', 'day of the month / number', 'date', 'number'],
    ],
    sents: [
      ['我|三十|岁。', 'wǒ|sānshí|suì', 'I am thirty years old.', 'I am thirty.', 'I am 30.'],
      ['这|本|书|二十|块。', 'zhè|běn|shū|èrshí|kuài', 'This book is twenty yuan.', 'This book costs twenty yuan.', 'This book costs twenty kuai.'],
      ['博物馆|星期一|不|开门。', 'bówùguǎn|xīngqīyī|bù|kāimén', 'The museum is closed on Mondays.', 'The museum is not open on Mondays.', 'The museum is closed on Monday.', 'The museum does not open on Monday.'],
      ['我们|星期一|到|星期五|工作。', 'wǒmen|xīngqīyī|dào|xīngqīwǔ|gōngzuò', 'We work from Monday to Friday.', 'We work Monday to Friday.'],
      ['这儿|有|一百|个|人。', 'zhèr|yǒu|yìbǎi|ge|rén', 'There are a hundred people here.', 'There are one hundred people here.', 'There are 100 people here.'],
      ['星期三|我|有|空。', 'xīngqīsān|wǒ|yǒu|kòng', 'I am free on Wednesday.', 'On Wednesday I am free.', 'I have time on Wednesday.'],
      ['今天|几|号？', 'jīntiān|jǐ|hào', 'What is the date today?', 'What date is it today?'],
    ],
  },
  {
    title: 'Transport',
    tip: `<h3>Taking transport</h3><p>坐 <b>zuò</b> (to sit) is used for vehicles you ride in: 坐公共汽车, 坐地铁, 坐出租车. 骑 <b>qí</b> (to ride astride) for bikes and horses: 骑自行车. 开车 = to drive.</p><h3>How + where</h3><p>The way you travel comes before 去 + place: 我们坐地铁去 = We go by subway. 走路 = to walk.</p><h3>Measure words</h3><p>张 <b>zhāng</b> for flat things like tickets and tables: 一张票.</p>`,
    words: [
      ['公共汽车', 'gōnggòng qìchē', 'bus'],
      ['地铁', 'dìtiě', 'subway', 'metro', 'underground'],
      ['出租车', 'chūzūchē', 'taxi'],
      ['坐', 'zuò', 'to sit / to take (transport)', 'to sit', 'to take', 'to ride'],
      ['开车', 'kāichē', 'to drive'],
      ['骑', 'qí', 'to ride'],
      ['自行车', 'zìxíngchē', 'bicycle', 'bike'],
      ['票', 'piào', 'ticket'],
    ],
    sents: [
      ['我|坐|公共汽车。', 'wǒ|zuò|gōnggòng qìchē', 'I take the bus.', 'I am taking the bus.', 'I go by bus.'],
      ['她|走路|去|上班。', 'tā|zǒulù|qù|shàngbān', 'She walks to work.', 'She goes to work on foot.'],
      ['我|买|一|张|票。', 'wǒ|mǎi|yì|zhāng|piào', 'I buy a ticket.', 'I am buying a ticket.', 'I buy one ticket.'],
      ['火车|九|点|开。', 'huǒchē|jiǔ|diǎn|kāi', 'The train leaves at nine.', 'The train leaves at nine o’clock.', 'The train departs at nine.'],
      ['他|骑|自行车。', 'tā|qí|zìxíngchē', 'He rides a bicycle.', 'He rides a bike.', 'He is riding a bike.', 'He is riding a bicycle.'],
      ['我们|坐|地铁|去。', 'wǒmen|zuò|dìtiě|qù', 'We go by subway.', 'We are going by subway.', 'We take the subway.', 'We go by metro.', 'We take the metro.'],
      ['你|会|开车|吗？', 'nǐ|huì|kāichē|ma', 'Can you drive?', 'Do you know how to drive?'],
    ],
  },
  {
    title: 'Work and study',
    tip: `<h3>Where you work</h3><p>在 + place + 工作: 他在办公室工作 = He works in an office. 上班 = to go to work / be at work; 上课 = to attend class.</p><h3>Which one?</h3><p>哪个 <b>nǎge</b> (also said něige) = which one: 你在哪个公司工作？</p>`,
    words: [
      ['医生', 'yīshēng', 'doctor'],
      ['公司', 'gōngsī', 'company'],
      ['大学', 'dàxué', 'university', 'college'],
      ['上班', 'shàngbān', 'to go to work', 'to work'],
      ['工程师', 'gōngchéngshī', 'engineer'],
      ['同事', 'tóngshì', 'colleague', 'coworker'],
      ['办公室', 'bàngōngshì', 'office'],
    ],
    sents: [
      ['我|是|医生。', 'wǒ|shì|yīshēng', 'I am a doctor.', 'I am a physician.'],
      ['她|是|老师。', 'tā|shì|lǎoshī', 'She is a teacher.', 'She works as a teacher.'],
      ['他|在|办公室|工作。', 'tā|zài|bàngōngshì|gōngzuò', 'He works in an office.', 'He works in the office.'],
      ['我|哥哥|是|工程师。', 'wǒ|gēge|shì|gōngchéngshī', 'My older brother is an engineer.', 'My big brother is an engineer.', 'My elder brother is an engineer.'],
      ['我|在|大学|学习。', 'wǒ|zài|dàxué|xuéxí', 'I study at the university.', 'I study at university.', 'I study at a university.', 'I am studying at university.', 'I am studying at the university.'],
      ['我|的|同事|很|好。', 'wǒ|de|tóngshì|hěn|hǎo', 'My colleagues are nice.', 'My colleague is nice.', 'My coworkers are nice.', 'My colleague is very nice.'],
      ['你|在|哪个|公司|工作？', 'nǐ|zài|nǎge|gōngsī|gōngzuò', 'Which company do you work for?', 'Which company do you work at?', 'What company do you work for?'],
    ],
  },
];
L3.forEach((L, u) => { C.units[u].lessons.push({ title: L.title, words: L.words, sents: L.sents }); C.units[u].tips += L.tip; });
['Say hello, introduce yourself, say where you are from', 'Family, friends, age and describing people', 'Order at a café and a restaurant', 'Count, tell the day, prices up to 100', 'Places, directions and transport', 'Everyday actions, languages and work'].forEach((d, u) => { C.units[u].desc = d; });

C.units.push(
  {
    title: 'Shopping',
    desc: 'Colours, clothes and prices',
    tips: `
      <h3>Colours</h3>
      <p>Colour + 色 (colour): 红色, 蓝色. Before a noun the 色 is often dropped: 黑猫 (black cat), 绿裙子. To describe something: 是 … 的: 这辆车是红色的 = This car is red.</p>
      <h3>Measure words for things</h3>
      <table><tr><td>件 jiàn</td><td>tops, coats, matters</td><td>一件衬衫</td></tr><tr><td>条 tiáo</td><td>long things, trousers, skirts</td><td>一条裙子</td></tr><tr><td>双 shuāng</td><td>pairs</td><td>一双鞋</td></tr><tr><td>辆 liàng</td><td>vehicles</td><td>一辆车</td></tr><tr><td>只 zhī</td><td>many animals</td><td>一只猫</td></tr></table>
      <h3>Completed action: 了</h3>
      <p>了 after a verb shows it is done: 她买了一条裙子 = She bought a skirt.</p>
      <h3>Prices</h3>
      <p>多少钱？ = How much? 太贵了！ = Too expensive! 便宜一点儿吧 = Make it a little cheaper. Bargaining is normal at markets, not in shops. 刷卡 = pay by card; most people pay with phone apps.</p>`,
    lessons: [
      {
        title: 'Colours',
        words: [
          ['红色', 'hóngsè', 'red'],
          ['蓝色', 'lánsè', 'blue'],
          ['绿色', 'lǜsè', 'green'],
          ['黑色', 'hēisè', 'black'],
          ['白色', 'báisè', 'white'],
          ['黄色', 'huángsè', 'yellow'],
          ['颜色', 'yánsè', 'colour', 'color'],
        ],
        sents: [
          ['这|辆|车|是|红色|的。', 'zhè|liàng|chē|shì|hóngsè|de', 'This car is red.', 'This is a red car.'],
          ['我|喜欢|蓝色。', 'wǒ|xǐhuan|lánsè', 'I like blue.', 'I like the color blue.', 'I like the colour blue.', 'I love blue.'],
          ['房子|是|白色|的。', 'fángzi|shì|báisè|de', 'The house is white.'],
          ['天|很|蓝。', 'tiān|hěn|lán', 'The sky is blue.', 'The sky is very blue.'],
          ['你|喜欢|什么|颜色？', 'nǐ|xǐhuan|shénme|yánsè', 'What color do you like?', 'What colour do you like?', 'Which color do you like?', 'What is your favorite color?'],
          ['他|有|一|只|黑|猫。', 'tā|yǒu|yì|zhī|hēi|māo', 'He has a black cat.', 'He has got a black cat.'],
        ],
      },
      {
        title: 'Clothes',
        words: [
          ['衣服', 'yīfu', 'clothes'],
          ['衬衫', 'chènshān', 'shirt'],
          ['裤子', 'kùzi', 'trousers', 'pants'],
          ['裙子', 'qúnzi', 'skirt', 'dress'],
          ['鞋', 'xié', 'shoes', 'shoe'],
          ['大衣', 'dàyī', 'coat', 'overcoat'],
          ['买', 'mǎi', 'to buy', 'buy'],
        ],
        sents: [
          ['我|想|买|一|件|衬衫。', 'wǒ|xiǎng|mǎi|yí|jiàn|chènshān', 'I want to buy a shirt.', 'I would like to buy a shirt.'],
          ['她|买|了|一|条|绿|裙子。', 'tā|mǎi|le|yì|tiáo|lǜ|qúnzi', 'She bought a green skirt.', 'She bought a green dress.'],
          ['这|双|鞋|很|漂亮。', 'zhè|shuāng|xié|hěn|piàoliang', 'These shoes are beautiful.', 'These shoes are pretty.', 'These shoes are very nice.', 'These shoes are nice.', 'This pair of shoes is beautiful.'],
          ['他|穿|黑色|的|大衣。', 'tā|chuān|hēisè|de|dàyī', 'He is wearing a black coat.', 'He wears a black coat.'],
          ['我|要|买|裤子。', 'wǒ|yào|mǎi|kùzi', 'I want to buy trousers.', 'I want to buy pants.', 'I need to buy trousers.', 'I need to buy pants.'],
          ['我|的|衣服|在|哪儿？', 'wǒ|de|yīfu|zài|nǎr', 'Where are my clothes?', 'Where is my clothing?'],
        ],
      },
      {
        title: 'Prices',
        words: [
          ['多少', 'duōshao', 'how much', 'how many'],
          ['钱', 'qián', 'money'],
          ['块', 'kuài', 'yuan (spoken)', 'yuan', 'kuai'],
          ['贵', 'guì', 'expensive'],
          ['便宜', 'piányi', 'cheap'],
          ['卖', 'mài', 'to sell', 'sell'],
          ['刷卡', 'shuākǎ', 'to pay by card', 'to swipe a card'],
        ],
        sents: [
          ['多少|钱？', 'duōshao|qián', 'How much is it?', 'How much does it cost?', 'How much?'],
          ['太|贵|了！', 'tài|guì|le', 'It is too expensive!', 'That is too expensive!', 'Too expensive!'],
          ['十|块|钱。', 'shí|kuài|qián', 'Ten yuan.', 'Ten kuai.', 'It is ten yuan.', 'It costs ten yuan.'],
          ['可以|刷卡|吗？', 'kěyǐ|shuākǎ|ma', 'Can I pay by card?', 'Can I use a card?'],
          ['便宜|一点儿|吧！', 'piányi|yìdiǎnr|ba', 'Make it a bit cheaper!', 'A little cheaper, please!', 'Can you make it cheaper?', 'A bit cheaper, please!'],
          ['这|件|衬衫|很|便宜。', 'zhè|jiàn|chènshān|hěn|piányi', 'This shirt is cheap.', 'This shirt is very cheap.'],
          ['你们|卖|水|吗？', 'nǐmen|mài|shuǐ|ma', 'Do you sell water?'],
        ],
      },
    ],
  },
  {
    title: 'Home and routine',
    desc: 'Your home, your day and telling the time',
    tips: `
      <h3>Where things are</h3>
      <p>在 + place + position word: 在桌子上 (on the table), 在房间里 (in the room). For “there is”, the place comes first: 房间里有一张床 = There is a bed in the room.</p>
      <h3>Daily routine</h3>
      <p>Time words come before the verb: 我七点起床 = I get up at seven. Frequency words go right before the verb: 我常常…, 他每天…, 我总是….</p>
      <h3>How something is done: 得</h3>
      <p>Verb + 得 + description: 她睡得很晚 = She goes to bed late (sleeps lately). If the verb has an object, repeat the verb: 他做饭做得很好.</p>
      <h3>Telling the time</h3>
      <table><tr><td>八点</td><td>8:00</td></tr><tr><td>八点十五分 / 八点一刻</td><td>8:15</td></tr><tr><td>八点半</td><td>8:30</td></tr><tr><td>中午十二点</td><td>noon</td></tr></table>
      <p>上午 = morning (before noon), 下午 = afternoon, 晚上 = evening. 迟到 = to be late.</p>`,
    lessons: [
      {
        title: 'At home',
        words: [
          ['房子', 'fángzi', 'house'],
          ['房间', 'fángjiān', 'room'],
          ['厨房', 'chúfáng', 'kitchen'],
          ['洗手间', 'xǐshǒujiān', 'bathroom', 'restroom', 'toilet'],
          ['桌子', 'zhuōzi', 'table', 'desk'],
          ['床', 'chuáng', 'bed'],
          ['钥匙', 'yàoshi', 'key', 'keys'],
        ],
        sents: [
          ['我|家|有|三|个|房间。', 'wǒ|jiā|yǒu|sān|ge|fángjiān', 'My home has three rooms.', 'There are three rooms in my home.', 'My house has three rooms.', 'My apartment has three rooms.'],
          ['厨房|很|小。', 'chúfáng|hěn|xiǎo', 'The kitchen is small.', 'The kitchen is very small.'],
          ['洗手间|在|哪儿？', 'xǐshǒujiān|zài|nǎr', 'Where is the bathroom?', 'Where is the restroom?', 'Where is the toilet?'],
          ['床|很|舒服。', 'chuáng|hěn|shūfu', 'The bed is comfortable.', 'The bed is very comfortable.'],
          ['钥匙|在|桌子|上。', 'yàoshi|zài|zhuōzi|shang', 'The keys are on the table.', 'The key is on the table.'],
          ['房间|里|有|一|张|床。', 'fángjiān|li|yǒu|yì|zhāng|chuáng', 'There is a bed in the room.', 'There is one bed in the room.'],
        ],
      },
      {
        title: 'My day',
        words: [
          ['起床', 'qǐchuáng', 'to get up'],
          ['早上', 'zǎoshang', 'morning', 'in the morning'],
          ['晚上', 'wǎnshang', 'evening', 'in the evening', 'night'],
          ['每天', 'měi tiān', 'every day'],
          ['常常', 'chángcháng', 'often'],
          ['总是', 'zǒngshì', 'always'],
          ['晚', 'wǎn', 'late'],
        ],
        sents: [
          ['我|七|点|起床。', 'wǒ|qī|diǎn|qǐchuáng', 'I get up at seven.', 'I get up at seven o’clock.', 'I wake up at seven.'],
          ['早上|我|喝|咖啡。', 'zǎoshang|wǒ|hē|kāfēi', 'In the morning I drink coffee.', 'I drink coffee in the morning.'],
          ['她|睡|得|很|晚。', 'tā|shuì|de|hěn|wǎn', 'She goes to bed late.', 'She goes to sleep late.'],
          ['他|每天|工作。', 'tā|měi tiān|gōngzuò', 'He works every day.', 'He works each day.'],
          ['我们|常常|在|饭馆|吃饭。', 'wǒmen|chángcháng|zài|fànguǎn|chīfàn', 'We often eat at restaurants.', 'We often eat at the restaurant.', 'We often eat out.', 'We often eat at a restaurant.'],
          ['晚上|我|总是|看|书。', 'wǎnshang|wǒ|zǒngshì|kàn|shū', 'In the evening I always read.', 'I always read in the evening.', 'In the evening I always read books.', 'I always read books in the evening.'],
        ],
      },
      {
        title: 'Telling the time',
        words: [
          ['半', 'bàn', 'half'],
          ['分', 'fēn', 'minute'],
          ['中午', 'zhōngwǔ', 'noon', 'midday'],
          ['上午', 'shàngwǔ', 'morning (before noon)', 'morning', 'a.m.'],
          ['下午', 'xiàwǔ', 'afternoon', 'p.m.'],
          ['迟到', 'chídào', 'to be late', 'late'],
        ],
        sents: [
          ['现在|八|点|半。', 'xiànzài|bā|diǎn|bàn', 'It is half past eight now.', 'It is eight thirty now.', 'It is now half past eight.', 'It is half past eight.', 'It is eight thirty.'],
          ['现在|中午|十二|点。', 'xiànzài|zhōngwǔ|shí’èr|diǎn', 'It is twelve noon now.', 'It is noon now.', 'It is noon.', 'It is twelve o’clock noon.'],
          ['电影|九|点|十五|分|开始。', 'diànyǐng|jiǔ|diǎn|shíwǔ|fēn|kāishǐ', 'The film starts at nine fifteen.', 'The movie starts at nine fifteen.', 'The film starts at a quarter past nine.', 'The movie starts at a quarter past nine.'],
          ['你|迟到|了！', 'nǐ|chídào|le', 'You are late!'],
          ['我|下午|有|课。', 'wǒ|xiàwǔ|yǒu|kè', 'I have class in the afternoon.', 'I have a class in the afternoon.', 'I have classes in the afternoon.', 'In the afternoon I have class.'],
          ['还|有|五|分钟！', 'hái|yǒu|wǔ|fēnzhōng', 'Five more minutes!', 'There are five minutes left!', 'Five minutes left!'],
        ],
      },
    ],
  },
  {
    title: 'Weather and free time',
    desc: 'Seasons, weather and hobbies',
    tips: `
      <h3>Weather</h3>
      <p>天气 = weather. 下雨 (rain falls), 下雪 (snow falls). 了 at the end shows a new situation: 下雨了 = It has started to rain. 怎么样？ = How is it?</p>
      <h3>Seasons</h3>
      <p>春天, 夏天, 秋天, 冬天. Put them first in the sentence: 夏天我们去海边.</p>
      <h3>Hobbies</h3>
      <p>Many hobbies are verb + object words: 踢足球 (kick football), 唱歌 (sing songs), 跳舞 (jump dance), 做饭 (make food). 喜欢 + verb = like doing. 吧 at the end makes a suggestion: 我们看电影吧！ = Let’s watch a film!</p>`,
    lessons: [
      {
        title: 'Weather',
        words: [
          ['天气', 'tiānqì', 'weather'],
          ['下雨', 'xià yǔ', 'to rain', 'rain', 'raining'],
          ['下雪', 'xià xuě', 'to snow', 'snow', 'snowing'],
          ['热', 'rè', 'hot'],
          ['冷', 'lěng', 'cold'],
          ['晴天', 'qíngtiān', 'sunny day', 'sunny', 'clear day'],
        ],
        sents: [
          ['今天|天气|很|好。', 'jīntiān|tiānqì|hěn|hǎo', 'The weather is nice today.', 'The weather is good today.', 'Today the weather is nice.', 'Today the weather is good.', 'The weather is very good today.'],
          ['下雨|了。', 'xià yǔ|le', 'It is raining.', 'It has started raining.', 'It started to rain.'],
          ['冬天|下雪。', 'dōngtiān|xià xuě', 'It snows in winter.', 'In winter it snows.'],
          ['今天|很|冷。', 'jīntiān|hěn|lěng', 'It is cold today.', 'Today is cold.', 'It is very cold today.', 'Today it is cold.'],
          ['夏天|很|热。', 'xiàtiān|hěn|rè', 'Summer is hot.', 'It is hot in summer.', 'Summer is very hot.', 'In summer it is hot.'],
          ['明天|天气|怎么样？', 'míngtiān|tiānqì|zěnmeyàng', 'What will the weather be like tomorrow?', 'How is the weather tomorrow?', 'What is the weather like tomorrow?', 'How will the weather be tomorrow?'],
        ],
      },
      {
        title: 'Seasons',
        words: [
          ['春天', 'chūntiān', 'spring'],
          ['夏天', 'xiàtiān', 'summer'],
          ['秋天', 'qiūtiān', 'autumn', 'fall'],
          ['冬天', 'dōngtiān', 'winter'],
          ['海边', 'hǎibiān', 'seaside', 'beach', 'coast'],
          ['山', 'shān', 'mountain', 'mountains', 'hill'],
        ],
        sents: [
          ['我|喜欢|春天。', 'wǒ|xǐhuan|chūntiān', 'I like spring.', 'I love spring.'],
          ['夏天|我们|去|海边。', 'xiàtiān|wǒmen|qù|hǎibiān', 'In summer we go to the seaside.', 'In summer we go to the beach.', 'We go to the seaside in summer.', 'We go to the beach in summer.', 'In summer we go to the sea.'],
          ['这儿|的|秋天|很|美。', 'zhèr|de|qiūtiān|hěn|měi', 'Autumn here is beautiful.', 'Autumn is beautiful here.', 'Fall is beautiful here.', 'Fall here is beautiful.'],
          ['冬天|他们|去|爬山。', 'dōngtiān|tāmen|qù|páshān', 'In winter they go hiking in the mountains.', 'In winter they go mountain climbing.', 'They go hiking in the mountains in winter.', 'They go mountain climbing in winter.', 'In winter they go hiking.'],
          ['海水|很|冷。', 'hǎishuǐ|hěn|lěng', 'The sea water is cold.', 'The seawater is cold.', 'The sea is cold.', 'The sea water is very cold.'],
        ],
      },
      {
        title: 'Hobbies',
        words: [
          ['爱好', 'àihào', 'hobby'],
          ['踢足球', 'tī zúqiú', 'to play football', 'to play soccer'],
          ['音乐', 'yīnyuè', 'music'],
          ['电影', 'diànyǐng', 'film', 'movie'],
          ['唱歌', 'chànggē', 'to sing', 'sing'],
          ['跳舞', 'tiàowǔ', 'to dance', 'dance'],
          ['做饭', 'zuòfàn', 'to cook', 'cook'],
          ['听', 'tīng', 'to listen', 'listen', 'to hear'],
        ],
        sents: [
          ['我|喜欢|踢足球。', 'wǒ|xǐhuan|tī zúqiú', 'I like playing football.', 'I like to play football.', 'I like playing soccer.', 'I like to play soccer.', 'I like football.', 'I like soccer.'],
          ['我|在|听|音乐。', 'wǒ|zài|tīng|yīnyuè', 'I am listening to music.'],
          ['她|喜欢|跳舞。', 'tā|xǐhuan|tiàowǔ', 'She likes to dance.', 'She likes dancing.', 'She loves to dance.', 'She loves dancing.'],
          ['我们|看|电影|吧！', 'wǒmen|kàn|diànyǐng|ba', 'Let us watch a film!', 'Let us watch a movie!', 'Shall we watch a movie?', 'Shall we watch a film?'],
          ['我|爸爸|做饭|做|得|很|好。', 'wǒ|bàba|zuòfàn|zuò|de|hěn|hǎo', 'My dad cooks very well.', 'My dad cooks well.', 'My father cooks well.', 'My father cooks very well.'],
          ['你|的|爱好|是|什么？', 'nǐ|de|àihào|shì|shénme', 'What is your hobby?', 'What are your hobbies?'],
        ],
      },
    ],
  },
  {
    title: 'Past and future',
    desc: 'What you did and what you will do',
    tips: `
      <h3>Completed actions: 了</h3>
      <p>了 <b>le</b> after a verb marks a completed action: 我吃了一个苹果 = I ate an apple. The negative uses 没 and drops 了: 我没吃 = I didn’t eat.</p>
      <h3>Experience: 过</h3>
      <p>过 <b>guo</b> after a verb means “have ever done”: 她去过法国 = She has been to France.</p>
      <h3>Result: 完</h3>
      <p>完 after a verb means “finish doing”: 吃完 = finish eating. 已经 … 了 = already: 我已经吃完了.</p>
      <h3>The future</h3>
      <p>Chinese has no future tense. Use a time word (明天, 明年, 下个星期) and often 要 (going to), 打算 (plan to) or 会 (will): 明年我要学法语.</p>
      <h3>Last and next</h3>
      <p>上 = last, 下 = next: 上个星期 (last week), 下个星期 (next week). Years: 去年 (last year), 明年 (next year).</p>`,
    lessons: [
      {
        title: 'Yesterday',
        words: [
          ['了', 'le', '(completed action)'],
          ['过', 'guo', '(have done before)'],
          ['已经', 'yǐjīng', 'already'],
          ['去年', 'qùnián', 'last year'],
          ['上个星期', 'shàng ge xīngqī', 'last week'],
          ['看见', 'kànjiàn', 'to see', 'see'],
          ['完', 'wán', 'to finish', 'finished'],
        ],
        sents: [
          ['我|吃|了|一|个|苹果。', 'wǒ|chī|le|yí|ge|píngguǒ', 'I ate an apple.', 'I have eaten an apple.'],
          ['昨天|他|工作|了。', 'zuótiān|tā|gōngzuò|le', 'He worked yesterday.', 'Yesterday he worked.'],
          ['我们|看|了|一|个|电影。', 'wǒmen|kàn|le|yí|ge|diànyǐng', 'We watched a film.', 'We watched a movie.', 'We saw a movie.', 'We saw a film.'],
          ['她|去|过|法国。', 'tā|qù|guo|Fǎguó', 'She has been to France.', 'She has been to France before.'],
          ['我|已经|吃|完|了。', 'wǒ|yǐjīng|chī|wán|le', 'I have already finished eating.', 'I already finished eating.', 'I have finished eating already.'],
          ['上个星期|他们|在|家。', 'shàng ge xīngqī|tāmen|zài|jiā', 'Last week they were at home.', 'They were at home last week.', 'Last week they stayed at home.', 'They stayed at home last week.'],
          ['你|看见|我|的|钥匙|了|吗？', 'nǐ|kànjiàn|wǒ|de|yàoshi|le|ma', 'Did you see my keys?', 'Have you seen my keys?', 'Did you see my key?', 'Have you seen my key?'],
        ],
      },
      {
        title: 'Plans',
        words: [
          ['明年', 'míngnián', 'next year'],
          ['下个星期', 'xià ge xīngqī', 'next week'],
          ['打算', 'dǎsuàn', 'to plan', 'to intend', 'plan'],
          ['旅行', 'lǚxíng', 'to travel', 'travel', 'trip'],
          ['放假', 'fàngjià', 'to be on holiday', 'holiday', 'vacation', 'to have a holiday'],
          ['参观', 'cānguān', 'to visit (a place)', 'to visit'],
        ],
        sents: [
          ['夏天|我|要|去|旅行。', 'xiàtiān|wǒ|yào|qù|lǚxíng', 'I am going to travel in summer.', 'I will travel in summer.', 'In summer I am going to travel.', 'In summer I will travel.'],
          ['我们|打算|去|北京。', 'wǒmen|dǎsuàn|qù|Běijīng', 'We plan to go to Beijing.', 'We are planning to go to Beijing.', 'We intend to go to Beijing.'],
          ['她|明天|走。', 'tā|míngtiān|zǒu', 'She leaves tomorrow.', 'She is leaving tomorrow.', 'She will leave tomorrow.'],
          ['下个星期|放假。', 'xià ge xīngqī|fàngjià', 'The holidays start next week.', 'The holiday starts next week.', 'The vacation starts next week.', 'Next week is a holiday.', 'We are on holiday next week.'],
          ['明年|我|要|学|法语。', 'míngnián|wǒ|yào|xué|Fǎyǔ', 'Next year I am going to learn French.', 'I am going to learn French next year.', 'Next year I will learn French.', 'I will learn French next year.'],
          ['我们|明天|参观|博物馆。', 'wǒmen|míngtiān|cānguān|bówùguǎn', 'We are visiting the museum tomorrow.', 'We will visit the museum tomorrow.', 'Tomorrow we will visit the museum.', 'Tomorrow we are visiting the museum.'],
        ],
      },
      {
        title: 'Travel',
        words: [
          ['护照', 'hùzhào', 'passport'],
          ['行李箱', 'xínglixiāng', 'suitcase'],
          ['海滩', 'hǎitān', 'beach'],
          ['博物馆', 'bówùguǎn', 'museum'],
          ['照片', 'zhàopiàn', 'photo', 'picture', 'photograph'],
          ['订', 'dìng', 'to book', 'to reserve'],
          ['飞机', 'fēijī', 'plane', 'airplane'],
        ],
        sents: [
          ['我|订|了|一|个|房间。', 'wǒ|dìng|le|yí|ge|fángjiān', 'I booked a room.', 'I have booked a room.', 'I reserved a room.'],
          ['我|的|护照|在|哪儿？', 'wǒ|de|hùzhào|zài|nǎr', 'Where is my passport?'],
          ['行李箱|很|重。', 'xínglixiāng|hěn|zhòng', 'The suitcase is heavy.', 'The suitcase is very heavy.'],
          ['我们|去|海滩。', 'wǒmen|qù|hǎitān', 'We are going to the beach.', 'We go to the beach.'],
          ['博物馆|十|点|开门。', 'bówùguǎn|shí|diǎn|kāimén', 'The museum opens at ten.', 'The museum opens at ten o’clock.'],
          ['她|在|拍|照片。', 'tā|zài|pāi|zhàopiàn', 'She is taking photos.', 'She is taking pictures.', 'She is taking a photo.'],
          ['飞机|中午|起飞。', 'fēijī|zhōngwǔ|qǐfēi', 'The plane takes off at noon.', 'The plane leaves at noon.', 'The plane departs at noon.'],
        ],
      },
    ],
  },
);

const STORIES = [
  { title: '认识你很高兴', lines: [
    ['安娜', '你好！我叫安娜。你呢？', 'Nǐ hǎo! Wǒ jiào Ānnà. Nǐ ne?', 'Hello! My name is Anna. And you?'],
    ['汤姆', '你好，安娜！我叫汤姆。', 'Nǐ hǎo, Ānnà! Wǒ jiào Tāngmǔ.', 'Hi, Anna! My name is Tom.'],
    ['安娜', '你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Where are you from?'],
    ['汤姆', '我是英国人。我住在伦敦。', 'Wǒ shì Yīngguó rén. Wǒ zhù zài Lúndūn.', 'I am British. I live in London.'],
    ['安娜', '很高兴认识你！我住在北京。', 'Hěn gāoxìng rènshi nǐ! Wǒ zhù zài Běijīng.', 'Nice to meet you! I live in Beijing.'],
  ], q: [['Where is Tom from?', ['Britain', 'China', 'America']], ['Where does Anna live?', ['Beijing', 'London', 'Shanghai']]] },
  { title: '家人的照片', lines: [
    ['小明', '这是我家人的照片。', 'Zhè shì wǒ jiārén de zhàopiàn.', 'This is a photo of my family.'],
    ['丽丽', '这是谁？', 'Zhè shì shéi?', 'Who is this?'],
    ['小明', '这是我哥哥。他二十岁。', 'Zhè shì wǒ gēge. Tā èrshí suì.', 'This is my older brother. He is twenty.'],
    ['丽丽', '他很高！这个小女孩呢？', 'Tā hěn gāo! Zhège xiǎo nǚhái ne?', 'He is tall! And this little girl?'],
    ['小明', '她是我妹妹。她很可爱。', 'Tā shì wǒ mèimei. Tā hěn kě’ài.', 'She is my younger sister. She is very cute.'],
  ], q: [['How old is the older brother?', ['Twenty', 'Ten', 'Thirty']], ['Who is the little girl?', ['His younger sister', 'His older sister', 'His daughter']]] },
  { title: '在饭馆', lines: [
    ['服务员', '晚上好！这是菜单。', 'Wǎnshang hǎo! Zhè shì càidān.', 'Good evening! Here is the menu.'],
    ['安娜', '谢谢。我要一个汤和一条鱼。', 'Xièxie. Wǒ yào yí ge tāng hé yì tiáo yú.', 'Thank you. I would like a soup and a fish.'],
    ['服务员', '你喝什么？', 'Nǐ hē shénme?', 'What would you like to drink?'],
    ['安娜', '水，谢谢。我不喝酒。', 'Shuǐ, xièxie. Wǒ bù hē jiǔ.', 'Water, thanks. I do not drink alcohol.'],
    ['安娜', '很好吃！服务员，买单！', 'Hěn hǎochī! Fúwùyuán, mǎidān!', 'Delicious! Waiter, the bill!'],
  ], q: [['What does Anna drink?', ['Water', 'Wine', 'Coffee']], ['What does she order?', ['Soup and fish', 'Rice and meat', 'Noodles']]] },
  { title: '星期六见', lines: [
    ['小丽', '你星期六工作吗？', 'Nǐ xīngqīliù gōngzuò ma?', 'Do you work on Saturday?'],
    ['大卫', '不，我星期一到星期五工作。', 'Bù, wǒ xīngqīyī dào xīngqīwǔ gōngzuò.', 'No, I work Monday to Friday.'],
    ['小丽', '太好了！星期六我们去看电影吧？', 'Tài hǎo le! Xīngqīliù wǒmen qù kàn diànyǐng ba?', 'Great! Shall we go and see a film on Saturday?'],
    ['大卫', '好啊！几点？', 'Hǎo a! Jǐ diǎn?', 'Sure! What time?'],
    ['小丽', '晚上八点。', 'Wǎnshang bā diǎn.', 'Eight in the evening.'],
    ['大卫', '好，星期六见！', 'Hǎo, xīngqīliù jiàn!', 'OK, see you on Saturday!'],
  ], q: [['When does David work?', ['Monday to Friday', 'Every day', 'On Saturday']], ['What time do they meet?', ['Eight in the evening', 'Nine in the morning', 'Noon']]] },
  { title: '问路', lines: [
    ['游客', '请问，火车站在哪儿？', 'Qǐngwèn, huǒchēzhàn zài nǎr?', 'Excuse me, where is the train station?'],
    ['女士', '一直走，然后往左拐。', 'Yìzhí zǒu, ránhòu wǎng zuǒ guǎi.', 'Go straight ahead, then turn left.'],
    ['游客', '远吗？', 'Yuǎn ma?', 'Is it far?'],
    ['女士', '不远，走路十分钟。', 'Bù yuǎn, zǒulù shí fēnzhōng.', 'Not far, ten minutes on foot.'],
    ['游客', '非常感谢！', 'Fēicháng gǎnxiè!', 'Thank you very much!'],
    ['女士', '不客气！', 'Bú kèqi!', 'You are welcome!'],
  ], q: [['How far is the station?', ['Ten minutes on foot', 'Ten minutes by bus', 'An hour']], ['Which way does the tourist turn?', ['Left', 'Right', 'Back']]] },
  { title: '学语言', lines: [
    ['妮娜', '你会说英文吗？', 'Nǐ huì shuō Yīngwén ma?', 'Can you speak English?'],
    ['保罗', '会，我也在学中文。', 'Huì, wǒ yě zài xué Zhōngwén.', 'Yes, and I am also learning Chinese.'],
    ['妮娜', '中文很难吧？', 'Zhōngwén hěn nán ba?', 'Chinese is hard, isn’t it?'],
    ['保罗', '不太难。我每天晚上学习。', 'Bú tài nán. Wǒ měi tiān wǎnshang xuéxí.', 'Not too hard. I study every evening.'],
    ['妮娜', '真棒！我会说一点儿法语。', 'Zhēn bàng! Wǒ huì shuō yìdiǎnr Fǎyǔ.', 'Great! I can speak a little French.'],
  ], q: [['Which language is Paul learning?', ['Chinese', 'French', 'English']], ['When does Paul study?', ['Every evening', 'Every morning', 'On Sundays']]] },
  { title: '买衣服', lines: [
    ['售货员', '你好！你要买什么？', 'Nǐ hǎo! Nǐ yào mǎi shénme?', 'Hello! What would you like to buy?'],
    ['顾客', '我想买一件蓝色的衬衫。', 'Wǒ xiǎng mǎi yí jiàn lánsè de chènshān.', 'I would like to buy a blue shirt.'],
    ['售货员', '这件蓝色的两百块。', 'Zhè jiàn lánsè de liǎngbǎi kuài.', 'This blue one is two hundred yuan.'],
    ['顾客', '太贵了！白色的呢？', 'Tài guì le! Báisè de ne?', 'Too expensive! What about the white one?'],
    ['售货员', '白色的一百块。', 'Báisè de yìbǎi kuài.', 'The white one is one hundred yuan.'],
    ['顾客', '好，我买白色的。可以刷卡吗？', 'Hǎo, wǒ mǎi báisè de. Kěyǐ shuākǎ ma?', 'OK, I will buy the white one. Can I pay by card?'],
  ], q: [['Which shirt does the customer buy?', ['The white one', 'The blue one', 'The red one']], ['How much does it cost?', ['100 yuan', '200 yuan', '50 yuan']]] },
  { title: '早起', lines: [
    ['小李', '我每天早上六点起床。', 'Wǒ měi tiān zǎoshang liù diǎn qǐchuáng.', 'I get up at six every morning.'],
    ['小王', '六点？太早了！', 'Liù diǎn? Tài zǎo le!', 'Six? That is too early!'],
    ['小李', '我七点坐火车上班。', 'Wǒ qī diǎn zuò huǒchē shàngbān.', 'At seven I take the train to work.'],
    ['小王', '我八点半起床。', 'Wǒ bā diǎn bàn qǐchuáng.', 'I get up at half past eight.'],
    ['小李', '你不迟到吗？', 'Nǐ bù chídào ma?', 'Are you not late?'],
    ['小王', '不，我在家工作！', 'Bù, wǒ zài jiā gōngzuò!', 'No, I work at home!'],
  ], q: [['What time does Xiao Li get up?', ['Six', 'Seven', 'Half past eight']], ['Why is Xiao Wang not late?', ['He works at home', 'He takes the train', 'He gets up early']]] },
  { title: '天气', lines: [
    ['小美', '三亚天气怎么样？', 'Sānyà tiānqì zěnmeyàng?', 'What is the weather like in Sanya?'],
    ['小强', '很热，是晴天。我去海边！', 'Hěn rè, shì qíngtiān. Wǒ qù hǎibiān!', 'Very hot and sunny. I am going to the beach!'],
    ['小美', '北京下雨了。', 'Běijīng xià yǔ le.', 'It is raining in Beijing.'],
    ['小强', '你喜欢下雨吗？', 'Nǐ xǐhuan xià yǔ ma?', 'Do you like rain?'],
    ['小美', '不喜欢！我在家看电影。', 'Bù xǐhuan! Wǒ zài jiā kàn diànyǐng.', 'No! I am at home watching a film.'],
  ], q: [['What is the weather like in Beijing?', ['Rainy', 'Hot and sunny', 'Snowy']], ['What is Xiao Mei doing?', ['Watching a film at home', 'Going to the beach', 'Playing football']]] },
  { title: '放假', lines: [
    ['小红', '你放假去哪儿了？', 'Nǐ fàngjià qù nǎr le?', 'Where did you go on holiday?'],
    ['大明', '我去了意大利，参观了罗马。', 'Wǒ qù le Yìdàlì, cānguān le Luómǎ.', 'I went to Italy and visited Rome.'],
    ['小红', '太好了！你拍照片了吗？', 'Tài hǎo le! Nǐ pāi zhàopiàn le ma?', 'Great! Did you take photos?'],
    ['大明', '拍了很多！你呢？', 'Pāi le hěn duō! Nǐ ne?', 'Lots! And you?'],
    ['小红', '明年我打算去日本旅行。', 'Míngnián wǒ dǎsuàn qù Rìběn lǚxíng.', 'Next year I plan to travel to Japan.'],
  ], q: [['Where did Daming go?', ['Italy', 'Japan', 'France']], ['What does Xiao Hong plan for next year?', ['A trip to Japan', 'A visit to Rome', 'Staying at home']]] },
];
STORIES.forEach((s, u) => { C.units[u].story = s; });

Object.assign(C.gloss, {
  '二十': 'twenty', '八十': 'eighty', '请': 'please', '给': 'to give', '我们': 'we / us', '饭馆': 'restaurant', '八': 'eight',
  '本': '(measure word for books)', '开门': 'to open', '到': 'to / until', '这儿': 'here', '空': 'free time — 有空 = to be free',
  '走路': 'to walk', '张': '(measure word for flat things)', '火车': 'train', '开': 'to leave / to drive', '九': 'nine', '哪个': 'which one',
  '辆': '(measure word for vehicles)', '车': 'car / vehicle', '房子': 'house', '天': 'sky / day', '蓝': 'blue', '只': '(measure word for animals)',
  '黑': 'black', '猫': 'cat', '条': '(measure word for long things)', '绿': 'green', '双': 'pair', '穿': 'to wear', '太': 'too',
  '可以': 'can / may', '吧': '(suggestion particle)', '你们': 'you (plural)', '舒服': 'comfortable', '上': 'on / above', '里': 'in / inside',
  '睡': 'to sleep', '得': '(links a verb to how it is done)', '吃饭': 'to eat (a meal)', '七': 'seven', '十二': 'twelve', '十五': 'fifteen',
  '开始': 'to start', '课': 'class / lesson', '还': 'still / more', '分钟': 'minute(s)', '怎么样': 'how is it', '他们': 'they',
  '美': 'beautiful', '爬山': 'to climb mountains / to hike', '海水': 'sea water', '学': 'to learn', '法语': 'French (language)',
  '拍': 'to take (a photo)', '重': 'heavy', '起飞': 'to take off', '电影': 'film', '星期六': 'Saturday', '博物馆': 'museum',
  '钥匙': 'key', '三': 'three', '十': 'ten', '五': 'five', '个': '(measure word)', '杯': 'cup / glass', '件': '(measure word for clothes and matters)',
});

C.sources = [
  'HSK 3.0 (2021 standard) band 1 vocabulary, as published by MandarinBean and Mandarin HQ',
  'Integrated Chinese, Level 1 (Cheng & Tsui): lesson topics and grammar order',
  'Council of Europe, CEFR descriptors: A1 topics and can-do statements',
];
}
