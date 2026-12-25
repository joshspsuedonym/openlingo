// OpenLingo: Ukrainian course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as uk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.uk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>Verbal nouns at work</h3>
    <p><b>-ння, -ття</b> build formal phrases: <b>ухвалення рішень</b> = decision-making, <b>управління людьми</b> = managing people. The noun after them usually goes in the genitive.</p>
    <h3>Verbs with the instrumental</h3>
    <p><b>керувати, управляти, командувати</b> (all kinds of leading) take the instrumental: <b>Я керую командою.</b></p>
    <h3>Given that</h3>
    <p><b>з огляду на те, що</b> = given that, <b>за умови</b> + genitive = provided, <b>зважаючи на</b> + accusative = in view of.</p>`, [
    L('Managing people', [
      ['керувати', 'to lead / to direct', 'to lead', 'to direct', 'to manage'],
      ['команда', 'team'],
      ['довіра', 'trust', 'confidence'],
      ['мотивувати', 'to motivate'],
      ['авторитет', 'authority (respect)', 'authority'],
      ['керівник', 'superior / head', 'superior', 'head', 'supervisor', 'manager'],
    ], [
      ['Вона керує командою з дванадцяти людей.', 'She leads a team of twelve people.', 'She manages a team of twelve people.', 'She runs a team of twelve people.', 'She is in charge of a team of twelve people.', 'She heads a team of twelve people.', '~Вона керує командою з дванадцятьох людей.'],
      ['Довіру будують роками, а втрачають за мить.', 'Trust takes years to build and a moment to lose.', 'Trust is built over years and lost in a moment.', 'Trust is built over years but lost in a moment.', 'Trust takes years to build and a moment to destroy.', 'It takes years to build trust and a moment to lose it.'],
      ['Добрий керівник мотивує, а не лякає.', 'A good boss motivates rather than frightens.', 'A good boss motivates and does not frighten.', 'A good manager motivates rather than frightens.', 'A good leader motivates and does not frighten.', 'A good manager motivates and does not frighten.', '~Хороший керівник мотивує, а не лякає.'],
      ["Авторитет неможливо нав'язати.", 'Authority cannot be imposed.', 'You cannot impose authority.', 'It is impossible to impose authority.'],
      ['Наша керівниця завжди нас вислухає.', 'Our superior always hears us out.', 'Our supervisor always hears us out.', 'Our supervisor always listens to us.', 'Our manager always hears us out.', 'Our boss always hears us out.', 'Our manager always listens to us.', 'Our boss always listens to us.'],
    ]),
    L('Meetings', [
      ['порядок денний', 'agenda'],
      ['протокол', 'minutes (of a meeting)', 'minutes', 'record'],
      ['перенести', 'to postpone / to move', 'to postpone', 'to reschedule', 'to move'],
      ['одноголосно', 'unanimously'],
      ['порушити', 'to raise (a topic) / to break (a rule)', 'to raise', 'to break', 'to bring up'],
      ['учасник', 'participant'],
    ], [
      ['Хто сьогодні веде протокол?', 'Who is taking the minutes today?'],
      ['Рішення ухвалили одноголосно.', 'The decision was made unanimously.', 'The decision was taken unanimously.', 'The decision was unanimous.', '~Рішення прийняли одноголосно.'],
      ['Збори перенесли на четвер.', 'The meeting was postponed until Thursday.', 'The meeting has been moved to Thursday.', 'The meeting was moved to Thursday.', 'The meeting was rescheduled for Thursday.', 'The meeting has been postponed until Thursday.', 'They moved the meeting to Thursday.'],
      ['Я хотів би порушити ще одне питання.', 'I would like to raise one more issue.', 'I would like to bring up one more issue.', 'I would like to raise another issue.', 'I would like to raise one more question.', 'I would like to bring up another issue.', '~Я хотіла б порушити ще одне питання.'],
      ['Половина учасників пішла ще до кінця зборів.', 'Half of the participants left before the end of the meeting.', 'Half the participants left before the end of the meeting.', 'Half of the participants left before the meeting ended.', 'Half the participants left before the meeting was over.', '~Половина учасників пішла до кінця зборів.'],
    ]),
    L('Making decisions', [
      ['ухвалення рішень', 'decision-making'],
      ['пріоритет', 'priority'],
      ['взяти на себе', 'to take on', 'to take upon oneself'],
      ['доцільний', 'advisable'],
      ['зважити', 'to consider', 'to weigh up'],
      ['наслідок', 'effect', 'result', 'consequence'],
    ], [
      ['Ми зважили всі можливості.', 'We considered all the possibilities.', 'We have considered all the options.', 'We considered all the options.', 'We weighed up all the options.', 'We weighed all the possibilities.', 'We have weighed up all the options.', 'We have considered all the possibilities.'],
      ['Хто візьме на себе відповідальність?', 'Who will take responsibility?', 'Who will take on the responsibility?', 'Who is going to take responsibility?'],
      ['З огляду на те, що часу мало, це наш пріоритет.', 'Given that time is short, this is our priority.', 'Given that there is little time, this is our priority.', 'Considering that there is little time, this is our priority.', 'Given that we have little time, this is our priority.'],
      ['Доцільно було б діяти обережніше.', 'It would be advisable to act more cautiously.', 'It would be advisable to act more carefully.', 'It would be wise to act more cautiously.', 'It would be wise to act more carefully.', 'It would be sensible to act more carefully.'],
      ['Ніхто не в змозі передбачити наслідки.', 'Nobody is able to predict the effects.', 'Nobody is able to foresee the consequences.', 'No one can predict the consequences.', 'Nobody can predict the consequences.', 'Nobody is able to predict the consequences.', 'No one is able to predict the consequences.', 'Nobody can foresee the consequences.', '~Ніхто не може передбачити наслідки.'],
    ]),
  ], { title: 'Перша нарада', lines: [
    ['Нова керівниця', 'Доброго ранку. Порядок денний має один пункт: чому всі мовчать на нарадах.', 'Good morning. The agenda has one item: why everybody is silent at meetings.'],
    ['Аркадій', 'Гм…', 'Hm…'],
    ['Нова керівниця', 'Дякую, дуже промовисто.', 'Thank you, very eloquent.'],
    ['Віта', 'Попередній керівник питав нашої думки, а потім робив навпаки.', 'The previous head used to ask our opinion and then do the opposite.'],
    ['Нова керівниця', 'Щоразу?', 'Every time?'],
    ['Віта', 'Щоразу. Аркадій навіть вів статистику.', 'Every time. Arkadii even kept statistics.'],
    ['Аркадій', 'Тому ми почали казати протилежне до того, що думали.', 'So we started saying the opposite of what we thought.'],
    ['Нова керівниця', 'І компанія виросла вдвічі…', 'And the company doubled in size…'],
    ['Аркадій', 'Він досі вважає це своєю заслугою.', 'He still considers it his own achievement.'],
  ], q: [['What is the only item on the agenda?', ['Why everyone is silent', 'The budget', 'A new office']], ['What did the previous head do with advice?', ['The opposite', 'He followed it', 'He wrote it down']], ['How did the team react?', ['They said the opposite of what they thought', 'They resigned', 'They complained']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Conceding</h3>
    <p><b>щоправда</b> = admittedly, it is true, <b>хай і … , але …</b> = even if … still: <b>Це, щоправда, дорого, але вигідно.</b></p>
    <h3>However hard</h3>
    <p><b>хоч би як</b>, <b>хай як</b>: <b>Хоч би як переконливо це звучало, це неправда.</b></p>
    <h3>Not even</h3>
    <p><b>жоден</b> = not a single one; <b>навіть не</b> = not even: <b>Він навіть не прочитав звіту.</b></p>`, [
    L('Making a case', [
      ['твердження', 'claim', 'statement', 'assertion'],
      ['переконливий', 'convincing', 'persuasive'],
      ['підтримати', 'to support / to back', 'to support', 'to back'],
      ['спростувати', 'to refute', 'to disprove'],
      ['приклад', 'example'],
      ['теза', 'thesis'],
    ], [
      ['Твердження без доказів — це лише думка.', 'A claim without evidence is only an opinion.', 'A claim without proof is just an opinion.', 'A claim without evidence is just an opinion.', 'A statement without evidence is only an opinion.', 'A statement without evidence is just an opinion.', 'A claim without proof is only an opinion.'],
      ['Вона підкріплює свої тези конкретними прикладами.', 'She backs up her theses with concrete examples.', 'She supports her theses with concrete examples.', 'She backs up her points with concrete examples.', 'She backs up her claims with concrete examples.', 'She backs up her arguments with concrete examples.'],
      ['Вона спростувала його аргумент двома реченнями.', 'She refuted his argument in two sentences.', 'She refuted his argument with two sentences.', 'She disproved his argument in two sentences.'],
      ['Мало мати рацію, треба вміти це довести.', 'It is not enough to be right, you have to be able to prove it.', 'It is not enough to be right, one must be able to prove it.', 'It is not enough to be right, you must be able to prove it.', 'Being right is not enough, you have to be able to prove it.', 'It is not enough to be right, you need to be able to prove it.', '~Недостатньо мати рацію, треба вміти це довести.'],
      ['Хоч би як переконливо це звучало, це неправда.', 'However convincing it sounds, it is not true.', 'No matter how convincing it sounds, it is not true.', 'However convincing it may sound, it is not true.'],
    ]),
    L('Rhetoric', [
      ['промова', 'speech (formal)', 'speech'],
      ['промовець', 'speaker'],
      ['слухач', 'listener'],
      ['повторення', 'repetition'],
      ['лаконічний', 'concise', 'succinct'],
      ['порожня фраза', 'empty phrase', 'platitude'],
    ], [
      ['Промова зворушила навіть його супротивників.', 'The speech moved even his opponents.', 'The speech touched even his opponents.', 'Even his opponents were moved by the speech.', '~Промова зворушила навіть його опонентів.'],
      ['Добрий промовець слухає своїх слухачів.', 'A good speaker listens to his listeners.', 'A good speaker listens to their listeners.', 'A good speaker listens to his audience.', 'A good speaker listens to their audience.', 'A good speaker listens to the audience.'],
      ['Повторення — найдавніший інструмент риторики.', 'Repetition is the oldest tool of rhetoric.'],
      ['За гарними словами нічого не стояло.', 'There was nothing behind the beautiful words.', 'Nothing was hidden behind the beautiful words.', 'There was nothing behind the fine words.', 'Behind the beautiful words there was nothing.', '~За красивими словами нічого не стояло.'],
      ['Що лаконічніше, то краще.', 'The more concise, the better.', 'The shorter, the better.', 'The briefer, the better.', '~Чим лаконічніше, тим краще.'],
    ]),
    L('Conceding', [
      ['щоправда', 'admittedly'],
      ['визнати', 'to admit', 'to concede'],
      ['застереження', 'reservation (doubt)', 'reservation', 'objection'],
      ['уточнити', 'to clarify', 'to specify'],
      ['категоричний', 'firm / categorical', 'firm', 'categorical', 'resolute'],
      ['слушність', 'rightness', 'validity'],
    ], [
      ['Це, щоправда, дорого, але згодом окупиться.', 'Admittedly it is expensive, but in the long run it pays off.', 'Admittedly it is expensive, but it will pay off in time.', 'Admittedly it is expensive, but it will pay for itself in time.', 'It is expensive, admittedly, but it will pay off eventually.', 'True, it is expensive, but it will pay off in time.'],
      ['Визнаю, що я про це не подумала.', 'I admit that I had not thought of that.', 'I admit that I did not think about that.', 'I admit I did not think of that.', 'I admit that I did not think of it.', 'I admit that I did not think about it.', 'I admit I did not think about that.', '~Визнаю, що я про це не подумав.'],
      ['Я хотів би уточнити те, що казав учора.', 'I would like to clarify what I said yesterday.', 'I want to clarify what I said yesterday.', 'I would like to clarify what I was saying yesterday.', '~Я хотіла б уточнити те, що казала учора.', '~Я хотів би уточнити те, що сказав учора.', '~Я хотіла б уточнити те, що сказала вчора.'],
      ['Він навіть не потрудився прочитати звіт.', 'He did not even bother to read the report.'],
      ['У мене одне застереження.', 'I have one reservation.', 'I have one objection.', 'I have just one reservation.', 'I have one caveat.', '~У мене є одне застереження.'],
    ]),
  ], { title: 'Тост', lines: [
    ['Денис', 'Я маю виголосити тост на весіллі брата. Послухаєш?', "I have to give a toast at my brother's wedding. Will you listen?"],
    ['Уляна', 'Давай.', 'Go ahead.'],
    ['Денис', '«Кохання, як писав Платон…»', '“Love, as Plato wrote…”.'],
    ['Уляна', 'Стоп. Твій брат знає, хто такий Платон?', 'Stop. Does your brother know who Plato is?'],
    ['Денис', 'Щоправда, він думає, що це наш сусід.', 'Admittedly, he thinks it is our neighbour.'],
    ['Уляна', 'То розкажи, як він учив тебе плавати.', 'Then tell them how he taught you to swim.'],
    ['Денис', 'Він штовхнув мене в озеро!', 'He pushed me into the lake!'],
    ['Уляна', 'А потім?', 'And then?'],
    ['Денис', 'А потім стрибнув за мною. В одязі… Ох. Це й буде тост.', 'And then he jumped in after me. In his clothes… Oh. That is the toast.'],
  ], q: [['What is Denys preparing?', ['A wedding toast', 'A lecture on Plato', 'A letter']], ['What does the brother think about Plato?', ['That he is a neighbour', 'That he is boring', 'That he is a poet']], ['What did the brother do at the lake?', ['Pushed him in and jumped after him', 'Saved a stranger', 'Lost his clothes']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official impersonals</h3>
    <p><b>Просимо дотримуватися тиші</b> = please keep silent. <b>Слід заповнити</b> = one must fill in. <b>Цим засвідчується, що …</b> = it is hereby certified that …</p>
    <h3>Formal prepositions</h3>
    <p><b>відповідно до</b> + genitive = in accordance with, <b>на підставі</b> + genitive = on the basis of, <b>у зв'язку з</b> + instrumental = in connection with.</p>
    <h3>Whoever breaks the rule</h3>
    <p>Rules often begin with <b>Особа, яка …</b>: <b>Особа, яка порушує правила, сплачує штраф</b> = a person who breaks the rules pays a fine.</p>`, [
    L('Bureaucracy', [
      ['установа', 'institution / office', 'institution', 'office'],
      ['заява', 'application / statement', 'application', 'statement'],
      ['чиновник', 'official', 'clerk', 'civil servant'],
      ['віконце', 'counter / small window', 'counter', 'window'],
      ['довідка', 'certificate'],
      ['печатка', '(rubber) stamp', 'stamp'],
    ], [
      ['Мене відсилали від віконця до віконця.', 'They sent me from counter to counter.', 'They sent me from one counter to another.', 'I was sent from counter to counter.', 'I was sent from one counter to another.', 'They sent me from window to window.', 'I was sent from window to window.'],
      ['Вашу заяву відхилено.', 'Your application has been rejected.', 'Your application was rejected.', 'Your application was turned down.', 'Your application has been turned down.', 'Your request has been rejected.', '~Вашу заяву відхилили.'],
      ['Без печатки документ недійсний.', 'Without a stamp the document is invalid.', 'The document is not valid without a stamp.', 'The document is invalid without a stamp.', 'Without a stamp the document is not valid.'],
      ['Чиновник навіть не підвів очей.', 'The official did not even look up.', 'The clerk did not even look up.', 'The official did not even raise his eyes.', 'The civil servant did not even look up.'],
      ['Розгляд справи триває до двох місяців.', 'Dealing with the matter takes up to two months.', 'The matter takes up to two months to settle.', 'It takes up to two months to process the case.', 'Processing the case takes up to two months.', 'The case takes up to two months to process.'],
    ]),
    L('Rules and regulations', [
      ['закон', 'law', 'act'],
      ['порушувати', 'to violate / to infringe', 'to violate', 'to infringe', 'to break'],
      ['санкція', 'sanction / penalty', 'sanction', 'penalty'],
      ['виняток', 'exception'],
      ['бути чинним', 'to be in force', 'to apply'],
      ['наглядати', 'to supervise', 'to oversee'],
    ], [
      ['Закон набирає чинності першого січня.', 'The law comes into force on the first of January.', 'The law comes into force on January 1.', 'The law takes effect on the first of January.', 'The law comes into effect on the first of January.', 'The act comes into force on the first of January.', 'The law takes effect on January 1.', 'The law enters into force on the first of January.', 'The law comes into effect on January 1.'],
      ['Хто порушує правила, той сплачує штраф.', 'Whoever breaks the rules pays a fine.', 'Those who break the rules pay a fine.', 'Anyone who breaks the rules pays a fine.', 'If you break the rules, you pay a fine.', 'He who breaks the rules pays a fine.', 'Whoever violates the rules pays a fine.', '~Хто порушує правила, той платить штраф.'],
      ['Правило стосується всіх без винятку.', 'The rule applies to everyone without exception.', 'The rule concerns everyone without exception.', 'The rule applies to all without exception.', '~Правило стосується всіх без винятків.'],
      ['Хто наглядає за наглядачами?', 'Who oversees the overseers?', 'Who supervises the supervisors?', 'Who watches the watchers?', 'Who watches the watchmen?', 'Who watches over the watchers?'],
      ['Правила це прямо забороняють.', 'The regulations expressly forbid it.', 'The rules expressly forbid this.', 'The rules explicitly forbid this.', 'The rules explicitly forbid it.', 'The rules expressly forbid it.', 'The rules explicitly prohibit this.'],
    ]),
    L('Official language', [
      ['нижчепідписаний', 'the undersigned', 'undersigned'],
      ['відповідно до', 'in accordance with', 'according to'],
      ['громадянин', 'citizen'],
      ['оскарження', 'appeal'],
      ['термін', 'deadline / date', 'deadline', 'date', 'term'],
      ['сплатити', 'to pay (formal)', 'to pay'],
    ], [
      ['Внесок слід сплатити протягом чотирнадцяти днів.', 'The fee must be paid within fourteen days.', 'The contribution must be paid within fourteen days.', 'The fee should be paid within fourteen days.', 'The fee has to be paid within fourteen days.', 'The payment must be made within fourteen days.'],
      ['Відповідно до закону, у вас є десять днів на відповідь.', 'In accordance with the law, you have ten days to reply.', 'According to the law, you have ten days to reply.', 'According to the law, you have ten days to respond.', 'By law, you have ten days to reply.', 'By law, you have ten days to respond.', '~Згідно із законом, у вас є десять днів на відповідь.'],
      ['Рішення можна оскаржити.', 'The decision may be appealed.', 'There is a right to appeal against the decision.', 'The decision can be appealed.', 'You can appeal the decision.', 'You can appeal against the decision.', 'It is possible to appeal the decision.'],
      ['Просимо дотримуватися тиші.', 'You are requested to keep silent.', 'Silence is requested.', 'Please keep quiet.', 'Please keep silent.', 'Please be quiet.', 'Please remain silent.', 'Quiet, please.', 'Silence, please.'],
      ['Громадяни заслуговують на зрозумілу мову.', 'Citizens deserve understandable language.', 'Citizens deserve clear language.', 'Citizens deserve comprehensible language.', 'Citizens deserve plain language.'],
    ]),
  ], { title: 'Довідка про довідку', lines: [
    ['Пан Омелян', 'Мені потрібна довідка, що я живу у своєму домі.', 'I need a certificate saying that I live in my own house.'],
    ['Чиновниця', 'Для цього потрібна довідка, що дім існує.', 'For that you need a certificate that the house exists.'],
    ['Пан Омелян', 'Він стоїть за вашим вікном!', 'It is standing outside your window!'],
    ['Чиновниця', 'Відповідно до правил, вікно не є документом.', 'According to the rules, a window is not a document.'],
    ['Пан Омелян', 'А хто дає довідку, що дім існує?', 'And who issues the certificate that the house exists?'],
    ['Чиновниця', 'Комісія. Вона засідає у вашому домі.', 'The commission. It meets in your house.'],
    ['Пан Омелян', "То ось хто щовівторка п'є мій чай!", 'So that is who drinks my tea every Tuesday!'],
    ['Чиновниця', 'Без довідки ми не можемо підтвердити, що він ваш.', 'Without a certificate we cannot confirm that it is yours.'],
  ], q: [['What must Omelian prove first?', ['That the house exists', 'That he is alive', 'That he has paid']], ['Why does looking out of the window not help?', ['A window is not a document', 'It is dark', 'The house is too far']], ['Where does the commission meet?', ["In Omelian's house", 'In the town hall', 'In a café']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>A tendency</h3>
    <p><b>мати схильність до</b> + genitive or <b>бути схильним</b> + infinitive = to tend to: <b>Ми схильні перебільшувати.</b></p>
    <h3>Feelings and cases</h3>
    <p><b>заздрити</b> (to envy) takes the dative: <b>Я заздрю сусідові.</b> <b>Соромитися</b> (to be ashamed of) takes the genitive: <b>соромитися помилок</b>.</p>
    <h3>However much I</h3>
    <p><b>хоч як я стараюся</b> = however hard I try; <b>попри те, що</b> = even though.</p>`, [
    L('Emotions', [
      ['гнів', 'anger'],
      ['заздрість', 'envy', 'jealousy'],
      ['полегшення', 'relief'],
      ['тривога', 'anxiety / alarm', 'anxiety', 'alarm', 'worry'],
      ['соромитися', 'to be ashamed'],
      ['зворушення', 'emotion (being moved)', 'emotion'],
    ], [
      ['Я відчув величезне полегшення, почувши її голос.', 'I felt enormous relief on hearing her voice.', 'I felt huge relief hearing her voice.', 'I felt enormous relief when I heard her voice.', 'I felt huge relief when I heard her voice.', 'When I heard her voice, I felt enormous relief.', 'I felt a huge relief when I heard her voice.', '~Я відчула величезне полегшення, почувши її голос.'],
      ['Іноді людині просто треба виговоритися.', 'Sometimes a person simply has to talk it all out.', 'Sometimes you just need to get it off your chest.', 'Sometimes a person just needs to talk.', 'Sometimes a person just needs to talk it out.', 'Sometimes you just need to talk it out.', '~Іноді людині просто потрібно виговоритися.'],
      ['Заздрість більше говорить про того, хто її відчуває.', 'Envy says more about the person who feels it.', 'Envy says more about the one who feels it.', 'Jealousy says more about the person who feels it.'],
      ['Немає чого соромитися.', 'There is nothing to be ashamed of.', 'There is nothing to be embarrassed about.', 'You have nothing to be ashamed of.', '~Нема чого соромитися.'],
      ['У страху великі очі.', 'Fear has big eyes.', 'Fear makes things look bigger.'],
    ]),
    L('Thinking', [
      ['розум', 'mind'],
      ['упередження', 'prejudice', 'bias'],
      ["пам'ять", 'memory (ability)', 'memory'],
      ['сприймати', 'to perceive'],
      ['несвідомий', 'unconscious', 'unaware'],
      ['схильність', 'tendency', 'inclination'],
    ], [
      ["Пам'ять не записує, а відтворює по-своєму.", 'Memory does not record, it reconstructs in its own way.', 'Memory does not record but reconstructs in its own way.'],
      ['Усі ми маємо несвідомі упередження.', 'We all have unconscious prejudices.', 'We all have unconscious biases.', 'All of us have unconscious prejudices.', 'All of us have unconscious biases.'],
      ['Ми бачимо те, що очікуємо побачити.', 'We see what we expect to see.'],
      ["Ми схильні пам'ятати погане.", 'We have a tendency to remember bad things.', 'We tend to remember bad things.', 'We tend to remember the bad things.', 'We tend to remember the bad.', 'We are inclined to remember bad things.'],
      ['Хоч я й стараюся, я не можу зосередитися.', 'Although I try, I cannot concentrate.', 'However hard I try, I cannot focus.', 'Even though I try, I cannot concentrate.', 'Although I am trying, I cannot concentrate.', 'However hard I try, I cannot concentrate.', 'No matter how hard I try, I cannot concentrate.', 'Although I try, I cannot focus.'],
    ]),
    L('Behaviour', [
      ['поведінка', 'behaviour', 'behavior'],
      ['нагорода', 'reward / prize', 'reward', 'prize', 'award'],
      ['самооцінка', 'self-esteem'],
      ['рефлекс', 'reflex', 'impulse'],
      ['подолати', 'to overcome'],
      ['похвала', 'praise'],
    ], [
      ['Діти наслідують поведінку дорослих.', 'Children imitate the behaviour of adults.', "Children imitate adults' behavior.", 'Children copy the behaviour of adults.', 'Children imitate the behavior of adults.', "Children imitate adults' behaviour.", "Children copy adults' behaviour."],
      ['Похвала діє краще за покарання.', 'Praise works better than punishment.', 'Praise is more effective than punishment.', '~Похвала діє краще, ніж покарання.'],
      ['Він діяв імпульсивно й одразу пошкодував.', 'He acted on impulse and regretted it at once.', 'He acted on impulse and immediately regretted it.', 'He acted impulsively and regretted it at once.', 'He acted impulsively and immediately regretted it.', 'He acted impulsively and regretted it immediately.'],
      ['Вона подолала страх висоти.', 'She overcame her fear of heights.', 'She has overcome her fear of heights.', 'She got over her fear of heights.', 'She conquered her fear of heights.'],
      ['Це був рефлекс, а не рішення.', 'It was a reflex, not a decision.'],
    ]),
  ], { title: 'Список тривог', lines: [
    ['Психологиня', 'Ви принесли список того, що вас тривожить?', 'Did you bring the list of what worries you?'],
    ['Всеволод', 'Приніс. Сорок сім пунктів, за алфавітом.', 'I did. Forty-seven items, in alphabetical order.'],
    ['Психологиня', 'За алфавітом?', 'In alphabetical order?'],
    ['Всеволод', 'Я тривожився, що ви щось не знайдете.', 'I was worried that you might not find something.'],
    ['Психологиня', 'Викреслімо те, чого ви не можете змінити.', 'Let us cross out what you cannot change.'],
    ['Всеволод', 'Тоді залишиться… три.', 'Then there will be… three left.'],
    ['Психологиня', 'І які ж?', 'And which ones?'],
    ['Всеволод', 'Подзвонити сестрі, полагодити кран і не робити списків.', 'Call my sister, repair the tap and stop making lists.'],
  ], q: [['How many worries are on the list?', ['Forty-seven', 'Three', 'Seventy-four']], ['Why is it in alphabetical order?', ['So that nothing is hard to find', 'The psychologist asked for it', 'He is a librarian']], ['What do they cross out?', ['What he cannot change', 'The easiest things', 'Everything']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Whose</h3>
    <p><b>чий, чия, чиє, чиї</b> = whose; it agrees with what is owned: <b>країна, чия економіка залежить від міді</b>.</p>
    <h3>Both … and</h3>
    <p><b>як …, так і …</b> = both … and …: <b>як багаті, так і бідні</b>.</p>
    <h3>In so far as</h3>
    <p><b>настільки, наскільки</b> = only in so far as: <b>Договір має сенс настільки, наскільки його виконують.</b></p>`, [
    L('Globalisation', [
      ['глобалізація', 'globalisation', 'globalization'],
      ['товар', 'goods / merchandise', 'goods', 'merchandise', 'product'],
      ['робоча сила', 'workforce', 'labour', 'labor', 'manpower'],
      ['переносити', 'to transfer / to endure', 'to transfer', 'to relocate', 'to endure'],
      ['гальмувати', 'to brake / to slow down', 'to brake', 'to slow down'],
      ['взаємозалежність', 'interdependence'],
    ], [
      ['Компанія перенесла виробництво на інший континент.', 'The company moved production to another continent.', 'The company has moved production to another continent.', 'The company moved its production to another continent.', 'The company transferred production to another continent.', 'The company relocated production to another continent.'],
      ['Товари перетинають кордони, яких люди перетнути не можуть.', 'Goods cross borders that people cannot cross.', 'Goods cross borders people cannot cross.', 'Goods cross borders that people cannot.'],
      ['Як прихильники, так і противники частково мають рацію.', 'Both the supporters and the opponents are partly right.', 'Both supporters and opponents are partly right.', 'Both supporters and opponents are partially right.', '~І прихильники, і противники частково мають рацію.'],
      ['Вони шукають дешеву робочу силу.', 'They are looking for cheap labour.', 'They are looking for a cheap workforce.', 'They are looking for cheap labor.', 'They are searching for cheap labour.', 'They are seeking cheap labour.'],
      ['Один корабель загальмував світову торгівлю.', 'A single ship slowed down world trade.', 'One ship slowed down world trade.', 'One ship slowed down global trade.', 'A single ship slowed down global trade.'],
    ]),
    L('International relations', [
      ['угода', 'treaty / deal', 'treaty', 'deal', 'agreement'],
      ['союзник', 'ally'],
      ['суверенітет', 'sovereignty'],
      ['дипломат', 'diplomat'],
      ['погроза', 'threat (spoken)', 'threat'],
      ['посередничати', 'to mediate'],
    ], [
      ['Обидві країни підписали мирну угоду.', 'Both countries signed a peace treaty.', 'Both countries have signed a peace treaty.', 'Both countries signed a peace agreement.', 'Both countries signed a peace deal.', 'The two countries signed a peace treaty.', 'The two countries signed a peace agreement.', '~Обидві країни підписали мирний договір.'],
      ['Учора вони були ворогами, сьогодні вони союзники.', 'Yesterday they were enemies, today they are allies.', 'They were enemies yesterday, today they are allies.', 'Yesterday they were enemies, and today they are allies.'],
      ['Мала країна запропонувала посередничати.', 'A small country offered to mediate.', 'A small country offered to act as mediator.', 'A small country has offered to mediate.'],
      ['Самої погрози було досить.', 'The threat alone was enough.', 'The mere threat was enough.', 'The threat itself was enough.', 'Just the threat was enough.', '~Самої погрози було достатньо.'],
      ['Трьох дипломатів вислали.', 'Three diplomats were expelled.', 'They expelled three diplomats.', 'Three diplomats have been expelled.'],
    ]),
    L('Development', [
      ['розвиток', 'development'],
      ['сировина', 'raw material'],
      ['мідь', 'copper'],
      ['гуманітарна допомога', 'humanitarian aid'],
      ['корупція', 'corruption'],
      ['співпрацювати', 'to cooperate', 'to collaborate'],
    ], [
      ['Це країна, чия економіка залежить від міді.', 'It is a country whose economy depends on copper.', 'This is a country whose economy depends on copper.', '~Це країна, економіка якої залежить від міді.'],
      ['Корупція гальмує розвиток.', 'Corruption slows down development.', 'Corruption hampers development.', 'Corruption hinders development.', 'Corruption slows development.', 'Corruption holds back development.'],
      ['Допомога не дійшла до тих, хто її потребував.', 'The aid did not reach those who needed it.', 'The help did not reach those who needed it.', 'The aid never reached those who needed it.', 'Aid did not reach those who needed it.'],
      ['Вони продають сировину, а купують готові вироби.', 'They sell raw materials and buy finished products.', 'They sell raw materials but buy finished products.', 'They sell raw materials and buy finished goods.'],
      ['Ніхто не розвивається наодинці: треба співпрацювати.', 'Nobody develops alone: we have to cooperate.', 'No one develops alone: one must cooperate.', 'Nobody develops alone: we must cooperate.', 'Nobody develops alone: you have to cooperate.', 'No one develops alone: we have to cooperate.', 'Nobody develops alone: one has to cooperate.'],
    ]),
  ], { title: 'Соняшник і контейнер', lines: [
    ['Учителька', 'Олія на вашій кухні може бути з нашого поля. А може, з Аргентини.', 'The oil in your kitchen may come from our field. Or perhaps from Argentina.'],
    ['Учень', 'А куди їде наша?', 'And where does ours go?'],
    ['Учителька', 'До Індії, Іспанії, Єгипту.', 'To India, Spain, Egypt.'],
    ['Учень', 'Тобто хтось в Індії смажить картоплю на соняшнику мого діда?', "So somebody in India is frying potatoes in my grandfather's sunflowers?"],
    ['Учителька', 'Цілком можливо.', 'Quite possibly.'],
    ['Учень', 'А дід каже, що ніколи не був далі за Черкаси.', 'And Grandpa says he has never been further than Cherkasy.'],
    ['Учителька', "Він не був. А його соняшники об'їхали пів світу.", 'He has not. But his sunflowers have travelled half the world.'],
  ], q: [['What product are they talking about?', ['Sunflower oil', 'Bread', 'Honey']], ['What has travelled further than Grandpa?', ['His sunflowers', 'His son', 'His car']], ['How far has Grandpa been?', ['To Cherkasy', 'To India', 'To Spain']]] }),

  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>Hence</h3>
    <p><b>звідси</b> = hence: <b>Звідси недовіра багатьох людей.</b> <b>Унаслідок</b> + genitive = as a result of.</p>
    <h3>One may ask</h3>
    <p><b>можна запитати, чи</b> = one might ask whether; <b>варто зауважити, що</b> = it is worth noting that.</p>
    <h3>Without doing</h3>
    <p><b>не</b> + <b>-учи, -ачи</b> = without doing: <b>не питаючи дозволу</b> = without asking permission.</p>`, [
    L('Artificial intelligence', [
      ['штучний інтелект', 'artificial intelligence'],
      ['алгоритм', 'algorithm'],
      ['упередженість', 'bias', 'partiality'],
      ['навчати', 'to train / to teach', 'to train', 'to teach'],
      ['замінити', 'to replace'],
      ['інструмент', 'tool'],
    ], [
      ['Алгоритм перейняв наші упередження.', 'The algorithm took over our prejudices.', 'The algorithm has taken over our biases.', 'The algorithm adopted our biases.', 'The algorithm has adopted our prejudices.', 'The algorithm took on our biases.', 'The algorithm picked up our biases.'],
      ['Його навчали на мільйонах текстів.', 'It was trained on millions of texts.', 'They trained it on millions of texts.', 'It has been trained on millions of texts.'],
      ['Інструмент сам по собі ні добрий, ні поганий.', 'A tool in itself is neither good nor bad.', 'The tool itself is neither good nor bad.', 'A tool is neither good nor bad in itself.', 'A tool by itself is neither good nor bad.'],
      ['Він нас замінить чи допоможе нам?', 'Will it replace us or help us?'],
      ['Упередженість прихована в даних, звідси й труднощі з її виявленням.', 'The bias is hidden in the data, hence the difficulty in detecting it.', 'Bias is hidden in the data, hence the difficulty of detecting it.', 'The bias is hidden in the data, hence the difficulties in detecting it.', 'Bias is hidden in the data, hence the difficulty in detecting it.'],
    ]),
    L('Privacy', [
      ['слід', 'trace', 'trail', 'track'],
      ['погодження', 'approval / sign-off', 'approval', 'consent'],
      ['витік', 'leak'],
      ['зберігати', 'to store', 'to keep'],
      ['стеження', 'surveillance'],
      ['відстежувати', 'to track', 'to monitor'],
    ], [
      ['Усе, що ми робимо в мережі, залишає слід.', 'Everything we do online leaves a trace.', 'Everything that we do online leaves a trace.', 'Everything we do on the internet leaves a trace.', '~Все, що ми робимо в інтернеті, залишає слід.'],
      ['Ніхто не читає умов, перш ніж погодитися.', 'Nobody reads the terms before giving consent.', 'No one reads the terms before giving their consent.', 'Nobody reads the terms before agreeing.', 'No one reads the terms before agreeing.', 'Nobody reads the conditions before agreeing.', '~Ніхто не читає умови, перш ніж погодитися.'],
      ['Витік розкрив дані тисяч клієнтів.', 'The leak revealed the data of thousands of customers.', 'A leak exposed the data of thousands of customers.', 'The leak exposed the data of thousands of customers.', 'The leak revealed the data of thousands of clients.'],
      ['Де зберігаються наші фотографії?', 'Where are our photos stored?', 'Where are our pictures stored?'],
      ['Постійне стеження змінює нашу поведінку.', 'Constant surveillance changes our behaviour.', 'Constant surveillance changes our behavior.', 'Constant monitoring changes our behaviour.', 'Constant surveillance alters our behaviour.'],
    ]),
    L('Responsibility', [
      ['відповідальність', 'responsibility'],
      ['етика', 'ethics'],
      ['прозорість', 'transparency'],
      ['притягнути до відповідальності', 'to hold to account', 'to bring to justice'],
      ['послідовність', 'consistency / sequence', 'consistency', 'sequence'],
      ['передбачити', 'to foresee', 'to predict'],
    ], [
      ['Можна запитати, хто відповідає за помилку.', 'One might ask who is responsible for the mistake.', 'One could ask who answers for the mistake.', 'One can ask who is responsible for the mistake.', 'You could ask who is responsible for the mistake.', 'One could ask who is responsible for the mistake.'],
      ['Великі компанії мають відповідати за свої дії.', 'Big companies must be held to account for their actions.', 'Large companies must be held accountable for their actions.', 'Big companies must answer for their actions.', 'Large companies must be held to account for their actions.', 'Big companies must take responsibility for their actions.', 'Big companies have to answer for their actions.', '~Великі компанії повинні відповідати за свої дії.'],
      ['Те, що щось можливе, не означає, що це правильно.', 'The fact that something is possible does not mean that it is right.', 'Just because something is possible does not mean it is right.', 'The fact that something is possible does not mean it is right.', 'Just because something is possible does not mean that it is right.'],
      ['Ми вимагаємо прозорості, а не обіцянок.', 'We demand transparency, not promises.', 'We are demanding transparency, not promises.'],
      ['Ніхто не передбачив наслідків.', 'Nobody foresaw the consequences.', 'No one foresaw the consequences.', 'Nobody predicted the consequences.', 'No one predicted the consequences.'],
    ]),
  ], { title: 'Ввічливий холодильник', lines: [
    ['Поліна', 'Холодильник відмовляється відчинятися.', 'The fridge refuses to open.'],
    ['Герман', 'Як це відмовляється?', 'What do you mean, refuses?'],
    ['Поліна', 'Каже, що після десятої вечора я зазвичай шкодую.', 'It says that after ten in the evening I usually regret it.'],
    ['Герман', 'Звідки він знає?', 'How does it know?'],
    ['Поліна', 'Я сама дала згоду. Сторінка сорок, дрібним шрифтом.', 'I gave my consent myself. Page forty, in small print.'],
    ['Герман', 'І що тепер?', 'And now what?'],
    ['Поліна', 'Можна подати апеляцію. Відповідь за три робочі дні.', 'I can appeal. They answer within three working days.'],
    ['Герман', 'А якщо вимкнути його з розетки?', 'And if we unplug it?'],
    ['Поліна', 'Тоді він повідомить твоїй мамі. Це сторінка сорок один.', 'Then it will notify your mother. That is page forty-one.'],
  ], q: [['What does the fridge refuse to do?', ['Open', 'Cool', 'Order food']], ['Why is it allowed to do that?', ['Polina agreed to the terms', 'It is broken', 'Herman programmed it']], ['What happens if they unplug it?', ["It tells Herman's mother", 'The food goes bad', 'They pay a fine']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>Literary participles</h3>
    <p><b>-ши, -вши</b> forms are common in writing: <b>Згорнувши книгу, він зітхнув</b> = having closed the book, he sighed.</p>
    <h3>Word order for emphasis</h3>
    <p>New or important information goes last: <b>Книгу написала Оля</b> = it was Olya who wrote the book.</p>
    <h3>Idioms with body parts</h3>
    <p><b>мати голову на плечах</b> = to have good sense, <b>тримати язика за зубами</b> = to keep a secret, <b>як рукою зняло</b> = it went away at once.</p>`, [
    L('Style', [
      ['проза', 'prose'],
      ['метафора', 'metaphor'],
      ['оповідач', 'narrator'],
      ['тон', 'tone'],
      ['абзац', 'paragraph'],
      ['сюжетна лінія', 'plot line', 'storyline'],
    ], [
      ['Оповідач обманює нас з першого абзацу.', 'The narrator lies to us from the first paragraph.', 'The narrator deceives us from the first paragraph.', 'The narrator has been lying to us since the first paragraph.', '~Оповідач обманює нас від першого абзацу.'],
      ['Добра метафора освітлює, погана затуляє.', 'A good metaphor illuminates, a bad one obscures.'],
      ['В останньому розділі тон зовсім змінюється.', 'In the last chapter the tone changes completely.', 'The tone changes completely in the last chapter.', 'In the last chapter the tone completely changes.', 'In the final chapter the tone changes completely.'],
      ['Писати — це передусім викреслювати.', 'Writing is above all crossing out.', 'To write is above all to cross out.', 'Writing is primarily crossing out.', 'Writing is first and foremost crossing out.'],
      ['Авторка сплітає три сюжетні лінії в одну.', 'The author weaves three threads into one.', 'The author weaves three storylines into one.', 'The author weaves three plot lines into one.'],
    ]),
    L('Idioms', [
      ['робити з мухи слона', 'to make a mountain out of a molehill'],
      ['встати не з тієї ноги', 'to get out of bed on the wrong side', 'to be in a bad mood'],
      ['влучити в яблучко', "to hit the bull's-eye", 'to be spot on'],
      ['літати в хмарах', 'to have your head in the clouds', 'to be daydreaming'],
      ['вскочити в халепу', 'to get into a mess', 'to get into trouble'],
      ['докласти рук', 'to have a hand in something', 'to have a hand in'],
    ], [
      ['Не роби з мухи слона!', 'Do not make a mountain out of a molehill!', "Don't make a mountain out of a molehill!", 'Do not exaggerate!', '~Не робіть з мухи слона!'],
      ['Начальник сьогодні встав не з тієї ноги.', 'The boss got out of bed on the wrong side today.', 'The boss got up on the wrong side of the bed today.', 'The boss is in a bad mood today.', 'The boss got out of the wrong side of bed today.', 'The boss got up on the wrong side of bed today.', 'The boss woke up on the wrong side of the bed today.'],
      ['Цим подарунком ти влучила в яблучко.', 'You were spot on with that present.', "You hit the bull's-eye with that present.", "You hit the bull's-eye with this present.", "You hit the bull's-eye with that gift.", "You hit the bull's-eye with this gift.", '~Цим подарунком ти влучив в яблучко.'],
      ['Вибач, я літав у хмарах.', 'Sorry, my head was in the clouds.', 'Sorry, I was daydreaming.', 'Sorry, I had my head in the clouds.', 'I am sorry, I was daydreaming.', '~Вибач, я літала у хмарах.', '~Вибачте, я літав у хмарах.', '~Вибачте, я літала у хмарах.'],
      ['Він точно доклав до цього рук.', 'He certainly had a hand in it.', 'He surely had a hand in this.', 'He definitely had a hand in it.', 'He definitely had a hand in this.', 'He certainly had a hand in this.'],
    ]),
    L('The classics', [
      ['класика', 'classics'],
      ['козак', 'Cossack'],
      ['вітряк', 'windmill'],
      ['велетень', 'giant'],
      ['божевілля', 'madness'],
      ['пророк', 'prophet'],
    ], [
      ['«Енеїда» Котляревського починається з козаків.', "Kotliarevsky's “Eneida” begins with Cossacks.", "Kotliarevskyi's “Eneida” begins with Cossacks.", "Kotlyarevsky's “Eneida” begins with Cossacks.", "Kotliarevsky's “Eneida” starts with Cossacks."],
      ['Дон Кіхот прийняв вітряки за велетнів.', 'Don Quixote took the windmills for giants.', 'Don Quixote mistook the windmills for giants.'],
      ['Класика ніколи не закінчує говорити те, що має сказати.', 'A classic never finishes saying what it has to say.'],
      ['У його божевіллі є метод.', 'There is method in his madness.', 'There is a method to his madness.', 'There is method to his madness.', 'There is a method in his madness.'],
      ['Шевченка називають Кобзарем.', 'Shevchenko is called the Kobzar.', 'Shevchenko is called Kobzar.', 'People call Shevchenko the Kobzar.'],
    ]),
  ], { title: 'Книжковий клуб', lines: [
    ['Ведуча', 'Отже, що символізує дощ у третьому розділі?', 'So what does the rain in chapter three symbolise?'],
    ['Кирило', 'Самотність героя.', "The hero's loneliness."],
    ['Олена', 'Очищення. Або сльози нації.', 'Purification. Or the tears of the nation.'],
    ['Пан Мирон', 'Дощ.', 'Rain.'],
    ['Ведуча', 'Перепрошую?', 'I beg your pardon?'],
    ['Пан Мирон', 'Це просто дощ. Того дня справді йшов дощ.', 'It is just rain. It really was raining that day.'],
    ['Кирило', 'А звідки ви знаєте, що мав на увазі автор?', 'And how do you know what the author meant?'],
    ['Пан Мирон', 'Бо я забув удома парасольку. І свій псевдонім на обкладинці теж.', 'Because I left my umbrella at home. And my pen name is on the cover.'],
  ], q: [['What does Kyrylo think the rain means?', ['Loneliness', 'Joy', 'Spring']], ['What does Myron say about it?', ['It was just rain', 'It means tears', 'It is a mistake']], ['Who is Myron?', ['The author', 'A critic', 'A librarian']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Must have</h3>
    <p><b>Він, мабуть, втомлений</b> or <b>певно, втомлений</b> = he must be tired (a guess). <b>Йому довелося довго чекати</b> = he had to wait a long time.</p>
    <h3>Until told</h3>
    <p><b>доки не</b> + future: <b>Нічого не їжте, доки ми вас не покличемо.</b></p>
    <h3>Regardless</h3>
    <p><b>незалежно від</b> + genitive = regardless of. <b>Так чи інакше</b> = one way or another.</p>`, [
    L('Treatment', [
      ['операція', 'operation', 'surgery'],
      ['діагноз', 'diagnosis'],
      ['симптом', 'symptom'],
      ['побічна дія', 'side effect'],
      ['паліативна допомога', 'palliative care'],
      ['полегшувати', 'to relieve / to soothe', 'to relieve', 'to ease', 'to soothe'],
    ], [
      ['Діагноз поставили запізно.', 'The diagnosis came too late.', 'The diagnosis was made too late.', '~Діагноз поставили надто пізно.', '~Діагноз поставили занадто пізно.'],
      ['Нічого не їжте, доки ми вас не покличемо.', 'Please do not eat anything until we call you.', 'Do not eat anything until we call you.', '~Нічого не їжте, поки ми вас не покличемо.'],
      ['Побічна дія минає за кілька днів.', 'The side effects pass after a few days.', 'The side effects go away after a few days.', 'The side effect passes after a few days.', 'The side effects pass in a few days.', 'The side effects go away in a few days.', 'The side effect goes away after a few days.'],
      ['Паліативна допомога не лікує, але полегшує біль.', 'Palliative care does not cure, but it relieves pain.', 'Palliative care does not cure, but it eases pain.'],
      ['Операція пройшла краще, ніж очікували.', 'The operation went better than expected.', 'The surgery went better than expected.', '~Операція пройшла краще, ніж очікувалося.'],
    ]),
    L('The health system', [
      ["охорона здоров'я", 'health care', 'healthcare', 'health service'],
      ['приватний', 'private'],
      ['дефіцит', 'shortage', 'deficiency'],
      ['доступний', 'available / accessible', 'available', 'accessible'],
      ['безоплатний', 'free of charge', 'free'],
      ['відділення невідкладної допомоги', 'emergency department', 'emergency room', 'accident and emergency'],
    ], [
      ['Відділення невідкладної допомоги переповнене.', 'The emergency department is overcrowded.', 'The emergency department is bursting at the seams.', 'The emergency room is overcrowded.', 'The emergency department is full.', 'The emergency room is full.', 'The emergency department is packed.'],
      ['Доступ до лікування не має залежати від гаманця.', 'Access to treatment should not depend on your wallet.', 'Access to treatment must not depend on your wallet.', 'Access to treatment should not depend on money.', '~Доступ до лікування не повинен залежати від гаманця.'],
      ['Хто має гроші, той лікується приватно.', 'Those who can afford it get private treatment.', 'Whoever can afford it gets treated privately.', 'Those who have money get private treatment.', 'Whoever has money gets private treatment.', 'Those who have money are treated privately.'],
      ['У селах бракує лікарів.', 'There is a shortage of doctors in the countryside.', 'There is a shortage of doctors in rural areas.', 'There is a shortage of doctors in the villages.', 'There are not enough doctors in the villages.', 'There is a lack of doctors in the villages.', '~У селах не вистачає лікарів.'],
      ['За безоплатне лікування платимо ми всі.', 'We all pay for free treatment.', 'All of us pay for free treatment.', 'We are all paying for free treatment.'],
    ]),
    L('Hard choices', [
      ['дилема', 'dilemma'],
      ['евтаназія', 'euthanasia'],
      ['орган', 'organ (of the body)', 'organ'],
      ['воля', 'will / freedom', 'will', 'freedom'],
      ['гідність', 'dignity'],
      ['донор', 'donor'],
    ], [
      ['Один донор може врятувати вісім людей.', 'One donor can save eight people.'],
      ['Вона записала свою останню волю.', 'She wrote down her last will.', 'She wrote her last will.'],
      ['Суперечка про евтаназію розділяє країну.', 'The dispute over euthanasia divides the country.', 'The debate about euthanasia is dividing the country.', 'The debate over euthanasia divides the country.', 'The dispute about euthanasia divides the country.'],
      ['Усі ми хочемо померти гідно.', 'We all want to die with dignity.'],
      ["Є дилеми, яких не розв'яже жоден закон.", 'There are dilemmas that no law will solve.', 'There are dilemmas no law can solve.', 'There are dilemmas that no law can solve.', 'There are dilemmas no law will solve.'],
    ]),
  ], { title: 'Нічна зміна', lines: [
    ['Молодий лікар', 'Пацієнт із сьомої палати знову відмовляється від ліків.', 'The patient in ward seven is refusing his medicine again.'],
    ['Медсестра', 'Пан Гаврило? Він має на це право.', 'Mr Havrylo? He has the right to.'],
    ['Молодий лікар', 'Але без них йому лишилося кілька тижнів.', 'But without it he has a few weeks left.'],
    ['Медсестра', 'Він знає. Ви питали його чому?', 'He knows. Did you ask him why?'],
    ['Молодий лікар', 'Ні. Я пояснював дозування.', 'No. I was explaining the dosage.'],
    ['Медсестра', "Від ліків він спить. А о п'ятій до нього приходить онука грати в шахи.", 'The medicine makes him sleep. And at five his granddaughter comes to play chess with him.'],
    ['Молодий лікар', 'То, може, давати їх увечері?', 'Then perhaps we could give it to him in the evening?'],
    ['Медсестра', 'Бачите? Це вже розмова, а не дозування.', 'You see? Now that is a conversation, not a dosage.'],
  ], q: [['What does the patient refuse?', ['His medicine', 'An operation', 'His food']], ['Why does he refuse it?', ["It makes him miss his granddaughter's visit", 'It tastes bad', 'He does not trust doctors']], ['What solution do they find?', ['Giving it in the evening', 'Stopping it', 'Moving him home']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>As soon as</h3>
    <p><b>щойно</b> or <b>як тільки</b> + future = as soon as: <b>Щойно закінчать будівництво, відкриють парк.</b></p>
    <h3>As it grows</h3>
    <p><b>у міру того, як</b> = as, gradually: <b>У міру того, як місто росте, зникають дерева.</b></p>
    <h3>Names for housing</h3>
    <p>A <b>хрущовка</b> is a small five-storey block from the 1960s, a <b>новобудова</b> a new block, and a <b>спальний район</b> a residential district on the edge of the city.</p>`, [
    L('Urban planning', [
      ['містобудування', 'urban planning'],
      ['пішохід', 'pedestrian'],
      ['житловий масив', 'housing estate', 'estate'],
      ['передмістя', 'suburbs', 'outskirts'],
      ['велодоріжка', 'bike path', 'cycle path', 'bike lane'],
      ['затор', 'traffic jam', 'jam'],
    ], [
      ['Центр закрили для машин, і пішоходи повернулися.', 'The centre was closed to cars and pedestrians came back.', 'The centre was closed to cars and the pedestrians returned.', 'The centre was closed to cars, and the pedestrians came back.', 'The center was closed to cars, and the pedestrians came back.', 'They closed the centre to cars, and pedestrians came back.'],
      ['У міру того, як місто росте, зникають дерева.', 'As the city grows, the trees disappear.', 'As the city grows, trees disappear.', 'As the city grows, trees are disappearing.', 'Trees disappear as the city grows.'],
      ['Жити в передмісті — це стояти в заторах.', 'Living in the suburbs means sitting in traffic.', 'To live in the suburbs is to stand in traffic jams.', 'Living in the suburbs means sitting in traffic jams.', 'Living in the suburbs means being stuck in traffic.', 'Living in the suburbs means standing in traffic jams.'],
      ['Велодоріжка розділила район.', 'The bike path divided the neighbourhood.', 'The cycle path divided the district.', 'The bike lane divided the neighbourhood.', 'The bike path divided the district.', 'The cycle path divided the neighbourhood.', 'The bike path divided the neighborhood.'],
      ['Добре містобудування починається з пішоходів.', 'Good urban planning starts with pedestrians.', 'Good city planning starts with pedestrians.', 'Good urban planning begins with pedestrians.', 'Good town planning starts with pedestrians.'],
    ]),
    L('Buildings', [
      ['багатоквартирний будинок', 'apartment building', 'block of flats'],
      ['фасад', 'façade', 'facade'],
      ['хмарочос', 'skyscraper', 'high-rise'],
      ['фундамент', 'foundation', 'foundations'],
      ['відреставрувати', 'to renovate', 'to restore'],
      ['знести', 'to demolish', 'to knock down', 'to tear down'],
    ], [
      ["Фасад відреставрували, а інтер'єр знищили.", 'The façade was restored, but the interior was destroyed.', 'The facade was renovated, but the interior was destroyed.'],
      ['Вони знесли кінотеатр, щоб збудувати офісний центр.', 'They demolished the cinema to put up an office block.', 'They knocked down the cinema to build an office block.', 'They demolished the cinema to build an office centre.', 'They demolished the cinema to build an office block.', 'They tore down the cinema to build an office block.', 'They tore down the movie theater to build an office center.'],
      ['Архітекторка ніколи не жила у своїх будинках.', 'The architect has never lived in her own buildings.', 'The architect never lived in her buildings.'],
      ['Без доброго фундаменту немає хмарочоса.', 'Without a good foundation there is no skyscraper.', 'Without good foundations there is no skyscraper.', 'There is no skyscraper without a good foundation.', 'There is no skyscraper without good foundations.'],
      ["Цей будинок пам'ятає довоєнні часи.", 'This building remembers pre-war times.', 'This house remembers pre-war times.', 'This building remembers the pre-war times.', 'This building remembers the time before the war.', 'This house remembers the time before the war.'],
    ]),
    L('City life', [
      ['громадський простір', 'public space'],
      ['анонімність', 'anonymity'],
      ['гамір', 'bustle', 'hustle and bustle', 'din'],
      ['витісняти', 'to push out', 'to displace'],
      ['перехожий', 'passer-by'],
      ['орендар', 'tenant'],
    ], [
      ['Короткострокова оренда витісняє мешканців.', 'Short-term rental is pushing out the residents.', 'Short-term rentals are pushing out residents.', 'Short-term rental is pushing out residents.', 'Short-term rentals are driving residents out.'],
      ['Мені подобається анонімність великих міст.', 'I like the anonymity of big cities.', 'I like the anonymity of large cities.', 'I enjoy the anonymity of big cities.', '~Я люблю анонімність великих міст.'],
      ['Громадський простір належить усім.', 'Public space belongs to everyone.'],
      ['Мені бракує гамору мого району.', 'I miss the hustle and bustle of my neighbourhood.', 'I miss the bustle of my district.', 'I miss the bustle of my neighbourhood.', 'I miss the noise of my neighbourhood.', 'I miss the hustle and bustle of my district.', 'I miss the bustle of my neighborhood.'],
      ['Щойно закінчать будівництво, відкриють парк.', 'As soon as they finish construction, they will open the park.', 'As soon as construction is finished, the park will open.', 'Once construction is finished, the park will open.', 'As soon as they finish building, they will open the park.', '~Як тільки закінчать будівництво, відкриють парк.'],
    ]),
  ], { title: 'Лавка', lines: [
    ['Архітектор', 'Ми проєктуємо площу для майбутнього: скло, світло, порожній простір.', 'We are designing a square for the future: glass, light, empty space.'],
    ['Пані Стефа', 'А де сидіти?', 'And where do you sit?'],
    ['Архітектор', 'Лавки порушують лінію.', 'Benches break the line.'],
    ['Пані Стефа', 'Мою лінію порушує спина.', 'My back breaks my line.'],
    ['Архітектор', 'Люди там ходитимуть, а не сидітимуть.', 'People will walk there, not sit.'],
    ['Пані Стефа', 'Синку, скільки разів ви були на цій площі?', 'Young man, how many times have you been to this square?'],
    ['Архітектор', 'Я вивчив усі плани.', 'I have studied all the plans.'],
    ['Пані Стефа', 'Приходьте в неділю. Приносьте стілець.', 'Come on Sunday. Bring a chair.'],
  ], q: [['What is missing from the plan?', ['Benches', 'Trees', 'Light']], ['How does the architect know the square?', ['From plans', 'He grew up there', 'He visits it every day']], ['Why should he bring a chair?', ['There is nowhere to sit', 'It is a gift', 'There will be a concert']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>If it were not for</h3>
    <p><b>якби не</b> + nominative = if it were not for: <b>Якби не ти, я здався б.</b></p>
    <h3>Abstract nouns in -ість</h3>
    <p><b>-ість</b> makes a feminine noun from an adjective: <b>вдячний → вдячність, справедливий → справедливість, щирий → щирість</b>.</p>
    <h3>What is right</h3>
    <p>The neuter adjective works as a noun: <b>добре і погане</b> = the good and the bad, <b>щось важливе</b> = something important.</p>`, [
    L('Big questions', [
      ['сенс', 'sense / meaning', 'sense', 'meaning', 'point'],
      ['існування', 'existence'],
      ['доля', 'fate', 'destiny', 'lot'],
      ['свобода волі', 'free will'],
      ['душа', 'soul'],
      ['вічність', 'eternity'],
    ], [
      ['Чи існує свобода волі, чи все вирішує доля?', 'Does free will exist, or is everything fate?', 'Does free will exist, or does fate decide everything?', 'Is there free will, or does fate decide everything?', 'Is there such a thing as free will, or does fate decide everything?'],
      ['Кожен сам надає сенсу своєму життю.', 'Everyone gives meaning to life themselves.', 'Each person gives life its own meaning.', 'Everyone gives meaning to their own life.', 'Everyone gives their own life meaning.', 'Each person gives meaning to their own life.'],
      ['Десять хвилин у стоматолога — це вічність.', "Ten minutes at the dentist's is an eternity.", 'Ten minutes at the dentist is an eternity.'],
      ['Деякі запитання цінніші за відповіді.', 'Some questions are more valuable than answers.', 'Some questions are worth more than answers.', '~Деякі питання цінніші за відповіді.', '~Деякі запитання цінніші, ніж відповіді.'],
      ['Греки сперечалися, чи безсмертна душа.', 'The Greeks argued about whether the soul is immortal.', 'The Greeks debated whether the soul is immortal.', 'The Greeks argued whether the soul is immortal.', 'The Greeks argued over whether the soul is immortal.'],
    ]),
    L('Right and wrong', [
      ['справедливість', 'justice'],
      ['совість', 'conscience'],
      ['доброта', 'kindness', 'goodness'],
      ['лицемірство', 'hypocrisy'],
      ['судити', 'to judge / to assess', 'to judge', 'to assess'],
      ["обов'язок", 'duty', 'obligation'],
    ], [
      ['Законне не завжди справедливе.', 'What is legal is not always just.', 'What is legal is not always fair.', 'What is lawful is not always just.', 'Legal is not always fair.', 'Legal is not always just.'],
      ['Добре спить той, у кого чиста совість.', 'Those with a clear conscience sleep well.', 'He who has a clear conscience sleeps well.', 'Whoever has a clear conscience sleeps well.', 'People with a clear conscience sleep well.', '~Добре спить той, хто має чисту совість.'],
      ['Легко судити здалеку.', 'It is easy to judge from a distance.', 'It is easy to judge from afar.'],
      ['Доброта не потребує свідків.', 'Kindness needs no witnesses.', 'Kindness does not need witnesses.'],
      ['Якби я знала, я вчинила б інакше.', 'Had I known, I would have acted differently.', 'If I had known, I would have acted differently.', 'If I had known, I would have done things differently.', 'Had I known, I would have done things differently.', '~Якби я знав, я вчинив би інакше.', '=Якби я знала, я б вчинила інакше.', '~Якби я знав, я б вчинив інакше.'],
    ]),
    L('What matters', [
      ['вдячність', 'gratitude'],
      ['смирення', 'humility'],
      ['скороминущий', 'fleeting', 'ephemeral'],
      ['свобода', 'freedom', 'liberty'],
      ['дорожити', 'to cherish', 'to value'],
      ['здатися', 'to give up / to surrender', 'to give up', 'to surrender'],
    ], [
      ['Якби не ти, я здався б.', 'If it were not for you, I would have given up.', 'If it were not for you, I would give up.', 'If it had not been for you, I would have given up.', 'Without you I would have given up.', 'If not for you, I would have given up.', '~Якби не ти, я здалася б.', '=Якби не ти, я б здався.', '~Якби не ти, я б здалася.'],
      ["Ми цінуємо здоров'я лише тоді, коли його втрачаємо.", 'We value health only when we lose it.', 'We only value health once we have lost it.', 'We only value health when we lose it.', 'We only appreciate health when we lose it.', 'We value our health only when we lose it.', "~Ми цінуємо здоров'я тільки тоді, коли його втрачаємо."],
      ['Скороминуще теж буває цінним.', 'What is fleeting can also be valuable.', 'The fleeting can also be valuable.', 'Fleeting things can also be valuable.'],
      ['Щоб змінити думку, потрібне смирення.', 'Changing your mind takes humility.', "Changing one's mind requires humility.", 'It takes humility to change your mind.', 'You need humility to change your mind.', 'Changing your mind requires humility.', 'To change your mind, you need humility.'],
      ["Вдячність — це пам'ять серця.", 'Gratitude is the memory of the heart.'],
    ]),
  ], { title: 'Питання на мосту', lines: [
    ['Дитина', 'Тату, а що було до всього?', 'Dad, what was there before everything?'],
    ['Батько', 'Дехто каже, що нічого.', 'Some people say nothing.'],
    ['Дитина', 'А нічого якого кольору?', 'And what colour is nothing?'],
    ['Батько', 'Ніякого. Його не можна побачити.', 'None. You cannot see it.'],
    ['Дитина', 'Як вітер?', 'Like the wind?'],
    ['Батько', 'Вітер можна відчути.', 'You can feel the wind.'],
    ['Дитина', 'Тоді нічого — це коли ти на роботі.', 'Then nothing is when you are at work.'],
    ['Батько', '…Знаєш що? Сьогодні я туди не йду.', '…You know what? I am not going there today.'],
  ], q: [['What does the child ask first?', ['What was before everything', 'Why the wind blows', 'Where the river goes']], ['How does the child explain “nothing”?', ['It is when Dad is at work', 'It is black', 'It is the wind']], ['What does the father decide?', ['Not to go to work', 'To buy a book', 'To cross the bridge']]] }),
);

// Hover hints for words that are not lesson words in their exact form.
Object.assign(C.gloss, {
  'керує': 'leads', 'командою': 'team', 'дванадцяти': 'twelve', 'довіру': 'trust', 'будують': '(they) build', 'роками': 'for years',
  'втрачають': '(they) lose', 'мить': 'moment', 'мотивує': 'motivates', 'лякає': 'frightens', 'неможливо': 'impossible', "нав'язати": 'to impose',
  'наша': 'our', 'нашу': 'our', 'керівниця': 'head, superior (woman)', 'вислухає': 'will hear out', 'веде': 'keeps, leads',
  'ухвалили': '(they) adopted, made', 'збори': 'meeting', 'зборів': 'meeting', 'перенесли': '(they) moved', 'четвер': 'Thursday', 'учасників': 'participants',
  'пішла': 'left (woman)', 'зважили': '(we) weighed', 'можливості': 'possibilities', 'візьме': 'will take', 'огляду': 'view (з огляду на = given)',
  'доцільно': 'advisable', 'обережніше': 'more cautiously', 'змозі': 'state (не в змозі = unable)', 'наслідки': 'consequences',
  'наслідків': 'consequences', 'порядок': 'order (порядок денний = agenda)', 'денний': 'of the day', 'пункт': 'item', 'мовчать': '(they) are silent',
  'нарадах': 'meetings', 'промовисто': 'eloquent', 'питав': 'asked (man)', 'робив': 'did (man)', 'навпаки': 'the other way round',
  'щоразу': 'every time', 'аркадій': 'Arkadii (name)', 'навіть': 'even', 'вів': 'kept, led (man)', 'статистику': 'statistics', 'почали': '(we) began',
  'казати': 'to say', 'протилежне': 'opposite', 'думали': '(we) thought', 'виросла': 'grew (woman)', 'своєю': "one's own", 'свої': "one's own",
  'своїх': "one's own", 'заслугою': 'merit', 'підкріплює': 'backs up', 'тези': 'theses', 'конкретними': 'concrete', 'прикладами': 'examples',
  'спростувала': 'refuted (woman)', 'аргумент': 'argument', 'двома': 'two', 'реченнями': 'sentences', 'вміти': 'to know how', 'довести': 'to prove',
  'переконливо': 'convincing', 'звучало': 'sounded', 'зворушила': 'moved', 'супротивників': 'opponents', 'противники': 'opponents',
  'слухає': 'listens', 'слухачів': 'listeners', 'найдавніший': 'oldest', 'риторики': 'rhetoric', 'гарними': 'beautiful', 'словами': 'words',
  'стояло': 'stood', 'лаконічніше': 'more concise', 'згодом': 'later, in time', 'окупиться': 'will pay off', 'визнаю': '(I) admit',
  'подумала': 'thought (woman)', 'казав': 'said (man)', 'потрудився': 'bothered (man)', 'маю': '(I) have to', 'виголосити': 'to give (a speech)',
  'тост': 'toast', 'весіллі': 'wedding', 'брата': 'brother', 'послухаєш': '(you) will listen', 'давай': 'go ahead', 'платон': 'Plato',
  'думає': 'thinks', 'розкажи': 'tell (command)', 'учив': 'taught (man)', 'штовхнув': 'pushed (man)', 'стрибнув': 'jumped (man)',
  'мною': 'me (after me)', 'одязі': 'clothes', 'ох': 'oh', 'гм': 'hm', 'відсилали': '(they) sent', 'віконця': 'counter', 'вашу': 'your',
  'відхилено': 'rejected', 'печатки': 'stamp', 'документ': 'document', 'документом': 'document', 'недійсний': 'invalid', 'підвів': 'raised (man)',
  'очей': 'eyes', 'розгляд': 'examination, review', 'триває': 'lasts', 'набирає': 'gains (набирає чинності = comes into force)',
  'чинності': 'force, validity', 'січня': 'January', 'порушує': 'breaks', 'сплачує': 'pays', 'правило': 'rule', 'стосується': 'concerns',
  'винятку': 'exception', 'наглядає': 'oversees', 'наглядачами': 'overseers', 'забороняють': '(they) forbid', 'протягом': 'within',
  'чотирнадцяти': 'fourteen', 'відповідно': 'in accordance', 'закону': 'law', 'оскаржити': 'to appeal', 'просимо': '(we) request',
  'дотримуватися': 'to keep, to observe', 'тиші': 'silence', 'громадяни': 'citizens', 'заслуговують': '(they) deserve', 'зрозумілу': 'understandable',
  'потрібна': 'needed', 'потрібне': 'needed', 'своєму': "one's own", 'домі': 'house', 'вашим': 'your', 'вашій': 'your', 'вікном': 'window',
  'вікно': 'window', 'правил': 'rules', 'дає': 'gives', 'довідку': 'certificate', 'довідки': 'certificate', 'комісія': 'commission',
  'засідає': 'sits, meets', 'щовівторка': 'every Tuesday', 'підтвердити': 'to confirm', 'відчув': 'felt (man)', 'величезне': 'enormous',
  'почувши': 'having heard', 'голос': 'voice', 'людині': 'person', 'виговоритися': 'to talk it all out', 'відчуває': 'feels', 'страху': 'fear',
  'страх': 'fear', 'великі': 'big', 'великих': 'big', 'записує': 'records', 'відтворює': 'recreates', 'несвідомі': 'unconscious', 'бачимо': '(we) see',
  'очікуємо': '(we) expect', 'схильні': 'inclined', 'погане': 'bad things', 'стараюся': '(I) try', 'зосередитися': 'to concentrate',
  'наслідують': '(they) imitate', 'поведінку': 'behaviour', 'дорослих': 'adults', 'діє': 'works, acts', 'діяв': 'acted (man)',
  'імпульсивно': 'impulsively', 'одразу': 'at once', 'пошкодував': 'regretted (man)', 'подолала': 'overcame (woman)', 'висоти': 'height',
  'принесли': '(you) brought', 'список': 'list', 'тривожить': 'worries', 'пунктів': 'items', 'алфавітом': 'alphabet', 'тривожився': 'worried (man)',
  'знайдете': '(you) will find', 'викреслімо': 'let us cross out', 'залишиться': 'will remain', 'які': 'which', 'сестрі': 'sister', 'списків': 'lists',
  'перенесла': 'moved (woman)', 'виробництво': 'production', 'інший': 'another', 'континент': 'continent', 'товари': 'goods',
  'перетинають': '(they) cross', 'кордони': 'borders', 'яких': 'which (of which)', 'перетнути': 'to cross', 'можуть': '(they) can',
  'прихильники': 'supporters', 'частково': 'partly', 'шукають': '(they) look for', 'дешеву': 'cheap', 'робочу': 'working', 'робочі': 'working',
  'силу': 'force', 'корабель': 'ship', 'загальмував': 'slowed down (man)', 'світову': "world's", 'торгівлю': 'trade', 'обидві': 'both',
  'країни': 'countries', 'підписали': '(they) signed', 'мирну': 'peace (adj.)', 'угоду': 'treaty', 'ворогами': 'enemies', 'союзники': 'allies',
  'запропонувала': 'offered (woman)', 'самої': 'itself, alone', 'погрози': 'threat', 'досить': 'enough', 'трьох': 'three', 'дипломатів': 'diplomats',
  'вислали': '(they) expelled', 'чия': 'whose', 'залежить': 'depends', 'міді': 'copper', 'гальмує': 'slows down', 'допомога': 'help',
  'дійшла': 'reached (woman)', 'тих': 'those', 'потребував': 'needed (man)', 'продають': '(they) sell', 'сировину': 'raw materials',
  'купують': '(they) buy', 'готові': 'finished, ready', 'вироби': 'products', 'розвивається': 'develops', 'наодинці': 'alone', 'олія': 'oil',
  'аргентини': 'Argentina', 'куди': 'where to', 'індії': 'India', 'іспанії': 'Spain', 'єгипту': 'Egypt', 'смажить': 'fries', 'соняшнику': 'sunflower',
  'можливо': 'possible, possibly', 'черкаси': 'Cherkasy', 'соняшники': 'sunflowers', "об'їхали": '(they) travelled around', 'світу': 'world',
  'перейняв': 'took over (man)', 'навчали': '(they) trained', 'мільйонах': 'millions', 'текстів': 'texts', 'поганий': 'bad',
  'замінить': 'will replace', 'допоможе': 'will help', 'прихована': 'hidden', 'даних': 'data', 'звідси': 'hence', 'труднощі': 'difficulties',
  'виявленням': 'detection', 'робимо': '(we) do', 'мережі': 'network, online', 'залишає': 'leaves', 'читає': 'reads', 'умов': 'terms, conditions',
  'погодитися': 'to agree', 'розкрив': 'revealed (man)', 'тисяч': 'thousands', 'клієнтів': 'customers', 'зберігаються': '(they) are stored',
  'фотографії': 'photos', 'постійне': 'constant', 'відповідає': 'answers, is responsible', 'помилку': 'mistake', 'відповідати': 'to answer',
  'дії': 'actions', 'можливе': 'possible', 'правильно': 'right', 'вимагаємо': '(we) demand', 'прозорості': 'transparency', 'обіцянок': 'promises',
  'передбачив': 'foresaw (man)', 'відчинятися': 'to open (by itself)', 'десятої': "ten o'clock", 'зазвичай': 'usually', 'дала': 'gave (woman)',
  'згоду': 'consent', 'дрібним': 'small', 'шрифтом': 'print, font', 'подати': 'to submit', 'апеляцію': 'appeal',
  'вимкнути': 'to switch off, to unplug', 'розетки': 'socket', 'повідомить': 'will notify', 'твоїй': 'your', 'обманює': 'deceives',
  'абзацу': 'paragraph', 'освітлює': 'illuminates', 'затуляє': 'obscures', 'останньому': 'last', 'останню': 'last', 'розділі': 'chapter',
  'зовсім': 'completely', 'змінюється': 'changes', 'передусім': 'above all', 'викреслювати': 'to cross out', 'авторка': 'author (woman)',
  'сплітає': 'weaves', 'сюжетні': 'plot (adj.)', 'лінії': 'lines', 'одну': 'one', 'роби': 'make (command)', 'мухи': 'fly', 'слона': 'elephant',
  'встав': 'got up (man)', 'тієї': 'that, the right', 'цим': 'this', 'подарунком': 'present', 'влучила': 'hit (woman)',
  'яблучко': "bull's-eye, little apple", 'літав': 'flew (man)', 'хмарах': 'clouds', 'точно': 'certainly',
  'доклав': 'put to (докласти рук = to have a hand in)', 'рук': 'hands', 'енеїда': '“Eneida” (poem)', 'котляревського': 'Kotliarevsky (writer)',
  'козаків': 'Cossacks', 'дон': 'Don', 'кіхот': 'Quixote', 'прийняв': 'took, mistook (man)', 'вітряки': 'windmills', 'велетнів': 'giants',
  'закінчує': 'finishes', 'божевіллі': 'madness', 'метод': 'method', 'шевченка': 'Shevchenko (poet)', 'називають': '(they) call',
  'кобзарем': 'Kobzar (bard)', 'символізує': 'symbolises', 'героя': 'hero', 'очищення': 'purification', 'сльози': 'tears', 'нації': 'nation',
  'перепрошую': 'I beg your pardon', 'справді': 'really', 'знаєте': '(you) know', 'псевдонім': 'pen name', 'обкладинці': 'cover',
  'поставили': '(they) made, put', 'їжте': 'eat (command)', 'доки': 'until', 'покличемо': '(we) will call', 'побічна': 'side', 'дія': 'action, effect',
  'минає': 'passes', 'паліативна': 'palliative', 'лікує': 'treats, cures', 'полегшує': 'relieves', 'біль': 'pain', 'пройшла': 'went (woman)',
  'відділення': 'department', 'невідкладної': 'urgent', 'допомоги': 'help, aid', 'переповнене': 'overcrowded', 'залежати': 'to depend',
  'гаманця': 'wallet', 'лікується': 'gets treatment', 'приватно': 'privately', 'селах': 'villages', 'лікарів': 'doctors',
  'безоплатне': 'free of charge', 'врятувати': 'to save', 'записала': 'wrote down (woman)', 'волю': 'will', 'волі': 'will', 'евтаназію': 'euthanasia',
  'розділяє': 'divides', 'країну': 'country', 'гідно': 'with dignity', 'дилеми': 'dilemmas', "розв'яже": 'will solve', 'жоден': 'not one',
  'сьомої': 'seven', 'палати': 'ward', 'ліків': 'medicines', 'пан': 'Mr', 'гаврило': 'Havrylo (name)', 'лишилося': 'remained', 'тижнів': 'weeks',
  'питали': '(you) asked', 'пояснював': 'explained (man)', 'дозування': 'dosage', 'шахи': 'chess', 'бачите': '(you) see', 'центр': 'centre',
  'закрили': '(they) closed', 'машин': 'cars', 'пішоходи': 'pedestrians', 'пішоходів': 'pedestrians', 'повернулися': '(they) returned',
  'міру': 'measure (у міру того, як = as)', 'росте': 'grows', 'зникають': '(they) disappear', 'жити': 'to live', 'передмісті': 'suburb',
  'стояти': 'to stand', 'заторах': 'traffic jams', 'розділила': 'divided (woman)', 'відреставрували': '(they) restored', "інтер'єр": 'interior',
  'знищили': '(they) destroyed', 'знесли': '(they) demolished', 'кінотеатр': 'cinema', 'збудувати': 'to build', 'офісний': 'office (adj.)',
  'архітекторка': 'architect (woman)', 'жила': 'lived (woman)', 'будинках': 'buildings', 'фундаменту': 'foundation', 'хмарочоса': 'skyscraper',
  'будинок': 'building, house', "пам'ятає": 'remembers', 'довоєнні': 'pre-war', 'часи': 'times', 'короткострокова': 'short-term', 'оренда': 'rental',
  'витісняє': 'pushes out', 'мешканців': 'residents', 'громадський': 'public', 'простір': 'space', 'належить': 'belongs', 'усім': 'everyone',
  'гамору': 'bustle', 'району': 'district', 'закінчать': '(they) will finish', 'відкриють': '(they) will open', 'проєктуємо': '(we) are designing',
  'площу': 'square', 'майбутнього': 'future', 'скло': 'glass', 'порожній': 'empty', 'сидіти': 'to sit', 'порушують': '(they) break', 'лінію': 'line',
  'ходитимуть': '(they) will walk', 'сидітимуть': '(they) will sit', 'синку': 'young man, sonny', 'разів': 'times', 'вивчив': 'studied (man)',
  'плани': 'plans', 'приходьте': 'come (command)', 'приносьте': 'bring (command)', 'стілець': 'chair', 'надає': 'gives', 'сенсу': 'sense',
  'життю': 'life', 'деякі': 'some', 'запитання': 'questions', 'цінніші': 'more valuable', 'відповіді': 'answers', 'греки': 'Greeks',
  'сперечалися': '(they) argued', 'безсмертна': 'immortal', 'законне': 'legal', 'справедливе': 'just', 'чиста': 'clear, clean', 'легко': 'easy',
  'здалеку': 'from afar', 'потребує': 'needs', 'вчинила': 'acted (woman)', 'інакше': 'differently', 'здався': 'gave up (man)', 'цінуємо': '(we) value',
  "здоров'я": 'health', 'втрачаємо': '(we) lose', 'скороминуще': 'fleeting', 'цінним': 'valuable', 'серця': 'heart', 'дехто': 'some people',
  'кольору': 'colour', 'ніякого': 'none', 'відчути': 'to feel', 'роботі': 'work',
});
})();
