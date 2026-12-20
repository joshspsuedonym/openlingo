// OpenLingo: Chinese course, part 4 (CEFR B1, about HSK 3–4). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as zh.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.zh;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>Describing with 的</h3>
    <p>In Chinese the description always comes before the noun, joined by <b>的</b>: <b>离市中心不远的房子</b> = a house (that is) not far from the centre. <b>我住的小区</b> = the neighbourhood I live in.</p>
    <h3>More and more: 越来越</h3>
    <p><b>越来越</b> + adjective = more and more: <b>房租越来越贵了。</b> With two clauses, <b>越……越……</b> = the more … the more: <b>人越多越好</b>.</p>
    <h3>For three days now</h3>
    <p>A length of time goes after <b>已经</b> and before the verb when something has <i>not</i> happened: <b>暖气已经三天不热了。</b></p>`, [
    L('Renting', [
      ['租', 'zū', 'to rent', 'to let', 'to hire'],
      ['房租', 'fángzū', 'rent'],
      ['房东', 'fángdōng', 'landlord'],
      ['合同', 'hétong', 'contract', 'agreement'],
      ['押金', 'yājīn', 'deposit'],
      ['家具', 'jiājù', 'furniture'],
    ], [
      ['我们|在|找|离|市中心|不远|的|房子。', 'wǒmen|zài|zhǎo|lí|shì zhōngxīn|bù yuǎn|de|fángzi', 'We are looking for a house not far from the city centre.', 'We are looking for a house not far from the city center.', 'We are looking for a flat not far from the city centre.', 'We are looking for an apartment not far from the city center.'],
      ['房租|一个月|多少|钱？', 'fángzū|yí ge yuè|duōshao|qián', 'How much is the rent per month?', 'How much is the rent a month?', 'How much is the monthly rent?'],
      ['房东|要|两个月|的|押金。', 'fángdōng|yào|liǎng ge yuè|de|yājīn', 'The landlord wants a two-month deposit.', 'The landlord wants two months of deposit.', 'The landlord wants a deposit of two months.'],
      ['签|合同|以前，|一定要|仔细|看。', 'qiān|hétong|yǐqián|yídìng yào|zǐxì|kàn', 'Before signing the contract, be sure to read it carefully.', 'Before you sign the contract, you must read it carefully.', 'Before signing the contract, you must read it carefully.'],
      ['这个|房子|带|家具。', 'zhège|fángzi|dài|jiājù', 'This house comes with furniture.', 'This house is furnished.', 'This flat is furnished.', 'This apartment is furnished.'],
      ['我们|租了|一年。', 'wǒmen|zūle|yì nián', 'We rented it for a year.', 'We rented it for one year.', 'We rented for a year.'],
    ]),
    L('Problems at home', [
      ['漏水', 'lòushuǐ', 'to leak (water)', 'to leak', 'to drip'],
      ['暖气', 'nuǎnqì', 'heating'],
      ['停电', 'tíngdiàn', 'power cut', 'power outage', 'blackout'],
      ['水龙头', 'shuǐlóngtóu', 'tap', 'faucet'],
      ['邻居', 'línjū', 'neighbour', 'neighbor'],
      ['噪音', 'zàoyīn', 'noise'],
    ], [
      ['厨房|的|水龙头|漏水|了。', 'chúfáng|de|shuǐlóngtóu|lòushuǐ|le', 'The kitchen tap is leaking.', 'The tap in the kitchen is leaking.', 'The kitchen faucet is leaking.', 'The faucet in the kitchen is leaking.'],
      ['暖气|已经|三天|不|热|了。', 'nuǎnqì|yǐjīng|sān tiān|bú|rè|le', 'The heating has not been warm for three days.', 'The heating has not worked for three days.', 'The heating has not been working for three days.'],
      ['昨天|晚上|停电|了。', 'zuótiān|wǎnshang|tíngdiàn|le', 'There was a power cut last night.', 'Last night there was a power cut.', 'The power went out last night.'],
      ['楼上|的|邻居|太|吵|了。', 'lóushàng|de|línjū|tài|chǎo|le', 'The upstairs neighbours are too noisy.', 'The upstairs neighbors are too noisy.', 'The neighbours upstairs are too noisy.', 'The neighbors upstairs are too noisy.'],
      ['这里|的|噪音|让|我|睡不着。', 'zhèlǐ|de|zàoyīn|ràng|wǒ|shuì bu zháo', 'The noise here keeps me from sleeping.', 'The noise here stops me from sleeping.', 'The noise here means I cannot sleep.', 'The noise here keeps me awake.'],
      ['你|能|找|人|来|修|一下|吗？', 'nǐ|néng|zhǎo|rén|lái|xiū|yíxià|ma', 'Can you find someone to come and fix it?', 'Could you find someone to come and fix it?', 'Can you get someone to come and fix it?', 'Could you get someone to come and fix it?'],
    ]),
    L('Moving', [
      ['箱子', 'xiāngzi', 'box', 'case', 'suitcase'],
      ['收拾', 'shōushi', 'to pack (tidy up)', 'to pack', 'to tidy up', 'to tidy'],
      ['小区', 'xiǎoqū', 'neighbourhood (housing estate)', 'neighbourhood', 'neighborhood', 'housing estate', 'residential area'],
      ['宽敞', 'kuānchang', 'spacious', 'roomy'],
      ['帮忙', 'bāngmáng', 'to help (lend a hand)', 'to help', 'to lend a hand'],
      ['越来越', 'yuè lái yuè', 'more and more'],
    ], [
      ['我|还|没|收拾|好|箱子。', 'wǒ|hái|méi|shōushi|hǎo|xiāngzi', 'I have not finished packing the boxes yet.', 'I have not packed the boxes yet.', 'I still have not packed the boxes.'],
      ['新|房子|很|宽敞，|但是|家具|很|旧。', 'xīn|fángzi|hěn|kuānchang|dànshì|jiājù|hěn|jiù', 'The new house is spacious, but the furniture is old.', 'The new flat is spacious, but the furniture is old.', 'The new apartment is spacious, but the furniture is old.'],
      ['这个|小区|很|安静，|树|也|很|多。', 'zhège|xiǎoqū|hěn|ānjìng|shù|yě|hěn|duō', 'This neighbourhood is quiet and there are lots of trees.', 'This neighborhood is quiet and there are lots of trees.', 'This neighbourhood is quiet and there are many trees.', 'This neighborhood is quiet and there are many trees.', 'This neighbourhood is quiet and has lots of trees.', 'This neighborhood is quiet and has lots of trees.'],
      ['朋友|开车|来|帮忙|搬家。', 'péngyou|kāichē|lái|bāngmáng|bānjiā', 'A friend drove over to help with the move.', 'My friend drove over to help us move.', 'A friend drove over to help us move.', 'Friends drove over to help with the move.'],
      ['房租|越来越|贵|了。', 'fángzū|yuè lái yuè|guì|le', 'Rent is getting more and more expensive.', 'The rent is getting more and more expensive.', 'Rents are getting more and more expensive.'],
    ]),
  ], { title: '新邻居', lines: [
    ['王丽', '你好，我是新搬来的，住在三楼。', 'Nǐ hǎo, wǒ shì xīn bān lái de, zhù zài sān lóu.', 'Hello, I have just moved in, I live on the third floor.'],
    ['张强', '欢迎！你觉得这个楼怎么样？', 'Huānyíng! Nǐ juéde zhège lóu zěnmeyàng?', 'Welcome! What do you think of this building?'],
    ['王丽', '房子很宽敞，但是洗手间的水龙头漏水。', 'Fángzi hěn kuānchang, dànshì xǐshǒujiān de shuǐlóngtóu lòushuǐ.', 'The flat is spacious, but the bathroom tap is leaking.'],
    ['张强', '你给房东打电话吧，他很快就会找师傅来。', 'Nǐ gěi fángdōng dǎ diànhuà ba, tā hěn kuài jiù huì zhǎo shīfu lái.', 'Call the landlord, he will get a repairman over quickly.'],
    ['王丽', '谢谢。还有，不好意思，晚上打鼓的是你吗？', 'Xièxie. Háiyǒu, bù hǎoyìsi, wǎnshang dǎ gǔ de shì nǐ ma?', 'Thank you. Also, sorry, is it you who plays the drums in the evening?'],
    ['张强', '啊……是我。以后我只打到八点，我保证。', 'À…… shì wǒ. Yǐhòu wǒ zhǐ dǎ dào bā diǎn, wǒ bǎozhèng.', 'Oh… it is me. From now on I will only play until eight, I promise.'],
  ], q: [['What is wrong in Wang Li\'s flat?', ['The bathroom tap is leaking', 'The heating does not work', 'There is no electricity']], ['What does Zhang Qiang promise?', ['To play only until eight', 'To fix the tap', 'To move out']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>If …, then …: 要是……就……</h3>
    <p><b>要是</b> (or <b>如果</b>) starts the condition and <b>就</b> starts the result: <b>要是你不复习，就会不及格。</b> <b>只要……就……</b> = as long as … then …</p>
    <h3>How well: 得</h3>
    <p>To say how well something is done, put <b>得</b> after the verb: <b>说得很流利</b> (speaks very fluently), <b>进步得很快</b> (progresses fast).</p>
    <h3>Don’t: 别</h3>
    <p><b>别</b> + verb = don’t: <b>别怕</b> (don’t be afraid), <b>别担心</b> (don’t worry).</p>`, [
    L('Studying', [
      ['考试', 'kǎoshì', 'exam', 'test'],
      ['通过', 'tōngguò', 'to pass (an exam)', 'to pass', 'through'],
      ['不及格', 'bù jígé', 'to fail (an exam)', 'to fail'],
      ['成绩', 'chéngjì', 'grades (results)', 'grades', 'results', 'marks', 'grade'],
      ['科目', 'kēmù', 'subject'],
      ['截止日期', 'jiézhǐ rìqī', 'deadline'],
    ], [
      ['明天|我|有|历史|考试。', 'míngtiān|wǒ|yǒu|lìshǐ|kǎoshì', 'Tomorrow I have a history exam.', 'I have a history exam tomorrow.', 'Tomorrow I have a history test.'],
      ['我|六月|通过了|所有|的|考试。', 'wǒ|liù yuè|tōngguòle|suǒyǒu|de|kǎoshì', 'I passed all my exams in June.', 'In June I passed all my exams.', 'I passed all the exams in June.'],
      ['要是|你|不|复习，|就|会|不及格。', 'yàoshi|nǐ|bú|fùxí|jiù|huì|bù jígé', 'If you do not revise, you will fail.', 'If you do not review, you will fail.', 'If you do not study, you will fail.'],
      ['他|的|成绩|是|班上|最|好|的。', 'tā|de|chéngjì|shì|bān shang|zuì|hǎo|de', 'His grades are the best in the class.', 'His results are the best in the class.', 'His marks are the best in the class.'],
      ['你|最|喜欢|什么|科目？', 'nǐ|zuì|xǐhuan|shénme|kēmù', 'What is your favourite subject?', 'What is your favorite subject?', 'Which subject do you like best?', 'What subject do you like best?'],
      ['申请|的|截止日期|是|下个星期五。', 'shēnqǐng|de|jiézhǐ rìqī|shì|xià ge xīngqīwǔ', 'The deadline for applications is next Friday.', 'The application deadline is next Friday.', 'The deadline for applying is next Friday.'],
    ]),
    L('Courses', [
      ['报名', 'bàomíng', 'to sign up (enrol)', 'to sign up', 'to enrol', 'to enroll', 'to register'],
      ['课程', 'kèchéng', 'course'],
      ['讲座', 'jiǎngzuò', 'lecture', 'talk'],
      ['作业', 'zuòyè', 'homework'],
      ['免费', 'miǎnfèi', 'free (of charge)', 'free'],
      ['进步', 'jìnbù', 'progress (to improve)', 'progress', 'to improve', 'to make progress'],
    ], [
      ['我|报名|参加了|编程|课程。', 'wǒ|bàomíng|cānjiāle|biānchéng|kèchéng', 'I signed up for a programming course.', 'I enrolled in a programming course.', 'I signed up for a coding course.'],
      ['讲座|早上|八点|开始。', 'jiǎngzuò|zǎoshang|bā diǎn|kāishǐ', 'The lecture starts at eight in the morning.', 'Lectures start at eight in the morning.', 'The lecture begins at eight in the morning.'],
      ['老师|给|我们|很多|作业。', 'lǎoshī|gěi|wǒmen|hěn duō|zuòyè', 'The teacher gives us a lot of homework.', 'The teacher gives us lots of homework.'],
      ['这个|课程|对|学生|免费。', 'zhège|kèchéng|duì|xuésheng|miǎnfèi', 'This course is free for students.', 'The course is free for students.'],
      ['你|的|中文|进步|得|很|快！', 'nǐ|de|Zhōngwén|jìnbù|de|hěn|kuài', 'Your Chinese is improving fast!', 'Your Chinese is improving quickly!', 'Your Chinese is making fast progress!'],
    ]),
    L('Learning a language', [
      ['词典', 'cídiǎn', 'dictionary'],
      ['发音', 'fāyīn', 'pronunciation'],
      ['语法', 'yǔfǎ', 'grammar'],
      ['错误', 'cuòwù', 'mistake', 'error'],
      ['翻译', 'fānyì', 'to translate (translation)', 'to translate', 'translation', 'translator'],
      ['流利', 'liúlì', 'fluent', 'fluently'],
    ], [
      ['我|觉得|发音|很|难，|语法|更|难。', 'wǒ|juéde|fāyīn|hěn|nán|yǔfǎ|gèng|nán', 'I find pronunciation hard, and grammar is even harder.', 'I think pronunciation is hard, and grammar is even harder.', 'I find the pronunciation hard and the grammar even harder.'],
      ['别|怕|犯|错误。', 'bié|pà|fàn|cuòwù', 'Do not be afraid of making mistakes.', 'Do not be afraid to make mistakes.'],
      ['你|能|帮|我|翻译|这个|句子|吗？', 'nǐ|néng|bāng|wǒ|fānyì|zhège|jùzi|ma', 'Can you help me translate this sentence?', 'Could you help me translate this sentence?'],
      ['我|总是|带着|一本|词典。', 'wǒ|zǒngshì|dàizhe|yì běn|cídiǎn', 'I always carry a dictionary with me.', 'I always carry a dictionary.', 'I always have a dictionary with me.'],
      ['我|想|一年|以后|说|得|很|流利。', 'wǒ|xiǎng|yì nián|yǐhòu|shuō|de|hěn|liúlì', 'I want to speak fluently in a year.', 'I want to speak fluently a year from now.', 'In a year I want to speak fluently.'],
    ]),
  ], { title: '星期一的考试', lines: [
    ['小美', '你怎么这么紧张？', 'Nǐ zěnme zhème jǐnzhāng?', 'Why are you so nervous?'],
    ['大伟', '星期一我有语法考试，可是我还没开始复习。', 'Xīngqīyī wǒ yǒu yǔfǎ kǎoshì, kěshì wǒ hái méi kāishǐ fùxí.', 'On Monday I have a grammar exam, but I have not started revising yet.'],
    ['小美', '你还有整个周末。只要每天复习，就能通过。', 'Nǐ hái yǒu zhěnggè zhōumò. Zhǐyào měi tiān fùxí, jiù néng tōngguò.', 'You still have the whole weekend. As long as you revise every day, you can pass.'],
    ['大伟', '可是星期六晚上有一个聚会……', 'Kěshì xīngqīliù wǎnshang yǒu yí ge jùhuì……', 'But on Saturday evening there is a party…'],
    ['小美', '大伟！你去年这个考试就没及格。', 'Dàwěi! Nǐ qùnián zhège kǎoshì jiù méi jígé.', 'Dawei! Last year you failed this very exam.'],
    ['大伟', '好吧，好吧。我在家跟词典过周末。', 'Hǎo ba, hǎo ba. Wǒ zài jiā gēn cídiǎn guò zhōumò.', 'All right, all right. I will spend the weekend at home with the dictionary.'],
  ], q: [['When is Dawei\'s exam?', ['On Monday', 'On Saturday', 'Next month']], ['What happened last year?', ['He failed the same exam', 'He passed with the best grade', 'He missed the party']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Things that happen to you: 被</h3>
    <p><b>被</b> marks something that was done to the subject, often something unwelcome: <b>箱子被弄坏了</b> (the box got damaged), <b>他被罚款了</b> (he was fined).</p>
    <h3>Polite requests</h3>
    <p><b>能不能……？</b> and <b>可不可以……？</b> make a polite yes-or-no question: <b>能不能请你们经理来一下？</b> <b>一下</b> after the verb softens it further.</p>
    <h3>Not yet: 还没……呢</h3>
    <p><b>还没</b> + verb (+ <b>呢</b>) = not yet: <b>我的订单还没到呢。</b></p>`, [
    L('Returning things', [
      ['退货', 'tuìhuò', 'to return (goods)', 'to return', 'return'],
      ['换', 'huàn', 'to exchange (swap)', 'to exchange', 'to swap', 'to change'],
      ['尺码', 'chǐmǎ', 'size'],
      ['弄坏', 'nònghuài', 'to damage (break)', 'to damage', 'to break'],
      ['退款', 'tuìkuǎn', 'refund', 'to refund'],
      ['收银台', 'shōuyíntái', 'checkout (till)', 'checkout', 'till', 'cash desk'],
    ], [
      ['我|想|退|这|双|鞋。', 'wǒ|xiǎng|tuì|zhè|shuāng|xié', 'I would like to return these shoes.', 'I want to return these shoes.'],
      ['尺码|不|合适，|可以|换|吗？', 'chǐmǎ|bù|héshì|kěyǐ|huàn|ma', 'The size does not fit, can I exchange them?', 'The size is not right, can I exchange it?', 'The size is wrong, can I exchange them?', 'The size does not fit, can I exchange it?'],
      ['箱子|在|路上|被|弄坏|了。', 'xiāngzi|zài|lù shang|bèi|nònghuài|le', 'The box got damaged on the way.', 'The box was damaged on the way.'],
      ['您|有|收据|吗？', 'nín|yǒu|shōujù|ma', 'Do you have the receipt?', 'Have you got the receipt?'],
      ['我们|可以|给|您|换货|或者|退款。', 'wǒmen|kěyǐ|gěi|nín|huànhuò|huòzhě|tuìkuǎn', 'We can give you an exchange or a refund.', 'We can exchange it or give you a refund.', 'We can offer you an exchange or a refund.'],
      ['请|到|收银台|付款。', 'qǐng|dào|shōuyíntái|fùkuǎn', 'Please pay at the checkout.', 'Please pay at the till.', 'Please go to the checkout to pay.'],
    ]),
    L('Making a complaint', [
      ['投诉', 'tóusù', 'to complain (formally)', 'to complain', 'to make a complaint', 'complaint'],
      ['抱怨', 'bàoyuàn', 'to grumble (complain)', 'to grumble', 'to complain', 'to moan'],
      ['经理', 'jīnglǐ', 'manager'],
      ['不满意', 'bù mǎnyì', 'dissatisfied', 'unhappy', 'not satisfied'],
      ['道歉', 'dàoqiàn', 'to apologise', 'to apologize'],
      ['质量', 'zhìliàng', 'quality'],
    ], [
      ['我|要|投诉。', 'wǒ|yào|tóusù', 'I want to make a complaint.', 'I want to complain.', 'I would like to make a complaint.'],
      ['能不能|请|你们|经理|来|一下？', 'néng bu néng|qǐng|nǐmen|jīnglǐ|lái|yíxià', 'Could you ask your manager to come over?', 'Could you get your manager?', 'Can you ask your manager to come over?', 'Could you ask your manager to come?'],
      ['我|对|服务|很|不满意。', 'wǒ|duì|fúwù|hěn|bù mǎnyì', 'I am very dissatisfied with the service.', 'I am very unhappy with the service.'],
      ['质量|比|以前|差|多|了。', 'zhìliàng|bǐ|yǐqián|chà|duō|le', 'The quality is much worse than before.', 'The quality is a lot worse than before.'],
      ['服务员|道歉|了，|还|把|钱|退|给|我|了。', 'fúwùyuán|dàoqiàn|le|hái|bǎ|qián|tuì|gěi|wǒ|le', 'The waiter apologised and gave me my money back.', 'The waiter apologized and gave me my money back.', 'The waiter apologised and refunded my money.', 'The waiter apologized and refunded my money.'],
      ['他|总是|抱怨|这个|抱怨|那个。', 'tā|zǒngshì|bàoyuàn|zhège|bàoyuàn|nàge', 'He is always complaining about this and that.', 'He always complains about this and that.', 'He is always moaning about this and that.'],
    ]),
    L('Shopping online', [
      ['网上', 'wǎngshàng', 'online'],
      ['快递', 'kuàidì', 'delivery (courier)', 'delivery', 'courier', 'express delivery'],
      ['订单', 'dìngdān', 'order'],
      ['打折', 'dǎzhé', 'discount (to give a discount)', 'discount', 'to give a discount', 'on sale'],
      ['促销', 'cùxiāo', 'sale (promotion)', 'sale', 'promotion'],
      ['下单', 'xiàdān', 'to place an order', 'to order'],
    ], [
      ['我|在|网上|买了|一件|夹克。', 'wǒ|zài|wǎngshàng|mǎile|yí jiàn|jiākè', 'I bought a jacket online.', 'I bought a jacket on the internet.'],
      ['快递|要|三到五天。', 'kuàidì|yào|sān dào wǔ tiān', 'Delivery takes three to five days.', 'The delivery takes three to five days.'],
      ['我|的|订单|还|没|到|呢。', 'wǒ|de|dìngdān|hái|méi|dào|ne', 'My order has not arrived yet.', 'My order still has not arrived.'],
      ['促销|的|时候，|有的|东西|打|五折。', 'cùxiāo|de|shíhou|yǒude|dōngxi|dǎ|wǔ zhé', 'During the sale, some things are half price.', 'During the sale some items are fifty percent off.', 'During the promotion some things are half price.', 'During the sale some things are half price.'],
      ['中午|以前|下单，|明天|就|能|到。', 'zhōngwǔ|yǐqián|xiàdān|míngtiān|jiù|néng|dào', 'If you order before noon, it will arrive tomorrow.', 'Order before noon and it will arrive tomorrow.', 'If you place an order before noon, it can arrive tomorrow.', 'Order before noon and it can arrive tomorrow.'],
    ]),
  ], { title: '错了的夹克', lines: [
    ['顾客', '你好。我订的是黑色的夹克，可是收到的是绿色的。', 'Nǐ hǎo. Wǒ dìng de shì hēisè de jiākè, kěshì shōudào de shì lǜsè de.', 'Hello. I ordered a black jacket, but I received a green one.'],
    ['客服', '对不起，是我们的错。您有订单号吗？', 'Duìbuqǐ, shì wǒmen de cuò. Nín yǒu dìngdān hào ma?', 'Sorry, that is our mistake. Do you have the order number?'],
    ['顾客', '有。而且尺码也不对。', 'Yǒu. Érqiě chǐmǎ yě bú duì.', 'Yes. And the size is wrong too.'],
    ['客服', '我们可以给您寄一件新的，或者给您退款。', 'Wǒmen kěyǐ gěi nín jì yí jiàn xīn de, huòzhě gěi nín tuìkuǎn.', 'We can send you a new one, or give you a refund.'],
    ['顾客', '我要新的，但是周末以前要到。', 'Wǒ yào xīn de, dànshì zhōumò yǐqián yào dào.', 'I want a new one, but it has to arrive before the weekend.'],
    ['客服', '星期四就能到，快递免费。我们还给您打九折。', 'Xīngqīsì jiù néng dào, kuàidì miǎnfèi. Wǒmen hái gěi nín dǎ jiǔ zhé.', 'It will arrive on Thursday, and delivery is free. We will also give you ten percent off.'],
  ], q: [['What was wrong with the order?', ['The colour and the size', 'It arrived damaged', 'It never arrived']], ['What does the customer get as well?', ['Ten percent off', 'A free jacket', 'A refund']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Would you like: 想不想</h3>
    <p>Put a verb and its negative side by side for a friendly question: <b>你想不想来？</b> (would you like to come?), <b>你有没有空？</b> (are you free?).</p>
    <h3>Emphasising when and where: 是……的</h3>
    <p>For a past event, <b>是……的</b> highlights the detail: <b>我们是在大学认识的</b> = it was at university that we met.</p>
    <h3>Sorry</h3>
    <p><b>对不起</b> is a real apology; <b>不好意思</b> is a lighter “sorry / excuse me”. <b>向你道歉</b> = to apologise to you.</p>`, [
    L('Invitations', [
      ['邀请', 'yāoqǐng', 'invitation (to invite)', 'invitation', 'to invite'],
      ['庆祝', 'qìngzhù', 'to celebrate'],
      ['聚会', 'jùhuì', 'party (get-together)', 'party', 'get-together', 'gathering'],
      ['礼物', 'lǐwù', 'present', 'gift'],
      ['拒绝', 'jùjué', 'to refuse', 'to decline', 'to turn down'],
      ['有空', 'yǒu kòng', 'to be free (have time)', 'to be free', 'to have time', 'free'],
    ], [
      ['星期六|你|想不想|来|我|家|参加|聚会？', 'xīngqīliù|nǐ|xiǎng bu xiǎng|lái|wǒ|jiā|cānjiā|jùhuì', 'Would you like to come to a party at my place on Saturday?', 'Do you want to come to a party at my house on Saturday?', 'Would you like to come to my party on Saturday?', 'Would you like to come to a party at my house on Saturday?'],
      ['谢谢|你|的|邀请，|我|一定|来。', 'xièxie|nǐ|de|yāoqǐng|wǒ|yídìng|lái', 'Thank you for the invitation, I will definitely come.', 'Thanks for the invitation, I will definitely come.', 'Thanks for your invitation, I will definitely come.'],
      ['不好意思，|那天|我|没|空。', 'bù hǎoyìsi|nà tiān|wǒ|méi|kòng', 'Sorry, I am not free that day.', 'Sorry, I am busy that day.', 'Sorry, I do not have time that day.'],
      ['我|应该|送|他|什么|礼物？', 'wǒ|yīnggāi|sòng|tā|shénme|lǐwù', 'What present should I give him?', 'What gift should I give him?', 'What should I give him as a present?'],
      ['拒绝|别人|的|邀请|很|难。', 'jùjué|biérén|de|yāoqǐng|hěn|nán', 'It is hard to turn down other people\'s invitations.', 'Refusing other people\'s invitations is hard.', 'It is difficult to refuse other people\'s invitations.'],
      ['我们|晚上|一起|庆祝|一下|吧。', 'wǒmen|wǎnshang|yìqǐ|qìngzhù|yíxià|ba', 'Let us celebrate together this evening.', 'Let us celebrate together tonight.'],
    ]),
    L('Arguments and apologies', [
      ['吵架', 'chǎojià', 'to argue', 'to quarrel', 'to fight'],
      ['原谅', 'yuánliàng', 'to forgive'],
      ['信任', 'xìnrèn', 'trust', 'to trust'],
      ['错', 'cuò', 'fault (wrong)', 'fault', 'wrong', 'mistake'],
      ['误会', 'wùhuì', 'misunderstanding', 'to misunderstand'],
      ['发脾气', 'fā píqi', 'to lose one\'s temper', 'to get angry'],
    ], [
      ['他们|常常|为了|钱|吵架。', 'tāmen|chángcháng|wèile|qián|chǎojià', 'They often argue about money.', 'They often fight about money.', 'They often quarrel about money.'],
      ['这|不是|我|的|错！', 'zhè|bú shì|wǒ|de|cuò', 'It is not my fault!', 'This is not my fault!'],
      ['你|能|原谅|我|吗？', 'nǐ|néng|yuánliàng|wǒ|ma', 'Can you forgive me?', 'Could you forgive me?', 'Will you forgive me?'],
      ['朋友|之间|最|重要|的|是|信任。', 'péngyou|zhījiān|zuì|zhòngyào|de|shì|xìnrèn', 'The most important thing between friends is trust.', 'Between friends, the most important thing is trust.'],
      ['我|迟到|了，|他|就|发脾气|了。', 'wǒ|chídào|le|tā|jiù|fā píqi|le', 'I was late, so he lost his temper.', 'I was late and he lost his temper.', 'When I was late, he lost his temper.'],
      ['这|只是|一个|误会。', 'zhè|zhǐ shì|yí ge|wùhuì', 'This is just a misunderstanding.', 'It is just a misunderstanding.', 'This is only a misunderstanding.'],
    ]),
    L('Love', [
      ['爱上', 'àishang', 'to fall in love with', 'to fall in love'],
      ['谈恋爱', "tán liàn'ài", 'to be in a relationship (date)', 'to be in a relationship', 'to date', 'to be dating'],
      ['男朋友', 'nánpéngyou', 'boyfriend'],
      ['女朋友', 'nǚpéngyou', 'girlfriend'],
      ['分手', 'fēnshǒu', 'to break up', 'to split up'],
      ['认识', 'rènshi', 'to meet (get to know)', 'to meet', 'to get to know', 'to know'],
    ], [
      ['我们|是|在|大学|认识|的。', 'wǒmen|shì|zài|dàxué|rènshi|de', 'We met at university.', 'We met at college.', 'We got to know each other at university.'],
      ['她|第一|眼|就|爱上|了|他。', 'tā|dì yī|yǎn|jiù|àishang|le|tā', 'She fell in love with him at first sight.'],
      ['他们|谈恋爱|已经|五年|了。', "tāmen|tán liàn'ài|yǐjīng|wǔ nián|le", 'They have been together for five years.', 'They have been in a relationship for five years.', 'They have been dating for five years.'],
      ['她|的|男朋友|住|在|别的|城市。', 'tā|de|nánpéngyou|zhù|zài|biéde|chéngshì', 'Her boyfriend lives in another city.', 'Her boyfriend lives in a different city.'],
      ['他们|上个月|分手|了。', 'tāmen|shàng ge yuè|fēnshǒu|le', 'They broke up last month.', 'They split up last month.'],
      ['他|的|女朋友|是|医生。', 'tā|de|nǚpéngyou|shì|yīshēng', 'His girlfriend is a doctor.'],
    ]),
  ], { title: '道歉', lines: [
    ['丽丽', '小明，我在咖啡馆等了你一个小时！', 'Xiǎo Míng, wǒ zài kāfēiguǎn děngle nǐ yí ge xiǎoshí!', 'Xiao Ming, I waited for you at the café for an hour!'],
    ['小明', '我知道，对不起。我的手机没电了，没法给你打电话。', 'Wǒ zhīdào, duìbuqǐ. Wǒ de shǒujī méi diàn le, méi fǎ gěi nǐ dǎ diànhuà.', 'I know, sorry. My phone was dead, so I could not call you.'],
    ['丽丽', '上个星期你也是这么说的。', 'Shàng ge xīngqī nǐ yě shì zhème shuō de.', 'You said the same thing last week.'],
    ['小明', '你说得对。我应该向你道歉……还应该请你吃饭。', 'Nǐ shuō de duì. Wǒ yīnggāi xiàng nǐ dàoqiàn…… hái yīnggāi qǐng nǐ chīfàn.', 'You are right. I should apologise to you… and treat you to dinner.'],
    ['丽丽', '吃饭？好吧，但是这次你选饭馆，而且要准时到。', 'Chīfàn? Hǎo ba, dànshì zhè cì nǐ xuǎn fànguǎn, érqiě yào zhǔnshí dào.', 'Dinner? All right, but this time you choose the restaurant, and you have to be on time.'],
    ['小明', '我保证。我早到半个小时！', 'Wǒ bǎozhèng. Wǒ zǎo dào bàn ge xiǎoshí!', 'I promise. I will arrive half an hour early!'],
  ], q: [['Why is Lili angry?', ['Xiao Ming was an hour late', 'He forgot her birthday', 'He broke her phone']], ['How does Xiao Ming make up for it?', ['He offers to take her to dinner', 'He buys her a phone', 'He sends flowers']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>Measure words for culture</h3>
    <p>Films and novels take <b>部</b> or <b>本</b>: <b>这部电影</b>, <b>一本小说</b>. Performances take <b>场</b>: <b>一场话剧</b>. Paintings take <b>幅</b>, poems take <b>首</b>.</p>
    <h3>In progress: 正在</h3>
    <p><b>正在</b> + verb = in the middle of doing: <b>我正在看一本小说。</b></p>
    <h3>Finished: 完</h3>
    <p><b>完</b> after a verb shows it is finished: <b>看完了</b> (finished reading), <b>卖完了</b> (sold out).</p>`, [
    L('Film and theatre', [
      ['话剧', 'huàjù', 'play (drama)', 'play', 'drama'],
      ['演员', 'yǎnyuán', 'actor', 'actress'],
      ['导演', 'dǎoyǎn', 'director'],
      ['故事', 'gùshi', 'story'],
      ['结局', 'jiéjú', 'ending', 'end'],
      ['剧院', 'jùyuàn', 'theatre', 'theater'],
    ], [
      ['昨天|晚上|我们|在|剧院|看了|一场|话剧。', 'zuótiān|wǎnshang|wǒmen|zài|jùyuàn|kànle|yì chǎng|huàjù', 'Last night we saw a play at the theatre.', 'Last night we saw a play at the theater.', 'Yesterday evening we watched a play at the theatre.', 'Yesterday evening we watched a play at the theater.'],
      ['那个|演员|演|得|特别|好。', 'nàge|yǎnyuán|yǎn|de|tèbié|hǎo', 'That actor was especially good.', 'That actor acted especially well.', 'That actor was particularly good.'],
      ['这部|电影|讲|的|是|战争|时期|的|一个|家庭。', 'zhè bù|diànyǐng|jiǎng|de|shì|zhànzhēng|shíqī|de|yí ge|jiātíng', 'This film is about a family during the war.', 'This movie is about a family during the war.', 'This film is about a family in wartime.', 'This movie is about a family in wartime.'],
      ['我|一点儿|也|不|喜欢|这个|结局。', 'wǒ|yìdiǎnr|yě|bù|xǐhuan|zhège|jiéjú', 'I do not like the ending at all.', 'I did not like the ending at all.'],
      ['这个|导演|总是|拍|很|黑暗|的|故事。', "zhège|dǎoyǎn|zǒngshì|pāi|hěn|hēi'àn|de|gùshi", 'This director always makes very dark stories.', 'This director always films very dark stories.', 'This director always makes dark stories.'],
    ]),
    L('Books', [
      ['小说', 'xiǎoshuō', 'novel'],
      ['作家', 'zuòjiā', 'writer', 'author'],
      ['诗', 'shī', 'poem', 'poetry'],
      ['章', 'zhāng', 'chapter'],
      ['图书馆', 'túshūguǎn', 'library'],
      ['推荐', 'tuījiàn', 'to recommend (recommendation)', 'to recommend', 'recommendation'],
    ], [
      ['我|正在|看|一本|中国|作家|写|的|小说。', 'wǒ|zhèngzài|kàn|yì běn|Zhōngguó|zuòjiā|xiě|de|xiǎoshuō', 'I am reading a novel by a Chinese writer.', 'I am reading a novel written by a Chinese writer.', 'I am currently reading a novel by a Chinese author.', 'I am reading a novel by a Chinese author.'],
      ['你|能|给|我|推荐|一本|好|书|吗？', 'nǐ|néng|gěi|wǒ|tuījiàn|yì běn|hǎo|shū|ma', 'Can you recommend a good book to me?', 'Can you recommend a good book?', 'Could you recommend a good book?', 'Can you recommend me a good book?'],
      ['我|两天|就|看完|了，|停不下来。', 'wǒ|liǎng tiān|jiù|kànwán|le|tíng bu xiàlái', 'I finished it in two days, I could not stop.', 'I read it in two days, I could not stop.'],
      ['我|每个|星期|都|去|图书馆|借书。', 'wǒ|měi ge|xīngqī|dōu|qù|túshūguǎn|jiè shū', 'I go to the library to borrow books every week.', 'Every week I go to the library to borrow books.'],
      ['最后|一章|最|精彩。', 'zuìhòu|yì zhāng|zuì|jīngcǎi', 'The last chapter is the most exciting.', 'The final chapter is the most exciting.', 'The last chapter is the best.'],
      ['这首|诗|很|短，|但是|很|美。', 'zhè shǒu|shī|hěn|duǎn|dànshì|hěn|měi', 'This poem is short but beautiful.', 'This poem is very short, but very beautiful.', 'This poem is short, but very beautiful.'],
    ]),
    L('Music and art', [
      ['音乐会', 'yīnyuèhuì', 'concert'],
      ['展览', 'zhǎnlǎn', 'exhibition'],
      ['艺术家', 'yìshùjiā', 'artist'],
      ['画', 'huà', 'painting (to paint)', 'painting', 'picture', 'to paint', 'to draw'],
      ['乐队', 'yuèduì', 'band'],
      ['卖完', 'màiwán', 'sold out (to sell out)', 'sold out', 'to sell out'],
    ], [
      ['我们|要|去|听|我|最|喜欢|的|乐队|的|音乐会。', 'wǒmen|yào|qù|tīng|wǒ|zuì|xǐhuan|de|yuèduì|de|yīnyuèhuì', 'We are going to a concert by my favourite band.', 'We are going to a concert by my favorite band.', 'We are going to my favourite band\'s concert.', 'We are going to my favorite band\'s concert.'],
      ['展览|开|到|月底。', 'zhǎnlǎn|kāi|dào|yuèdǐ', 'The exhibition is open until the end of the month.', 'The exhibition runs until the end of the month.'],
      ['这|幅|画|是|一百|年|前|画|的。', 'zhè|fú|huà|shì|yìbǎi|nián|qián|huà|de', 'This painting was painted a hundred years ago.', 'This painting was made a hundred years ago.', 'This picture was painted a hundred years ago.'],
      ['艺术家|本人|会|来|开幕式。', 'yìshùjiā|běnrén|huì|lái|kāimùshì', 'The artist will come to the opening in person.', 'The artist will be at the opening in person.', 'The artist himself will come to the opening.', 'The artist herself will come to the opening.'],
      ['音乐会|的|票|一天|就|卖完|了。', 'yīnyuèhuì|de|piào|yì tiān|jiù|màiwán|le', 'The concert tickets sold out in one day.', 'The tickets for the concert sold out in one day.', 'The concert tickets sold out in a day.'],
    ]),
  ], { title: '话剧还是音乐会？', lines: [
    ['小雨', '你星期五晚上做什么？', 'Nǐ xīngqīwǔ wǎnshang zuò shénme?', 'What are you doing on Friday evening?'],
    ['小飞', '还不知道。你有什么主意？', 'Hái bù zhīdào. Nǐ yǒu shénme zhǔyi?', 'I do not know yet. Do you have any ideas?'],
    ['小雨', '剧院有一个新话剧，大家都说很好看。', 'Jùyuàn yǒu yí ge xīn huàjù, dàjiā dōu shuō hěn hǎokàn.', 'There is a new play at the theatre, everyone says it is very good.'],
    ['小飞', '说实话，我更喜欢音乐会。而且话剧的票很贵。', 'Shuō shíhuà, wǒ gèng xǐhuan yīnyuèhuì. Érqiě huàjù de piào hěn guì.', 'To be honest, I prefer concerts. And tickets for the play are expensive.'],
    ['小雨', '学生打折！看完话剧，我们还可以去酒吧听音乐会。', 'Xuésheng dǎzhé! Kànwán huàjù, wǒmen hái kěyǐ qù jiǔbā tīng yīnyuèhuì.', 'Students get a discount! After the play we can still go to a bar for a concert.'],
    ['小飞', '好，就这么定了。先看话剧，再听音乐会！', 'Hǎo, jiù zhème dìng le. Xiān kàn huàjù, zài tīng yīnyuèhuì!', 'OK, it is settled. First the play, then the concert!'],
  ], q: [['What does Xiao Fei prefer?', ['Concerts', 'The theatre', 'Exhibitions']], ['What do they decide?', ['The play, then the concert', 'Only the concert', 'To stay at home']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>Rules: 禁止 and 允许</h3>
    <p>Signs use <b>禁止</b> + verb (forbidden): <b>禁止吸烟</b>, <b>禁止停车</b>. To ask permission: <b>这儿允许……吗？</b> or simply <b>可以……吗？</b></p>
    <h3>For someone: 为</h3>
    <p><b>为</b> + person or cause + verb = to do something for: <b>为医院募捐</b> (raise money for the hospital).</p>
    <h3>Only then: 才</h3>
    <p><b>才</b> shows something takes longer than hoped: <b>要两年才能完成</b> = will only be finished after two years.</p>`, [
    L('Volunteering', [
      ['志愿者', 'zhìyuànzhě', 'volunteer'],
      ['帮助', 'bāngzhù', 'help (to help)', 'help', 'to help', 'assistance'],
      ['组织', 'zǔzhī', 'organisation (to organise)', 'organisation', 'organization', 'to organise', 'to organize'],
      ['活动', 'huódòng', 'event (activity)', 'event', 'activity'],
      ['捐', 'juān', 'to donate', 'to give'],
      ['募捐', 'mùjuān', 'to raise money (for charity)', 'to raise money', 'to fundraise', 'to collect donations'],
    ], [
      ['周末|我|在|动物|收容所|当|志愿者。', 'zhōumò|wǒ|zài|dòngwù|shōuróngsuǒ|dāng|zhìyuànzhě', 'At weekends I volunteer at an animal shelter.', 'On weekends I volunteer at an animal shelter.', 'At weekends I am a volunteer at an animal shelter.', 'On weekends I am a volunteer at an animal shelter.'],
      ['这个|组织|在|为|医院|募捐。', 'zhège|zǔzhī|zài|wèi|yīyuàn|mùjuān', 'This organisation is raising money for the hospital.', 'This organization is raising money for the hospital.', 'This organisation is collecting donations for the hospital.', 'This organization is collecting donations for the hospital.'],
      ['每|一|笔|捐款|都|有|帮助。', 'měi|yì|bǐ|juānkuǎn|dōu|yǒu|bāngzhù', 'Every donation helps.', 'Every single donation helps.'],
      ['星期天|我们|组织|一个|打扫|公园|的|活动。', 'xīngqītiān|wǒmen|zǔzhī|yí ge|dǎsǎo|gōngyuán|de|huódòng', 'On Sunday we are organising a park clean-up.', 'On Sunday we are organizing a park clean-up.', 'On Sunday we are organising an event to clean the park.', 'On Sunday we are organizing an event to clean the park.'],
      ['如果|你|想|帮忙，|就|告诉|我。', 'rúguǒ|nǐ|xiǎng|bāngmáng|jiù|gàosu|wǒ', 'If you want to help, tell me.', 'If you want to help, let me know.'],
      ['我|捐了|一些|旧|衣服。', 'wǒ|juānle|yìxiē|jiù|yīfu', 'I donated some old clothes.', 'I gave away some old clothes.'],
    ]),
    L('Your town', [
      ['政府', 'zhèngfǔ', 'government'],
      ['市长', 'shìzhǎng', 'mayor'],
      ['居民', 'jūmín', 'resident', 'residents', 'inhabitant'],
      ['公共交通', 'gōnggòng jiāotōng', 'public transport', 'public transportation'],
      ['项目', 'xiàngmù', 'project'],
      ['建', 'jiàn', 'to build', 'to construct'],
    ], [
      ['市长|答应|建|一个|新|公园。', 'shìzhǎng|dāying|jiàn|yí ge|xīn|gōngyuán', 'The mayor promised to build a new park.', 'The mayor has promised to build a new park.'],
      ['公共交通|应该|更|便宜|一点儿。', 'gōnggòng jiāotōng|yīnggāi|gèng|piányi|yìdiǎnr', 'Public transport should be a bit cheaper.', 'Public transportation should be a little cheaper.', 'Public transport should be a little cheaper.', 'Public transportation should be a bit cheaper.'],
      ['居民|抱怨|市中心|太|堵|了。', 'jūmín|bàoyuàn|shì zhōngxīn|tài|dǔ|le', 'Residents complain that the city centre is too congested.', 'Residents complain that the city center is too congested.', 'Residents complain that traffic in the centre is too bad.'],
      ['政府|要|建|一座|新|桥。', 'zhèngfǔ|yào|jiàn|yí zuò|xīn|qiáo', 'The government is going to build a new bridge.', 'The government will build a new bridge.'],
      ['这个|项目|要|两年|才|能|完成。', 'zhège|xiàngmù|yào|liǎng nián|cái|néng|wánchéng', 'This project will take two years to complete.', 'The project will take two years to finish.', 'This project will take two years to finish.'],
    ]),
    L('Rules and laws', [
      ['法律', 'fǎlǜ', 'law'],
      ['规定', 'guīdìng', 'rule (regulation)', 'rule', 'regulation'],
      ['禁止', 'jìnzhǐ', 'to forbid (forbidden)', 'to forbid', 'forbidden', 'prohibited', 'to ban'],
      ['允许', 'yǔnxǔ', 'to allow', 'to permit', 'allowed'],
      ['罚款', 'fákuǎn', 'fine (to fine)', 'fine', 'to fine', 'penalty'],
      ['投票', 'tóupiào', 'to vote'],
    ], [
      ['室内|禁止|吸烟。', 'shìnèi|jìnzhǐ|xīyān', 'Smoking is forbidden indoors.', 'Smoking is prohibited indoors.', 'Smoking is not allowed indoors.', 'No smoking indoors.'],
      ['这儿|允许|停车|吗？', 'zhèr|yǔnxǔ|tíngchē|ma', 'Is parking allowed here?', 'Is it allowed to park here?', 'Can you park here?'],
      ['他|因为|超速|被|罚款|了。', 'tā|yīnwèi|chāosù|bèi|fákuǎn|le', 'He was fined for speeding.', 'He got a fine for speeding.', 'He got fined for speeding.'],
      ['每个|规定|都|有|例外。', 'měi ge|guīdìng|dōu|yǒu|lìwài', 'Every rule has an exception.', 'Every regulation has an exception.'],
      ['年满|十八岁|的|公民|都|可以|投票。', 'nián mǎn|shíbā suì|de|gōngmín|dōu|kěyǐ|tóupiào', 'All citizens aged eighteen and over can vote.', 'All citizens over eighteen can vote.', 'Every citizen aged eighteen or over can vote.', 'All citizens aged eighteen or over can vote.'],
      ['新|法律|一月|开始|实行。', 'xīn|fǎlǜ|yī yuè|kāishǐ|shíxíng', 'The new law comes into force in January.', 'The new law takes effect in January.', 'The new law starts in January.'],
    ]),
  ], { title: '公园活动', lines: [
    ['小敏', '我看到你发的公园活动了。几点开始？', 'Wǒ kàndào nǐ fā de gōngyuán huódòng le. Jǐ diǎn kāishǐ?', 'I saw your post about the park event. What time does it start?'],
    ['小刚', '星期天早上九点。我们捡垃圾，还要种树。', 'Xīngqītiān zǎoshang jiǔ diǎn. Wǒmen jiǎn lājī, hái yào zhòng shù.', 'Sunday at nine in the morning. We are picking up rubbish, and planting trees too.'],
    ['小敏', '我需要带什么东西吗？', 'Wǒ xūyào dài shénme dōngxi ma?', 'Do I need to bring anything?'],
    ['小刚', '带手套和水就行。袋子和工具社区会提供。', 'Dài shǒutào hé shuǐ jiù xíng. Dàizi hé gōngjù shèqū huì tígōng.', 'Just bring gloves and water. The community will provide bags and tools.'],
    ['小敏', '太好了。我也带我妹妹来，她最喜欢这种活动了。', 'Tài hǎo le. Wǒ yě dài wǒ mèimei lái, tā zuì xǐhuan zhè zhǒng huódòng le.', 'Great. I will bring my little sister too, she loves this kind of event.'],
    ['小刚', '人越多越好！', 'Rén yuè duō yuè hǎo!', 'The more people, the better!'],
  ], q: [['What will they do in the park?', ['Pick up rubbish and plant trees', 'Play football', 'Build a bridge']], ['What should Xiao Min bring?', ['Gloves and water', 'Bags and tools', 'Money']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>Price changes</h3>
    <p><b>涨价</b> = to go up in price, <b>降价</b> = to come down. <b>什么都涨价了</b> = everything has gone up.</p>
    <h3>Lend or borrow: 借</h3>
    <p><b>借</b> means both. <b>借我一千块</b> or <b>借给我</b> = lend me; <b>跟他借</b> = borrow from him. <b>欠</b> = to owe: <b>我欠你多少钱？</b></p>
    <h3>Doing something to an object: 把</h3>
    <p><b>把</b> brings the object before the verb when something happens to it: <b>我把钱包忘在家里了</b> = I left my wallet at home.</p>`, [
    L('Saving', [
      ['存钱', 'cún qián', 'to save money', 'to save'],
      ['花', 'huā', 'to spend (money or time)', 'to spend', 'flower'],
      ['预算', 'yùsuàn', 'budget'],
      ['债', 'zhài', 'debt'],
      ['贷款', 'dàikuǎn', 'loan (to take a loan)', 'loan', 'to take out a loan', 'mortgage'],
      ['分期', 'fēnqī', 'in instalments', 'in installments', 'instalments', 'installments'],
    ], [
      ['我|在|存钱|买|一辆|新|车。', 'wǒ|zài|cún qián|mǎi|yí liàng|xīn|chē', 'I am saving money to buy a new car.', 'I am saving up for a new car.', 'I am saving to buy a new car.'],
      ['我们|吃饭|花|的|钱|太多|了。', 'wǒmen|chīfàn|huā|de|qián|tài duō|le', 'We spend too much money on food.', 'We are spending too much money on food.', 'We spend too much on food.'],
      ['我|每个月|都|做|预算。', 'wǒ|měi ge yuè|dōu|zuò|yùsuàn', 'I make a budget every month.', 'Every month I make a budget.'],
      ['他们|贷款|买了|房子。', 'tāmen|dàikuǎn|mǎile|fángzi', 'They took out a loan to buy a house.', 'They bought a house with a loan.', 'They took out a loan to buy the house.', 'They took out a mortgage to buy a house.'],
      ['这个|手机|可以|分期|付款。', 'zhège|shǒujī|kěyǐ|fēnqī|fùkuǎn', 'You can pay for this phone in instalments.', 'You can pay for this phone in installments.', 'This phone can be paid for in instalments.', 'This phone can be paid for in installments.'],
      ['我|最|讨厌|欠|债。', 'wǒ|zuì|tǎoyàn|qiàn|zhài', 'I really hate being in debt.', 'What I hate most is being in debt.', 'I hate being in debt.'],
    ]),
    L('Prices and income', [
      ['涨价', 'zhǎngjià', 'to go up in price', 'to get more expensive', 'to go up'],
      ['降价', 'jiàngjià', 'to get cheaper', 'to go down in price', 'to come down'],
      ['税', 'shuì', 'tax', 'taxes'],
      ['赚钱', 'zhuànqián', 'to earn money', 'to make money', 'to earn'],
      ['收入', 'shōurù', 'income'],
      ['汽油', 'qìyóu', 'petrol', 'gas', 'gasoline'],
    ], [
      ['今年|什么|都|涨价|了。', 'jīnnián|shénme|dōu|zhǎngjià|le', 'This year everything has gone up in price.', 'Everything has gone up in price this year.', 'Everything got more expensive this year.', 'Everything has become more expensive this year.'],
      ['汽油|降价|了|一点儿。', 'qìyóu|jiàngjià|le|yìdiǎnr', 'Petrol has got a bit cheaper.', 'Gas has gotten a little cheaper.', 'Petrol got a bit cheaper.', 'Petrol has become a little cheaper.'],
      ['你|一个月|赚|多少|钱？', 'nǐ|yí ge yuè|zhuàn|duōshao|qián', 'How much do you earn a month?', 'How much money do you make a month?', 'How much do you earn per month?'],
      ['我们|一半|的|收入|都|用来|交|房租。', 'wǒmen|yíbàn|de|shōurù|dōu|yònglái|jiāo|fángzū', 'Half our income goes on rent.', 'We spend half our income on rent.', 'Half of our income goes on rent.'],
      ['这个|国家|的|税|很|高。', 'zhège|guójiā|de|shuì|hěn|gāo', 'Taxes in this country are very high.', 'Taxes are high in this country.', 'The taxes in this country are high.'],
    ]),
    L('Lending and paying', [
      ['借', 'jiè', 'to lend / to borrow', 'to lend', 'to borrow'],
      ['欠', 'qiàn', 'to owe'],
      ['平分', 'píngfēn', 'to split (evenly)', 'to split', 'to share', 'to split evenly'],
      ['小费', 'xiǎofèi', 'tip'],
      ['零钱', 'língqián', 'small change', 'change', 'pocket money'],
      ['钱包', 'qiánbāo', 'wallet', 'purse'],
    ], [
      ['你|能|借|我|一千|块|到|星期五|吗？', 'nǐ|néng|jiè|wǒ|yìqiān|kuài|dào|xīngqīwǔ|ma', 'Can you lend me a thousand yuan until Friday?', 'Could you lend me a thousand yuan until Friday?', 'Can you lend me one thousand yuan until Friday?', 'Can you lend me a thousand kuai until Friday?'],
      ['我|欠|你|多少|钱？', 'wǒ|qiàn|nǐ|duōshao|qián', 'How much do I owe you?', 'How much money do I owe you?'],
      ['我们|平分|吧。', 'wǒmen|píngfēn|ba', 'Let us split it.', 'Let us split it evenly.', 'Let us split the bill.'],
      ['在|中国|吃饭|一般|不|给|小费。', 'zài|Zhōngguó|chīfàn|yìbān|bù|gěi|xiǎofèi', 'In China people usually do not tip at restaurants.', 'In China people do not usually tip when they eat out.', 'In China you usually do not leave a tip when you eat out.'],
      ['我|没有|零钱，|可以|扫码|吗？', 'wǒ|méiyǒu|língqián|kěyǐ|sǎomǎ|ma', 'I do not have any small change, can I scan the code?', 'I have no change, can I scan the code?', 'I do not have small change, can I pay with a QR code?', 'I have no small change, can I pay by scanning the code?'],
      ['我|把|钱包|忘|在|家里|了。', 'wǒ|bǎ|qiánbāo|wàng|zài|jiā li|le', 'I left my wallet at home.', 'I forgot my wallet at home.'],
    ]),
  ], { title: '谁买单？', lines: [
    ['小东', '服务员，买单！', 'Fúwùyuán, mǎidān!', 'Waiter, the bill!'],
    ['小美', '我们平分吧。一共多少钱？', 'Wǒmen píngfēn ba. Yígòng duōshao qián?', 'Let us split it. How much is it altogether?'],
    ['小东', '四百块。一人两百。', 'Sìbǎi kuài. Yì rén liǎngbǎi.', 'Four hundred yuan. Two hundred each.'],
    ['小美', '哎呀，我把钱包忘在家里了！手机也没电了！', 'Āiyā, wǒ bǎ qiánbāo wàng zài jiā li le! Shǒujī yě méi diàn le!', 'Oh no, I left my wallet at home! And my phone is dead!'],
    ['小东', '又来了？好吧，我付，但是你欠我一顿饭。', 'Yòu lái le? Hǎo ba, wǒ fù, dànshì nǐ qiàn wǒ yí dùn fàn.', 'Again? All right, I will pay, but you owe me a meal.'],
    ['小美', '没问题。下次我请客！', 'Méi wèntí. Xià cì wǒ qǐngkè!', 'No problem. Next time it is my treat!'],
  ], q: [['How much is the bill?', ['Four hundred yuan', 'Two hundred yuan', 'A thousand yuan']], ['Why can Xiao Mei not pay?', ['She left her wallet at home', 'She has no small change', 'Her card does not work']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>What would you do: 会</h3>
    <p>Chinese has no special “would” form. Use <b>要是</b> or <b>如果</b> for the condition and <b>会</b> or <b>就</b> for the result: <b>要是我有更多时间，我就会多看书。</b></p>
    <h3>Hoping: 希望</h3>
    <p><b>希望</b> + clause = to hope: <b>我希望有一天能实现我的目标。</b> On its own at the start: <b>希望明天天气好</b> = hopefully …</p>
    <h3>First …, then …</h3>
    <p><b>先……然后……</b> = first … then …: <b>我先辞职，然后环游世界。</b></p>`, [
    L('Wishes', [
      ['梦想', 'mèngxiǎng', 'dream (ambition)', 'dream', 'ambition'],
      ['愿望', 'yuànwàng', 'wish', 'desire'],
      ['实现', 'shíxiàn', 'to achieve (come true)', 'to achieve', 'to realise', 'to realize', 'to come true'],
      ['目标', 'mùbiāo', 'goal', 'aim', 'target'],
      ['有一天', 'yǒu yì tiān', 'one day', 'someday'],
      ['希望', 'xīwàng', 'to hope (hope)', 'to hope', 'hope', 'hopefully'],
    ], [
      ['我|的|梦想|是|住|在|海边。', 'wǒ|de|mèngxiǎng|shì|zhù|zài|hǎibiān', 'My dream is to live by the sea.', 'My dream is to live by the seaside.'],
      ['我|希望|有一天|能|实现|我|的|目标。', 'wǒ|xīwàng|yǒu yì tiān|néng|shíxiàn|wǒ|de|mùbiāo', 'I hope I can achieve my goal one day.', 'I hope that one day I can achieve my goal.', 'I hope I will reach my goal one day.', 'I hope one day I can achieve my goal.'],
      ['你|最|大|的|愿望|是|什么？', 'nǐ|zuì|dà|de|yuànwàng|shì|shénme', 'What is your biggest wish?', 'What is your greatest wish?'],
      ['我|很|想|学|弹|吉他。', 'wǒ|hěn|xiǎng|xué|tán|jítā', 'I would really like to learn to play the guitar.', 'I really want to learn to play the guitar.', 'I would like to learn to play the guitar.'],
      ['希望|明天|天气|好。', 'xīwàng|míngtiān|tiānqì|hǎo', 'I hope the weather is good tomorrow.', 'Hopefully the weather will be good tomorrow.', 'I hope the weather will be nice tomorrow.', 'I hope the weather is nice tomorrow.'],
    ]),
    L('What would you do?', [
      ['彩票', 'cǎipiào', 'lottery ticket (lottery)', 'lottery ticket', 'lottery'],
      ['中奖', 'zhòngjiǎng', 'to win a prize', 'to win'],
      ['辞职', 'cízhí', 'to quit (a job)', 'to quit', 'to resign'],
      ['环游世界', 'huányóu shìjiè', 'to travel around the world', 'to travel the world'],
      ['要是', 'yàoshi', 'if (spoken)', 'if', 'in case'],
      ['永远', 'yǒngyuǎn', 'forever', 'always'],
    ], [
      ['要是|你|中了|彩票，|你|会|做|什么？', 'yàoshi|nǐ|zhòngle|cǎipiào|nǐ|huì|zuò|shénme', 'What would you do if you won the lottery?', 'If you won the lottery, what would you do?'],
      ['要是|我|有|更多|时间，|我|就|会|多|看|书。', 'yàoshi|wǒ|yǒu|gèng duō|shíjiān|wǒ|jiù|huì|duō|kàn|shū', 'If I had more time, I would read more.', 'If I had more time, I would read more books.'],
      ['我|会|辞职，|然后|环游世界。', 'wǒ|huì|cízhí|ránhòu|huányóu shìjiè', 'I would quit my job and then travel around the world.', 'I would quit and then travel around the world.', 'I would resign and then travel the world.', 'I would quit my job and then travel the world.'],
      ['如果|可以，|我|想|永远|住|在|农村。', 'rúguǒ|kěyǐ|wǒ|xiǎng|yǒngyuǎn|zhù|zài|nóngcūn', 'If I could, I would like to live in the countryside forever.', 'If possible, I would like to live in the countryside forever.', 'If I could, I would live in the countryside forever.'],
      ['我|什么|都|不|会|改变。', 'wǒ|shénme|dōu|bú|huì|gǎibiàn', 'I would not change anything.', 'I would change nothing.'],
    ]),
    L('The future', [
      ['未来', 'wèilái', 'future'],
      ['职业', 'zhíyè', 'career (profession)', 'career', 'profession', 'occupation', 'job'],
      ['决定', 'juédìng', 'to decide (decision)', 'to decide', 'decision'],
      ['机会', 'jīhuì', 'opportunity', 'chance'],
      ['国外', 'guówài', 'abroad'],
      ['计划', 'jìhuà', 'to plan (plan)', 'to plan', 'plan'],
    ], [
      ['我|还|没|决定|学|什么|专业。', 'wǒ|hái|méi|juédìng|xué|shénme|zhuānyè', 'I have not decided yet what to study.', 'I have not decided what to major in yet.', 'I still have not decided what to study.', 'I have not yet decided what to study.'],
      ['很多|年轻人|去|国外|工作。', 'hěn duō|niánqīngrén|qù|guówài|gōngzuò', 'Many young people go abroad to work.', 'Lots of young people go to work abroad.', 'Many young people go to work abroad.'],
      ['我们|计划|五年|以后|买|房子。', 'wǒmen|jìhuà|wǔ nián|yǐhòu|mǎi|fángzi', 'We plan to buy a house in five years.', 'We are planning to buy a house in five years.', 'We plan to buy a house five years from now.'],
      ['这家|公司|有|很多|发展|机会。', 'zhè jiā|gōngsī|yǒu|hěn duō|fāzhǎn|jīhuì', 'This company has a lot of opportunities for development.', 'This company has many opportunities for growth.', 'This company offers lots of opportunities for development.', 'This company has lots of opportunities for growth.'],
      ['谁|也|不|知道|未来|会|怎么样。', 'shéi|yě|bù|zhīdào|wèilái|huì|zěnmeyàng', 'Nobody knows what the future will be like.', 'No one knows what the future will be like.', 'Nobody knows what will happen in the future.'],
      ['你|以后|想|做|什么|职业？', 'nǐ|yǐhòu|xiǎng|zuò|shénme|zhíyè', 'What career do you want in the future?', 'What job do you want to do in the future?', 'What profession do you want in the future?'],
    ]),
  ], { title: '一百万', lines: [
    ['小娜', '要是你中了一百万，你会做什么？', 'Yàoshi nǐ zhòngle yìbǎi wàn, nǐ huì zuò shénme?', 'If you won a million, what would you do?'],
    ['阿伟', '我先辞职，然后在海边买一个房子。', 'Wǒ xiān cízhí, ránhòu zài hǎibiān mǎi yí ge fángzi.', 'First I would quit my job, then I would buy a house by the sea.'],
    ['小娜', '那你每天做什么呢？', 'Nà nǐ měi tiān zuò shénme ne?', 'Then what would you do every day?'],
    ['阿伟', '钓鱼、看书，还学弹吉他。你呢？', 'Diàoyú, kàn shū, hái xué tán jítā. Nǐ ne?', 'Fish, read, and learn to play the guitar. And you?'],
    ['小娜', '我会先环游世界，然后开一家小书店。', 'Wǒ huì xiān huányóu shìjiè, ránhòu kāi yì jiā xiǎo shūdiàn.', 'I would travel around the world first, then open a small bookshop.'],
    ['阿伟', '那我们得先去买彩票！', 'Nà wǒmen děi xiān qù mǎi cǎipiào!', 'Then first we have to go and buy a lottery ticket!'],
  ], q: [['What would A Wei buy?', ['A house by the sea', 'A bookshop', 'A car']], ['What would Xiao Na open?', ['A small bookshop', 'A restaurant', 'A music school']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>While …, suddenly …</h3>
    <p><b>……的时候</b> = while / when: <b>我骑自行车的时候，突然下雨了。</b> <b>突然</b> = suddenly, <b>幸好</b> = luckily.</p>
    <h3>Reported speech</h3>
    <p>Chinese simply reports the words after <b>说</b>, <b>问</b> or <b>告诉</b>, with no change of tense: <b>她说她会晚一点儿到。</b> <b>他问我住在哪儿。</b></p>
    <h3>Ongoing state: 着</h3>
    <p><b>着</b> after a verb shows a lasting state: <b>带着</b> (carrying), <b>开着</b> (open, switched on).</p>`, [
    L('Accidents', [
      ['事故', 'shìgù', 'accident'],
      ['受伤', 'shòushāng', 'to get hurt', 'to be injured', 'to be hurt', 'injured'],
      ['幸好', 'xìnghǎo', 'luckily', 'fortunately'],
      ['救护车', 'jiùhùchē', 'ambulance'],
      ['警察', 'jǐngchá', 'police (police officer)', 'police', 'police officer', 'policeman'],
      ['突然', 'tūrán', 'suddenly', 'all of a sudden', 'sudden'],
    ], [
      ['我|骑|自行车|的|时候，|突然|下雨|了。', 'wǒ|qí|zìxíngchē|de|shíhou|tūrán|xiàyǔ|le', 'While I was riding my bike, it suddenly started to rain.', 'When I was riding my bike, it suddenly started raining.', 'While I was cycling, it suddenly started to rain.', 'While I was riding my bike, it suddenly started raining.'],
      ['我|摔倒|了，|腿|受伤|了。', 'wǒ|shuāidǎo|le|tuǐ|shòushāng|le', 'I fell over and hurt my leg.', 'I fell and hurt my leg.', 'I fell and injured my leg.'],
      ['有人|叫了|救护车。', 'yǒu rén|jiàole|jiùhùchē', 'Someone called an ambulance.', 'Somebody called an ambulance.'],
      ['幸好|不|太|严重。', 'xìnghǎo|bú|tài|yánzhòng', 'Luckily it was not too serious.', 'Fortunately it was not too serious.', 'Luckily it was not very serious.'],
      ['十分钟|以后|警察|来|了。', 'shí fēnzhōng|yǐhòu|jǐngchá|lái|le', 'The police came ten minutes later.', 'The police arrived ten minutes later.', 'Ten minutes later the police arrived.', 'Ten minutes later the police came.'],
      ['路上|发生了|一起|交通|事故。', 'lù shang|fāshēngle|yì qǐ|jiāotōng|shìgù', 'There was a traffic accident on the road.', 'A traffic accident happened on the road.'],
    ]),
    L('Surprises', [
      ['惊喜', 'jīngxǐ', 'surprise (pleasant)', 'surprise', 'pleasant surprise'],
      ['吃惊', 'chījīng', 'surprised (shocked)', 'surprised', 'shocked', 'amazed'],
      ['相信', 'xiāngxìn', 'to believe'],
      ['碰到', 'pèngdào', 'to run into (meet)', 'to run into', 'to bump into', 'to meet'],
      ['巧', 'qiǎo', 'what a coincidence (lucky timing)', 'coincidence', 'what a coincidence', 'coincidental'],
      ['不可思议', 'bù kě sī yì', 'incredible', 'unbelievable', 'unimaginable'],
    ], [
      ['你|不会|相信|我|在|火车|上|碰到|了|谁！', 'nǐ|bú huì|xiāngxìn|wǒ|zài|huǒchē|shang|pèngdào|le|shéi', 'You will not believe who I ran into on the train!', 'You will not believe who I met on the train!', 'You would not believe who I ran into on the train!'],
      ['真|巧，|十年|以后|我们|又|见面|了。', 'zhēn|qiǎo|shí nián|yǐhòu|wǒmen|yòu|jiànmiàn|le', 'What a coincidence, we met again after ten years.', 'What a coincidence, ten years later we met again.', 'What a coincidence, we met again ten years later.'],
      ['朋友们|给|我|准备了|一个|惊喜|派对。', 'péngyoumen|gěi|wǒ|zhǔnbèile|yí ge|jīngxǐ|pàiduì', 'My friends threw me a surprise party.', 'My friends prepared a surprise party for me.', 'My friends organised a surprise party for me.', 'My friends organized a surprise party for me.'],
      ['听到|这个|消息，|我|很|吃惊。', 'tīngdào|zhège|xiāoxi|wǒ|hěn|chījīng', 'I was very surprised to hear the news.', 'When I heard the news, I was very surprised.', 'I was very surprised when I heard this news.', 'When I heard this news, I was very surprised.'],
      ['这|真|是|一个|不可思议|的|故事。', 'zhè|zhēn|shì|yí ge|bù kě sī yì|de|gùshi', 'This really is an incredible story.', 'This is really an unbelievable story.', 'That is truly an incredible story.', 'This is really an incredible story.'],
    ]),
    L('What people said', [
      ['告诉', 'gàosu', 'to tell'],
      ['问', 'wèn', 'to ask'],
      ['解释', 'jiěshì', 'to explain'],
      ['回答', 'huídá', 'to answer (to reply)', 'to answer', 'to reply', 'answer'],
      ['答应', 'dāying', 'to promise (agree)', 'to promise', 'to agree'],
      ['撒谎', 'sāhuǎng', 'to lie (tell a lie)', 'to lie', 'to tell a lie', 'to tell lies'],
    ], [
      ['她|说|她|会|晚|一点儿|到。', 'tā|shuō|tā|huì|wǎn|yìdiǎnr|dào', 'She said she would be a little late.', 'She said she would arrive a bit late.', 'She said that she would be a bit late.', 'She said she would be a bit late.'],
      ['他|问|我|住|在|哪儿。', 'tā|wèn|wǒ|zhù|zài|nǎr', 'He asked me where I live.', 'He asked me where I lived.'],
      ['他|给|我|解释了|怎么|去|火车站。', 'tā|gěi|wǒ|jiěshìle|zěnme|qù|huǒchēzhàn', 'He explained to me how to get to the train station.', 'He explained how to get to the station.', 'He explained to me how to get to the station.'],
      ['她|没有|回答|我|的|短信。', 'tā|méiyǒu|huídá|wǒ|de|duǎnxìn', 'She did not answer my text message.', 'She did not reply to my message.', 'She did not answer my message.', 'She did not reply to my text.'],
      ['你|答应|过|我|不|撒谎|的。', 'nǐ|dāying|guo|wǒ|bù|sāhuǎng|de', 'You promised me you would not lie.', 'You promised me not to lie.', 'You promised that you would not lie.'],
      ['他|告诉|我|他|要|搬家|了。', 'tā|gàosu|wǒ|tā|yào|bānjiā|le', 'He told me he is going to move house.', 'He told me he was going to move.', 'He told me that he is moving.', 'He told me he is moving.'],
    ]),
  ], { title: '奇怪的一天', lines: [
    ['安安', '你周末过得怎么样？', 'Nǐ zhōumò guò de zěnmeyàng?', 'How was your weekend?'],
    ['小博', '你不会相信的。星期六我在河边骑自行车，突然摔倒了。', 'Nǐ bú huì xiāngxìn de. Xīngqīliù wǒ zài hébiān qí zìxíngchē, tūrán shuāidǎo le.', 'You will not believe it. On Saturday I was riding my bike by the river and suddenly I fell.'],
    ['安安', '哎呀！你受伤了吗？', 'Āiyā! Nǐ shòushāng le ma?', 'Oh no! Did you get hurt?'],
    ['小博', '一点儿。可是你知道谁帮了我吗？我的小学老师！', 'Yìdiǎnr. Kěshì nǐ zhīdào shéi bāngle wǒ ma? Wǒ de xiǎoxué lǎoshī!', 'A little. But do you know who helped me? My primary school teacher!'],
    ['安安', '真的吗？这么多年以后？', 'Zhēn de ma? Zhème duō nián yǐhòu?', 'Really? After so many years?'],
    ['小博', '是啊。他说他记得我，因为我上课总是迟到。', 'Shì a. Tā shuō tā jìde wǒ, yīnwèi wǒ shàngkè zǒngshì chídào.', 'Yes. He said he remembered me, because I was always late for class.'],
  ], q: [['What happened to Xiao Bo?', ['He fell off his bike', 'He lost his wallet', 'He missed the train']], ['Who helped him?', ['His old primary school teacher', 'A police officer', 'His neighbour']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>Should and had better</h3>
    <p><b>应该</b> = should: <b>你应该多休息。</b> <b>最好</b> = had better / it is best to: <b>你最好每天睡八个小时。</b></p>
    <h3>If I were you</h3>
    <p><b>要是我是你，我会……</b> = If I were you, I would …: <b>要是我是你，我会跟老板谈谈。</b></p>
    <h3>Doing something briefly</h3>
    <p>Doubling a verb softens it: <b>谈谈</b> (have a talk), <b>试试</b> (give it a try), <b>看看</b> (take a look). <b>一下</b> after a verb does the same.</p>`, [
    L('Giving advice', [
      ['建议', 'jiànyì', 'advice (to suggest)', 'advice', 'suggestion', 'to suggest'],
      ['最好', 'zuìhǎo', 'had better (it is best to)', 'had better', 'it is best to', 'best'],
      ['别', 'bié', 'do not (don\'t)', 'do not'],
      ['试试', 'shìshi', 'to give it a try', 'to try', 'try'],
      ['放松', 'fàngsōng', 'to relax'],
      ['劝', 'quàn', 'to advise (urge)', 'to advise', 'to urge', 'to persuade'],
    ], [
      ['你|应该|少|工作，|多|休息。', 'nǐ|yīnggāi|shǎo|gōngzuò|duō|xiūxi', 'You should work less and rest more.'],
      ['要是|我|是|你，|我|会|跟|老板|谈谈。', 'yàoshi|wǒ|shì|nǐ|wǒ|huì|gēn|lǎobǎn|tántan', 'If I were you, I would talk to the boss.', 'If I were you, I would have a talk with the boss.', 'If I were you, I would speak to the boss.'],
      ['别|担心，|一切|都|会|好|的。', 'bié|dānxīn|yíqiè|dōu|huì|hǎo|de', 'Do not worry, everything will be fine.', 'Do not worry, everything will be all right.', 'Do not worry, everything will be OK.'],
      ['你|最好|每天|睡|八个|小时。', 'nǐ|zuìhǎo|měi tiān|shuì|bā ge|xiǎoshí', 'You had better sleep eight hours a day.', 'You had better sleep eight hours every day.', 'It is best to sleep eight hours a day.'],
      ['你|能|给|我|一些|建议|吗？', 'nǐ|néng|gěi|wǒ|yìxiē|jiànyì|ma', 'Can you give me some advice?', 'Could you give me some advice?', 'Can you give me some suggestions?'],
      ['试试|放松|一下。', 'shìshi|fàngsōng|yíxià', 'Try to relax a little.', 'Try to relax a bit.', 'Try relaxing a little.'],
      ['我|劝|他|别|抽烟，|他|不|听。', 'wǒ|quàn|tā|bié|chōuyān|tā|bù|tīng', 'I advised him not to smoke, but he does not listen.', 'I told him not to smoke, but he does not listen.', 'I urged him not to smoke, but he will not listen.', 'I advised him not to smoke, but he will not listen.'],
    ]),
    L('Stress and problems', [
      ['压力', 'yālì', 'pressure (stress)', 'pressure', 'stress'],
      ['解决', 'jiějué', 'to solve', 'to resolve', 'to sort out'],
      ['办法', 'bànfǎ', 'way (solution)', 'way', 'solution', 'method'],
      ['烦', 'fán', 'annoyed (annoying)', 'annoyed', 'annoying', 'fed up'],
      ['受不了', 'shòu bu liǎo', 'cannot stand', 'cannot bear', 'cannot take it'],
      ['心情', 'xīnqíng', 'mood'],
    ], [
      ['我|工作|压力|很|大。', 'wǒ|gōngzuò|yālì|hěn|dà', 'I am under a lot of pressure at work.', 'I have a lot of stress at work.', 'My work is very stressful.', 'I am under a lot of stress at work.'],
      ['每个|问题|都|有|解决|的|办法。', 'měi ge|wèntí|dōu|yǒu|jiějué|de|bànfǎ', 'Every problem has a solution.', 'There is a solution to every problem.', 'There is a way to solve every problem.'],
      ['我们|得|尽快|解决|这个|问题。', 'wǒmen|děi|jǐnkuài|jiějué|zhège|wèntí', 'We have to solve this problem as soon as possible.', 'We must solve this problem as soon as possible.'],
      ['我|真|受不了|了！', 'wǒ|zhēn|shòu bu liǎo|le', 'I really cannot stand it any more!', 'I really cannot stand it anymore!', 'I really cannot take it any more!', 'I really cannot take it anymore!'],
      ['今天|我|心情|不|好，|什么|都|很|烦。', 'jīntiān|wǒ|xīnqíng|bù|hǎo|shénme|dōu|hěn|fán', 'I am in a bad mood today, everything is annoying.', 'I am in a bad mood today and everything annoys me.', 'Today I am in a bad mood, everything is annoying.', 'Today I am in a bad mood and everything annoys me.'],
    ]),
    L('Recommendations', [
      ['值得', 'zhíde', 'to be worth', 'worth', 'to be worth it'],
      ['一定要', 'yídìng yào', 'be sure to (must)', 'be sure to', 'must', 'definitely'],
      ['避开', 'bìkāi', 'to avoid'],
      ['提醒', 'tíxǐng', 'to remind (warn)', 'to remind', 'to warn'],
      ['危险', 'wēixiǎn', 'dangerous', 'danger'],
      ['高峰', 'gāofēng', 'rush hour (peak)', 'rush hour', 'peak', 'peak hours'],
    ], [
      ['去|北京|一定要|去|长城。', 'qù|Běijīng|yídìng yào|qù|Chángchéng', 'If you go to Beijing, be sure to visit the Great Wall.', 'When you go to Beijing, you must go to the Great Wall.', 'If you go to Beijing, you must visit the Great Wall.', 'If you go to Beijing, you must go to the Great Wall.'],
      ['这部|电影|值得|看。', 'zhè bù|diànyǐng|zhíde|kàn', 'This film is worth watching.', 'This movie is worth watching.', 'This film is worth seeing.', 'This movie is worth seeing.'],
      ['最好|避开|上下班|高峰。', 'zuìhǎo|bìkāi|shàngxiàbān|gāofēng', 'It is best to avoid the rush hour.', 'You had better avoid rush hour.', 'It is best to avoid rush hour.', 'You had better avoid the rush hour.'],
      ['他们|提醒|我们|那条|路|很|危险。', 'tāmen|tíxǐng|wǒmen|nà tiáo|lù|hěn|wēixiǎn', 'They warned us that the road is very dangerous.', 'They warned us that the road is dangerous.', 'They warned us that road was dangerous.', 'They warned us that the road was very dangerous.'],
      ['谢谢|你|的|推荐，|那家|饭馆|特别|好。', 'xièxie|nǐ|de|tuījiàn|nà jiā|fànguǎn|tèbié|hǎo', 'Thanks for the recommendation, that restaurant was really good.', 'Thank you for the recommendation, that restaurant was excellent.', 'Thanks for your recommendation, that restaurant was especially good.', 'Thanks for the recommendation, that restaurant is really good.'],
    ]),
  ], { title: '工作太多', lines: [
    ['小兰', '你看起来很累。怎么了？', 'Nǐ kàn qǐlái hěn lèi. Zěnme le?', 'You look tired. What is wrong?'],
    ['小李', '工作太多了。我每天工作到晚上十点，也睡不好。', 'Gōngzuò tài duō le. Wǒ měi tiān gōngzuò dào wǎnshang shí diǎn, yě shuì bu hǎo.', 'There is too much work. I work until ten every night, and I do not sleep well either.'],
    ['小兰', '要是我是你，我会跟老板谈谈。这样下去你受不了的。', 'Yàoshi wǒ shì nǐ, wǒ huì gēn lǎobǎn tántan. Zhèyàng xiàqù nǐ shòu bu liǎo de.', 'If I were you, I would talk to the boss. You cannot keep going like this.'],
    ['小李', '我怕他会生气。', 'Wǒ pà tā huì shēngqì.', 'I am afraid he will get angry.'],
    ['小兰', '别担心。好老板知道，太累的人容易犯错误。', 'Bié dānxīn. Hǎo lǎobǎn zhīdào, tài lèi de rén róngyì fàn cuòwù.', 'Do not worry. A good boss knows that people who are too tired make mistakes easily.'],
    ['小李', '你说得对。明天我就去跟他说。谢谢你的建议！', 'Nǐ shuō de duì. Míngtiān wǒ jiù qù gēn tā shuō. Xièxie nǐ de jiànyì!', 'You are right. I will go and tell him tomorrow. Thanks for the advice!'],
  ], q: [['What is Xiao Li\'s problem?', ['He has too much work', 'He lost his job', 'He argued with Xiao Lan']], ['What does Xiao Lan advise?', ['To talk to the boss', 'To quit his job', 'To work at night']]] }),
);

Object.assign(C.gloss, {
  "一下": "a bit / for a moment",
  "一个月": "one month",
  "一些": "some",
  "一件": "one (item of clothing)",
  "一切": "everything",
  "一千": "one thousand",
  "一半": "half",
  "一场": "one (performance)",
  "一定": "definitely / surely",
  "一年": "one year",
  "一座": "one (bridge or building)",
  "一月": "January",
  "一本": "one (book)",
  "一章": "one chapter",
  "一般": "usually / generally",
  "一辆": "one (vehicle)",
  "三到五天": "three to five days",
  "三天": "three days",
  "上下班": "going to and from work",
  "上个月": "last month",
  "下个星期五": "next Friday",
  "不会": "will not / cannot",
  "不好意思": "sorry / excuse me",
  "不是": "is not",
  "不远": "not far",
  "专业": "major (subject of study)",
  "东西": "thing / things",
  "两个月": "two months",
  "两天": "two days",
  "两年": "two years",
  "严重": "serious",
  "中了": "won (a prize)",
  "为": "for",
  "为了": "for / for the sake of",
  "之间": "between",
  "也": "also / too",
  "买了": "bought",
  "五年": "five years",
  "五折": "half price (50% off)",
  "交": "to pay (a bill)",
  "交通": "traffic",
  "今年": "this year",
  "仔细": "carefully",
  "付款": "to pay",
  "例外": "exception",
  "借书": "to borrow books",
  "停不下来": "cannot stop",
  "停车": "to park",
  "八个": "eight",
  "八点": "eight o'clock",
  "公园": "park",
  "公民": "citizen",
  "准备了": "prepared",
  "别人": "other people",
  "别的": "other / another",
  "十八岁": "eighteen years old",
  "十分钟": "ten minutes",
  "十年": "ten years",
  "历史": "history",
  "参加": "to take part in / attend",
  "参加了": "took part in / signed up for",
  "又": "again",
  "发展": "development / to develop",
  "发生了": "happened",
  "句子": "sentence",
  "只是": "only / just",
  "叫了": "called",
  "合适": "suitable / to fit",
  "吉他": "guitar",
  "听到": "to hear",
  "吸烟": "to smoke",
  "周末": "weekend",
  "国家": "country",
  "堵": "congested / jammed",
  "复习": "to revise / review",
  "太多": "too much / too many",
  "夹克": "jacket",
  "完成": "to complete / finish",
  "实行": "to put into effect",
  "室内": "indoors",
  "家庭": "family",
  "家里": "at home",
  "少": "less / few",
  "尽快": "as soon as possible",
  "带": "to come with / to bring",
  "带着": "carrying",
  "帮": "to help",
  "幅": "(measure word for paintings)",
  "年满": "aged (at least)",
  "年轻人": "young people",
  "开幕式": "opening ceremony",
  "弹": "to play (an instrument)",
  "当": "to work as / to be",
  "很多": "many / a lot",
  "怎么": "how",
  "怕": "to be afraid",
  "您": "you (polite)",
  "想不想": "would you like to",
  "或者": "or",
  "战争": "war",
  "所有": "all",
  "才": "only then / not until",
  "打": "to hit / to apply (a discount)",
  "打扫": "to clean",
  "扫码": "to scan a (QR) code",
  "捐了": "donated",
  "捐款": "donation",
  "换货": "to exchange goods",
  "摔倒": "to fall over",
  "收容所": "shelter",
  "收据": "receipt",
  "改变": "to change",
  "新": "new",
  "旧": "old",
  "时期": "period (of time)",
  "时间": "time",
  "更多": "more",
  "最后": "last / final",
  "月底": "end of the month",
  "有人": "someone",
  "有的": "some",
  "朋友们": "friends",
  "服务": "service",
  "本人": "in person / oneself",
  "桥": "bridge",
  "楼上": "upstairs",
  "正在": "in the middle of (doing)",
  "每": "every",
  "每个": "every / each",
  "每个月": "every month",
  "没有": "not have / did not",
  "派对": "party",
  "消息": "news",
  "演": "to act / perform",
  "然后": "then / afterwards",
  "特别": "especially / particularly",
  "犯": "to make (a mistake)",
  "班上": "in the class",
  "用来": "to be used for",
  "看了": "watched / saw",
  "看完": "finished reading / watching",
  "真": "really",
  "眼": "eye / glance",
  "睡不着": "cannot fall asleep",
  "知道": "to know",
  "离": "from (distance)",
  "租了": "rented",
  "笔": "(measure word for sums of money)",
  "第一": "first",
  "签": "to sign",
  "精彩": "exciting / wonderful",
  "编程": "programming",
  "能不能": "could you / can or cannot",
  "被": "(marks the passive) by",
  "见面": "to meet",
  "解释了": "explained",
  "讨厌": "to hate / dislike",
  "让": "to make / let",
  "讲": "to tell / be about",
  "谁": "who / anyone",
  "谈谈": "to have a talk",
  "赚": "to earn",
  "超速": "to speed",
  "路上": "on the way / on the road",
  "这家": "this (shop / company)",
  "这部": "this (film)",
  "这里": "here",
  "这首": "this (poem / song)",
  "退": "to return / give back",
  "送": "to give (as a present)",
  "通过了": "passed",
  "那天": "that day",
  "那家": "that (shop / restaurant)",
  "那条": "that (road)",
  "都": "all / both",
  "重要": "important",
  "长城": "the Great Wall",
  "黑暗": "dark",
});

C.sources.push('Chinese Testing International: HSK levels 3–4 vocabulary and grammar scope');
})();
