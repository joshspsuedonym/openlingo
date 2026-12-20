// OpenLingo: Chinese course, part 5 (CEFR B2, about HSK 4–5). Adds units 31–40, each with three lessons, tips and a longer story.
// Same formats as zh.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.zh;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>Formal written words</h3>
    <p>Work Chinese uses more two-character, written-style words: <b>提交</b> (to submit) for 交, <b>达到</b> (to reach) for 到, <b>具有</b> (to possess) for 有. You will meet them in emails and job ads.</p>
    <h3>During: 在……期间 / 在……中</h3>
    <p><b>在这三年中</b> = during these three years. <b>在……方面</b> = in the area of: <b>在管理方面有经验</b> (experienced in management).</p>
    <h3>Not only … but also: 不但……而且……</h3>
    <p><b>他不但有经验，而且很负责。</b> = He not only has experience but is also very responsible.</p>`, [
    L('Applying', [
      ['简历', 'jiǎnlì', 'CV (résumé)', 'CV', 'résumé', 'resume'],
      ['求职信', 'qiúzhíxìn', 'cover letter'],
      ['技能', 'jìnéng', 'skill', 'skills'],
      ['应聘者', 'yìngpìnzhě', 'applicant (candidate)', 'applicant', 'candidate'],
      ['提交', 'tíjiāo', 'to submit', 'to hand in'],
      ['责任', 'zérèn', 'responsibility'],
    ], [
      ['请|在|星期五|以前|发|简历|和|求职信。', 'qǐng|zài|xīngqīwǔ|yǐqián|fā|jiǎnlì|hé|qiúzhíxìn', 'Please send your CV and cover letter before Friday.', 'Please send a CV and cover letter by Friday.', 'Please send your résumé and cover letter before Friday.', 'Please send your resume and cover letter by Friday.'],
      ['你们|希望|应聘者|有|什么|技能？', 'nǐmen|xīwàng|yìngpìnzhě|yǒu|shénme|jìnéng', 'What skills do you want applicants to have?', 'What skills do you hope candidates have?', 'What skills do you expect applicants to have?'],
      ['我|在|管理|团队|方面|有|经验。', 'wǒ|zài|guǎnlǐ|tuánduì|fāngmiàn|yǒu|jīngyàn', 'I have experience in managing a team.', 'I have experience managing a team.', 'I have experience in team management.'],
      ['我|两个|星期|前|提交了|申请，|可是|还|没有|回复。', 'wǒ|liǎng ge|xīngqī|qián|tíjiāole|shēnqǐng|kěshì|hái|méiyǒu|huífù', 'I submitted my application two weeks ago, but there is still no reply.', 'I submitted the application two weeks ago, but have not had a reply yet.', 'I submitted my application two weeks ago, but there has been no reply yet.'],
      ['这个|职位|责任|很|大。', 'zhège|zhíwèi|zérèn|hěn|dà', 'This position carries a lot of responsibility.', 'This position has great responsibility.', 'This job carries a lot of responsibility.'],
    ]),
    L('Getting ahead', [
      ['升职', 'shēngzhí', 'to be promoted (promotion)', 'promotion', 'to be promoted', 'to get promoted'],
      ['加薪', 'jiāxīn', 'pay rise (raise)', 'pay rise', 'raise', 'to get a raise'],
      ['谈判', 'tánpàn', 'to negotiate (negotiation)', 'to negotiate', 'negotiation', 'negotiations'],
      ['业绩', 'yèjì', 'performance (results)', 'performance', 'results', 'achievements'],
      ['达到', 'dádào', 'to reach (meet)', 'to reach', 'to meet', 'to achieve'],
      ['团队', 'tuánduì', 'team'],
    ], [
      ['她|工作|三年|以后|升职|了。', 'tā|gōngzuò|sān nián|yǐhòu|shēngzhí|le', 'She was promoted after working for three years.', 'After three years of work she was promoted.', 'She got a promotion after working three years.'],
      ['我|想|跟|老板|谈判|加薪|的|事。', 'wǒ|xiǎng|gēn|lǎobǎn|tánpàn|jiāxīn|de|shì', 'I want to negotiate a raise with the boss.', 'I want to negotiate a pay rise with my boss.', 'I would like to negotiate a raise with the boss.'],
      ['老板|对|我|的|业绩|很|满意。', 'lǎobǎn|duì|wǒ|de|yèjì|hěn|mǎnyì', 'The boss is very satisfied with my performance.', 'The boss is very happy with my results.', 'My boss is very pleased with my performance.'],
      ['这个|季度|我们|没有|达到|目标。', 'zhège|jìdù|wǒmen|méiyǒu|dádào|mùbiāo', 'We did not reach our target this quarter.', 'This quarter we did not meet our goal.', 'We did not meet the target this quarter.'],
      ['我们|团队|的|气氛|很|好。', 'wǒmen|tuánduì|de|qìfēn|hěn|hǎo', 'The atmosphere in our team is very good.', 'Our team has a very good atmosphere.', 'There is a very good atmosphere in our team.'],
    ]),
    L('Changing jobs', [
      ['跳槽', 'tiàocáo', 'to change jobs (switch employer)', 'to change jobs', 'to switch jobs'],
      ['转行', 'zhuǎnháng', 'to change careers (switch fields)', 'to change careers', 'to switch careers', 'to change fields'],
      ['挑战', 'tiǎozhàn', 'challenge (to challenge)', 'challenge', 'to challenge'],
      ['稳定', 'wěndìng', 'stable (steady)', 'stable', 'steady', 'stability'],
      ['行业', 'hángyè', 'industry (sector)', 'industry', 'sector', 'field'],
      ['自由职业', 'zìyóu zhíyè', 'freelance work (freelancing)', 'freelance work', 'freelancing', 'freelance'],
    ], [
      ['他|去年|跳槽|到|一家|外国|公司。', 'tā|qùnián|tiàocáo|dào|yì jiā|wàiguó|gōngsī', 'Last year he moved to a foreign company.', 'Last year he switched jobs to a foreign company.', 'He changed jobs last year and joined a foreign company.'],
      ['我|在|考虑|转行|做|设计。', 'wǒ|zài|kǎolǜ|zhuǎnháng|zuò|shèjì', 'I am thinking about switching careers to design.', 'I am considering changing careers to do design.', 'I am thinking of changing careers to work in design.'],
      ['新|工作|对|我|来说|是|一个|很|大|的|挑战。', 'xīn|gōngzuò|duì|wǒ|láishuō|shì|yí ge|hěn|dà|de|tiǎozhàn', 'The new job is a big challenge for me.', 'For me the new job is a big challenge.', 'The new job is a great challenge for me.'],
      ['政府|工作|很|稳定，|但是|工资|不|高。', 'zhèngfǔ|gōngzuò|hěn|wěndìng|dànshì|gōngzī|bù|gāo', 'Government jobs are very stable, but the pay is not high.', 'A government job is very stable, but the salary is not high.', 'Government work is stable, but the pay is low.'],
      ['这个|行业|发展|得|很|快。', 'zhège|hángyè|fāzhǎn|de|hěn|kuài', 'This industry is developing very fast.', 'This industry is growing very quickly.', 'This sector is developing very quickly.'],
      ['做|自由职业|很|自由，|可是|收入|不|稳定。', 'zuò|zìyóu zhíyè|hěn|zìyóu|kěshì|shōurù|bù|wěndìng', 'Freelancing gives you a lot of freedom, but the income is not stable.', 'Freelance work is very free, but the income is unstable.', 'Freelancing is very free, but the income is not steady.'],
    ]),
  ], { title: '谈加薪', lines: [
    ['李娜', '王经理，您有五分钟吗？我想跟您谈谈我的工资。', 'Wáng jīnglǐ, nín yǒu wǔ fēnzhōng ma? Wǒ xiǎng gēn nín tántan wǒ de gōngzī.', 'Manager Wang, do you have five minutes? I would like to talk to you about my salary.'],
    ['王经理', '当然，请坐。怎么了？', 'Dāngrán, qǐng zuò. Zěnme le?', 'Of course, please sit down. What is it?'],
    ['李娜', '我在这里工作三年了。在这三年中，我负责了两个大项目。', 'Wǒ zài zhèlǐ gōngzuò sān nián le. Zài zhè sān nián zhōng, wǒ fùzéle liǎng ge dà xiàngmù.', 'I have worked here for three years. During these three years I have been in charge of two big projects.'],
    ['王经理', '对，客户都很满意。', 'Duì, kèhù dōu hěn mǎnyì.', 'Yes, the clients were all very satisfied.'],
    ['李娜', '所以我觉得我应该加薪百分之十五。', 'Suǒyǐ wǒ juéde wǒ yīnggāi jiāxīn bǎi fēn zhī shíwǔ.', 'So I think I should get a fifteen percent raise.'],
    ['王经理', '百分之十五太多了。今年的预算已经用完了。', 'Bǎi fēn zhī shíwǔ tài duō le. Jīnnián de yùsuàn yǐjīng yòngwán le.', 'Fifteen percent is too much. This year\'s budget has already been used up.'],
    ['李娜', '我明白。不过，另一家公司给了我一个工作机会。', 'Wǒ míngbai. Búguò, lìng yì jiā gōngsī gěile wǒ yí ge gōngzuò jīhuì.', 'I understand. However, another company has offered me a job.'],
    ['王经理', '嗯……我们现在可以加百分之十，明年一月再加百分之五。', 'Ǹg…… Wǒmen xiànzài kěyǐ jiā bǎi fēn zhī shí, míngnián yī yuè zài jiā bǎi fēn zhī wǔ.', 'Hmm… We can give you ten percent now, and another five percent next January.'],
  ], q: [['Why does Li Na think she deserves a raise?', ['She has led two big projects', 'She is moving house', 'She works at weekends']], ['What does the manager say about the budget?', ['It has already been used up', 'It is bigger this year', 'It is a secret']], ['What does he finally offer?', ['Ten percent now and five more in January', 'Fifteen percent now', 'Nothing at all']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>According to: 根据 and 据说</h3>
    <p><b>根据</b> + source = according to: <b>根据调查</b>. <b>据说</b> = it is said / allegedly, used for things nobody has proved. <b>据报道</b> = according to reports.</p>
    <h3>The more … the more: 越……越……</h3>
    <p>You know <b>越来越</b>. With two verbs: <b>假新闻传得越快，越难纠正。</b> = the faster fake news spreads, the harder it is to correct.</p>
    <h3>Approximate numbers</h3>
    <p><b>几千</b> (several thousand), <b>上万</b> (tens of thousands), <b>十多万</b> (over a hundred thousand).</p>`, [
    L('The news', [
      ['标题', 'biāotí', 'headline (title)', 'headline', 'title'],
      ['据说', 'jùshuō', 'it is said (allegedly)', 'it is said', 'allegedly', 'reportedly'],
      ['来源', 'láiyuán', 'source'],
      ['假新闻', 'jiǎ xīnwén', 'fake news'],
      ['发表', 'fābiǎo', 'to publish (post)', 'to publish', 'to post'],
      ['根据', 'gēnjù', 'according to (based on)', 'according to', 'based on'],
    ], [
      ['根据|最新|消息，|这条|路|关闭|了。', 'gēnjù|zuìxīn|xiāoxi|zhè tiáo|lù|guānbì|le', 'According to the latest news, this road has been closed.', 'According to the latest news, the road is closed.'],
      ['标题|很|吸引|人，|但是|文章|很|无聊。', 'biāotí|hěn|xīyǐn|rén|dànshì|wénzhāng|hěn|wúliáo', 'The headline was very eye-catching, but the article was boring.', 'The headline is very attractive, but the article is boring.', 'The headline grabs people, but the article is very boring.'],
      ['据说|那个|官员|收了|贿赂。', 'jùshuō|nàge|guānyuán|shōule|huìlù', 'That official allegedly took a bribe.', 'It is said that that official took bribes.', 'Allegedly that official accepted a bribe.'],
      ['分享|新闻|以前，|我|总是|先|查|来源。', 'fēnxiǎng|xīnwén|yǐqián|wǒ|zǒngshì|xiān|chá|láiyuán', 'Before sharing news, I always check the source first.', 'I always check the source before I share news.'],
      ['假新闻|比|真|新闻|传|得|快。', 'jiǎ xīnwén|bǐ|zhēn|xīnwén|chuán|de|kuài', 'Fake news spreads faster than real news.'],
      ['他|在|网上|发表了|一篇|文章。', 'tā|zài|wǎngshàng|fābiǎole|yì piān|wénzhāng', 'He published an article online.', 'He posted an article online.'],
    ]),
    L('Social networks', [
      ['社交媒体', 'shèjiāo méitǐ', 'social media'],
      ['帖子', 'tiězi', 'post (online)', 'post'],
      ['粉丝', 'fěnsī', 'fans (followers)', 'fans', 'followers', 'fan'],
      ['评论', 'pínglùn', 'comment (to comment)', 'comment', 'comments', 'to comment', 'review'],
      ['上瘾', 'shàngyǐn', 'to be addicted (addiction)', 'to be addicted', 'addicted', 'addiction'],
      ['隐私', 'yǐnsī', 'privacy'],
    ], [
      ['我|花|太多|时间|在|社交媒体|上。', 'wǒ|huā|tài duō|shíjiān|zài|shèjiāo méitǐ|shang', 'I spend too much time on social media.'],
      ['她|的|帖子|有|几千|条|评论。', 'tā|de|tiězi|yǒu|jǐ qiān|tiáo|pínglùn', 'Her post has several thousand comments.', 'Her post has thousands of comments.'],
      ['他|有|十多万|个|粉丝。', 'tā|yǒu|shí duō wàn|ge|fěnsī', 'He has over a hundred thousand followers.', 'He has more than a hundred thousand fans.', 'He has more than a hundred thousand followers.'],
      ['很多|年轻人|玩|手机|上瘾。', 'hěn duō|niánqīngrén|wán|shǒujī|shàngyǐn', 'Many young people are addicted to their phones.', 'Lots of young people are addicted to their phones.'],
      ['我|很|担心|网上|的|隐私|问题。', 'wǒ|hěn|dānxīn|wǎngshàng|de|yǐnsī|wèntí', 'I am very worried about privacy online.', 'I am very worried about online privacy.', 'I worry a lot about privacy on the internet.'],
    ]),
    L('Public opinion', [
      ['公众', 'gōngzhòng', 'the public', 'public'],
      ['调查', 'diàochá', 'survey (investigation)', 'survey', 'investigation', 'poll', 'to investigate'],
      ['大多数', 'dàduōshù', 'the majority (most)', 'the majority', 'majority', 'most'],
      ['少数', 'shǎoshù', 'minority (a few)', 'minority', 'a few', 'a small number'],
      ['态度', 'tàidu', 'attitude'],
      ['影响', 'yǐngxiǎng', 'influence (to affect)', 'influence', 'to affect', 'effect', 'impact'],
    ], [
      ['根据|调查，|大多数|人|支持|新|法律。', 'gēnjù|diàochá|dàduōshù|rén|zhīchí|xīn|fǎlǜ', 'According to the survey, most people support the new law.', 'According to the poll, the majority of people support the new law.'],
      ['少数|人|认为|这个|法律|不|公平。', 'shǎoshù|rén|rènwéi|zhège|fǎlǜ|bù|gōngpíng', 'A minority think this law is unfair.', 'A few people think the law is unfair.', 'A minority of people think this law is unfair.'],
      ['媒体|对|公众|的|影响|很|大。', 'méitǐ|duì|gōngzhòng|de|yǐngxiǎng|hěn|dà', 'The media have a big influence on the public.', 'The media has a great influence on the public.', 'The influence of the media on the public is very big.'],
      ['你|对|这件|事|是|什么|态度？', 'nǐ|duì|zhè jiàn|shì|shì|shénme|tàidu', 'What is your attitude to this?', 'What is your attitude towards this matter?', 'What is your position on this?'],
      ['政府|还|没有|告诉|公众|结果。', 'zhèngfǔ|hái|méiyǒu|gàosu|gōngzhòng|jiéguǒ', 'The government has not told the public the result yet.', 'The government still has not told the public the outcome.'],
    ]),
  ], { title: '一条假新闻', lines: [
    ['小马', '你看到了吗？网上说从明天开始坐公共汽车免费！', 'Nǐ kàndào le ma? Wǎngshàng shuō cóng míngtiān kāishǐ zuò gōnggòng qìchē miǎnfèi!', 'Did you see? It says online that from tomorrow the buses will be free!'],
    ['小雪', '在哪儿看到的？', 'Zài nǎr kàndào de?', 'Where did you see that?'],
    ['小马', '在一个网站上。已经有几千人转发了。', 'Zài yí ge wǎngzhàn shang. Yǐjīng yǒu jǐ qiān rén zhuǎnfā le.', 'On a website. Several thousand people have already shared it.'],
    ['小雪', '我怀疑。你查过来源吗？', 'Wǒ huáiyí. Nǐ cháguo láiyuán ma?', 'I doubt it. Did you check the source?'],
    ['小马', '嗯……没有。不过标题看起来很正式。', 'Ǹg…… méiyǒu. Búguò biāotí kàn qǐlái hěn zhèngshì.', 'Er… no. But the headline looks very official.'],
    ['小雪', '你看看市政府的网站。上面什么都没有。', 'Nǐ kànkan shì zhèngfǔ de wǎngzhàn. Shàngmiàn shénme dōu méiyǒu.', 'Have a look at the city government website. There is nothing about it there.'],
    ['小马', '你说得对。而且那个网站是两天前才建的。', 'Nǐ shuō de duì. Érqiě nàge wǎngzhàn shì liǎng tiān qián cái jiàn de.', 'You are right. And that website was only set up two days ago.'],
    ['小雪', '你看，假新闻总是比真新闻传得快。', 'Nǐ kàn, jiǎ xīnwén zǒngshì bǐ zhēn xīnwén chuán de kuài.', 'You see, fake news always spreads faster than real news.'],
  ], q: [['What did the news say?', ['That buses would be free', 'That the city would close', 'That prices would rise']], ['What does Xiao Xue ask?', ['Whether he checked the source', 'Whether he bought a ticket', 'Whether he wrote the story']], ['What did they find out about the website?', ['It was set up two days ago', 'It belongs to the city', 'It is very old']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>Results: 结果 and 发现</h3>
    <p><b>研究发现……</b> = research has found that … <b>结果表明……</b> = the results show that … These are standard in news about science.</p>
    <h3>Percentages: 百分之</h3>
    <p>Say the whole first: <b>百分之三十</b> = 30% (“thirty parts of a hundred”). <b>百分之百</b> = 100%, completely.</p>
    <h3>The more … the more</h3>
    <p><b>越早越好</b> = the sooner the better. <b>越来越多的孩子</b> = more and more children.</p>`, [
    L('Research', [
      ['研究', 'yánjiū', 'research (to study)', 'research', 'study', 'to research', 'to study'],
      ['科学家', 'kēxuéjiā', 'scientist'],
      ['发现', 'fāxiàn', 'to discover (find)', 'to discover', 'to find', 'discovery'],
      ['证据', 'zhèngjù', 'evidence (proof)', 'evidence', 'proof'],
      ['结果', 'jiéguǒ', 'result (outcome)', 'result', 'outcome', 'as a result'],
      ['实验', 'shíyàn', 'experiment'],
    ], [
      ['新|的|研究|发现，|睡觉|会|影响|记忆力。', 'xīn|de|yánjiū|fāxiàn|shuìjiào|huì|yǐngxiǎng|jìyìlì', 'New research has found that sleep affects memory.', 'A new study found that sleep affects memory.', 'New research has discovered that sleep affects memory.'],
      ['科学家|发现了|一种|新|的|细菌。', 'kēxuéjiā|fāxiànle|yì zhǒng|xīn|de|xìjūn', 'Scientists have discovered a new kind of bacteria.', 'Scientists discovered a new type of bacteria.', 'Scientists have found a new kind of bacteria.'],
      ['没有|证据|证明|这种|药|有用。', 'méiyǒu|zhèngjù|zhèngmíng|zhè zhǒng|yào|yǒuyòng', 'There is no evidence that this medicine works.', 'There is no proof that this medicine is useful.', 'There is no evidence to prove this medicine works.'],
      ['研究|结果|明年|才|会|发表。', 'yánjiū|jiéguǒ|míngnián|cái|huì|fābiǎo', 'The results of the research will not be published until next year.', 'The research results will only be published next year.', 'The results of the study will only be published next year.'],
      ['实验|证明|他们|的|想法|是|错|的。', 'shíyàn|zhèngmíng|tāmen|de|xiǎngfǎ|shì|cuò|de', 'The experiment proved that their idea was wrong.', 'The experiment showed that their idea was wrong.'],
    ]),
    L('Healthy habits', [
      ['饮食', 'yǐnshí', 'diet (food and drink)', 'diet', 'food and drink', 'eating'],
      ['习惯', 'xíguàn', 'habit (to be used to)', 'habit', 'to be used to', 'custom'],
      ['预防', 'yùfáng', 'to prevent (prevention)', 'to prevent', 'prevention'],
      ['风险', 'fēngxiǎn', 'risk'],
      ['肥胖', 'féipàng', 'obesity (obese)', 'obesity', 'obese', 'overweight'],
      ['锻炼', 'duànliàn', 'to exercise (work out)', 'to exercise', 'exercise', 'to work out'],
    ], [
      ['健康|的|饮食|可以|减少|得|心脏病|的|风险。', 'jiànkāng|de|yǐnshí|kěyǐ|jiǎnshǎo|dé|xīnzàngbìng|de|fēngxiǎn', 'A healthy diet can reduce the risk of heart disease.', 'Healthy eating can reduce the risk of getting heart disease.'],
      ['改变|坏|习惯|很|难。', 'gǎibiàn|huài|xíguàn|hěn|nán', 'Changing bad habits is hard.', 'It is hard to change bad habits.', 'It is very difficult to change bad habits.'],
      ['经常|锻炼|可以|预防|很多|病。', 'jīngcháng|duànliàn|kěyǐ|yùfáng|hěn duō|bìng', 'Regular exercise can prevent many illnesses.', 'Exercising often can prevent many diseases.', 'Regular exercise can prevent many diseases.'],
      ['越来越多|的|孩子|有|肥胖|问题。', 'yuè lái yuè duō|de|háizi|yǒu|féipàng|wèntí', 'More and more children have a weight problem.', 'More and more children are obese.', 'More and more children have problems with obesity.'],
      ['我|每天|走路|半|个|小时，|觉得|好|多|了。', 'wǒ|měi tiān|zǒulù|bàn|ge|xiǎoshí|juéde|hǎo|duō|le', 'I walk for half an hour every day and feel much better.', 'I walk half an hour every day, and I feel a lot better.'],
    ]),
    L('The health system', [
      ['保险', 'bǎoxiǎn', 'insurance'],
      ['体检', 'tǐjiǎn', 'check-up (medical examination)', 'check-up', 'checkup', 'medical examination', 'physical'],
      ['专家', 'zhuānjiā', 'expert (specialist)', 'expert', 'specialist'],
      ['治疗', 'zhìliáo', 'treatment (to treat)', 'treatment', 'to treat'],
      ['排队', 'páiduì', 'to queue (wait in line)', 'to queue', 'to wait in line', 'to line up'],
      ['疫苗', 'yìmiáo', 'vaccine'],
    ], [
      ['医疗|保险|可以|报销|大部分|费用。', 'yīliáo|bǎoxiǎn|kěyǐ|bàoxiāo|dà bùfen|fèiyòng', 'Health insurance can cover most of the costs.', 'Medical insurance can reimburse most of the costs.', 'Health insurance covers most of the costs.'],
      ['你|应该|每年|做|一次|体检。', 'nǐ|yīnggāi|měi nián|zuò|yí cì|tǐjiǎn', 'You should have a check-up once a year.', 'You should have a check-up every year.'],
      ['看|专家|要|排|很|长|的|队。', 'kàn|zhuānjiā|yào|pái|hěn|cháng|de|duì', 'To see a specialist you have to wait in a long queue.', 'Seeing a specialist means a long wait in line.', 'You have to queue for a long time to see a specialist.'],
      ['治疗|时间|很|长，|但是|效果|很|好。', 'zhìliáo|shíjiān|hěn|cháng|dànshì|xiàoguǒ|hěn|hǎo', 'The treatment takes a long time, but the results are very good.', 'The treatment is long, but it works very well.', 'The treatment takes a long time, but the effect is very good.'],
      ['疫苗|不到|一年|就|研究|出来|了。', 'yìmiáo|bú dào|yì nián|jiù|yánjiū|chūlái|le', 'The vaccine was developed in less than a year.', 'The vaccine was developed in under a year.'],
    ]),
  ], { title: '一项新研究', lines: [
    ['安娜', '我看到一篇文章说喝咖啡能让人活得更长。我每天可以喝五杯了！', 'Wǒ kàndào yì piān wénzhāng shuō hē kāfēi néng ràng rén huó de gèng cháng. Wǒ měi tiān kěyǐ hē wǔ bēi le!', 'I read an article that says drinking coffee makes people live longer. Now I can drink five cups a day!'],
    ['大海', '你在哪儿看到的？', 'Nǐ zài nǎr kàndào de?', 'Where did you read that?'],
    ['安娜', '在报纸上。说科学家研究了十万个人。', 'Zài bàozhǐ shang. Shuō kēxuéjiā yánjiūle shí wàn ge rén.', 'In the newspaper. It says scientists studied a hundred thousand people.'],
    ['大海', '他们到底发现了什么？', 'Tāmen dàodǐ fāxiànle shénme?', 'What exactly did they find?'],
    ['安娜', '每天喝两三杯咖啡的人活得稍微长一点儿。', 'Měi tiān hē liǎng sān bēi kāfēi de rén huó de shāowēi cháng yìdiǎnr.', 'People who drink two or three cups of coffee a day live a little longer.'],
    ['大海', '是两三杯，不是五杯。而且这只是一种关系，不是证据。', 'Shì liǎng sān bēi, bú shì wǔ bēi. Érqiě zhè zhǐ shì yì zhǒng guānxi, bú shì zhèngjù.', 'Two or three cups, not five. And that is only a link, not proof.'],
    ['安娜', '什么意思？', 'Shénme yìsi?', 'What do you mean?'],
    ['大海', '也许这些人也走路走得多，或者抽烟抽得少。研究没有说清楚。', 'Yěxǔ zhèxiē rén yě zǒulù zǒu de duō, huòzhě chōuyān chōu de shǎo. Yánjiū méiyǒu shuō qīngchu.', 'Maybe those people also walk more or smoke less. The study does not make that clear.'],
  ], q: [['What does Anna think at first?', ['That she can drink five cups a day', 'That coffee is dangerous', 'That she should stop drinking coffee']], ['How many cups did the study mention?', ['Two or three', 'Five', 'One']], ['Why is Dahai careful?', ['A link is not proof', 'The study is very old', 'Coffee is expensive']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>Cause and effect: 导致 and 造成</h3>
    <p><b>导致</b> and <b>造成</b> = to cause, to lead to, mostly for bad results: <b>干旱造成了很大的损失</b> (the drought caused great losses).</p>
    <h3>As long as: 只要……就……</h3>
    <p><b>只要大家都节约用电，就能减少污染。</b> = as long as everyone saves electricity, pollution can be reduced. <b>只有……才……</b> = only if … then …</p>
    <h3>Worth it: 值得 and 划算</h3>
    <p><b>划算</b> = good value, worth the money: <b>装太阳能板划算吗？</b></p>`, [
    L('The climate', [
      ['气候变化', 'qìhòu biànhuà', 'climate change'],
      ['干旱', 'gānhàn', 'drought'],
      ['洪水', 'hóngshuǐ', 'flood'],
      ['后果', 'hòuguǒ', 'consequence (aftermath)', 'consequence', 'consequences', 'aftermath'],
      ['全球变暖', 'quánqiú biànnuǎn', 'global warming'],
      ['二氧化碳', 'èryǎnghuàtàn', 'carbon dioxide', 'CO2'],
    ], [
      ['气候变化|是|我们|这个|时代|最|大|的|挑战。', 'qìhòu biànhuà|shì|wǒmen|zhège|shídài|zuì|dà|de|tiǎozhàn', 'Climate change is the biggest challenge of our time.', 'Climate change is the greatest challenge of our time.'],
      ['今年|的|干旱|让|一半|的|庄稼|都|死|了。', 'jīnnián|de|gānhàn|ràng|yíbàn|de|zhuāngjia|dōu|sǐ|le', 'This year\'s drought killed half of the crops.', 'The drought this year killed half the crops.', 'This year the drought killed half of the crops.'],
      ['洪水|以后，|很多|人|没有|家|了。', 'hóngshuǐ|yǐhòu|hěn duō|rén|méiyǒu|jiā|le', 'After the flood, many people were left homeless.', 'After the flood many people had no home.', 'After the flood many people lost their homes.'],
      ['我们|现在|已经|看到|全球变暖|的|后果|了。', 'wǒmen|xiànzài|yǐjīng|kàndào|quánqiú biànnuǎn|de|hòuguǒ|le', 'We can already see the consequences of global warming.', 'We are already seeing the consequences of global warming.'],
      ['汽车|排放|很多|二氧化碳。', 'qìchē|páifàng|hěn duō|èryǎnghuàtàn', 'Cars emit a lot of carbon dioxide.', 'Cars give off a lot of carbon dioxide.'],
    ]),
    L('Energy', [
      ['可再生能源', 'kě zàishēng néngyuán', 'renewable energy'],
      ['太阳能', 'tàiyángnéng', 'solar energy (solar power)', 'solar energy', 'solar power', 'solar'],
      ['风能', 'fēngnéng', 'wind power (wind energy)', 'wind power', 'wind energy'],
      ['煤', 'méi', 'coal'],
      ['消耗', 'xiāohào', 'consumption (to consume)', 'consumption', 'to consume', 'to use up'],
      ['节约', 'jiéyuē', 'to save (economise)', 'to save', 'to economise', 'to economize'],
    ], [
      ['很多|国家|还|在|用|煤|发电。', 'hěn duō|guójiā|hái|zài|yòng|méi|fādiàn', 'Many countries still use coal to generate electricity.', 'Many countries still generate electricity from coal.'],
      ['我们|在|屋顶|上|装了|太阳能|板。', 'wǒmen|zài|wūdǐng|shang|zhuāngle|tàiyángnéng|bǎn', 'We installed solar panels on the roof.', 'We put solar panels on the roof.'],
      ['可再生能源|越来越|便宜|了。', 'kě zàishēng néngyuán|yuè lái yuè|piányi|le', 'Renewable energy is getting cheaper and cheaper.', 'Renewable energy is becoming cheaper and cheaper.'],
      ['风能|很|干净，|但是|不|稳定。', 'fēngnéng|hěn|gānjìng|dànshì|bù|wěndìng', 'Wind power is clean, but it is not stable.', 'Wind energy is clean, but not steady.', 'Wind power is very clean, but it is unstable.'],
      ['电|的|消耗|每年|都|在|增加。', 'diàn|de|xiāohào|měi nián|dōu|zài|zēngjiā', 'Electricity consumption increases every year.', 'Electricity consumption is rising every year.'],
      ['只要|大家|都|节约|用电，|就|能|减少|污染。', 'zhǐyào|dàjiā|dōu|jiéyuē|yòngdiàn|jiù|néng|jiǎnshǎo|wūrǎn', 'As long as everyone saves electricity, we can reduce pollution.', 'As long as everybody saves electricity, pollution can be reduced.'],
    ]),
    L('Solutions', [
      ['可持续', 'kě chíxù', 'sustainable'],
      ['减少', 'jiǎnshǎo', 'to reduce (cut down)', 'to reduce', 'to cut down', 'to decrease'],
      ['措施', 'cuòshī', 'measure (step)', 'measure', 'measures', 'step', 'steps'],
      ['负责', 'fùzé', 'to be responsible (be in charge)', 'to be responsible', 'responsible', 'to be in charge'],
      ['浪费', 'làngfèi', 'to waste (waste)', 'to waste', 'waste', 'wasteful'],
      ['只有', 'zhǐyǒu', 'only (only if)', 'only', 'only if'],
    ], [
      ['我们|必须|减少|垃圾。', 'wǒmen|bìxū|jiǎnshǎo|lājī', 'We must reduce waste.', 'We have to reduce the amount of rubbish.', 'We must reduce rubbish.'],
      ['政府|采取了|新|措施|保护|空气。', 'zhèngfǔ|cǎiqǔle|xīn|cuòshī|bǎohù|kōngqì', 'The government has taken new measures to protect the air.', 'The government took new measures to protect the air.'],
      ['只有|改变|习惯，|才|能|解决|问题。', 'zhǐyǒu|gǎibiàn|xíguàn|cái|néng|jiějué|wèntí', 'Only by changing our habits can we solve the problem.', 'We can only solve the problem if we change our habits.'],
      ['我|支持|这个|项目，|只要|它|是|可持续|的。', 'wǒ|zhīchí|zhège|xiàngmù|zhǐyào|tā|shì|kě chíxù|de', 'I support this project, as long as it is sustainable.', 'I support this project provided that it is sustainable.'],
      ['每个|人|都|要|对|地球|负责。', 'měi ge|rén|dōu|yào|duì|dìqiú|fùzé', 'Everyone must be responsible for the planet.', 'Everyone has to take responsibility for the Earth.', 'Everyone should be responsible for the earth.'],
      ['别|浪费|水！', 'bié|làngfèi|shuǐ', 'Do not waste water!'],
    ]),
  ], { title: '太阳能板', lines: [
    ['小明', '我们在考虑在家里装太阳能板。', 'Wǒmen zài kǎolǜ zài jiā li zhuāng tàiyángnéng bǎn.', 'We are thinking about installing solar panels at home.'],
    ['王芳', '好主意！我们去年就装了。', 'Hǎo zhǔyi! Wǒmen qùnián jiù zhuāng le.', 'Good idea! We installed them last year.'],
    ['小明', '划算吗？听说很贵。', 'Huásuàn ma? Tīngshuō hěn guì.', 'Is it worth the money? I heard they are expensive.'],
    ['王芳', '是挺贵的，不过政府会给一部分补贴。', 'Shì tǐng guì de, búguò zhèngfǔ huì gěi yí bùfen bǔtiē.', 'They are quite expensive, but the government gives a subsidy for part of it.'],
    ['小明', '那你们省了多少钱？', 'Nà nǐmen shěngle duōshao qián?', 'So how much have you saved?'],
    ['王芳', '电费少了一半。夏天几乎不用交钱。', 'Diànfèi shǎole yíbàn. Xiàtiān jīhū búyòng jiāo qián.', 'Our electricity bill has halved. In summer we pay almost nothing.'],
    ['小明', '冬天呢？', 'Dōngtiān ne?', 'And in winter?'],
    ['王芳', '冬天当然少一点儿。不过十年以后，就能把成本赚回来。', 'Dōngtiān dāngrán shǎo yìdiǎnr. Búguò shí nián yǐhòu, jiù néng bǎ chéngběn zhuàn huílái.', 'Less in winter, of course. But after ten years we will have earned back the cost.'],
  ], q: [['What did Wang Fang do last year?', ['She put solar panels on her house', 'She bought an electric car', 'She moved to the countryside']], ['What does the government do?', ['It gives a subsidy for part of it', 'It installs the panels for free', 'It raises the price of electricity']], ['How has Wang Fang\'s bill changed?', ['It has halved', 'It has doubled', 'It has stayed the same']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>Although: 尽管 and 虽然</h3>
    <p><b>尽管</b> works like <b>虽然</b> but is more formal: <b>尽管他很有钱，但是生活很简单。</b> The second half still starts with <b>但是</b> or <b>可是</b>.</p>
    <h3>No matter: 不管……都……</h3>
    <p><b>不管</b> + question word or choice, then <b>都</b>: <b>不管去哪儿，家乡只有一个。</b> = wherever you go, you only have one hometown.</p>
    <h3>Between: 之间</h3>
    <p><b>A 和 B 之间</b> = between A and B: <b>穷人和富人之间的差距</b>.</p>`, [
    L('Inequality', [
      ['不平等', 'bù píngděng', 'inequality (unequal)', 'inequality', 'unequal'],
      ['贫困', 'pínkùn', 'poverty (poor)', 'poverty', 'poor', 'impoverished'],
      ['有钱', 'yǒuqián', 'rich (wealthy)', 'rich', 'wealthy'],
      ['穷', 'qióng', 'poor'],
      ['差距', 'chājù', 'gap (difference)', 'gap', 'difference'],
      ['教育', 'jiàoyù', 'education (to educate)', 'education', 'to educate'],
    ], [
      ['穷人|和|有钱人|之间|的|差距|越来越|大。', 'qióngrén|hé|yǒuqiánrén|zhījiān|de|chājù|yuè lái yuè|dà', 'The gap between the poor and the rich is getting bigger and bigger.', 'The gap between rich and poor is getting bigger and bigger.', 'The gap between the poor and the rich keeps growing.'],
      ['贫困|是|犯罪|的|原因|之一。', 'pínkùn|shì|fànzuì|de|yuányīn|zhī yī', 'Poverty is one of the causes of crime.'],
      ['每个|孩子|都|应该|有|受|教育|的|机会。', 'měi ge|háizi|dōu|yīnggāi|yǒu|shòu|jiàoyù|de|jīhuì', 'Every child should have the chance to get an education.', 'Every child should have the opportunity to be educated.'],
      ['尽管|他|很|有钱，|但是|生活|很|简单。', 'jǐnguǎn|tā|hěn|yǒuqián|dànshì|shēnghuó|hěn|jiǎndān', 'Although he is very rich, he lives very simply.', 'Even though he is rich, he lives a simple life.', 'Although he is rich, his life is very simple.'],
      ['城市|和|农村|之间|还|有|很多|不平等。', 'chéngshì|hé|nóngcūn|zhījiān|hái|yǒu|hěn duō|bù píngděng', 'There is still a lot of inequality between the cities and the countryside.', 'There is still much inequality between city and countryside.'],
      ['小时候|他|家|很|穷。', 'xiǎo shíhou|tā|jiā|hěn|qióng', 'When he was little, his family was very poor.', 'His family was very poor when he was a child.'],
    ]),
    L('Migration', [
      ['移民', 'yímín', 'immigrant (to emigrate)', 'immigrant', 'emigrant', 'to emigrate', 'migrant', 'migration'],
      ['难民', 'nànmín', 'refugee'],
      ['融入', 'róngrù', 'to fit in (integrate)', 'to fit in', 'to integrate', 'to blend in'],
      ['家乡', 'jiāxiāng', 'hometown (home region)', 'hometown', 'home town', 'homeland', 'home'],
      ['人才外流', 'réncái wàiliú', 'brain drain'],
      ['留下', 'liúxià', 'to stay (remain)', 'to stay', 'to remain', 'to leave behind'],
    ], [
      ['人才外流|对|小|国家|来说|是|个|大|问题。', 'réncái wàiliú|duì|xiǎo|guójiā|láishuō|shì|ge|dà|wèntí', 'Brain drain is a big problem for small countries.', 'For small countries, brain drain is a big problem.'],
      ['越来越多|的|年轻人|移民|到|国外。', 'yuè lái yuè duō|de|niánqīngrén|yímín|dào|guówài', 'More and more young people are emigrating abroad.', 'More and more young people emigrate abroad.'],
      ['新|移民|需要|时间|融入|当地|社会。', 'xīn|yímín|xūyào|shíjiān|róngrù|dāngdì|shèhuì', 'New immigrants need time to fit into the local society.', 'New immigrants need time to integrate into local society.'],
      ['难民|为了|逃避|战争|离开了|家乡。', 'nànmín|wèile|táobì|zhànzhēng|líkāile|jiāxiāng', 'The refugees left their homes to escape the war.', 'The refugees left their homeland to escape war.'],
      ['不管|去|哪儿，|家乡|只有|一个。', 'bùguǎn|qù|nǎr|jiāxiāng|zhǐyǒu|yí ge', 'Wherever you go, you only have one hometown.', 'No matter where you go, there is only one home.'],
      ['他|决定|留下|来|照顾|父母。', 'tā|juédìng|liúxià|lái|zhàogù|fùmǔ', 'He decided to stay to look after his parents.', 'He decided to stay and take care of his parents.'],
    ]),
    L('Generations', [
      ['一代人', 'yí dài rén', 'a generation (of people)', 'a generation', 'generation'],
      ['价值观', 'jiàzhíguān', 'values'],
      ['传统', 'chuántǒng', 'tradition (traditional)', 'tradition', 'traditional'],
      ['尊重', 'zūnzhòng', 'to respect (respect)', 'to respect', 'respect'],
      ['老年人', 'lǎoniánrén', 'old people (the elderly)', 'old people', 'the elderly', 'elderly people'],
      ['代沟', 'dàigōu', 'generation gap'],
    ], [
      ['每一代人|都|有|自己|的|价值观。', 'měi yí dài rén|dōu|yǒu|zìjǐ|de|jiàzhíguān', 'Every generation has its own values.', 'Each generation has its own values.'],
      ['现在|的|年轻人|比|以前|更|喜欢|旅行。', 'xiànzài|de|niánqīngrén|bǐ|yǐqián|gèng|xǐhuan|lǚxíng', 'Young people today like travelling more than before.', 'Young people nowadays like to travel more than before.', 'Today\'s young people like travelling more than in the past.'],
      ['我们|应该|尊重|传统，|但|也|要|改变|不好|的|东西。', 'wǒmen|yīnggāi|zūnzhòng|chuántǒng|dàn|yě|yào|gǎibiàn|bù hǎo|de|dōngxi', 'We should respect tradition, but also change what is bad.', 'We should respect traditions, but we also need to change the bad things.'],
      ['很多|老年人|靠|很|少|的|退休金|生活。', 'hěn duō|lǎoniánrén|kào|hěn|shǎo|de|tuìxiūjīn|shēnghuó', 'Many old people live on very small pensions.', 'Many elderly people live on a very small pension.'],
      ['我|和|父母|之间|有|很|大|的|代沟。', 'wǒ|hé|fùmǔ|zhījiān|yǒu|hěn|dà|de|dàigōu', 'There is a big generation gap between me and my parents.', 'There is a huge generation gap between my parents and me.'],
    ]),
  ], { title: '走还是留？', lines: [
    ['小丽', '德国一家公司给了我一个工作机会。工资是现在的三倍。', 'Déguó yì jiā gōngsī gěile wǒ yí ge gōngzuò jīhuì. Gōngzī shì xiànzài de sān bèi.', 'A company in Germany has offered me a job. The salary is three times what I earn now.'],
    ['小斌', '恭喜你！你会接受吗？', 'Gōngxǐ nǐ! Nǐ huì jiēshòu ma?', 'Congratulations! Will you accept?'],
    ['小丽', '我不知道。我的朋友都走了，可是我父母在这儿。', 'Wǒ bù zhīdào. Wǒ de péngyou dōu zǒu le, kěshì wǒ fùmǔ zài zhèr.', 'I do not know. My friends have all left, but my parents are here.'],
    ['小斌', '我明白。尽管我也有过类似的机会，我还是留下了。', 'Wǒ míngbai. Jǐnguǎn wǒ yě yǒuguo lèisì de jīhuì, wǒ háishi liúxià le.', 'I understand. Although I also had a similar chance, I still stayed.'],
    ['小丽', '为什么？', 'Wèishénme?', 'Why?'],
    ['小斌', '这里有我的家人、朋友和我喜欢的工作。钱不是一切。', 'Zhèlǐ yǒu wǒ de jiārén, péngyou hé wǒ xǐhuan de gōngzuò. Qián bú shì yíqiè.', 'Here I have my family, my friends and a job I like. Money is not everything.'],
    ['小丽', '可是在这儿，我二十年也买不起房子。', 'Kěshì zài zhèr, wǒ èrshí nián yě mǎi bu qǐ fángzi.', 'But here I could not afford a flat even in twenty years.'],
    ['小斌', '那就去试一年吧。你随时都可以回来。', 'Nà jiù qù shì yì nián ba. Nǐ suíshí dōu kěyǐ huílái.', 'Then go and try it for a year. You can come back any time.'],
  ], q: [['Where is Xiao Li\'s job offer?', ['In Germany', 'In Beijing', 'In America']], ['Why did Xiao Bin stay?', ['Family, friends and a job he likes', 'He did not get an offer', 'He does not speak German']], ['What does Xiao Bin suggest?', ['Trying it for a year', 'Refusing the offer', 'Asking for more money']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>If I had known: 早知道……就……</h3>
    <p><b>早知道</b> (had I known earlier) + <b>就</b> + verb expresses regret: <b>早知道这样，我就不把自行车放在外面了。</b></p>
    <h3>被 for crime news</h3>
    <p>Crime reports use <b>被</b> a lot: <b>小偷被抓住了</b> (the thief was caught), <b>他被判了五年</b> (he was sentenced to five years), <b>我的自行车被偷了</b>.</p>
    <h3>Formal "have": 享有</h3>
    <p><b>享有……的权利</b> = to enjoy the right to …: <b>每个人都享有受教育的权利。</b></p>`, [
    L('Rights', [
      ['权利', 'quánlì', 'right (a right)', 'right', 'rights'],
      ['自由', 'zìyóu', 'freedom (free)', 'freedom', 'liberty', 'free'],
      ['歧视', 'qíshì', 'discrimination (to discriminate)', 'discrimination', 'to discriminate'],
      ['平等', 'píngděng', 'equal (equality)', 'equal', 'equality'],
      ['保障', 'bǎozhàng', 'to safeguard (guarantee)', 'to safeguard', 'to guarantee', 'to protect', 'guarantee'],
      ['侵犯', 'qīnfàn', 'to violate (infringe)', 'to violate', 'to infringe', 'to invade'],
    ], [
      ['每个|人|都|享有|受|教育|的|权利。', 'měi ge|rén|dōu|xiǎngyǒu|shòu|jiàoyù|de|quánlì', 'Everyone has the right to education.', 'Every person enjoys the right to education.'],
      ['言论|自由|是|民主|的|基础。', 'yánlùn|zìyóu|shì|mínzhǔ|de|jīchǔ', 'Freedom of speech is the basis of democracy.', 'Freedom of speech is the foundation of democracy.'],
      ['法律|禁止|工作|中|的|歧视。', 'fǎlǜ|jìnzhǐ|gōngzuò|zhōng|de|qíshì', 'The law forbids discrimination at work.', 'The law prohibits discrimination at work.'],
      ['男女|应该|同工同酬，|这|才|是|平等。', 'nánnǚ|yīnggāi|tóng gōng tóng chóu|zhè|cái|shì|píngděng', 'Men and women should get equal pay for equal work; that is real equality.', 'Men and women should receive equal pay for equal work, that is what equality is.'],
      ['这家|公司|侵犯了|员工|的|权利。', 'zhè jiā|gōngsī|qīnfànle|yuángōng|de|quánlì', 'This company violated its employees\' rights.', 'This company has violated the rights of its staff.'],
      ['法律|应该|保障|弱者|的|利益。', 'fǎlǜ|yīnggāi|bǎozhàng|ruòzhě|de|lìyì', 'The law should protect the interests of the weak.', 'The law should safeguard the interests of the weak.'],
    ]),
    L('The courts', [
      ['法院', 'fǎyuàn', 'court (of law)', 'court', 'law court'],
      ['法官', 'fǎguān', 'judge'],
      ['律师', 'lǜshī', 'lawyer', 'attorney'],
      ['证人', 'zhèngrén', 'witness'],
      ['判决', 'pànjué', 'verdict (judgment)', 'verdict', 'judgment', 'judgement', 'ruling'],
      ['被告', 'bèigào', 'the accused (defendant)', 'the accused', 'defendant', 'accused'],
    ], [
      ['法院|下个星期|会|作出|判决。', 'fǎyuàn|xià ge xīngqī|huì|zuòchū|pànjué', 'The court will deliver its verdict next week.', 'The court will make a ruling next week.', 'The court will give its verdict next week.'],
      ['我|的|律师|说|我们|赢|的|机会|很|大。', 'wǒ|de|lǜshī|shuō|wǒmen|yíng|de|jīhuì|hěn|dà', 'My lawyer says we have a good chance of winning.', 'My lawyer says that our chances of winning are good.'],
      ['证人|看到了|发生|的|一切。', 'zhèngrén|kàndàole|fāshēng|de|yíqiè', 'The witness saw everything that happened.'],
      ['被告|说|他|是|无辜|的。', 'bèigào|shuō|tā|shì|wúgū|de', 'The accused says he is innocent.', 'The defendant says that he is innocent.', 'The accused claims to be innocent.'],
      ['法官|拒绝了|上诉。', 'fǎguān|jùjuéle|shàngsù', 'The judge rejected the appeal.', 'The judge turned down the appeal.'],
    ]),
    L('Crime', [
      ['犯罪', 'fànzuì', 'crime (to commit a crime)', 'crime', 'to commit a crime'],
      ['小偷', 'xiǎotōu', 'thief'],
      ['偷', 'tōu', 'to steal'],
      ['逮捕', 'dàibǔ', 'to arrest'],
      ['监狱', 'jiānyù', 'prison', 'jail'],
      ['报警', 'bàojǐng', 'to call the police (report to the police)', 'to call the police', 'to report to the police'],
    ], [
      ['有人|在|楼下|偷了|我|的|自行车。', 'yǒu rén|zài|lóuxià|tōule|wǒ|de|zìxíngchē', 'Someone stole my bike downstairs.', 'Somebody stole my bike outside the building.', 'Someone stole my bicycle downstairs.'],
      ['两天|以后|警察|逮捕了|小偷。', 'liǎng tiān|yǐhòu|jǐngchá|dàibǔle|xiǎotōu', 'Two days later the police arrested the thief.', 'The police arrested the thief two days later.'],
      ['我|马上|报警|了。', 'wǒ|mǎshàng|bàojǐng|le', 'I called the police right away.', 'I immediately called the police.', 'I reported it to the police straight away.'],
      ['他|被|判|入狱|五年。', 'tā|bèi|pàn|rùyù|wǔ nián', 'He was sentenced to five years in prison.', 'He got five years in prison.'],
      ['城市|里|的|犯罪|减少|了。', 'chéngshì|li|de|fànzuì|jiǎnshǎo|le', 'Crime in the city has gone down.', 'Crime in the city has decreased.', 'Crime in the city has fallen.'],
      ['早知道|这样，|我|就|不|把|自行车|放|在|外面|了。', 'zǎo zhīdào|zhèyàng|wǒ|jiù|bù|bǎ|zìxíngchē|fàng|zài|wàimiàn|le', 'If I had known, I would not have left my bike outside.', 'Had I known, I would not have left the bike outside.', 'If I had known this, I would not have left my bike outside.'],
    ]),
  ], { title: '自行车被偷了', lines: [
    ['小刘', '你好，我要报警。我的自行车被偷了。', 'Nǐ hǎo, wǒ yào bàojǐng. Wǒ de zìxíngchē bèi tōu le.', 'Hello, I want to report something to the police. My bike has been stolen.'],
    ['警察', '什么时候发现的？', 'Shénme shíhou fāxiàn de?', 'When did you notice?'],
    ['小刘', '今天早上。昨天晚上我把它锁在楼下，早上就不见了。', 'Jīntiān zǎoshang. Zuótiān wǎnshang wǒ bǎ tā suǒ zài lóuxià, zǎoshang jiù bú jiàn le.', 'This morning. Last night I locked it downstairs, and in the morning it was gone.'],
    ['警察', '有人看到什么吗？', 'Yǒu rén kàndào shénme ma?', 'Did anyone see anything?'],
    ['小刘', '我的邻居说半夜看到两个年轻人。', 'Wǒ de línjū shuō bànyè kàndào liǎng ge niánqīngrén.', 'My neighbour says she saw two young men in the middle of the night.'],
    ['警察', '附近有摄像头吗？', 'Fùjìn yǒu shèxiàngtóu ma?', 'Are there any cameras nearby?'],
    ['小刘', '对面的商店门口有一个。', 'Duìmiàn de shāngdiàn ménkǒu yǒu yí ge.', 'There is one outside the shop opposite.'],
    ['警察', '好的。我们去看看录像，然后跟你联系。', 'Hǎo de. Wǒmen qù kànkan lùxiàng, ránhòu gēn nǐ liánxì.', 'All right. We will go and look at the footage, and then contact you.'],
  ], q: [['What was stolen?', ['A bike', 'A car', 'A wallet']], ['Who saw something?', ['A neighbour', 'The shopkeeper', 'Nobody']], ['What will the police do?', ['Look at the camera footage', 'Buy him a new bike', 'Close the case']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>Rising and falling: 增长了 and 下降到</h3>
    <p><b>增长了百分之十</b> = grew by 10%. <b>下降到</b> + level = fell to: <b>失业率下降到最低水平。</b> <b>比去年增长</b> = up on last year.</p>
    <h3>Large numbers: 万 and 亿</h3>
    <p>Chinese counts in ten-thousands: <b>一万</b> = 10,000, <b>十万</b> = 100,000, <b>一百万</b> = 1 million, <b>一亿</b> = 100 million.</p>
    <h3>Once …, then …: 等……就……</h3>
    <p><b>等我存够了钱，我就开一家咖啡馆。</b> = once I have saved enough money, I will open a café.</p>`, [
    L('Business', [
      ['房地产', 'fángdìchǎn', 'real estate (property)', 'real estate', 'property', 'property market'],
      ['竞争', 'jìngzhēng', 'competition (to compete)', 'competition', 'to compete'],
      ['产品', 'chǎnpǐn', 'product'],
      ['利润', 'lìrùn', 'profit'],
      ['亏损', 'kuīsǔn', 'loss (to make a loss)', 'loss', 'to make a loss', 'losses'],
      ['投资', 'tóuzī', 'to invest (investment)', 'to invest', 'investment'],
    ], [
      ['房地产|市场|很|不|稳定。', 'fángdìchǎn|shìchǎng|hěn|bù|wěndìng', 'The property market is very unstable.', 'The real estate market is very unstable.', 'The housing market is very unstable.'],
      ['这个|行业|的|竞争|非常|激烈。', 'zhège|hángyè|de|jìngzhēng|fēicháng|jīliè', 'Competition in this industry is very fierce.', 'The competition in this sector is extremely fierce.'],
      ['公司|去年|亏损|了。', 'gōngsī|qùnián|kuīsǔn|le', 'The company made a loss last year.', 'Last year the company lost money.', 'The company had a loss last year.'],
      ['今年|我们|预计|利润|有|两百万。', 'jīnnián|wǒmen|yùjì|lìrùn|yǒu|liǎngbǎi wàn', 'This year we expect a profit of two million.', 'We expect a profit of two million this year.'],
      ['我们|投资了|很多|钱|开发|新|产品。', 'wǒmen|tóuzīle|hěn duō|qián|kāifā|xīn|chǎnpǐn', 'We have invested a lot of money in developing new products.', 'We invested a lot of money to develop new products.'],
    ]),
    L('Economic news', [
      ['通货膨胀', 'tōnghuò péngzhàng', 'inflation'],
      ['增长', 'zēngzhǎng', 'growth (to grow)', 'growth', 'to grow', 'to increase', 'increase'],
      ['危机', 'wēijī', 'crisis'],
      ['失业率', 'shīyèlǜ', 'unemployment rate (unemployment)', 'unemployment rate', 'unemployment'],
      ['经济', 'jīngjì', 'economy (economic)', 'economy', 'economic', 'economics'],
      ['出口', 'chūkǒu', 'export (exit)', 'export', 'exports', 'to export', 'exit'],
    ], [
      ['上个月|的|通货膨胀|是|百分之五。', 'shàng ge yuè|de|tōnghuò péngzhàng|shì|bǎi fēn zhī wǔ', 'Inflation last month was five percent.', 'Last month inflation was five percent.', 'Last month inflation was five per cent.'],
      ['经济|危机|已经|持续了|两年。', 'jīngjì|wēijī|yǐjīng|chíxùle|liǎng nián', 'The economic crisis has already lasted two years.', 'The economic crisis has gone on for two years.'],
      ['失业率|下降到|最低|水平。', 'shīyèlǜ|xiàjiàng dào|zuì dī|shuǐpíng', 'The unemployment rate has fallen to its lowest level.', 'Unemployment has fallen to the lowest level.'],
      ['出口|增长了|百分之十。', 'chūkǒu|zēngzhǎngle|bǎi fēn zhī shí', 'Exports grew by ten percent.', 'Exports have grown by ten percent.', 'Exports rose by ten percent.'],
      ['专家|预测|经济|会|慢慢|增长。', 'zhuānjiā|yùcè|jīngjì|huì|mànman|zēngzhǎng', 'Experts predict that the economy will grow slowly.', 'Experts forecast slow economic growth.', 'Experts predict the economy will grow slowly.'],
    ]),
    L('Starting a business', [
      ['创业', 'chuàngyè', 'to start a business', 'to start up a business', 'entrepreneurship'],
      ['投资者', 'tóuzīzhě', 'investor'],
      ['冒险', 'màoxiǎn', 'to take a risk (adventure)', 'to take a risk', 'to take risks', 'adventure'],
      ['会计', 'kuàijì', 'accountant (accounting)', 'accountant', 'accounting'],
      ['盈利', 'yínglì', 'to make a profit (profitable)', 'to make a profit', 'profitable', 'profit'],
      ['店面', 'diànmiàn', 'shop premises (shopfront)', 'shop premises', 'shopfront', 'storefront', 'premises'],
    ], [
      ['我|想|自己|创业。', 'wǒ|xiǎng|zìjǐ|chuàngyè', 'I want to start my own business.', 'I would like to start my own business.'],
      ['我们|在|给|项目|找|投资者。', 'wǒmen|zài|gěi|xiàngmù|zhǎo|tóuzīzhě', 'We are looking for an investor for the project.', 'We are looking for investors for our project.'],
      ['等|我|存够了|钱，|我|就|开|一家|咖啡馆。', 'děng|wǒ|cúngòule|qián|wǒ|jiù|kāi|yì jiā|kāfēiguǎn', 'Once I have saved enough money, I will open a café.', 'When I have saved enough money, I will open a café.', 'When I have saved enough money, I will open a cafe.'],
      ['创业|就|要|敢|冒险。', 'chuàngyè|jiù|yào|gǎn|màoxiǎn', 'Starting a business means daring to take risks.', 'To start a business you have to dare to take risks.'],
      ['会计|帮|我|处理|税|的|问题。', 'kuàijì|bāng|wǒ|chǔlǐ|shuì|de|wèntí', 'An accountant helps me deal with my taxes.', 'My accountant helps me with tax matters.'],
      ['两年|以后，|店|开始|盈利|了。', 'liǎng nián|yǐhòu|diàn|kāishǐ|yínglì|le', 'After two years the shop started to make a profit.', 'Two years later the shop began to make money.'],
      ['市中心|的|店面|太|贵|了。', 'shì zhōngxīn|de|diànmiàn|tài|guì|le', 'Shop premises in the city centre are too expensive.', 'Shop premises in the city center are too expensive.'],
    ]),
  ], { title: '一家小面包店', lines: [
    ['记者', '三年前您开了这家面包店。是怎么开始的？', 'Sān nián qián nín kāile zhè jiā miànbāodiàn. Shì zěnme kāishǐ de?', 'Three years ago you opened this bakery. How did it start?'],
    ['老周', '我以前在银行工作，可是不开心。我一直很喜欢做面包。', 'Wǒ yǐqián zài yínháng gōngzuò, kěshì bù kāixīn. Wǒ yìzhí hěn xǐhuan zuò miànbāo.', 'I used to work in a bank, but I was not happy. I had always loved making bread.'],
    ['记者', '难吗？', 'Nán ma?', 'Was it hard?'],
    ['老周', '非常难。第一年亏损了，竞争也很激烈。', 'Fēicháng nán. Dì yī nián kuīsǔn le, jìngzhēng yě hěn jīliè.', 'Very hard. In the first year we made a loss, and the competition was fierce.'],
    ['记者', '后来是什么帮助了你们？', 'Hòulái shì shénme bāngzhùle nǐmen?', 'So what helped you later?'],
    ['老周', '我们开始用本地的面粉做面包。顾客很快就发现了不同。', 'Wǒmen kāishǐ yòng běndì de miànfěn zuò miànbāo. Gùkè hěn kuài jiù fāxiànle bùtóng.', 'We started making bread from local flour. Customers noticed the difference very quickly.'],
    ['记者', '你们以后有什么计划？', 'Nǐmen yǐhòu yǒu shénme jìhuà?', 'What are your plans for the future?'],
    ['老周', '等我们存够了钱，就在市中心开第二家店。', 'Děng wǒmen cúngòule qián, jiù zài shì zhōngxīn kāi dì èr jiā diàn.', 'Once we have saved enough money, we will open a second shop in the city centre.'],
  ], q: [['What did Lao Zhou do before?', ['He worked in a bank', 'He was a chef', 'He was a teacher']], ['What happened in the first year?', ['They made a loss', 'They became famous', 'They closed']], ['What will they do next?', ['Open a second shop in the city centre', 'Sell the bakery', 'Go back to the bank']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>As for: 至于</h3>
    <p><b>至于</b> + topic = as for: <b>至于音乐，我同意你的看法。</b> It moves the conversation to a new point.</p>
    <h3>Passive opinion: 被认为</h3>
    <p><b>被认为是……</b> = is considered to be: <b>这部电影被认为是经典。</b> <b>被高估</b> = overrated (literally “estimated too high”).</p>
    <h3>So … that: ……得……</h3>
    <p>A complement after <b>得</b> can be a whole clause: <b>结局感人得我哭了。</b> = The ending was so moving that I cried. More common: <b>结局太感人了，我都哭了。</b></p>`, [
    L('Reviews', [
      ['评论家', 'pínglùnjiā', 'critic'],
      ['印象', 'yìnxiàng', 'impression'],
      ['出色', 'chūsè', 'outstanding (excellent)', 'outstanding', 'excellent', 'brilliant'],
      ['一般', 'yìbān', 'average (ordinary)', 'average', 'ordinary', 'so-so', 'usually'],
      ['被高估', 'bèi gāogū', 'overrated'],
      ['感人', 'gǎnrén', 'moving (touching)', 'moving', 'touching'],
    ], [
      ['评论家|都|称赞|这部|电影，|可是|我|不|喜欢。', 'pínglùnjiā|dōu|chēngzàn|zhè bù|diànyǐng|kěshì|wǒ|bù|xǐhuan', 'The critics all praised this film, but I did not like it.', 'All the critics praised this movie, but I do not like it.', 'The critics all praised this film, but I do not like it.'],
      ['我|的|第一|印象|很|好。', 'wǒ|de|dì yī|yìnxiàng|hěn|hǎo', 'My first impression was very good.', 'My first impression was good.', 'My first impression is very good.'],
      ['演员|演|得|很|出色，|但是|故事|很|一般。', 'yǎnyuán|yǎn|de|hěn|chūsè|dànshì|gùshi|hěn|yìbān', 'The actors were outstanding, but the story was very average.', 'The acting is excellent, but the story is ordinary.', 'The actors performed brilliantly, but the story is average.'],
      ['我|觉得|那|本|小说|被高估|了。', 'wǒ|juéde|nà|běn|xiǎoshuō|bèi gāogū|le', 'I think that novel is overrated.', 'In my opinion that novel is overrated.'],
      ['结局|太|感人|了，|我|都|哭|了。', 'jiéjú|tài|gǎnrén|le|wǒ|dōu|kū|le', 'The ending was so moving that I cried.', 'The ending was so touching that I even cried.'],
    ]),
    L('Taste and style', [
      ['品味', 'pǐnwèi', 'taste (in things)', 'taste', 'good taste'],
      ['风格', 'fēnggé', 'style'],
      ['灵感', 'línggǎn', 'inspiration'],
      ['独特', 'dútè', 'unique (distinctive)', 'unique', 'distinctive', 'original'],
      ['相当', 'xiāngdāng', 'quite (fairly)', 'quite', 'fairly', 'rather', 'considerably'],
      ['至于', 'zhìyú', 'as for (as to)', 'as for', 'as to', 'regarding'],
    ], [
      ['每个|人|的|品味|都|不|一样。', 'měi ge|rén|de|pǐnwèi|dōu|bù|yíyàng', 'Everyone has different taste.', 'Everyone\'s taste is different.', 'Tastes differ from person to person.'],
      ['他|的|风格|一|看|就|能|认出来。', 'tā|de|fēnggé|yí|kàn|jiù|néng|rèn chūlái', 'His style is recognisable at a glance.', 'His style is recognizable at a glance.', 'You can recognise his style at once.'],
      ['你|的|灵感|是|从|哪儿|来|的？', 'nǐ|de|línggǎn|shì|cóng|nǎr|lái|de', 'Where does your inspiration come from?', 'Where do you get your inspiration from?'],
      ['这个|想法|相当|独特。', 'zhège|xiǎngfǎ|xiāngdāng|dútè', 'This idea is quite original.', 'This idea is quite unique.', 'The idea is fairly original.'],
      ['至于|音乐，|我|同意|你|的|看法。', 'zhìyú|yīnyuè|wǒ|tóngyì|nǐ|de|kànfǎ', 'As for the music, I agree with you.', 'As far as the music is concerned, I agree with your view.', 'As for the music, I share your opinion.'],
    ]),
    L('Interpretation', [
      ['含义', 'hányì', 'meaning (implication)', 'meaning', 'implication'],
      ['理解', 'lǐjiě', 'to understand (interpret)', 'to understand', 'to interpret', 'understanding'],
      ['象征', 'xiàngzhēng', 'symbol (to symbolise)', 'symbol', 'to symbolise', 'to symbolize'],
      ['作者', 'zuòzhě', 'author'],
      ['比喻', 'bǐyù', 'metaphor (comparison)', 'metaphor', 'comparison', 'figure of speech'],
      ['表达', 'biǎodá', 'to express (expression)', 'to express', 'expression'],
    ], [
      ['这首|诗|的|含义|是|什么？', 'zhè shǒu|shī|de|hányì|shì|shénme', 'What is the meaning of this poem?', 'What does this poem mean?'],
      ['每个|人|对|这|幅|画|的|理解|都|不同。', 'měi ge|rén|duì|zhè|fú|huà|de|lǐjiě|dōu|bùtóng', 'Everyone interprets this painting differently.', 'Everyone has a different understanding of this painting.'],
      ['在|小说|里，|河|象征|自由。', 'zài|xiǎoshuō|li|hé|xiàngzhēng|zìyóu', 'In the novel the river symbolises freedom.', 'In the novel the river symbolizes freedom.', 'In the novel the river is a symbol of freedom.'],
      ['作者|用了|很多|比喻。', 'zuòzhě|yòngle|hěn duō|bǐyù', 'The author uses a lot of metaphors.', 'The author used many metaphors.'],
      ['他|想|通过|音乐|表达|自己|的|感情。', 'tā|xiǎng|tōngguò|yīnyuè|biǎodá|zìjǐ|de|gǎnqíng', 'He wants to express his feelings through music.', 'He wants to express his emotions through music.'],
    ]),
  ], { title: '被高估的电影？', lines: [
    ['小琳', '你觉得那部电影怎么样？', 'Nǐ juéde nà bù diànyǐng zěnmeyàng?', 'What did you think of the film?'],
    ['小强', '说实话，我有点儿失望。评论家都说它是经典。', 'Shuō shíhuà, wǒ yǒudiǎnr shīwàng. Pínglùnjiā dōu shuō tā shì jīngdiǎn.', 'To be honest, I was a bit disappointed. The critics all say it is a classic.'],
    ['小琳', '我觉得很出色。演员、音乐、画面都很好。', 'Wǒ juéde hěn chūsè. Yǎnyuán, yīnyuè, huàmiàn dōu hěn hǎo.', 'I thought it was outstanding. The actors, the music and the images were all very good.'],
    ['小强', '至于演员，我同意。但是故事太慢，也很容易猜到。', 'Zhìyú yǎnyuán, wǒ tóngyì. Dànshì gùshi tài màn, yě hěn róngyì cāidào.', 'As for the actors, I agree. But the story is too slow and very easy to guess.'],
    ['小琳', '不慢！导演是故意给观众留下思考的空间。', 'Bú màn! Dǎoyǎn shì gùyì gěi guānzhòng liúxià sīkǎo de kōngjiān.', 'It is not slow! The director deliberately leaves the audience room to think.'],
    ['小强', '也许吧。可是三个小时太长了，发生的事情太少。', 'Yěxǔ ba. Kěshì sān ge xiǎoshí tài cháng le, fāshēng de shìqing tài shǎo.', 'Maybe. But three hours is too long, and too little happens.'],
    ['小琳', '那结局呢？我觉得非常感人。', 'Nà jiéjú ne? Wǒ juéde fēicháng gǎnrén.', 'What about the ending? I found it very moving.'],
    ['小强', '结局不错，我承认。好吧，每个人的品味都不一样。', 'Jiéjú búcuò, wǒ chéngrèn. Hǎo ba, měi ge rén de pǐnwèi dōu bù yíyàng.', 'The ending is good, I admit. Oh well, everyone has different taste.'],
  ], q: [['What do the critics say?', ['It is a classic', 'It is boring', 'It is too short']], ['What does Xiao Qiang like?', ['The actors and the ending', 'The story', 'The length']], ['Why does Xiao Qiang think the film is too long?', ['Three hours with too little happening', 'He arrived late', 'The cinema was cold']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Centuries and dynasties</h3>
    <p><b>十五世纪</b> = the fifteenth century (no “in” needed: <b>在十五世纪</b> is also fine). Chinese history is often dated by dynasty: <b>唐朝</b>, <b>明朝</b>, <b>清朝</b>.</p>
    <h3>Festivals: 过 and 吃</h3>
    <p>You <b>过</b> a festival: <b>过春节</b>, <b>过中秋节</b>. Each has its food: <b>春节吃饺子</b>, <b>中秋节吃月饼</b>.</p>
    <h3>Belonging: 属于</h3>
    <p><b>属于</b> + group = to belong to: <b>我觉得我属于两种文化。</b> <b>祖籍</b> = ancestral home, where your family line comes from.</p>`, [
    L('History', [
      ['世纪', 'shìjì', 'century'],
      ['朝代', 'cháodài', 'dynasty'],
      ['独立', 'dúlì', 'independence (independent)', 'independence', 'independent'],
      ['起义', 'qǐyì', 'uprising (revolt)', 'uprising', 'revolt', 'rebellion'],
      ['皇帝', 'huángdì', 'emperor'],
      ['纪念碑', 'jìniànbēi', 'monument (memorial)', 'monument', 'memorial'],
    ], [
      ['故宫|是|十五|世纪|建|的。', 'Gùgōng|shì|shíwǔ|shìjì|jiàn|de', 'The Forbidden City was built in the fifteenth century.'],
      ['明朝|是|中国|历史|上|一个|重要|的|朝代。', 'Míngcháo|shì|Zhōngguó|lìshǐ|shang|yí ge|zhòngyào|de|cháodài', 'The Ming was an important dynasty in Chinese history.', 'The Ming dynasty was an important dynasty in Chinese history.'],
      ['起义|是|十九|世纪|初|开始|的。', 'qǐyì|shì|shíjiǔ|shìjì|chū|kāishǐ|de', 'The uprising began at the beginning of the nineteenth century.', 'The uprising started in the early nineteenth century.'],
      ['经过|长期|的|斗争，|这个|国家|获得了|独立。', 'jīngguò|chángqī|de|dòuzhēng|zhège|guójiā|huòdéle|dúlì', 'After a long struggle, this country gained independence.', 'After a long struggle the country won its independence.'],
      ['广场|上|有|一座|纪念碑。', 'guǎngchǎng|shang|yǒu|yí zuò|jìniànbēi', 'There is a monument in the square.', 'There is a memorial in the square.'],
      ['这位|皇帝|在位|六十|年。', 'zhè wèi|huángdì|zàiwèi|liùshí|nián', 'This emperor reigned for sixty years.', 'This emperor was on the throne for sixty years.'],
    ]),
    L('Traditions', [
      ['风俗', 'fēngsú', 'custom (customs)', 'custom', 'customs', 'tradition'],
      ['春节', 'Chūnjié', 'Spring Festival (Chinese New Year)', 'Spring Festival', 'Chinese New Year', 'Lunar New Year'],
      ['过年', 'guònián', 'to celebrate New Year', 'to celebrate the New Year', 'to spend New Year'],
      ['中秋节', 'Zhōngqiūjié', 'Mid-Autumn Festival', 'Moon Festival'],
      ['祖先', 'zǔxiān', 'ancestor (ancestors)', 'ancestor', 'ancestors'],
      ['饺子', 'jiǎozi', 'dumplings (jiaozi)', 'dumplings', 'dumpling', 'jiaozi'],
    ], [
      ['春节|是|中国|最|重要|的|节日。', 'Chūnjié|shì|Zhōngguó|zuì|zhòngyào|de|jiérì', 'The Spring Festival is the most important holiday in China.', 'Chinese New Year is the most important festival in China.'],
      ['过年|的|时候，|我们|全家|一起|包|饺子。', 'guònián|de|shíhou|wǒmen|quán jiā|yìqǐ|bāo|jiǎozi', 'At New Year the whole family makes dumplings together.', 'At New Year our whole family makes dumplings together.', 'When we celebrate New Year, the whole family makes dumplings together.'],
      ['中秋节|大家|吃|月饼、|看|月亮。', 'Zhōngqiūjié|dàjiā|chī|yuèbǐng|kàn|yuèliang', 'At the Mid-Autumn Festival everyone eats mooncakes and looks at the moon.', 'At the Mid-Autumn Festival people eat mooncakes and watch the moon.'],
      ['这个|风俗|是|从|祖先|那里|传下来|的。', 'zhège|fēngsú|shì|cóng|zǔxiān|nàli|chuán xiàlái|de', 'This custom was handed down from our ancestors.', 'This custom has been passed down from our ancestors.'],
      ['每个|地方|都|有|自己|的|风俗。', 'měi ge|dìfang|dōu|yǒu|zìjǐ|de|fēngsú', 'Every place has its own customs.', 'Each region has its own customs.'],
    ]),
    L('Identity', [
      ['身份', 'shēnfen', 'identity (status)', 'identity', 'status'],
      ['属于', 'shǔyú', 'to belong (to)', 'to belong', 'to belong to'],
      ['祖籍', 'zǔjí', 'ancestral home (family origin)', 'ancestral home', 'family origin', 'origin'],
      ['文化遗产', 'wénhuà yíchǎn', 'cultural heritage'],
      ['民族', 'mínzú', 'ethnic group (nation)', 'ethnic group', 'nation', 'nationality', 'people'],
      ['骄傲', "jiāo'ào", 'proud (pride)', 'proud', 'pride'],
    ], [
      ['我|觉得|自己|属于|两种|文化。', 'wǒ|juéde|zìjǐ|shǔyú|liǎng zhǒng|wénhuà', 'I feel that I belong to two cultures.', 'I feel I belong to two cultures.'],
      ['我|爷爷|的|祖籍|是|广东。', 'wǒ|yéye|de|zǔjí|shì|Guǎngdōng', 'My grandfather\'s family comes from Guangdong.', 'My grandfather\'s ancestral home is Guangdong.'],
      ['语言|是|身份|的|重要|部分。', 'yǔyán|shì|shēnfen|de|zhòngyào|bùfen', 'Language is an important part of identity.'],
      ['我们|应该|保护|文化遗产。', 'wǒmen|yīnggāi|bǎohù|wénhuà yíchǎn', 'We should protect cultural heritage.', 'We should protect our cultural heritage.'],
      ['中国|有|五十六|个|民族。', 'Zhōngguó|yǒu|wǔshíliù|ge|mínzú', 'China has fifty-six ethnic groups.', 'There are fifty-six ethnic groups in China.'],
      ['他|一|说起|家乡|就|很|骄傲。', 'tā|yì|shuōqǐ|jiāxiāng|jiù|hěn|jiāo\'ào', 'Whenever he talks about his hometown, he is very proud.', 'He talks about his hometown with pride.', 'He is very proud when he talks about his hometown.'],
    ]),
  ], { title: '爷爷的故事', lines: [
    ['小乐', '爷爷，我们家是从哪儿来的？', 'Yéye, wǒmen jiā shì cóng nǎr lái de?', 'Grandpa, where does our family come from?'],
    ['爷爷', '我的爷爷一百多年前从山东来到这里。', 'Wǒ de yéye yìbǎi duō nián qián cóng Shāndōng láidào zhèlǐ.', 'My grandfather came here from Shandong more than a hundred years ago.'],
    ['小乐', '他为什么离开山东？', 'Tā wèishénme líkāi Shāndōng?', 'Why did he leave Shandong?'],
    ['爷爷', '那年发生了干旱，没有粮食。他只带着一头牛就走了。', 'Nà nián fāshēngle gānhàn, méiyǒu liángshi. Tā zhǐ dàizhe yì tóu niú jiù zǒu le.', 'That year there was a drought and no food. He left with nothing but an ox.'],
    ['小乐', '然后他就留在这儿了？', 'Ránhòu tā jiù liú zài zhèr le?', 'And then he stayed here?'],
    ['爷爷', '对。他在这儿结了婚，盖了这座房子，还种了院子里那几棵枣树。', 'Duì. Tā zài zhèr jiéle hūn, gàile zhè zuò fángzi, hái zhòngle yuànzi li nà jǐ kē zǎoshù.', 'Yes. He got married here, built this house and planted those jujube trees in the yard.'],
    ['小乐', '那些枣树有一百岁了？', 'Nàxiē zǎoshù yǒu yìbǎi suì le?', 'Those jujube trees are a hundred years old?'],
    ['爷爷', '是啊。所以每年过年，我们全家还在树下拍照。', 'Shì a. Suǒyǐ měi nián guònián, wǒmen quán jiā hái zài shù xià pāizhào.', 'Yes. That is why every New Year the whole family still takes a photo under them.'],
  ], q: [['Where did the great-great-grandfather come from?', ['Shandong', 'Beijing', 'Shanghai']], ['Why did he leave?', ['There was a drought and no food', 'He wanted to study', 'He found a job']], ['What did he plant?', ['Jujube trees', 'Apple trees', 'Bamboo']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Linking an argument</h3>
    <p><b>一方面……另一方面……</b> (on the one hand … on the other), <b>然而</b> (however, formal), <b>此外</b> (moreover), <b>不过</b> (but, softer), <b>总之</b> (in short).</p>
    <h3>Disagreeing politely</h3>
    <p><b>你说的有道理，不过……</b> (you have a point, but …), <b>我不太同意</b> (I do not quite agree), <b>你是不是有点儿夸张了？</b> (are you not exaggerating a bit?).</p>
    <h3>Talking it over: 商量</h3>
    <p><b>商量</b> = to discuss and decide together: <b>我们商量一下吧。</b> <b>就这么定了！</b> = Deal!</p>`, [
    L('Making a case', [
      ['论点', 'lùndiǎn', 'argument (point)', 'argument', 'point', 'thesis'],
      ['说服', 'shuōfú', 'to convince (persuade)', 'to convince', 'to persuade'],
      ['然而', "rán'ér", 'however'],
      ['此外', 'cǐwài', 'moreover (besides)', 'moreover', 'besides', 'in addition', 'furthermore'],
      ['一方面', 'yì fāngmiàn', 'on the one hand'],
      ['总之', 'zǒngzhī', 'in short (in a word)', 'in short', 'in a word', 'all in all'],
    ], [
      ['这|不是|论点，|只是|你|的|感觉。', 'zhè|bú shì|lùndiǎn|zhǐ shì|nǐ|de|gǎnjué', 'That is not an argument, it is just your feeling.', 'This is not an argument, it is only how you feel.'],
      ['我|想|说服|他，|可是|他|不|听。', 'wǒ|xiǎng|shuōfú|tā|kěshì|tā|bù|tīng', 'I tried to convince him, but he would not listen.', 'I wanted to persuade him, but he did not listen.', 'I tried to persuade him, but he would not listen.'],
      ['这个|主意|很|好。|然而，|成本|太|高|了。', "zhège|zhǔyi|hěn|hǎo|rán'ér|chéngběn|tài|gāo|le", 'This idea is good. However, the cost is too high.', 'It is a good idea. However, it costs too much.'],
      ['一方面|工资|高，|另一方面|要|搬家。', 'yì fāngmiàn|gōngzī|gāo|lìng yì fāngmiàn|yào|bānjiā', 'On the one hand the pay is high, on the other hand I have to move.', 'On the one hand the salary is high, but on the other hand I would have to move.'],
      ['房子|很|便宜，|此外|离|公司|也|很|近。', 'fángzi|hěn|piányi|cǐwài|lí|gōngsī|yě|hěn|jìn', 'The flat is cheap, and moreover it is close to work.', 'The apartment is cheap, and besides, it is close to the office.'],
      ['总之，|我|觉得|这个|计划|可以|试试。', 'zǒngzhī|wǒ|juéde|zhège|jìhuà|kěyǐ|shìshi', 'In short, I think this plan is worth a try.', 'All in all, I think we can try this plan.'],
    ]),
    L('Disagreeing politely', [
      ['观点', 'guāndiǎn', 'point of view (viewpoint)', 'point of view', 'viewpoint', 'opinion'],
      ['有道理', 'yǒu dàolǐ', 'to make sense (have a point)', 'to make sense', 'to have a point', 'reasonable'],
      ['怀疑', 'huáiyí', 'to doubt (suspect)', 'to doubt', 'to suspect', 'doubt'],
      ['夸张', 'kuāzhāng', 'to exaggerate (exaggerated)', 'to exaggerate', 'exaggerated', 'exaggeration'],
      ['尽管', 'jǐnguǎn', 'although (despite)', 'although', 'despite', 'even though'],
      ['当然', 'dāngrán', 'of course (certainly)', 'of course', 'certainly', 'naturally'],
    ], [
      ['我|理解|你|的|观点，|但是|我|的|看法|不同。', 'wǒ|lǐjiě|nǐ|de|guāndiǎn|dànshì|wǒ|de|kànfǎ|bùtóng', 'I understand your point of view, but I see it differently.', 'I understand your viewpoint, but my opinion is different.'],
      ['你|说|的|有|一点儿|道理。', 'nǐ|shuō|de|yǒu|yìdiǎnr|dàolǐ', 'What you say makes some sense.', 'You have a bit of a point.', 'There is some truth in what you say.'],
      ['我|怀疑|这个|办法|有用。', 'wǒ|huáiyí|zhège|bànfǎ|yǒuyòng', 'I doubt this method will work.', 'I doubt that this solution is useful.', 'I doubt this way will work.'],
      ['你|是不是|有点儿|夸张|了？', 'nǐ|shì bu shì|yǒudiǎnr|kuāzhāng|le', 'Are you not exaggerating a bit?', 'Are you exaggerating a little?', 'Are you not exaggerating a little?'],
      ['尽管|有|很多|问题，|我们|还是|朋友。', 'jǐnguǎn|yǒu|hěn duō|wèntí|wǒmen|háishi|péngyou', 'Despite all the problems, we are still friends.', 'Although there are many problems, we are still friends.'],
      ['我|当然|会|好好|考虑。', 'wǒ|dāngrán|huì|hǎohǎo|kǎolǜ', 'I will of course think about it carefully.', 'Of course I will think it over carefully.'],
    ]),
    L('Finding agreement', [
      ['妥协', 'tuǒxié', 'compromise (to compromise)', 'compromise', 'to compromise'],
      ['商量', 'shāngliang', 'to discuss (talk over)', 'to discuss', 'to talk over', 'to consult'],
      ['提议', 'tíyì', 'proposal (to propose)', 'proposal', 'suggestion', 'to propose', 'to suggest'],
      ['让步', 'ràngbù', 'to make a concession (give way)', 'to make a concession', 'to give way', 'concession'],
      ['共同', 'gòngtóng', 'common (shared)', 'common', 'shared', 'joint', 'together'],
      ['终于', 'zhōngyú', 'finally (at last)', 'finally', 'at last', 'in the end'],
    ], [
      ['我们|得|找|一个|妥协|的|办法。', 'wǒmen|děi|zhǎo|yí ge|tuǒxié|de|bànfǎ', 'We have to find a compromise.', 'We need to find a way to compromise.'],
      ['我|有|一个|提议。', 'wǒ|yǒu|yí ge|tíyì', 'I have a proposal.', 'I have a suggestion.'],
      ['我们|商量|好|了，|费用|平分。', 'wǒmen|shāngliang|hǎo|le|fèiyòng|píngfēn', 'We have agreed to split the costs.', 'We talked it over and agreed to share the costs.', 'We discussed it and agreed to split the costs.'],
      ['双方|都|做了|让步。', 'shuāngfāng|dōu|zuòle|ràngbù', 'Both sides made concessions.', 'Both sides gave way.'],
      ['我们|终于|找到了|共同|的|解决|办法。', 'wǒmen|zhōngyú|zhǎodàole|gòngtóng|de|jiějué|bànfǎ', 'We finally found a common solution.', 'At last we found a joint solution.'],
    ]),
  ], { title: '去哪儿度假？', lines: [
    ['小婷', '今年我想去海边，在沙滩上躺两个星期。', 'Jīnnián wǒ xiǎng qù hǎibiān, zài shātān shang tǎng liǎng ge xīngqī.', 'This year I want to go to the seaside and lie on the beach for two weeks.'],
    ['大龙', '一方面我理解你。另一方面，我在沙滩上待两天就觉得无聊了。', 'Yì fāngmiàn wǒ lǐjiě nǐ. Lìng yì fāngmiàn, wǒ zài shātān shang dāi liǎng tiān jiù juéde wúliáo le.', 'On the one hand I understand you. On the other hand, I get bored after two days on the beach.'],
    ['小婷', '那你有什么提议？', 'Nà nǐ yǒu shénme tíyì?', 'So what do you suggest?'],
    ['大龙', '去山里。可以爬山，空气新鲜，此外还便宜。', 'Qù shān li. Kěyǐ páshān, kōngqì xīnxiān, cǐwài hái piányi.', 'The mountains. We can go hiking, the air is fresh, and moreover it is cheaper.'],
    ['小婷', '你是不是有点儿夸张了？早点儿订的话，海边也不贵。', 'Nǐ shì bu shì yǒudiǎnr kuāzhāng le? Zǎo diǎnr dìng de huà, hǎibiān yě bú guì.', 'Are you not exaggerating a bit? If we book early, the seaside is not expensive either.'],
    ['大龙', '好吧，我有一个提议：一个星期在海边，一个星期在山里？', 'Hǎo ba, wǒ yǒu yí ge tíyì: yí ge xīngqī zài hǎibiān, yí ge xīngqī zài shān li?', 'All right, I have a suggestion: a week at the seaside and a week in the mountains?'],
    ['小婷', '妥协？可以，不过山里住哪儿由你来选。', 'Tuǒxié? Kěyǐ, búguò shān li zhù nǎr yóu nǐ lái xuǎn.', 'A compromise? Fine, but you choose where we stay in the mountains.'],
    ['大龙', '就这么定了。海边由你选。', 'Jiù zhème dìng le. Hǎibiān yóu nǐ xuǎn.', 'Deal. You choose the beach.'],
  ], q: [['What does Xiao Ting want?', ['Two weeks at the seaside', 'A city break', 'Two weeks in the mountains']], ['Why does Da Long not want only the beach?', ['He gets bored after two days', 'He cannot swim', 'It is too hot']], ['What do they agree on?', ['A week at the seaside and a week in the mountains', 'Only the mountains', 'Staying at home']]] }),
);

Object.assign(C.gloss, {
  '判': 'to sentence (in court)', '入狱': 'to go to prison',
  "管理": "to manage / management",
  "方面": "aspect / area — 在……方面 = in the area of",
  "两个": "two (of something)",
  "提交了": "submitted",
  "可是": "but",
  "回复": "reply",
  "职位": "position (job)",
  "三年": "three years",
  "满意": "satisfied",
  "季度": "quarter (of a year)",
  "气氛": "atmosphere",
  "一家": "one (company, shop, family)",
  "外国": "foreign",
  "考虑": "to consider",
  "设计": "design",
  "来说": "speaking — 对……来说 = for …",
  "最新": "latest",
  "这条": "this (road, news item)",
  "关闭": "to close",
  "吸引": "to attract",
  "官员": "official",
  "收了": "accepted / took",
  "贿赂": "bribe",
  "分享": "to share",
  "查": "to check",
  "传": "to spread / pass on",
  "发表了": "published",
  "一篇": "one (article)",
  "几千": "several thousand",
  "十多万": "over a hundred thousand",
  "玩": "to play / use for fun",
  "支持": "to support",
  "公平": "fair",
  "媒体": "the media",
  "这件": "this (matter)",
  "记忆力": "memory",
  "发现了": "discovered",
  "一种": "one kind of",
  "细菌": "bacteria",
  "证明": "to prove",
  "这种": "this kind of",
  "有用": "useful / to work",
  "想法": "idea",
  "心脏病": "heart disease",
  "经常": "often / regularly",
  "病": "illness",
  "越来越多": "more and more",
  "医疗": "medical",
  "报销": "to reimburse",
  "大部分": "most / the greater part",
  "费用": "costs",
  "每年": "every year",
  "一次": "once",
  "排": "to line up — 排队 = to queue",
  "队": "line / queue",
  "效果": "effect / result",
  "不到": "less than",
  "出来": "out (completed result)",
  "时代": "era / time",
  "庄稼": "crops",
  "死": "to die",
  "排放": "to emit",
  "发电": "to generate electricity",
  "屋顶": "roof",
  "装了": "installed",
  "板": "panel / board",
  "增加": "to increase",
  "只要": "as long as",
  "大家": "everyone",
  "用电": "to use electricity",
  "必须": "must",
  "采取了": "took / adopted",
  "它": "it",
  "地球": "the Earth",
  "穷人": "poor people",
  "有钱人": "rich people",
  "原因": "reason / cause",
  "之一": "one of",
  "受": "to receive — 受教育 = to get an education",
  "简单": "simple",
  "小时候": "as a child",
  "当地": "local",
  "社会": "society",
  "逃避": "to escape",
  "离开了": "left",
  "不管": "no matter",
  "照顾": "to look after",
  "父母": "parents",
  "每一代人": "every generation",
  "自己": "oneself / one's own",
  "但": "but",
  "不好": "bad",
  "靠": "to rely on / live on",
  "退休金": "pension",
  "享有": "to enjoy (a right)",
  "言论": "speech",
  "民主": "democracy",
  "基础": "basis / foundation",
  "中": "in / during",
  "男女": "men and women",
  "同工同酬": "equal pay for equal work",
  "侵犯了": "violated",
  "员工": "employees / staff",
  "弱者": "the weak",
  "利益": "interests",
  "作出": "to make (a decision)",
  "赢": "to win",
  "看到了": "saw",
  "发生": "to happen",
  "无辜": "innocent",
  "拒绝了": "rejected",
  "上诉": "appeal",
  "楼下": "downstairs",
  "偷了": "stole",
  "逮捕了": "arrested",
  "马上": "immediately",
  "判了": "sentenced to",
  "早知道": "had I known",
  "这样": "like this",
  "外面": "outside",
  "非常": "very / extremely",
  "激烈": "fierce",
  "预计": "to expect",
  "两百万": "two million",
  "投资了": "invested",
  "开发": "to develop",
  "百分之五": "five percent",
  "持续了": "lasted",
  "下降到": "fell to",
  "最低": "lowest",
  "水平": "level",
  "增长了": "grew",
  "百分之十": "ten percent",
  "预测": "to predict",
  "慢慢": "slowly",
  "存够了": "have saved enough",
  "咖啡馆": "café",
  "敢": "to dare",
  "处理": "to deal with",
  "店": "shop",
  "称赞": "to praise",
  "哭": "to cry",
  "认出来": "to recognise",
  "不同": "different / difference",
  "用了": "used",
  "感情": "feelings",
  "故宫": "the Forbidden City",
  "明朝": "the Ming dynasty",
  "十九": "nineteen",
  "初": "beginning (of a period)",
  "经过": "after / through",
  "长期": "long-term / long",
  "斗争": "struggle",
  "获得了": "gained",
  "广场": "square",
  "这位": "this (polite, for people)",
  "在位": "to reign",
  "六十": "sixty",
  "节日": "festival / holiday",
  "全家": "the whole family",
  "包": "to wrap / make (dumplings)",
  "月饼": "mooncakes",
  "月亮": "the moon",
  "那里": "there",
  "传下来": "to be handed down",
  "地方": "place",
  "两种": "two kinds of",
  "广东": "Guangdong (province)",
  "语言": "language",
  "部分": "part",
  "五十六": "fifty-six",
  "说起": "when talking about",
  "感觉": "feeling",
  "成本": "cost",
  "另一方面": "on the other hand",
  "道理": "sense / reason",
  "是不是": "is it not … ?",
  "还是": "still",
  "好好": "properly / carefully",
  "双方": "both sides",
  "做了": "made / did",
  "找到了": "found",
});

C.sources.push('Chinese Testing International: HSK levels 4–5 vocabulary and grammar scope');
})();
