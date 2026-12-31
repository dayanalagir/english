/* К каждому модулю: T — темы созвона, Q — вопросы (англ|рус), K — задания на созвоне, S — самостоятельные задания, D — диктанты (название|текст).
   Дописывайте строки по образцу: они сами появятся и у мамы, и в кабинете Даяны */
window.MODX = {};
{ const L = s => s.trim().split("\n").map(x=>x.trim());
window.MX = (id,T,Q,K,S,D) => MODX[id] = { T:L(T), Q:L(Q).map(x=>x.split("|")), K:L(K), S:L(S), D:L(D).map(x=>x.split("|")) }; }

MX(1,`Знакомство: кто я и откуда
Как у нас здороваются утром, днём и вечером
Языки в нашей семье`,
`What is your name?|Как вас зовут?
How are you today?|Как вы сегодня?
Where are you from?|Откуда вы?
Are you a teacher?|Вы учительница?
Is Nalchik a big city?|Нальчик большой город?
How do you spell your name?|Как пишется ваше имя?`,
`Поздоровайтесь три раза: утром, вечером и перед сном
Продиктуйте по буквам своё имя, а Даяна запишет
Сыграйте: Даяна — актриса из Америки, вы знакомитесь в самолёте`,
`Скажите Good morning всем, кого встретите завтра утром
Напишите на бумажках шесть английских слов и наклейте на вещи дома
Произнесите своё имя по буквам без остановки, за десять секунд
Запишите голосом: I am…, I am from…, my language is…
Найдите дома пять предметов с английскими надписями и прочитайте их вслух`,
`Привет|Hello! I am Anna. I am from Russia.
Утро|Good morning! How are you? I am fine, thank you.
Книга и ручка|This is a book. This is a pen. My name is in the book.
Мой город|My city is nice. It is not big. I am happy here.
Кот|My cat is Tom. He is black. He is a good cat.
До свидания|Thank you for the tea. Good night! Goodbye!`);

MX(2,`Наша семья: кто есть кто
На кого похожи дети
Возраст, о котором не спрашивают`,
`Do you have a brother or a sister?|У вас есть брат или сестра?
What is your mother's name?|Как зовут вашу маму?
How old is your son?|Сколько лет вашему сыну?
Is your daughter tall?|Ваша дочь высокая?
Are you tired today?|Вы сегодня устали?
Who is the funniest in our family?|Кто у нас в семье самый смешной?`,
`Покажите в камеру семейное фото и представьте троих
Продиктуйте номер телефона по-английски
Даяна загадывает родственника, вы угадываете вопросами Is he…? Is she…?`,
`Нарисуйте семейное дерево и подпишите его по-английски
Напишите по два слова о каждом: kind, smart, tall, happy
Посчитайте ступеньки, чашки или машины по-английски до двадцати
Запишите голосом рассказ об одном человеке, четыре предложения
Прочитайте вслух пять номеров телефонов из записной книжки`,
`Семья|This is my family. My husband is tall. My children are smart.
Сестра|My sister is a teacher. She is kind. Her name is Lena.
Цифры|One, two, three, four, five. I have five books and two pens.
Возраст|My son is twenty. My daughter is eleven. I am very happy.
Телефон|My phone number is seven, eight, two, five. Call me!
Мы дома|We are at home. They are tired. He is hungry. She is happy.`);

MX(3,`Экскурсия по дому
Любимая вещь и её история
Цвета, которые нам идут`,
`How many rooms are there in your home?|Сколько комнат у вас дома?
What is on the kitchen table now?|Что сейчас на кухонном столе?
What colour is your sofa?|Какого цвета ваш диван?
Do you have a big window?|У вас большое окно?
What is in your bag?|Что в вашей сумке?
Is there a garden near your house?|Есть ли сад рядом с домом?`,
`Проведите Даяну с телефоном по комнате: This is… There is…
Покажите пять вещей и назовите цвет каждой
Даяна описывает предмет, вы его находите и приносите к камере`,
`Опишите свою кухню: шесть предложений с There is и There are
Разложите одежду по цветам и назовите каждый
Сфотографируйте любимый угол дома и придумайте подпись по-английски
Расскажите фикусу, что есть в комнате. Он хороший слушатель
Напишите объявление: Дом мечты. Сколько комнат, какой сад`,
`Моя кухня|There is a table in my kitchen. There are four chairs. The door is white.
Сумка|My bag is red. There is a phone in it. There are two keys.
Спальня|My bedroom is small. The bed is big. The window is open.
Платье|I have a new dress. It is green. She has a blue dress.
Сад|There is a garden near the house. There is an old apple tree in it.
Кошкины глаза|My cat has green eyes. She is on the chair. The chair is old.`);

