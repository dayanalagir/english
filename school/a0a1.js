/* «Школа», уровни A0 и A1. Сборщики уроков (C — предмет с текстом, G — урок о языке) общие для всех уровней.
   Строки внутри разделяет |. Можно дописывать по образцу */
window.SCHOOL = [];
{ const L = s => s.trim().split("\n").map(x=>x.trim().split("|").map(y=>y.trim()));
window.SC = (id,sub,en,ru,w,t,q,talk,self,note) => SCHOOL.push({ id, sub, lv:id.slice(0,2), en, ru, w:L(w), t:L(t), q:L(q), talk:L(talk), self, note });
window.SG = (id,sub,en,ru,pts,ex,items,talk,self,note) => SCHOOL.push({ id, sub, lv:id.slice(0,2), en, ru, g:1, pts:L(pts).map(x=>x[0]), t:L(ex), it:L(items), talk:L(talk), self, note }); }

/* ================= A0 ================= */
SC("a0h1","hist","The Tower of London","Лондонский Тауэр",
`castle|замок
old|старый
king|король
raven|ворон
river|река
crown|корона`,
`This is the Tower of London.|Это Лондонский Тауэр.
It is a very old castle.|Это очень старый замок.
It is near the river.|Он стоит у реки.
It is not a home for a king now.|Сейчас это не дом для короля.
It is a museum.|Это музей.
The crown is here.|Корона здесь.
It is big and beautiful.|Она большая и красивая.
Six black ravens live here too.|Ещё здесь живут шесть чёрных воронов.
They are big and very smart.|Они большие и очень умные.`,
`What is the Tower of London?|a castle|a shop|a phone
Where is it?|near the river|in the kitchen|in New York
What is it now?|a museum|a hospital|a school
What colour are the ravens?|black|white|red`,
`Is there an old castle or tower in your country?|Есть ли в вашей стране старый замок или башня?
Do you like museums?|Вы любите музеи?
What old thing do you have at home?|Какая старая вещь есть у вас дома?`,
"Опишите старое здание в вашем городе. Четыре предложения с It is.","По старой легенде, если вороны покинут Тауэр, королевство падёт. Поэтому за ними присматривает особый служащий, Ravenmaster.");

SC("a0h2","hist","The White House","Белый дом",
`president|президент
white|белый
room|комната
garden|сад
floor|этаж
famous|знаменитый`,
`This is the White House.|Это Белый дом.
It is in Washington.|Он находится в Вашингтоне.
It is the president's home and office.|Это дом и кабинет президента.
The house is big and white.|Дом большой и белый.
There are 132 rooms in it.|В нём 132 комнаты.
There are 35 bathrooms.|В нём 35 ванных комнат.
There is a beautiful garden.|Там есть красивый сад.
One famous room is the Oval Office.|Одна знаменитая комната — Овальный кабинет.
There is a big table in it.|В нём стоит большой стол.`,
`Where is the White House?|in Washington|in London|in Paris
Who lives there?|the president|a king|a teacher
How many bathrooms are there?|35|5|132
What is the Oval Office?|a room|a garden|a city`,
`What colour is your house?|Какого цвета ваш дом?
How many rooms are there in your home?|Сколько комнат у вас дома?
Is there a garden?|Есть ли там сад?`,
"Опишите свой дом так, будто он знаменитый: This is… It is… There are… Пять предложений.","Дом построили в 1800 году, а белым его официально назвал президент Теодор Рузвельт в 1901-м.");

SC("a0l1","lit","Winnie-the-Pooh","Винни-Пух",
`bear|медведь
honey|мёд
friend|друг
pig|свинья
donkey|осёл
sad|грустный`,
`Winnie-the-Pooh is a bear.|Винни-Пух — медведь.
He is yellow and very nice.|Он жёлтый и очень милый.
He is always hungry.|Он всегда голоден.
He likes honey.|Он любит мёд.
Piglet is his good friend.|Пятачок — его хороший друг.
Piglet is small and pink.|Пятачок маленький и розовый.
Eeyore is an old donkey.|Иа — старый ослик.
He is often sad.|Он часто грустит.
Christopher Robin is a boy.|Кристофер Робин — мальчик.
They are all friends.|Они все друзья.`,
`Who is Winnie-the-Pooh?|a bear|a boy|a donkey
What does he like?|honey|fish|coffee
Who is small and pink?|Piglet|Eeyore|Christopher Robin
How is Eeyore?|sad|happy|angry`,
`Who is your favourite hero in the story?|Кто ваш любимый герой в этой истории?
Are you Pooh, Piglet or Eeyore today?|Кто вы сегодня: Пух, Пятачок или Иа?
What do you like: honey or cake?|Что вы любите: мёд или торт?`,
"Опишите одного героя сказки, не называя имени. Пусть Даяна угадает. Четыре предложения.","Книгу написал Алан Милн в 1926 году для сына. Мальчика и правда звали Кристофер Робин, а медведь был его игрушкой.");

SC("a0l2","lit","Sherlock Holmes","Шерлок Холмс",
`detective|сыщик
doctor|врач
street|улица
smart|умный
violin|скрипка
flat|квартира`,
`Sherlock Holmes is a detective.|Шерлок Холмс — сыщик.
He is tall and very smart.|Он высокий и очень умный.
He is from London.|Он из Лондона.
His flat is in Baker Street.|Его квартира на Бейкер-стрит.
The number is 221B.|Номер дома — 221Б.
Doctor Watson is his best friend.|Доктор Ватсон — его лучший друг.
Watson is a kind man.|Ватсон — добрый человек.
Holmes has a violin.|У Холмса есть скрипка.
There is a Sherlock Holmes museum in London now.|Сейчас в Лондоне есть музей Шерлока Холмса.`,
`What is Sherlock Holmes?|a detective|a doctor|a teacher
Where is his flat?|in Baker Street|in the White House|near the sea
Who is Watson?|his friend|his son|his brother
What does Holmes have?|a violin|a dog|a red car`,
`Do you like detective films?|Вы любите детективы?
Who is your best friend?|Кто ваш лучший друг?
Is your friend smart or funny?|Ваш друг умный или смешной?`,
"Напишите о двух друзьях: кто они, какие они, откуда. Пять предложений с He is, She is, They are.","Холмс никогда не жил на свете, но ему до сих пор пишут письма на Бейкер-стрит. Русский фильм с Василием Ливановым ценят и в Англии: актёра наградили орденом Британской империи.");

