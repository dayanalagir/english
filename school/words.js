/* Ещё пачки слов: слово | перевод | пример | перевод примера. Попадают в «Слова по темам» */
{ const V = (id,lv,t,s) => VOCAB.push({ id, lv, t, w:s.trim().split("\n").map(x=>x.split("|").map(y=>y.trim())) });
V("sfeast","a1","Праздничный стол",`plate|тарелка|Put a plate on the table.|Поставь тарелку на стол.
fork|вилка|I need a clean fork.|Мне нужна чистая вилка.
spoon|ложка|This spoon is for the soup.|Эта ложка для супа.
knife|нож|Be careful with the knife!|Осторожно с ножом!
guest|гость|The first guest is here.|Первый гость уже здесь.
candle|свеча|Light the candle, please.|Зажги, пожалуйста, свечу.
gift|подарок|This gift is for you.|Этот подарок тебе.
grape|виноградина|She eats a grape and makes a wish.|Она ест виноградину и загадывает желание.
pie|пирог|My mother's pie is the best.|Мамин пирог самый лучший.
juice|сок|Do you want some orange juice?|Хочешь апельсинового сока?
sweet|сладкий|This tea is too sweet.|Этот чай слишком сладкий.
midnight|полночь|The party ends at midnight.|Вечеринка кончается в полночь.`);
V("sbody","a1","Тело и самочувствие",`arm|рука (от плеча)|My arm hurts.|У меня болит рука.
hand|кисть, ладонь|Give me your hand.|Дай мне руку.
leg|нога|His leg is better now.|Его нога уже лучше.
foot|ступня|My foot is cold.|У меня замёрзла ступня.
back|спина|I have a problem with my back.|У меня проблемы со спиной.
ear|ухо|The dog has one white ear.|У собаки одно белое ухо.
nose|нос|Your nose is red!|У тебя красный нос!
mouth|рот|Open your mouth, please.|Откройте рот, пожалуйста.
finger|палец|She has a ring on her finger.|У неё кольцо на пальце.
knee|колено|My knee doesn't like stairs.|Моё колено не любит лестниц.
cough|кашель|I have a bad cough.|У меня сильный кашель.
thirsty|хочет пить|I'm thirsty. Is there any water?|Я хочу пить. Есть вода?`);
V("sanim","a1","Звери и птицы",`cow|корова|The cow gives us milk.|Корова даёт нам молоко.
goat|коза|The goat is on the roof again.|Коза опять на крыше.
duck|утка|A duck is swimming in the lake.|Утка плывёт по озеру.
wolf|волк|The wolf lives in the forest.|Волк живёт в лесу.
fox|лиса|I can see a red fox.|Я вижу рыжую лису.
hare|заяц|A hare runs very fast.|Заяц бегает очень быстро.
eagle|орёл|An eagle is flying over the mountain.|Над горой летит орёл.
frog|лягушка|The frog is green and loud.|Лягушка зелёная и громкая.
bee|пчела|A bee makes honey.|Пчела делает мёд.
butterfly|бабочка|Look, a yellow butterfly!|Смотри, жёлтая бабочка!
tail|хвост|The dog's tail is happy.|У собаки радуется хвост.
feed|кормить|I feed the birds in winter.|Зимой я кормлю птиц.`);
V("sschool","a1","Школьный портфель",`pencil|карандаш|Can I have a pencil?|Можно мне карандаш?
page|страница|Open the book at page ten.|Откройте книгу на десятой странице.
board|доска|The word is on the board.|Слово написано на доске.
mark|оценка|She has a good mark in English.|У неё хорошая оценка по английскому.
pupil|ученик|There are twenty pupils in the class.|В классе двадцать учеников.
exam|экзамен|The exam is on Friday.|Экзамен в пятницу.
rule|правило|This rule is easy.|Это правило лёгкое.
sentence|предложение|Read the sentence again.|Прочитайте предложение ещё раз.
easy|лёгкий|It is easy when you know how.|Это легко, если знаешь как.
difficult|трудный|English is not so difficult.|Английский не такой уж трудный.
forget|забывать|I always forget this word.|Я вечно забываю это слово.
correct|правильный|Your answer is correct.|Ваш ответ правильный.`);
V("sverb","a1","Двенадцать нужных глаголов",`open|открывать|Open the window, please.|Откройте окно, пожалуйста.
close|закрывать|The shop will close at nine.|Магазин закроется в девять.
wash|мыть|I wash the cups in the evening.|Вечером я мою чашки.
clean|чистить, убирать|We clean the house on Saturday.|В субботу мы убираем дом.
sit down|сесть|Sit down and drink some tea.|Сядь и выпей чаю.
stand up|встать|Stand up slowly.|Вставайте медленно.
smile|улыбаться|Smile! It is free.|Улыбайтесь! Это бесплатно.
cry|плакать|Don't cry, it is only a film.|Не плачь, это всего лишь фильм.
put|класть, ставить|Put your bag here.|Поставьте сумку сюда.
bring|приносить|Bring your friend with you.|Приведи с собой подругу.
show|показывать|Show me your photo.|Покажи мне свою фотографию.
listen|слушать|Listen to this song.|Послушай эту песню.`);

V("shist","a2","История: войны, короли, находки",`century|век|This bridge was built in the last century.|Этот мост построили в прошлом веке.
battle|битва|The battle lasted for three days.|Битва длилась три дня.
kingdom|королевство|It was a small but rich kingdom.|Это было маленькое, но богатое королевство.
peace|мир|After the war there was peace at last.|После войны наконец наступил мир.
enemy|враг|Yesterday's enemy became a friend.|Вчерашний враг стал другом.
flag|флаг|There is a new flag on the tower.|На башне новый флаг.
tower|башня|You can see the sea from the tower.|С башни видно море.
treasure|сокровище|They found a treasure under the floor.|Под полом нашли сокровище.
servant|слуга|The servant knew every secret.|Слуга знал все тайны.
slave|раб|A slave had no rights at all.|У раба не было никаких прав.
free|свободный|In the end, all the people were free.|В итоге все люди стали свободны.
event|событие|It was the main event of the year.|Это было главное событие года.`);
V("slit","a2","Книжная полка",`novel|роман|I read this novel in two nights.|Я прочла этот роман за две ночи.
poem|стихотворение|She knows this poem by heart.|Она знает это стихотворение наизусть.
chapter|глава|The last chapter is the best.|Последняя глава самая лучшая.
hero|герой|The hero of the book is a dog.|Герой книги — собака.
author|автор|The author lived in our city.|Автор жил в нашем городе.
fairy tale|сказка|My grandmother told me a fairy tale every night.|Бабушка рассказывала мне сказку каждый вечер.
library|библиотека|The library is quiet in the morning.|Утром в библиотеке тихо.
title|название|I can't remember the title.|Не могу вспомнить название.
ending|конец, развязка|The film has a sad ending.|У фильма грустный конец.
translate|переводить|Can you translate this letter?|Можешь перевести это письмо?
magic|волшебство, волшебный|He has a magic mirror.|У него есть волшебное зеркало.
character|персонаж; характер|My favourite character is the old captain.|Мой любимый персонаж — старый капитан.`);
V("sfest","a2","Праздники и традиции",`celebrate|праздновать|We celebrate New Year with the whole family.|Мы празднуем Новый год всей семьёй.
tradition|традиция|It is an old family tradition.|Это старая семейная традиция.
wish|желание|Close your eyes and make a wish.|Закрой глаза и загадай желание.
fireworks|салют|We watched the fireworks from the balcony.|Мы смотрели салют с балкона.
decorate|украшать|The children decorate the tree together.|Дети вместе украшают ёлку.
costume|костюм|He came in a bear costume.|Он пришёл в костюме медведя.
pumpkin|тыква|She made soup from the pumpkin.|Она сварила суп из тыквы.
Easter|Пасха|At Easter we paint eggs.|На Пасху мы красим яйца.
parade|парад|The parade starts at noon.|Парад начинается в полдень.
relative|родственник|Every relative brought a cake.|Каждый родственник принёс торт.
toast|тост|Grandfather made a long toast.|Дедушка сказал длинный тост.
hug|обнимать|Hug me, I haven't seen you for a year!|Обними меня, я не видела тебя год!`);
V("snature","a2","Четыре времени года",`snowflake|снежинка|A snowflake landed on my nose.|Снежинка села мне на нос.
frost|мороз, иней|There was frost on the window.|На окне был иней.
melt|таять|The snow will melt in March.|Снег растает в марте.
bloom|цвести|The cherry trees bloom in April.|Вишни цветут в апреле.
leaf|лист|A yellow leaf fell on my book.|Жёлтый лист упал на мою книгу.
harvest|урожай|The harvest was good this year.|Урожай в этом году хороший.
heat|жара|I can't work in this heat.|Я не могу работать в такую жару.
breeze|ветерок|There is a light breeze from the sea.|С моря дует лёгкий ветерок.
puddle|лужа|The dog jumped into a puddle.|Собака прыгнула в лужу.
fog|туман|We couldn't see the road because of the fog.|Из-за тумана мы не видели дороги.
shade|тень|Let's sit in the shade.|Давай сядем в тени.
sunset|закат|The sunset was red and gold.|Закат был красно-золотой.`);
V("suk","a2","Британские мелочи",`queue|очередь|Everybody stood in a queue.|Все стояли в очереди.
biscuit|печенье|Would you like a biscuit with your tea?|Хотите печенье к чаю?
pub|паб|We had lunch in an old pub.|Мы пообедали в старом пабе.
lift|лифт|The lift doesn't work today.|Лифт сегодня не работает.
rubbish|мусор; ерунда|Take the rubbish out, please.|Вынеси мусор, пожалуйста.
lovely|чудесный|What a lovely garden!|Какой чудесный сад!
weather forecast|прогноз погоды|The weather forecast is usually wrong.|Прогноз погоды обычно ошибается.
pound|фунт|The ticket costs one pound.|Билет стоит один фунт.
underground|метро|The underground is faster than a taxi.|На метро быстрее, чем на такси.
castle|замок|The castle has a ghost.|В замке есть привидение.
countryside|сельская местность|They moved to the countryside.|Они переехали за город.
cheers|спасибо (по-дружески); будем!|Cheers! You are very kind.|Спасибо! Вы очень добры.`);

V("sspeech","b1","Вежливые слова на все случаи",`apologise|извиняться|I must apologise for the delay.|Я должна извиниться за задержку.
appreciate|ценить, быть благодарным|I really appreciate your help.|Я очень ценю вашу помощь.
suggest|предлагать|May I suggest another time?|Можно предложить другое время?
prefer|предпочитать|I would prefer a quiet table.|Я бы предпочла тихий столик.
unfortunately|к сожалению|Unfortunately, we are fully booked.|К сожалению, мест нет.
rude|грубый|It is rude to point at people.|Показывать на людей пальцем невежливо.
polite|вежливый|He gave a polite but cold answer.|Он ответил вежливо, но холодно.
favour|одолжение|Could you do me a favour?|Не окажете мне услугу?
disturb|беспокоить|I'm sorry to disturb you.|Простите за беспокойство.
interrupt|перебивать|Please don't interrupt your sister.|Пожалуйста, не перебивай сестру.
tactful|тактичный|She was tactful and changed the subject.|Она тактично сменила тему.
misunderstanding|недоразумение|It was a simple misunderstanding.|Это было простое недоразумение.`);
V("sbio","b1","Из чего складывается жизнь",`childhood|детство|Her childhood was short and hard.|Её детство было коротким и трудным.
graduate|оканчивать вуз|He will graduate next summer.|Он окончит университет следующим летом.
career|карьера|She gave up her career for her family.|Ради семьи она отказалась от карьеры.
rival|соперник|His brother was his greatest rival.|Брат был его главным соперником.
overcome|преодолевать|She managed to overcome her fear.|Ей удалось преодолеть страх.
inherit|унаследовать|They will inherit the old house.|Они унаследуют старый дом.
fame|слава|Fame came to him very late.|Слава пришла к нему очень поздно.
debt|долг|He spent ten years paying a debt.|Десять лет он выплачивал долг.
award|награда|The award surprised everyone.|Награда удивила всех.
devote|посвящать|She decided to devote her life to science.|Она решила посвятить жизнь науке.
legacy|наследие|His legacy is a hundred songs.|Его наследие — сто песен.
struggle|борьба, бороться|It was a long struggle for equal rights.|Это была долгая борьба за равные права.`);
V("sfilm","b1","Обсуждаем кино",`plot|сюжет|The plot is simple but clever.|Сюжет простой, но умный.
scene|сцена|The final scene made me cry.|Последняя сцена довела меня до слёз.
director|режиссёр|The director is only thirty.|Режиссёру всего тридцать.
cast|актёрский состав|The whole cast is brilliant.|Весь актёрский состав блестящий.
subtitles|субтитры|I watch films with English subtitles.|Я смотрю фильмы с английскими субтитрами.
twist|неожиданный поворот|Nobody expected that twist.|Такого поворота не ждал никто.
sequel|продолжение|The sequel is worse than the first film.|Продолжение хуже первого фильма.
villain|злодей|The villain is more interesting than the hero.|Злодей интереснее героя.
soundtrack|музыка к фильму|I listen to the soundtrack in the car.|Я слушаю музыку из фильма в машине.
moving|трогательный|It is a moving story about two sisters.|Это трогательная история о двух сёстрах.
predictable|предсказуемый|The ending was predictable.|Финал был предсказуемым.
review|рецензия, отзыв|I read a bad review and went anyway.|Я прочла плохой отзыв и всё равно пошла.`);
V("sprefix","b1","re-, over-, mis-, under-",`rewrite|переписать|I had to rewrite the whole letter.|Мне пришлось переписать всё письмо.
rebuild|отстроить заново|They want to rebuild the old theatre.|Старый театр хотят восстановить.
reconsider|передумать, пересмотреть|Please reconsider your decision.|Пожалуйста, подумайте ещё раз.
oversleep|проспать|If you oversleep, you will miss the train.|Если проспишь, опоздаешь на поезд.
overestimate|переоценить|Don't overestimate his patience.|Не переоценивай его терпение.
overcooked|пережаренный, переваренный|The fish was overcooked.|Рыбу пережарили.
misunderstand|понять неверно|Don't misunderstand me.|Не поймите меня неправильно.
mislead|вводить в заблуждение|Numbers can mislead people.|Цифры могут вводить людей в заблуждение.
misplace|положить не туда|I often misplace my glasses.|Я вечно кладу очки не туда.
underestimate|недооценить|Never underestimate a quiet person.|Никогда не недооценивайте тихих людей.
underpaid|недооплачиваемый|Nurses are often underpaid.|Медсёстрам часто недоплачивают.
undergo|переносить, проходить|He had to undergo an operation.|Ему пришлось перенести операцию.`);
V("sessay","b1","Кирпичики для эссе",`firstly|во-первых|Firstly, it is cheaper.|Во-первых, это дешевле.
moreover|более того|Moreover, it is good for your health.|Более того, это полезно для здоровья.
therefore|поэтому, следовательно|Therefore, we need a new plan.|Следовательно, нам нужен новый план.
for instance|например|Some birds, for instance, sleep in the air.|Некоторые птицы, например, спят в воздухе.
in contrast|напротив, в отличие|In contrast, my sister loves crowds.|А вот моя сестра, напротив, любит толпу.
as a result|в результате|As a result, prices went up.|В результате цены выросли.
opinion|мнение|Everyone has a right to an opinion.|Каждый имеет право на своё мнение.
advantage|преимущество|The main advantage is the price.|Главное преимущество — цена.
disadvantage|недостаток|The only disadvantage is the noise.|Единственный недостаток — шум.
example|пример|Let me give you an example.|Позвольте привести пример.
summarise|подводить итог|Let me summarise the main points.|Подведу итог главному.
issue|вопрос, проблема|This issue divides many families.|Этот вопрос раскалывает многие семьи.`);

V("spower","b2","Власть, право, протест",`reign|правление, царствовать|Her reign lasted for seventy years.|Её правление длилось семьдесят лет.
revolt|восстание|The tax led to an open revolt.|Налог привёл к открытому восстанию.
abolish|отменить|They voted to abolish the old law.|Они проголосовали за отмену старого закона.
sovereignty|суверенитет|The island never lost its sovereignty.|Остров никогда не терял суверенитета.
ally|союзник|A former enemy can become an ally.|Бывший враг может стать союзником.
treaty|договор|The treaty was signed at dawn.|Договор подписали на рассвете.
oppress|угнетать|No government should oppress its people.|Никакая власть не должна угнетать свой народ.
petition|петиция|Thousands signed the petition.|Петицию подписали тысячи.
riot|беспорядки|The peaceful march turned into a riot.|Мирное шествие переросло в беспорядки.
exile|изгнание, ссылка|He wrote his best book in exile.|Свою лучшую книгу он написал в изгнании.
heritage|наследие|We must protect our cultural heritage.|Мы должны беречь культурное наследие.
turmoil|смута, потрясения|The country was in turmoil for a decade.|Страну лихорадило десять лет.`);
V("sstyle","b2","О тексте: стиль и приёмы",`irony|ирония|The irony was lost on him.|Иронии он не уловил.
metaphor|метафора|The storm is a metaphor for her anger.|Буря — метафора её гнева.
narrator|рассказчик|The narrator is not to be trusted.|Рассказчику нельзя верить.
subtle|тонкий, едва заметный|There is a subtle difference in tone.|В тоне есть едва заметная разница.
vivid|яркий, живой|She gives a vivid picture of the war.|Она рисует живую картину войны.
concise|сжатый, краткий|Keep your answer clear and concise.|Отвечайте ясно и кратко.
imply|подразумевать|What exactly do you imply?|Что именно вы хотите сказать?
ambiguous|двусмысленный|The ending is deliberately ambiguous.|Финал намеренно неоднозначен.
tone|тон|The tone of the letter was icy.|Тон письма был ледяным.
excerpt|отрывок|He read an excerpt from his diary.|Он прочитал отрывок из дневника.
draft|черновик|This is only the first draft.|Это лишь первый черновик.
eloquent|красноречивый|His silence was more eloquent than words.|Его молчание было красноречивее слов.`);
V("sdebate","b2","Спорим красиво",`admittedly|надо признать|Admittedly, the idea has its charm.|Надо признать, в этой идее есть своя прелесть.
consequently|вследствие этого|Consequently, the show was cancelled.|Вследствие этого спектакль отменили.
outweigh|перевешивать|The benefits outweigh the risks.|Преимущества перевешивают риски.
undeniable|неоспоримый|It is an undeniable fact.|Это неоспоримый факт.
flaw|изъян|There is a flaw in your argument.|В вашем рассуждении есть изъян.
bias|предвзятость|The report shows a clear bias.|В отчёте видна явная предвзятость.
assumption|допущение|That is a dangerous assumption.|Это опасное допущение.
crucial|решающий|Timing is crucial in comedy.|В комедии решающее значение имеет момент.
controversial|спорный|It was a controversial decision.|Это было спорное решение.
concede|признать, уступить|I concede that you were right.|Признаю, вы были правы.
refute|опровергнуть|Nobody could refute her evidence.|Никто не смог опровергнуть её доказательства.
plausible|правдоподобный|He gave a plausible explanation.|Он дал правдоподобное объяснение.`);
V("sfamily2","b2","Семьи слов: корень и родня",`inaccurate|неточный|The map is old and inaccurate.|Карта старая и неточная.
irregular|нерегулярный|His visits became irregular.|Его визиты стали нерегулярными.
illegible|неразборчивый|The doctor's handwriting was illegible.|Почерк врача был неразборчив.
dishonest|нечестный|It would be dishonest to stay silent.|Молчать было бы нечестно.
creativity|творческие способности|Boredom is good for creativity.|Скука полезна для творчества.
strengthen|укреплять|These exercises strengthen the back.|Эти упражнения укрепляют спину.
simplify|упрощать|We need to simplify the rules.|Нам нужно упростить правила.
outstanding|выдающийся|She is an outstanding scientist.|Она выдающийся учёный.
heartbreaking|душераздирающий|It is a heartbreaking story.|Это душераздирающая история.
shorten|укорачивать|I asked them to shorten the sleeves.|Я попросила укоротить рукава.
priceless|бесценный|Her advice was priceless.|Её совет был бесценным.
unforgettable|незабываемый|It was an unforgettable evening.|Это был незабываемый вечер.`);
V("sclass","b2","Общество: кто мы и откуда",`upbringing|воспитание|He had a strict upbringing.|У него было строгое воспитание.
background|происхождение, среда|People from every background came to the meeting.|На встречу пришли люди из самых разных семей.
privilege|привилегия|Education was once a privilege.|Образование когда-то было привилегией.
snob|сноб|Don't be such a snob about food.|Не будь таким снобом в еде.
stereotype|стереотип|The film breaks an old stereotype.|Фильм ломает старый стереотип.
diverse|разнообразный|London is a diverse city.|Лондон — очень разный город.
integrity|порядочность|Nobody doubts her integrity.|В её порядочности никто не сомневается.
hospitality|гостеприимство|Our hospitality surprises foreigners.|Наше гостеприимство удивляет иностранцев.
ancestor|предок|My ancestor was a blacksmith.|Мой предок был кузнецом.
belonging|чувство принадлежности|Language gives us a sense of belonging.|Язык даёт нам чувство принадлежности.
mobility|подвижность|Social mobility is lower than we think.|Социальная подвижность ниже, чем мы думаем.
nostalgia|ностальгия|The song filled her with nostalgia.|Песня наполнила её ностальгией.`); }