MX(4,`Мой обычный день
Утро понедельника и утро воскресенья
Кто у нас сова, а кто жаворонок`,
`What time do you get up?|Во сколько вы встаёте?
What do you usually have for breakfast?|Что вы обычно едите на завтрак?
When does Dayana go to bed?|Когда Даяна ложится спать?
What do you do on Sunday?|Что вы делаете в воскресенье?
Who works too much in our family?|Кто в нашей семье слишком много работает?
What do you never do?|Чего вы никогда не делаете?`,
`Расскажите свой день по часам, а Даяна свой: найдите три отличия
Угадайте, что сейчас делает каждый в семье: He usually… at this time
Составьте вместе идеальное воскресенье`,
`Говорите вслух время каждый раз, когда смотрите на часы, целый день
Напишите расписание недели по-английски и повесьте на холодильник
Опишите день Арчи: He gets up… He eats…
Запишите голосом три вещи, которые вы делаете всегда, и одну, которую никогда
Расспросите подругу о её дне и запишите её ответы с she`,
`Утро|I get up at seven. I drink coffee. Then I go to work.
Сестра работает|My sister works in a bank. She starts at nine. She is always busy.
Неделя|On Monday I work. On Saturday I sleep. On Sunday I read.
Который час|It is half past ten. The meeting is at eleven. We are not late.
Вечер|In the evening we have dinner. We usually eat at eight o'clock.
Арчи|My dog gets up early. He eats and sleeps. He never works.`);

MX(5,`Наша кухня: что готовим для гостей
Вкусы детства
Кафе, куда хочется вернуться`,
`What is your favourite food?|Какая ваша любимая еда?
Do you like cheese?|Вы любите сыр?
Do you drink tea with milk?|Вы пьёте чай с молоком?
What do you cook for guests?|Что вы готовите для гостей?
What don't you eat?|Чего вы не едите?
Is there a good café near your home?|Есть ли хорошее кафе рядом с домом?`,
`Разыграйте кафе: Даяна — официант с плохим настроением
Продиктуйте рецепт гедлибже за пять коротких фраз
Составьте меню ужина на четверых и посчитайте цену`,
`Напишите список покупок по-английски и сходите с ним в магазин
Назовите вслух всё, что лежит в холодильнике
Напишите мини-меню кафе «У Жанетты»: пять блюд и цены
Запишите голосом заказ в кафе: приветствие, еда, напиток, счёт
Опросите троих: Do you like coffee? Запишите ответы полными фразами`,
`Продукты|We need some milk, some bread and three eggs. We have some cheese.
Люблю и не люблю|I like fruit, but I don't like fish. My son likes cake.
В кафе|I'd like a cup of tea and a salad, please. How much is it?
Суп|This soup is hot and delicious. Do you want some salt?
Завтрак|For breakfast I have bread with butter and honey. I drink black coffee.
Счёт|Can I have the bill, please? Here is my card. Thank you!`);

MX(6,`Моя работа и моя команда
Что я умею лучше всех
Самый странный звонок`,
`What do you do?|Кем вы работаете?
Do you like your boss?|Вам нравится ваш начальник?
What can you cook very well?|Что вы очень хорошо готовите?
Can you swim?|Вы умеете плавать?
What is the most important thing in a team?|Что в команде самое важное?
Who do you call every day?|Кому вы звоните каждый день?`,
`Позвоните «в офис»: Даяна — секретарь, оставьте сообщение
Собеседование наоборот: вы босс, Даяна просится на работу
Назовите пять умений Даяны и пять своих: She can… I can…`,
`Напишите визитку о себе по-английски: имя, работа, чем полезны
Составьте список «Я могу»: десять предложений
Запишите голосовое сообщение коллеге, которого нет на месте
Напишите письмо из четырёх предложений: сегодня занята, позвоню завтра
Похвалите по-английски троих людей за то, что они умеют`,
`Мой офис|My office is in the centre. There are ten people in our team.
Я умею|I can cook and drive, but I can't sing. My daughter can dance well.
Звонок|Hello! Can I speak to Anna, please? Sorry, she is busy now.
Сообщение|Please call me tomorrow. I want to speak to you. It is important.
Босс|Our boss is kind. She helps people. She understands our problems.
Письмо|Dear Tom, thank you for your email. I can meet you on Friday at ten.`);