SC("a0b1","bio","Agatha Christie","Агата Кристи",
`writer|писательница
book|книга
story|история
husband|муж
train|поезд
world|мир`,
`This is Agatha Christie.|Это Агата Кристи.
She is a writer from England.|Она писательница из Англии.
Her stories are about crimes.|Её истории — о преступлениях.
She has 66 detective books.|У неё 66 детективных романов.
One famous book is about a train.|Одна знаменитая книга — о поезде.
Her heroes are Poirot and Miss Marple.|Её герои — Пуаро и мисс Марпл.
Poirot is a small man from Belgium.|Пуаро — невысокий мужчина из Бельгии.
Miss Marple is an old lady.|Мисс Марпл — пожилая дама.
She is very kind and very smart.|Она очень добрая и очень умная.`,
`Who is Agatha Christie?|a writer|a doctor|a queen
Where is she from?|England|Belgium|America
Who is from Belgium?|Poirot|Miss Marple|Agatha
How is Miss Marple?|kind and smart|young and sad|tall and rich`,
`Do you have a favourite writer?|Есть ли у вас любимый писатель?
Is a book better than a film?|Книга лучше фильма?
Are you Poirot or Miss Marple?|Вы больше Пуаро или мисс Марпл?`,
"Представьте знаменитую женщину: кто она, откуда, какая она. Пять предложений.","Второй муж Кристи был археологом, и часть книг она написала в палатке на раскопках в Ираке и Сирии.");

SC("a0b2","bio","Charles Dickens","Чарльз Диккенс",
`poor|бедный
father|отец
child|ребёнок
work|работа
rich|богатый
night|ночь`,
`Charles Dickens is a famous writer.|Чарльз Диккенс — знаменитый писатель.
He is from England.|Он из Англии.
He is one of eight children.|Он один из восьми детей.
The family is poor.|Семья бедная.
Little Charles is twelve, and he has a job.|Маленькому Чарльзу двенадцать, и у него есть работа.
At twenty-five he is rich and famous.|В двадцать пять он богат и знаменит.
His books are about good people and hard life.|Его книги — о хороших людях и трудной жизни.
He has ten children.|У него десять детей.
He also has a raven, Grip.|А ещё у него есть ворон по имени Грип.`,
`Who is Charles Dickens?|a writer|a king|a teacher
How is his family?|poor|rich|small
How old is Charles when he has a job?|twelve|twenty|two
Who is Grip?|a raven|a son|a dog`,
`How many children are there in your family?|Сколько детей в вашей семье?
Do you have a pet?|У вас есть домашний питомец?
What is your job?|Кем вы работаете?`,
"Расскажите о своей семье так, как о семье Диккенса: сколько детей, кто кем работает, есть ли питомец. Пять предложений.","Когда Чарльзу было двенадцать, отца посадили в тюрьму за долги, а мальчик клеил этикетки на банки с ваксой. Об этом он молчал почти всю жизнь.");

SC("a0c1","land","A cup of tea","Чашка чая по-английски",
`tea|чай
milk|молоко
sugar|сахар
cup|чашка
cake|торт
afternoon|вторая половина дня`,
`English people love tea.|Англичане любят чай.
They drink it every day.|Они пьют его каждый день.
Black tea with milk is the favourite.|Любимый — чёрный чай с молоком.
Some people drink it with sugar.|Некоторые пьют его с сахаром.
Afternoon tea is at four o'clock.|Послеобеденный чай — в четыре часа.
There are small sandwiches and cakes.|К нему подают маленькие сэндвичи и пирожные.
Cream tea is not tea with cream.|Cream tea — это не чай со сливками.
It is tea with scones, jam and cream.|Это чай с булочками, джемом и сливками.
Are you tired? Have a cup of tea!|Вы устали? Выпейте чашку чая!`,
`What tea do the English love?|black tea with milk|green tea with honey|cold tea
What time is afternoon tea?|at four|at seven in the morning|at night
What do they eat with it?|sandwiches and cakes|fish and soup|meat
What is cream tea?|tea with scones, jam and cream|a cold drink|a red cup`,
`Do you drink tea with milk?|Вы пьёте чай с молоком?
Tea or coffee in the morning?|Утром чай или кофе?
What do you eat with your tea?|Что вы едите к чаю?`,
"Пригласите подругу на чай: где, во сколько, что будет на столе. Четыре предложения.","Калмыцкий чай с молоком и солью англичан бы удивил, а вот кабардинцев английский чай с молоком не удивит ничуть.");

