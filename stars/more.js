/* Загадки о фильмах: уровень, описание, фильм, неверные варианты, перевод описания */
LAB.guess = [
["a1","A big ship, a lot of water and two young people in love.","Titanic",["Frozen","Avatar"],"Большой корабль, много воды и двое влюблённых."],
["a1","He is a small bear in a red hat. He lives in London and loves marmalade.","Paddington",["Shrek","Stuart Little"],"Маленький медведь в красной шляпе живёт в Лондоне и любит мармелад."],
["a1","He is big and green. His friend is a donkey, and his wife is a princess.","Shrek",["Hulk","The Grinch"],"Он большой и зелёный. Друг — осёл, жена — принцесса."],
["a1","A boy has glasses and an owl. He goes to a school for wizards.","Harry Potter",["Home Alone","Up"],"У мальчика очки и сова. Он учится в школе волшебников."],
["a1","She has two bad sisters, one kind friend and one very small shoe.","Cinderella",["Frozen","Brave"],"У неё две злые сестры, одна добрая помощница и очень маленькая туфелька."],
["a1","A mouse cooks very well in a restaurant in Paris.","Ratatouille",["Amélie","Stuart Little"],"Мышонок прекрасно готовит в ресторане в Париже."],
["a1","An old man, a small boy, a house and a thousand balloons.","Up",["Home Alone","Paddington"],"Старик, мальчик, дом и тысяча шариков."],
["a1","Every year friends go to the banya. Then one of them is in the wrong city.","The Irony of Fate",["Office Romance","Carnival Night"],"Каждый год друзья ходят в баню. Потом один из них не в том городе."],
["a1","A man goes on holiday on a ship. Now there is gold in his arm.","The Diamond Arm",["The Irony of Fate","Pirates of the Caribbean"],"Мужчина едет в отпуск на корабле. Теперь у него в руке золото."],
["a1","A pig, a yellow bear and a donkey live in one wood.","Winnie the Pooh",["Shrek","Babe"],"Поросёнок, жёлтый медвежонок и ослик живут в одном лесу."],
["a1","He has a hat and a small stick. He doesn't speak, but we laugh.","Charlie Chaplin's films",["Mr. Bean","Sherlock Holmes"],"У него шляпа и тросточка. Он не говорит, а мы смеёмся."],
["a1","Two sisters live in a cold country. One of them can make snow.","Frozen",["Cinderella","Titanic"],"Две сестры живут в холодной стране. Одна умеет делать снег."],
["a2","He was sitting on a bench with a box of chocolates and telling his life story.","Forrest Gump",["The Terminal","Rocky"],"Он сидел на скамейке с коробкой конфет и рассказывал свою жизнь."],
["a2","A girl from a small town got a job in a fashion magazine. Her boss was terrible.","The Devil Wears Prada",["Pretty Woman","Amélie"],"Девушка из городка устроилась в модный журнал. Начальница была ужасна."],
["a2","Three girls came to Moscow in 1958. One of them became the director of a factory.","Moscow Does Not Believe in Tears",["Office Romance","The Cranes Are Flying"],"Три девушки приехали в Москву в 1958 году. Одна стала директором завода."],
["a2","He invented a time machine and went to see Ivan the Terrible. By mistake.","Ivan Vasilievich Changes His Profession",["Back to the Future","The Diamond Arm"],"Он изобрёл машину времени и попал к Ивану Грозному. По ошибке."],
["a2","A nanny flew in with an umbrella and changed the whole family.","Mary Poppins",["Mrs. Doubtfire","Matilda"],"Няня прилетела с зонтиком и изменила всю семью."],
["a2","A father lost his job at home, so he put on a dress and became the nanny.","Mrs. Doubtfire",["Mary Poppins","Tootsie"],"Отец потерял работу, надел платье и стал няней собственных детей."],
["a2","A man was on an island for four years. His only friend was a ball.","Cast Away",["Life of Pi","The Terminal"],"Мужчина провёл на острове четыре года. Единственным другом был мяч."],
["a2","A little lion lost his father and ran away, but later he came back.","The Lion King",["Bambi","Madagascar"],"Львёнок потерял отца и убежал, но потом вернулся."],
["a2","A thief found an old lamp, and there was somebody very funny inside.","Aladdin",["Ali Baba","Night at the Museum"],"Воришка нашёл старую лампу, а внутри кто-то очень смешной."],
["a2","A student in glasses read somebody else's notes for hours. He didn't notice that he was in her flat!","Operation Y",["Office Romance","The Terminal"],"Студент в очках часами читал чужой конспект и не заметил, что сидит у неё дома!"]
];
/* Кто в сплетне: вымышленные звёзды, чтобы никого не обидеть */
LAB.news = {
  who:[["the actress Bella Storm","актриса Белла Сторм"],["the singer Leo Velvet","певец Лео Вельвет"],["the director Boris Kadrov","режиссёр Борис Кадров"],["the ballerina Zoya Pirouette","балерина Зоя Пируэт"],["the famous cook Marco Pepperoni","знаменитый повар Марко Пепперони"],["the TV host Alina Mikrofonova","телеведущая Алина Микрофонова"],["the opera star Rosa Forte","оперная звезда Роза Форте"],["the handsome Max Diamond","красавец Макс Даймонд"]],
  now:[["has a secret cat","тайно держит кота"],["is in love with a dentist","влюблён в стоматолога"],["sleeps in a hat","спит в шляпе"],["eats soup for breakfast","ест суп на завтрак"],["can't swim","не умеет плавать"],["has forty-seven umbrellas","имеет сорок семь зонтов"],["wants to be a farmer","хочет стать фермером"],["never opens letters","никогда не открывает письма"]],
  was:[["bought an island by mistake","по ошибке купил остров"],["married a neighbour in secret","тайно женился на соседке"],["left the party through the window","ушёл с вечеринки через окно"],["sang in the metro for free","бесплатно пел в метро"],["lost a crown in a taxi","потерял корону в такси"],["cooked dinner for sixty fans","приготовил ужин на шестьдесят поклонников"],["had a fight with a robot","подрался с роботом"],["fell asleep on the red carpet","уснул на красной дорожке"]],
  where:[["in Nalchik","в Нальчике"],["in a small café","в маленьком кафе"],["at the airport","в аэропорту"],["next to the pharmacy","возле аптеки"],["at the dacha","на даче"],["in the hotel kitchen","на кухне отеля"],["on a night train","в ночном поезде"],["at my hairdresser's","у моей парикмахерши"]],
  why:[["because it was raining","потому что шёл дождь"],["for money","ради денег"],["for love, of course","конечно, из-за любви"],["and nobody knows why","и никто не знает почему"],["to surprise the journalists","чтобы удивить журналистов"],["because of a bad haircut","из-за неудачной стрижки"]]
};
/* Фразы, без которых сплетня не сплетня */
LAB.gossip = [
["a1",[["Guess what!","Угадай что!"],["Really?","Правда?"],["No way!","Не может быть!"],["Is it true?","Это правда?"],["It's a secret.","Это секрет."],["I don't know, but…","Я не знаю, но…"]]],
["a2",[["Have you heard the news?","Слышала новость?"],["You won't believe it!","Ты не поверишь!"],["Who told you that?","Кто тебе сказал?"],["Don't tell anybody.","Никому не говори."],["Are they still together?","Они ещё вместе?"],["I read it somewhere.","Я где-то читала."]]],
["b1",[["Apparently, they've split up.","Говорят, они расстались."],["Between you and me, …","Между нами, …"],["It's just a rumour.","Это всего лишь слух."],["I'm not one to gossip, but…","Я не сплетница, но…"],["That explains a lot.","Это многое объясняет."],["What a scandal!","Какой скандал!"]]],
["b2",[["Take it with a pinch of salt.","Не принимай за чистую монету."],["I heard it through the grapevine.","Сорока на хвосте принесла."],["There's no smoke without fire.","Нет дыма без огня."],["Let's give them some privacy.","Давай не лезть в их жизнь."],["It was blown out of proportion.","Это раздули."],["My lips are sealed.","Я — могила."]]]
];
/* Ещё фильмы для киноклуба */
LAB.film.push(
["a1","Shrek","Шрек",2001,"Осёл болтает без остановки, зато Шрек отвечает коротко и ясно.","Каким бывает герой сказки? Пять прилагательных.","Ловите команды: go, stop, look, wait. Сколько насчитали?","Опишите Шрека так, чтобы в него влюбились."],
["a1","Frozen","Холодное сердце",2013,"Сёстры, снег и песни, где каждое слово тянут по секунде.","Вспомните слова о погоде и зиме.","Выберите одну песню и подпевайте по титрам.","Напишите письмо от одной сестры другой."],
["a1","Winnie the Pooh","Винни-Пух",2011,"Самая неторопливая речь в кино и мёд в каждой сцене.","Что любит Винни? А вы? По три предложения.","Повторяйте за Пухом: он говорит медленно.","Составьте меню на день рождения ослика."],
["a1","Home Alone","Один дома",1990,"Понятно без слов, а слова домашние: дверь, кухня, пицца.","Назовите десять предметов в своём доме.","Нажимайте паузу и говорите, где стоит Кевин.","Придумайте три ловушки для своей квартиры."],
["a1","Babe","Бэйб: Четвероногий малыш",1995,"Поросёнок, который вежлив со всеми. Отличный учитель слова please.","Каких животных с фермы вы знаете по-английски?","Записывайте вежливые фразы Бэйба.","Поговорите с Арчи так же вежливо, как Бэйб с овцами."],
["a1","The Diamond Arm","Бриллиантовая рука",1969,"Смотрим по-русски, говорим по-английски: сюжет вы и так знаете.","Кто главный герой? Опишите его тремя словами.","Ставьте на паузу и называйте, что видите: man, car, hotel, hat.","Объясните иностранцу по-английски одну шутку из фильма."],
["a1","The Irony of Fate","Ирония судьбы",1975,"Наш новогодний фильм как тренажёр: дом, дверь, ключ, рыба.","Опишите свою новогоднюю ночь пятью предложениями.","Каждые полчаса говорите одну фразу о том, что происходит.","Расскажите сюжет американцу за шесть предложений."],
["a2","The Terminal","Терминал",2004,"Герой учит английский вместе с вами, прямо в аэропорту.","Какие слова нужны в аэропорту? Вспомните десять.","Отмечайте ошибки Виктора и исправляйте их.","Напишите три совета тем, кто учит язык после пятидесяти."],
["a2","Notting Hill","Ноттинг-Хилл",1999,"Книжный магазин, синяя дверь и очень вежливый Хью Грант.","Что вы сказали бы звезде в своём магазине?","Запишите пять извинений: их тут десятки.","Сыграйте интервью, где герой притворяется журналистом."],
["a2","Pretty Woman","Красотка",1990,"Магазины, отель, ресторан: половина разговорника в одном фильме.","Вспомните фразы для магазина.","Сцена в бутике: повторите реплики за героиней.","Напишите отзыв от имени продавщицы, которая ошиблась."],
["a2","Mamma Mia!","Мамма миа!",2008,"Греция, свадьба и песни, которые вы знаете наизусть.","Какие песни ABBA вы помните? О чём они?","Пойте. Это и есть задание.","Пригласите трёх гостей на свою вечеринку. Три разных письма."],
["a2","Mrs. Doubtfire","Миссис Даутфайр",1993,"Один актёр, много голосов: тренировка для уха.","Какой должна быть хорошая няня?","Найдите сцену в ресторане и перескажите её.","Напишите объявление: семья ищет няню."],
["a2","Groundhog Day","День сурка",1993,"Одни и те же сцены по многу раз. Лучший повтор в истории кино.","Какой день вы согласились бы прожить дважды?","К третьему повтору говорите реплики раньше героев.","Опишите один день: как прошёл и как вы переделали бы его."],
["a2","Moscow Does Not Believe in Tears","Москва слезам не верит",1980,"Смотрим по-русски, а рассказываем по-английски, в прошедшем времени.","Кто из трёх подруг вам ближе?","После каждой части подведите итог одной фразой.","Расскажите историю Катерины за две минуты."],
["a2","Office Romance","Служебный роман",1977,"Людмила Прокофьевна заслужила английскую версию.","Опишите идеального начальника.","Замечайте, как меняется героиня: She used to… Now she…","Напишите служебную записку Новосельцева о любви."],
["b1","The Holiday","Отпуск по обмену",2006,"Два дома, две страны и очень живой современный язык.","Хотели бы вы обменяться домом? С кем?","Сравнивайте британку и американку: слова, темп.","Напишите объявление об обмене вашей квартиры."],
["b1","Roman Holiday","Римские каникулы",1953,"Чистая старая речь и Одри Хепбёрн.","Что вы сделали бы за один тайный день в Риме?","Отметьте момент, когда герой решает молчать.","Напишите заметку, которую журналист так и не сдал."],
["b1","Some Like It Hot","В джазе только девушки",1959,"Диалоги острые, но короткие. Последняя реплика вошла в историю.","Чем английское название отличается от русского?","Выпишите три шутки, которые поняли без перевода.","Перескажите сюжет от лица Дафны."],
["b2","Casablanca","Касабланка",1942,"Каждую вторую фразу цитируют до сих пор, а самую известную никто не произносил.","Что вы знаете о «Касабланке»?","Найдите сцену с пианистом: что говорят на самом деле?","Правильно ли поступил герой? Два довода за, один против."],
["b2","Julie & Julia","Джули и Джулия",2009,"Кухня, блог и Мерил Стрип с самым узнаваемым голосом.","Чему вы научились бы за 365 дней?","Как меняется речь Стрип? Попробуйте спародировать.","Напишите первую запись в блоге о своих 365 днях."]
);
/* Темы, выборы, табу, роли, кто-что-если: звёзды и сплетни */
LAB.talk.push(
["a1","Любимая звезда",["Who is your favourite star?","What films do you like?","Is your star tall, smart or funny?"]],
["a1","Кино дома",["Do you like films at home or at the cinema?","What do you eat with a film?","What film can you watch every year?"]],
["a1","Звезда у нас в городе",["A star is in your city. Where does she go?","What does she eat here?","What do you say to her?"]],
["a2","Встреча со звездой",["Have you ever seen a famous person?","Who would you like to have dinner with?","What are you going to ask?"]],
["a2","Сплетни на работе",["Do people gossip at your work?","What was the funniest rumour about you?","How do you answer gossip?"]],
["a2","Кино моей молодости",["What film did you see many times?","Who was the most handsome actor?","Has the cinema changed?"]],
["b1","Развод века",["Why do we follow the love lives of stars?","Should children of famous people be in the news?","Would you like to be famous for one week?"]],
["b2","Цена славы",["Do celebrities give up their right to privacy?","Is gossip ever useful?","Whose reputation do you find overrated, and why?"]]);
LAB.rather.push(["a1","have dinner with a singer or have dinner with an actor"],["a1","be a star or be the friend of a star"],["a1","watch an old film or watch a new film"],["a2","play the main part or write the story"],["a2","know all the gossip or have no gossip about you"],["a2","live in a comedy or live in a detective film"],["b1","be famous and poor or be rich and unknown"],["b2","have your diary published or have your biography invented"]);
LAB.taboo.push(["a1","film",["watch","cinema","TV"]],["a1","star",["famous","sky","night"]],["a1","song",["sing","music","word"]],["a2","actor",["film","play","famous"]],["a2","wedding",["dress","love","husband"]],["a2","photo",["picture","camera","phone"]],["b1","gossip",["talk","secret","people"]],["b2","reputation",["people","think","good"]]);
LAB.role.push(
["a1","Автограф","Любимая звезда пьёт кофе за соседним столиком","Познакомьтесь и попросите автограф",["Excuse me, are you…?","I love your films!","Can I have…, please?"]],
["a1","Билет в кино","Вы у кассы, места остались только в первом ряду","Купите два билета и что-нибудь к чаю",["Two tickets, please.","How much is…?","Is there a seat near…?"]],
["a2","Подруга и новость","Подруга узнала, что соседка вышла замуж за актёра","Вытяните из неё все подробности",["Have you heard…?","Who told you?","What was she wearing?"]],
["a2","На красной дорожке","Вы репортёр, у вас минута на звезду","Задайте четыре вопроса и сделайте комплимент",["You look amazing!","What are you working on?","Who made your dress?"]],
["b1","Опровержение","Газета написала, что вы продаёте Арчи","Вежливо и твёрдо опровергните слух",["I'd like to make it clear that…","It's simply not true.","I would appreciate it if…"]]);
LAB.emo.push(["🐻🎩🍊","Paddington",["Winnie the Pooh","Babe"]],["🐷🐑🌾","Babe",["Paddington","Shrek"]],["❄️👭🎶","Frozen",["Cinderella","Mamma Mia!"]],["🐟🎅✈️🏠","The Irony of Fate",["Home Alone","Cast Away"]],["🚢💎🦾","The Diamond Arm",["Titanic","Pirates of the Caribbean"]],["📚🚪💙🌟","Notting Hill",["Pretty Woman","The Holiday"]],["🏝️🏐🪓","Cast Away",["Lost","Up"]],["👵👨🧹","Mrs. Doubtfire",["Mary Poppins","Home Alone"]],["🗽✈️🧳📖","The Terminal",["Casablanca","Up"]],["💃🇬🇷👰","Mamma Mia!",["Frozen","Roman Holiday"]]);
/* Творческая копилка: задания на каждый день, даже для самого начала */
LAB.idea = [
["a1","Дом с подписями","Наклейте на десять вещей в доме бумажки с английскими словами. Три дня здоровайтесь с ними вслух.",["Hello, door!","This is my table.","Good night, lamp!"]],
["a1","Пять чувств за чаем","Опишите свою чашку чая: цвет, вкус, тепло.",["It is hot.","It is black.","I like it."]],
["a1","Арчи говорит","Сфотографируйте Арчи и придумайте ему реплику в облачке.",["I am hungry.","Where is my dinner?","I love you."]],
["a1","Алфавит вокруг","Найдите вокруг предметы на буквы своего имени: Z, H, A, N, E, T, T, A. Хотя бы пять.",["A — apple.","N — number.","T — table."]],
["a1","Рисунок под диктовку","Нарисуйте: a big house, two trees, a small dog, a red car, the sun. Потом продиктуйте рисунок кому-нибудь ещё.",["There is…","There are two…","It is near…"]],
["a1","Цветной день","Весь день замечайте один цвет. Вечером назовите пять предметов.",["The bag is green.","I have a green cup.","My favourite green thing is…"]],
["a1","Открытка от фикуса","Бенжамин стоит у окна весь день. Что он видит? Напишите от его имени.",["I am Benjamin.","I see…","I need water!"]],
["a1","Кулинарное шоу","Готовьте что угодно и комментируйте, как на телевидении.",["This is an egg.","I need some salt.","It is delicious!"]],
["a1","Три правды и одна ложь","Назовите четыре факта о себе. Один выдумайте. Пусть Даяна угадает какой.",["I have…","I can…","I like…"]],
["a1","Песня из десяти слов","Возьмите десять слов урока и спойте их на любой мотив.",["Good morning, good morning…","I love…","La-la-la"]],
["a1","Гид по кухне","Проведите туриста по своей кухне за одну минуту.",["Welcome!","This is…","On the left there is…"]],
["a1","Скрытая камера","Посмотрите пять минут в окно и доложите, кто что делает.",["A man is walking.","Two women are…","A dog is running."]],
["a2","Фото с историей","Возьмите старую фотографию. Где это, кто рядом, что случилось через пять минут?",["This photo was taken in…","I was wearing…","Then…"]],
["a2","Интервью с вещью","Возьмите интервью у предмета, который живёт у вас дольше всех.",["How long have you been here?","What have you seen?","Do you like me?"]],
["a2","Письмо в бутылке","Напишите тому, кто найдёт бутылку на другом берегу.",["If you find this letter…","I live in…","Please write to…"]],
["a2","Реклама обычного","Продайте самую скучную вещь в доме: скрепку, носок, крышку.",["You have never seen…","It is cheaper than…","Buy it today!"]],
["a2","Правила дома","Семь правил вашего дома, из них два смешных.",["You must…","You mustn't…","You don't have to…"]],
["a2","Прогноз для друзей","Составьте прогноз погоды для Арчи, фикуса и Жан Рено.",["Tomorrow Archie will…","There will be a lot of…","It might…"]],
["a2","Перевёрнутая сказка","Расскажите «Красную Шапочку» глазами волка.",["I was walking when…","She told me…","I didn't want to…"]],
["a2","Музей одного дня","Выберите три предмета сегодняшнего дня и напишите к ним таблички, как в музее.",["This cup was used by…","It was found…","Nobody knows why…"]],
["b1","Совет самой себе","Запишите голосом три совета себе двадцатилетней.",["If I were you…","I wish you knew…","Don't worry about…"]],
["b1","Новости двора","Выпуск новостей о вашем дворе: погода, культура, происшествия.",["Residents say that…","It has been reported…","And now the weather."]],
["b2","Две стороны","Защитите мнение, с которым не согласны. Две минуты.",["One could argue that…","What is often forgotten is…","Nevertheless…"]],
["b2","Некролог привычке","Попрощайтесь торжественной речью с привычкой, от которой избавились.",["We are gathered here…","It will be remembered for…","It is survived by…"]]
];
