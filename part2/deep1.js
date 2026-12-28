/* Грамматика глубже: к каждому уроку B1–B2 отдельное занятие на новую тему.
   GX(урок, тема, зачем, правила[], примеры[[англ, рус]], ловушка, упражнения). Виды: c выбор, o порядок, t перевод, e ошибка, r скажи иначе */
window.GRAM = {}; const GX = (id,ttl,why,pts,table,trap,ex) => { GRAM[id] = { id, ttl, why, pts, table, trap, ex }; };
GX(43,"have done или have been doing","Чтобы не путать результат и процесс.",[
"Результат, количество: I have written three letters. Процесс, занятость: I have been writing letters all day.",
"How many, how much спрашивают о результате. How long чаще о процессе.",
"Глаголы состояния не любят -ing: know, like, believe, belong, own. I have known her for years.",
"live и work подходят в обе формы, разница почти не слышна.",
"Следы дела видны прямо сейчас: Your hands are dirty. Have you been gardening?"],
[["I've read the report.","Я прочитала отчёт (целиком)."],["I've been reading the report.","Я читала отчёт (была занята, может, не дочитала)."],["We've known each other since school.","Мы знакомы со школы."],["You look tired. Have you been working?","У тебя усталый вид. Работала?"]],
"I've been knowing him for ten years звучит дико: know не процесс. I've known him.",[
["c","I ___ six emails since breakfast.",["have written","have been writing","am writing"]],["c","It ___ all morning, and the streets are wet.",["has been raining","has rained three times","rains"]],["c","How long ___ each other?",["have you known","have you been knowing","do you know"]],["c","She ___ this company since 2010.",["has owned","has been owning","owns"]],["c","Why are you out of breath? — I ___.",["have been running","have run","run"]],["c","He ___ his keys again. We can't get in.",["has lost","has been losing","loses"]],
["t","Я жду тебя уже час.",["I have been waiting for you for an hour","I have been waiting for an hour"]],["t","Она съела два яблока.",["She has eaten two apples","She ate two apples"]],["t","Сколько страниц ты прочитал?",["How many pages have you read"]],
["e","I have been knowing Kate for years.",["I have known Kate for years"]],["e","How many cups have you been drinking?",["How many cups have you drunk"]],["e","I am working here since May.",["I have been working here since May","I have worked here since May"]],
["r","I started cooking at five, and I'm still cooking.","I have",["I have been cooking since five"]],["o","What have you been doing all day","Чем ты занималась весь день?"]]);
GX(44,"Рассказ в трёх временах","Чтобы история не превращалась в список дел.",[
"Главные события идут в Past Simple: He came in, sat down and smiled.",
"Фон и картинка в Past Continuous: It was raining, people were hurrying home.",
"То, что случилось ещё раньше, в Past Perfect: She realised she had left the keys.",
"when обычно вводит короткое событие, while долгое: While I was cooking, he called.",
"by the time тянет за собой Past Perfect: By the time we arrived, they had left."],
[["I was walking home when I saw him.","Я шла домой, когда увидела его."],["He was tired because he hadn't slept.","Он устал, потому что не спал."],["By the time I got there, the shop had closed.","Когда я добралась, магазин уже закрылся."],["While she was speaking, nobody moved.","Пока она говорила, никто не шевелился."]],
"Не ставьте Past Perfect в каждое предложение. Один раз показали, что это было раньше, и возвращайтесь в простое прошедшее.",[
["c","When I arrived, everyone ___ and I ate alone.",["had already had dinner","already had dinner now","was already having had dinner"]],["c","While we ___, the lights went out.",["were eating","had eaten","ate up"]],["c","She opened the bag and ___ the letter.",["took out","was taking out","had taken out"]],["c","I didn't recognise him because he ___ a beard.",["had grown","was growing up","grows"]],["c","By the time the police came, the man ___.",["had disappeared","disappeared","was disappearing"]],["c","The sun ___ and birds were singing.",["was shining","shone once","had shone"]],
["t","Когда я вошла, он разговаривал по телефону.",["When I came in he was talking on the phone","He was talking on the phone when I came in","When I entered he was talking on the phone"]],["t","Я поняла, что забыла зонт.",["I realised that I had forgotten my umbrella","I realised I had forgotten my umbrella","I realized that I had forgotten my umbrella","I realized I had forgotten my umbrella"]],["t","Пока я спала, пошёл снег.",["While I was sleeping it started to snow","While I was sleeping it started snowing","It started to snow while I was sleeping","It started snowing while I was sleeping"]],
["e","When we came to the station, the train already left.",["When we came to the station the train had already left"]],["e","I was knowing the answer.",["I knew the answer"]],["e","While I cooked, the phone was ringing once.",["While I was cooking the phone rang once","While I was cooking the phone rang"]],
["r","First he locked the door. Then he went to bed.","He went to bed after he",["He went to bed after he had locked the door","He went to bed after he locked the door"]],["o","He was angry because we had lost the map","Он злился, потому что мы потеряли карту"]]);
GX(45,"Не только said: глаголы пересказа","Чтобы пересказывать живо, а не «он сказал, она сказала».",[
"Кого + to: advise, ask, invite, remind, warn. She advised me to wait.",
"Сразу to: agree, offer, promise, refuse, threaten. He refused to pay.",
"-ing: admit, deny, suggest. They denied breaking the window.",
"Предлог + -ing: apologise for, insist on, accuse sb of, congratulate sb on.",
"tell всегда с адресатом: tell me. say без адресата или say to me."],
[["She reminded me to call.","Она напомнила мне позвонить."],["He offered to help.","Он предложил помочь."],["I suggested taking a taxi.","Я предложила взять такси."],["They accused him of lying.","Его обвинили во лжи."]],
"suggest me to go нельзя. Либо suggest going, либо suggest that I go.",[
["c","The doctor advised me ___ less coffee.",["to drink","drinking","drink"]],["c","He denied ___ the money.",["taking","to take","take"]],["c","She refused ___ the question.",["to answer","answering","answer"]],["c","He insisted ___ paying for dinner.",["on","for","to"]],["c","They apologised ___ being late.",["for","about","on"]],["c","Kate suggested ___ a walk.",["going for","to go for","me to go for"]],["c","Can you ___ me the truth?",["tell","say","speak"]],
["t","Он пообещал перезвонить.",["He promised to call back","He promised to call me back"]],["t","Она предупредила меня не опаздывать.",["She warned me not to be late"]],["t","Я предложила встретиться в пятницу.",["I suggested meeting on Friday","I suggested that we meet on Friday","I suggested we meet on Friday"]],
["e","He said me that he was busy.",["He told me that he was busy","He said that he was busy","He said to me that he was busy"]],["e","She suggested me to wait.",["She suggested waiting","She suggested that I wait","She suggested I wait"]],
["r","\"I'm sorry I forgot,\" he said.","He apologised",["He apologised for forgetting"]],["r","\"Don't forget to lock the door,\" she told me.","She reminded",["She reminded me to lock the door"]]]);
GX(46,"Who called? и What about?","Два вопроса, в которых по-русски всё просто, а по-английски легко споткнуться.",[
"Вопрос к подлежащему без do: Who called? What happened? Which bus goes there?",
"Вопрос к остальным с do: Who did you call?",
"Предлог уходит в конец: What are you talking about? Who are you waiting for?",
"What … like? спрашивает «какой»: What is she like? What was the hotel like?",
"How come? — «как так вышло?», и порядок слов прямой: How come you're here?"],
[["Who made this cake?","Кто испёк этот торт?"],["Who did you make it for?","Для кого ты его испекла?"],["What is your new boss like?","Какой у тебя новый начальник?"],["What are you looking at?","На что ты смотришь?"]],
"What is he like? — какой он по характеру. What does he like? — что он любит. How is he? — как у него дела.",[
["c","Who ___ you this story?",["told","did tell","did you tell"]],["c","What ___ to your car?",["happened","did happen","was happened"]],["c","Who ___ for? The bus or a friend?",["are you waiting","do you waiting","you are waiting"]],["c","What's the weather ___ in Sochi?",["like","as","how"]],["c","How come ___ so early?",["you're up","are you up","do you be up"]],["c","Which team ___ last night?",["won","did win","did won"]],
["t","Кто написал эту книгу?",["Who wrote this book"]],["t","О чём ты думаешь?",["What are you thinking about"]],["t","Какая она, твоя соседка?",["What is your neighbour like","What is she like your neighbour","What is your neighbor like"]],["t","С кем ты разговаривала?",["Who were you talking to","Who did you talk to","Who were you talking with","Who did you talk with"]],
["e","Who did break the vase?",["Who broke the vase"]],["e","About what are you talking?",["What are you talking about"]],["e","How is your new flat like?",["What is your new flat like"]],["o","Which bus goes to the museum","Какой автобус идёт до музея?"]]);
GX(47,"Все «если» на одной полке","Чтобы выбирать условие не наугад.",[
"Всегда так: If you heat ice, it melts. Настоящее в обеих частях.",
"Возможно в будущем: If it rains, we'll stay. После if без will.",
"Мечта, маловероятно: If I won, I'd travel.",
"unless = если не: I won't go unless you come. Второго not не нужно.",
"in case — «на всякий случай»: Take an umbrella in case it rains. as long as, provided — «при условии, что»."],
[["I'll come unless I'm ill.","Приду, если не заболею."],["Take a snack in case you get hungry.","Возьми перекус на случай, если проголодаешься."],["You can stay as long as you're quiet.","Можешь остаться, если будешь вести себя тихо."],["If you mix blue and yellow, you get green.","Если смешать синий и жёлтый, получится зелёный."]],
"in case не равно if. I'll call if I'm late — позвоню, когда опоздаю. I'll take your number in case I'm late — беру заранее.",[
["c","If you ___ water to 100 degrees, it boils.",["heat","will heat","heated"]],["c","I won't tell anyone ___ you agree.",["unless","if","in case"]],["c","Take my number ___ you get lost.",["in case","unless","as if"]],["c","You can borrow it ___ you bring it back.",["as long as","in case","unless"]],["c","If she ___ now, she'll catch the train.",["leaves","will leave","left"]],["c","If I ___ taller, I'd play basketball.",["were","am","will be"]],
["t","Если пойдёт дождь, мы останемся дома.",["If it rains we will stay at home","We will stay at home if it rains","If it rains we will stay home","We will stay home if it rains"]],["t","Я не пойду, если ты не пойдёшь.",["I won't go unless you go","I won't go if you don't go","I will not go unless you go","I won't go unless you do"]],["t","Возьми свитер на случай, если похолодает.",["Take a sweater in case it gets cold"]],
["e","If I will see him, I'll tell him.",["If I see him I will tell him"]],["e","I'll wait unless you don't come.",["I'll wait unless you come","I will wait if you don't come"]],["e","Bring a book if you get bored.",["Bring a book in case you get bored"]],
["r","If you don't hurry, we'll be late.","Unless",["Unless you hurry we will be late","Unless you hurry we'll be late"]],["r","You can go only if you call me.","You can go as long",["You can go as long as you call me"]]]);
GX(48,"I'd rather, you'd better, it's time","Три готовые рамки для желаний и советов.",[
"I'd rather + глагол без to: I'd rather stay at home. I'd rather not.",
"I'd rather you + прошедшее: I'd rather you didn't smoke. Про сейчас, но форма прошедшая.",
"You'd better + глагол без to: You'd better hurry. Это почти предупреждение, начальству так не говорят.",
"It's time + to или прошедшее: It's time to go. It's time we went.",
"would rather … than …: I'd rather walk than wait."],
[["I'd rather not talk about it.","Я бы лучше об этом не говорила."],["You'd better take a coat.","Возьми-ка лучше пальто."],["It's high time you had a rest.","Тебе давно пора отдохнуть."],["I'd rather you called first.","Лучше бы ты сначала звонил."]],
"'d здесь бывает от would (I'd rather) и от had (you'd better). После обоих глагол голый, без to.",[
["c","I'd rather ___ tea than coffee.",["have","to have","having"]],["c","You'd better ___ late. The boss is angry.",["not be","not to be","don't be"]],["c","I'd rather you ___ my letters.",["didn't read","don't read","not read"]],["c","It's time we ___ home.",["went","go","will go"]],["c","It's time ___ lunch.",["to have","have","had"]],["c","I'd rather walk ___ take a taxi.",["than","that","as"]],
["t","Я бы лучше осталась дома.",["I'd rather stay at home","I would rather stay at home","I'd rather stay home","I would rather stay home"]],["t","Тебе лучше позвонить врачу.",["You'd better call the doctor","You had better call the doctor","You'd better call a doctor","You had better call a doctor"]],["t","Пора спать.",["It's time to go to bed","It's time to sleep","It is time to go to bed"]],
["e","I'd rather to wait here.",["I'd rather wait here","I would rather wait here"]],["e","You better to go now.",["You'd better go now","You had better go now"]],["e","It's time you go to bed.",["It's time you went to bed","It's time to go to bed","It's time for you to go to bed"]],
["r","I don't want you to tell him.","I'd rather you",["I'd rather you didn't tell him"]],["o","I would rather not discuss it now","Я бы лучше это сейчас не обсуждала"]]);
GX(49,"I was given a book","Пассив там, где по-русски «мне дали» и «меня попросили».",[
"По-русски «мне дали книгу», по-английски человек становится подлежащим: I was given a book.",
"Так живут give, offer, send, show, tell, teach, pay, promise: She was offered a job.",
"Предлог не теряется: The baby was looked after. He was laughed at.",
"by вводит того, кто сделал, with чем: It was cut with a knife by the cook.",
"get вместо be в разговоре, о неожиданном: He got fired. My bag got stolen."],
[["I was told to wait.","Мне велели подождать."],["She was offered a better job.","Ей предложили работу получше."],["The children were looked after by Grandma.","За детьми присматривала бабушка."],["We got invited to the wedding!","Нас пригласили на свадьбу!"]],
"Me gave a book не существует. Начинайте с I: I was given.",[
["c","I ___ a seat by the window.",["was given","gave me","was gave"]],["c","The old car was paid ___ in cash.",["for","by","with"]],["c","The bread was cut ___ a silver knife.",["with","by","from"]],["c","She ___ to give a speech.",["was asked","asked her","has asked"]],["c","He was laughed ___, but he didn't care.",["at","on","about"]],["c","My phone ___ on the bus.",["got stolen","got stole","was stealing"]],
["t","Мне показали новый дом.",["I was shown the new house","I was shown a new house"]],["t","Ему предложили чай.",["He was offered tea","He was offered some tea","He was offered a cup of tea"]],["t","Нам сказали приходить завтра.",["We were told to come tomorrow"]],["t","Об этой книге много говорят.",["This book is talked about a lot","This book is much talked about"]],
["e","Me was given a present.",["I was given a present"]],["e","The letter was written with my aunt.",["The letter was written by my aunt"]],
["r","They sent her a parcel.","She was",["She was sent a parcel"]],["r","Somebody has looked after the garden.","The garden has",["The garden has been looked after"]]]);
GX(50,"Мог, сумел, пришлось","Модальные глаголы в прошедшем: где could уже не работает.",[
"Умел вообще: I could swim at five. Сумел в конкретный раз: I was able to / managed to open it.",
"Не смог: couldn't подходит всегда. I couldn't open it.",
"must в прошлом превращается в had to: I had to leave early.",
"didn't have to — не пришлось. mustn't — нельзя. Это разные вещи.",
"be allowed to — разрешено: We were allowed to go in. be supposed to — полагается: You were supposed to call."],
[["I managed to find the keys.","Мне удалось найти ключи."],["We had to wait for two hours.","Нам пришлось ждать два часа."],["You didn't have to pay.","Можно было не платить."],["You were supposed to be here at six.","Ты должен был быть здесь в шесть."]],
"Yesterday I could open the window — ошибка, если открыли один раз. I was able to или I managed to.",[
["c","The door was stuck, but finally I ___ open it.",["managed to","could","might"]],["c","My grandmother ___ speak three languages.",["could","was able","managed"]],["c","It was free. We ___ buy tickets.",["didn't have to","mustn't","had to"]],["c","The bus broke down, so we ___ walk.",["had to","must","must have"]],["c","You ___ call me yesterday! What happened?",["were supposed to","should","supposed to"]],["c","Children ___ touch the pictures. It's forbidden.",["aren't allowed to","don't have to","needn't"]],
["t","Мне пришлось работать в субботу.",["I had to work on Saturday"]],["t","Ему удалось купить билеты.",["He managed to buy tickets","He managed to buy the tickets","He was able to buy tickets","He was able to buy the tickets"]],["t","Тебе не нужно было приходить.",["You didn't have to come","You didn't need to come"]],
["e","Yesterday I could finish the report in time.",["Yesterday I managed to finish the report in time","Yesterday I was able to finish the report in time"]],["e","I must to go yesterday.",["I had to go yesterday"]],["e","We didn't allowed to park here.",["We weren't allowed to park here","We were not allowed to park here"]],
["r","It wasn't necessary to book a table.","We didn't",["We didn't have to book a table","We didn't need to book a table"]],["o","He was supposed to bring the documents","Он должен был принести документы"]]);
GX(51,"stop to do или stop doing","Одно окончание меняет смысл целиком.",[
"stop doing — перестать. stop to do — остановиться, чтобы: He stopped to buy water.",
"remember / forget to do — не забыть сделать. remember doing — помнить, как делал.",
"try to do — стараться. try doing — попробовать как способ: Try drinking warm milk.",
"-ing после enjoy, avoid, finish, mind, keep, give up, can't help.",
"to после want, decide, hope, plan, manage, afford, seem."],
[["I stopped smoking.","Я бросила курить."],["I stopped to smoke.","Я остановилась покурить."],["I remember locking the door.","Я помню, как запирала дверь."],["Remember to lock the door.","Не забудь запереть дверь."]],
"I'll never forget to meet you значит «не забуду с вами встретиться». О прекрасном воспоминании: I'll never forget meeting you.",[
["c","We stopped ___ a photo of the lake.",["to take","taking","take"]],["c","Please stop ___. I can't hear the film.",["talking","to talk","talk"]],["c","Remember ___ the cat tonight!",["to feed","feeding","feed"]],["c","I'll never forget ___ the sea for the first time.",["seeing","to see","see"]],["c","If you can't sleep, try ___ a boring book.",["reading","to read you","read"]],["c","I can't help ___ about it.",["thinking","to think","think"]],["c","We can't afford ___ there.",["to stay","staying","stay"]],
["t","Он бросил есть сахар.",["He stopped eating sugar","He gave up eating sugar","He has stopped eating sugar"]],["t","Я помню, как встретила его.",["I remember meeting him"]],["t","Она избегает говорить об этом.",["She avoids talking about it","She avoids talking about this","She avoids speaking about it"]],
["e","I enjoy to cook.",["I enjoy cooking"]],["e","She decided moving to Moscow.",["She decided to move to Moscow"]],["e","I'm sorry, I forgot calling you.",["I'm sorry I forgot to call you","I am sorry I forgot to call you"]],
["r","He was driving. He wanted coffee, so he stopped.","He stopped",["He stopped to have coffee","He stopped to get coffee","He stopped to buy coffee","He stopped to drink coffee"]]]);
GX(52,"both, either, neither, all, every","Слова-количества, из-за которых спотыкаются даже уверенные.",[
"О двух: both — оба, either — любой из двух, neither — ни один.",
"О многих: all, any, none. None of them came.",
"every + единственное: Every child knows. all + множественное: All children know.",
"both … and, either … or, neither … nor: Neither Max nor Kate was there.",
"most people, но most of the people here. Без of, если речь о людях вообще."],
[["Both of my sisters are teachers.","Обе мои сестры учительницы."],["Neither answer is right.","Ни один из двух ответов не верен."],["Every room has a view.","В каждой комнате есть вид."],["Most people like music.","Большинство людей любит музыку."]],
"В английском одно отрицание. Neither of them came, а не didn't come.",[
["c","___ of my parents speaks German. Mum doesn't, Dad doesn't.",["Neither","Both","None"]],["c","You can sit on ___ side of the table: left or right.",["either","both","neither"]],["c","___ student has a book.",["Every","All","Both"]],["c","___ of the ten boxes were empty.",["None","Neither","Either"]],["c","She speaks both French ___ Italian.",["and","or","nor"]],["c","___ people don't read contracts.",["Most","Most of","The most"]],
["t","Оба ответа верны.",["Both answers are correct","Both answers are right","Both of the answers are correct","Both of the answers are right"]],["t","Никто из них не пришёл (их было пятеро).",["None of them came"]],["t","Каждый день разный.",["Every day is different","Each day is different"]],["t","Ни он, ни она не знают.",["Neither he nor she knows","Neither he nor she know"]],
["e","Every people know this song.",["Everybody knows this song","Everyone knows this song","All people know this song"]],["e","Neither of them didn't call.",["Neither of them called"]],["e","Most of people agree.",["Most people agree","Most of the people agree"]],
["r","Max wasn't there. Leo wasn't there.","Neither",["Neither Max nor Leo was there","Neither Max nor Leo were there"]]]);
GX(53,"Чем больше, тем лучше","Сравнения, которые делают речь взрослой.",[
"The + сравнение, the + сравнение: The more I learn, the less I know.",
"Усилить: much, far, a lot better. Ослабить: a bit, slightly better. very better нельзя.",
"as … as: as tall as. Меньше: not as tall as. Вдвое: twice as expensive as.",
"too + слово — слишком. слово + enough — достаточно: too cold to swim, warm enough to swim.",
"Нарастание: It's getting colder and colder. more and more expensive."],
[["The sooner, the better.","Чем скорее, тем лучше."],["It's far more interesting than I expected.","Это гораздо интереснее, чем я ожидала."],["The film isn't as good as the book.","Фильм не так хорош, как книга."],["She's old enough to decide.","Она достаточно взрослая, чтобы решать."]],
"enough стоит после прилагательного: good enough, но перед существительным: enough time.",[
["c","The older I get, ___ I sleep.",["the less","less","the least"]],["c","This road is ___ longer, but prettier.",["much","very","more"]],["c","It isn't ___ to swim today.",["warm enough","enough warm","too warm enough"]],["c","The flat is twice ___ mine.",["as big as","bigger as","so big than"]],["c","It's getting ___.",["darker and darker","more dark and dark","dark and darker"]],["c","The box is ___ heavy to carry.",["too","enough","very"]],
["t","Чем раньше, тем лучше.",["The earlier the better","The sooner the better"]],["t","У меня достаточно времени.",["I have enough time","I've got enough time"]],["t","Он не так устал, как я.",["He isn't as tired as I am","He isn't as tired as me","He is not as tired as I am","He is not as tired as me","He's not as tired as me","He's not as tired as I am"]],["t","Этот отель гораздо дешевле.",["This hotel is much cheaper","This hotel is far cheaper","This hotel is a lot cheaper"]],
["e","She is very taller than me.",["She is much taller than me","She is much taller than I am","She is far taller than me"]],["e","He isn't enough strong.",["He isn't strong enough","He is not strong enough"]],["e","The more you read, you know more.",["The more you read the more you know"]],
["r","My car cost 10,000. Hers cost 20,000.","Her car was twice",["Her car was twice as expensive as mine","Her car was twice as expensive"]]]);
GX(54,"So do I, I hope so","Короткие ответы, без которых разговор звучит как допрос.",[
"Я тоже: So do I. So am I. So have I. Помощник повторяет время собеседника.",
"Я тоже нет: Neither do I. Neither can I.",
"А я наоборот: I don't. — I do! I like it. — I don't.",
"I hope so, I think so, I'm afraid so. Отрицание: I hope not, I'm afraid not, но I don't think so.",
"Удивление и интерес: Did you? Has he? Is it? Это английское «правда?»."],
[["I love autumn. — So do I.","Я люблю осень. — Я тоже."],["I can't drive. — Neither can I.","Я не вожу. — Я тоже."],["Will it rain? — I hope not.","Будет дождь? — Надеюсь, нет."],["I've bought a boat. — Have you?","Я купил лодку. — Правда?"]],
"Me too понятно и нормально, но на отрицание отвечайте Me neither, а не Me too.",[
["c","I'm tired. — So ___ I.",["am","do","have"]],["c","I don't eat meat. — ___.",["Neither do I","So don't I","Me too"]],["c","We went to Rome last year. — ___? How was it?",["Did you","Were you","Have you"]],["c","Is the shop still open? — I'm afraid ___.",["not","no","it isn't so"]],["c","I've never seen snow. — ___.",["Neither have I","So have I","Neither did I"]],["c","Is Kate coming? — I ___ so.",["think","know","say"]],
["t","Я люблю кофе. — Я тоже. (ответ на I love coffee)",["So do I","Me too"]],["t","Надеюсь, нет.",["I hope not"]],["t","Не думаю.",["I don't think so"]],["t","Он умеет готовить. — И она тоже. (ответ на He can cook)",["So can she"]],
["e","I like it. — So I do.",["So do I","I like it So do I"]],["e","Is he ill? — I hope no.",["I hope not","Is he ill I hope not"]],["e","I didn't see it. — Neither I did.",["Neither did I","I didn't see it Neither did I"]],["o","I am afraid so","Боюсь, что да"]]);