SC("a0c2","land","Five countries, one language","Пять стран, один язык",
`country|страна
language|язык
capital|столица
flag|флаг
island|остров
sheep|овца`,
`English is the first language in many countries.|Во многих странах английский — первый язык.
Great Britain is an island.|Великобритания — остров.
The capital is London.|Столица — Лондон.
The USA is a very big country.|США — очень большая страна.
There are fifty states in it.|В ней пятьдесят штатов.
Canada is big and cold.|Канада большая и холодная.
There is a red leaf on its flag.|На её флаге красный лист.
Australia is hot, and there are kangaroos.|В Австралии жарко, и там есть кенгуру.
New Zealand is small and green.|Новая Зеландия маленькая и зелёная.
There are a lot of sheep there.|Там много овец.`,
`What is the capital of Great Britain?|London|Washington|Sydney
How many states are there in the USA?|fifty|five|fifteen
What is on the flag of Canada?|a red leaf|a kangaroo|a sheep
How is New Zealand?|small and green|big and cold|hot and red`,
`What country is on your list?|Какая страна в вашем списке?
Do you like hot or cold countries?|Вы любите жаркие страны или холодные?
What is there in your country?|Что есть в вашей стране?`,
"Представьте свою республику гостю: столица, горы, что есть вокруг. Пять предложений с There is и There are.","Столица Австралии — Канберра, а не Сидней. Её построили специально, потому что Сидней и Мельбурн не могли договориться, кто главнее.");

SG("a0s1","speech","Magic words","Волшебные слова",
`please ставим почти к каждой просьбе. Без него просьба звучит как приказ.
Thank you говорим за мелочи: дверь, сдачу, чашку. Ответ: You're welcome.
Excuse me — ДО: чтобы обратиться или пройти. Sorry — ПОСЛЕ: если задели или опоздали.
Не расслышали? Говорите Sorry? с мелодией вверх, а не What?`,
`A coffee, please.|Кофе, пожалуйста.
Thank you very much.|Большое спасибо.
You're welcome.|Пожалуйста, не за что.
Excuse me, where is the bank?|Извините, где банк?
Sorry, I'm late.|Простите, я опоздала.
Sorry? Again, please.|Простите? Ещё раз, пожалуйста.`,
`c|Вы хотите пройти мимо человека.|Excuse me.|Sorry.|You're welcome.
c|Вы наступили на ногу.|Sorry!|Excuse me!|Please!
c|Вам сказали Thank you.|You're welcome.|Please.|Sorry.
c|Вы не расслышали.|Sorry?|What?|No.
c|Tea, ___.|please|sorry|welcome
o|Excuse me where is the station|Извините, где вокзал?
t|Большое спасибо.|Thank you very much;Thank you so much
t|Воды, пожалуйста.|Water, please;Some water, please
l|Sorry, I'm late.|Простите, я опоздала.
l|You're welcome.|Не за что.`,
`Say "please" five times today.|Скажите please пять раз за сегодня.
Who says "thank you" to you every day?|Кто говорит вам «спасибо» каждый день?`,
"Напишите маленький диалог в кафе: приветствие, просьба, спасибо, ответ. Шесть реплик.","Русское «пожалуйста» — это два разных английских слова: please в просьбе и You're welcome в ответ на спасибо.");

SG("a0o1","spell","Big letters and silent e","Большая буква и немая e",
`С большой буквы: имена, города, страны, языки, дни недели и I в любом месте предложения.
Немая e в конце не читается, но меняет гласную: hat → hate, not → note.
Множественное число: + s. После s, x, ch, sh пишем es: bus → buses, box → boxes.`,
`I am Zhanetta, and I speak English.|Я Жанетта, и я говорю по-английски.
My sister and I are from Nalchik.|Мы с сестрой из Нальчика.
See you on Monday!|Увидимся в понедельник!
His name is Mike.|Его зовут Майк.
I have two boxes and three bags.|У меня две коробки и три сумки.`,
`c|Как правильно?|on Monday|on monday|On monday
c|Как правильно?|My friend and I|My friend and i|my Friend and I
c|один bus, два…|buses|buss|bus
c|один box, два…|boxes|boxs|boxies
c|«имя» пишется|name|nam|naim
f|my name is anna.|My name is Anna.|Меня зовут Анна.
f|i am from russia.|I am from Russia.|Я из России.
f|we speak english.|We speak English.|Мы говорим по-английски.
l|I have a cake and a rose.|У меня торт и роза.
l|This is my home.|Это мой дом.`,
`Spell your name.|Назовите своё имя по буквам.
Spell your city.|Назовите по буквам свой город.`,
"Составьте список: пять имён, три города и три дня недели. Всё с большой буквы.","По-русски «понедельник» и «английский» пишутся с маленькой, поэтому рука сама ошибается. Это нормально, просто проверяйте.");

SG("a0p1","punct","Dot, question mark, apostrophe","Точка, вопрос, апостроф",
`Точка по-английски full stop (в Америке period), вопросительный знак — question mark.
Апостроф ' стоит там, где пропала буква: I am → I'm, it is → it's, is not → isn't.
Обращение отделяем запятой: Hello, Dayana! Но после Hi часто обходятся без неё.`,
`I'm fine, thank you.|У меня всё хорошо, спасибо.
It's a big city.|Это большой город.
She isn't at home.|Её нет дома.
How are you?|Как дела?
Hello, Dayana!|Привет, Даяна!`,
`c|I am =|I'm|Im|I,m
c|is not =|isn't|is'nt|isnt
c|Какой знак в конце? How old are you|?|.|,
c|it is =|it's|its|its'
c|Hello___ Anna!|,|.|?
f|Im happy.|I'm happy.|Я счастлива.
f|Its a cat.|It's a cat.|Это кот.
f|Where are you from.|Where are you from?|Откуда вы?
f|She isnt a teacher|She isn't a teacher.|Она не учительница.
f|Thank you Tom.|Thank you, Tom.|Спасибо, Том.`,
`Read with your voice up: Are you OK?|Прочитайте с голосом вверх: Are you OK?
Read with your voice down: I'm OK.|Прочитайте с голосом вниз: I'm OK.`,
"Напишите пять предложений о себе с I'm, it's, isn't. Проверьте каждый апостроф и каждую точку.","Апостроф на клавиатуре телефона прячется за кнопкой 123. Найдите его заранее.");

