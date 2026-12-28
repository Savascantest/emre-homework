(() => {
  const p = window.LESSON_PACKS.find(x => x.id === '2026-12-25');
  if (!p) return;
  // Keep the earlier packs intact. Each distractor is deliberately incompatible with the sentence.
  const distractors = [
    ['will calls','will calling','will to call'],['will sends','will sending','will to send'],['will brings','will bringing','will to bring'],
    ['is going cook','going to cooks','is going to cooks'],['is going rain','going to rains','is going to rains'],['is going train','going to trains','is going to trains'],
    ['am meet','am meets','meeting am'],['are attend','are attends','attending are'],['is try','is tries','trying is'],
    ['start to','starting','is start'],['leave to','leaving','is leave'],['open to','opening','is opens']
  ];
  p.grammar.questions.forEach((q,i) => {const choices=[q.choices[0],...distractors[i]]; const shift=i%4; q.choices=choices.slice(shift).concat(choices.slice(0,shift));q.a=(4-shift)%4;});
  const translations = ['etkinlik','farkında olmak','davranış','inanç','zorluk','bağlılık / taahhüt','doğa','deneyim','egzersiz','hedef','beslenme','rahatlama','stres','çözüm','antrenman / eğitim','fırsat','olumlu','esenlik / iyi oluş','dengeli beslenme','azaltmak','ruh sağlığı','alışkanlık'];
  const usage = ['an activity; activities','be aware of + noun / -ing','behavior (uncountable); a change in behavior','a belief; belief in something','a challenge; a challenging task','commitment to + noun / -ing','in nature; the natural world','an experience; experience of something','do exercise; an exercise','set or reach a goal','good nutrition; nutrition advice','time for relaxation','feel stress; under stress','a solution to a problem','training for an event','an opportunity to + verb','a positive change','physical and mental wellness','eat a balanced diet','cut down on + noun / -ing','support mental health','build or break a habit'];
  const examplesTr = ['Yürüyüş basit bir etkinliktir.','Stresin uykunu nasıl etkilediğinin farkında ol.','Küçük davranış değişikliklerini sürdürmek daha kolay olabilir.','Onun inancı, bir planın gerçekçi olması gerektiğidir.','Yeni bir rutine başlamak zorlayıcı olabilir.','Her gün kısa bir süre ayırmak çoğu zaman yönetilebilirdir.','Doğada vakit geçirmek sakinleştirici olabilir.','Ders olumlu bir deneyimdi.','Yüzmek iyi bir egzersizdir.','Hedefi daha düzenli uyumaktır.','İyi beslenme antrenmanı destekler.','Rahatlamaya zaman ayırır.','Çok fazla stres odaklanmayı zorlaştırabilir.','Öğle yemeğini hazırlamak bir çözümdür.','Kuvvet antrenmanına başlıyor.','Hafta sonu yeniden başlamak için bir fırsattır.','Olumlu bir alışkanlık küçük bir adımla başlayabilir.','Esenlik dinlenmeyi, beslenmeyi ve hareketi içerir.','Dengeli beslenme karmaşık olmak zorunda değildir.','Gece geç saatlerde ekrana bakmayı azaltıyorum.','Bir rutin ruh sağlığını destekleyebilir.','Uyandıktan sonra su içmek alışkanlık hâline gelebilir.'];
  p.vocabulary.cards = p.vocabulary.cards.map(([word,body],i) => {
    const parts = body.split(': “');
    return {word, meaning:parts[0], example:(parts[1] || '').replace(/”$/, ''), translation:translations[i], exampleTr:examplesTr[i], usage:usage[i]};
  });
  const q=(question, choices, answer, why)=>({q:question,choices,a:answer,why});
  p.vocabulary.sets = [
    [
      q('A walk after lunch is an enjoyable physical ___.',['activity','belief','solution','nutrition'],0,'An activity is something you do.'),
      q('I am trying to be aware ___ how much water I drink.',['of','at','to','with'],0,'Use be aware of something.'),
      q('Turning off notifications changed his online ___.',['behavior','nature','training','opportunity'],0,'Behavior means the way someone acts.'),
      q('Her ___ is that small changes are easier to maintain.',['belief','exercise','stress','activity'],0,'A belief is an idea someone thinks is true.'),
      q('Getting enough sleep during a busy week can be a ___.',['challenge','nutrition','nature','relaxation'],0,'A challenge is something that requires effort.')
    ],[
      q('Going to class every week requires ___.',['commitment','weather','nature','relaxation'],0,'Commitment means continuing with a promise or plan.'),
      q('They spent Sunday walking in ___.',['nature','a belief','an opportunity','nutrition'],0,'Nature is the natural world.'),
      q('The cooking course was a useful new ___.',['experience','stress','behavior','nutrition'],0,'An experience is something you do or live through.'),
      q('Swimming is a form of physical ___.',['exercise','belief','opportunity','solution'],0,'Swimming is physical exercise.'),
      q('My ___ is to walk for twenty minutes after work.',['goal','nature','stress','nutrition'],0,'A goal is something you want to achieve.')
    ],[
      q('The workshop explains how food supports health. It is about ___.',['nutrition','traffic','behavior','weather'],0,'Nutrition concerns food and health.'),
      q('Reading quietly helps me rest. It is a form of ___.',['relaxation','training','challenge','commitment'],0,'Relaxation is time or activity that helps you feel calm.'),
      q('A full calendar can cause ___.',['stress','nature','opportunity','nutrition'],0,'Stress is pressure or worry.'),
      q('Preparing lunch the night before is one ___ to the problem of a rushed morning.',['solution','belief','experience','activity'],0,'A solution is an answer to a problem.'),
      q('She follows a running plan as part of her race ___.',['training','relaxation','belief','nature'],0,'Training is planned practice.')
    ],[
      q('A free Saturday gives us an ___ to try the new class.',['opportunity','behavior','stress','nutrition'],0,'An opportunity is a chance to do something.'),
      q('A helpful change in a routine can be described as ___.',['positive','noisy','empty','distant'],0,'Positive can mean helpful or good.'),
      q('Physical and mental wellbeing are both parts of ___.',['wellness','traffic','weather','transport'],0,'Wellness includes physical and mental wellbeing.'),
      q('Eating a variety of foods is part of a ___.',['balanced diet','bus timetable','training shoe','weather forecast'],0,'A balanced diet contains a variety of foods.'),
      q('To reduce late-night screen time, I am going to cut down ___ scrolling before bed.',['on','at','for','with'],0,'Use cut down on + noun or -ing.')
    ]
  ];
  p.vocabulary.sets[0][3]=q('Which sentence expresses a belief?',['I think a small plan is easier to follow.','I walked to the shop.','The class starts at six.','Please pass the water.'],0,'A belief is an idea someone thinks is true.');
  p.vocabulary.sets[1][2]=q('What does “experience” mean in “The class was a positive experience”?',['Something someone lived through.','A promise to attend every class.','A way of cooking food.','Pressure caused by a deadline.'],0,'Here experience means something someone did or lived through.');
  p.vocabulary.sets[2][4]=q('Which activity is an example of training?',['Following a weekly plan to prepare for a race.','Resting after lunch without a plan.','Reading a restaurant menu.','Watching the weather forecast.'],0,'Training is planned practice to improve a skill or fitness.');
  p.vocabulary.sets[3][4]=q('Which sentence uses “cut down on” correctly?',['I’m cutting down on late-night scrolling.','I’m cutting down at late-night scrolling.','I’m cutting down to late-night scrolling.','I’m cutting down with late-night scrolling.'],0,'Use cut down on + noun or -ing.');
  p.vocabulary.sets.forEach((set,s)=>set.forEach((item,i)=>{const shift=(s+i)%4;item.choices=item.choices.slice(shift).concat(item.choices.slice(0,shift));item.a=(4-shift)%4;}));
  p.listening.external = {url:'https://learnenglish.britishcouncil.org/free-resources/listening/b1/work-life-balance', label:'Work–life balance — British Council', description:'Listen to a radio interview about balancing work and the rest of life. Complete the listening tasks on the British Council page, then return here. The page also offers a transcript.'};
  p.readings = [
    {title:'A plan that can survive a busy week',text:[
      'When Mira decided to improve her wellbeing, she first wrote an ambitious list: exercise every morning, cook every meal from scratch and stop using her phone after dinner. The list looked impressive, but within a week she felt guilty whenever work or family plans interrupted it. She realised that a useful routine had to fit the life she actually had, rather than an imaginary perfect week.',
      'Mira chose one goal for the following month: prepare lunch at home twice a week. On Sunday she is meeting a friend at the market, and together they are going to choose a few ingredients that can be used in different meals. The market opens at nine, so they have agreed to meet outside at quarter past. Mira also plans to keep a simple meal in the freezer for evenings when she has no energy to cook.',
      'She knows that food is only one part of wellness. A short walk gives her a break from her screen, and a regular bedtime helps her manage stress. She does not expect every day to be identical. If her schedule changes, she will adjust the plan instead of abandoning it. At the end of the month, she will ask herself which changes were useful and which ones need to be smaller.'
    ],questions:[q('Why did Mira reconsider her first plan?',['It was difficult to fit around real life.','She disliked all home cooking.','Her friend refused to help.','The market closed permanently.'],0,'Her ambitious list was interrupted by work and family plans.'),q('What is Mira going to do with her friend?',['Buy ingredients at the market.','Run a cooking course.','Work at the market.','Exercise every morning.'],0,'They plan to choose ingredients together.'),q('Why will Mira keep a meal in the freezer?',['For evenings when she is too tired to cook.','To sell it at the market.','Because her friend requested it.','To avoid eating lunch.'],0,'It is a practical backup for low-energy evenings.'),q('Mira expects her routine to be identical every day.',['True','False'],1,'She expects to adjust when her schedule changes.'),q('Mira plans to review her changes after a month.',['True','False'],0,'She will consider what worked at the end of the month.')]},
    {title:'The value of a flexible challenge',text:[
      'A community centre is starting a four-week wellbeing challenge for people who want to make a small change. Participants can choose their own goal: some may spend more time in nature, while others may practise relaxation or cut down on sugary drinks. The organisers are careful to explain that a challenge is an experiment, not a competition. Nobody has to report a perfect record.',
      'One participant, Deniz, is going to walk after lunch three times a week. The centre has arranged a group walk on Tuesdays, and Deniz is joining a neighbour for the first one. On other days, a short walk around the block may be enough. Deniz wants to notice whether the break improves concentration in the afternoon, but understands that the result may vary.',
      'Another participant prefers to work on sleep. She will put her phone across the room at bedtime and use an ordinary alarm clock. If a late shift makes her usual bedtime impossible, she will return to the routine the following night. The group meets again at the end of the month to share experiences. The organisers hope people will leave with a better understanding of their habits, including the obstacles that make change difficult.'
    ],questions:[q('What is the main purpose of the challenge?',['To experiment with a manageable change.','To find the best athlete.','To sell alarm clocks.','To require the same goal from everyone.'],0,'Participants choose a small personal change.'),q('What does Deniz hope to notice?',['Whether a walk helps afternoon concentration.','Whether the centre sells lunch.','Whether the group runs a race.','Whether the alarm clock is loud.'],0,'Deniz wants to observe the effect on concentration.'),q('How will the second participant respond to a late shift?',['Return to the routine the next night.','Abandon the challenge permanently.','Stop using an alarm clock.','Join every group walk.'],0,'She plans to resume her routine the following night.'),q('Everyone must report a perfect record.',['True','False'],1,'The organisers say a perfect record is not required.'),q('The group will meet again to share experiences.',['True','False'],0,'They meet at the end of the month.')]}
  ];
  p.chat = [
    {prompt:'I want to make one small wellness change next week. What are you going to try?', options:['I’m going to take a short walk after lunch.','I’m going to prepare a balanced lunch.','I’m going to cut down on screen time before bed.'], reply:'That sounds manageable. A small goal can be easier to keep.'},
    {prompt:'Have you arranged anything with someone?', options:['I’m meeting a friend at the park on Tuesday.','I’m attending a class with my neighbour on Friday.','I’m cooking dinner with a friend tomorrow.'], reply:'Nice! Having someone involved may make it more enjoyable.'},
    {prompt:'The community class is on the timetable. What time does it start?', options:['It starts at six.','It starts at half past six.','It starts at seven.'], reply:'Great, we can plan around that time.'},
    {prompt:'I forgot my water bottle. Can you help?', options:['I’ll lend you mine.','I’ll help you find some water.','I’ll bring an extra one next time.'], reply:'Thanks! Let’s see how our plans work during the week.'}
  ];
  // The original chat stays available for displaying progress saved before this update.
  p.conversations = [
    {id:'check-in',title:'A wellness check-in',turns:[
      {prompt:'I’d like to make one small change next week. What are you planning to try?',options:['I’m going to take a short walk after lunch.','I going to take a short walk after lunch.','I’m going taking a short walk after lunch.'],a:0,why:'Use am going to + the base verb for an existing intention.',reply:'That sounds manageable. A short break might be nice for you.'},
      {prompt:'Have you arranged to do anything with someone?',options:['I meeting a friend in the park on Tuesday.','I’m meeting a friend in the park on Tuesday.','I am meet a friend in the park on Tuesday.'],a:1,why:'Use am + verb-ing for this arranged meeting.',reply:'Lovely. It’s often easier to make time when someone is joining you.'},
      {prompt:'There’s a free class after that. What time does it start?',options:['It start at six.','It is start at six.','It starts at six.'],a:2,why:'A timetable uses the present simple: it starts.',reply:'Perfect, we have time to get there after the walk.'},
      {prompt:'Oh, I’ve forgotten my water bottle. Could you help?',options:['I’ll lend you mine.','I’ll lending you mine.','I will to lend you mine.'],a:0,why:'Use will + the base verb for an offer made now.',reply:'Thanks! I’ll bring an extra one next time.'}
    ]},
    {id:'class',title:'At the community centre',turns:[
      {prompt:'Are you free on Saturday? I found a beginner yoga class.',options:['I going to check my calendar.','I’ll check my calendar now.','I will checking my calendar now.'],a:1,why:'A decision made now can use will + the base verb.',reply:'Great. It’s meant to be a relaxed class, so there’s no pressure.'},
      {prompt:'The centre has posted the timetable. When does the class start?',options:['It starting at ten.','It start at ten.','It starts at ten.'],a:2,why:'Use the present simple for a scheduled time: it starts.',reply:'Ten works for me. We can meet a little earlier.'},
      {prompt:'Have you made any plans with Maya yet?',options:['Yes, I’m meeting her outside at quarter to ten.','Yes, I meeting her outside at quarter to ten.','Yes, I am meet her outside at quarter to ten.'],a:0,why:'An arranged meeting can use am meeting.',reply:'I’ll meet you both there, then.'},
      {prompt:'Do you need to bring anything?',options:['I’m going bring a mat.','I’m going to bringing a mat.','I’m going to bring a mat.'],a:2,why:'The form is be going to + base verb: bring.',reply:'Good idea. I’ll bring one too.'}
    ]},
    {id:'lunch',title:'Planning lunch',turns:[
      {prompt:'You look busy tomorrow. What’s your plan for lunch?',options:['I’m going prepare it tonight.','I’m going to prepare it tonight.','I going to preparing it tonight.'],a:1,why:'An intention uses am going to + base verb.',reply:'That should make tomorrow a little easier.'},
      {prompt:'Do you already have plans to shop with anyone?',options:['Yes, I’m meeting my neighbour after work.','Yes, I meeting my neighbour after work.','Yes, I am meet my neighbour after work.'],a:0,why:'Use am meeting for an arrangement with another person.',reply:'Nice. You could choose a few things for both of your lunches.'},
      {prompt:'Do you know when the market closes?',options:['It close at seven, according to the sign.','It closing at seven, according to the sign.','It closes at seven, according to the sign.'],a:2,why:'Use the present simple for the posted closing time.',reply:'Then we should have plenty of time.'},
      {prompt:'I don’t have a shopping bag with me.',options:['I’ll to carry the vegetables.','I’ll carry the vegetables for you.','I will carrying the vegetables for you.'],a:1,why:'For an offer made now, use will + base verb.',reply:'Thanks, that’s kind of you.'}
    ]},
    {id:'rest',title:'A calmer evening',turns:[
      {prompt:'You mentioned you wanted a calmer evening. Have you thought of a first step?',options:['I’m going to put my phone away after dinner.','I going to put my phone away after dinner.','I’m going putting my phone away after dinner.'],a:0,why:'Use be going to + the base verb for a prior intention.',reply:'That sounds like a good way to make room for a break.'},
      {prompt:'Are you doing anything with your sister this week?',options:['We meeting for a walk on Thursday.','We are meet for a walk on Thursday.','We’re meeting for a walk on Thursday.'],a:2,why:'Use are meeting for the arranged walk.',reply:'A walk together sounds relaxing.'},
      {prompt:'You said you’re taking the bus home. What does the timetable say?',options:['The last bus leaves at nine.','The last bus leave at nine.','The last bus is leave at nine.'],a:0,why:'A transport timetable uses the present simple: the bus leaves.',reply:'Good to know. We can keep an eye on the time.'},
      {prompt:'I’m worried I’ll forget. Could you remind me about the bus?',options:['I’ll reminding you before nine.','I’ll remind you before nine.','I will to remind you before nine.'],a:1,why:'An offer or promise made now uses will + the base verb.',reply:'Thanks! Then I can relax and enjoy the evening.'}
    ]}
  ];
  p.writing = {title:'Plan a healthier week', situation:'A friend wants to make a small, realistic change to their routine and has asked you about your plans.', task:'Write 120–180 words. Describe a wellness goal, explain why it matters, mention one arrangement and one scheduled event, and offer your friend practical support. Explain what you will do if the week becomes busy.', help:'You can use: I’m going to …; I’m meeting …; the class starts …; I’ll …; balanced diet; stress; habit; opportunity; cut down on.'};
})();