MX(7,`Мой город для гостя
Покупка, о которой жалею, и покупка, которой горжусь
Как мы однажды заблудились`,
`What is there near your home?|Что есть рядом с вашим домом?
Where do you buy bread?|Где вы покупаете хлеб?
How much is a cup of coffee in your city?|Сколько стоит чашка кофе в вашем городе?
Do you like shopping?|Вы любите ходить по магазинам?
How do I get to the park?|Как мне пройти в парк?
Do you walk or take the bus?|Вы ходите пешком или ездите на автобусе?`,
`Объясните Даяне дорогу от вашего дома до рынка
Разыграйте магазин: туфли жмут, попросите другой размер
Сравните цены в Нальчике и Атланте: пять вещей`,
`Пройдите знакомый маршрут, говоря вслух: turn left, go straight
Прочитайте по-английски десять цен в магазине
Нарисуйте карту своей улицы и подпишите места
Напишите туристу три совета о вашем городе
Запишите голосом, как дойти от вокзала до вашего дома`,
`Моя улица|There is a pharmacy next to my house. The park is between the bank and the school.
Туфли|I want to buy new shoes. These are too small. Can I try on a bigger size?
Дорога|Go straight and turn right at the bank. The museum is on the left.
Цена|How much is this bag? It is fifty dollars. Sorry, it is too expensive.
Автобус|Take the number two bus. It is not far. The station is near the hospital.
Рынок|I buy fruit at the market. It is cheap there, and the people are kind.`);

MX(8,`Лучшая поездка в жизни
Гостиница: рай или кошмар
Вчера: по минутам`,
`Where would you like to go?|Куда бы вы хотели поехать?
What do you always take with you?|Что вы всегда берёте с собой?
Do you like planes or trains?|Вы любите самолёты или поезда?
What did you do yesterday?|Что вы делали вчера?
What was the best hotel in your life?|Какой отель был лучшим в вашей жизни?
Were you afraid of your first flight?|Вы боялись первого полёта?`,
`Регистрация на рейс: Даяна — сотрудница, у вас лишний вес багажа
Пожалуйтесь в гостинице: душ не работает, соседи шумят
Расскажите о вчерашнем дне, спрятав одну неправду. Даяна угадывает`,
`Соберите воображаемый чемодан: десять вещей по-английски
Напишите отзыв о гостинице, где вы жили
Напишите пять предложений о прошлых выходных
Расскажите вслух о поездке в детстве: куда, с кем, что ели
Придумайте три вопроса пилоту и запишите их`,
`Аэропорт|I am at the airport. My flight is at six. Where is gate number twelve?
Гостиница|I have a reservation for two nights. I would like a quiet room, please.
Проблема|Excuse me, the shower doesn't work. Can I have another room?
Вчера|Yesterday I was at home. The weather was cold. I watched an old film.
Море|Last summer we went to the sea. We had a room on the second floor.
Билет|I'd like a window seat, please. I have one suitcase and a small bag.`);

MX(9,`Что происходит прямо сейчас за окном
Человек, чья жизнь достойна фильма
Удивительные факты`,
`What are you wearing now?|Что на вас сейчас надето?
Where were you born?|Где вы родились?
When did you meet your husband?|Когда вы познакомились с мужем?
What did you want to be as a child?|Кем вы хотели стать в детстве?
What did you find interesting this week?|Что интересного вы узнали на этой неделе?
Who won the last argument at home?|Кто победил в последнем домашнем споре?`,
`Комментируйте вид из окна, как спортивный диктор: A man is walking…
Расскажите биографию бабушки за две минуты
Викторина: по три вопроса «Did you know…?» друг другу`,
`Пять минут комментируйте вслух свои дела: I am washing a cup…
Напишите биографию родственника: восемь предложений
Найдите один удивительный факт о Кавказе и переведите его
Задайте близкому пять вопросов с Did you…? и запишите ответы
Опишите старую фотографию: кто где стоит, кто улыбается`,
`За окном|It is raining now. A man is waiting for a bus. A small bird is sitting on the tree.
Биография|My grandmother was born in a village. She studied hard and became a doctor.
Вопрос|Did you know the answer? No, I didn't. I asked my friend, and she told me.
Свадьба|They met in 1990. They got married two years later. They had three children.
Камень|A soldier found an old stone. There were three languages on it. It helped scientists.
Прямо сейчас|I am sitting in the sun and drinking tea. My dog is sleeping. Life is good.`);