SG("a0y1","synt","Who — is — what","Кто — есть — что",
`В английском предложении всегда есть КТО и всегда есть глагол. «Я дома» = I am at home.
Порядок простой: кто → глагол → остальное. She is a doctor.
«Холодно», «поздно» начинаем с It: It is cold. It is late.
Вопрос: глагол is/are прыгает вперёд. She is at home. → Is she at home?`,
`I am at home.|Я дома.
My son is a doctor.|Мой сын врач.
It is cold today.|Сегодня холодно.
Is she your sister?|Она ваша сестра?
Are they from London?|Они из Лондона?`,
`c|Я дома.|I am at home.|I at home.|At home I.
c|Холодно.|It is cold.|Is cold.|Cold.
c|Она учительница?|Is she a teacher?|She is teacher?|She a teacher?
c|Моя сумка красная.|My bag is red.|My bag red.|My red is bag.
o|My brother is very tall|Мой брат очень высокий.
o|Are you from this city|Вы из этого города?
o|It is late now|Сейчас поздно.
t|Мы дома.|We are at home
t|Он врач?|Is he a doctor?
t|Поздно.|It is late`,
`Say three things about this room.|Скажите три вещи об этой комнате.
Ask me three questions with Is or Are.|Задайте мне три вопроса с Is или Are.`,
"Напишите пять предложений и превратите каждое в вопрос.","Русское предложение живёт без глагола «есть», английское без него разваливается. Это самая частая ошибка новичка, и вы её только что закрыли.");

SG("a0f1","form","Word + word","Слово + слово",
`Два слова складываются в новое: bed + room = bedroom, note + book = notebook.
Главное слово стоит последним: a tea cup — это чашка, а не чай.
Ударение почти всегда на первом слове: BEDroom, NOTEbook.`,
`This is my bedroom.|Это моя спальня.
I have a new handbag.|У меня новая дамская сумочка.
Where is my notebook?|Где мой блокнот?
It is a sunflower.|Это подсолнух.
Grandmother is in the bathroom.|Бабушка в ванной.`,
`c|bed + room|спальня|кровать|ванная
c|sun + glasses|солнечные очки|солнце|стаканы
c|book + shop|книжный магазин|книга о магазине|библиотекарь
c|tooth + brush|зубная щётка|зубной врач|расчёска
c|hand + bag|сумочка|рука|перчатка
c|Где главное слово? tea cup|cup|tea|оба
t|спальня|bedroom
t|солнечные очки|sunglasses
t|блокнот|notebook
l|My sunglasses are in my handbag.|Мои солнечные очки в сумочке.`,
`Look around: find three "double" words.|Оглянитесь и найдите три двойных слова.
What is in your handbag?|Что в вашей сумочке?`,
"Соберите десять слов из двух частей: bed, bath, sun, book, tea, hand, room, shop, cup, bag, glasses, flower. Потом придумайте одно своё.","butterfly — butter + fly, «масляная муха». Почему бабочка масляная, точно не знает никто.");

SG("a0e1","essay","My first text","Мой первый текст",
`Текст — это не отдельные фразы, а фразы об одном.
Начало: This is… или I have… О чём я?
Середина: три предложения. Какой, где, что делает.
Конец: одно чувство. I love it. I am happy.`,
`This is my dog, Archie.|Это моя собака Арчи.
He is small and brown.|Он маленький и коричневый.
He is always hungry.|Он всегда голоден.
His bed is in the kitchen.|Его лежанка на кухне.
I love him very much.|Я его очень люблю.`,
`c|С чего начать текст о друге?|This is my friend, Lena.|I love her.|Goodbye.
c|Лишнее в тексте о кухне:|My car is white.|It is small and yellow.|The table is near the window.
c|Чем закончить?|I love my kitchen.|This is my kitchen.|Hello!
o|This is my favourite cup|Это моя любимая чашка.
o|It is white and blue|Она белая с голубым.
t|Это мой дом.|This is my home;This is my house
t|Он маленький, но красивый.|It is small but beautiful;It is small, but beautiful`,
`Read your text aloud.|Прочитайте свой текст вслух.
Tell it without looking.|Расскажите, не глядя.`,
"Напишите пять предложений о любимой вещи: начало, три детали, чувство.","Пять предложений — уже настоящее сочинение. Дальше они просто станут длиннее.");

/* ================= A1 ================= */
SC("a1h1","hist","The Great Fire of London","Великий лондонский пожар",
`fire|огонь, пожар
baker|пекарь
wood|дерево (материал)
wind|ветер
burn|гореть, сжигать
stone|камень`,
`It was September 1666.|Был сентябрь 1666 года.
London was a city of wood.|Лондон был деревянным городом.
The streets were small and dark.|Улицы были узкими и тёмными.
On Saturday night there was a fire in a baker's house.|В ночь на воскресенье в доме пекаря случился пожар.
The house was in Pudding Lane.|Дом стоял на Пудинг-лейн.
The wind was strong, and the fire was fast.|Ветер был сильным, и огонь двигался быстро.
People took their things and went to the river.|Люди забирали вещи и шли к реке.
One man put his cheese in the garden to save it.|Один человек закопал в саду сыр, чтобы спасти его.
After four days the fire stopped.|Через четыре дня пожар остановился.
More than 13,000 houses were gone.|Больше тринадцати тысяч домов не стало.
The new London was a city of stone.|Новый Лондон стал каменным.`,
`Where did the fire start?|in a baker's house|in a church|on a ship
Why was the fire fast?|The wind was strong.|It was winter.|There was no river.
What did one man save?|his cheese|his cat|his crown
How long was the fire?|four days|one night|a year`,
`What three things do you take if there is a fire?|Какие три вещи вы возьмёте при пожаре?
Was your city different fifty years ago?|Ваш город был другим пятьдесят лет назад?
Is an old city better than a new one?|Старый город лучше нового?`,
"Вы проснулись в Лондоне в 1666 году. Напишите пять-шесть предложений: где вы были, что видели, что взяли с собой.","Сыр закопал Сэмюэл Пипс, чиновник и автор знаменитого дневника. Сыр был пармезаном и стоил дорого.");

