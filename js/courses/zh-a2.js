// OpenLingo: Chinese course, part 3 (CEFR A2, roughly HSK 2–3). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as zh.js. Story lines: [speaker, characters, pinyin, English]. Never reorder these units.
(() => {
const C = window.OL_COURSES.zh;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>Saying what hurts</h3>
    <p>Put the body part before 疼 <b>téng</b> (to hurt): 我头疼 = my head hurts; 我牙疼 = I have a toothache.</p>
    <h3>了 for a new situation</h3>
    <p>了 <b>le</b> at the end shows that something has changed: 我生病了 = I have fallen ill; 我觉得好多了 = I feel much better (than before).</p>
    <h3>How often</h3>
    <p>The number of times comes after the verb, with 次 <b>cì</b>: 一天吃两次 = take it twice a day; 一个星期运动三次 = exercise three times a week.</p>`, [
    L('The body', [
      ['头', 'tóu', 'head'],
      ['眼睛', 'yǎnjing', 'eye', 'eyes'],
      ['耳朵', 'ěrduo', 'ear'],
      ['肚子', 'dùzi', 'stomach', 'tummy', 'belly'],
      ['牙', 'yá', 'tooth', 'teeth'],
      ['腿', 'tuǐ', 'leg'],
      ['疼', 'téng', 'to hurt (painful)', 'to hurt', 'painful', 'sore'],
    ], [
      ['我|头|疼。', 'wǒ|tóu|téng', 'My head hurts.', 'I have a headache.'],
      ['我的|腿|很|疼。', 'wǒ de|tuǐ|hěn|téng', 'My leg hurts a lot.', 'My leg really hurts.', 'My legs hurt a lot.', 'My leg hurts.'],
      ['她|的|眼睛|很|大。', 'tā|de|yǎnjing|hěn|dà', 'Her eyes are big.', 'She has big eyes.', 'Her eyes are very big.'],
      ['你|肚子|疼|吗？', 'nǐ|dùzi|téng|ma', 'Does your stomach hurt?', 'Do you have a stomach ache?', 'Does your tummy hurt?'],
      ['吃饭|以前|要|洗手。', 'chīfàn|yǐqián|yào|xǐ shǒu', 'Wash your hands before eating.', 'You should wash your hands before eating.', 'Wash your hands before meals.', 'You must wash your hands before you eat.'],
      ['我|牙|疼。', 'wǒ|yá|téng', 'My tooth hurts.', 'I have a toothache.'],
    ]),
    L('At the doctor', [
      ['生病', 'shēngbìng', 'to get ill', 'to be ill', 'to get sick', 'ill', 'sick'],
      ['发烧', 'fāshāo', 'to have a fever', 'fever', 'to have a temperature'],
      ['药', 'yào', 'medicine', 'medication'],
      ['药店', 'yàodiàn', 'pharmacy', 'chemist'],
      ['感冒', 'gǎnmào', 'cold (illness)', 'cold', 'to catch a cold'],
      ['咳嗽', 'késou', 'cough', 'to cough'],
      ['医院', 'yīyuàn', 'hospital'],
    ], [
      ['我|生病|了。', 'wǒ|shēngbìng|le', 'I am ill.', 'I am sick.', 'I got sick.', 'I have fallen ill.'],
      ['我|发烧|了。', 'wǒ|fāshāo|le', 'I have a fever.', 'I have a temperature.', 'I have got a fever.'],
      ['我|要|去|看|医生。', 'wǒ|yào|qù|kàn|yīshēng', 'I need to see a doctor.', 'I have to see a doctor.', 'I am going to see a doctor.', 'I want to see a doctor.'],
      ['药店|在|医院|旁边。', 'yàodiàn|zài|yīyuàn|pángbiān', 'The pharmacy is next to the hospital.', 'The chemist is next to the hospital.', 'The pharmacy is beside the hospital.'],
      ['这个|药|一天|吃|两|次。', 'zhège|yào|yì tiān|chī|liǎng|cì', 'Take this medicine twice a day.', 'Take this medicine two times a day.'],
      ['她|感冒|了，|还|咳嗽。', 'tā|gǎnmào|le|hái|késou', 'She has a cold and a cough.', 'She has caught a cold and has a cough.', 'She caught a cold and is coughing.'],
    ]),
    L('Staying healthy', [
      ['健康', 'jiànkāng', 'healthy / health', 'healthy', 'health'],
      ['水果', 'shuǐguǒ', 'fruit'],
      ['蔬菜', 'shūcài', 'vegetables'],
      ['运动', 'yùndòng', 'to exercise / sport', 'to exercise', 'sport', 'exercise'],
      ['散步', 'sànbù', 'to go for a walk', 'to take a walk', 'to walk', 'walk'],
      ['觉得', 'juéde', 'to feel / think', 'to feel', 'to think'],
      ['抽烟', 'chōuyān', 'to smoke'],
    ], [
      ['我|每天|吃|水果|和|蔬菜。', 'wǒ|měitiān|chī|shuǐguǒ|hé|shūcài', 'I eat fruit and vegetables every day.', 'I eat fruits and vegetables every day.', 'Every day I eat fruit and vegetables.'],
      ['我|一个|星期|运动|三|次。', 'wǒ|yí ge|xīngqī|yùndòng|sān|cì', 'I exercise three times a week.', 'I do sport three times a week.', 'I do sports three times a week.'],
      ['你|觉得|怎么样？', 'nǐ|juéde|zěnmeyàng', 'How do you feel?', 'How are you feeling?', 'What do you think?'],
      ['我|觉得|好|多|了。', 'wǒ|juéde|hǎo|duō|le', 'I feel much better.', 'I feel a lot better.', 'I am feeling much better.'],
      ['散步|对|身体|好。', 'sànbù|duì|shēntǐ|hǎo', 'Walking is good for your health.', 'Walking is good for the body.', 'Walking is good for health.', 'Taking a walk is good for your health.'],
      ['我|不|抽烟。', 'wǒ|bù|chōuyān', 'I do not smoke.', 'I am a non-smoker.'],
    ]),
  ], { title: '看医生', lines: [
    ['医生', '你好，你哪儿不舒服？', 'Nǐ hǎo, nǐ nǎr bù shūfu?', 'Hello, what is wrong?'],
    ['小明', '我头疼，还咳嗽。', 'Wǒ tóu téng, hái késou.', 'My head hurts and I have a cough.'],
    ['医生', '发烧吗？', 'Fāshāo ma?', 'Do you have a fever?'],
    ['小明', '发烧，从昨天开始。', 'Fāshāo, cóng zuótiān kāishǐ.', 'Yes, since yesterday.'],
    ['医生', '你感冒了。这个药一天吃两次，多喝水。', 'Nǐ gǎnmào le. Zhège yào yì tiān chī liǎng cì, duō hē shuǐ.', 'You have a cold. Take this medicine twice a day and drink lots of water.'],
    ['小明', '谢谢。我明天可以上班吗？', 'Xièxie. Wǒ míngtiān kěyǐ shàngbān ma?', 'Thank you. Can I go to work tomorrow?'],
    ['医生', '不行，在家休息三天吧。', 'Bù xíng, zài jiā xiūxi sān tiān ba.', 'No, rest at home for three days.'],
  ], q: [['What does Xiaoming have?', ['A cold', 'A broken leg', 'A toothache']], ['How long should he rest at home?', ['Three days', 'One day', 'A week']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>From and to</h3>
    <p>从 <b>cóng</b> = from: 火车从二号站台出发 = the train leaves from platform two. 去上海的票 = a ticket to Shanghai (literally “go-Shanghai ticket”).</p>
    <h3>How long it takes</h3>
    <p>要 <b>yào</b> + a time says how long something takes: 坐火车要三个小时 = it takes three hours by train.</p>
    <h3>Floors and surnames</h3>
    <p>Floors use 楼 <b>lóu</b>: 三楼 = the third floor. To give your surname, say 我姓王 <b>wǒ xìng Wáng</b> = my surname is Wang.</p>`, [
    L('At the station', [
      ['站台', 'zhàntái', 'platform'],
      ['出发', 'chūfā', 'to set off (depart)', 'to set off', 'to depart', 'to leave'],
      ['到达', 'dàodá', 'to arrive', 'arrival'],
      ['晚点', 'wǎndiǎn', 'to be delayed', 'delayed', 'late'],
      ['乘客', 'chéngkè', 'passenger', 'traveller', 'traveler'],
      ['往返票', 'wǎngfǎnpiào', 'return ticket', 'round-trip ticket'],
    ], [
      ['火车|从|二|号|站台|出发。', 'huǒchē|cóng|èr|hào|zhàntái|chūfā', 'The train leaves from platform two.', 'The train departs from platform two.'],
      ['火车|几|点|出发？', 'huǒchē|jǐ|diǎn|chūfā', 'What time does the train leave?', 'When does the train leave?', 'What time does the train depart?'],
      ['我们|五|点|到达。', 'wǒmen|wǔ|diǎn|dàodá', 'We arrive at five o\'clock.', 'We arrive at five.', 'We will arrive at five o\'clock.', 'We will arrive at five.'],
      ['飞机|晚点|了。', 'fēijī|wǎndiǎn|le', 'The plane is delayed.', 'The flight is delayed.', 'The plane is late.'],
      ['一|张|去|上海|的|往返票。', 'yì|zhāng|qù|Shànghǎi|de|wǎngfǎnpiào', 'A return ticket to Shanghai.', 'One return ticket to Shanghai.', 'A round-trip ticket to Shanghai.', 'One round-trip ticket to Shanghai.'],
      ['乘客|请|下车。', 'chéngkè|qǐng|xià chē', 'Passengers, please get off.', 'Passengers, please get off the train.', 'Passengers please get off.'],
    ]),
    L('At the hotel', [
      ['前台', 'qiántái', 'reception', 'front desk'],
      ['预订', 'yùdìng', 'reservation (to book)', 'reservation', 'booking', 'to book', 'to reserve'],
      ['电梯', 'diàntī', 'lift', 'elevator'],
      ['楼', 'lóu', 'floor (storey)', 'floor', 'storey', 'building'],
      ['毛巾', 'máojīn', 'towel'],
      ['包括', 'bāokuò', 'to include', 'included'],
      ['空调', 'kōngtiáo', 'air conditioning', 'air conditioner', 'AC'],
    ], [
      ['我|有|预订，|我|姓|王。', 'wǒ|yǒu|yùdìng|wǒ|xìng|Wáng', 'I have a reservation, my surname is Wang.', 'I have a reservation, my last name is Wang.', 'I have a booking, my surname is Wang.'],
      ['我|要|住|两|个|晚上。', 'wǒ|yào|zhù|liǎng|ge|wǎnshang', 'I want to stay for two nights.', 'I would like to stay for two nights.', 'I will stay for two nights.', 'I want to stay two nights.'],
      ['房间|在|三|楼。', 'fángjiān|zài|sān|lóu', 'The room is on the third floor.'],
      ['电梯|在|前台|旁边。', 'diàntī|zài|qiántái|pángbiān', 'The lift is next to reception.', 'The elevator is next to reception.', 'The lift is next to the reception.', 'The elevator is next to the front desk.', 'The lift is beside reception.'],
      ['包括|早饭|吗？', 'bāokuò|zǎofàn|ma', 'Is breakfast included?', 'Does it include breakfast?'],
      ['我|还|要|一|条|毛巾。', 'wǒ|hái|yào|yì|tiáo|máojīn', 'I need another towel.', 'I would like another towel.', 'I want another towel.', 'I need one more towel.'],
      ['空调|坏|了。', 'kōngtiáo|huài|le', 'The air conditioning is broken.', 'The air conditioner is broken.', 'The AC is broken.'],
    ]),
    L('Planning a trip', [
      ['签证', 'qiānzhèng', 'visa'],
      ['边境', 'biānjìng', 'border'],
      ['地图', 'dìtú', 'map'],
      ['游客', 'yóukè', 'tourist'],
      ['景点', 'jǐngdiǎn', 'sight (tourist spot)', 'sight', 'attraction', 'tourist attraction', 'landmark'],
      ['需要', 'xūyào', 'to need'],
      ['小时', 'xiǎoshí', 'hour'],
    ], [
      ['坐|火车|要|三|个|小时。', 'zuò|huǒchē|yào|sān|ge|xiǎoshí', 'It takes three hours by train.', 'The train takes three hours.', 'By train it takes three hours.'],
      ['我|需要|签证|吗？', 'wǒ|xūyào|qiānzhèng|ma', 'Do I need a visa?', 'Will I need a visa?'],
      ['我们|在|边境|等。', 'wǒmen|zài|biānjìng|děng', 'We are waiting at the border.', 'We wait at the border.'],
      ['你|有|北京|地图|吗？', 'nǐ|yǒu|Běijīng|dìtú|ma', 'Do you have a map of Beijing?', 'Have you got a map of Beijing?'],
      ['夏天|这儿|有|很|多|游客。', 'xiàtiān|zhèr|yǒu|hěn|duō|yóukè', 'There are many tourists here in summer.', 'In summer there are many tourists here.', 'There are a lot of tourists here in summer.'],
      ['我们|想|去|看|景点。', 'wǒmen|xiǎng|qù|kàn|jǐngdiǎn', 'We want to go and see the sights.', 'We want to see the sights.', 'We would like to see the sights.'],
    ]),
  ], { title: '没有电梯', lines: [
    ['客人', '晚上好，我有预订，我姓李。', 'Wǎnshang hǎo, wǒ yǒu yùdìng, wǒ xìng Lǐ.', 'Good evening, I have a reservation, my surname is Li.'],
    ['前台', '对，住两个晚上。您的房间在五楼。', 'Duì, zhù liǎng ge wǎnshang. Nín de fángjiān zài wǔ lóu.', 'Yes, two nights. Your room is on the fifth floor.'],
    ['客人', '包括早饭吗？', 'Bāokuò zǎofàn ma?', 'Is breakfast included?'],
    ['前台', '包括，早上七点到十点。', 'Bāokuò, zǎoshang qī diǎn dào shí diǎn.', 'Yes, from seven to ten in the morning.'],
    ['客人', '电梯在哪儿？', 'Diàntī zài nǎr?', 'Where is the lift?'],
    ['前台', '对不起，电梯坏了。', 'Duìbuqǐ, diàntī huài le.', 'Sorry, the lift is broken.'],
    ['客人', '五楼？那我还要一顿晚饭！', 'Wǔ lóu? Nà wǒ hái yào yí dùn wǎnfàn!', 'The fifth floor? Then I need dinner too!'],
  ], q: [['How long is the guest staying?', ['Two nights', 'One night', 'A week']], ['What is the problem?', ['The lift is broken', 'There is no breakfast', 'There is no reservation']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Doing it right now: 在</h3>
    <p>在 <b>zài</b> before a verb means the action is going on: 我在找工作 = I am looking for a job.</p>
    <h3>Finished actions: 了</h3>
    <p>了 after a verb shows the action is complete: 我申请了那个工作 = I applied for that job. With 已经 <b>yǐjīng</b> (already): 他已经退休了.</p>
    <h3>Measure words for places</h3>
    <p>Companies, shops and restaurants are counted with 家 <b>jiā</b>: 一家小公司 = a small company.</p>`, [
    L('At work', [
      ['老板', 'lǎobǎn', 'boss'],
      ['开会', 'kāihuì', 'to have a meeting', 'meeting', 'to hold a meeting'],
      ['工资', 'gōngzī', 'salary', 'pay', 'wage'],
      ['电脑', 'diànnǎo', 'computer'],
      ['任务', 'rènwu', 'task'],
      ['忙', 'máng', 'busy'],
    ], [
      ['我的|老板|很|严格。', 'wǒ de|lǎobǎn|hěn|yángé', 'My boss is very strict.', 'My boss is strict.'],
      ['我们|十|点|开会。', 'wǒmen|shí|diǎn|kāihuì', 'We have a meeting at ten.', 'We have a meeting at ten o\'clock.', 'The meeting is at ten.'],
      ['我|在|一|家|小|公司|工作。', 'wǒ|zài|yì|jiā|xiǎo|gōngsī|gōngzuò', 'I work for a small company.', 'I work at a small company.', 'I work in a small company.'],
      ['工资|不|高。', 'gōngzī|bù|gāo', 'The salary is not high.', 'The pay is not high.', 'The salary is low.'],
      ['我|每天|用|电脑|工作。', 'wǒ|měitiān|yòng|diànnǎo|gōngzuò', 'I work on a computer every day.', 'Every day I work on a computer.', 'I use a computer for work every day.', 'I work on the computer every day.'],
      ['我|今天|很|忙，|任务|很|多。', 'wǒ|jīntiān|hěn|máng|rènwu|hěn|duō', 'I am very busy today, I have a lot of tasks.', 'I am very busy today, there are a lot of tasks.', 'I am very busy today, I have many tasks.', 'I am busy today, I have a lot of tasks.'],
    ]),
    L('Finding a job', [
      ['找', 'zhǎo', 'to look for', 'to find', 'to search for'],
      ['广告', 'guǎnggào', 'ad (advert)', 'ad', 'advert', 'advertisement'],
      ['经验', 'jīngyàn', 'experience'],
      ['面试', 'miànshì', 'job interview', 'interview'],
      ['申请', 'shēnqǐng', 'to apply', 'application'],
      ['失业', 'shīyè', 'to lose your job', 'unemployed', 'to be unemployed'],
    ], [
      ['我|在|找|工作。', 'wǒ|zài|zhǎo|gōngzuò', 'I am looking for a job.', 'I am looking for work.'],
      ['我|在|网上|看到|了|一个|广告。', 'wǒ|zài|wǎngshang|kàndào|le|yí ge|guǎnggào', 'I saw an ad online.', 'I saw an ad on the internet.', 'I saw an advert online.', 'I saw an advert on the internet.'],
      ['你|有|工作|经验|吗？', 'nǐ|yǒu|gōngzuò|jīngyàn|ma', 'Do you have work experience?', 'Do you have any work experience?', 'Have you got work experience?'],
      ['我|明天|有|面试。', 'wǒ|míngtiān|yǒu|miànshì', 'I have an interview tomorrow.', 'Tomorrow I have an interview.', 'I have a job interview tomorrow.', 'Tomorrow I have a job interview.'],
      ['我|已经|申请|了|那个|工作。', 'wǒ|yǐjīng|shēnqǐng|le|nàge|gōngzuò', 'I have already applied for that job.', 'I already applied for that job.'],
      ['我|哥哥|失业|了。', 'wǒ|gēge|shīyè|le', 'My older brother has lost his job.', 'My brother has lost his job.', 'My older brother is unemployed.', 'My brother is unemployed.', 'My big brother is unemployed.'],
    ]),
    L('A working day', [
      ['加班', 'jiābān', 'to work overtime', 'overtime'],
      ['休息', 'xiūxi', 'to rest (take a break)', 'to rest', 'to take a break', 'rest', 'break'],
      ['退休', 'tuìxiū', 'to retire', 'retired'],
      ['客户', 'kèhù', 'client', 'customer'],
      ['下班', 'xiàbān', 'to finish work', 'to get off work', 'to leave work'],
      ['夜班', 'yèbān', 'night shift'],
    ], [
      ['我|今天|上|夜班。', 'wǒ|jīntiān|shàng|yèbān', 'I am working the night shift today.', 'Today I am working the night shift.', 'Today I work the night shift.'],
      ['我们|中午|休息。', 'wǒmen|zhōngwǔ|xiūxi', 'We take a break at noon.', 'We rest at noon.', 'We have a break at noon.'],
      ['我|常常|加班。', 'wǒ|chángcháng|jiābān', 'I often work overtime.', 'I work overtime often.', 'I frequently work overtime.'],
      ['我|爷爷|已经|退休|了。', 'wǒ|yéye|yǐjīng|tuìxiū|le', 'My grandfather has already retired.', 'My grandfather is retired.', 'My grandpa is retired.', 'My grandpa has already retired.'],
      ['你|几|点|下班？', 'nǐ|jǐ|diǎn|xiàbān', 'What time do you finish work?', 'When do you finish work?', 'What time do you get off work?', 'What time do you leave work?'],
      ['客户|在|办公室|等|你。', 'kèhù|zài|bàngōngshì|děng|nǐ', 'The client is waiting for you in the office.', 'The customer is waiting for you in the office.'],
    ]),
  ], { title: '面试', lines: [
    ['经理', '你为什么想在我们公司工作？', 'Nǐ wèishénme xiǎng zài wǒmen gōngsī gōngzuò?', 'Why do you want to work at our company?'],
    ['王丽', '我在网上看到了广告，我喜欢跟客户工作。', 'Wǒ zài wǎngshang kàndào le guǎnggào, wǒ xǐhuan gēn kèhù gōngzuò.', 'I saw the ad online, and I like working with clients.'],
    ['经理', '你有工作经验吗？', 'Nǐ yǒu gōngzuò jīngyàn ma?', 'Do you have work experience?'],
    ['王丽', '有，我在银行工作了三年。', 'Yǒu, wǒ zài yínháng gōngzuò le sān nián.', 'Yes, I worked in a bank for three years.'],
    ['经理', '好。我们有时候要加班，可以吗？', 'Hǎo. Wǒmen yǒu shíhou yào jiābān, kěyǐ ma?', 'Good. Sometimes we have to work overtime. Is that okay?'],
    ['王丽', '可以，如果工资高的话！', 'Kěyǐ, rúguǒ gōngzī gāo dehuà!', 'Yes, if the salary is high!'],
  ], q: [['Where did Wang Li work before?', ['In a bank', 'In a hospital', 'In a restaurant']], ['How long did she work there?', ['Three years', 'One year', 'Ten years']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>The 把 sentence</h3>
    <p>把 <b>bǎ</b> moves the object before the verb when you do something <i>to</i> it: 把地址写在信封上 = write the address on the envelope; 把盘子放在桌子上 = put the plates on the table.</p>
    <h3>Can: 能 and 可以</h3>
    <p>能 <b>néng</b> = able to; 可以 <b>kěyǐ</b> = allowed to, may. 你能修车吗？ = Can you fix cars? 在哪儿可以换钱？ = Where can I change money?</p>
    <h3>Later: 以后</h3>
    <p>A time + 以后 <b>yǐhòu</b> = after that time: 三天以后 = in three days.</p>`, [
    L('At the bank', [
      ['银行', 'yínháng', 'bank'],
      ['账户', 'zhànghù', 'account', 'bank account'],
      ['取款机', 'qǔkuǎnjī', 'cash machine', 'ATM', 'cashpoint'],
      ['银行卡', 'yínhángkǎ', 'bank card', 'card'],
      ['换钱', 'huànqián', 'to change money', 'to exchange money'],
      ['汇率', 'huìlǜ', 'exchange rate', 'rate'],
    ], [
      ['最|近|的|取款机|在|哪儿？', 'zuì|jìn|de|qǔkuǎnjī|zài|nǎr', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the nearest cashpoint?'],
      ['我|想|开|一个|账户。', 'wǒ|xiǎng|kāi|yí ge|zhànghù', 'I would like to open an account.', 'I want to open an account.', 'I want to open a bank account.'],
      ['我的|银行卡|丢|了。', 'wǒ de|yínhángkǎ|diū|le', 'I have lost my bank card.', 'I lost my bank card.', 'I lost my card.', 'I have lost my card.'],
      ['在|哪儿|可以|换钱？', 'zài|nǎr|kěyǐ|huànqián', 'Where can I change money?', 'Where can I exchange money?', 'Where can you change money?'],
      ['今天|的|汇率|是|多少？', 'jīntiān|de|huìlǜ|shì|duōshao', 'What is the exchange rate today?', 'What is today\'s exchange rate?'],
      ['银行|五|点|关门。', 'yínháng|wǔ|diǎn|guānmén', 'The bank closes at five.', 'The bank closes at five o\'clock.'],
    ]),
    L('At the post office', [
      ['邮局', 'yóujú', 'post office'],
      ['包裹', 'bāoguǒ', 'parcel', 'package'],
      ['邮票', 'yóupiào', 'stamp'],
      ['寄', 'jì', 'to send (by post)', 'to send', 'to mail', 'to post'],
      ['地址', 'dìzhǐ', 'address'],
      ['信封', 'xìnfēng', 'envelope'],
    ], [
      ['我|要|寄|一个|包裹。', 'wǒ|yào|jì|yí ge|bāoguǒ', 'I need to send a parcel.', 'I want to send a parcel.', 'I need to send a package.', 'I want to send a package.', 'I have to send a parcel.'],
      ['我|要|买|一|张|邮票。', 'wǒ|yào|mǎi|yì|zhāng|yóupiào', 'I want to buy a stamp.', 'I would like to buy a stamp.', 'I need to buy a stamp.', 'I would like a stamp.'],
      ['你的|地址|是|什么？', 'nǐ de|dìzhǐ|shì|shénme', 'What is your address?'],
      ['邮局|星期天|不|开门。', 'yóujú|xīngqītiān|bù|kāimén', 'The post office is closed on Sundays.', 'The post office is not open on Sundays.', 'The post office is closed on Sunday.', 'The post office is not open on Sunday.', 'The post office does not open on Sunday.'],
      ['请|把|地址|写|在|信封|上。', 'qǐng|bǎ|dìzhǐ|xiě|zài|xìnfēng|shàng', 'Please write the address on the envelope.', 'Write the address on the envelope, please.'],
      ['包裹|三|天|以后|到。', 'bāoguǒ|sān|tiān|yǐhòu|dào', 'The parcel will arrive in three days.', 'The package will arrive in three days.', 'The parcel arrives in three days.', 'The parcel will arrive three days later.'],
    ]),
    L('Repairs', [
      ['修', 'xiū', 'to fix', 'to repair'],
      ['坏', 'huài', 'broken / bad', 'broken', 'bad'],
      ['师傅', 'shīfu', 'repairman (master)', 'repairman', 'handyman', 'master', 'technician'],
      ['手机', 'shǒujī', 'mobile phone', 'phone', 'mobile', 'cell phone'],
      ['理发', 'lǐfà', 'to get a haircut', 'haircut', 'to have a haircut'],
      ['保修', 'bǎoxiū', 'warranty', 'guarantee'],
    ], [
      ['我的|手机|坏|了。', 'wǒ de|shǒujī|huài|le', 'My phone is broken.', 'My mobile phone is broken.', 'My phone broke.', 'My cell phone is broken.'],
      ['你|能|修|车|吗？', 'nǐ|néng|xiū|chē|ma', 'Can you fix the car?', 'Can you repair the car?', 'Can you fix cars?', 'Can you repair cars?'],
      ['师傅|明天|来。', 'shīfu|míngtiān|lái', 'The repairman is coming tomorrow.', 'The repairman will come tomorrow.', 'The handyman is coming tomorrow.', 'The technician is coming tomorrow.'],
      ['电梯|坏|了。', 'diàntī|huài|le', 'The lift is broken.', 'The elevator is broken.', 'The lift is out of order.', 'The elevator is out of order.'],
      ['我|要|去|理发。', 'wǒ|yào|qù|lǐfà', 'I am going to get a haircut.', 'I want to get a haircut.', 'I am going to have a haircut.', 'I need to get a haircut.'],
      ['这个|手机|保修|两|年。', 'zhège|shǒujī|bǎoxiū|liǎng|nián', 'This phone has a two-year warranty.', 'This phone has a two-year guarantee.', 'This phone has a warranty for two years.'],
    ]),
  ], { title: '银行卡丢了', lines: [
    ['马克', '你好，我的银行卡丢了。', 'Nǐ hǎo, wǒ de yínhángkǎ diū le.', 'Hello, I have lost my bank card.'],
    ['职员', '什么时候丢的？', 'Shénme shíhou diū de?', 'When did you lose it?'],
    ['马克', '我觉得是昨天。卡在钱包里。', 'Wǒ juéde shì zuótiān. Kǎ zài qiánbāo li.', 'Yesterday, I think. The card was in my wallet.'],
    ['职员', '旧卡我已经停了。新卡五天以后寄到。', 'Jiù kǎ wǒ yǐjīng tíng le. Xīn kǎ wǔ tiān yǐhòu jìdào.', 'I have already stopped the old card. The new card will arrive by post in five days.'],
    ['马克', '五天？那我怎么付午饭的钱？', 'Wǔ tiān? Nà wǒ zěnme fù wǔfàn de qián?', 'Five days? Then how do I pay for lunch?'],
    ['职员', '这儿有取款机，但是你需要银行卡……', 'Zhèr yǒu qǔkuǎnjī, dànshì nǐ xūyào yínhángkǎ……', 'There is a cash machine here, but you need a bank card…'],
  ], q: [['What did Mark lose?', ['His bank card', 'His phone', 'His passport']], ['When will the new card arrive?', ['In five days', 'Tomorrow', 'In a month']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Buying by the jin</h3>
    <p>Markets in China sell by the 斤 <b>jīn</b>, which is half a kilo: 两斤西红柿 = one kilo of tomatoes. Price per jin: 多少钱一斤？</p>
    <h3>First, then</h3>
    <p>Recipes use 先 <b>xiān</b> (first) and 再 <b>zài</b> or 然后 <b>ránhòu</b> (then): 先切洋葱，再放油.</p>
    <h3>More measure words</h3>
    <p>瓶 <b>píng</b> bottle, 把 <b>bǎ</b> for things with a handle (一把刀), 双 <b>shuāng</b> pair (一双筷子), 条 <b>tiáo</b> long things (一条毛巾, 一条河).</p>`, [
    L('At the market', [
      ['市场', 'shìchǎng', 'market'],
      ['斤', 'jīn', 'jin (half a kilo)', 'jin', 'half a kilo'],
      ['西红柿', 'xīhóngshì', 'tomato', 'tomatoes'],
      ['土豆', 'tǔdòu', 'potato', 'potatoes'],
      ['洋葱', 'yángcōng', 'onion'],
      ['鸡蛋', 'jīdàn', 'egg'],
      ['新鲜', 'xīnxiān', 'fresh'],
    ], [
      ['我们|星期六|去|市场。', 'wǒmen|xīngqīliù|qù|shìchǎng', 'We go to the market on Saturday.', 'We go to the market on Saturdays.', 'We are going to the market on Saturday.'],
      ['我|要|两|斤|西红柿。', 'wǒ|yào|liǎng|jīn|xīhóngshì', 'I would like a kilo of tomatoes.', 'I want a kilo of tomatoes.', 'I would like two jin of tomatoes.', 'I want two jin of tomatoes.'],
      ['土豆|多少|钱|一|斤？', 'tǔdòu|duōshao|qián|yì|jīn', 'How much is a jin of potatoes?', 'How much are the potatoes per jin?', 'How much are potatoes per jin?', 'How much for a jin of potatoes?'],
      ['我们|需要|十|个|鸡蛋。', 'wǒmen|xūyào|shí|ge|jīdàn', 'We need ten eggs.'],
      ['这些|洋葱|很|新鲜。', 'zhèxiē|yángcōng|hěn|xīnxiān', 'These onions are very fresh.', 'These onions are fresh.'],
      ['买|一|瓶|牛奶。', 'mǎi|yì|píng|niúnǎi', 'Buy a bottle of milk.', 'Buy one bottle of milk.'],
    ]),
    L('A recipe', [
      ['菜谱', 'càipǔ', 'recipe'],
      ['盐', 'yán', 'salt'],
      ['糖', 'táng', 'sugar'],
      ['油', 'yóu', 'oil'],
      ['面粉', 'miànfěn', 'flour'],
      ['切', 'qiē', 'to cut', 'to chop', 'to slice'],
      ['放', 'fàng', 'to put (in)', 'to put', 'to add'],
    ], [
      ['这|是|奶奶|的|菜谱。', 'zhè|shì|nǎinai|de|càipǔ', 'This is grandma\'s recipe.', 'This is grandmother\'s recipe.', 'This is my grandmother\'s recipe.', 'This is my grandma\'s recipe.'],
      ['先|切|洋葱。', 'xiān|qiē|yángcōng', 'First chop the onion.', 'First, chop the onion.', 'First cut the onion.', 'Chop the onion first.', 'Cut the onion first.'],
      ['放|一点儿|盐。', 'fàng|yìdiǎnr|yán', 'Add a little salt.', 'Put in a little salt.', 'Add some salt.', 'Add a bit of salt.'],
      ['我|喝|咖啡|不|放|糖。', 'wǒ|hē|kāfēi|bú|fàng|táng', 'I drink coffee without sugar.', 'I do not put sugar in my coffee.', 'I drink my coffee without sugar.'],
      ['把|面粉|和|鸡蛋|放|在|一起。', 'bǎ|miànfěn|hé|jīdàn|fàng|zài|yìqǐ', 'Put the flour and the eggs together.', 'Mix the flour and the eggs.', 'Put the flour and eggs together.', 'Mix the flour and eggs.'],
      ['锅|里|放|一点儿|油。', 'guō|li|fàng|yìdiǎnr|yóu', 'Put a little oil in the pot.', 'Put a little oil in the pan.', 'Put a little oil in the wok.', 'Add a little oil to the pan.'],
    ]),
    L('In the kitchen', [
      ['盘子', 'pánzi', 'plate'],
      ['刀', 'dāo', 'knife'],
      ['叉子', 'chāzi', 'fork'],
      ['筷子', 'kuàizi', 'chopsticks'],
      ['勺子', 'sháozi', 'spoon'],
      ['烤箱', 'kǎoxiāng', 'oven'],
      ['锅', 'guō', 'pot / wok', 'pot', 'wok', 'pan'],
    ], [
      ['把|盘子|放|在|桌子|上。', 'bǎ|pánzi|fàng|zài|zhuōzi|shàng', 'Put the plates on the table.', 'Put the plate on the table.'],
      ['我|需要|一|把|刀|和|一|把|叉子。', 'wǒ|xūyào|yì|bǎ|dāo|hé|yì|bǎ|chāzi', 'I need a knife and a fork.', 'I need a knife and fork.'],
      ['你|会|用|筷子|吗？', 'nǐ|huì|yòng|kuàizi|ma', 'Can you use chopsticks?', 'Do you know how to use chopsticks?'],
      ['蛋糕|在|烤箱|里。', 'dàngāo|zài|kǎoxiāng|li', 'The cake is in the oven.'],
      ['喝|汤|要|用|勺子。', 'hē|tāng|yào|yòng|sháozi', 'You eat soup with a spoon.', 'You need a spoon for soup.', 'You need a spoon to eat soup.'],
      ['小心，|锅|很|热！', 'xiǎoxīn|guō|hěn|rè', 'Careful, the pot is very hot!', 'Careful, the pot is hot!', 'Be careful, the pot is very hot!', 'Be careful, the pot is hot!', 'Careful, the wok is very hot!'],
    ]),
  ], { title: '奶奶的西红柿炒鸡蛋', lines: [
    ['小美', '奶奶，西红柿炒鸡蛋怎么做？', 'Nǎinai, xīhóngshì chǎo jīdàn zěnme zuò?', 'Grandma, how do you make tomato and egg stir-fry?'],
    ['奶奶', '很简单。你需要三个鸡蛋、两个西红柿、一点儿油和盐。', 'Hěn jiǎndān. Nǐ xūyào sān ge jīdàn, liǎng ge xīhóngshì, yìdiǎnr yóu hé yán.', 'It is very simple. You need three eggs, two tomatoes, a little oil and salt.'],
    ['小美', '先做什么？', 'Xiān zuò shénme?', 'What do I do first?'],
    ['奶奶', '先切西红柿，再炒鸡蛋。', 'Xiān qiē xīhóngshì, zài chǎo jīdàn.', 'First cut the tomatoes, then fry the eggs.'],
    ['小美', '要放糖吗？', 'Yào fàng táng ma?', 'Should I add sugar?'],
    ['奶奶', '放一点儿。我们家都这样做！', 'Fàng yìdiǎnr. Wǒmen jiā dōu zhèyàng zuò!', 'A little. That is how our whole family makes it!'],
  ], q: [['How many eggs do you need?', ['Three', 'Two', 'Ten']], ['What do you do first?', ['Cut the tomatoes', 'Fry the eggs', 'Add sugar']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Because … so …</h3>
    <p>Chinese often uses pairs: 因为 … 所以 … (because … so …), 虽然 … 但是 … (although … but …), 如果 … 就 … (if … then …). English uses only one of each pair, Chinese usually both.</p>
    <h3>Angry with someone</h3>
    <p>生气 <b>shēngqì</b> = to be angry. To say with whom, split it: 他生我的气 = he is angry with me.</p>
    <h3>A bit: 有点儿</h3>
    <p>有点儿 <b>yǒudiǎnr</b> before an adjective means “a bit”, usually for something unwelcome: 我有点儿紧张 = I am a bit nervous.</p>`, [
    L('Emotions', [
      ['难过', 'nánguò', 'sad'],
      ['生气', 'shēngqì', 'angry', 'to be angry', 'mad'],
      ['累', 'lèi', 'tired'],
      ['紧张', 'jǐnzhāng', 'nervous'],
      ['激动', 'jīdòng', 'excited'],
      ['担心', 'dānxīn', 'to worry', 'worried'],
      ['无聊', 'wúliáo', 'boring / bored', 'boring', 'bored'],
    ], [
      ['你|为什么|难过？', 'nǐ|wèishénme|nánguò', 'Why are you sad?', 'How come you are sad?'],
      ['下班|以后|我|很|累。', 'xiàbān|yǐhòu|wǒ|hěn|lèi', 'I am very tired after work.', 'I am tired after work.', 'After work I am very tired.', 'After work I am tired.'],
      ['他|生|我|的|气。', 'tā|shēng|wǒ|de|qì', 'He is angry with me.', 'He is mad at me.', 'He is angry at me.'],
      ['考试|以前|我|有点儿|紧张。', 'kǎoshì|yǐqián|wǒ|yǒudiǎnr|jǐnzhāng', 'I am a little nervous before the exam.', 'I am a bit nervous before the exam.', 'Before the exam I am a little nervous.', 'Before the exam I am a bit nervous.'],
      ['孩子们|很|激动。', 'háizimen|hěn|jīdòng', 'The children are very excited.', 'The children are excited.', 'The kids are very excited.', 'The kids are excited.'],
      ['这个|电影|很|无聊。', 'zhège|diànyǐng|hěn|wúliáo', 'This film is very boring.', 'This movie is very boring.', 'This film is boring.', 'This movie is boring.'],
    ]),
    L('Opinions', [
      ['认为', 'rènwéi', 'to think (believe)', 'to think', 'to believe'],
      ['同意', 'tóngyì', 'to agree'],
      ['看法', 'kànfǎ', 'opinion', 'view'],
      ['主意', 'zhúyi', 'idea'],
      ['也许', 'yěxǔ', 'maybe', 'perhaps'],
      ['对', 'duì', 'right (correct)', 'right', 'correct'],
    ], [
      ['我|觉得|这|是|个|好|主意。', 'wǒ|juéde|zhè|shì|ge|hǎo|zhúyi', 'I think this is a good idea.', 'I think that is a good idea.', 'I think it is a good idea.'],
      ['我|同意|你|的|看法。', 'wǒ|tóngyì|nǐ|de|kànfǎ', 'I agree with you.', 'I agree with your opinion.', 'I agree with your view.'],
      ['我|不|同意。', 'wǒ|bù|tóngyì', 'I do not agree.', 'I disagree.'],
      ['我|很|喜欢|这个|城市。', 'wǒ|hěn|xǐhuan|zhège|chéngshì', 'I really like this city.', 'I like this city very much.', 'I like this city a lot.', 'I like this city.'],
      ['你|认为|怎么样？', 'nǐ|rènwéi|zěnmeyàng', 'What do you think?', 'What is your opinion?'],
      ['也许|你|是|对|的。', 'yěxǔ|nǐ|shì|duì|de', 'Maybe you are right.', 'Perhaps you are right.'],
    ]),
    L('Reasons', [
      ['为什么', 'wèishénme', 'why'],
      ['因为', 'yīnwèi', 'because'],
      ['所以', 'suǒyǐ', 'so (therefore)', 'so', 'therefore'],
      ['如果', 'rúguǒ', 'if'],
      ['虽然', 'suīrán', 'although', 'even though'],
      ['但是', 'dànshì', 'but'],
    ], [
      ['你|为什么|学|中文？', 'nǐ|wèishénme|xué|Zhōngwén', 'Why are you learning Chinese?', 'Why do you learn Chinese?', 'Why do you study Chinese?', 'Why are you studying Chinese?'],
      ['因为|我|喜欢|中国|文化。', 'yīnwèi|wǒ|xǐhuan|Zhōngguó|wénhuà', 'Because I like Chinese culture.', 'Because I love Chinese culture.'],
      ['因为|我|生病|了，|所以|在|家|休息。', 'yīnwèi|wǒ|shēngbìng|le|suǒyǐ|zài|jiā|xiūxi', 'Because I am ill, I am resting at home.', 'I am ill, so I am resting at home.', 'I am sick, so I am resting at home.', 'Because I am sick, I am resting at home.'],
      ['如果|下雨，|我们|就|去|看|电影。', 'rúguǒ|xiàyǔ|wǒmen|jiù|qù|kàn|diànyǐng', 'If it rains, we will go to see a film.', 'If it rains, we will go to the cinema.', 'If it rains, we will go to the movies.', 'If it rains, we will see a movie.', 'If it rains, we will go and see a film.'],
      ['虽然|很|冷，|但是|我|想|去|散步。', 'suīrán|hěn|lěng|dànshì|wǒ|xiǎng|qù|sànbù', 'Although it is cold, I want to go for a walk.', 'Even though it is cold, I want to go for a walk.', 'Although it is very cold, I want to go for a walk.', 'Even though it is very cold, I want to go for a walk.'],
      ['太|晚|了，|所以|我|回家。', 'tài|wǎn|le|suǒyǐ|wǒ|huíjiā', 'It is too late, so I am going home.', 'It is late, so I am going home.', 'It is very late, so I am going home.', 'It is too late, so I go home.'],
    ]),
  ], { title: '无聊的电影', lines: [
    ['丽丽', '你觉得这个电影怎么样？', 'Nǐ juéde zhège diànyǐng zěnmeyàng?', 'What did you think of the film?'],
    ['大卫', '说实话，我觉得很无聊。', 'Shuō shíhuà, wǒ juéde hěn wúliáo.', 'To be honest, I thought it was very boring.'],
    ['丽丽', '我不同意！我觉得很有意思。', 'Wǒ bù tóngyì! Wǒ juéde hěn yǒu yìsi.', 'I do not agree! I thought it was very interesting.'],
    ['大卫', '也许吧，但是我下班以后太累了。', 'Yěxǔ ba, dànshì wǒ xiàbān yǐhòu tài lèi le.', 'Maybe, but I was too tired after work.'],
    ['丽丽', '所以你在电影院睡觉了！', 'Suǒyǐ nǐ zài diànyǐngyuàn shuìjiào le!', 'So that is why you slept in the cinema!'],
    ['大卫', '我没睡觉，我只是在想……', 'Wǒ méi shuìjiào, wǒ zhǐshì zài xiǎng……', 'I was not sleeping, I was just thinking…'],
  ], q: [['What does David think of the film?', ['It was boring', 'It was interesting', 'It was too short']], ['Why was David tired?', ['He had worked all day', 'He was ill', 'He had run a race']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>A 比 B + adjective</h3>
    <p>To compare, put 比 <b>bǐ</b> between the two things: 火车比汽车快 = the train is faster than the car. Do not add 很 here. For “even more”, use 更 <b>gèng</b>: 今天比昨天更冷.</p>
    <h3>The same</h3>
    <p>A 和 B 一样 + adjective = A is as … as B: 我和妹妹一样高 = my sister and I are the same height.</p>
    <h3>The most</h3>
    <p>最 <b>zuì</b> before an adjective or verb = the most: 最好 (the best), 最大 (the biggest), 最喜欢 (like best).</p>`, [
    L('Comparing', [
      ['比', 'bǐ', 'than (compared with)', 'than', 'compared with'],
      ['更', 'gèng', 'even more', 'more', 'even'],
      ['一样', 'yíyàng', 'the same', 'same'],
      ['长', 'cháng', 'long'],
      ['短', 'duǎn', 'short'],
      ['快', 'kuài', 'fast', 'quick'],
      ['慢', 'màn', 'slow'],
    ], [
      ['哥哥|比|我|大|三|岁。', 'gēge|bǐ|wǒ|dà|sān|suì', 'My older brother is three years older than me.', 'My brother is three years older than me.', 'My big brother is three years older than me.', 'My brother is three years older than I am.'],
      ['火车|比|汽车|快。', 'huǒchē|bǐ|qìchē|kuài', 'The train is faster than the car.', 'Trains are faster than cars.', 'The train is faster than a car.'],
      ['今天|比|昨天|更|冷。', 'jīntiān|bǐ|zuótiān|gèng|lěng', 'Today is even colder than yesterday.', 'Today is colder than yesterday.', 'It is even colder today than yesterday.', 'It is colder today than yesterday.'],
      ['我|和|妹妹|一样|高。', 'wǒ|hé|mèimei|yíyàng|gāo', 'My younger sister and I are the same height.', 'My sister and I are the same height.', 'I am as tall as my younger sister.', 'I am as tall as my sister.'],
      ['这|条|路|很|长。', 'zhè|tiáo|lù|hěn|cháng', 'This road is very long.', 'This road is long.'],
      ['公共汽车|太|慢|了。', 'gōnggòng qìchē|tài|màn|le', 'The bus is too slow.', 'Buses are too slow.'],
    ]),
    L('The most', [
      ['最', 'zuì', 'the most', 'most'],
      ['好看', 'hǎokàn', 'good-looking (nice to look at)', 'good-looking', 'pretty', 'nice-looking'],
      ['有意思', 'yǒu yìsi', 'interesting'],
      ['差', 'chà', 'bad (poor)', 'bad', 'poor'],
      ['城市', 'chéngshì', 'city'],
      ['季节', 'jìjié', 'season'],
    ], [
      ['这|是|城里|最|好|的|饭馆。', 'zhè|shì|chéng li|zuì|hǎo|de|fànguǎn', 'This is the best restaurant in town.', 'This is the best restaurant in the city.'],
      ['中国|最|大|的|城市|是|哪个？', 'Zhōngguó|zuì|dà|de|chéngshì|shì|nǎge', 'Which is the biggest city in China?', 'What is the biggest city in China?', 'Which is the largest city in China?', 'What is the largest city in China?'],
      ['春天|是|最|好看|的|季节。', 'chūntiān|shì|zuì|hǎokàn|de|jìjié', 'Spring is the most beautiful season.', 'Spring is the prettiest season.', 'Spring is the nicest season.', 'Spring is the loveliest season.'],
      ['这|本|书|比|那|本|更|有意思。', 'zhè|běn|shū|bǐ|nà|běn|gèng|yǒu yìsi', 'This book is more interesting than that one.', 'This book is even more interesting than that one.', 'This book is more interesting than that book.'],
      ['今天|网络|很|差。', 'jīntiān|wǎngluò|hěn|chà', 'The internet is very bad today.', 'The internet is bad today.', 'Today the internet is very bad.', 'The connection is very bad today.'],
      ['他|的|中文|最|好。', 'tā|de|Zhōngwén|zuì|hǎo', 'His Chinese is the best.', 'He speaks the best Chinese.', 'He has the best Chinese.'],
    ]),
    L('Describing places', [
      ['安静', 'ānjìng', 'quiet', 'calm', 'peaceful'],
      ['吵', 'chǎo', 'noisy', 'loud'],
      ['干净', 'gānjìng', 'clean'],
      ['脏', 'zāng', 'dirty'],
      ['现代', 'xiàndài', 'modern'],
      ['市中心', 'shìzhōngxīn', 'city centre', 'city center', 'centre', 'center', 'downtown'],
    ], [
      ['农村|比|城市|安静。', 'nóngcūn|bǐ|chéngshì|ānjìng', 'The countryside is quieter than the city.', 'The countryside is more peaceful than the city.', 'The village is quieter than the city.'],
      ['市中心|晚上|很|吵。', 'shìzhōngxīn|wǎnshang|hěn|chǎo', 'The city centre is very noisy at night.', 'The city center is very noisy at night.', 'The city centre is noisy at night.', 'The city center is noisy at night.', 'Downtown is very noisy at night.'],
      ['这儿|的|街道|很|干净。', 'zhèr|de|jiēdào|hěn|gānjìng', 'The streets here are very clean.', 'The streets here are clean.'],
      ['这|条|河|很|脏。', 'zhè|tiáo|hé|hěn|zāng', 'This river is very dirty.', 'This river is dirty.'],
      ['上海|很|现代。', 'Shànghǎi|hěn|xiàndài', 'Shanghai is very modern.', 'Shanghai is modern.'],
      ['我们|住|在|市中心|附近。', 'wǒmen|zhù|zài|shìzhōngxīn|fùjìn', 'We live near the city centre.', 'We live near the city center.', 'We live close to the city centre.', 'We live close to the city center.', 'We live near downtown.'],
    ]),
  ], { title: '北京还是成都？', lines: [
    ['小林', '你觉得住在北京好还是住在成都好？', 'Nǐ juéde zhù zài Běijīng hǎo háishi zhù zài Chéngdū hǎo?', 'Do you think it is better to live in Beijing or in Chengdu?'],
    ['小高', '北京比成都大，工作也更多。', 'Běijīng bǐ Chéngdū dà, gōngzuò yě gèng duō.', 'Beijing is bigger than Chengdu, and there is more work.'],
    ['小林', '但是成都比北京安静，菜也更好吃。', 'Dànshì Chéngdū bǐ Běijīng ānjìng, cài yě gèng hǎochī.', 'But Chengdu is quieter than Beijing, and the food is tastier.'],
    ['小高', '对，房子也更便宜。', 'Duì, fángzi yě gèng piányi.', 'True, and the housing is cheaper too.'],
    ['小林', '那成都是最好的选择！', 'Nà Chéngdū shì zuì hǎo de xuǎnzé!', 'Then Chengdu is the best choice!'],
    ['小高', '如果你喜欢吃辣的话……', 'Rúguǒ nǐ xǐhuan chī là dehuà……', 'If you like spicy food…'],
  ], q: [['What is Beijing better for?', ['Work', 'Peace and quiet', 'Cheap housing']], ['What does Xiao Lin choose?', ['Chengdu', 'Beijing', 'Shanghai']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Counting animals</h3>
    <p>Most animals are counted with 只 <b>zhī</b> (一只狗, 两只猫), but horses and cows often take 匹 <b>pǐ</b> and 头 <b>tóu</b>.</p>
    <h3>Should and don’t</h3>
    <p>应该 <b>yīnggāi</b> = should: 我们应该保护环境. 不要 <b>búyào</b> + verb = don’t: 不要乱扔垃圾 = don’t litter.</p>
    <h3>In, on, behind</h3>
    <p>Place words follow the noun: 森林里 (in the forest), 山上 (on the mountain), 房子后面 (behind the house).</p>`, [
    L('Animals', [
      ['狗', 'gǒu', 'dog'],
      ['猫', 'māo', 'cat'],
      ['马', 'mǎ', 'horse'],
      ['牛', 'niú', 'cow (cattle)', 'cow', 'cattle', 'ox'],
      ['鸟', 'niǎo', 'bird'],
      ['动物', 'dòngwù', 'animal'],
      ['羊', 'yáng', 'sheep / goat', 'sheep', 'goat'],
    ], [
      ['我们|家|有|一|只|狗|和|两|只|猫。', 'wǒmen|jiā|yǒu|yì|zhī|gǒu|hé|liǎng|zhī|māo', 'We have a dog and two cats.', 'We have one dog and two cats.', 'Our family has a dog and two cats.'],
      ['爷爷|养|马|和|牛。', 'yéye|yǎng|mǎ|hé|niú', 'Grandpa keeps horses and cows.', 'Grandfather keeps horses and cows.', 'Grandpa has horses and cows.', 'Grandfather has horses and cows.', 'Grandpa raises horses and cows.'],
      ['早上|鸟|在|唱歌。', 'zǎoshang|niǎo|zài|chànggē', 'In the morning the birds are singing.', 'The birds are singing in the morning.', 'Birds sing in the morning.', 'The birds sing in the morning.'],
      ['你|最|喜欢|什么|动物？', 'nǐ|zuì|xǐhuan|shénme|dòngwù', 'What is your favourite animal?', 'What is your favorite animal?', 'Which animal do you like best?', 'What animal do you like most?'],
      ['羊|在|山|上。', 'yáng|zài|shān|shàng', 'The sheep are on the mountain.', 'The sheep are on the hill.', 'The sheep is on the mountain.', 'The goats are on the mountain.'],
      ['狗|在|门口|睡觉。', 'gǒu|zài|ménkǒu|shuìjiào', 'The dog is sleeping at the door.', 'The dog is sleeping by the door.', 'The dog sleeps at the door.'],
    ]),
    L('Landscapes', [
      ['森林', 'sēnlín', 'forest', 'woods'],
      ['河', 'hé', 'river'],
      ['湖', 'hú', 'lake'],
      ['农村', 'nóngcūn', 'countryside', 'the countryside', 'village', 'rural area'],
      ['草地', 'cǎodì', 'meadow (grass)', 'meadow', 'grass', 'field', 'lawn'],
      ['树', 'shù', 'tree'],
      ['风景', 'fēngjǐng', 'scenery', 'landscape', 'view'],
    ], [
      ['我们|在|森林|里|散步。', 'wǒmen|zài|sēnlín|li|sànbù', 'We are walking in the forest.', 'We walk in the forest.', 'We are walking in the woods.', 'We walk in the woods.', 'We take a walk in the forest.'],
      ['长江|是|一|条|很|长|的|河。', 'Chángjiāng|shì|yì|tiáo|hěn|cháng|de|hé', 'The Yangtze is a very long river.', 'The Yangtze is a long river.', 'The Yangtze River is a very long river.'],
      ['夏天|我们|在|湖|里|游泳。', 'xiàtiān|wǒmen|zài|hú|li|yóuyǒng', 'In summer we swim in the lake.', 'We swim in the lake in summer.', 'In the summer we swim in the lake.'],
      ['我|奶奶|住|在|农村。', 'wǒ|nǎinai|zhù|zài|nóngcūn', 'My grandmother lives in the countryside.', 'My grandma lives in the countryside.', 'My grandmother lives in the country.', 'My grandma lives in the country.', 'My grandmother lives in a village.'],
      ['房子|后面|有|一|大|片|草地。', 'fángzi|hòumiàn|yǒu|yí|dà|piàn|cǎodì', 'Behind the house there is a big meadow.', 'There is a big meadow behind the house.', 'There is a big field behind the house.', 'Behind the house there is a big field.'],
      ['这儿|的|风景|很|美。', 'zhèr|de|fēngjǐng|hěn|měi', 'The scenery here is very beautiful.', 'The scenery here is beautiful.', 'The view here is very beautiful.', 'The view here is beautiful.'],
    ]),
    L('The environment', [
      ['自然', 'zìrán', 'nature'],
      ['空气', 'kōngqì', 'air'],
      ['垃圾', 'lājī', 'rubbish', 'trash', 'garbage', 'litter'],
      ['回收', 'huíshōu', 'to recycle', 'recycling'],
      ['污染', 'wūrǎn', 'pollution', 'to pollute'],
      ['保护', 'bǎohù', 'to protect'],
      ['环境', 'huánjìng', 'environment'],
    ], [
      ['我们|应该|保护|环境。', 'wǒmen|yīnggāi|bǎohù|huánjìng', 'We should protect the environment.', 'We ought to protect the environment.'],
      ['城市|的|空气|不|好。', 'chéngshì|de|kōngqì|bù|hǎo', 'The air in the city is not good.', 'The city air is not good.', 'The air in the city is bad.'],
      ['不要|乱|扔|垃圾。', 'búyào|luàn|rēng|lājī', 'Do not litter.', 'Do not throw rubbish around.', 'Do not throw trash around.', 'Do not throw garbage around.', 'Do not drop litter.'],
      ['我们|回收|纸|和|玻璃。', 'wǒmen|huíshōu|zhǐ|hé|bōli', 'We recycle paper and glass.', 'We are recycling paper and glass.'],
      ['污染|是|一个|大|问题。', 'wūrǎn|shì|yí ge|dà|wèntí', 'Pollution is a big problem.', 'Pollution is a major problem.', 'Pollution is a large problem.'],
      ['我|喜欢|大|自然。', 'wǒ|xǐhuan|dà|zìrán', 'I love nature.', 'I like nature.'],
    ]),
  ], { title: '去农村过周末', lines: [
    ['小东', '这个周末我们去农村看奶奶。', 'Zhège zhōumò wǒmen qù nóngcūn kàn nǎinai.', 'This weekend we are going to the countryside to see grandma.'],
    ['小雨', '太好了！奶奶还养牛吗？', 'Tài hǎo le! Nǎinai hái yǎng niú ma?', 'Great! Does grandma still keep cows?'],
    ['小东', '养两头牛、一匹马，还有很多猫。', 'Yǎng liǎng tóu niú, yì pǐ mǎ, hái yǒu hěn duō māo.', 'She keeps two cows, a horse, and lots of cats.'],
    ['小雨', '我们可以在森林里散步，走到湖边。', 'Wǒmen kěyǐ zài sēnlín li sànbù, zǒu dào hú biān.', 'We can walk in the forest down to the lake.'],
    ['小东', '对，那儿的空气比城市好多了。', 'Duì, nàr de kōngqì bǐ chéngshì hǎo duō le.', 'Yes, the air there is much better than in the city.'],
    ['小雨', '希望不要下雨！', 'Xīwàng búyào xiàyǔ!', 'I hope it does not rain!'],
  ], q: [['Where are they going?', ['To grandma\'s in the countryside', 'To the sea', 'To a hotel in the city']], ['What does grandma keep?', ['Two cows, a horse and cats', 'Only a dog', 'Sheep and birds']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>To someone: 给</h3>
    <p>给 <b>gěi</b> + person comes before the verb: 给我打电话 = call me; 我给你发了短信 = I sent you a text.</p>
    <h3>Out of: 没 … 了</h3>
    <p>没 + noun + 了 means something has run out: 手机没电了 = the phone is out of battery; 没钱了 = out of money.</p>
    <h3>When: 的时候</h3>
    <p>… 的时候 <b>de shíhou</b> = when / while: 吃早饭的时候看报纸 = read the paper while having breakfast.</p>`, [
    L('The phone', [
      ['打电话', 'dǎ diànhuà', 'to make a phone call', 'to call', 'to phone', 'to ring'],
      ['短信', 'duǎnxìn', 'text message', 'text', 'message', 'SMS'],
      ['号码', 'hàomǎ', 'number'],
      ['充电器', 'chōngdiànqì', 'charger'],
      ['电', 'diàn', 'electricity (power)', 'electricity', 'power', 'battery'],
      ['微信', 'Wēixìn', 'WeChat'],
    ], [
      ['晚上|给|我|打电话。', 'wǎnshang|gěi|wǒ|dǎ diànhuà', 'Call me in the evening.', 'Call me tonight.', 'Call me this evening.', 'Phone me in the evening.', 'Give me a call in the evening.'],
      ['我|给|你|发|了|短信。', 'wǒ|gěi|nǐ|fā|le|duǎnxìn', 'I sent you a text.', 'I sent you a message.', 'I sent you a text message.', 'I have sent you a text.'],
      ['你的|电话|号码|是|多少？', 'nǐ de|diànhuà|hàomǎ|shì|duōshao', 'What is your phone number?', 'What is your telephone number?'],
      ['我的|手机|没|电|了。', 'wǒ de|shǒujī|méi|diàn|le', 'My phone is out of battery.', 'My phone is dead.', 'My phone battery is dead.', 'My phone has run out of battery.', 'My phone battery is flat.'],
      ['你|有|充电器|吗？', 'nǐ|yǒu|chōngdiànqì|ma', 'Do you have a charger?', 'Have you got a charger?'],
      ['你|有|微信|吗？', 'nǐ|yǒu|Wēixìn|ma', 'Do you have WeChat?', 'Are you on WeChat?', 'Have you got WeChat?'],
    ]),
    L('The internet', [
      ['上网', 'shàngwǎng', 'to go online', 'to use the internet', 'to surf the internet'],
      ['网络', 'wǎngluò', 'internet (network)', 'internet', 'network'],
      ['密码', 'mìmǎ', 'password'],
      ['电子邮件', 'diànzǐ yóujiàn', 'email', 'e-mail'],
      ['网站', 'wǎngzhàn', 'website', 'site'],
      ['下载', 'xiàzài', 'to download'],
    ], [
      ['网络|密码|是|什么？', 'wǎngluò|mìmǎ|shì|shénme', 'What is the internet password?', 'What is the password for the internet?', 'What is the network password?'],
      ['请|给|我|发|电子邮件。', 'qǐng|gěi|wǒ|fā|diànzǐ yóujiàn', 'Please send me an email.', 'Please email me.', 'Please send me an e-mail.'],
      ['我|在|网站|上|买|票。', 'wǒ|zài|wǎngzhàn|shang|mǎi|piào', 'I buy tickets on the website.', 'I buy tickets through the website.', 'I buy tickets via the website.'],
      ['你|可以|下载|这个|软件。', 'nǐ|kěyǐ|xiàzài|zhège|ruǎnjiàn', 'You can download this app.', 'You can download this software.', 'You can download this program.'],
      ['这儿|不|能|上网。', 'zhèr|bù|néng|shàngwǎng', 'You cannot go online here.', 'There is no internet here.', 'You cannot use the internet here.'],
      ['我|忘|了|密码。', 'wǒ|wàng|le|mìmǎ', 'I forgot the password.', 'I forgot my password.', 'I have forgotten the password.', 'I have forgotten my password.'],
    ]),
    L('The news', [
      ['新闻', 'xīnwén', 'news'],
      ['报纸', 'bàozhǐ', 'newspaper'],
      ['电视', 'diànshì', 'television', 'TV'],
      ['文章', 'wénzhāng', 'article'],
      ['节目', 'jiémù', 'programme (show)', 'programme', 'program', 'show'],
      ['记者', 'jìzhě', 'journalist', 'reporter'],
    ], [
      ['我|每天|晚上|看|新闻。', 'wǒ|měitiān|wǎnshang|kàn|xīnwén', 'I watch the news every evening.', 'I watch the news every night.', 'Every evening I watch the news.'],
      ['爸爸|吃|早饭|的|时候|看|报纸。', 'bàba|chī|zǎofàn|de|shíhou|kàn|bàozhǐ', 'Dad reads the newspaper at breakfast.', 'Dad reads the newspaper while eating breakfast.', 'Dad reads the paper at breakfast.', 'My dad reads the newspaper at breakfast.'],
      ['今天|电视|上|有|什么？', 'jīntiān|diànshì|shang|yǒu|shénme', 'What is on TV today?', 'What is on television today?'],
      ['我|看|了|一|篇|很|有意思|的|文章。', 'wǒ|kàn|le|yì|piān|hěn|yǒu yìsi|de|wénzhāng', 'I read a very interesting article.', 'I read an interesting article.', 'I have read a very interesting article.'],
      ['这个|节目|很|好笑。', 'zhège|jiémù|hěn|hǎoxiào', 'This show is very funny.', 'This programme is very funny.', 'This program is very funny.', 'This show is funny.'],
      ['她|姐姐|是|记者。', 'tā|jiějie|shì|jìzhě', 'Her older sister is a journalist.', 'Her sister is a journalist.', 'Her older sister is a reporter.', 'Her sister is a reporter.', 'Her big sister is a journalist.'],
    ]),
  ], { title: '没有网络', lines: [
    ['莉莉', '爸爸，没有网络了！', 'Bàba, méiyǒu wǎngluò le!', 'Dad, the internet is down!'],
    ['爸爸', '我知道。师傅明天来修。', 'Wǒ zhīdào. Shīfu míngtiān lái xiū.', 'I know. The repairman is coming tomorrow to fix it.'],
    ['莉莉', '明天？那我今天晚上做什么？', 'Míngtiān? Nà wǒ jīntiān wǎnshang zuò shénme?', 'Tomorrow? Then what do I do tonight?'],
    ['爸爸', '你可以看报纸，或者看书。', 'Nǐ kěyǐ kàn bàozhǐ, huòzhě kàn shū.', 'You can read the newspaper, or a book.'],
    ['莉莉', '报纸？那是纸做的网络！', 'Bàozhǐ? Nà shì zhǐ zuò de wǎngluò!', 'A newspaper? That is the internet made of paper!'],
    ['爸爸', '对。而且它永远不会没电。', 'Duì. Érqiě tā yǒngyuǎn bú huì méi diàn.', 'Right. And its battery never runs out.'],
  ], q: [['What is the problem?', ['There is no internet', 'The phone is lost', 'The TV is broken']], ['When is the repairman coming?', ['Tomorrow', 'Tonight', 'Next week']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Telling details of the past: 是 … 的</h3>
    <p>To stress when, where or how something happened, wrap it in 是 … 的: 我是在农村长大的 = I grew up in the countryside; 婚礼是在六月举行的 = the wedding was in June.</p>
    <h3>When I was little</h3>
    <p>小时候 <b>xiǎo shíhou</b> = in childhood, when I was little: 我小时候喜欢踢足球.</p>
    <h3>Not any more: 不 … 了</h3>
    <p>不 + verb + 了 means you no longer do something: 我现在不抽了 = I do not smoke any more. 以前 <b>yǐqián</b> = before, in the past.</p>`, [
    L('Childhood', [
      ['童年', 'tóngnián', 'childhood'],
      ['出生', 'chūshēng', 'to be born', 'born'],
      ['长大', 'zhǎngdà', 'to grow up'],
      ['小学', 'xiǎoxué', 'primary school', 'elementary school'],
      ['玩具', 'wánjù', 'toy'],
      ['记得', 'jìde', 'to remember'],
    ], [
      ['我|出生|在|成都。', 'wǒ|chūshēng|zài|Chéngdū', 'I was born in Chengdu.'],
      ['我|是|在|农村|长大|的。', 'wǒ|shì|zài|nóngcūn|zhǎngdà|de', 'I grew up in the countryside.', 'I grew up in the country.', 'I grew up in a village.'],
      ['我|小|时候|喜欢|踢足球。', 'wǒ|xiǎo|shíhou|xǐhuan|tī zúqiú', 'When I was little, I liked playing football.', 'When I was little, I liked to play football.', 'When I was small, I liked playing football.', 'When I was a child, I liked playing football.', 'When I was little, I liked playing soccer.'],
      ['你|还|记得|我们|的|小学|吗？', 'nǐ|hái|jìde|wǒmen|de|xiǎoxué|ma', 'Do you still remember our primary school?', 'Do you remember our primary school?', 'Do you still remember our elementary school?', 'Do you remember our elementary school?'],
      ['我|小|时候|有|很|多|玩具。', 'wǒ|xiǎo|shíhou|yǒu|hěn|duō|wánjù', 'When I was little, I had a lot of toys.', 'When I was little, I had many toys.', 'When I was small, I had a lot of toys.', 'When I was a child, I had a lot of toys.', 'I had a lot of toys when I was little.'],
      ['我的|童年|很|快乐。', 'wǒ de|tóngnián|hěn|kuàilè', 'My childhood was very happy.', 'My childhood was happy.'],
    ]),
    L('Big events', [
      ['婚礼', 'hūnlǐ', 'wedding'],
      ['结婚', 'jiéhūn', 'to get married', 'to marry'],
      ['搬家', 'bānjiā', 'to move house', 'to move'],
      ['毕业', 'bìyè', 'to graduate'],
      ['生日', 'shēngrì', 'birthday'],
      ['出国', 'chūguó', 'to go abroad'],
    ], [
      ['她|去年|结婚|了。', 'tā|qùnián|jiéhūn|le', 'She got married last year.', 'She married last year.', 'Last year she got married.'],
      ['他|跟|安娜|结婚|了。', 'tā|gēn|Ānnà|jiéhūn|le', 'He married Anna.', 'He got married to Anna.'],
      ['婚礼|是|在|六月|举行|的。', 'hūnlǐ|shì|zài|liùyuè|jǔxíng|de', 'The wedding was held in June.', 'The wedding was in June.', 'The wedding took place in June.'],
      ['我们|搬|到|北京|了。', 'wǒmen|bān|dào|Běijīng|le', 'We moved to Beijing.', 'We have moved to Beijing.'],
      ['他|去年|夏天|大学|毕业|了。', 'tā|qùnián|xiàtiān|dàxué|bìyè|le', 'He graduated from university last summer.', 'He graduated last summer.', 'He graduated from college last summer.', 'Last summer he graduated from university.'],
      ['明天|是|我|的|生日。', 'míngtiān|shì|wǒ|de|shēngrì', 'Tomorrow is my birthday.', 'It is my birthday tomorrow.'],
    ]),
    L('Then and now', [
      ['以前', 'yǐqián', 'before (in the past)', 'before', 'in the past', 'used to', 'previously'],
      ['变化', 'biànhuà', 'change', 'to change'],
      ['生活', 'shēnghuó', 'life'],
      ['回忆', 'huíyì', 'memory', 'to recall'],
      ['过去', 'guòqù', 'the past', 'past'],
      ['以后', 'yǐhòu', 'after (later)', 'after', 'later', 'afterwards'],
    ], [
      ['我|以前|抽烟，|现在|不|抽|了。', 'wǒ|yǐqián|chōuyān|xiànzài|bù|chōu|le', 'I used to smoke, but now I do not smoke any more.', 'I used to smoke, but I do not any more.', 'I used to smoke, but not any more.', 'I used to smoke, but now I do not.', 'I used to smoke, but now I do not smoke anymore.'],
      ['这个|城市|变化|很|大。', 'zhège|chéngshì|biànhuà|hěn|dà', 'This city has changed a lot.', 'The city has changed a lot.', 'This city has changed a great deal.'],
      ['以前|的|生活|比|现在|难。', 'yǐqián|de|shēnghuó|bǐ|xiànzài|nán', 'Life in the past was harder than now.', 'Life used to be harder than now.', 'Life was harder in the past than it is now.', 'Life in the past was harder than it is now.'],
      ['这|是|一个|美好|的|回忆。', 'zhè|shì|yí ge|měihǎo|de|huíyì', 'This is a beautiful memory.', 'This is a nice memory.', 'That is a beautiful memory.', 'That is a nice memory.'],
      ['十|年|前|我|住|在|德国。', 'shí|nián|qián|wǒ|zhù|zài|Déguó', 'Ten years ago I lived in Germany.', 'I lived in Germany ten years ago.'],
      ['我|不|常|想|过去|的|事。', 'wǒ|bù|cháng|xiǎng|guòqù|de|shì', 'I do not often think about the past.', 'I do not think about the past often.', 'I rarely think about the past.'],
    ]),
  ], { title: '一张老照片', lines: [
    ['孙女', '爷爷，照片上的人是谁？', 'Yéye, zhàopiàn shang de rén shì shéi?', 'Grandpa, who is the person in the photo?'],
    ['爷爷', '是我。那时候我十岁。', 'Shì wǒ. Nà shíhou wǒ shí suì.', 'It is me. I was ten at the time.'],
    ['孙女', '你是在哪儿长大的？', 'Nǐ shì zài nǎr zhǎngdà de?', 'Where did you grow up?'],
    ['爷爷', '在四川的农村。我们家没有电视，也没有电话。', 'Zài Sìchuān de nóngcūn. Wǒmen jiā méiyǒu diànshì, yě méiyǒu diànhuà.', 'In the countryside in Sichuan. Our family had no television and no phone.'],
    ['孙女', '那晚上你们做什么？', 'Nà wǎnshang nǐmen zuò shénme?', 'So what did you do in the evenings?'],
    ['爷爷', '聊天、唱歌、听收音机。以前的生活比现在难，但是很快乐。', 'Liáotiān, chànggē, tīng shōuyīnjī. Yǐqián de shēnghuó bǐ xiànzài nán, dànshì hěn kuàilè.', 'We chatted, sang and listened to the radio. Life was harder than now, but happy.'],
  ], q: [['Where did grandpa grow up?', ['In the countryside in Sichuan', 'In Beijing', 'In Germany']], ['What did his family not have?', ['A television and a phone', 'A radio', 'A house']]] }),
);

Object.assign(C.gloss, {
  '一个': 'one / a (with measure word 个)', '一天': 'one day / a day', '一起': 'together', '上海': 'Shanghai', '下车': 'to get off (a vehicle)',
  '不要': 'do not (command)', '丢': 'to lose', '严格': 'strict', '举行': 'to hold (an event)', '乱': 'messily / at random — 乱扔 = to litter',
  '事': 'thing / matter', '从': 'from', '你的': 'your', '先': 'first', '六月': 'June', '养': 'to keep / raise (animals)', '前': 'ago / before / front',
  '发': 'to send', '后面': 'behind', '和': 'and / with', '回家': 'to go home', '城里': 'in town', '多': 'many / much / more', '好笑': 'funny',
  '姓': 'surname / to be surnamed', '安娜': 'Anna (name)', '小心': 'careful', '就': 'then (in 如果…就)', '常': 'often', '年': 'year',
  '应该': 'should', '德国': 'Germany', '忘': 'to forget', '快乐': 'happy', '成都': 'Chengdu', '我的': 'my', '扔': 'to throw',
  '把': '(moves the object before the verb); measure word for things with a handle', '抽': 'to smoke (a cigarette)', '搬': 'to move (house)',
  '文化': 'culture', '旁边': 'next to / beside', '时候': 'time — 小时候 = in childhood; …的时候 = when', '星期': 'week', '有点儿': 'a bit',
  '来': 'to come', '次': 'time(s) (how often)', '气': 'anger — 生…的气 = be angry with', '汤': 'soup', '汽车': 'car', '没': 'not (have) / no',
  '洗手': 'to wash your hands', '游泳': 'to swim', '片': '(measure word for areas)', '王': 'Wang (a surname)', '玻璃': 'glass (material)',
  '瓶': 'bottle', '生': 'to give rise to — 生…的气 = be angry with', '用': 'to use', '电话': 'telephone', '看到': 'to see', '等': 'to wait',
  '篇': '(measure word for articles)', '纸': 'paper', '网上': 'online', '美好': 'beautiful / happy', '考试': 'exam', '能': 'can / be able to',
  '蛋糕': 'cake', '街道': 'street', '跟': 'with', '路': 'road', '身体': 'body / health', '软件': 'software / app', '这个': 'this',
  '这些': 'these', '那': 'that', '那个': 'that', '长江': 'the Yangtze River', '门口': 'doorway / entrance', '问题': 'problem / question',
  '附近': 'nearby / near', '难': 'difficult / hard', '对': 'right / correct; to, for (对…好 = good for)',
});

C.sources.push('Chinese Testing International: HSK levels 2–3 vocabulary and grammar scope');
})();