MX(10,`Что лучше: горы или море
Планы на год
Советы, которые мы слушаем и не слушаем`,
`What is better: tea or coffee?|Что лучше: чай или кофе?
What are you going to do next weekend?|Что вы собираетесь делать в следующие выходные?
What is the most beautiful place in our region?|Какое место у нас самое красивое?
What should I do when I can't sleep?|Что мне делать, когда не спится?
What do you have to do every day?|Что вам приходится делать каждый день?
What is your biggest dream?|Какая ваша самая большая мечта?`,
`Дайте Даяне пять материнских советов с should
Поспорьте: город или деревня. Каждой по три довода
Спланируйте вместе встречу: куда, когда, что взять`,
`Сравните двух подруг, два города и два фильма
Напишите планы на месяц: восемь предложений с going to
Составьте «Правила счастливой жизни»: пять should и пять shouldn't
Запишите голосом совет себе двадцатилетней
Напишите, что было легче десять лет назад и что легче теперь`,
`Горы|Elbrus is the highest mountain in Europe. The air there is cold and clean.
Планы|Next month I am going to visit my daughter. We are going to walk a lot.
Совет|You should drink more water. You shouldn't work at night. Rest is important.
Сравнение|My brother is taller than me, but I am faster. My sister is the smartest.
Врач|I have a headache. I have to take some medicine and stay in bed.
Мечта|My dream is to see the ocean. Maybe I will go there soon.`);

MX(11,`Первый день на новой работе
Чего я никогда не делала, но хочу
Ремонт: история одной войны`,
`What were you doing at this time yesterday?|Что вы делали вчера в это время?
Have you ever ridden a horse?|Вы когда-нибудь ездили верхом?
What is the bravest thing you have ever done?|Какой ваш самый смелый поступок?
How long have you lived in your home?|Сколько вы живёте в своём доме?
What have you already done today?|Что вы уже сделали сегодня?
What haven't you finished yet?|Что вы ещё не закончили?`,
`Игра «Я никогда не…»: по пять фраз Never have… или I've never…
Расскажите историю с when и while: что делали, когда погас свет
Даяна звонит рабочим: узнайте, что уже готово, а что ещё нет`,
`Составьте список «Десять вещей, которые я сделала в жизни»
Напишите рассказ о самом неловком моменте на работе
Проверьте дела на сегодня вслух: I've already… I haven't… yet
Расспросите близкого: пять вопросов с Have you ever…?
Опишите комнату до и после ремонта`,
`Первый день|I was feeling nervous when I came into the office. Suddenly I dropped my bag. Everybody laughed, and I laughed too.
Опыт|Have you ever tried to climb a mountain? I have. It was cold, but the view was wonderful.
Ремонт|The workers have already painted the walls. They haven't finished the floor yet. There is dust everywhere.
Остров|My uncle has lived on an island for ten years. He has never missed the city.
Кофе|She was carrying two cups of coffee when the phone rang. She spilled one of them on her new boss.
Лошадь|I have ridden a horse only once. The horse was calm, but I was not. I will never forget that day.`);