SC("a1h2","hist","The first Thanksgiving","Первый День благодарения",
`ship|корабль
winter|зима
corn|кукуруза
teach|учить кого-то
thank|благодарить
turkey|индейка`,
`In 1620 a ship went from England to America.|В 1620 году из Англии в Америку ушёл корабль.
The ship's name was the Mayflower.|Корабль назывался «Мэйфлауэр».
There were about a hundred people on it.|На нём было около ста человек.
The first winter was very hard.|Первая зима была очень тяжёлой.
Half of the people died.|Половина людей умерла.
In spring local people came to help.|Весной на помощь пришли местные жители.
They showed them how to grow corn.|Они показали, как выращивать кукурузу.
In autumn there was a lot of food.|Осенью еды было много.
They had a big dinner together for three days.|Они вместе пировали три дня.
Now Thanksgiving is in November.|Теперь День благодарения отмечают в ноябре.
Families eat turkey and say thank you.|Семьи едят индейку и говорят спасибо.`,
`What was the Mayflower?|a ship|a flower|a city
How was the first winter?|very hard|warm|short
What did local people show them?|how to grow corn|how to cook turkey|how to make ships
When is Thanksgiving now?|in November|in May|in January`,
`What are you thankful for this year?|За что вы благодарны в этом году?
What is the main dish on your family table?|Какое главное блюдо на вашем семейном столе?
Who helped you when life was hard?|Кто помог вам, когда было трудно?`,
"Напишите пять предложений, которые начинаются с I am thankful for…","Для коренных американцев это непростой праздник: за помощью последовали войны и потеря земель. Некоторые из них проводят этот день как день памяти.");

SC("a1l1","lit","A Christmas Carol","Рождественская песнь",
`ghost|призрак
money|деньги
alone|один, в одиночестве
Christmas|Рождество
change|меняться
present|подарок; настоящее`,
`Mr Scrooge is a rich old man.|Мистер Скрудж — богатый старик.
He loves money, and he doesn't love people.|Он любит деньги и не любит людей.
It is Christmas, but he is alone.|Рождество, а он один.
At night three ghosts come to him.|Ночью к нему приходят три призрака.
The first ghost shows him the past.|Первый призрак показывает ему прошлое.
Scrooge sees a sad little boy at school.|Скрудж видит грустного мальчика в школе.
The second ghost shows him the present.|Второй призрак показывает настоящее.
A poor family has a small dinner, but they are happy.|У бедной семьи скромный ужин, но они счастливы.
The third ghost shows him the future.|Третий показывает будущее.
Nobody remembers Scrooge.|Никто не помнит Скруджа.
In the morning he is a new man.|Утром он другой человек.
He buys a big turkey for the poor family.|Он покупает бедной семье большую индейку.`,
`What does Scrooge love?|money|people|Christmas
How many ghosts come to him?|three|two|ten
What does the second ghost show?|the present|the past|the future
What does Scrooge buy?|a big turkey|a new house|a book`,
`Can people really change?|Люди правда могут измениться?
Which ghost do you want to meet?|Какого призрака вы хотите встретить?
What is a good present: money or time?|Что лучше подарить: деньги или время?`,
"К вам приходит призрак прошлого Нового года. Что он показывает? Шесть предложений.","Диккенс написал повесть за шесть недель в 1843 году. Имя Scrooge стало обычным словом: так зовут любого скрягу. Скрудж Макдак — его утиный потомок.");

SC("a1l2","lit","Alice in Wonderland","Алиса в Стране чудес",
`rabbit|кролик
hole|нора, дыра
drink|пить
queen|королева
cards|карты
wake up|просыпаться`,
`Alice is a little girl.|Алиса — маленькая девочка.
It is a hot day, and she is bored.|Жаркий день, и ей скучно.
She sees a white rabbit with a watch.|Она видит белого кролика с часами.
The rabbit is late.|Кролик опаздывает.
Alice runs after him and falls into a hole.|Алиса бежит за ним и падает в нору.
There is a bottle with the words Drink me.|Там бутылочка со словами «Выпей меня».
She drinks it and becomes very small.|Она пьёт и становится совсем маленькой.
Then she eats a cake and becomes very tall.|Потом ест пирожок и становится очень высокой.
She has tea with a crazy hatter.|Она пьёт чай с безумным шляпником.
The Queen of Hearts is always angry.|Червонная королева всегда злится.
But the queen is only a card.|Но королева — всего лишь карта.
Alice wakes up near her sister.|Алиса просыпается рядом с сестрой.`,
`Why does Alice run?|She sees a rabbit with a watch.|She is hungry.|She is late for school.
What happens when she drinks?|She becomes small.|She becomes tall.|She sleeps.
Who does she have tea with?|a hatter|the queen|her sister
What is the queen?|a card|a cat|a cake`,
`Do you often have strange dreams?|Вам часто снятся странные сны?
Do you want to be very small or very tall for one day?|Хотите на день стать крошечной или огромной?
Who is always late in your family?|Кто в вашей семье вечно опаздывает?`,
"Вы пьёте из бутылочки «Выпей меня». Что происходит дальше у вас на кухне? Шесть предложений.","Автор, Льюис Кэрролл, преподавал математику в Оксфорде. Историю он придумал во время лодочной прогулки 4 июля 1862 года.");

