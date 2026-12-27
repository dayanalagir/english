/* Сплетни к чаю: правдивые истории о звёздах и кино, по одной к уроку. Факты проверены, слухи названы слухами.
   STAR(урок, вид, название, перевод, текст). Вид: our — наши звёзды, world — зарубежные, film — кино.
   Строка: English | перевод.  ? вопрос | верно | неверно | неверно.  ! say или write | название задания | что сделать | опора; опора; опора */
window.STARS = {}; window.STAR = (id, kind, en, ru, txt) => { const L=txt.trim().split("\n").map(x=>x.split("|").map(y=>y.trim())), g=c=>L.filter(x=>x[0][0]===c).map(x=>[x[0].slice(1).trim(),...x.slice(1)]); const c=g("!")[0]; STARS[id] = { id, kind, en, ru, s:L.filter(x=>!"?!".includes(x[0][0])), q:g("?").map(x=>[x[0],x.slice(1)]), cr:{ k:c[0], t:c[1], p:c[2], c:c[3].split(";").map(y=>y.trim()) } }; };
STAR(1,"world","Hello from Adele","Hello от Адель",`
Hello! Good evening! | Здравствуйте! Добрый вечер!
Hello is a song. | Hello — это песня.
Adele is fine, thank you. | У Адель всё хорошо, спасибо.
Goodbye, Adele! | До свидания, Адель!
? Что такое Hello у Адель? | Песня | Фильм | Книга
! say | Пять голосов | Скажите Hello! пять раз: как звезда, как шпион, как бабушка, шёпотом и так, будто вам звонит Голливуд. | Hello!; Good evening!; Thank you!`);
STAR(2,"world","Three cats","Три кошки",`
Her name is Taylor Swift. | Её зовут Тейлор Свифт.
A dog? No. A cat? Yes! | Собака? Нет. Кошка? Да!
Cat one: Meredith. | Кошка первая: Мередит.
Cat two: Olivia. | Кошка вторая: Оливия.
Cat three: Benjamin Button. | Кот третий: Бенджамин Баттон.
? Кто живёт у Тейлор Свифт? | Кошки | Собаки | Попугай
! say | Звезда по буквам | Продиктуйте по буквам имя любимой звезды, как для пропуска на съёмки. Потом своё. | My name is…; Spell it, please.; Again, please.`);
STAR(3,"our","The king from Varna","Король из Варны",`
Hello! My name is Philipp. | Здравствуйте! Меня зовут Филипп.
I am from Varna. It is a city in Bulgaria. | Я из Варны. Это город в Болгарии.
Moscow is my city too. | Москва тоже мой город.
Who am I? Philipp Kirkorov! | Кто я? Филипп Киркоров!
? Откуда родом Филипп Киркоров? | Из Болгарии | Из Италии | Из Грузии
! say | Кто я? | Станьте звездой на полминуты: назовите город и профессию, но не имя. Пусть Даяна угадает. | I am from…; I am a…; Who am I?`);
STAR(4,"world","Three brothers","Три брата",`
This is a family from Australia. | Это семья из Австралии.
Luke, Chris and Liam are brothers. | Люк, Крис и Лиам — братья.
Chris is Thor in the film. | Крис — это Тор в кино.
His brothers are actors too. | Его братья тоже актёры.
Their mother has three sons and no daughters. | У их мамы три сына и ни одной дочери.
? Сколько братьев Хемсворт? | Трое | Двое | Пятеро
! say | Звёздная семья | Представьте свою семью как на премьере: ведущий объявляет каждого. Преувеличивать можно. | This is my husband.; This is my beautiful daughter.; I love my family.`);
STAR(5,"world","Tall and kind","Высокая и добрая",`
She is from Australia, and she is tall. | Она из Австралии, и она высокая.
She is one metre eighty! | Её рост метр восемьдесят!
Her name is Nicole. | Её зовут Николь.
Tom, her first husband, is not so tall. | Том, её первый муж, не такой высокий.
Who is she? Nicole Kidman. | Кто она? Николь Кидман.
? Чем заметна Николь на красной дорожке? | Ростом | Голосом | Шляпой
! say | Угадай звезду | Загадайте звезду и опишите её четырьмя словами. Даяна угадывает. | She is tall.; He is smart.; He is kind and beautiful.; Who is he?`);
STAR(6,"world","Ten years old","Десять лет",`
Tatum is ten years old. | Татум десять лет.
Her father is an actor. | Её отец актёр.
And Tatum is in the film too! | И Татум тоже в фильме!
Her film is Paper Moon. | Её фильм — «Бумажная луна».
And now she has an Oscar. At ten! | И вот у неё «Оскар». В десять лет!
? Сколько лет было Татум О'Нил, когда она получила «Оскар»? | Десять | Двадцать | Двенадцать
! say | Номер для звезды | Продиктуйте поклоннику выдуманный номер телефона и возраст трёх воображаемых звёзд. | My phone number is…; She is twenty years old.; One, two, three…`);
STAR(7,"world","This is a Birkin","Это Биркин",`
This is a bag, and that is Jane. | Это сумка, а то Джейн.
Jane Birkin is an actress from London. | Джейн Биркин — актриса из Лондона.
Her bag is big, and it is black. | Её сумка большая и чёрная.
The name of the bag is Birkin too! | Сумку тоже зовут Биркин!
The price? Ten million dollars. | Цена? Десять миллионов долларов.
? В честь кого названа сумка? | В честь актрисы | В честь города | В честь магазина
! say | Аукцион | Возьмите три вещи из сумки и продайте их как реликвии великой звезды: This is the phone of Zhanetta! | This is a…; That is the key of…; It is very old!`);
STAR(8,"film","Home Alone","Один дома",`
There is a big house in this film. | В этом фильме есть большой дом.
There are five bedrooms and a big kitchen. | Там пять спален и большая кухня.
There is one small boy, and his name is Kevin. | Там один маленький мальчик, его зовут Кевин.
Where is his family? Not at home! | Где его семья? Не дома!
And there are two bad men at the door. | А у двери двое плохих мужчин.
? Кто остался дома? | Кевин | Его мама | Собака
! say | Дом звезды | Проведите экскурсию по своей квартире, будто снимаете программу о доме знаменитости. | Welcome to my house!; There is a…; This is my favourite room.`);
STAR(9,"world","The white dress","Белое платье",`
She has blue eyes and a white dress. | У неё голубые глаза и белое платье.
Her name is Marilyn Monroe. | Её зовут Мэрилин Монро.
In the film the dress goes up, up, up! | В фильме платье летит вверх, вверх, вверх!
The dress is old, but it is beautiful. | Платье старое, но красивое.
Now it has a new home and a big price. | Теперь у него новый дом и большая цена.
? Какого цвета знаменитое платье? | Белое | Красное | Зелёное
! say | Красная дорожка | Опишите, в чём вы идёте на «Оскар»: платье, цвет, сумка, туфли. Можно в тапочках. | I have a red dress.; It is new.; My bag is black.`);
STAR(10,"film","The same day","Один и тот же день",`
Phil gets up at six o'clock every day. | Фил встаёт в шесть часов каждый день.
He goes to the same café and drinks coffee. | Он идёт в то же кафе и пьёт кофе.
He sees the same people. | Он видит тех же людей.
He goes to bed, and it is the same day again! | Он ложится спать, и снова тот же день!
The film is Groundhog Day. | Фильм — «День сурка».
? Что происходит с Филом? | Один и тот же день повторяется | Он всё время спит | Он опаздывает
! say | Мой день сурка | Расскажите о своём обычном дне так, будто он повторяется в сотый раз. | Every day I get up at…; Again I drink…; I usually…`);
STAR(11,"film","Four minutes past ten","Четыре минуты одиннадцатого",`
What time is it in this film? | Который час в этом фильме?
It is always four minutes past ten in the evening. | Там всегда четыре минуты одиннадцатого вечера.
The big clock doesn't work. | Большие часы не работают.
A young man has a car and one minute. | У молодого человека есть машина и одна минута.
Is he late? No, he is home! | Он опоздал? Нет, он дома!
The film is Back to the Future. | Фильм — «Назад в будущее».
? Какой это фильм? | «Назад в будущее» | «Золушка» | «Титаник»
! write | Расписание звезды | Составьте расписание капризной звезды на один день. Пять строчек со временем. | At eleven she gets up.; At half past twelve…; In the evening…`);
STAR(12,"our","The boss","Начальница",`
Lyudmila is a boss in Moscow. | Людмила — начальница в Москве.
She works on Monday, Tuesday, Wednesday, Thursday and Friday. | Она работает в понедельник, вторник, среду, четверг и пятницу.
She is always busy and never smiles. | Она всегда занята и никогда не улыбается.
Then she has a new dress and new eyes. | А потом у неё новое платье и новые глаза.
Love comes to work too! | Любовь приходит и на работу!
The film is Office Romance. | Фильм — «Служебный роман».
? Какой это фильм? | «Служебный роман» | «Карнавальная ночь» | «Афоня»
! say | Сплетня в лифте | Шёпотом расскажите про выдуманного коллегу: что он делает каждый день недели. | On Monday he…; She never…; She always drinks tea with…`);
STAR(13,"our","The famous fish","Знаменитая рыба",`
It is New Year in Moscow or in Leningrad. | Новый год то ли в Москве, то ли в Ленинграде.
There is some fish on the table. | На столе есть рыба.
A man in a big hat eats it. | Её ест мужчина в большой шапке.
He is not happy. It needs salt, and more! | Он недоволен. Нужна соль, и не только!
We know the film, and we know the fish. | Мы знаем фильм, и мы знаем рыбу.
? Чего не хватает рыбе? | Соли | Масла | Мёда
! say | Ресторанный критик | Попробуйте что-нибудь на кухне и вынесите приговор, как Ипполит. | It needs some salt.; This is not cheese.; There is no butter here!`);
STAR(14,"film","What does Amélie like?","Что любит Амели?",`
Amélie is from Paris, and she works in a café. | Амели из Парижа, она работает в кафе.
She likes small things. | Она любит маленькие вещи.
She likes her cake with a spoon: crack! | Она любит десерт ложечкой: хрусь!
She doesn't like old films with bad drivers. | Она не любит старые фильмы с плохими водителями.
Do you like Amélie? Yes, I do! | Вам нравится Амели? Да!
? Что любит Амели? | Маленькие радости | Большие машины | Шумные праздники
! write | Как Амели | Составьте два списка: пять мелочей, которые вы любите, и три, которых терпеть не можете. | I like hot tea in the morning.; I don't like…; My favourite…`);
STAR(15,"film","Breakfast in a black dress","Завтрак в чёрном платье",`
It is early morning in New York. | Раннее утро в Нью-Йорке.
A woman in a black dress has a cup of coffee and a cake. | У женщины в чёрном платье чашка кофе и пирожное.
She looks at the window of an expensive shop. | Она смотрит в витрину дорогого магазина.
I'd like that, please, say her eyes. | Мне вот это, пожалуйста, говорят её глаза.
The actress is Audrey Hepburn. | Актриса — Одри Хепбёрн.
The shop is Tiffany's. | Магазин — «Тиффани».
? Что в руках у героини? | Кофе и пирожное | Меню и ручка | Чай и мёд
! say | Звезда в кафе | Сыграйте двоих: капризную звезду и очень вежливого официанта. | I'd like a glass of water, but hot.; Here you are.; How much is it?`);
STAR(16,"our","From worker to boss","От работницы до директора",`
Katya works in a factory. She has no money and a small daughter. | Катя работает на заводе. У неё нет денег и есть маленькая дочь.
Then twenty years go by in one night. | Потом за одну ночь проходит двадцать лет.
Now she is the boss, and she has a big company of people. | Теперь она директор, и под её началом много людей.
Her job is important, but her home is quiet. | Работа у неё важная, а дома тихо.
And then she meets a man on a train. | И тут она встречает мужчину в электричке.
The film has an Oscar! | У фильма есть «Оскар»!
? Какой это фильм? | «Москва слезам не верит» | «Служебный роман» | «Весна на Заречной улице»
! say | Леди-босс даёт интервью | Журналист спрашивает, вы отвечаете. Сыграйте обоих. | What do you do?; I am the boss of…; My team is…; My secret is…`);
STAR(17,"world","He can't read music","Он не читает ноты",`
He can sing, and he can play the guitar and the piano. | Он умеет петь, играть на гитаре и на пианино.
He can write a very beautiful song. | Он умеет писать очень красивые песни.
But he can't read music! | Но нот он не читает!
Can you understand that? | Можете это понять?
His name is Paul, and his team is the Beatles. | Его зовут Пол, его команда — «Битлз».
? Чего не умеет Пол Маккартни? | Читать ноты | Петь | Играть на пианино
! say | Кастинг | Вы на пробах в мюзикл. Расскажите, что умеете, и честно признайтесь в одном «не умею». | I can sing, but…; I can dance very well.; I can't…, but I can learn!`);
STAR(18,"film","Home, phone","Дом, телефон",`
He is small, and he has big blue eyes. | Он маленький, у него большие голубые глаза.
He is not from this planet. | Он не с этой планеты.
A boy gives him food and a bed. | Мальчик даёт ему еду и постель.
He can say two important words: home and phone. | Он умеет говорить два важных слова: дом и телефон.
He wants to call his family. | Он хочет позвонить своей семье.
Who is he? He is E.T. | Кто он? Инопланетянин из фильма Спилберга.
? Чего хочет герой? | Позвонить домой | Купить дом | Спать
! say | Звонок звезде | Вам ответил автоответчик любимой звезды. Оставьте сообщение, у вас полминуты. | Hello, this is Zhanetta.; Please call me tomorrow.; I have a message for you.`);
STAR(19,"our","Walking in Moscow","Прогулка по Москве",`
A young man from Siberia walks in Moscow. | Молодой человек из Сибири гуляет по Москве.
There is a street, a park, a shop and a station. | Улица, парк, магазин, вокзал.
In one shop he meets Alyona. | В одном магазине он знакомится с Алёной.
He has only one day between two planes. | У него всего один день между двумя самолётами.
At the end he sings in the metro. | В конце он поёт в метро.
Everybody in Russia knows this song. | Эту песню в России знают все.
? Где герой поёт в конце? | В метро | В парке | В самолёте
! say | Папарацци | Вы следите за звездой в своём городе. Докладывайте шёпотом, где она. | She is near the bank.; Now she is in the park.; She is between two trees!`);
STAR(20,"film","Big mistake","Большая ошибка",`
Vivian wants to buy a dress. | Вивиан хочет купить платье.
It is too expensive, say the women in the shop. | Это слишком дорого, говорят женщины в магазине.
The next day she has new shoes, a big hat and a lot of bags. | На следующий день у неё новые туфли, большая шляпа и много пакетов.
She goes back to the same shop and smiles. | Она возвращается в тот же магазин и улыбается.
Julia Roberts is great in this film. | Джулия Робертс в этом фильме великолепна.
The film is Pretty Woman. | Фильм — «Красотка».
? Зачем Вивиан вернулась в магазин? | Показать, кого они упустили | Вернуть туфли | Попросить работу
! say | Шопинг со звездой | Вы стилист. Одевайте звезду вслух и спорьте с ней о цене. | Try on this…; It is too big!; How much is it? Three hundred? Too cheap!`);
STAR(21,"film","Roman Holiday","Римские каникулы",`
A princess is in Rome, and she is tired. | Принцесса в Риме, и она устала.
At night she goes out and walks alone. | Ночью она выходит и гуляет одна.
A journalist helps her, but he knows who she is. | Ей помогает журналист, но он знает, кто она.
They take his scooter. Turn left! Turn right! Stop! | Они едут на его мотороллере. Налево! Направо! Стой!
It is one day of real life. | Это один день настоящей жизни.
Audrey Hepburn has an Oscar for this film. | За этот фильм у Одри Хепбёрн «Оскар».
? Кто герой, который ей помогает? | Журналист | Водитель автобуса | Принц
! say | Побег от фанатов | Вы за рулём, рядом звезда, сзади папарацци. Командуйте водителю. | Turn left!; Go straight!; Stop near the museum!; Take that street!`);
STAR(22,"film","Life at the airport","Жизнь в аэропорту",`
Viktor is at the airport in New York. | Виктор в аэропорту Нью-Йорка.
He has a ticket and a passport, but his passport doesn't work now. | У него есть билет и паспорт, но паспорт теперь не действует.
He can't go to the city, and he can't go home. | Он не может пойти в город и не может вернуться домой.
So he eats, works and sleeps at the airport. | И он ест, работает и спит в аэропорту.
He learns English there, word by word. | Там он учит английский, слово за словом.
Tom Hanks plays Viktor in The Terminal. | Виктора в «Терминале» играет Том Хэнкс.
? Что Виктор делает в аэропорту? | Живёт и учит английский | Продаёт билеты | Ищет чемодан
! write | Чемодан звезды | Что лежит в чемодане вашей любимой звезды? Составьте список из шести предметов и один странный объясните. | In her suitcase there is…; She would like to…; Why? Because…`);
STAR(23,"world","Home is a hotel","Дом — это отель",`
Coco Chanel has a beautiful flat in Paris. | У Коко Шанель красивая квартира в Париже.
But she doesn't sleep there! | Но она там не спит!
She sleeps in a room at the Ritz hotel. | Она спит в номере отеля «Ритц».
Every morning she walks to work. It is one minute. | Каждое утро она идёт на работу. Это минута.
She does it for more than thirty years. | И так больше тридцати лет.
? Где жила Коко Шанель? | В отеле | В магазине | На море
! say | Звезда заселяется | Сыграйте администратора и невозможную звезду с пятью просьбами. | I have a reservation.; The shower doesn't work!; I would like a quiet room for my dog.`);
STAR(24,"world","Yesterday and eggs","Yesterday и яичница",`
Paul McCartney had a dream, and there was music in it. | Полу Маккартни приснился сон, и в нём была музыка.
In the morning he remembered it. | Утром он её помнил.
But he had no words for the song. | Но слов для песни у него не было.
So the first name of the song was Scrambled Eggs! | Поэтому сначала песня называлась «Яичница»!
Then he found a better word: yesterday. | Потом он нашёл слово получше: yesterday.
It was a great day for music and a bad day for eggs. | Это был великий день для музыки и плохой для яиц.
? Как сначала называлась песня Yesterday? | «Яичница» | «Сон» | «Доброе утро»
! say | Перепойте песню | Возьмите любую мелодию и спойте её со словами из вашего вчерашнего меню. | Yesterday I had…; It was delicious.; There was some fish…`);
STAR(25,"our","The diamond arm","Бриллиантовая рука",`
Look at this scene. | Посмотрите на эту сцену.
A man is walking in a hot southern city. | Мужчина идёт по жаркому южному городу.
He is wearing a hat and looking for a pharmacy. | На нём шляпа, он ищет аптеку.
Now he is falling, and he is saying one funny word. | Вот он падает и говорит одно смешное слово.
Two men are putting gold on his arm. | Двое мужчин накладывают ему на руку золото.
Yuri Nikulin is playing this quiet hero. | Этого тихого героя играет Юрий Никулин.
? Что ищет герой? | Аптеку | Отель | Банк
! say | Прямой репортаж | Включите любимый фильм без звука и минуту комментируйте, что происходит на экране. | He is wearing…; She is smiling.; Right now they are…`);
STAR(26,"our","One night, one star","Одна ночь, одна звезда",`
Lyudmila Gurchenko was born in Kharkov in 1935. | Людмила Гурченко родилась в Харькове в 1935 году.
Her father was a musician, and he loved her songs. | Её отец был музыкантом и любил её песни.
She went to Moscow and studied to be an actress. | Она поехала в Москву учиться на актрису.
In 1956 she sang about five minutes before New Year. | В 1956 году она спела про пять минут до Нового года.
She was only twenty-one, and she became a star. | Ей был всего двадцать один год, и она стала звездой.
The film was Carnival Night. | Это был фильм «Карнавальная ночь».
? Кем был отец Гурченко? | Музыкантом | Режиссёром | Врачом
! write | Биография звезды по имени вы | Напишите свою биографию как для киноэнциклопедии. Пять предложений, одно можно приукрасить. | She was born in…; She studied…; Then she became…`);
STAR(27,"world","Where was Agatha?","Где была Агата?",`
In December 1926 Agatha Christie left her house and didn't come back. | В декабре 1926 года Агата Кристи вышла из дома и не вернулась.
People found her car, but they didn't find her. | Машину нашли, а её нет.
Eleven days later she was at a quiet hotel. | Через одиннадцать дней она оказалась в тихом отеле.
Did she have a different name there? Yes, she did. | Она жила там под другим именем? Да.
Why did she do it? She didn't tell anybody. | Почему она это сделала? Она никому не рассказала.
It is her best mystery, and it has no answer. | Это её лучший детектив, и в нём нет ответа.
? Где нашли Агату Кристи? | В отеле | В машине | За границей
! say | Допрос с пристрастием | Вы детектив. Задайте Агате шесть вопросов с Did you, а потом ответьте за неё. | Did you take the train?; Where did you sleep?; Why didn't you call?`);
STAR(28,"world","Shoes and a bag","Туфли и сумка",`
The first Birkin bag is very expensive: ten million dollars. | Первая сумка «Биркин» очень дорогая: десять миллионов долларов.
But there are red shoes that are more expensive. | Но есть красные туфли, которые ещё дороже.
They are from an old film, The Wizard of Oz. | Они из старого фильма «Волшебник страны Оз».
Their price was higher than thirty million! | Их цена была выше тридцати миллионов!
They are smaller than the bag and much older. | Они меньше сумки и гораздо старше.
Are they the best shoes in the world? | Лучшие ли это туфли в мире?
? Что оказалось дороже? | Красные туфли | Сумка | Белое платье
! say | Битва звёзд | Сравните двух любимых актёров. Кто выше, смешнее, лучше? Докажите. | He is taller than…; She is better than…; The most beautiful is…`);
STAR(29,"world","A cheque from the future","Чек из будущего",`
Jim Carrey was young and had no money. | Джим Керри был молод и без денег.
But he had a big plan. | Но у него был большой план.
He took a cheque and wrote: ten million dollars, to Jim. | Он взял чек и написал: десять миллионов долларов, Джиму.
I am going to be a star, he thought. | Я стану звездой, думал он.
He had the cheque with him for years. | Чек был с ним много лет.
And he became one of the most famous comedians in the world! | И стал одним из самых знаменитых комиков мира!
? Кому был выписан чек? | Самому Джиму | Его другу | Банку
! write | Ваш чек из будущего | Выпишите себе чек, но не на деньги: на что угодно, с датой и подписью. | In June I am going to…; I am going to learn…; To Zhanetta, for…`);
STAR(30,"world","Not beautiful?","Некрасивая?",`
Young Meryl Streep wanted a part in King Kong. | Молодая Мерил Стрип хотела роль в «Кинг-Конге».
She is not beautiful, said the producer in Italian. | Она некрасивая, сказал продюсер по-итальянски.
But Meryl understood Italian! | Но Мерил понимала по-итальянски!
She answered him in his language, but she didn't get the part. | Она ответила ему на его языке, но роль не получила.
Now she has three Oscars. | Теперь у неё три «Оскара».
So you should learn languages. That is good advice! | Так что учить языки стоит. Вот хороший совет!
? Почему продюсеру стало неловко? | Мерил знала итальянский | Мерил заплакала | Он забыл её имя
! say | Совет от звезды | Вы ведёте колонку «Звезда отвечает». Дайте совет трём читательницам. | You should…; You shouldn't…; You have to…`);
