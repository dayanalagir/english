/* «Синий ключ», история с продолжением. Одна сцена после каждого урока, только из пройденных слов.
   Строка: English | перевод. В конце вопрос: ? вопрос | верный ответ | неверный | неверный */
window.STORY = {}; window.SCENE = (id, en, ru, txt) => { const L=txt.trim().split("\n").map(x=>x.split("|").map(y=>y.trim())); STORY[id] = { id, en, ru, s:L.filter(x=>x[0][0]!=="?"), q:L.filter(x=>x[0][0]==="?").map(x=>[x[0].slice(1).trim(),x.slice(1)]) }; };
SCENE(1,"Good morning, Vera!","Доброе утро, Вера!",`
Good morning, Vera! | Доброе утро, Вера!
Good morning, Max! | Доброе утро, Макс!
How are you? | Как дела?
I am fine, thank you. And you? | Хорошо, спасибо. А у тебя?
Fine, thank you. | Хорошо, спасибо.
Goodbye, Vera! | До свидания, Вера!
? Как дела у Веры? | Хорошо | Плохо | Она не ответила`);
SCENE(2,"A letter","Письмо",`
Hello! My name is Vera. | Здравствуйте! Меня зовут Вера.
My dog is Button. | Моя собака — Баттон, то есть Пуговка.
A book and tea, please. | Книгу и чай, пожалуйста.
Good evening, Vera! A letter! | Добрый вечер, Вера! Письмо!
A letter? Thank you, Max. | Письмо? Спасибо, Макс.
The letter is from… No name! | Письмо от… Имени нет!
? Чего нет в письме? | Имени | Слов | Буквы А`);
SCENE(3,"No name","Без имени",`
I am Vera. I am from a nice city. | Я Вера. Я из милого города.
I am a manager. | Я управляющая.
Max is my friend. He is a teacher. | Макс — мой друг. Он учитель.
The letter is in English. | Письмо на английском.
Hello, Vera! You are my friend. | Здравствуй, Вера! Ты мой друг.
Good language! But no name again. | Хороший язык! Но имени снова нет.
? Кто такой Макс? | Учитель | Врач | Управляющий`);
SCENE(4,"The family","Семья",`
This is my family. | Это моя семья.
My daughter is Kate. | Моя дочь — Кейт.
Her husband is Paul. | Её муж — Пол.
My brother is a teacher. | Мой брат — учитель.
My mother and my father are from England. | Мои мама и папа из Англии.
And Button is my family too! | И Баттон тоже моя семья!
Is the letter from my family? | Письмо от моей семьи?
? Кто такая Кейт? | Дочь Веры | Сестра Веры | Мама Веры`);
SCENE(5,"Not Max","Не Макс",`
Max is tall and kind. | Макс высокий и добрый.
He is not happy today. He is tired. | Сегодня он невесёлый. Он устал.
Max, is the letter from you? | Макс, письмо от тебя?
No, Vera. I am not so smart! | Нет, Вера. Я не настолько умён!
We are friends, and they are happy. | Мы друзья, и они счастливы.
She is smart, and the letter is beautiful. | Она умна, а письмо прекрасно.
? Письмо написал Макс? | Нет | Да | Он не сказал`);
SCENE(6,"Two letters","Два письма",`
I am fifty-two years old. | Мне пятьдесят два года.
My daughter is twenty-six. | Моей дочери двадцать шесть.
One dog, two friends, three books. | Одна собака, два друга, три книги.
And two letters! | И два письма!
Letter number two is from a phone number. | Письмо номер два — от телефонного номера.
Seven, four, nine, one, two… | Семь, четыре, девять, один, два…
And no name again! | И снова без имени!
? Сколько теперь писем? | Два | Одно | Три`);
SCENE(7,"The key","Ключ",`
This is my bag, and that is my phone. | Это моя сумка, а то мой телефон.
My glasses are on the table. | Мои очки на столе.
And what is this? A key! | А это что? Ключ!
The key is in the letter. | Ключ в письме.
This is not my key. | Это не мой ключ.
Button, is it your key? | Баттон, это твой ключ?
Button is under the chair with an apple. | Баттон под стулом с яблоком.
? Где был ключ? | В письме | В сумке | Под стулом`);
SCENE(8,"The door","Дверь",`
There are five doors in my house. | В моём доме пять дверей.
There is a door in the kitchen. No! | Есть дверь на кухне. Нет!
There is a door in the bathroom. No! | Есть дверь в ванной. Нет!
There is a small door in the garden. | Есть маленькая дверь в саду.
The key is big, and the door is small. | Ключ большой, а дверь маленькая.
There is a big dog in my bed. | В моей кровати большая собака.
Good night, Button. | Спокойной ночи, Баттон.
? Почему ключ не подошёл к двери в саду? | Он большой, а дверь маленькая | Дверь большая | В саду нет двери`);
SCENE(9,"The blue key","Синий ключ",`
I have a new letter and an old key. | У меня новое письмо и старый ключ.
The key is blue. | Ключ синий.
It has a small white letter on it: R. | На нём маленькая белая буква: R.
Max has green eyes and good glasses. | У Макса зелёные глаза и хорошие очки.
Look, Vera! There is a word here. | Смотри, Вера! Здесь есть слово.
The word is “home”. | Это слово «дом».
My home? Your home? | Мой дом? Твой дом?
? Какое слово на ключе? | home | key | house`);
SCENE(10,"Every day","Каждый день",`
Every day I get up at seven. | Каждый день я встаю в семь.
I drink tea and eat breakfast. | Я пью чай и завтракаю.
Button and I go to the garden. | Мы с Баттоном идём в сад.
I usually work and then read. | Обычно я работаю, а потом читаю.
Now I have the key on the table every day. | Теперь у меня на столе каждый день ключ.
We eat dinner and look at it. | Мы ужинаем и смотрим на него.
Button and I sleep, but the key is there. | Мы с Баттоном спим, но ключ там.
? Где лежит ключ? | На столе | В саду | В кровати`);
SCENE(11,"Half past ten","Половина одиннадцатого",`
It is half past ten in the evening. | Половина одиннадцатого вечера.
It is late. Vera is in bed. | Поздно. Вера в постели.
The phone! What time is it? | Телефон! Который час?
Hello? Good evening. Who are you? | Алло? Добрый вечер. Кто вы?
A small voice: The key is for you, Vera. | Тихий голос: ключ для вас, Вера.
What key? What door? | Какой ключ? Какая дверь?
Good night, says the voice. | Доброй ночи, говорит голос.
And now it is quarter to eleven. | И вот уже без четверти одиннадцать.
? Когда позвонили? | Поздно вечером | Утром | Днём`);
SCENE(12,"On Thursday","В четверг",`
On Monday Vera goes to work. | В понедельник Вера идёт на работу.
On Tuesday she has a meeting. | Во вторник у неё встреча.
She is always busy. | Она всегда занята.
But on Thursday she never works late. | Но в четверг она никогда не работает допоздна.
On Thursday she drinks tea with Max. | В четверг она пьёт чай с Максом.
He reads the letter again. | Он снова читает письмо.
Vera, the letters always come on Friday! | Вера, письма всегда приходят в пятницу!
Friday is tomorrow! | Пятница — это завтра!
? Когда приходят письма? | В пятницу | В понедельник | В воскресенье`);
/* Мостик к уровню A1 */
SCENE("b1a","A quiet Sunday","Тихое воскресенье",`
It is Sunday morning. | Воскресное утро.
Vera has no meeting and no phone. | У Веры нет ни встреч, ни телефона.
She gets up late and drinks tea in the garden. | Она встаёт поздно и пьёт чай в саду.
Button is happy. He eats an apple. | Баттон счастлив. Он ест яблоко.
Vera reads an old book. | Вера читает старую книгу.
There is a photo in the book. | В книге фотография.
Two women and a blue door. | Две женщины и синяя дверь.
? Что на фотографии? | Две женщины и синяя дверь | Собака и сад | Вера и Макс`);
SCENE("b1b","The photo","Фотография",`
Who are the women in the photo? | Кто эти женщины на фотографии?
One woman is tall and has black eyes. | Одна женщина высокая, у неё чёрные глаза.
She is Vera's grandmother, Nina. | Это бабушка Веры, Нина.
The second woman is small and very beautiful. | Вторая женщина маленькая и очень красивая.
Vera does not know her name. | Вера не знает её имени.
But there is a letter on the photo: R. | Но на фотографии есть буква: R.
R is on the key too! | R есть и на ключе!
? Кто высокая женщина? | Бабушка Веры | Мама Макса | Кейт`);
SCENE("b1c","Vera's day","День Веры",`
Vera is a manager. She has a small team. | Вера управляющая. У неё маленькая команда.
She gets up at seven and goes to work at nine. | Она встаёт в семь и идёт на работу в девять.
In the afternoon she has a meeting. | Днём у неё встреча.
In the evening she eats dinner with Button. | Вечером она ужинает с Баттоном.
But now she always has the photo in her bag. | Но теперь фотография всегда у неё в сумке.
She looks at the blue door every day. | Каждый день она смотрит на синюю дверь.
Where is this door? | Где эта дверь?
? Что у Веры всегда в сумке? | Фотография | Книга | Яблоко`);
SCENE(13,"Bread and honey","Хлеб и мёд",`
It is Friday. Vera needs bread and milk. | Пятница. Вере нужны хлеб и молоко.
She has some cheese and two eggs. | У неё есть немного сыра и два яйца.
There is a new letter at the door. | У двери новое письмо.
And there is some honey with it! | А с ним мёд!
The honey is from a garden by the sea. | Мёд из сада у моря.
Vera eats bread, butter and honey. | Вера ест хлеб с маслом и мёдом.
Button needs some honey too. | Баттону тоже нужно немного мёда.
? Что пришло вместе с письмом? | Мёд | Сыр | Рыба`);
SCENE(14,"Do you like honey?","Вы любите мёд?",`
Max, do you like honey? | Макс, ты любишь мёд?
Yes, I do. It is delicious with hot tea. | Да. С горячим чаем он восхитительный.
I don't like sugar, but I like this honey. | Я не люблю сахар, но этот мёд мне нравится.
Look, there is a word: Rosa. | Смотри, тут слово: Роза.
Rosa! R is for Rosa! | Роза! R — это Роза!
Do you know Rosa, Vera? | Ты знаешь Розу, Вера?
No, I don't. But my grandmother has a friend in the photo. | Нет. Но у моей бабушки на фото подруга.
My favourite music, a cake and a mystery. | Любимая музыка, торт и тайна.
? Как зовут автора писем? | Роза | Нина | Кейт`);
SCENE(15,"Café Leo","Кафе Лео",`
Vera and Max are in a small café. | Вера и Макс в маленьком кафе.
I'd like chicken and a salad, please. | Мне курицу и салат, пожалуйста.
And a glass of water for my dog. | И стакан воды для моей собаки.
Here you are, says Leo, the waiter. | Пожалуйста, говорит Лео, официант.
How much is it? | Сколько с нас?
Leo looks at the key on the table. | Лео смотрит на ключ на столе.
A blue key! My mother has a photo of a blue door. | Синий ключ! У моей мамы есть фото синей двери.
It is a café by the sea. | Это кафе у моря.
? Что рассказал Лео? | Синяя дверь — это кафе у моря | Ключ от его кафе | Он не знает Розу`);
SCENE(16,"The office","Офис",`
Vera is the boss of a small company. | Вера — начальница маленькой компании.
Her team has ten people. | В её команде десять человек.
What do you do, Vera? I help people with their problems. | Чем вы занимаетесь, Вера? Я помогаю людям с их проблемами.
Today the problem is important, and it is hers. | Сегодня проблема важная, и она её собственная.
Our office is nice, says Vera, but I need some time. | Офис у нас хороший, говорит Вера, но мне нужно время.
Go, boss! We are a good team. | Идите, босс! Мы хорошая команда.
They love her, and she loves her job. | Они любят её, а она любит свою работу.
? Чего просит Вера? | Немного времени | Денег | Новый офис`);
SCENE(17,"I can help","Я могу помочь",`
Can you drive, Max? | Макс, ты умеешь водить?
Yes, I can, but slowly. | Да, но медленно.
I can cook, sing and dance, says Vera. | Я умею готовить, петь и танцевать, говорит Вера.
But I can't swim, and the café is by the sea! | Но я не умею плавать, а кафе у моря!
You can drink coffee there, says Max. | Там ты можешь пить кофе, говорит Макс.
Can Rosa speak Russian? | Роза говорит по-русски?
She can write English very well. | Она очень хорошо пишет по-английски.
I can understand her letters, and I am happy. | Я понимаю её письма, и я счастлива.
? Чего не умеет Вера? | Плавать | Петь | Готовить`);
SCENE(18,"The call","Звонок",`
Vera has the number from letter two. | У Веры есть номер из второго письма.
She calls and waits a minute. | Она звонит и ждёт минуту.
Hello, can I speak to Rosa, please? | Здравствуйте, можно поговорить с Розой?
Sorry, she is not here now. | Простите, её сейчас нет.
Can I send her a message? | Можно отправить ей сообщение?
Please tell her: Vera has the key. | Пожалуйста, скажите ей: ключ у Веры.
Dear Vera, says the voice, she waits for you every day. | Дорогая Вера, говорит голос, она ждёт вас каждый день.
? Что передала Вера? | Что ключ у неё | Что она занята | Что она дома`);