SC("a1b1","bio","Audrey Hepburn","Одри Хепбёрн",
`actress|актриса
war|война
ballet|балет
film|фильм
prize|приз
help|помогать`,
`Audrey Hepburn was born in Brussels in 1929.|Одри Хепбёрн родилась в Брюсселе в 1929 году.
Her mother was Dutch, and her father was British.|Мать была голландкой, а отец — британцем.
During the war she lived in Holland.|Во время войны она жила в Голландии.
There was no food, and she was very ill.|Еды не было, и она тяжело болела.
Audrey loved ballet, but she was too tall and too weak.|Одри любила балет, но была слишком высокой и слабой.
So she became an actress.|И она стала актрисой.
Her film Roman Holiday was a big success.|Её фильм «Римские каникулы» имел огромный успех.
She won an Oscar at the age of 24.|Она получила «Оскар» в 24 года.
Later she had two sons and a quiet home in Switzerland.|Потом у неё были два сына и тихий дом в Швейцарии.
In her last years she worked for UNICEF.|В последние годы она работала в ЮНИСЕФ.
She went to Africa and helped hungry children.|Она ездила в Африку и помогала голодным детям.`,
`Where was Audrey born?|in Brussels|in London|in Rome
What did she love first?|ballet|cooking|football
What did she win for Roman Holiday?|an Oscar|a car|a house
Who did she help in Africa?|hungry children|actors|her sons`,
`What is your favourite film with a beautiful actress?|Ваш любимый фильм с красивой актрисой?
Is it better to be beautiful or kind?|Лучше быть красивой или доброй?
What did you want to be as a child?|Кем вы хотели стать в детстве?`,
"Напишите биографию своей мамы или бабушки: где родилась, где жила, кем работала, что любила. Шесть предложений.","Рост Одри был около 170 сантиметров: по тем временам для балерины много.");

SC("a1b2","bio","Charlie Chaplin","Чарли Чаплин",
`funny|смешной
hat|шляпа
silent|немой, молчаливый
stage|сцена
laugh|смеяться
hungry|голодный`,
`Charlie Chaplin was born in London in 1889.|Чарли Чаплин родился в Лондоне в 1889 году.
His parents were singers.|Его родители были певцами.
The family was very poor.|Семья была очень бедной.
Charlie was on stage at the age of five.|В пять лет Чарли вышел на сцену.
Later he went to America.|Позже он уехал в Америку.
His hero was a little man with a black hat.|Его героем был маленький человек в чёрной шляпе.
The man had big shoes and a small jacket.|У него были огромные ботинки и тесный пиджак.
He was poor, but he was always polite.|Он был беден, но всегда вежлив.
The films were silent, but people laughed and cried.|Фильмы были немыми, но люди смеялись и плакали.
Chaplin wrote the music too.|Музыку Чаплин тоже писал сам.
He had eleven children.|У него было одиннадцать детей.`,
`Where was Chaplin born?|in London|in New York|in Paris
How old was he on stage?|five|fifteen|eleven
How were the films?|silent|in colour|very long
How many children did he have?|eleven|two|five`,
`What makes you laugh?|Что вас смешит?
Do you like old films?|Вы любите старые фильмы?
Who is the funniest person in your family?|Кто самый смешной в вашей семье?`,
"Придумайте своего смешного героя: одежда, походка, характер, что он любит. Шесть предложений.","В 1972 году Чаплину вручили почётный «Оскар», и зал аплодировал стоя двенадцать минут.");

SC("a1c1","land","Scotland","Шотландия",
`mountain|гора
lake|озеро
skirt|юбка
monster|чудовище
rain|дождь
clan|род, клан`,
`Scotland is in the north of Great Britain.|Шотландия на севере Великобритании.
The capital is Edinburgh.|Столица — Эдинбург.
There are mountains, lakes and old castles.|Там горы, озёра и старые замки.
It often rains there.|Там часто идут дожди.
On holidays men wear kilts.|По праздникам мужчины надевают килты.
A kilt looks like a skirt, but don't say that!|Килт похож на юбку, но так не говорите!
Every clan has its colours.|У каждого клана свои цвета.
People play the bagpipes at weddings.|На свадьбах играют на волынке.
Loch Ness is a very deep lake.|Лох-Несс — очень глубокое озеро.
Some people say there is a monster in it.|Некоторые говорят, что в нём живёт чудовище.
Tourists love her and call her Nessie.|Туристы её обожают и зовут Несси.`,
`What is the capital of Scotland?|Edinburgh|London|Dublin
When do men wear kilts?|on holidays|every day|at night
What is Loch Ness?|a lake|a mountain|a castle
Who is Nessie?|a monster|a queen|a tourist`,
`How is Scotland like the Caucasus?|Чем Шотландия похожа на Кавказ?
What do men wear at weddings in your region?|Что мужчины надевают на свадьбу у вас?
Is Nessie real?|Несси существует?`,
"Сравните Шотландию и Кабардино-Балкарию: горы, роды, музыка, одежда. Шесть предложений: They have… We have…","Клан и адыгский род и правда похожи: общая фамилия, своя история и гордость. Только узор у шотландцев на килте.");