MX(12,`Планы на праздники
Приметы и «если»
Правила в чужой стране`,
`What are you doing this weekend?|Что вы делаете в эти выходные?
What will you do if it rains?|Что вы сделаете, если пойдёт дождь?
What mustn't guests do in your house?|Чего нельзя делать гостям в вашем доме?
What don't you have to do on Sunday?|Чего вам не нужно делать в воскресенье?
Who will you invite to your next party?|Кого вы пригласите на следующий праздник?
What might happen next year?|Что может случиться в следующем году?`,
`Договоритесь о встрече, где каждая вторая фраза с if
Граница: Даяна — таможенник, у вас в чемодане банка мёда
Придумайте пять правил для гостей с must и mustn't`,
`Напишите приглашение на праздник: когда, где, что принести
Продолжите цепочку: If I get up early, I will… шесть звеньев
Составьте правила дома: пять must, три mustn't, три don't have to
Посмотрите прогноз и перескажите его по-английски вслух
Придумайте план «Б» для пикника, если будет гроза`,
`Приглашение|We are having a party on Saturday. I'm inviting all our neighbours. Please bring something sweet.
Если дождь|If it rains tomorrow, we will stay at home and watch a film. If it doesn't, we will go to the forest.
Граница|You must show your passport. You mustn't take liquids on the plane. You don't have to take off your shoes.
Пробка|If we don't hurry, we will miss the train. The traffic is terrible today, so let's take the metro.
Обещание|Don't worry about your suitcase. I will pick you up at the station. I promise I won't be late.
Зонт|Take your umbrella, because it might rain. When you get home, call me.`);

MX(13,`Рецепт, который не записан
Чем я люблю заниматься, когда никто не видит
Лучший город для жизни`,
`How much salt do you put in your soup?|Сколько соли вы кладёте в суп?
What do you enjoy doing in the evening?|Что вы любите делать вечером?
What do you hate doing at home?|Что вы терпеть не можете делать по дому?
What is the noisiest place in your city?|Какое место в городе самое шумное?
Do we have enough time for ourselves?|Хватает ли нам времени на себя?
What do you want to learn next?|Чему вы хотите научиться дальше?`,
`Готовьте «вместе» по видео: диктуйте шаги, Даяна делает
Выберите город для переезда: сравните три варианта
Угадайте хобби: Даяна описывает, вы задаёте вопросы`,
`Запишите семейный рецепт по-английски: продукты и шесть шагов
Напишите, что вы любите, ненавидите, избегаете и надеетесь делать
Сравните Нальчик с любым другим городом: восемь предложений
Похвалите и раскритикуйте вслух одно блюдо: too, enough, a little
Напишите объявление: ищу партнёра по хобби`,
`Рецепт|Slice two onions and fry them slowly. Add a little salt and a few tomatoes. Don't use too much water.
Хобби|My aunt enjoys knitting, but she hates cooking. She has decided to open a small shop.
Город|This city is more modern than ours, but it is also noisier. The bridges are narrow and very beautiful.
Мало времени|I don't have enough time to read. There are too many meetings and not enough evenings.
Сад|My neighbour prefers working in the garden. He avoids talking on the phone. I don't mind his silence.
Пирог|How much flour do we need? Not much. Mix it with butter and a few eggs. It will be ready in an hour.`);

MX(14,`Каким было моё детство
Человек, который меня изменил
Вещи, сделанные руками`,
`What did you use to play outside?|Во что вы играли на улице?
Were your parents strict?|Ваши родители были строгими?
Who is the person who taught you the most?|Кто научил вас большему, чем другие?
What is made in our region?|Что производят в нашем крае?
What did people use to do without phones?|Что люди делали без телефонов?
Which old thing do you still keep?|Какую старую вещь вы до сих пор храните?`,
`Сравните детство мамы и детство Даяны: used to против сейчас
Опишите предмет, не называя его: It's a thing that…
Расскажите, как делают кийиз или адыгский сыр: It is made…`,
`Напишите письмо себе десятилетней
Опишите пять вещей из кухни словами which и that, без названий
Расспросите старшего родственника: What did you use to…?
Найдите дома вещь ручной работы и расскажите её историю
Перечислите, чего больше не делают в вашем городе`,
`Детство|We used to live in a village. We didn't use to have many toys, but we played outside until dark.
Сосед|The old man who lived next door used to tell us stories. He knew a secret about our street.
Ковёр|This carpet was made by my grandmother. It is made of wool. It took her a whole winter.
Письмо|I found a letter which was written fifty years ago. The person who wrote it was my father.
Музей|The gold cup was stolen from the museum last century. It was discovered under a kitchen floor.
Скучаю|I miss the smell of bread from my childhood. The bakery where we bought it was closed long ago.`);
