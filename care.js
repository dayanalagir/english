/* Забота: отдых для глаз, чай, тёплые носки и слова от Даяны.
   Фразы от Даяны можно менять и добавлять: каждая в кавычках, через запятую. */
window.LOVE = {
  day: [
    "Мама, я рядом, даже когда далеко. Очень тебя люблю.",
    "Мамочка, ты самая умная женщина, которую я знаю.",
    "Мама, сегодня хватит и пяти минут. Я всё равно тобой горжусь.",
    "Я думаю о тебе. Обними Арчуню за меня.",
    "Ты столько лет заботилась обо всех. Этот час только твой.",
    "Мама, спешить некуда. Мы идём вместе, и я никуда не денусь.",
    "Люблю тебя очень. Позвони мне, когда захочешь, просто так.",
    "Ты знаешь русский, кабардинский и немецкий. Английскому повезло.",
    "Мамочка, ты у меня сильная. Но отдыхать тоже можно.",
    "Скучаю. Скоро будем болтать по-английски и смеяться.",
    "Мама, спасибо тебе за всё. Я всегда с тобой.",
    "Как ты сегодня? Если устала, просто послушай диалог и попей чай."
  ],
  done: [
    "Я тобой горжусь, мама!",
    "Умница моя. Теперь отдыхай.",
    "Вот это да! Расскажешь мне потом, что узнала?",
    "Ты справилась. Люблю тебя очень.",
    "Ещё один шаг. А я рядом на каждом."
  ],
  brk: [
    "Мама, поставь чайник. Урок подождёт.",
    "Налей себе ещё тёплого чая. Можно с мёдом.",
    "Ноги тёплые? Если нет, надень цылъэпэд.",
    "Накинь кофту, если прохладно.",
    "Сядь поудобнее, подложи подушку под спину.",
    "Ты сегодня поела? Если нет, сначала еда, потом английский."
  ],
  late: "Мама, уже поздно. Можно лечь спать, а урок сделать завтра. Люблю тебя."
};
/* Поддержка по-английски, с озвучкой */
window.CHEER = [
  ["You are doing great!","У вас отлично получается!"],
  ["You are smart and strong.","Вы умная и сильная."],
  ["Every word is a step.","Каждое слово — это шаг."],
  ["Take your time.","Не торопитесь."],
  ["Your daughter loves you very much.","Ваша дочь очень вас любит."],
  ["I am proud of you, Mum.","Я горжусь тобой, мама."]
];

const Care = {
  sec: 0,
  ofDay(a){ const d = Math.floor((Date.now() - new Date().getTimezoneOffset()*60000)/864e5); return a[d % a.length]; },
  any: a => a[Math.random()*a.length|0],
  ding(f=520){ try { const c = this.ac ||= new (window.AudioContext||window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime; c.resume?.(); o.type="sine"; o.frequency.value=f; g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.16,t+.06); g.gain.exponentialRampToValueAtTime(.0001,t+1.4); o.connect(g).connect(c.destination); o.start(t); o.stop(t+1.5); } catch(e){} },
  note: t => `<div class="love"><p>${esc(t)}</p><span>Даяна</span></div>`,

  /* Раз в день перед первым уроком: устроиться удобно */
  before(go){
    const t = today(); if (t.cozy) return go(); t.cozy = 1; save();
    const it = ["Очки надела","Чай налила","Цылъэпэд на ногах","Кофта тёплая","Сижу удобно, спине хорошо","Я поела"];
    document.body.classList.add("inlesson");
    $("#chrome").innerHTML = ""; const late = new Date().getHours()>=22 || new Date().getHours()<5;
    page(`<div class="stack"><p class="kick">Перед уроком</p><h1>Устройтесь поуютнее</h1>${this.note(late?LOVE.late:"Мама, проверь, всё ли у тебя хорошо. Урок подождёт.")}<div class="cozy">${it.map(x=>`<button class="opt" data-act="c" aria-pressed="false"><i>${ICON.check}</i>${x}</button>`).join("")}</div><p class="soft small">Держите экран на расстоянии вытянутой руки. Размер букв меняется в настройках.</p></div>`,
      { c(b){ const on = b.classList.toggle("ok"); b.setAttribute("aria-pressed",on); if ($$(".cozy .ok").length===it.length && !t.cozyAll) { t.cozyAll=1; earn(5); toast(`Вот теперь хорошо! +5 ${COIN_B}`); } } });
    foot("Начинаем", go, "", "care");
  },
  /* Пауза между заданиями, никогда не посреди вопроса */
  maybe(go){
    if (!inLesson || !S.brk || this.sec < S.brk*60) return go();
    this.sec = 0; stopAll();
    page(`<div class="stack"><p class="kick">Пауза</p><h1>Глазам пора отдохнуть</h1><p>Одна минута. Смотреть на экран не нужно: о каждом шаге подскажет тихий звук.</p>${this.note(this.any(LOVE.brk))}</div>`);
    foot("Отдохнуть минуту", () => this.eyes(go), "", "care");
    $("#foot>div").insertAdjacentHTML("beforeend",'<button class="skip" id="later">Не сейчас</button>'); $("#later").onclick = go;
  },
  eyes(go){
    const st = [["Посмотрите в окно","Найдите самую далёкую точку: дерево, крышу, гору",20],["Медленно поморгайте","Мягко, как будто засыпаете",10],["Закройте глаза","Накройте их тёплыми ладонями и спокойно дышите",20],["Опустите плечи","Потянитесь и улыбнитесь",10]];
    let i = -1, left = 0, tm; const stop = () => clearInterval(tm);
    const next = () => { if (++i >= st.length) { stop(); this.ding(660); if (!today().eyes) today().eyes = 0; today().eyes++; earn(5);
        page(`<div class="stack"><p class="kick">Пауза</p><h1>Спасибо, что бережёте себя</h1><p>+5 ${COIN_B}</p>${this.note(this.any(LOVE.brk))}</div>`); foot("Вернуться к уроку", go, "", "care"); return; }
      left = st[i][2]; this.ding(440+i*50); page(`<div class="stack eyes"><h1>${st[i][0]}</h1><p>${st[i][1]}</p><div class="ring" id="ring">${left}</div></div>`); foot("Достаточно, вернуться", () => { stop(); go(); }, "", "care"); };
    next(); tm = setInterval(() => { if (!$("#ring")) return stop(); if (--left <= 0) next(); else $("#ring").textContent = left; }, 1000);
  }
};