SC("a1c2","land","A school day in England","Школьный день в Англии",
`uniform|форма
lesson|урок
subject|предмет
lunch|обед
homework|домашняя работа
break|перемена`,
`English children start school at five.|Английские дети идут в школу в пять лет.
They wear a uniform.|Они носят форму.
Lessons start at about nine o'clock.|Уроки начинаются около девяти.
There is a break at half past ten.|В половине одиннадцатого перемена.
Children have lunch at school.|Обедают дети в школе.
Some children bring sandwiches from home.|Некоторые приносят сэндвичи из дома.
They don't call the teacher by name.|Учителя не называют по имени.
They say Miss or Sir.|Говорят «мисс» или «сэр».
School finishes at about half past three.|Уроки заканчиваются около половины четвёртого.
At sixteen they have big exams.|В шестнадцать у них серьёзные экзамены.
A public school is not free, it is very expensive!|А public school не бесплатная, она очень дорогая!`,
`When do children start school?|at five|at seven|at ten
What do they wear?|a uniform|jeans|a kilt
What do they call a man teacher?|Sir|Mike|Father
What is a public school in England?|an expensive private school|a free school|a school for teachers`,
`What was your favourite subject at school?|Какой предмет был вашим любимым?
Did you wear a uniform?|Вы носили форму?
Who was your best teacher?|Кто был вашим лучшим учителем?`,
"Опишите свой школьный день: форма, уроки, обед, любимая учительница. Шесть предложений в прошедшем времени.","Public school назвали так, потому что когда-то туда могли прийти дети отовсюду, лишь бы родители платили. В США public school и правда бесплатная.");

SG("a1s1","speech","Could you…? Asking politely","Просим вежливо",
`Лестница вежливости: Give me… (приказ) → Can I have…? (обычно) → Could I have…? (вежливо) → Could I possibly…? (очень).
Want в просьбе звучит по-детски: не I want tea, а I'd like some tea.
Отказ начинаем с I'm sorry или I'm afraid и добавляем причину.
Не You must, а Could you… или Would you mind…`,
`Could I have the menu, please?|Можно мне меню, пожалуйста?
Could you help me with my bag?|Не поможете мне с сумкой?
I'd like a table for two, please.|Мне бы столик на двоих, пожалуйста.
I'm afraid I'm busy on Friday.|Боюсь, в пятницу я занята.
Of course. No problem.|Конечно. Без проблем.`,
`c|Самое вежливое:|Could I have some water, please?|Give me water.|I want water.
c|Отказываем мягко:|I'm sorry, I can't today.|No.|I don't want.
c|___ you open the window, please?|Could|Must|Do
c|В кафе: ___ a coffee, please.|I'd like|I want|Give
c|Вас просят о помощи, вы согласны.|Of course.|You're welcome.|Please.
o|Could you speak slowly please|Не могли бы вы говорить медленно?
o|I'm afraid we don't have a table|Боюсь, у нас нет столика.
t|Можно мне счёт, пожалуйста?|Could I have the bill, please?;Can I have the bill, please?
t|Не могли бы вы мне помочь?|Could you help me?;Could you help me, please?
l|I'd like some tea, please.|Мне бы чаю, пожалуйста.`,
`Ask me for five things politely.|Попросите у меня пять вещей вежливо.
Say no to an invitation, but be nice.|Откажитесь от приглашения, но мило.`,
"Перепишите вежливо: Give me the salt. I want a new room. Open the door. Wait! Tell me the price.","Англичанин скорее скажет три лишних please, чем одно прямое «дай». В этом и состоит вся наука.");

SG("a1o1","spell","-s, -es, -ies, -ing","Окончания без ошибок",
`y после согласной меняется на ies: baby → babies, study → studies. После гласной нет: boy → boys, plays.
После o, s, x, ch, sh пишем es: goes, watches, washes.
Перед ing немая e исчезает: make → making, write → writing.
Короткий слог с одной гласной удваивает последнюю: sit → sitting, run → running, swim → swimming.`,
`She studies English and watches films.|Она учит английский и смотрит фильмы.
He goes to work at eight.|Он уходит на работу в восемь.
I am writing a letter.|Я пишу письмо.
The boys are swimming.|Мальчики плавают.
Two babies are sleeping.|Двое малышей спят.`,
`c|study: she…|studies|studys|studyes
c|play: he…|plays|plaies|playes
c|watch: she…|watches|watchs|watchies
c|write + ing|writing|writeing|writting
c|run + ing|running|runing|runeing
c|baby, два…|babies|babys|babyes
f|She gos to the park.|She goes to the park.|Она ходит в парк.
f|He is makeing tea.|He is making tea.|Он делает чай.
f|They are siting outside.|They are sitting outside.|Они сидят на улице.
l|My sister studies at night.|Моя сестра учится по ночам.
l|The children are running.|Дети бегут.`,
`What is everybody doing now?|Что все сейчас делают?
What does your friend do every day?|Что ваша подруга делает каждый день?`,
"Напишите по два слова на каждое правило и одно предложение с каждым.","Удвоение нужно, чтобы гласная осталась короткой: hoping (надеясь) и hopping (прыгая) отличаются одной буквой p.");

SG("a1p1","punct","My mother's cake","Апостроф владельца и запятая в списке",
`Чья вещь: + 's. my mother's cake, Tom's car.
Если слово уже на -s: только апостроф. my parents' house.
its (его, её) БЕЗ апострофа, it's = it is.
В списке запятые, перед последним and: tea, bread and honey.
Просто много предметов — никакого апострофа: two cats, а не two cat's.`,
`This is my daughter's room.|Это комната моей дочери.
My parents' house is in the mountains.|Дом моих родителей в горах.
The cat is in its box.|Кот в своей коробке.
It's a lovely day.|Чудесный день.
I need milk, bread, cheese and eggs.|Мне нужны молоко, хлеб, сыр и яйца.`,
`c|сумка Анны|Anna's bag|Annas bag|bag's Anna
c|дом родителей|my parents' house|my parent's' house|my parents house's
c|две кошки|two cats|two cat's|two cats'
c|Собака ест свою еду. The dog is eating ___ food.|its|it's|its'
c|___ cold today.|It's|Its|Its'
f|This is my sons car.|This is my son's car.|Это машина моего сына.
f|I have three apple's.|I have three apples.|У меня три яблока.
f|We need tea sugar and lemons.|We need tea, sugar and lemons.|Нам нужны чай, сахар и лимоны.
f|Its my husbands birthday.|It's my husband's birthday.|Сегодня день рождения моего мужа.`,
`Whose things are on the table?|Чьи вещи на столе?
Name five things you need to buy.|Назовите пять вещей, которые надо купить.`,
"Напишите список покупок одним предложением и три предложения о вещах близких: my sister's…, my friend's…","Лишний апостроф у зеленщиков (apple's, tomato's) так распространён, что получил имя: greengrocer's apostrophe.");

