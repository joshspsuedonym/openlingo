// OpenLingo: French course, part 2 (CEFR A2, following the DELF A2 scope). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as fr.js. Straight apostrophes, and a space before ? ! : as in French typography. Never reorder these units.
(() => {
const C = window.OL_COURSES.fr;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>Avoir mal à</h3>
    <p>To say what hurts, use <b>avoir mal à</b> + the body part: <b>J'ai mal à la tête</b> (my head hurts). Remember <b>à + le = au</b> and <b>à + les = aux</b>: <b>mal au ventre</b>, <b>mal aux dents</b>.</p>
    <h3>Body parts take “the”</h3>
    <p>French uses <b>le, la, les</b> with body parts where English uses “my”: <b>Je me lave les mains</b> = I wash my hands. <b>Elle a les yeux bleus</b> = she has blue eyes.</p>
    <h3>Feeling: se sentir</h3>
    <p><b>Je me sens mieux</b> = I feel better. <b>Comment tu te sens ?</b> = How do you feel? <b>J'ai besoin de</b> = I need.</p>`, [
    L('The body', [
      ['tête', 'head'],
      ['main', 'hand'],
      ['jambe', 'leg'],
      ['yeux', 'eyes'],
      ['ventre', 'stomach', 'tummy', 'belly'],
      ['dent', 'tooth'],
      ['dos', 'back'],
    ], [
      ["J'ai mal à la tête.", 'I have a headache.', 'My head hurts.'],
      ["J'ai mal aux jambes.", 'My legs hurt.', 'I have sore legs.'],
      ['Elle a les yeux bleus.', 'She has blue eyes.', 'She has got blue eyes.', 'Her eyes are blue.'],
      ['Tu as mal au ventre ?', 'Does your stomach hurt?', 'Do you have a stomach ache?', 'Does your tummy hurt?', 'Have you got a stomach ache?'],
      ['Je me lave les mains.', 'I am washing my hands.', 'I wash my hands.'],
      ["J'ai mal aux dents.", 'I have a toothache.', 'My teeth hurt.'],
    ]),
    L('At the doctor', [
      ['malade', 'ill', 'sick'],
      ['fièvre', 'fever', 'temperature'],
      ['médicament', 'medicine', 'medication'],
      ['pharmacie', 'pharmacy', 'chemist'],
      ['rhume', 'cold (illness)', 'cold'],
      ['toux', 'cough'],
      ['hôpital', 'hospital'],
    ], [
      ['Je suis malade.', 'I am ill.', 'I am sick.'],
      ["J'ai de la fièvre.", 'I have a fever.', 'I have a temperature.'],
      ["J'ai besoin d'un médecin.", 'I need a doctor.', 'I need to see a doctor.'],
      ["La pharmacie est à côté de l'hôpital.", 'The pharmacy is next to the hospital.', 'The chemist is next to the hospital.', 'The pharmacy is beside the hospital.'],
      ['Prenez ce médicament deux fois par jour.', 'Take this medicine twice a day.', 'Take this medicine two times a day.'],
      ['Elle a un rhume et de la toux.', 'She has a cold and a cough.', 'She has got a cold and a cough.'],
    ]),
    L('Staying healthy', [
      ['sain', 'healthy'],
      ['fruits', 'fruit'],
      ['légumes', 'vegetables'],
      ['faire du sport', 'to exercise (do sport)', 'to exercise', 'to do sport', 'to do sports'],
      ['promenade', 'walk (a stroll)', 'walk', 'stroll'],
      ['se sentir', 'to feel'],
      ['fumer', 'to smoke'],
    ], [
      ['Je mange des fruits et des légumes tous les jours.', 'I eat fruit and vegetables every day.', 'I eat fruits and vegetables every day.', 'Every day I eat fruit and vegetables.'],
      ['Je fais du sport trois fois par semaine.', 'I exercise three times a week.', 'I do sport three times a week.', 'I do sports three times a week.', 'I play sports three times a week.'],
      ['Comment tu te sens ?', 'How do you feel?', 'How are you feeling?'],
      ['Je me sens mieux.', 'I feel better.', 'I am feeling better.'],
      ["Marcher, c'est bon pour la santé.", 'Walking is good for your health.', 'Walking is good for health.', 'Walking is good for you.'],
      ['Je ne fume pas.', 'I do not smoke.', 'I am a non-smoker.'],
    ]),
  ], { title: 'Chez le médecin', lines: [
    ['Médecin', "Bonjour. Qu'est-ce qui ne va pas ?", 'Hello. What is wrong?'],
    ['Nicolas', "J'ai mal à la tête et je tousse.", 'My head hurts and I am coughing.'],
    ['Médecin', 'Vous avez de la fièvre ?', 'Do you have a temperature?'],
    ['Nicolas', 'Oui, depuis hier.', 'Yes, since yesterday.'],
    ['Médecin', "C'est un rhume. Prenez ce médicament deux fois par jour et buvez beaucoup d'eau.", 'It is a cold. Take this medicine twice a day and drink lots of water.'],
    ['Nicolas', 'Merci. Je peux aller au travail demain ?', 'Thank you. Can I go to work tomorrow?'],
    ['Médecin', 'Non, restez chez vous trois jours.', 'No, stay at home for three days.'],
  ], q: [['What does Nicolas have?', ['A cold', 'A broken leg', 'A toothache']], ['How long should he stay at home?', ['Three days', 'One day', 'A week']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Polite wishes: j'aimerais</h3>
    <p>Besides <b>je voudrais</b>, you can say <b>j'aimerais</b> (I would like). Both are the conditional, the polite way to ask: <b>J'aimerais une chambre pour deux nuits.</b></p>
    <h3>To and in places</h3>
    <p><b>à</b> + city (<b>à Lyon</b>), <b>en</b> + feminine country (<b>en France</b>, <b>en Allemagne</b>), <b>au</b> + masculine country (<b>au Canada</b>), <b>aux</b> + plural (<b>aux États-Unis</b>).</p>
    <h3>Floors</h3>
    <p>The ground floor is the <b>rez-de-chaussée</b>, so the <b>premier étage</b> is one floor up. Ordinals add <b>-ième</b>: <b>deuxième, troisième</b>.</p>`, [
    L('At the station', [
      ['quai', 'platform'],
      ['départ', 'departure'],
      ['arrivée', 'arrival'],
      ['retard', 'delay'],
      ['voyageur', 'passenger', 'traveller', 'traveler'],
      ['aller-retour', 'return ticket', 'round-trip ticket', 'return'],
    ], [
      ['Le train part du quai deux.', 'The train leaves from platform two.', 'The train departs from platform two.'],
      ['À quelle heure est le départ ?', 'What time is the departure?', 'When is the departure?', 'What time does it leave?'],
      ["L'arrivée est à cinq heures.", 'The arrival is at five o\'clock.', 'Arrival is at five o\'clock.', 'The arrival is at five.', 'Arrival is at five.'],
      ["L'avion a du retard.", 'The plane is delayed.', 'The plane is late.', 'The flight is delayed.'],
      ["Un aller-retour pour Lyon, s'il vous plaît.", 'A return ticket to Lyon, please.', 'A round-trip ticket to Lyon, please.', 'A return to Lyon, please.'],
      ['Tous les voyageurs descendent.', 'All the passengers are getting off.', 'All passengers are getting off.', 'All the passengers get off.'],
    ]),
    L('At the hotel', [
      ['réception', 'reception', 'front desk'],
      ['nuit', 'night'],
      ['réservation', 'reservation', 'booking'],
      ['ascenseur', 'lift', 'elevator'],
      ['étage', 'floor (storey)', 'floor', 'storey', 'story'],
      ['serviette', 'towel'],
      ['compris', 'included'],
    ], [
      ["J'ai une réservation au nom de Martin.", 'I have a reservation in the name of Martin.', 'I have a reservation under the name Martin.', 'I have a booking under the name Martin.', 'I have a booking in the name of Martin.'],
      ["J'aimerais une chambre pour deux nuits.", 'I would like a room for two nights.', 'I would like to have a room for two nights.', 'I want a room for two nights.'],
      ['La chambre est au troisième étage.', 'The room is on the third floor.'],
      ["L'ascenseur est à côté de la réception.", 'The lift is next to reception.', 'The elevator is next to reception.', 'The lift is next to the reception.', 'The elevator is next to the front desk.'],
      ['Le petit-déjeuner est compris ?', 'Is breakfast included?', 'Is the breakfast included?'],
      ["J'ai besoin d'une autre serviette.", 'I need another towel.', 'I need one more towel.'],
    ]),
    L('Planning a trip', [
      ['voyage', 'trip / journey', 'trip', 'journey'],
      ['visa', 'visa'],
      ['frontière', 'border'],
      ['plan', 'map (of a town)', 'map', 'city map'],
      ['touriste', 'tourist'],
      ['monument', 'monument (sight)', 'monument', 'sight', 'landmark'],
      ['durer', 'to last', 'to take'],
    ], [
      ['Le voyage dure trois heures.', 'The trip takes three hours.', 'The journey takes three hours.', 'The journey lasts three hours.'],
      ["Est-ce que j'ai besoin d'un visa ?", 'Do I need a visa?', 'Will I need a visa?'],
      ['Nous attendons à la frontière.', 'We are waiting at the border.', 'We wait at the border.'],
      ['Tu as un plan de la ville ?', 'Do you have a map of the city?', 'Do you have a city map?', 'Do you have a map of the town?', 'Have you got a map of the town?'],
      ['En été, il y a beaucoup de touristes ici.', 'In summer there are many tourists here.', 'There are many tourists here in summer.', 'In summer there are a lot of tourists here.', 'There are a lot of tourists here in summer.'],
      ['Nous voulons voir les monuments.', 'We want to see the sights.', 'We want to see the monuments.', 'We would like to see the sights.'],
    ]),
  ], { title: 'Une chambre au cinquième', lines: [
    ['Client', "Bonsoir. J'ai une réservation au nom de Dubois.", 'Good evening. I have a reservation in the name of Dubois.'],
    ['Réceptionniste', 'Oui, une chambre pour deux nuits. Elle est au cinquième étage.', 'Yes, a room for two nights. It is on the fifth floor.'],
    ['Client', 'Le petit-déjeuner est compris ?', 'Is breakfast included?'],
    ['Réceptionniste', 'Oui, de sept heures à dix heures.', 'Yes, from seven to ten.'],
    ['Client', "Où est l'ascenseur ?", 'Where is the lift?'],
    ['Réceptionniste', "Je suis désolée, l'ascenseur est en panne.", 'I am sorry, the lift is out of order.'],
    ['Client', "Le cinquième étage ? Alors j'ai aussi besoin d'un dîner !", 'The fifth floor? Then I need dinner too!'],
  ], q: [['How long is the guest staying?', ['Two nights', 'One night', 'A week']], ['What is the problem?', ['The lift is out of order', 'There is no breakfast', 'There is no reservation']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>For how long: depuis</h3>
    <p>French uses the <b>present</b> with <b>depuis</b> for something that started in the past and is still going on: <b>Je travaille ici depuis trois ans</b> = I have been working here for three years.</p>
    <h3>Looking for</h3>
    <p><b>chercher</b> takes no preposition: <b>Je cherche un emploi</b> = I am looking <i>for</i> a job. Likewise <b>attendre</b> (wait <i>for</i>) and <b>écouter</b> (listen <i>to</i>).</p>
    <h3>The passé composé</h3>
    <p>Most verbs use <b>avoir</b> + past participle: <b>j'ai vu</b> (I saw), <b>j'ai envoyé</b> (I sent), <b>j'ai travaillé</b> (I worked).</p>`, [
    L('At work', [
      ['patron', 'boss'],
      ['réunion', 'meeting'],
      ['salaire', 'salary', 'pay', 'wage'],
      ['ordinateur', 'computer'],
      ['entreprise', 'company (firm)', 'company', 'firm', 'business'],
      ['tâche', 'task'],
    ], [
      ['Mon patron est strict.', 'My boss is strict.', 'My manager is strict.'],
      ['La réunion commence à dix heures.', 'The meeting starts at ten.', 'The meeting begins at ten.', 'The meeting starts at ten o\'clock.', 'The meeting begins at ten o\'clock.'],
      ['Je travaille dans une petite entreprise.', 'I work for a small company.', 'I work in a small company.', 'I work at a small company.', 'I work for a small firm.'],
      ["Le salaire n'est pas très élevé.", 'The salary is not very high.', 'The pay is not very high.', 'The salary is not very good.'],
      ['Je travaille sur ordinateur tous les jours.', 'I work on a computer every day.', 'Every day I work on a computer.', 'I work on the computer every day.', 'Every day I work on the computer.'],
      ["J'ai beaucoup de tâches.", 'I have many tasks.', 'I have a lot of tasks.', 'I have lots of tasks.'],
    ]),
    L('Finding a job', [
      ['chercher', 'to look for', 'to search for'],
      ['annonce', 'ad (advert)', 'ad', 'advert', 'advertisement'],
      ['expérience', 'experience'],
      ['entretien', 'job interview', 'interview'],
      ['emploi', 'job', 'employment', 'work'],
      ['au chômage', 'unemployed', 'out of work'],
    ], [
      ['Je cherche un emploi.', 'I am looking for a job.', 'I am looking for work.'],
      ["J'ai vu une annonce sur internet.", 'I saw an ad on the internet.', 'I saw an advert on the internet.', 'I saw an ad online.', 'I saw an advert online.'],
      ["Vous avez de l'expérience ?", 'Do you have experience?', 'Do you have any experience?'],
      ["Demain, j'ai un entretien d'embauche.", 'Tomorrow I have a job interview.', 'I have a job interview tomorrow.'],
      ["J'ai envoyé mon CV.", 'I sent my CV.', 'I have sent my CV.', 'I sent my resume.', 'I have sent my resume.'],
      ['Mon frère est au chômage.', 'My brother is unemployed.', 'My brother is out of work.'],
    ]),
    L('A working day', [
      ['pause', 'break'],
      ['heures supplémentaires', 'overtime'],
      ['retraite', 'retirement', 'pension'],
      ['jour de congé', 'day off'],
      ['client', 'client', 'customer'],
      ['depuis', 'since / for', 'since', 'for'],
    ], [
      ['Je travaille ici depuis trois ans.', 'I have been working here for three years.', 'I have worked here for three years.'],
      ['La pause déjeuner est à midi.', 'The lunch break is at noon.', 'Lunch break is at noon.', 'The lunch break is at midday.'],
      ['Je fais souvent des heures supplémentaires.', 'I often work overtime.', 'I often do overtime.'],
      ['Mon grand-père est à la retraite.', 'My grandfather is retired.', 'My grandpa is retired.'],
      ["Demain, j'ai un jour de congé.", 'Tomorrow I have a day off.', 'I have a day off tomorrow.', 'I have the day off tomorrow.'],
      ['Le client attend dans le bureau.', 'The client is waiting in the office.', 'The customer is waiting in the office.'],
    ]),
  ], { title: "L'entretien", lines: [
    ['Directrice', 'Pourquoi voulez-vous travailler chez nous ?', 'Why do you want to work for us?'],
    ['Hélène', "J'ai vu votre annonce, et j'aime travailler avec les clients.", 'I saw your ad, and I like working with clients.'],
    ['Directrice', "Vous avez de l'expérience ?", 'Do you have experience?'],
    ['Hélène', "Oui, j'ai travaillé trois ans dans une banque.", 'Yes, I worked in a bank for three years.'],
    ['Directrice', 'Bien. Parfois, nous faisons des heures supplémentaires. Ça vous pose un problème ?', 'Good. Sometimes we work overtime. Is that a problem for you?'],
    ['Hélène', 'Pas de problème, si le salaire est bon !', 'No problem, if the salary is good!'],
  ], q: [['Where did Hélène work before?', ['In a bank', 'In a hospital', 'In a restaurant']], ['How long did she work there?', ['Three years', 'One year', 'Ten years']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Must: devoir and il faut</h3>
    <p><b>devoir</b> + infinitive = must, have to: <b>Je dois envoyer un colis.</b> <b>Il faut</b> + infinitive says what is needed in general: <b>Il faut une carte.</b></p>
    <h3>Can: pouvoir</h3>
    <p><b>je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent</b>. Politely: <b>Vous pouvez réparer la voiture ?</b></p>
    <h3>Commands</h3>
    <p>The imperative drops the subject: <b>écris</b> (tu), <b>écrivez</b> (vous). For <b>-er</b> verbs the <b>tu</b> form drops the <b>-s</b>: <b>tu envoies → envoie !</b></p>`, [
    L('At the bank', [
      ['banque', 'bank'],
      ['argent', 'money'],
      ['compte', 'account', 'bank account'],
      ['distributeur', 'cash machine', 'ATM', 'cashpoint'],
      ['carte bancaire', 'bank card', 'card'],
      ['changer', 'to change (money)', 'to change', 'to exchange'],
      ['taux de change', 'exchange rate', 'rate'],
    ], [
      ['Où est le distributeur le plus proche ?', 'Where is the nearest cash machine?', 'Where is the nearest ATM?', 'Where is the nearest cashpoint?'],
      ['Je voudrais ouvrir un compte.', 'I would like to open an account.', 'I would like to open a bank account.', 'I want to open an account.'],
      ["J'ai perdu ma carte bancaire.", 'I lost my bank card.', 'I have lost my bank card.', 'I lost my card.', 'I have lost my card.'],
      ["Où est-ce que je peux changer de l'argent ?", 'Where can I change money?', 'Where can I exchange money?'],
      ["Quel est le taux de change aujourd'hui ?", 'What is the exchange rate today?', 'What is today\'s exchange rate?'],
      ['La banque ferme à cinq heures.', 'The bank closes at five.', 'The bank closes at five o\'clock.'],
    ]),
    L('At the post office', [
      ['poste', 'post office', 'mail', 'post'],
      ['colis', 'parcel', 'package'],
      ['timbre', 'stamp'],
      ['envoyer', 'to send'],
      ['adresse', 'address'],
      ['enveloppe', 'envelope'],
    ], [
      ['Je dois envoyer un colis.', 'I have to send a parcel.', 'I must send a parcel.', 'I need to send a parcel.', 'I have to send a package.', 'I need to send a package.'],
      ["Un timbre pour l'Allemagne, s'il vous plaît.", 'A stamp for Germany, please.', 'One stamp for Germany, please.'],
      ['Quelle est ton adresse ?', 'What is your address?'],
      ['La poste est fermée le dimanche.', 'The post office is closed on Sundays.', 'The post office is closed on Sunday.'],
      ["Écris l'adresse sur l'enveloppe.", 'Write the address on the envelope.', 'Write down the address on the envelope.'],
      ['Le colis arrive dans trois jours.', 'The parcel arrives in three days.', 'The parcel will arrive in three days.', 'The package arrives in three days.', 'The package will arrive in three days.'],
    ]),
    L('Repairs', [
      ['réparer', 'to fix', 'to repair'],
      ['cassé', 'broken'],
      ['en panne', 'out of order (broken down)', 'out of order', 'broken down', 'not working'],
      ['technicien', 'technician', 'repairman'],
      ['téléphone', 'phone', 'telephone'],
      ['coiffeur', 'hairdresser', 'barber'],
      ['garantie', 'warranty', 'guarantee'],
    ], [
      ['Mon téléphone est cassé.', 'My phone is broken.', 'My telephone is broken.', 'My phone does not work.'],
      ['Vous pouvez réparer la voiture ?', 'Can you fix the car?', 'Can you repair the car?'],
      ['Le technicien vient demain.', 'The technician is coming tomorrow.', 'The repairman is coming tomorrow.', 'The technician comes tomorrow.'],
      ["L'ascenseur est en panne.", 'The lift is out of order.', 'The elevator is out of order.', 'The lift is broken.', 'The elevator is broken.'],
      ['Je vais chez le coiffeur.', 'I am going to the hairdresser\'s.', 'I am going to the hairdresser.', 'I am going to the barber\'s.', 'I am going to the barber.'],
      ['Le téléphone a une garantie de deux ans.', 'The phone has a two-year warranty.', 'The phone has a two-year guarantee.', 'The phone has a warranty of two years.'],
    ]),
  ], { title: 'La carte perdue', lines: [
    ['Marc', "Bonjour. J'ai perdu ma carte bancaire.", 'Hello. I have lost my bank card.'],
    ['Employée', "Quand est-ce que vous l'avez perdue ?", 'When did you lose it?'],
    ['Marc', 'Hier, je crois. Elle était dans mon portefeuille.', 'Yesterday, I think. It was in my wallet.'],
    ['Employée', "J'ai bloqué l'ancienne carte. La nouvelle arrive par la poste dans cinq jours.", 'I have blocked the old card. The new one will arrive by post in five days.'],
    ['Marc', 'Cinq jours ? Et comment je paie mon déjeuner ?', 'Five days? And how do I pay for my lunch?'],
    ['Employée', 'Il y a un distributeur ici, mais il faut une carte…', 'There is a cash machine here, but you need a card…'],
  ], q: [['What did Marc lose?', ['His bank card', 'His phone', 'His passport']], ['How will the new card arrive?', ['By post in five days', 'Tomorrow at the bank', 'By email']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Some: du, de la, des</h3>
    <p>For an amount you do not count, French uses <b>du</b> (m.), <b>de la</b> (f.), <b>de l'</b> (before a vowel) or <b>des</b> (pl.): <b>du sel</b>, <b>de la farine</b>, <b>de l'huile</b>, <b>des œufs</b>.</p>
    <h3>Quantities take de</h3>
    <p>After a quantity, use just <b>de</b>: <b>un kilo de tomates</b>, <b>un litre de lait</b>, <b>un peu de sel</b>, <b>beaucoup de sucre</b>.</p>
    <h3>Recipes use the imperative</h3>
    <p>Recipes speak to <b>vous</b>: <b>coupez</b> (cut), <b>ajoutez</b> (add), <b>mélangez</b> (mix), <b>versez</b> (pour), <b>mettez</b> (put).</p>`, [
    L('At the market', [
      ['marché', 'market'],
      ['kilo', 'kilo', 'kilogram'],
      ['tomate', 'tomato'],
      ['pomme de terre', 'potato'],
      ['oignon', 'onion'],
      ['œuf', 'egg'],
      ['litre', 'litre', 'liter'],
    ], [
      ['Le samedi, nous allons au marché.', 'On Saturdays we go to the market.', 'We go to the market on Saturdays.'],
      ["Un kilo de tomates, s'il vous plaît.", 'A kilo of tomatoes, please.', 'One kilo of tomatoes, please.', 'A kilogram of tomatoes, please.'],
      ['Combien coûtent les pommes de terre ?', 'How much are the potatoes?', 'How much do the potatoes cost?'],
      ['Il nous faut dix œufs.', 'We need ten eggs.'],
      ['Achète un litre de lait.', 'Buy a litre of milk.', 'Buy a liter of milk.'],
      ['Ces oignons sont frais.', 'These onions are fresh.'],
    ]),
    L('A recipe', [
      ['recette', 'recipe'],
      ['sel', 'salt'],
      ['sucre', 'sugar'],
      ['huile', 'oil'],
      ['farine', 'flour'],
      ['couper', 'to cut', 'to chop', 'to slice'],
      ['ajouter', 'to add'],
    ], [
      ["C'est la recette de ma grand-mère.", 'It is my grandmother\'s recipe.', 'This is my grandmother\'s recipe.', 'It is my grandma\'s recipe.', 'This is my grandma\'s recipe.'],
      ["Coupez l'oignon.", 'Chop the onion.', 'Cut the onion.', 'Slice the onion.'],
      ['Ajoutez un peu de sel.', 'Add a little salt.', 'Add some salt.', 'Add a bit of salt.'],
      ['Je bois mon café sans sucre.', 'I drink my coffee without sugar.', 'I drink coffee without sugar.', 'I take my coffee without sugar.'],
      ['Mélangez la farine et les œufs.', 'Mix the flour and the eggs.', 'Mix the flour and eggs.', 'Mix flour and eggs.'],
      ["Versez l'huile dans la casserole.", 'Pour the oil into the pan.', 'Pour the oil into the pot.', 'Pour oil into the pan.', 'Pour the oil into the saucepan.'],
    ]),
    L('In the kitchen', [
      ['assiette', 'plate'],
      ['couteau', 'knife'],
      ['fourchette', 'fork'],
      ['cuillère', 'spoon'],
      ['verre', 'glass'],
      ['four', 'oven'],
      ['casserole', 'saucepan', 'pan', 'pot'],
    ], [
      ['Mets les assiettes sur la table.', 'Put the plates on the table.', 'Set the plates on the table.'],
      ["J'ai besoin d'un couteau et d'une fourchette.", 'I need a knife and a fork.', 'I need a knife and fork.'],
      ['Je peux avoir un autre verre ?', 'Can I have another glass?', 'Could I have another glass?', 'May I have another glass?'],
      ['Le gâteau est dans le four.', 'The cake is in the oven.'],
      ['On mange la soupe avec une cuillère.', 'You eat soup with a spoon.', 'We eat soup with a spoon.', 'People eat soup with a spoon.', 'One eats soup with a spoon.'],
      ['Attention, la casserole est chaude !', 'Careful, the pan is hot!', 'Careful, the saucepan is hot!', 'Careful, the pot is hot!', 'Be careful, the pan is hot!'],
    ]),
  ], { title: 'La tarte de mamie', lines: [
    ['Léa', 'Mamie, comment tu fais ta tarte aux pommes ?', 'Grandma, how do you make your apple tart?'],
    ['Mamie', "Il faut de la farine, du beurre, du sucre et quatre pommes.", 'You need flour, butter, sugar and four apples.'],
    ['Léa', 'Combien de sucre ?', 'How much sugar?'],
    ['Mamie', 'Cent grammes. Coupe les pommes et mets-les sur la pâte.', 'A hundred grams. Cut the apples and put them on the pastry.'],
    ['Léa', 'Et elle reste combien de temps dans le four ?', 'And how long does it stay in the oven?'],
    ['Mamie', "Quarante minutes. Et n'ouvre pas le four !", 'Forty minutes. And do not open the oven!'],
  ], q: [['How many apples are in the tart?', ['Four', 'Two', 'Ten']], ['How long does it bake?', ['Forty minutes', 'Ten minutes', 'Two hours']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Giving your opinion</h3>
    <p><b>Je pense que</b> / <b>je trouve que</b> + a full sentence: <b>Je pense que c'est une bonne idée.</b> Agreeing: <b>Je suis d'accord</b>; disagreeing: <b>Je ne suis pas d'accord</b>.</p>
    <h3>Liking: plaire</h3>
    <p><b>Ça me plaît</b> = I like it (literally “it pleases me”). The thing liked is the subject: <b>Cette ville me plaît.</b> <b>Avoir raison</b> = to be right.</p>
    <h3>Because, if, even if</h3>
    <p><b>parce que</b> = because, <b>si</b> = if (<b>s'il</b> before <b>il</b>), <b>même si</b> = even if, <b>donc</b> = so. After <b>si</b>, use the present, then the future: <b>S'il pleut, nous irons au cinéma.</b></p>`, [
    L('Emotions', [
      ['triste', 'sad'],
      ['fâché', 'angry', 'mad', 'cross'],
      ['fatigué', 'tired'],
      ['stressé', 'stressed', 'nervous'],
      ['inquiet', 'worried'],
      ['ennuyeux', 'boring'],
      ['surpris', 'surprised'],
    ], [
      ['Pourquoi tu es triste ?', 'Why are you sad?', 'How come you are sad?'],
      ['Je suis fatiguée après le travail.', 'I am tired after work.', 'After work I am tired.', '~Je suis fatigué après le travail.'],
      ['Il est fâché contre moi.', 'He is angry with me.', 'He is mad at me.', 'He is angry at me.', 'He is cross with me.'],
      ["Je suis un peu stressé avant l'examen.", 'I am a little stressed before the exam.', 'I am a bit stressed before the exam.', 'I am a little nervous before the exam.', 'I am a bit nervous before the exam.', "~Je suis un peu stressée avant l'examen."],
      ['Les enfants sont très contents.', 'The children are very happy.', 'The kids are very happy.', 'The children are very pleased.'],
      ['Ce film est ennuyeux.', 'This film is boring.', 'This movie is boring.'],
    ]),
    L('Opinions', [
      ['penser', 'to think'],
      ["d'accord", 'agreed (OK)', 'agreed', 'OK', 'okay', 'agree'],
      ['plaire', 'to please (to be liked)', 'to please', 'to like'],
      ['avis', 'opinion', 'view'],
      ['idée', 'idea'],
      ['peut-être', 'maybe', 'perhaps'],
      ['raison', 'reason / right', 'reason', 'right'],
    ], [
      ["Je pense que c'est une bonne idée.", 'I think that it is a good idea.', 'I think it is a good idea.', 'I think that is a good idea.'],
      ["Je suis d'accord avec toi.", 'I agree with you.', 'I am in agreement with you.'],
      ["Je ne suis pas d'accord.", 'I do not agree.', 'I disagree.'],
      ['Cette ville me plaît.', 'I like this city.', 'I like this town.'],
      ['Quel est ton avis ?', 'What is your opinion?', 'What is your view?', 'What do you think?'],
      ['Tu as peut-être raison.', 'Maybe you are right.', 'Perhaps you are right.', 'You may be right.', 'You might be right.'],
    ]),
    L('Reasons', [
      ['pourquoi', 'why'],
      ['parce que', 'because'],
      ['si', 'if'],
      ['même si', 'even if', 'even though'],
      ['donc', 'so (therefore)', 'so', 'therefore'],
      ['comme', 'as / since (like)', 'as', 'since', 'like'],
    ], [
      ['Pourquoi tu apprends le français ?', 'Why are you learning French?', 'Why do you learn French?', 'Why are you studying French?', 'Why do you study French?'],
      ["J'apprends le français parce que j'aime Paris.", 'I am learning French because I love Paris.', 'I learn French because I love Paris.', 'I am learning French because I like Paris.', 'I learn French because I like Paris.'],
      ['Je reste à la maison parce que je suis malade.', 'I am staying at home because I am ill.', 'I am staying home because I am sick.', 'I am staying at home because I am sick.', 'I am staying home because I am ill.'],
      ["S'il pleut, nous irons au cinéma.", 'If it rains, we will go to the cinema.', 'If it rains, we will go to the movies.'],
      ["Même s'il fait froid, je vais me promener.", 'Even if it is cold, I am going for a walk.', 'Even though it is cold, I am going for a walk.', 'Although it is cold, I am going for a walk.', 'Even if it is cold, I will go for a walk.'],
      ['Il est tard, donc je rentre.', 'It is late, so I am going home.', 'It is late, so I am going back home.', 'It is late, so I go home.'],
    ]),
  ], { title: 'Un film ennuyeux', lines: [
    ['Camille', "Alors, tu as aimé le film ?", 'So, did you like the film?'],
    ['Thomas', 'Franchement, je pense que c\'était ennuyeux.', 'Honestly, I think it was boring.'],
    ['Camille', "Je ne suis pas d'accord ! Moi, je l'ai trouvé très intéressant.", 'I do not agree! I found it very interesting.'],
    ['Thomas', "Peut-être, mais j'étais fatigué après le travail.", 'Maybe, but I was tired after work.'],
    ['Camille', "C'est pour ça que tu as dormi au cinéma !", 'That is why you slept in the cinema!'],
    ['Thomas', 'Je ne dormais pas, je réfléchissais…', 'I was not sleeping, I was thinking…'],
  ], q: [['What does Thomas think of the film?', ['It was boring', 'It was interesting', 'It was too short']], ['Why was Thomas tired?', ['He had worked all day', 'He was ill', 'He had run a race']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>More, less, as … as</h3>
    <p><b>plus</b> + adjective + <b>que</b> (more … than), <b>moins … que</b> (less … than), <b>aussi … que</b> (as … as): <b>Paris est plus grand que Lyon.</b> The adjective still agrees: <b>Ma sœur est plus jeune.</b></p>
    <h3>Better and worse</h3>
    <p><b>bon → meilleur</b> (better, an adjective), <b>bien → mieux</b> (better, an adverb: <b>je me sens mieux</b>), <b>mauvais → pire</b> or <b>plus mauvais</b> (worse).</p>
    <h3>The most</h3>
    <p><b>le / la / les plus</b> + adjective: <b>la plus grande ville</b>, <b>le meilleur restaurant</b>. “In” after a superlative is <b>de</b>: <b>de la ville</b>, <b>de France</b>.</p>`, [
    L('More and less', [
      ['plus', 'more'],
      ['moins', 'less'],
      ['que', 'than / that', 'than', 'that'],
      ['meilleur', 'better'],
      ['mieux', 'better (adverb)', 'better'],
      ['pire', 'worse'],
    ], [
      ['Paris est plus grand que Lyon.', 'Paris is bigger than Lyon.', 'Paris is larger than Lyon.'],
      ['Mon frère est plus âgé que moi.', 'My brother is older than me.', 'My brother is older than I am.'],
      ['Ce café est meilleur.', 'This coffee is better.'],
      ["Aujourd'hui, le temps est pire qu'hier.", 'Today the weather is worse than yesterday.', 'The weather is worse today than yesterday.'],
      ['Ma sœur est plus jeune.', 'My sister is younger.'],
      ['Cet appartement est plus petit, mais moins cher.', 'This apartment is smaller, but cheaper.', 'This flat is smaller, but cheaper.', 'This apartment is smaller but cheaper.', 'This flat is smaller but cheaper.', 'This apartment is smaller, but less expensive.'],
    ]),
    L('The best', [
      ['intéressant', 'interesting'],
      ['mauvais', 'bad'],
      ['rapide', 'fast', 'quick'],
      ['lent', 'slow'],
      ['saison', 'season'],
    ], [
      ["C'est le meilleur restaurant de la ville.", 'This is the best restaurant in town.', 'It is the best restaurant in town.', 'This is the best restaurant in the city.', 'It is the best restaurant in the city.'],
      ['Quelle est la plus grande ville de France ?', 'What is the biggest city in France?', 'Which is the biggest city in France?', 'What is the largest city in France?', 'Which is the largest city in France?'],
      ['Le printemps est la plus belle saison.', 'Spring is the most beautiful season.', 'Spring is the nicest season.', 'Spring is the loveliest season.'],
      ['Le train est plus rapide que le bus.', 'The train is faster than the bus.', 'Trains are faster than buses.', 'The train is quicker than the bus.'],
      ["Internet est très lent aujourd'hui.", 'The internet is very slow today.', 'Internet is very slow today.'],
      ['Ce livre est plus intéressant.', 'This book is more interesting.'],
    ]),
    L('Describing places', [
      ['calme', 'quiet / calm', 'quiet', 'calm', 'peaceful'],
      ['bruyant', 'noisy', 'loud'],
      ['propre', 'clean'],
      ['sale', 'dirty'],
      ['moderne', 'modern'],
      ['centre-ville', 'city centre', 'city center', 'town centre', 'downtown', 'centre', 'center'],
      ['quartier', 'neighbourhood', 'neighborhood', 'district', 'area'],
    ], [
      ['La campagne est plus calme que la ville.', 'The countryside is quieter than the city.', 'The countryside is calmer than the city.', 'The countryside is more peaceful than the city.'],
      ['Le centre-ville est bruyant la nuit.', 'The city centre is noisy at night.', 'The city center is noisy at night.', 'The town centre is noisy at night.', 'Downtown is noisy at night.'],
      ['Les rues sont propres.', 'The streets are clean.'],
      ['La rivière est sale.', 'The river is dirty.'],
      ['Ce quartier est moderne.', 'This neighbourhood is modern.', 'This neighborhood is modern.', 'This district is modern.', 'This area is modern.'],
      ['Nous habitons près du centre-ville.', 'We live near the city centre.', 'We live near the city center.', 'We live near the town centre.', 'We live near downtown.', 'We live close to the city centre.', 'We live close to the city center.'],
    ]),
  ], { title: 'Paris ou Lyon ?', lines: [
    ['Sarah', 'Où est-ce qu\'il vaut mieux habiter : à Paris ou à Lyon ?', 'Where is it better to live: in Paris or in Lyon?'],
    ['Victor', 'Paris est plus grand, et il y a plus de travail.', 'Paris is bigger, and there is more work.'],
    ['Sarah', 'Mais Lyon est plus calme et moins cher.', 'But Lyon is quieter and cheaper.'],
    ['Victor', 'C\'est vrai. Et on y mange mieux, paraît-il.', 'True. And they say the food is better there.'],
    ['Sarah', "Alors Lyon, c'est le meilleur choix !", 'Then Lyon is the best choice!'],
    ['Victor', 'Sauf si tu aimes les nuits bruyantes…', 'Unless you like noisy nights…'],
  ], q: [['What is Paris better for?', ['Work', 'Peace and quiet', 'Cheap flats']], ['What does Sarah choose?', ['Lyon', 'Paris', 'A village']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>We must: il faut</h3>
    <p><b>Il faut</b> + infinitive gives a general rule or need: <b>Il faut protéger la nature</b> = we must protect nature. It never changes for the person.</p>
    <h3>Don’t: ne … pas</h3>
    <p>A negative command wraps the verb: <b>Ne jette pas tes déchets !</b> = Don’t throw your rubbish! <b>N'ouvre pas !</b> = Don’t open it!</p>
    <h3>Plurals in -aux</h3>
    <p>Most nouns ending in <b>-al</b> make their plural in <b>-aux</b>: <b>un cheval → des chevaux</b>, <b>un animal → des animaux</b>, <b>un journal → des journaux</b>.</p>`, [
    L('Animals', [
      ['chien', 'dog'],
      ['chat', 'cat'],
      ['cheval', 'horse'],
      ['vache', 'cow'],
      ['oiseau', 'bird'],
      ['animal', 'animal'],
      ['mouton', 'sheep'],
    ], [
      ['Nous avons un chien et deux chats.', 'We have a dog and two cats.', 'We have got a dog and two cats.'],
      ['Mon grand-père a des chevaux et des vaches.', 'My grandfather has horses and cows.', 'My grandpa has horses and cows.'],
      ['Les oiseaux chantent le matin.', 'The birds sing in the morning.', 'Birds sing in the morning.', 'The birds are singing in the morning.'],
      ['Quel est ton animal préféré ?', 'What is your favourite animal?', 'What is your favorite animal?', 'Which is your favourite animal?', 'Which is your favorite animal?'],
      ['Les moutons sont sur la colline.', 'The sheep are on the hill.'],
      ['Le chien dort devant la maison.', 'The dog is sleeping in front of the house.', 'The dog sleeps in front of the house.'],
    ]),
    L('Landscapes', [
      ['forêt', 'forest', 'woods'],
      ['rivière', 'river'],
      ['lac', 'lake'],
      ['campagne', 'countryside', 'country'],
      ['champ', 'field'],
      ['colline', 'hill'],
      ['arbre', 'tree'],
    ], [
      ['Nous nous promenons dans la forêt.', 'We are walking in the forest.', 'We walk in the forest.', 'We are walking in the woods.', 'We walk in the woods.', 'We take a walk in the forest.'],
      ['La Loire est un long fleuve.', 'The Loire is a long river.'],
      ['Nous nous baignons dans le lac.', 'We swim in the lake.', 'We are swimming in the lake.', 'We bathe in the lake.'],
      ['Ma grand-mère habite à la campagne.', 'My grandmother lives in the countryside.', 'My grandma lives in the countryside.', 'My grandmother lives in the country.', 'My grandma lives in the country.'],
      ['Derrière la maison, il y a un grand champ.', 'Behind the house there is a big field.', 'There is a big field behind the house.', 'Behind the house is a big field.', 'Behind the house there is a large field.'],
      ['Cet arbre est très vieux.', 'This tree is very old.', 'This tree is really old.'],
    ]),
    L('The environment', [
      ['nature', 'nature'],
      ['air', 'air'],
      ['déchets', 'rubbish (waste)', 'rubbish', 'waste', 'trash', 'garbage', 'litter'],
      ['recycler', 'to recycle'],
      ['pollution', 'pollution'],
      ['protéger', 'to protect'],
      ['climat', 'climate'],
    ], [
      ['Il faut protéger la nature.', 'We must protect nature.', 'We have to protect nature.', 'We need to protect nature.', 'We should protect nature.'],
      ["L'air en ville n'est pas propre.", 'The air in the city is not clean.', 'The air in town is not clean.'],
      ['Ne jette pas tes déchets par terre.', 'Do not throw your rubbish on the ground.', 'Do not throw your trash on the ground.', 'Do not throw your litter on the ground.', 'Do not drop your rubbish on the ground.', 'Do not throw your garbage on the ground.'],
      ['Nous recyclons le papier et le verre.', 'We recycle paper and glass.', 'We are recycling paper and glass.'],
      ['La pollution est un grand problème.', 'Pollution is a big problem.', 'Pollution is a major problem.', 'Pollution is a large problem.'],
      ['Le climat change.', 'The climate is changing.'],
    ]),
  ], { title: 'Un week-end à la campagne', lines: [
    ['Pierre', 'Ce week-end, on va chez mamie à la campagne.', 'This weekend we are going to grandma\'s in the countryside.'],
    ['Julie', 'Super ! Elle a encore des vaches ?', 'Great! Does she still have cows?'],
    ['Pierre', 'Elle a deux vaches, un cheval et beaucoup de chats.', 'She has two cows, a horse and lots of cats.'],
    ['Julie', "On peut se promener dans la forêt jusqu'au lac.", 'We can walk through the forest to the lake.'],
    ['Pierre', "Oui, l'air est beaucoup plus propre qu'en ville.", 'Yes, the air is much cleaner than in the city.'],
    ['Julie', "Pourvu qu'il ne pleuve pas !", 'As long as it does not rain!'],
  ], q: [['Where are they going?', ['To grandma\'s in the countryside', 'To the sea', 'To a hotel in the city']], ['What does grandma have?', ['Two cows, a horse and cats', 'Only a dog', 'Sheep and birds']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>Me, you, him: object pronouns</h3>
    <p>Short pronouns go before the verb: <b>Je t'ai envoyé un message</b> (I sent you a message), <b>Je lui écris</b> (I am writing to him / her). In a positive command they go after, with a hyphen: <b>Appelle-moi !</b> <b>Envoie-moi un e-mail !</b></p>
    <h3>There isn’t any</h3>
    <p>After a negative, <b>du, de la, des</b> become <b>de</b> (or <b>d'</b>): <b>Il n'y a pas d'internet</b>, <b>Je n'ai plus de batterie</b> (I have no battery left).</p>
    <h3>Ne … plus</h3>
    <p><b>ne … plus</b> = no longer, not any more: <b>Je ne fume plus.</b></p>`, [
    L('The phone', [
      ['appeler', 'to call', 'to phone', 'to ring'],
      ['message', 'message', 'text'],
      ['numéro', 'number'],
      ['portable', 'mobile phone', 'mobile', 'cell phone', 'phone'],
      ['chargeur', 'charger'],
      ['batterie', 'battery'],
    ], [
      ['Appelle-moi ce soir.', 'Call me tonight.', 'Call me this evening.', 'Phone me tonight.', 'Ring me tonight.'],
      ["Je t'ai envoyé un message.", 'I sent you a message.', 'I sent you a text.', 'I have sent you a message.', 'I have sent you a text.'],
      ['Quel est ton numéro de téléphone ?', 'What is your phone number?', 'What is your telephone number?'],
      ["Je n'ai plus de batterie.", 'My battery is dead.', 'I have no battery left.', 'My battery is flat.', 'I am out of battery.'],
      ['Tu as un chargeur ?', 'Do you have a charger?', 'Have you got a charger?'],
      ["J'ai perdu mon portable.", 'I lost my phone.', 'I have lost my phone.', 'I lost my mobile.', 'I lost my mobile phone.', 'I lost my cell phone.'],
    ]),
    L('The internet', [
      ['internet', 'internet'],
      ['mot de passe', 'password'],
      ['e-mail', 'email', 'e-mail'],
      ['site', 'website', 'site'],
      ['application', 'app', 'application'],
      ['télécharger', 'to download'],
    ], [
      ['Quel est le mot de passe du wifi ?', 'What is the wifi password?', 'What is the password for the wifi?', 'What is the Wi-Fi password?'],
      ['Envoie-moi un e-mail.', 'Send me an email.', 'Send me an e-mail.'],
      ["J'achète les billets sur le site.", 'I buy the tickets on the website.', 'I buy tickets on the website.', 'I buy tickets through the website.', 'I buy the tickets on the site.'],
      ['Télécharge cette application.', 'Download this app.', 'Download this application.'],
      ["Il n'y a pas d'internet ici.", 'There is no internet here.', 'There is no internet connection here.', 'There is not any internet here.'],
      ["J'ai oublié mon mot de passe.", 'I forgot my password.', 'I have forgotten my password.'],
    ]),
    L('The news', [
      ['informations', 'news'],
      ['journal', 'newspaper'],
      ['télévision', 'television', 'TV'],
      ['article', 'article'],
      ['émission', 'programme (show)', 'programme', 'program', 'show'],
      ['journaliste', 'journalist', 'reporter'],
    ], [
      ['Je regarde les informations tous les soirs.', 'I watch the news every evening.', 'I watch the news every night.'],
      ['Mon père lit le journal au petit-déjeuner.', 'My father reads the newspaper at breakfast.', 'My dad reads the newspaper at breakfast.', 'My father reads the paper at breakfast.'],
      ["Qu'est-ce qu'il y a à la télévision ce soir ?", 'What is on television tonight?', 'What is on TV tonight?', 'What is on television this evening?', 'What is on TV this evening?'],
      ["J'ai lu un article intéressant.", 'I read an interesting article.', 'I have read an interesting article.'],
      ['Cette émission est drôle.', 'This programme is funny.', 'This program is funny.', 'This show is funny.'],
      ['Sa sœur est journaliste.', 'His sister is a journalist.', 'Her sister is a journalist.', 'His sister is a reporter.', 'Her sister is a reporter.'],
    ]),
  ], { title: 'Pas d\'internet', lines: [
    ['Léna', "Papa, il n'y a plus d'internet !", 'Dad, the internet is gone!'],
    ['Papa', 'Je sais. Le technicien vient demain.', 'I know. The technician is coming tomorrow.'],
    ['Léna', "Demain ? Et qu'est-ce que je fais ce soir ?", 'Tomorrow? And what do I do tonight?'],
    ['Papa', 'Tu peux lire le journal. Ou un livre.', 'You can read the newspaper. Or a book.'],
    ['Léna', "Le journal ? C'est internet sur du papier !", 'The newspaper? That is the internet on paper!'],
    ['Papa', "Exactement. Et il n'a jamais besoin de chargeur.", 'Exactly. And it never needs a charger.'],
  ], q: [['What is the problem?', ['There is no internet', 'The phone is lost', 'The TV is broken']], ['When is the technician coming?', ['Tomorrow', 'Tonight', 'Next week']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Two past tenses</h3>
    <p>The <b>imparfait</b> describes how things were and what used to happen: <b>j'étais</b>, <b>j'avais</b>, <b>j'habitais</b>, <b>je fumais</b>. The <b>passé composé</b> tells single events: <b>j'ai grandi</b>, <b>nous avons déménagé</b>, <b>elle s'est mariée</b>.</p>
    <h3>Ago: il y a</h3>
    <p><b>il y a</b> + time = ago: <b>il y a dix ans</b> = ten years ago. <b>Avant</b> = before, in the past; <b>maintenant</b> = now.</p>
    <h3>Born</h3>
    <p><b>naître</b> uses <b>être</b>: <b>je suis né</b> (a man), <b>je suis née</b> (a woman). <b>Se marier</b> too: <b>elle s'est mariée</b>.</p>`, [
    L('Childhood', [
      ['enfance', 'childhood'],
      ['naître', 'to be born'],
      ['grandir', 'to grow up'],
      ['école', 'school'],
      ['jouet', 'toy'],
      ['se souvenir', 'to remember'],
    ], [
      ['Je suis né à Marseille.', 'I was born in Marseille.', 'I was born in Marseilles.', '~Je suis née à Marseille.'],
      ["J'ai grandi à la campagne.", 'I grew up in the countryside.', 'I grew up in the country.'],
      ["Quand j'étais petit, j'adorais le football.", 'When I was little, I loved football.', 'When I was small, I loved football.', 'When I was a child, I loved football.', 'When I was little, I loved soccer.', "~Quand j'étais petite, j'adorais le football."],
      ['Tu te souviens de notre école ?', 'Do you remember our school?', 'Do you recall our school?'],
      ["J'avais beaucoup de jouets.", 'I had a lot of toys.', 'I had many toys.', 'I had lots of toys.', 'I used to have a lot of toys.'],
      ["J'ai eu une enfance heureuse.", 'I had a happy childhood.', 'My childhood was happy.'],
    ]),
    L('Big events', [
      ['mariage', 'wedding (marriage)', 'wedding', 'marriage'],
      ['se marier', 'to get married', 'to marry'],
      ['déménager', 'to move (house)', 'to move'],
      ['diplôme', 'degree (diploma)', 'degree', 'diploma'],
      ['anniversaire', 'birthday'],
      ['naissance', 'birth'],
    ], [
      ["Elle s'est mariée l'année dernière.", 'She got married last year.', 'She married last year.', 'Last year she got married.'],
      ['Il a épousé Anne.', 'He married Anne.', 'He got married to Anne.'],
      ['Le mariage a eu lieu en juin.', 'The wedding took place in June.', 'The wedding was in June.'],
      ['Nous avons déménagé à Lyon.', 'We moved to Lyon.', 'We have moved to Lyon.'],
      ["Il a eu son diplôme l'été dernier.", 'He got his degree last summer.', 'He graduated last summer.', 'He got his diploma last summer.'],
      ["Demain, c'est mon anniversaire.", 'Tomorrow is my birthday.', 'It is my birthday tomorrow.'],
    ]),
    L('Then and now', [
      ['avant', 'before (in the past)', 'before', 'in the past', 'used to'],
      ['maintenant', 'now'],
      ['vie', 'life'],
      ['souvenir', 'memory'],
      ['passé', 'the past', 'past'],
      ['il y a', 'ago (there is)', 'ago', 'there is', 'there are'],
    ], [
      ['Avant, je fumais, mais maintenant je ne fume plus.', 'I used to smoke, but now I do not smoke any more.', 'I used to smoke, but now I do not smoke anymore.', 'I used to smoke, but I do not any more.', 'I used to smoke, but not any more.', 'I used to smoke, but now I do not.'],
      ['La ville a beaucoup changé.', 'The city has changed a lot.', 'The town has changed a lot.', 'The city changed a lot.'],
      ['La vie était plus difficile.', 'Life was harder.', 'Life was more difficult.'],
      ["C'est un beau souvenir.", 'It is a beautiful memory.', 'That is a beautiful memory.', 'It is a nice memory.', 'That is a nice memory.'],
      ["Il y a dix ans, j'habitais en Allemagne.", 'Ten years ago I lived in Germany.', 'I lived in Germany ten years ago.'],
      ['Je ne pense pas souvent au passé.', 'I do not often think about the past.', 'I do not think about the past often.', 'I rarely think about the past.'],
    ]),
  ], { title: 'Une vieille photo', lines: [
    ['Petite-fille', "Papi, c'est qui sur la photo ?", 'Grandpa, who is in the photo?'],
    ['Papi', "C'est moi. J'avais dix ans.", 'It is me. I was ten years old.'],
    ['Petite-fille', 'Tu as grandi où ?', 'Where did you grow up?'],
    ['Papi', "À la campagne, près de Limoges. On n'avait ni télévision ni téléphone.", 'In the countryside, near Limoges. We had no television and no phone.'],
    ['Petite-fille', 'Et qu\'est-ce que vous faisiez le soir ?', 'And what did you do in the evening?'],
    ['Papi', "On parlait, on chantait, on écoutait la radio. La vie était plus difficile, mais belle.", 'We talked, sang and listened to the radio. Life was harder, but beautiful.'],
  ], q: [['Where did grandpa grow up?', ['In the countryside near Limoges', 'In Paris', 'In Germany']], ['What did they not have?', ['Television and a phone', 'A radio', 'A house']]] }),
);

Object.assign(C.gloss, {
  "ajoutez": "add (command)",
  "allemagne": "Germany",
  "anne": "Anne (name)",
  "appelle-moi": "call me",
  "apprends": "(I / you) learn",
  "après": "after",
  "arrive": "arrives",
  "as": "(you) have",
  "assiettes": "plates",
  "attend": "is waiting / waits",
  "attendons": "(we) wait",
  "attention": "careful / watch out",
  "autre": "other / another",
  "aux": "to the / at the (plural) — mal aux … = sore …",
  "avec": "with",
  "baignons": "(we) bathe — nous nous baignons = we swim",
  "bancaire": "bank (adjective)",
  "besoin": "need — avoir besoin de = to need",
  "billets": "tickets",
  "bleus": "blue (plural)",
  "ce": "this / that (m.); it",
  "cet": "this (m., before a vowel)",
  "change": "changes / is changing",
  "changé": "changed",
  "chantent": "(they) sing",
  "chats": "cats",
  "chaude": "hot (f.)",
  "chevaux": "horses",
  "chômage": "unemployment — au chômage = unemployed",
  "cinéma": "cinema",
  "congé": "leave — jour de congé = day off",
  "contre": "against — fâché contre = angry with",
  "coupez": "cut / chop (command)",
  "coûtent": "(they) cost",
  "cv": "CV / résumé",
  "côté": "side — à côté de = next to",
  "d'embauche": "hiring — entretien d'embauche = job interview",
  "d'internet": "(any) internet",
  "d'un": "of a / a (m.)",
  "d'une": "of a / a (f.)",
  "dents": "teeth",
  "derrière": "behind",
  "descendent": "(they) get off / go down",
  "devant": "in front of",
  "difficile": "difficult / hard",
  "dois": "(I) must / have to",
  "dort": "sleeps / is sleeping",
  "drôle": "funny",
  "dure": "lasts / takes",
  "déménagé": "moved (house)",
  "envoie-moi": "send me",
  "envoyé": "sent",
  "est-ce": "is it — est-ce que = (question)",
  "eu": "had — avoir eu lieu = took place",
  "fatiguée": "tired (f.)",
  "faut": "is necessary — il faut = you must / we need",
  "ferme": "closes",
  "fermée": "closed (f.)",
  "fleuve": "(large) river",
  "fois": "time(s)",
  "frais": "fresh",
  "france": "France",
  "fumais": "(I) used to smoke",
  "fume": "(I) smoke",
  "grand-père": "grandfather",
  "grandi": "grown up — j'ai grandi = I grew up",
  "gâteau": "cake",
  "habite": "lives",
  "habitons": "(we) live",
  "heureuse": "happy (f.)",
  "irons": "(we) will go",
  "j'achète": "I buy",
  "j'adorais": "I loved / used to love",
  "j'aimerais": "I would like",
  "j'avais": "I had / used to have",
  "j'habitais": "I lived / used to live",
  "j'étais": "I was",
  "jambes": "legs",
  "jette": "throw (command)",
  "jouets": "toys",
  "jour": "day",
  "juin": "June",
  "l'adresse": "the address",
  "l'air": "the air",
  "l'allemagne": "Germany",
  "l'argent": "(some) money",
  "l'arrivée": "the arrival",
  "l'ascenseur": "the lift",
  "l'enveloppe": "the envelope",
  "l'examen": "the exam",
  "l'expérience": "(some) experience",
  "l'huile": "the oil",
  "l'hôpital": "the hospital",
  "l'oignon": "the onion",
  "l'été": "the summer",
  "lave": "(I) wash — je me lave = I wash (myself)",
  "lieu": "place — avoir lieu = to take place",
  "loire": "the Loire (a river)",
  "long": "long",
  "lu": "read (past participle)",
  "mains": "hands",
  "mais": "but",
  "mal": "pain / badly — avoir mal à = to hurt",
  "marcher": "to walk",
  "mariée": "married (f.)",
  "marseille": "Marseille",
  "martin": "Martin (a surname)",
  "mets": "put (command)",
  "monuments": "monuments / sights",
  "mot": "word — mot de passe = password",
  "moutons": "sheep (plural)",
  "mélangez": "mix (command)",
  "même": "even / same",
  "n'ai": "(I) have not — je n'ai plus de = I have no more",
  "n'est": "is not",
  "n'y": "not there — il n'y a pas = there is no",
  "notre": "our",
  "nuits": "nights",
  "né": "born (m.)",
  "oignons": "onions",
  "oiseaux": "birds",
  "oublié": "forgotten",
  "ouvrir": "to open",
  "panne": "breakdown — en panne = out of order",
  "papier": "paper",
  "parce": "parce que = because",
  "passe": "pass — mot de passe = password",
  "pense": "(I) think",
  "perdu": "lost",
  "pour": "for / to",
  "pouvez": "(you) can",
  "prenez": "take (command)",
  "problème": "problem",
  "proche": "near / close — le plus proche = the nearest",
  "promener": "to walk — se promener = go for a walk",
  "promenons": "(we) walk — nous nous promenons",
  "propres": "clean (plural)",
  "préféré": "favourite",
  "qu'hier": "than yesterday",
  "qu'il": "that it / that he — qu'est-ce qu'il y a = what is there",
  "quand": "when",
  "recyclons": "(we) recycle",
  "reste": "(I) stay",
  "rues": "streets",
  "s'est": "has (reflexive) — elle s'est mariée = she got married",
  "sa": "his / her (f.)",
  "sans": "without",
  "santé": "health",
  "sens": "(I / you) feel — je me sens = I feel",
  "soirs": "evenings",
  "son": "his / her (m.)",
  "souviens": "(you) remember — tu te souviens",
  "strict": "strict",
  "supplémentaires": "extra — heures supplémentaires = overtime",
  "t'ai": "(I) have … you — je t'ai envoyé = I sent you",
  "taux": "rate",
  "te": "yourself / you",
  "terre": "earth / ground — pomme de terre = potato; par terre = on the ground",
  "tes": "your (plural)",
  "tomates": "tomatoes",
  "touristes": "tourists",
  "troisième": "third",
  "tâches": "tasks",
  "télécharge": "download (command)",
  "vaches": "cows",
  "versez": "pour (command)",
  "vient": "is coming / comes",
  "voulons": "(we) want",
  "voyageurs": "passengers",
  "wifi": "wifi",
  "âgé": "old — plus âgé = older",
  "écris": "write (command)",
  "élevé": "high",
  "épousé": "married (someone)",
  "était": "was",
  "œufs": "eggs",
});

C.sources.push('France Éducation International: DELF A2 scope');
})();
