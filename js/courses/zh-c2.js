// OpenLingo: Chinese course, part 7 (CEFR C2, about HSK 6 and beyond). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as zh.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.zh;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>Hedging: 似乎, 在一定程度上</h3>
    <p>Careful Chinese hedges with <b>似乎</b> (seemingly), <b>在一定程度上</b> (to a certain degree), <b>据我所知</b> (as far as I know), <b>恐怕</b> (I am afraid, probably).</p>
    <h3>Irony: 真行, 好极了</h3>
    <p><b>你真行啊！</b> can praise or mock: tone decides. <b>好极了</b> said flatly after bad news means the opposite.</p>
    <h3>Understatement: 不太, 有点儿</h3>
    <p><b>不太理想</b> (not quite ideal) often means "bad"; <b>有点儿问题</b> (a bit of a problem) can be serious.</p>`, [
    L('Hedging', [
      ['似乎', 'sìhū', 'seemingly', 'apparently', 'it seems'],
      ['保留意见', 'bǎoliú yìjiàn', 'reservation (to reserve judgement)', 'reservation', 'reservations'],
      ['含糊', 'hánhu', 'vague (ambiguous)', 'vague', 'ambiguous'],
      ['暗示', 'ànshì', 'to hint', 'to imply', 'hint'],
      ['据我所知', 'jù wǒ suǒ zhī', 'as far as I know'],
    ], [
      ['表面上|似乎|一切|正常，|但|我|总|觉得|不|对。', 'biǎomiàn shang|sìhū|yíqiè|zhèngcháng|dàn|wǒ|zǒng|juéde|bú|duì', 'On the surface everything seems normal, but I keep feeling something is wrong.', 'Everything seems fine on the surface, but I always feel something is off.'],
      ['他|对|这个|方案|有|保留意见。', 'tā|duì|zhège|fāng’àn|yǒu|bǎoliú yìjiàn', 'He has reservations about this plan.', 'He has reservations about this proposal.'],
      ['她|的|回答|很|含糊。', 'tā|de|huídá|hěn|hánhu', 'Her answer was very vague.', 'Her reply was quite ambiguous.'],
      ['他|只是|暗示|可能|会|有|变化。', 'tā|zhǐshì|ànshì|kěnéng|huì|yǒu|biànhuà', 'He only hinted that there might be changes.', 'He merely implied that changes were possible.'],
      ['据我所知，|还|没有|做|决定。', 'jù wǒ suǒ zhī|hái|méiyǒu|zuò|juédìng', 'As far as I know, no decision has been made yet.', 'As far as I know, the decision has not been made yet.'],
    ]),
    L('Irony', [
      ['讽刺', 'fěngcì', 'irony (satire)', 'irony', 'satire', 'sarcasm'],
      ['嘲笑', 'cháoxiào', 'to mock (ridicule)', 'to mock', 'to ridicule', 'to laugh at'],
      ['尖刻', 'jiānkè', 'caustic (biting)', 'caustic', 'biting', 'cutting'],
      ['字面', 'zìmiàn', 'literal (on the surface)', 'literal', 'literally'],
      ['言外之意', 'yán wài zhī yì', 'implication (what is left unsaid)', 'implication', 'the unspoken meaning'],
    ], [
      ['他|没|听出|讽刺|的|意思，|还|生气|了。', 'tā|méi|tīngchū|fěngcì|de|yìsi|hái|shēngqì|le', 'He did not catch the irony and even got angry.', 'He missed the irony and got upset.'],
      ['她|的|语气|里|带着|一点|嘲笑。', 'tā|de|yǔqì|lǐ|dàizhe|yìdiǎn|cháoxiào', 'Her tone carried a little mockery.', 'There was a hint of mockery in her tone.'],
      ['别|说话|这么|尖刻，|我|只是|问问。', 'bié|shuōhuà|zhème|jiānkè|wǒ|zhǐshì|wènwen', 'Do not speak so caustically, I was only asking.', 'Do not be so cutting, I was just asking.'],
      ['这|句|话|不能|从|字面|上|理解，|要|体会|言外之意。', 'zhè|jù|huà|bùnéng|cóng|zìmiàn|shang|lǐjiě|yào|tǐhuì|yán wài zhī yì', 'This sentence cannot be taken literally; you have to hear the implication.', 'You should not understand this literally; listen for what is left unsaid.'],
    ]),
    L('Understatement', [
      ['委婉', 'wěiwǎn', 'tactful (euphemistic)', 'tactful', 'euphemistic', 'indirect'],
      ['言过其实', 'yán guò qí shí', 'to overstate (exaggerate)', 'to overstate', 'overstatement'],
      ['低估', 'dīgū', 'to underestimate'],
      ['含蓄', 'hánxù', 'reserved (implicit)', 'reserved', 'implicit', 'understated'],
      ['不言而喻', 'bù yán ér yù', 'it goes without saying', 'self-evident'],
    ], [
      ['他|想|说得|委婉|一点，|可是|已经|晚|了。', 'tā|xiǎng|shuōde|wěiwǎn|yìdiǎn|kěshì|yǐjīng|wǎn|le', 'He wanted to put it more tactfully, but it was already too late.', 'He tried to say it more indirectly, but it was too late.'],
      ['说|这|是|失败|一点|也|不|夸张。', 'shuō|zhè|shì|shībài|yìdiǎn|yě|bù|kuāzhāng', 'Calling this a failure is no exaggeration at all.', 'To say this is a failure is not an exaggeration at all.'],
      ['不要|低估|我们|面临|的|困难。', 'búyào|dīgū|wǒmen|miànlín|de|kùnnan', 'Do not underestimate the difficulties we face.', 'Do not underestimate the difficulties facing us.'],
      ['中国人|表达|感情|往往|比较|含蓄。', 'Zhōngguórén|biǎodá|gǎnqíng|wǎngwǎng|bǐjiào|hánxù', 'Chinese people often express feelings in a fairly reserved way.', 'Chinese people tend to be rather reserved in expressing emotions.'],
      ['这|件|事|的|重要性|不言而喻。', 'zhè|jiàn|shì|de|zhòngyàoxìng|bù yán ér yù', 'The importance of this matter goes without saying.', 'The importance of this is self-evident.'],
    ]),
  ], { title: '还不错', lines: [
    ['丽丽', '你看了我的书稿吗？觉得怎么样？', 'Nǐ kànle wǒ de shūgǎo ma? Juéde zěnmeyàng?', 'Have you read my manuscript? What do you think?'],
    ['大伟', '嗯，还不错。有几个地方挺有意思的。', 'Ng, hái búcuò. Yǒu jǐ ge dìfang tǐng yǒu yìsi de.', 'Well, not bad. A few parts are quite interesting.'],
    ['丽丽', '几个地方？听起来像客气话。', 'Jǐ ge dìfang? Tīng qǐlai xiàng kèqihuà.', 'A few parts? That sounds like politeness.'],
    ['大伟', '好吧，说实话：中间似乎有点儿拖。', 'Hǎo ba, shuō shíhuà: zhōngjiān sìhū yǒudiǎnr tuō.', 'All right, to be honest: the middle seems a bit drawn out.'],
    ['丽丽', '有点儿拖！你真会照顾我的面子。', 'Yǒudiǎnr tuō! Nǐ zhēn huì zhàogù wǒ de miànzi.', 'A bit drawn out! You really know how to save my face.'],
    ['大伟', '你误会了。结尾非常精彩，这可不是小事。', 'Nǐ wùhuì le. Jiéwěi fēicháng jīngcǎi, zhè kě bú shì xiǎoshì.', 'You have misunderstood. The ending is brilliant, and that is no small thing.'],
  ], q: [['What does Dawei first say about the manuscript?', ['That it is not bad', 'That it is a masterpiece', 'That he has not read it']], ['What is his real criticism?', ['The middle is drawn out', 'The ending is weak', 'The title is boring']], ['How does Lili react to "a bit drawn out"?', ['With irony', 'With gratitude', 'With silence']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>Impersonal academic style</h3>
    <p>Papers avoid 我: <b>本文探讨</b> (this paper explores), <b>研究表明</b> (research shows), <b>笔者认为</b> (the present writer believes).</p>
    <h3>Linking: 即, 然而, 因此</h3>
    <p><b>即</b> (namely, that is), <b>然而</b> (however, written), <b>因此</b> (therefore), <b>综上所述</b> (to sum up).</p>
    <h3>Citing: 据, 引用</h3>
    <p><b>据王教授研究</b> (according to Professor Wang’s research), <b>引自</b> (quoted from).</p>`, [
    L('Structure', [
      ['摘要', 'zhāiyào', 'abstract (summary)', 'abstract', 'summary'],
      ['章节', 'zhāngjié', 'chapter (section)', 'chapter', 'section', 'chapters'],
      ['公理', 'gōnglǐ', 'axiom'],
      ['方法论', 'fāngfǎlùn', 'methodology'],
      ['综上所述', 'zōng shàng suǒ shù', 'to sum up', 'in summary', 'in conclusion'],
    ], [
      ['摘要|不|应|超过|三百|字。', 'zhāiyào|bù|yīng|chāoguò|sānbǎi|zì', 'The abstract should not exceed three hundred characters.', 'The abstract should be no longer than three hundred characters.'],
      ['本文|第一|章|提出|研究|假设。', 'běnwén|dì-yī|zhāng|tíchū|yánjiū|jiǎshè', 'The first chapter of this paper puts forward the research hypothesis.', 'In the first chapter this paper sets out the research hypothesis.'],
      ['方法论|部分|必须|写|清楚。', 'fāngfǎlùn|bùfen|bìxū|xiě|qīngchu', 'The methodology section must be written clearly.', 'The methodology part has to be written clearly.'],
      ['综上所述，|这个|假设|基本|成立。', 'zōng shàng suǒ shù|zhège|jiǎshè|jīběn|chénglì', 'To sum up, this hypothesis basically holds.', 'In summary, the hypothesis is largely supported.'],
    ]),
    L('Argument', [
      ['论据', 'lùnjù', 'grounds (supporting evidence)', 'grounds', 'supporting evidence'],
      ['逻辑漏洞', 'luójí lòudòng', 'logical flaw', 'loophole in logic', 'gap in the logic'],
      ['驳斥', 'bóchì', 'to rebut (repudiate)', 'to rebut', 'to repudiate'],
      ['前提', 'qiántí', 'premise (precondition)', 'premise', 'precondition'],
      ['严谨', 'yánjǐn', 'rigorous', 'meticulous'],
    ], [
      ['每个|论点|都|需要|充分|论证。', 'měi ge|lùndiǎn|dōu|xūyào|chōngfèn|lùnzhèng', 'Every argument needs to be fully demonstrated.', 'Each point has to be argued thoroughly.'],
      ['作者|反驳|了|传统|的|观点。', 'zuòzhě|fǎnbó|le|chuántǒng|de|guāndiǎn', 'The author refuted the traditional view.', 'The author rebutted the conventional view.'],
      ['这个|结论|的|前提|是|数据|可靠。', 'zhège|jiélùn|de|qiántí|shì|shùjù|kěkào', 'The premise of this conclusion is that the data are reliable.', 'This conclusion assumes that the data are reliable.'],
      ['他|的|论证|不够|严谨。', 'tā|de|lùnzhèng|búgòu|yánjǐn', 'His argumentation is not rigorous enough.', 'His argument is not rigorous enough.'],
    ]),
    L('Sources', [
      ['引文', 'yǐnwén', 'quotation (citation)', 'quotation', 'citation'],
      ['脚注', 'jiǎozhù', 'footnote'],
      ['参考文献', 'cānkǎo wénxiàn', 'references (bibliography)', 'references', 'bibliography'],
      ['审稿', 'shěngǎo', 'to review a manuscript (peer review)', 'peer review', 'to review'],
      ['抄袭', 'chāoxí', 'to plagiarise (plagiarism)', 'plagiarism', 'to plagiarise', 'to plagiarize'],
    ], [
      ['每|条|引文|都|要|加|脚注。', 'měi|tiáo|yǐnwén|dōu|yào|jiā|jiǎozhù', 'Every quotation needs a footnote.', 'Each citation must have a footnote added.'],
      ['参考文献|按|作者|姓名|排列。', 'cānkǎo wénxiàn|àn|zuòzhě|xìngmíng|páiliè', 'The references are arranged by the authors’ names.', 'The bibliography is ordered by author name.'],
      ['论文|已经|通过|审稿。', 'lùnwén|yǐjīng|tōngguò|shěngǎo', 'The paper has already passed peer review.', 'The paper has passed review.'],
      ['抄袭|在|学术界|是|严重|的|错误。', 'chāoxí|zài|xuéshùjiè|shì|yánzhòng|de|cuòwù', 'Plagiarism is a serious offence in academia.', 'In academia plagiarism is a grave mistake.'],
    ]),
  ], { title: '审稿意见', lines: [
    ['教授', '你的论文我看了，假设很有意思。', 'Nǐ de lùnwén wǒ kàn le, jiǎshè hěn yǒu yìsi.', 'I have read your paper. The hypothesis is very interesting.'],
    ['小明', '谢谢。方法论部分清楚吗？', 'Xièxie. Fāngfǎlùn bùfen qīngchu ma?', 'Thank you. Is the methodology section clear?'],
    ['教授', '基本清楚。然而，有些论点论证不足。', 'Jīběn qīngchu. Rán’ér, yǒuxiē lùndiǎn lùnzhèng bùzú.', 'Basically clear. However, some arguments are not sufficiently demonstrated.'],
    ['小明', '您是说第二章吗？', 'Nín shì shuō dì-èr zhāng ma?', 'Do you mean the second chapter?'],
    ['教授', '对。那里引用了王教授的话，却没有脚注。', 'Duì. Nàli yǐnyòngle Wáng jiàoshòu de huà, què méiyǒu jiǎozhù.', 'Yes. Professor Wang is quoted there, but there is no footnote.'],
    ['小明', '您说得对，我马上改。', 'Nín shuō de duì, wǒ mǎshàng gǎi.', 'You are right, I will correct it at once.'],
  ], q: [['What does the professor like?', ['The hypothesis', 'The conclusion', 'The bibliography']], ['What is missing in the second chapter?', ['A footnote', 'A hypothesis', 'An abstract']], ['What is the general problem?', ['Some arguments are not well supported', 'The paper is plagiarised', 'The abstract is too long']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Conditions: 前提是, 只要</h3>
    <p><b>我们可以同意，前提是……</b> = we can agree, on condition that …; <b>只要……就</b> (as long as … then).</p>
    <h3>Diplomatic phrases</h3>
    <p><b>我们愿意考虑</b> (we are willing to consider), <b>不排除</b> (we do not rule out), <b>双方</b> (both sides), <b>互利共赢</b> (mutual benefit, win-win).</p>`, [
    L('At the table', [
      ['谈判代表', 'tánpàn dàibiǎo', 'negotiator (delegate)', 'negotiator', 'delegate'],
      ['报价', 'bàojià', 'quoted price (offer)', 'quote', 'offer', 'bid'],
      ['还价', 'huánjià', 'to counteroffer (haggle)', 'to haggle', 'counteroffer', 'to bargain'],
      ['底线', 'dǐxiàn', 'bottom line', 'red line'],
      ['僵局', 'jiāngjú', 'deadlock', 'impasse', 'stalemate'],
    ], [
      ['有|经验|的|谈判代表|从来|不|亮|底牌。', 'yǒu|jīngyàn|de|tánpàn dàibiǎo|cónglái|bú|liàng|dǐpái', 'An experienced negotiator never shows his hand.', 'Experienced negotiators never reveal their cards.'],
      ['他们|的|报价|太|低，|我们|可以|还价。', 'tāmen|de|bàojià|tài|dī|wǒmen|kěyǐ|huánjià', 'Their offer is too low; we can make a counteroffer.', 'Their quote is too low, but we can haggle.'],
      ['这|是|我们|的|底线，|不能|再|让|了。', 'zhè|shì|wǒmen|de|dǐxiàn|bùnéng|zài|ràng|le', 'This is our bottom line; we cannot give any more.', 'This is our red line, we cannot concede any further.'],
      ['谈判|三|天|后|陷入|了|僵局。', 'tánpàn|sān|tiān|hòu|xiànrù|le|jiāngjú', 'After three days the negotiations reached a deadlock.', 'Three days later the talks fell into an impasse.'],
    ]),
    L('Diplomacy', [
      ['调解', 'tiáojiě', 'to mediate (mediation)', 'to mediate', 'mediation'],
      ['停火', 'tínghuǒ', 'ceasefire', 'to cease fire'],
      ['禁运', 'jìnyùn', 'embargo'],
      ['领海', 'lǐnghǎi', 'territorial waters'],
      ['互利共赢', 'hùlì gòngyíng', 'mutual benefit (win-win)', 'win-win', 'mutual benefit'],
    ], [
      ['一个|中立|国家|出面|调解。', 'yí ge|zhōnglì|guójiā|chūmiàn|tiáojiě', 'A neutral country stepped in to mediate.', 'A neutral country came forward as mediator.'],
      ['停火|第一|天|就|被|打破|了。', 'tínghuǒ|dì-yī|tiān|jiù|bèi|dǎpò|le', 'The ceasefire was broken on the very first day.', 'The ceasefire was violated on the first day.'],
      ['只要|双方|尊重|彼此|的|主权，|就|能|签署|协议。', 'zhǐyào|shuāngfāng|zūnzhòng|bǐcǐ|de|zhǔquán|jiù|néng|qiānshǔ|xiéyì', 'As long as both sides respect each other’s sovereignty, the agreement can be signed.', 'If both sides respect one another’s sovereignty, they can sign the accord.'],
      ['我们|追求|的|是|互利共赢。', 'wǒmen|zhuīqiú|de|shì|hùlì gòngyíng', 'What we pursue is mutual benefit.', 'We are aiming for a win-win outcome.'],
    ]),
    L('Compromise', [
      ['和解', 'héjiě', 'settlement (reconciliation)', 'settlement', 'reconciliation', 'to settle'],
      ['出发点', 'chūfādiǎn', 'starting point', 'point of departure'],
      ['可以接受', 'kěyǐ jiēshòu', 'acceptable'],
      ['不排除', 'bù páichú', 'not to rule out', 'do not rule out'],
      ['各让一步', 'gè ràng yí bù', 'each side gives a little (meet halfway)', 'meet halfway', 'each side concedes'],
    ], [
      ['最后|他们|在|庭外|和解|了。', 'zuìhòu|tāmen|zài|tíngwài|héjiě|le', 'In the end they settled out of court.', 'Finally they reached an out-of-court settlement.'],
      ['您|的|建议|可以|作为|出发点。', 'nín|de|jiànyì|kěyǐ|zuòwéi|chūfādiǎn', 'Your suggestion can serve as a starting point.', 'Your proposal could be a point of departure.'],
      ['这个|期限|我们|不能|接受。', 'zhège|qīxiàn|wǒmen|bùnéng|jiēshòu', 'We cannot accept this deadline.', 'This deadline is not acceptable to us.'],
      ['我们|不排除|这种|可能性。', 'wǒmen|bù páichú|zhè zhǒng|kěnéngxìng', 'We do not rule out this possibility.', 'We would not rule out such a possibility.'],
      ['大家|各让一步|吧。', 'dàjiā|gè ràng yí bù|ba', 'Let us all meet halfway.', 'Let everyone give a little.'],
    ]),
  ], { title: '最后一轮', lines: [
    ['经理', '说实话，你们的要求超出了我们的底线。', 'Shuō shíhuà, nǐmen de yāoqiú chāochūle wǒmen de dǐxiàn.', 'To be honest, your demands go beyond our bottom line.'],
    ['工会代表', '我们要求加薪百分之十，这并不夸张。', 'Wǒmen yāoqiú jiāxīn bǎi fēn zhī shí, zhè bìng bù kuāzhāng.', 'We are asking for a ten percent rise. That is no exaggeration.'],
    ['经理', '我们愿意考虑百分之五，再加年终奖。', 'Wǒmen yuànyì kǎolǜ bǎi fēn zhī wǔ, zài jiā niánzhōngjiǎng.', 'We are willing to consider five percent, plus a year-end bonus.'],
    ['工会代表', '五不能接受。不过七的话，我们不排除。', 'Wǔ bùnéng jiēshòu. Búguò qī dehuà, wǒmen bù páichú.', 'Five is unacceptable. But seven we do not rule out.'],
    ['经理', '七可以，前提是罢工马上停止。', 'Qī kěyǐ, qiántí shì bàgōng mǎshàng tíngzhǐ.', 'Seven is possible, on condition that the strike stops immediately.'],
    ['工会代表', '我得跟会员商量。不过听起来大家各让了一步。', 'Wǒ děi gēn huìyuán shāngliang. Búguò tīng qǐlai dàjiā gè ràngle yí bù.', 'I have to discuss it with the members. But it sounds like everyone has met halfway.'],
  ], q: [['What does the union first ask for?', ['A ten percent rise', 'A seven percent rise', 'A shorter week']], ['What condition does the manager set?', ['The strike must stop at once', 'Nobody gets a bonus', 'The union must dissolve']], ['What will the union rep do next?', ['Discuss it with the members', 'Sign immediately', 'Leave the talks']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Legal language</h3>
    <p>Courts use formal verbs: <b>判处</b> (to sentence), <b>宣判</b> (to pronounce a verdict), <b>提起上诉</b> (to file an appeal), <b>无罪释放</b> (to acquit and release).</p>
    <h3>The passive with 被 and 予以</h3>
    <p><b>被告被判处三年有期徒刑。</b> = The defendant was sentenced to three years’ imprisonment. <b>予以驳回</b> = to reject (formal).</p>`, [
    L('The trial', [
      ['公诉', 'gōngsù', 'public prosecution', 'prosecution'],
      ['辩护律师', 'biànhù lǜshī', 'defence lawyer', 'defense attorney', 'counsel for the defence'],
      ['原告', 'yuángào', 'plaintiff', 'claimant'],
      ['庭审', 'tíngshěn', 'court hearing (trial)', 'trial', 'court hearing'],
      ['证词', 'zhèngcí', 'testimony', 'statement'],
    ], [
      ['检察官|认为|被告|有|作案|动机。', 'jiǎncháguān|rènwéi|bèigào|yǒu|zuò’àn|dòngjī', 'The prosecutor believes the defendant had a motive for the crime.', 'The prosecutor argues that the accused had a motive.'],
      ['辩护律师|对|每|一|项|证据|都|提出|了|质疑。', 'biànhù lǜshī|duì|měi|yí|xiàng|zhèngjù|dōu|tíchū|le|zhìyí', 'The defence lawyer questioned every piece of evidence.', 'Counsel for the defence challenged every piece of evidence.'],
      ['因为|证人|生病，|庭审|推迟|了。', 'yīnwèi|zhèngrén|shēngbìng|tíngshěn|tuīchí|le', 'The hearing was postponed because a witness was ill.', 'Because the witness fell ill, the trial was postponed.'],
      ['她|的|证词|改变|了|整个|案件|的|走向。', 'tā|de|zhèngcí|gǎibiàn|le|zhěnggè|ànjiàn|de|zǒuxiàng', 'Her testimony changed the direction of the whole case.', 'Her testimony changed the course of the entire case.'],
    ]),
    L('Evidence', [
      ['物证', 'wùzhèng', 'physical evidence', 'material evidence'],
      ['不在场证明', 'bú zài chǎng zhèngmíng', 'alibi'],
      ['嫌疑', 'xiányí', 'suspicion', 'suspected'],
      ['可信', 'kěxìn', 'credible', 'believable', 'trustworthy'],
      ['自相矛盾', 'zì xiāng máodùn', 'self-contradictory', 'to contradict oneself'],
    ], [
      ['物证|是|非法|取得|的。', 'wùzhèng|shì|fēifǎ|qǔdé|de', 'The physical evidence was obtained illegally.', 'The material evidence was gathered unlawfully.'],
      ['被告|那|天|晚上|有|不在场证明。', 'bèigào|nà|tiān|wǎnshang|yǒu|bú zài chǎng zhèngmíng', 'The defendant has an alibi for that night.', 'The accused has an alibi for that evening.'],
      ['他|有|重大|嫌疑。', 'tā|yǒu|zhòngdà|xiányí', 'He is under strong suspicion.', 'He is a prime suspect.'],
      ['这个|证人|的|话|不|太|可信。', 'zhège|zhèngrén|de|huà|bú|tài|kěxìn', 'This witness’s words are not very credible.', 'What this witness says is not very believable.'],
      ['律师|指出|证词|自相矛盾。', 'lǜshī|zhǐchū|zhèngcí|zì xiāng máodùn', 'The lawyer pointed out that the testimony was self-contradictory.', 'The lawyer pointed out that the statement contradicted itself.'],
    ]),
    L('The verdict', [
      ['陪审团', 'péishěntuán', 'jury'],
      ['无罪释放', 'wúzuì shìfàng', 'to acquit (and release)', 'to acquit', 'acquittal'],
      ['判处', 'pànchǔ', 'to sentence'],
      ['上诉', 'shàngsù', 'to appeal (appeal)', 'to appeal', 'appeal'],
      ['赦免', 'shèmiǎn', 'to pardon (pardon)', 'pardon', 'to pardon', 'amnesty'],
    ], [
      ['法院|将|在|周五|宣判。', 'fǎyuàn|jiāng|zài|zhōuwǔ|xuānpàn', 'The court will pronounce its verdict on Friday.', 'The court will deliver the verdict on Friday.'],
      ['由于|证据|不足，|被告|被|无罪释放。', 'yóuyú|zhèngjù|bùzú|bèigào|bèi|wúzuì shìfàng', 'Due to insufficient evidence, the defendant was acquitted.', 'Owing to lack of evidence, the accused was acquitted and released.'],
      ['他|被|判处|三|年|有期徒刑。', 'tā|bèi|pànchǔ|sān|nián|yǒuqī túxíng', 'He was sentenced to three years’ imprisonment.', 'He was sentenced to three years in prison.'],
      ['辩方|已经|提起|上诉。', 'biànfāng|yǐjīng|tíqǐ|shàngsù', 'The defence has already filed an appeal.', 'The defence has already appealed.'],
      ['判决|还|没有|生效。', 'pànjué|hái|méiyǒu|shēngxiào', 'The verdict has not yet taken effect.', 'The judgment has not come into force yet.'],
    ]),
  ], { title: '宣判之前', lines: [
    ['记者', '您对今天的判决有什么期待？', 'Nín duì jīntiān de pànjué yǒu shénme qīdài?', 'What do you expect from today’s verdict?'],
    ['律师', '我期待无罪释放。物证太弱了。', 'Wǒ qīdài wúzuì shìfàng. Wùzhèng tài ruò le.', 'I expect an acquittal. The physical evidence is too weak.'],
    ['记者', '检察官说他有重大嫌疑。', 'Jiǎncháguān shuō tā yǒu zhòngdà xiányí.', 'The prosecutor says he is under strong suspicion.'],
    ['律师', '嫌疑不等于证据。我的当事人有不在场证明。', 'Xiányí bù děngyú zhèngjù. Wǒ de dāngshìrén yǒu bú zài chǎng zhèngmíng.', 'Suspicion does not equal evidence. My client has an alibi.'],
    ['记者', '那邻居的证词呢？', 'Nà línjū de zhèngcí ne?', 'What about the neighbour’s testimony?'],
    ['律师', '自相矛盾的地方太多了。如果判他有罪，我们就上诉。', 'Zì xiāng máodùn de dìfang tài duō le. Rúguǒ pàn tā yǒuzuì, wǒmen jiù shàngsù.', 'It contradicts itself in too many places. If he is found guilty, we will appeal.'],
  ], q: [['What does the lawyer expect?', ['An acquittal', 'A long sentence', 'A postponement']], ['What does the client have?', ['An alibi', 'A confession', 'A criminal record']], ['What will they do if he is found guilty?', ['Appeal', 'Accept it', 'Leave the country']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Written science style</h3>
    <p>Science writing uses <b>进行</b> + verb (<b>进行实验</b>, to conduct an experiment), <b>具有</b> (to possess), <b>表明</b> (to indicate) and <b>尚</b> (still, written form of 还): <b>尚无定论</b> (there is no conclusion yet).</p>
    <h3>Degrees of certainty</h3>
    <p><b>毫无疑问</b> (without doubt), <b>很可能</b> (very likely), <b>不排除</b> (not ruled out), <b>可能性不大</b> (unlikely).</p>`, [
    L('Method', [
      ['对照组', 'duìzhàozǔ', 'control group'],
      ['样本', 'yàngběn', 'sample (specimen)', 'sample', 'specimen'],
      ['可重复性', 'kě chóngfù xìng', 'reproducibility', 'replicability'],
      ['误差', 'wùchā', 'margin of error (error)', 'margin of error', 'error'],
      ['偏差', 'piānchā', 'deviation (bias)', 'deviation', 'bias'],
    ], [
      ['实验|必须|设立|对照组。', 'shíyàn|bìxū|shèlì|duìzhàozǔ', 'An experiment must have a control group.', 'The experiment has to set up a control group.'],
      ['样本|太|小，|无法|得出|结论。', 'yàngběn|tài|xiǎo|wúfǎ|déchū|jiélùn', 'The sample is too small to draw a conclusion.', 'The sample is too small for any conclusion.'],
      ['可重复性|是|科学|的|基础。', 'kě chóngfù xìng|shì|kēxué|de|jīchǔ', 'Reproducibility is the foundation of science.', 'Replicability is the basis of science.'],
      ['这个|偏差|还|在|误差|范围|之内。', 'zhège|piānchā|hái|zài|wùchā|fànwéi|zhī nèi', 'This deviation is still within the margin of error.', 'The deviation is still within the error range.'],
    ]),
    L('Proof and doubt', [
      ['证实', 'zhèngshí', 'to confirm (verify)', 'to confirm', 'to verify', 'to prove'],
      ['推翻', 'tuīfān', 'to overturn (disprove)', 'to overturn', 'to disprove', 'to overthrow'],
      ['怀疑精神', 'huáiyí jīngshén', 'scepticism (sceptical spirit)', 'scepticism', 'skepticism'],
      ['定论', 'dìnglùn', 'final conclusion', 'settled conclusion'],
      ['误区', 'wùqū', 'misconception (pitfall)', 'misconception', 'pitfall'],
    ], [
      ['这个|理论|至今|没有|被|证实。', 'zhège|lǐlùn|zhìjīn|méiyǒu|bèi|zhèngshí', 'This theory has not been confirmed to this day.', 'So far this theory has not been verified.'],
      ['爱因斯坦|没有|推翻|牛顿，|而是|发展|了|他。', 'Àiyīnsītǎn|méiyǒu|tuīfān|Niúdùn|ér shì|fāzhǎn|le|tā', 'Einstein did not overturn Newton but developed his ideas.', 'Einstein did not disprove Newton; he built on him.'],
      ['科学家|需要|怀疑精神。', 'kēxuéjiā|xūyào|huáiyí jīngshén', 'Scientists need scepticism.', 'Scientists need a sceptical spirit.'],
      ['关于|这个|问题|尚|无|定论。', 'guānyú|zhège|wèntí|shàng|wú|dìnglùn', 'There is as yet no final conclusion on this question.', 'This question is still unsettled.'],
      ['这|是|一个|常见|的|误区。', 'zhè|shì|yí ge|chángjiàn|de|wùqū', 'This is a common misconception.', 'It is a frequent misconception.'],
    ]),
    L('Knowledge', [
      ['认知', 'rènzhī', 'cognition (understanding)', 'cognition', 'understanding', 'perception'],
      ['范式', 'fànshì', 'paradigm'],
      ['实证', 'shízhèng', 'empirical (evidence)', 'empirical', 'empirical evidence'],
      ['客观性', 'kèguānxìng', 'objectivity', 'impartiality'],
      ['核心期刊', 'héxīn qīkān', 'core journal (leading journal)', 'leading journal', 'core journal'],
    ], [
      ['新|的|发现|改变|了|我们|的|认知。', 'xīn|de|fāxiàn|gǎibiàn|le|wǒmen|de|rènzhī', 'The new discovery changed our understanding.', 'New findings have changed our perception.'],
      ['这|是|一|次|范式|转变。', 'zhè|shì|yí|cì|fànshì|zhuǎnbiàn', 'This is a paradigm shift.', 'This is a shift of paradigm.'],
      ['这个|说法|缺乏|实证|支持。', 'zhège|shuōfǎ|quēfá|shízhèng|zhīchí', 'This claim lacks empirical support.', 'This statement lacks empirical evidence.'],
      ['研究者|的|客观性|不容|怀疑。', 'yánjiūzhě|de|kèguānxìng|bùróng|huáiyí', 'The researcher’s objectivity must not be in doubt.', 'The researcher’s impartiality is beyond doubt.'],
      ['文章|发表|在|核心期刊|上。', 'wénzhāng|fābiǎo|zài|héxīn qīkān|shang', 'The article was published in a leading journal.', 'The paper appeared in a core journal.'],
    ]),
  ], { title: '神药', lines: [
    ['安娜', '你看到那个新药的新闻了吗？据说一周就能治好失眠。', 'Nǐ kàndào nàge xīn yào de xīnwén le ma? Jùshuō yì zhōu jiù néng zhìhǎo shīmián.', 'Have you seen the news about that new drug? They say it can cure insomnia in a week.'],
    ['薇拉', '看了。实验样本只有二十个人，也没有对照组。', 'Kàn le. Shíyàn yàngběn zhǐyǒu èrshí ge rén, yě méiyǒu duìzhàozǔ.', 'I have. The sample was only twenty people, and there was no control group.'],
    ['安娜', '那又怎么样？结果很好啊。', 'Nà yòu zěnmeyàng? Jiéguǒ hěn hǎo a.', 'So what? The results are very good.'],
    ['薇拉', '二十个人不能证实什么。别人还没有重复过。', 'Èrshí ge rén bùnéng zhèngshí shénme. Biérén hái méiyǒu chóngfùguo.', 'Twenty people cannot confirm anything. Nobody else has repeated it.'],
    ['安娜', '你总是这么爱怀疑。', 'Nǐ zǒngshì zhème ài huáiyí.', 'You are always so sceptical.'],
    ['薇拉', '不排除它有效，只是尚无定论。', 'Bù páichú tā yǒuxiào, zhǐshì shàng wú dìnglùn.', 'It is not ruled out that it works; there is just no final conclusion yet.'],
  ], q: [['What is the new drug supposed to cure?', ['Insomnia', 'Headaches', 'Allergies']], ['What was missing from the experiment?', ['A control group', 'A sample', 'Any results']], ['What is Vera’s final position?', ['It might work but it is not settled', 'It certainly does not work', 'She will take it tomorrow']]] }),

  U('Chengyu and sayings', 'Four-character idioms and proverbs every educated speaker knows', `
    <h3>Chengyu: 成语</h3>
    <p>Most chengyu are four characters and many come from classical stories: <b>画蛇添足</b> (drawing legs on a snake: overdoing it), <b>守株待兔</b> (waiting by a tree stump for a rabbit: waiting for luck), <b>对牛弹琴</b> (playing the lute to a cow: wasting words).</p>
    <h3>Sayings: 俗语</h3>
    <p><b>没有不透风的墙</b> (there is no wall the wind cannot get through: secrets get out), <b>早起的鸟儿有虫吃</b> (the early bird gets the worm).</p>`, [
    L('Classic chengyu', [
      ['杞人忧天', 'qǐ rén yōu tiān', 'needless worry (fear the sky falling)', 'needless worry', 'to worry over nothing'],
      ['守株待兔', 'shǒu zhū dài tù', 'to wait for luck (not make an effort)', 'to wait for a windfall', 'to wait for luck'],
      ['塞翁失马', 'sài wēng shī mǎ', 'a blessing in disguise'],
      ['亡羊补牢', 'wáng yáng bǔ láo', 'better late than never (fix the pen after losing sheep)', 'better late than never', 'to mend the fold after losing sheep'],
      ['井底之蛙', 'jǐng dǐ zhī wā', 'a frog in a well (narrow-minded person)', 'a frog in a well', 'narrow-minded person'],
    ], [
      ['文章|已经|很|好|了，|再|加|就是|画蛇添足。', 'wénzhāng|yǐjīng|hěn|hǎo|le|zài|jiā|jiù shì|huà shé tiān zú', 'The essay is already good; adding more would be overdoing it.', 'The article is fine as it is; adding more would be gilding the lily.'],
      ['找|工作|不能|守株待兔。', 'zhǎo|gōngzuò|bùnéng|shǒu zhū dài tù', 'You cannot look for a job by just waiting for luck.', 'When job hunting you cannot just wait for a windfall.'],
      ['跟|他|讲|道理|简直|是|对牛弹琴。', 'gēn|tā|jiǎng|dàoli|jiǎnzhí|shì|duì niú tán qín', 'Reasoning with him is simply a waste of breath.', 'Arguing with him is casting pearls before swine.'],
      ['现在|改|还|来得及，|亡羊补牢|嘛。', 'xiànzài|gǎi|hái|láidejí|wáng yáng bǔ láo|ma', 'There is still time to fix it now; better late than never.', 'It is not too late to change it now; better late than never.'],
    ]),
    L('Sayings', [
      ['俗话说', 'súhuà shuō', 'as the saying goes'],
      ['透风', 'tòufēng', 'to let the wind through (leak)', 'to leak', 'to let air through'],
      ['虫', 'chóng', 'insect (worm)', 'worm', 'insect', 'bug'],
      ['无风不起浪', 'wú fēng bù qǐ làng', 'no smoke without fire (no waves without wind)', 'no smoke without fire'],
      ['静水流深', 'jìng shuǐ liú shēn', 'still waters run deep'],
    ], [
      ['俗话说，|没有|不|透风|的|墙。', 'súhuà shuō|méiyǒu|bú|tòufēng|de|qiáng', 'As the saying goes, there is no wall the wind cannot get through.', 'As the saying goes, secrets always get out.'],
      ['早起|的|鸟儿|有|虫|吃。', 'zǎoqǐ|de|niǎor|yǒu|chóng|chī', 'The early bird catches the worm.', 'The early bird gets the worm.'],
      ['无风不起浪，|这个|传闻|肯定|有|原因。', 'wú fēng bù qǐ làng|zhège|chuánwén|kěndìng|yǒu|yuányīn', 'There is no smoke without fire; there must be a reason for this rumour.', 'No smoke without fire: this rumour must have a cause.'],
      ['他|话|不|多，|可|静水流深。', 'tā|huà|bù|duō|kě|jìng shuǐ liú shēn', 'He does not say much, but still waters run deep.', 'He is quiet, but still waters run deep.'],
    ]),
    L('Chengyu of deceit', [
      ['挂羊头卖狗肉', 'guà yángtóu mài gǒuròu', 'to cry up wine and sell vinegar (false advertising)', 'false advertising', 'to cry wine and sell vinegar'],
      ['蒙在鼓里', 'méng zài gǔ lǐ', 'kept in the dark', 'to be kept in the dark'],
      ['自欺欺人', 'zì qī qī rén', 'to deceive oneself and others', 'self-deception'],
      ['口是心非', 'kǒu shì xīn fēi', 'to say one thing and mean another', 'two-faced', 'insincere'],
      ['半信半疑', 'bàn xìn bàn yí', 'half-believing (sceptical)', 'half-believing', 'half in doubt'],
    ], [
      ['这|家|店|挂羊头卖狗肉，|别|上当。', 'zhè|jiā|diàn|guà yángtóu mài gǒuròu|bié|shàngdàng', 'This shop promises one thing and sells another; do not be fooled.', 'This shop is false advertising, do not get taken in.'],
      ['我们|被|蒙在鼓里|好|几|个|月。', 'wǒmen|bèi|méng zài gǔ lǐ|hǎo|jǐ|ge|yuè', 'We were kept in the dark for months.', 'We were kept in the dark for quite a few months.'],
      ['这样|想|只是|自欺欺人。', 'zhèyàng|xiǎng|zhǐshì|zì qī qī rén', 'Thinking like this is just fooling yourself.', 'To think that way is only self-deception.'],
      ['他|口是心非，|不|可|信。', 'tā|kǒu shì xīn fēi|bù|kě|xìn', 'He says one thing and means another; he cannot be trusted.', 'He is two-faced and not to be trusted.'],
      ['我|听了|半信半疑。', 'wǒ|tīngle|bàn xìn bàn yí', 'When I heard it, I only half believed it.', 'I was half in doubt when I heard it.'],
    ]),
  ], { title: '便宜的房子', lines: [
    ['小张', '我找到一套房子，又便宜又在市中心。明天交钱。', 'Wǒ zhǎodào yí tào fángzi, yòu piányi yòu zài shì zhōngxīn. Míngtiān jiāo qián.', 'I have found a flat, cheap and in the city centre. I am paying tomorrow.'],
    ['小李', '你亲眼看过吗？', 'Nǐ qīnyǎn kànguo ma?', 'Have you seen it with your own eyes?'],
    ['小张', '没有，房东在国外，发了照片给我。', 'Méiyǒu, fángdōng zài guówài, fāle zhàopiàn gěi wǒ.', 'No, the landlord is abroad. He sent me photos.'],
    ['小李', '我听了半信半疑。无风不起浪，太便宜了。', 'Wǒ tīngle bàn xìn bàn yí. Wú fēng bù qǐ làng, tài piányi le.', 'I only half believe it. There is no smoke without fire; it is too cheap.'],
    ['小张', '你是说他挂羊头卖狗肉？', 'Nǐ shì shuō tā guà yángtóu mài gǒuròu?', 'You mean it is false advertising?'],
    ['小李', '我是说别被蒙在鼓里。先去看房子。', 'Wǒ shì shuō bié bèi méng zài gǔ lǐ. Xiān qù kàn fángzi.', 'I mean do not be kept in the dark. Go and see the flat first.'],
  ], q: [['Why has Xiao Zhang not seen the flat?', ['The landlord is abroad', 'It is being renovated', 'He is too busy']], ['What does Xiao Li suspect?', ['A scam', 'A bargain', 'A joke']], ['What does she advise?', ['See the flat first', 'Pay at once', 'Ask for more photos']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Fillers: 那个, 就是, 然后</h3>
    <p><b>那个</b> (um), <b>就是说</b> (I mean), <b>然后</b> (and then, used constantly in speech) fill pauses. <b>反正</b> (anyway) and <b>算了</b> (forget it) close a topic.</p>
    <h3>Internet slang</h3>
    <p><b>靠谱</b> (reliable), <b>吐槽</b> (to rant, roast), <b>躺平</b> (to lie flat: opt out of the rat race), <b>内卷</b> (involution: pointless competition).</p>`, [
    L('Fillers', [
      ['那个', 'nàge', 'um (filler)', 'um', 'er'],
      ['就是说', 'jiù shì shuō', 'I mean', 'that is to say'],
      ['话说回来', 'huà shuō huílai', 'that said (having said that)', 'that said', 'having said that'],
      ['算了', 'suàn le', 'forget it', 'never mind'],
      ['哎呀', 'āiyā', 'oh dear', 'oh no', 'gosh'],
    ], [
      ['那个，|我|想|问|你|一|件|事。', 'nàge|wǒ|xiǎng|wèn|nǐ|yí|jiàn|shì', 'Um, I wanted to ask you something.', 'Er, I would like to ask you something.'],
      ['就是说，|他|直接|走|了？', 'jiù shì shuō|tā|zhíjiē|zǒu|le', 'I mean, he just left?', 'So he just left?'],
      ['反正|已经|晚|了，|明天|再说|吧。', 'fǎnzhèng|yǐjīng|wǎn|le|míngtiān|zàishuō|ba', 'Anyway, it is already late; let us talk tomorrow.', 'It is late anyway, let us deal with it tomorrow.'],
      ['你|忘|了？|算了，|没|关系。', 'nǐ|wàng|le|suàn le|méi|guānxi', 'You forgot? Never mind, it does not matter.', 'You forgot? Forget it, no problem.'],
      ['哎呀，|我|忘|带|钥匙|了！', 'āiyā|wǒ|wàng|dài|yàoshi|le', 'Oh no, I forgot my keys!', 'Oh dear, I forgot to bring my keys!'],
    ]),
    L('Slang', [
      ['靠谱', 'kàopǔ', 'reliable (sensible)', 'reliable', 'sensible', 'trustworthy'],
      ['吐槽', 'tǔcáo', 'to rant (roast)', 'to rant', 'to roast', 'to complain'],
      ['躺平', 'tǎngpíng', 'to lie flat (opt out)', 'to lie flat', 'to opt out'],
      ['内卷', 'nèijuǎn', 'involution (pointless competition)', 'involution', 'rat race'],
      ['绝了', 'jué le', 'brilliant (unbeatable)', 'brilliant', 'unbeatable', 'amazing'],
    ], [
      ['这个|人|不|太|靠谱。', 'zhège|rén|bú|tài|kàopǔ', 'This person is not very reliable.', 'This guy is not very trustworthy.'],
      ['她|又|在|网上|吐槽|老板。', 'tā|yòu|zài|wǎngshàng|tǔcáo|lǎobǎn', 'She is ranting about her boss online again.', 'She is roasting her boss online again.'],
      ['很多|年轻人|选择|躺平。', 'hěn duō|niánqīngrén|xuǎnzé|tǎngpíng', 'Many young people choose to lie flat.', 'Lots of young people opt out of the rat race.'],
      ['公司|里|太|内卷|了，|大家|都|加班。', 'gōngsī|lǐ|tài|nèijuǎn|le|dàjiā|dōu|jiābān', 'The competition at the company is excessive; everyone works overtime.', 'The company is a rat race; everybody does overtime.'],
      ['你|自己|做|的？|太|牛|了！', 'nǐ|zìjǐ|zuò|de|tài|niú|le', 'You made it yourself? That is awesome!', 'You did it yourself? Impressive!'],
    ]),
    L('Reactions', [
      ['真的假的', 'zhēnde jiǎde', 'really? (no way)', 'really?', 'no way', 'seriously?'],
      ['无语', 'wúyǔ', 'speechless', 'lost for words'],
      ['离谱', 'lípǔ', 'ridiculous (outrageous)', 'ridiculous', 'outrageous', 'absurd'],
      ['老掉牙', 'lǎo diào yá', 'ancient (stale)', 'stale', 'old as the hills'],
      ['疼死了', 'téng sǐ le', 'it hurts like hell', 'ouch', 'it really hurts'],
    ], [
      ['真的假的？|我|不|信。', 'zhēnde jiǎde|wǒ|bú|xìn', 'Really? I do not believe it.', 'No way? I do not believe it.'],
      ['听到|这个|消息，|我|真|无语。', 'tīngdào|zhège|xiāoxi|wǒ|zhēn|wúyǔ', 'Hearing this news, I am truly speechless.', 'I am really lost for words at this news.'],
      ['房价|高得|离谱。', 'fángjià|gāode|lípǔ', 'House prices are ridiculously high.', 'Housing prices are outrageously high.'],
      ['这个|笑话|老掉牙|了。', 'zhège|xiàohua|lǎo diào yá|le', 'That joke is ancient.', 'That joke is as old as the hills.'],
      ['哎哟，|疼死了！', 'āiyō|téng sǐ le', 'Ouch, that really hurts!', 'Ow, it hurts like hell!'],
    ]),
  ], { title: '喝杯咖啡', lines: [
    ['小林', '嗨！一起去喝杯咖啡吧？', 'Hāi! Yìqǐ qù hē bēi kāfēi ba?', 'Hi! Shall we go and have a coffee together?'],
    ['小美', '那个，我这个星期没钱了。', 'Nàge, wǒ zhège xīngqī méi qián le.', 'Um, I have no money this week.'],
    ['小林', '算了算了，我请客。', 'Suàn le suàn le, wǒ qǐngkè.', 'Forget it, it is my treat.'],
    ['小美', '真的假的？太好了。不过我六点前得回家。', 'Zhēnde jiǎde? Tài hǎo le. Búguò wǒ liù diǎn qián děi huí jiā.', 'Really? Great. But I have to be home before six.'],
    ['小林', '没问题，就一杯。反正我室友吵得我无语。', 'Méi wèntí, jiù yì bēi. Fǎnzhèng wǒ shìyǒu chǎo de wǒ wúyǔ.', 'No problem, just one cup. Anyway, my roommate is so noisy I am speechless.'],
    ['小美', '又是他的乐队？太离谱了。', 'Yòu shì tā de yuèduì? Tài lípǔ le.', 'His band again? That is ridiculous.'],
  ], q: [['Why does Xiaomei hesitate at first?', ['She has no money', 'She is ill', 'She does not like coffee']], ['What does Xiaolin offer?', ['To pay', 'To drive her home', 'To lend her money']], ['Why is Xiaolin glad to go out?', ['His roommate is noisy', 'He is hungry', 'He has good news']]] }),

  U('Poetry and style', 'Reading classical and modern poems', `
    <h3>Classical poetry: 唐诗</h3>
    <p>Tang poems use five or seven characters per line, strict tones and almost no grammar words: <b>床前明月光</b> (before my bed, bright moonlight). Every character carries meaning.</p>
    <h3>Talking about poetry</h3>
    <p><b>诗句</b> (line of poetry), <b>押韵</b> (to rhyme), <b>意境</b> (mood, poetic atmosphere), <b>比喻</b> (metaphor, figure of speech), <b>对仗</b> (parallelism).</p>`, [
    L('Verse', [
      ['诗句', 'shījù', 'line of poetry', 'verse', 'line of verse'],
      ['押韵', 'yāyùn', 'to rhyme', 'rhyme'],
      ['对仗', 'duìzhàng', 'parallelism (antithesis)', 'parallelism', 'antithesis'],
      ['平仄', 'píngzè', 'tonal pattern (of verse)', 'tonal pattern', 'level and oblique tones'],
      ['唐诗', 'Tángshī', 'Tang poetry', 'Tang poems'],
    ], [
      ['每|句|诗|有|五|个|字。', 'měi|jù|shī|yǒu|wǔ|ge|zì', 'Each line of the poem has five characters.', 'Every line of verse has five characters.'],
      ['这|首|诗|押韵|非常|自然。', 'zhè|shǒu|shī|yāyùn|fēicháng|zìrán', 'This poem rhymes very naturally.', 'The rhymes in this poem are very natural.'],
      ['这|两|句|对仗|非常|工整。', 'zhè|liǎng|jù|duìzhàng|fēicháng|gōngzhěng', 'These two lines are perfectly parallel.', 'The parallelism of these two lines is very neat.'],
      ['唐诗|讲究|平仄。', 'Tángshī|jiǎngjiu|píngzè', 'Tang poetry pays close attention to the tonal pattern.', 'Tang poems are strict about tones.'],
    ]),
    L('Images', [
      ['双关', 'shuāngguān', 'pun (double meaning)', 'pun', 'double meaning'],
      ['意象', 'yìxiàng', 'image (imagery)', 'image', 'imagery'],
      ['意境', 'yìjìng', 'poetic mood (atmosphere)', 'mood', 'atmosphere', 'artistic conception'],
      ['拟人', 'nǐrén', 'personification'],
      ['用典', 'yòngdiǎn', 'to use allusions (allusion)', 'allusion', 'to use allusions'],
    ], [
      ['"愁"|像|一|江|春水，|这|是|比喻。', 'chóu|xiàng|yì|jiāng|chūnshuǐ|zhè|shì|bǐyù', 'Sorrow like a river of spring water: this is a figure of speech.', 'Comparing sorrow to a river in spring is a simile.'],
      ['月亮|是|思乡|的|意象。', 'yuèliang|shì|sīxiāng|de|yìxiàng', 'The moon is an image of homesickness.', 'The moon is the image of longing for home.'],
      ['这|首|诗|的|意境|很|美。', 'zhè|shǒu|shī|de|yìjìng|hěn|měi', 'The mood of this poem is very beautiful.', 'This poem has a beautiful atmosphere.'],
      ['梅花|象征|坚强。', 'méihuā|xiàngzhēng|jiānqiáng', 'Plum blossom symbolises strength.', 'The plum blossom is a symbol of resilience.'],
    ]),
    L('Style', [
      ['笔调', 'bǐdiào', 'tone (of writing)', 'tone of writing', 'tone'],
      ['典雅', 'diǎnyǎ', 'elegant (refined)', 'elegant', 'refined', 'classical'],
      ['简练', 'jiǎnliàn', 'concise (succinct)', 'concise', 'succinct', 'terse'],
      ['韵味', 'yùnwèi', 'lingering charm', 'charm', 'flavour', 'appeal'],
      ['译诗', 'yì shī', 'to translate poetry (translated poem)', 'to translate poetry', 'translated poetry'],
    ], [
      ['他|的|文风|越来越|成熟。', 'tā|de|wénfēng|yuèláiyuè|chéngshú', 'His writing style is becoming more and more mature.', 'His style of writing is maturing.'],
      ['语言|典雅|而|不|做作。', 'yǔyán|diǎnyǎ|ér|bú|zuòzuo', 'The language is elegant but not affected.', 'The language is refined without being pretentious.'],
      ['她|的|散文|简练|准确。', 'tā|de|sǎnwén|jiǎnliàn|zhǔnquè', 'Her prose is concise and precise.', 'Her essays are succinct and accurate.'],
      ['译诗|最|难|的|是|保留|原诗|的|韵味。', 'yì shī|zuì|nán|de|shì|bǎoliú|yuánshī|de|yùnwèi', 'The hardest thing in translating poetry is keeping the original’s charm.', 'In translating poems the hardest part is keeping the flavour of the original.'],
    ]),
  ], { title: '诗歌课', lines: [
    ['老师', '"床前明月光"，这首诗的主要意象是什么？', '"Chuáng qián míng yuè guāng", zhè shǒu shī de zhǔyào yìxiàng shì shénme?', '"Before my bed, bright moonlight": what is the main image in this poem?'],
    ['小红', '是月亮。它象征思乡。', 'Shì yuèliang. Tā xiàngzhēng sīxiāng.', 'The moon. It symbolises homesickness.'],
    ['老师', '很好。那"疑是地上霜"呢？', 'Hěn hǎo. Nà "yí shì dì shàng shuāng" ne?', 'Very good. And "I take it for frost on the ground"?'],
    ['小红', '是比喻，月光像霜一样。', 'Shì bǐyù, yuèguāng xiàng shuāng yíyàng.', 'It is a simile: the moonlight is like frost.'],
    ['老师', '对。语言很简练，可是意境很深。', 'Duì. Yǔyán hěn jiǎnliàn, kěshì yìjìng hěn shēn.', 'Right. The language is very concise, but the mood is deep.'],
    ['小红', '难怪每个中国人都会背。', 'Nánguài měi ge Zhōngguórén dōu huì bèi.', 'No wonder every Chinese person can recite it.'],
  ], q: [['What is the poem’s main image?', ['The moon', 'A river', 'A mountain']], ['What does it symbolise?', ['Homesickness', 'Love', 'War']], ['What is the moonlight compared to?', ['Frost', 'Snow', 'Water']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>Looking back: 当年, 昔日</h3>
    <p><b>当年</b> (in those years), <b>昔日</b> (former days, written), <b>曾经</b> (once, formerly), <b>如今</b> (nowadays).</p>
    <h3>However hard: 无论多么……都</h3>
    <p><b>无论多么艰难，他们都坚持了下来。</b> = However hard it was, they held on.</p>`, [
    L('Remembrance', [
      ['追忆', 'zhuīyì', 'to reminisce (recall the past)', 'to reminisce', 'reminiscence'],
      ['遗忘', 'yíwàng', 'to forget (oblivion)', 'oblivion', 'to forget'],
      ['史官', 'shǐguān', 'court historian (chronicler)', 'chronicler', 'court historian'],
      ['见证', 'jiànzhèng', 'to witness (testimony)', 'to witness', 'testimony'],
      ['怀旧', 'huáijiù', 'nostalgia (nostalgic)', 'nostalgia', 'nostalgic'],
    ], [
      ['回忆|不|可靠，|但|很|珍贵。', 'huíyì|bù|kěkào|dàn|hěn|zhēnguì', 'Memories are unreliable but precious.', 'Recollection is unreliable but precious.'],
      ['很多|名字|已经|被|遗忘|了。', 'hěn duō|míngzi|yǐjīng|bèi|yíwàng|le', 'Many names have already been forgotten.', 'Many names have fallen into oblivion.'],
      ['广场|上|立|着|一|座|纪念碑。', 'guǎngchǎng|shang|lì|zhe|yí|zuò|jìniànbēi', 'A monument stands in the square.', 'There is a memorial in the square.'],
      ['我|爷爷|见证|了|那|段|历史。', 'wǒ|yéye|jiànzhèng|le|nà|duàn|lìshǐ', 'My grandfather witnessed that period of history.', 'My grandfather was a witness to that history.'],
    ]),
    L('Heritage', [
      ['非遗', 'fēiyí', 'intangible cultural heritage'],
      ['族谱', 'zúpǔ', 'family tree (genealogy)', 'family tree', 'genealogy'],
      ['习俗', 'xísú', 'custom (tradition)', 'custom', 'tradition', 'customs'],
      ['保存', 'bǎocún', 'to preserve (keep)', 'to preserve', 'to keep', 'to save'],
      ['昔日', 'xīrì', 'former days (of old)', 'former', 'of old', 'bygone'],
    ], [
      ['文化|遗产|属于|我们|每|一个|人。', 'wénhuà|yíchǎn|shǔyú|wǒmen|měi|yí ge|rén', 'Cultural heritage belongs to every one of us.', 'The cultural heritage belongs to each of us.'],
      ['我们|的|祖先|靠|种地|生活。', 'wǒmen|de|zǔxiān|kào|zhòngdì|shēnghuó', 'Our ancestors lived by farming.', 'Our forebears lived off the land.'],
      ['这个|习俗|只|在|农村|保存|下来|了。', 'zhège|xísú|zhǐ|zài|nóngcūn|bǎocún|xiàlai|le', 'This custom has survived only in the countryside.', 'This tradition is preserved only in rural areas.'],
      ['昔日|的|工厂|如今|成|了|博物馆。', 'xīrì|de|gōngchǎng|rújīn|chéng|le|bówùguǎn', 'The former factory has now become a museum.', 'The factory of old is now a museum.'],
    ]),
    L('Legacy', [
      ['手稿', 'shǒugǎo', 'manuscript', 'manuscripts'],
      ['后人', 'hòurén', 'later generations (posterity)', 'posterity', 'later generations', 'descendants'],
      ['当年', 'dāngnián', 'in those years (back then)', 'back then', 'in those years', 'in that year'],
      ['不朽', 'bùxiǔ', 'immortal (enduring)', 'immortal', 'enduring', 'timeless'],
      ['痕迹', 'hénjì', 'trace (mark)', 'trace', 'mark', 'traces'],
    ], [
      ['他|的|手稿|保存|在|国家|图书馆。', 'tā|de|shǒugǎo|bǎocún|zài|guójiā|túshūguǎn', 'His manuscripts are kept in the National Library.', 'His manuscript is preserved in the National Library.'],
      ['他|是|为|后人|写作|的。', 'tā|shì|wèi|hòurén|xiězuò|de', 'He wrote for posterity.', 'It was for later generations that he wrote.'],
      ['当年|的|政府|并|不|理解|他|的|价值。', 'dāngnián|de|zhèngfǔ|bìng|bù|lǐjiě|tā|de|jiàzhí', 'The government back then did not understand his value at all.', 'The government of those years did not appreciate his worth.'],
      ['无论|多么|艰难，|他们|都|留下|了|不朽|的|作品。', 'wúlùn|duōme|jiānnán|tāmen|dōu|liúxià|le|bùxiǔ|de|zuòpǐn', 'However hard it was, they left immortal works.', 'No matter how hard things were, they left enduring works.'],
      ['每个|人|都|会|留下|一些|痕迹。', 'měi ge|rén|dōu|huì|liúxià|yìxiē|hénjì', 'Everyone leaves some traces.', 'Each person leaves some mark.'],
    ]),
  ], { title: '奶奶的盒子', lines: [
    ['小雨', '我在阁楼上找到一个盒子，里面全是信。', 'Wǒ zài gélóu shang zhǎodào yí ge hézi, lǐmiàn quán shì xìn.', 'I found a box in the attic, full of letters.'],
    ['爸爸', '那是奶奶的遗物。我以为早就丢了。', 'Nà shì nǎinai de yíwù. Wǒ yǐwéi zǎo jiù diū le.', 'Those are things Grandma left behind. I thought they were lost long ago.'],
    ['小雨', '她当年给美国的一个人写信，是她的未婚夫吗？', 'Tā dāngnián gěi Měiguó de yí ge rén xiě xìn, shì tā de wèihūnfū ma?', 'Back then she wrote to someone in America. Was it her fiancé?'],
    ['爸爸', '对，那是认识爷爷以前的事。她从来没提过。', 'Duì, nà shì rènshi yéye yǐqián de shì. Tā cónglái méi tíguo.', 'Yes, that was before she met Grandpa. She never mentioned it.'],
    ['小雨', '我可以看吗？', 'Wǒ kěyǐ kàn ma?', 'May I read them?'],
    ['爸爸', '我想她会高兴的。不然这些都会被遗忘。', 'Wǒ xiǎng tā huì gāoxìng de. Bùrán zhèxiē dōu huì bèi yíwàng.', 'I think she would be glad. Otherwise all this will be forgotten.'],
  ], q: [['What did Xiaoyu find?', ['A box of letters', 'An old photo album', 'A diary']], ['Who were the letters to?', ['A fiancé in America', 'Grandpa', 'Her sister']], ['What does Dad think?', ['Grandma would be glad if Xiaoyu read them', 'The letters should be burned', 'They should go to a museum']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Near-synonyms</h3>
    <p>C2 is about choosing between close words: <b>以为</b> (to wrongly think) vs <b>认为</b> (to consider); <b>恰恰</b> (precisely, often contrary to expectation) vs <b>正好</b> (just right, by chance); <b>何况</b> (let alone) vs <b>甚至</b> (even).</p>
    <h3>Register switching</h3>
    <p>The same refusal: <b>很抱歉，我们无法提供帮助</b> (official), <b>不好意思，我帮不了</b> (neutral), <b>没门儿</b> (no way, very casual).</p>`, [
    L('Near-synonyms', [
      ['以为', 'yǐwéi', 'to think wrongly (assume)', 'to assume', 'to think wrongly'],
      ['恰恰', 'qiàqià', 'precisely (just)', 'precisely', 'exactly'],
      ['何况', 'hékuàng', 'let alone', 'much less', 'besides'],
      ['未必', 'wèibì', 'not necessarily'],
      ['毕竟', 'bìjìng', 'after all', 'when all is said and done'],
    ], [
      ['我|以为|你|已经|走|了。', 'wǒ|yǐwéi|nǐ|yǐjīng|zǒu|le', 'I thought you had already left.', 'I assumed you had already gone.'],
      ['这|恰恰|是|我|想|说|的。', 'zhè|qiàqià|shì|wǒ|xiǎng|shuō|de', 'This is precisely what I wanted to say.', 'That is exactly what I meant to say.'],
      ['专家|都|不|懂，|何况|我|呢？', 'zhuānjiā|dōu|bù|dǒng|hékuàng|wǒ|ne', 'Even the experts do not understand, let alone me.', 'If the experts do not understand, how could I?'],
      ['贵|的|未必|好。', 'guì|de|wèibì|hǎo', 'Expensive things are not necessarily good.', 'What is expensive is not necessarily good.'],
      ['毕竟|他|还|是|个|孩子。', 'bìjìng|tā|hái|shì|ge|háizi', 'After all, he is still a child.', 'He is still a child, after all.'],
    ]),
    L('Register', [
      ['很抱歉', 'hěn bàoqiàn', 'we are very sorry (regrettably)', 'we are very sorry', 'regrettably'],
      ['无法', 'wúfǎ', 'unable to', 'cannot'],
      ['没门儿', 'méi ménr', 'no way', 'no chance'],
      ['敬请', 'jìngqǐng', 'we respectfully ask (kindly)', 'kindly', 'we respectfully request'],
      ['正式', 'zhèngshì', 'formal (official)', 'formal', 'official', 'officially'],
    ], [
      ['很抱歉，|我们|无法|提供|帮助。', 'hěn bàoqiàn|wǒmen|wúfǎ|tígōng|bāngzhù', 'We are very sorry, but we are unable to help.', 'Regrettably, we cannot provide assistance.'],
      ['明天|做完？|没门儿！', 'míngtiān|zuòwán|méi ménr', 'Finish by tomorrow? No way!', 'Done by tomorrow? No chance!'],
      ['敬请|关闭|手机。', 'jìngqǐng|guānbì|shǒujī', 'Kindly switch off your mobile phones.', 'You are respectfully requested to turn off your phones.'],
      ['正式|场合|要|用|"您"。', 'zhèngshì|chǎnghé|yào|yòng|nín', 'On formal occasions you should use "nín".', 'In formal settings use the polite "you".'],
    ]),
    L('Sounding native', [
      ['咬字', 'yǎozì', 'enunciation (diction)', 'enunciation', 'diction'],
      ['声调', 'shēngdiào', 'tone (of a syllable)', 'tone', 'tones'],
      ['地道', 'dìdao', 'authentic (idiomatic)', 'authentic', 'idiomatic', 'genuine'],
      ['母语者', 'mǔyǔzhě', 'native speaker'],
      ['语感', 'yǔgǎn', 'feel for the language', 'linguistic intuition'],
    ], [
      ['你|的|发音|几乎|完美。', 'nǐ|de|fāyīn|jīhū|wánměi', 'Your pronunciation is almost perfect.', 'Your pronunciation is nearly perfect.'],
      ['声调|是|汉语|最|难|的|部分。', 'shēngdiào|shì|Hànyǔ|zuì|nán|de|bùfen', 'Tones are the hardest part of Chinese.', 'The tones are the most difficult part of Chinese.'],
      ['他|的|汉语|非常|地道。', 'tā|de|Hànyǔ|fēicháng|dìdao', 'His Chinese is very idiomatic.', 'His Chinese is really authentic.'],
      ['连|母语者|也|不|知道|所有|规则。', 'lián|mǔyǔzhě|yě|bù|zhīdào|suǒyǒu|guīzé', 'Even native speakers do not know all the rules.', 'Not even native speakers know every rule.'],
      ['语感|是|靠|阅读|培养|的。', 'yǔgǎn|shì|kào|yuèdú|péiyǎng|de', 'A feel for the language is developed by reading.', 'Linguistic intuition comes from reading.'],
    ]),
  ], { title: '你是哪里人？', lines: [
    ['老板', '你是本地人吧？听你说话像北京人。', 'Nǐ shì běndìrén ba? Tīng nǐ shuōhuà xiàng Běijīngrén.', 'You are local, right? You sound like someone from Beijing.'],
    ['艾玛', '谢谢，不过我不是。我学了五年汉语。', 'Xièxie, búguò wǒ bú shì. Wǒ xuéle wǔ nián Hànyǔ.', 'Thank you, but I am not. I have studied Chinese for five years.'],
    ['老板', '真的假的？你的发音太地道了。', 'Zhēnde jiǎde? Nǐ de fāyīn tài dìdao le.', 'Really? Your pronunciation is so authentic.'],
    ['艾玛', '毕竟不是母语，一紧张声调就乱了。', 'Bìjìng bú shì mǔyǔ, yì jǐnzhāng shēngdiào jiù luàn le.', 'It is not my native language after all; as soon as I get nervous my tones go wrong.'],
    ['老板', '哪里哪里，我孩子说得都没你好。', 'Nǎli nǎli, wǒ háizi shuō de dōu méi nǐ hǎo.', 'Not at all, even my children do not speak as well as you.'],
    ['艾玛', '您太夸张了。不过谢谢！', 'Nín tài kuāzhāng le. Búguò xièxie!', 'You are exaggerating. But thank you!'],
  ], q: [['What does the shop owner think at first?', ['That Emma is from Beijing', 'That Emma is a tourist', 'That Emma is his neighbour']], ['How long has Emma studied Chinese?', ['Five years', 'One year', 'Ten years']], ['What goes wrong when Emma is nervous?', ['Her tones', 'Her vocabulary', 'Her grammar']]] }),
);
Object.assign(C.gloss, {
  "体会": "to sense, to appreciate",
  "表面上": "on the surface",
  "正常": "normal",
  "总": "always, keep",
  "方案": "plan, proposal",
  "听出": "to catch (by ear)",
  "意思": "meaning",
  "语气": "tone",
  "一点": "a little",
  "说话": "to speak",
  "这么": "so, like this",
  "问问": "to ask (just)",
  "句": "(measure word for sentences)",
  "说得": "to say it (in a certain way)",
  "面临": "to face",
  "中国人": "Chinese people",
  "比较": "fairly, rather",
  "重要性": "importance",
  "应": "should",
  "三百": "three hundred",
  "字": "character, word",
  "本文": "this paper",
  "假设": "hypothesis",
  "清楚": "clear",
  "基本": "basically",
  "成立": "to hold, to be valid",
  "充分": "fully, sufficient",
  "可靠": "reliable",
  "姓名": "full name",
  "排列": "to arrange",
  "论文": "paper, thesis",
  "学术界": "academia",
  "从来": "ever (从来不 = never)",
  "亮": "to show",
  "底牌": "one's hand (cards)",
  "低": "low",
  "出面": "to step in",
  "打破": "to break",
  "彼此": "each other",
  "追求": "to pursue",
  "庭外": "out of court",
  "作为": "as, to serve as",
  "接受": "to accept",
  "可能性": "possibility",
  "检察官": "prosecutor",
  "作案": "to commit a crime",
  "动机": "motive",
  "质疑": "to question, challenge",
  "案件": "case",
  "走向": "direction, course",
  "非法": "illegally",
  "取得": "to obtain",
  "重大": "major, strong",
  "指出": "to point out",
  "将": "will (written)",
  "周五": "Friday",
  "宣判": "to pronounce a verdict",
  "由于": "due to",
  "不足": "insufficient",
  "有期徒刑": "fixed-term imprisonment",
  "辩方": "the defence",
  "提起": "to file",
  "设立": "to set up",
  "范围": "range",
  "之内": "within",
  "理论": "theory",
  "至今": "to this day",
  "爱因斯坦": "Einstein",
  "牛顿": "Newton",
  "关于": "about, on",
  "尚": "still, yet (written)",
  "无": "no, without",
  "转变": "shift, change",
  "说法": "claim, way of saying",
  "缺乏": "to lack",
  "研究者": "researcher",
  "不容": "does not allow",
  "就是": "is just, would be",
  "改": "to change, fix",
  "来得及": "there is still time",
  "嘛": "(particle: obviously)",
  "墙": "wall",
  "早起": "to get up early",
  "鸟儿": "bird",
  "传闻": "rumour",
  "肯定": "certainly",
  "可": "but",
  "上当": "to be fooled",
  "信": "to believe, to trust",
  "听了": "on hearing",
  "直接": "directly, just",
  "反正": "anyway",
  "再说": "to deal with later",
  "关系": "relation (没关系 = it does not matter)",
  "选择": "to choose",
  "房价": "house prices",
  "高得": "high to the point of",
  "笑话": "joke",
  "哎哟": "ouch",
  "首": "(measure word for poems)",
  "工整": "neat, well-matched",
  "讲究": "to pay attention to",
  "愁": "sorrow",
  "像": "like",
  "江": "river",
  "春水": "spring water",
  "思乡": "homesickness",
  "梅花": "plum blossom",
  "坚强": "strength, resilience",
  "成熟": "mature",
  "做作": "affected",
  "散文": "prose, essays",
  "准确": "accurate",
  "保留": "to keep",
  "原诗": "original poem",
  "珍贵": "precious",
  "立": "to stand",
  "着": "(ongoing state)",
  "段": "period, section",
  "种地": "farming",
  "下来": "(survived, came down)",
  "工厂": "factory",
  "如今": "nowadays",
  "写作": "to write",
  "并": "(emphatic: not at all)",
  "价值": "value",
  "无论": "no matter",
  "艰难": "difficult, hard",
  "提供": "to provide",
  "做完": "to finish",
  "场合": "occasion",
  "几乎": "almost",
  "完美": "perfect",
  "汉语": "Chinese (language)",
  "规则": "rules",
  "阅读": "reading",
});
C.sources.push('Council of Europe, CEFR descriptors: C2 topics and can-do statements');
})();