SG("a1y1","synt","Questions and negatives","Вопросы и отрицания",
`Нет глагола be? Зовём помощника do / does, в прошлом did.
Вопрос: (слово) + помощник + кто + глагол. Where do you live?
Помощник забирает окончание: She works → Does she work? He went → Did he go?
Отрицание одно на всё предложение: I don't know anything.`,
`Where do you live?|Где вы живёте?
Does she speak English?|Она говорит по-английски?
Did you call your mother?|Вы позвонили маме?
I don't know anything about it.|Я ничего об этом не знаю.
He doesn't work on Friday.|Он не работает в пятницу.`,
`c|___ she like tea?|Does|Do|Is
c|Where ___ you go yesterday?|did|do|were
c|He ___ eat meat.|doesn't|don't|isn't
c|Я никого не вижу.|I don't see anybody.|I don't see nobody.|I not see anybody.
c|Did he ___ home?|go|went|goes
o|What time do you get up|Во сколько вы встаёте?
o|Why did they go home early|Почему они рано ушли домой?
o|She doesn't like cold weather|Она не любит холодную погоду.
t|Где он работает?|Where does he work?
t|Мы не живём здесь.|We don't live here
t|Вы видели Анну?|Did you see Anna?`,
`Ask Dayana six questions: who, what, where, when, why, how.|Задайте Даяне шесть вопросов.
Say three things you don't do.|Назовите три вещи, которых вы не делаете.`,
"Составьте интервью со звездой: восемь вопросов, из них три о прошлом.","Помощник do ничего не переводит, он просто работает грузчиком: носит время и лицо, чтобы глагол шёл налегке.");

SG("a1f1","form","Teacher, helpful","Кто делает и какой",
`-er, -or: человек по делу. teach → teacher, sing → singer, act → actor.
-ful: полный чего-то. help → helpful, beauty → beautiful. Одна l!
-y: погода и вид. rain → rainy, sun → sunny.
-er бывает и у вещей: cook → cooker, но cooker — это плита, а повар — a cook.`,
`My sister is a singer.|Моя сестра певица.
You are very helpful.|Вы очень помогли.
It is a sunny day.|Солнечный день.
He is a famous actor.|Он известный актёр.
The driver was careful.|Водитель был осторожен.`,
`c|Кто пишет книги?|a writer|a writor|a writing
c|повар|a cook|a cooker|a cookor
c|дождливый|rainy|rainful|rainer
c|полезный (use)|useful|usefull|usy
c|красивый (beauty)|beautiful|beautyful|beautifull
c|тот, кто играет в кино|an actor|an acter|an actful
t|певец, певица|singer;a singer
t|солнечный|sunny
t|водитель|driver;a driver
l|The teacher was very helpful.|Учитель очень помог.`,
`Name three people by their jobs.|Назовите трёх людей по их делу.
Describe today with a word on -y.|Опишите сегодняшний день словом на -y.`,
"Возьмите глаголы teach, drive, sing, write, dance, paint. Сделайте из каждого человека и напишите о трёх из них по предложению.","full (полный) пишется с двумя l, а в хвосте -ful остаётся одна. Запомнить легко: хвост короче слова.");

SG("a1e1","essay","A letter to a friend","Письмо подруге",
`Начало: Dear Lena, — запятая, а новая строка с большой буквы.
Первая фраза: How are you? Thank you for your letter.
Середина: две новости. Связки: first, then, but, because, also.
Просьба или вопрос: Write to me soon! What's new?
Конец: Love, / Best wishes, и имя на новой строке.`,
`Dear Lena,|Дорогая Лена!
Thank you for your letter.|Спасибо за письмо.
I am learning English now, and it is fun.|Я сейчас учу английский, и это весело.
Yesterday I went to the mountains with my son.|Вчера я ездила с сыном в горы.
It was cold, but we had hot tea.|Было холодно, но у нас был горячий чай.
What's new with you?|Что у тебя нового?
Write to me soon!|Напиши мне скорее!
Love, Zhanetta|С любовью, Жанетта`,
`c|Как начать письмо подруге?|Dear Lena,|Hello Mrs Lena!|Respected Lena!
c|Как закончить?|Love, Zhanetta|Goodbye forever|The end
c|I was tired, ___ I was happy.|but|because|first
c|I stayed at home ___ it was cold.|because|but|also
c|После Dear Lena ставим|запятую|точку|двоеточие
o|Thank you for your beautiful card|Спасибо за твою красивую открытку.
t|Как дела?|How are you?
t|Напиши мне скорее!|Write to me soon
f|dear anna|Dear Anna,|Дорогая Анна! (первая строка письма)`,
`Tell me two pieces of news.|Расскажите мне две новости.
Who do you want to write to?|Кому вы хотите написать?`,
"Напишите письмо старой подруге: спасибо, две новости, вопрос, подпись. Восемь предложений.","Dear пишут и подруге, и налоговой. Это просто вежливое начало, никакой особой нежности в нём нет.");
