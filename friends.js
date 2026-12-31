/* Друзья из кабинета: Арчи, фикус Бенжамин, Жан Рено и диван.
   Фразы можно менять: каждая в кавычках, через запятую. ok — всё хорошо, low — скучает, sad — грустит, give — после заботы. */
window.PALS = {
  dog: { names:["Арчи","Арчуня","Ачипуся"], who:"кавапу", need:"food", stock:"Еда", act:"Покормить", en:["You are my best friend!","Ты мой лучший друг!"],
    ok:["Я сытый, пушистый и очень тебя люблю!","Сижу за рулём и жду тебя. Поехали учить слова!","Ты сегодня такая умная! Я сразу заметил, у меня нюх.","Гав! По-английски это woof. Видишь, я тоже учусь."],
    low:["Я проверил миску. Там пусто. Проверил ещё раз. Всё ещё пусто.","Давай один маленький урок? А потом ужин!","Лежу на ковре и думаю о тебе. И немного о сыре."],
    sad:["Я скучаю. Посидим вместе пять минут?","Ачипуся грустит. Но я верю: ты придёшь, и всё будет хорошо."],
    give:["Ням! Спасибо! Ты лучшая!","Вкусно! Теперь обниматься.","Хвост сам виляет, я тут ни при чём!"] },
  ficus: { names:["Фикус Бенжамин"], who:"растение с характером", need:"water", stock:"Вода", act:"Полить", en:["I am green and happy.","Я зелёный и счастливый."],
    ok:["Расту по одному листочку. Вы по одному слову. Мы похожи.","Тянусь к свету, Жанетта Бубовна. И вам советую.","Мне хорошо. Листья блестят, горы видны."],
    low:["Жанетта Бубовна, земля суховата. Я не жалуюсь, просто отмечаю.","Листья немного поникли. Урок и глоток воды всё исправят."],
    sad:["Я теряю листья, но корни крепкие. Один урок, и я оживу.","Веточки сухие, а почка ещё зелёная. Я вас дождусь."],
    give:["Ах, какая свежесть! Чувствую новый листок.","Благодарю. Пью медленно и с удовольствием."] },
  car: { names:["Жан Рено","Жанреношка"], who:"белый и быстрый", need:"fuel", stock:"Бензин", act:"Заправить", en:["Let's go, Zhanetta!","Поехали, Жанетта!"],
    ok:["Bonjour, мадам! Бак полон, дорога свободна.","Мотор мурлычет. Куда едем: в горы или в Лондон?","С такой хозяйкой хоть в кругосветное путешествие!"],
    low:["Мадам, стрелка ползёт вниз. Заедем на урок? Там отличная заправка.","Жанреношка стоит во дворе и вздыхает фарами."],
    sad:["Бак пуст, фары погасли. Один урок, и я снова на ходу!","Стою. Жду. Мечтаю о дороге с вами, мадам."],
    give:["Merci, мадам! Чувствую силу в каждом колесе.","Вот это бензин! Высший сорт, прямо с урока."] },
  sofa: { names:["Диван"], who:"", en:["I miss you!","Я скучаю по вам!"],
    ok:["У-у-у! Вы здесь, но не на мне! Садитесь скорее.","Я такой мягкий, а вы так далеко… Берите чай и возвращайтесь!","Плачу всеми пружинами. Без вас я просто мебель.","Подушки остыли! Срочно нужна Жанетта Бубовна."],
    sad:["Вас так долго не было! Я уже просел от тоски. Садитесь, начнём с одного слова.","У-у-у… Я берегу ваше место. Никого не пускаю, даже Арчи."] }
};

const Pals = {
  keys:["dog","ficus","car"], RU:{ food:["еда","порция еды"], water:["вода","порция воды"], fuel:["бензин","порция бензина"] },
  /* Полный запас тает за 10 дней, один урок восполняет половину */
  st(k){ S.pals ||= {}; return S.pals[k] ||= { v:50, t:Date.now() }; },
  level(k){ const p = this.st(k); return Math.max(0, Math.min(100, p.v - Math.max(0, Date.now()-p.t)/864e5*10)); },
  mood(k){ if (k==="sofa") return this.away()>3 && !Shop.resting() ? 1 : 3; const v = this.level(k); return v>=60 ? 3 : v>=25 ? 2 : v>0 ? 1 : 0; },
  away(){ const d = Object.keys(S.days).filter(x=>S.days[x].act?.length).sort().at(-1); return d ? Math.round((new Date(dayKey())-new Date(d))/864e5) : 0; },
  word(k){ const m = this.mood(k); return { dog:["очень скучает","грустит","проголодался","сытый и весёлый"], ficus:["засыхает, но ждёт","теряет листья","хочет пить","зелёный и бодрый"], car:["бак пуст","грустит","бензин кончается","полный бак"] }[k][m]; },
  name(k){ return Care.ofDay(PALS[k].names); },
  line(k){ if (k==="parrot") return ""; const m = this.mood(k), p = PALS[k]; return Care.any(m===3 ? p.ok : m===2 ? p.low : p.sad); },
  worst(){ return [...this.keys].sort((a,b)=>this.level(a)-this.level(b))[0]; },
  gain(){ for (const n of ["food","water","fuel"]) S.sup[n]++; save(); },
  /* Порции дают только уроки. Когда курс пройден целиком, раз в день порцию даёт повторение */
  small(){ const t = today(); if (nextLesson() || t.sup) return ""; t.sup = 1; const k = this.worst(), n = PALS[k].need; S.sup[n]++; save(); return `И ${this.RU[n][1]}: ${this.name(k)} ждёт`; },
  feed(k){ const n = PALS[k].need, p = this.st(k);
    if (S.sup[n]<1) return { no:1, t:`${PALS[k].stock}: пока пусто. Пройдите урок, и появится новая порция.` };
    if (this.level(k)>90) return { no:1, t:"Спасибо, мне пока хватает! Оставим на потом." };
    S.sup[n]--; p.v = Math.min(100, this.level(k)+50); p.t = Math.max(Date.now(),p.t); save(); return { t:Care.any(PALS[k].give) }; },
  photo(good){ if (good) return "pals/archie-car.jpg"; const m = this.mood("dog"); return "pals/archie-"+(m===3 ? Care.ofDay(["car","bee","parka","puppy"]) : m===2 ? "close" : "rug")+".jpg"; },
  /* Круглый портрет. scene — вырезанная картинка без фона, для квестов */
  pic(k, good, scene){ const m=this.mood(k); if (k==="dog") return scene?'<img src="room/dog.webp" alt="Арчи">':`<img src="${this.photo(good)}" alt="Арчи" width="96" height="96">`;
    const f={ ficus:"ficus"+m+"c", car:"car", sofa:"sofa-"+(S.set.sofa||"wine"), parrot:"parrot" }[k]; return `<img class="${scene?"":"fit "}p-${k}${k==="car"&&m<2?" dim":""}" src="room/${f}.webp" alt="">`; },
  meter(k){ const v = Math.round(this.level(k)); return `<div class="meter" role="img" aria-label="Запас ${v}%"><b class="m${this.mood(k)}" style="width:${Math.max(4,v)}%"></b></div>`; },
  strip(){ const can = this.keys.some(k=>S.sup[PALS[k].need]>0 && this.level(k)<=90);
    return `<button class="card pals" data-tab="cab"><b>${can?"Друзей можно покормить":"Друзья ждут нового урока"}</b><span class="palrow">${this.keys.map(k=>`<span><i class="pic">${this.pic(k)}</i>${this.meter(k)}<span class="small">${esc(k==="ficus"?"Бенжамин":this.name(k))}</span></span>`).join("")}</span></button>`; },
  cards(){ return `<div class="palcards">${this.keys.map(k=>`<div class="palcard"><i class="pic">${this.pic(k)}</i><div><b>${esc(this.name(k))}</b> <span class="small soft">${esc(this.word(k))}</span>${this.meter(k)}</div>${S.sup[PALS[k].need]?`<button class="btn main" data-act="feed" data-k="${k}">${PALS[k].act}<span class="cnt">${S.sup[PALS[k].need]}</span></button>`:`<button class="btn" data-act="sit">${nextLesson()?"Нужен урок":"К повторению"}</button>`}</div>`).join("")}</div>`; },
  /* Попугай говорит примерами из уже пройденных уроков */
  parrot(){ const ls=LESSONS.filter(l=>lesDone(l.id)), w=Care.any((ls.length?ls:[LESSONS[0]]).flatMap(l=>l.words)); return { en:[w[3],w[4]] }; },
  talk(k, text){ if (k==="parrot") { const p=this.parrot(); say(p.en[0]); return `<i class="pic">${this.pic(k)}</i><div><b>Попугай-полиглот</b><p>Повторяйте за мной!</p><div class="row">${sayBtn(p.en[0])}<span lang="en">${esc(p.en[0])}<br><span class="small soft" lang="ru">${esc(p.en[1])}</span></span></div></div>`; }
    const p = PALS[k]; return `<i class="pic">${this.pic(k)}</i><div><b>${esc(this.name(k))}</b><p>${esc(text)}</p><div class="row">${sayBtn(p.en[0])}<span lang="en">${esc(p.en[0])}<br><span class="small soft" lang="ru">${esc(p.en[1])}</span></span></div>${k==="sofa"?'<button class="btn main" data-act="sit">Сесть на диван и начать</button>':""}</div>`; }
};

/* ---------- Кабинет ----------
   Комната собрана из слоёв в папке room: 3D-рендер на моделях Poly Haven, настоящие фото Арчи, машины и попугая.
   ROOM — место каждого слоя на сцене 640×480: левый край, верх, ширина, высота. */
const ROOM = /*BOX*/{"wall":[0,0,640,337.5],"floor":[0,336.0,640,144.0],"sofa-wine":[104.5,207.5,378.0,193.0],"sofa-emerald":[104.5,207.5,378.0,193.0],"sofa-blue":[104.5,207.5,378.0,193.0],"sofa-mustard":[104.5,207.5,378.0,193.0],"ficus0":[0.0,135.5,246.5,344.5],"ficus1":[0.0,135.5,258.5,344.5],"ficus2":[0.0,135.5,263.0,344.5],"ficus3":[0.0,135.5,263.0,344.5],"rug":[23.5,359.0,587.5,92.0],"rock":[483.0,108.5,157.0,307.5],"shelf":[405.5,156.5,159.5,222.0],"globe":[444.5,117.0,76.5,64.0],"picture":[365.0,62.0,108.0,76.0],"photo":[551.5,49.0,78.5,74.0],"clock":[493.5,74.5,58.5,54.5],"curtain":[0.0,19.0,380.0,348.5],"cactus":[299.0,180.5,41.5,39.0],"pillow":[314.5,241.0,113.0,60.0],"table":[426.0,341.5,214.0,122.5],"lamp":[345.0,0.0,83.0,79.5],"disco":[446.5,0.0,75.5,82.5],"lights":[0.0,0.5,640.0,37.5],"bowl":[408.5,419.0,68.5,54.0],"goat":[131.5,350.5,119.5,121.0],"sofa":[104.5,207.5,378.0,193.0],"parrot":[150,191,48.2,128]}/*END*/;
const VIEWS=["day","sunset","snow","night","sea"];
const tear=(x,y,r=1,d=0)=>`<path class="tear" style="animation-delay:${d}s" d="M${x} ${y}q${-5*r} ${8*r} 0 ${11*r}q${5*r} ${-3*r} 0 ${-11*r}z" fill="#6FB9E8" stroke="#fff" stroke-width=".6"/>`;
/* Арчи: фото без фона и наряды поверх. Координаты как на фото 360×360 */
const WEAR = {
  bow:'<g transform="translate(196 312)"><path d="M0 0l-46-24q-8 24 0 48zM0 0l46-24q8 24 0 48z" fill="#8E1F3F"/><path d="M-8-4l-34-13M-8 4l-34 13M8-4l34-13M8 4l34 13" stroke="#5E1029" stroke-width="3" fill="none"/><rect x="-11" y="-13" width="22" height="26" rx="7" fill="#B22C54"/></g>',
  glasses:'<g fill="rgba(255,255,255,.14)" stroke="#2A1B14" stroke-width="7"><circle cx="148" cy="152" r="34"/><circle cx="236" cy="157" r="34"/><path d="M182 152q10-9 20 1M114 148l-34-12M270 156l30-8" fill="none" stroke-linecap="round"/></g><path d="M130 138q8-9 18-10M218 143q8-9 18-10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7" fill="none"/>',
  crown:'<defs><linearGradient id="gCrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A3"/><stop offset=".5" stop-color="#E2AE3A"/><stop offset="1" stop-color="#9A6A12"/></linearGradient></defs><g transform="translate(200 52) rotate(4)"><path d="M-62 4l-10-58 32 28L0-72l40 46 32-28L62 4q-62 16-124 0z" fill="url(#gCrown)" stroke="#7E5510" stroke-width="2"/><path d="M-62 4q62 16 124 0v14q-62 16-124 0z" fill="#B98420"/><g stroke="#fff" stroke-width="1.500"><circle cy="-74" r="8" fill="#C22F55"/><circle cx="-73" cy="-56" r="6" fill="#2F7D6B"/><circle cx="73" cy="-56" r="6" fill="#2F7D6B"/><circle cy="-14" r="8" fill="#3B639F"/></g></g>' };
const dogPic = (wear, sad) => `<image href="room/dog${wear==="bee"||wear==="parka"?"-"+wear:""}.webp" width="360" height="360"/>${WEAR[wear]||""}${sad?tear(150,176,2.200)+tear(236,182,2.200,.5):""}`;
const carPic = (m, top) => `<ellipse cx="350" cy="292" rx="330" ry="16" fill="#000" opacity=".34"/>${top==="bags"?'<g><path d="M250 24h250" stroke="#26292E" stroke-width="7" stroke-linecap="round"/><rect x="262" y="-52" width="104" height="70" rx="9" fill="#9A5527"/><path d="M286-52v70M342-52v70" stroke="#6B3614" stroke-width="7"/><path d="M296-52q18-18 36 0" stroke="#3B2415" stroke-width="6" fill="none"/><rect x="376" y="-36" width="92" height="54" rx="9" fill="#2C6B5C"/><path d="M376-10h92" stroke="#1E4C41" stroke-width="4"/><path d="M406-36q15-14 30 0" stroke="#1E4C41" stroke-width="5" fill="none"/></g>':top==="tree"?'<g><path d="M250 24h250" stroke="#26292E" stroke-width="7" stroke-linecap="round"/><path d="M560 4L250-46q-18 26-14 54 6 20 22 26z" fill="#1F5A38"/>'+[...Array(16)].map((_,i)=>`<path d="M${262+i*18} ${-40+i*3}l-26 ${-14+i*.6}M${262+i*18} ${22-i*1.2}l-26 ${14-i*.6}" stroke="${i%2?"#2E7A4C":"#174A2C"}" stroke-width="9" stroke-linecap="round"/>`).join("")+'<path d="M554 4h34" stroke="#6B4423" stroke-width="10"/><path d="M330-34v58M420-22v44" stroke="#C9A24B" stroke-width="5"/></g>':""}<image href="room/car.webp" width="700" height="300" ${m<2?'style="filter:brightness(.72) saturate(.6)"':""}/>${m===3?'<g class="glow"><ellipse cx="22" cy="132" rx="60" ry="34" fill="url(#gLamp)"/></g>':""}${m<2?tear(34,150,4)+tear(52,152,4,.5):""}${m<3?`<g transform="translate(330 -130) scale(2.600)"><rect width="46" height="36" rx="10" fill="#fff" stroke="#9AA3AE" stroke-width="1.500"/><path d="M17 35l6 9 6-9" fill="#fff"/><path d="M14 28v-16q0-3 3-3h9q3 0 3 3v16zM29 15q6 0 6 6v3q0 3-3 3" fill="none" stroke="${m===2?"#A8730F":"#C8342B"}" stroke-width="3"/></g>`:""}`;
/* Лицо дивана: появляется, когда его трогают или когда ему грустно */
const sofaFace = sad => `<g class="calm" ${sad?'display="none"':""} fill="none" stroke="#FBE3EE" stroke-width="3.200" stroke-linecap="round" opacity=".9"><path d="M262 262q8 8 16 0M308 262q8 8 16 0M281 276q12 10 24 0"/></g><g class="${sad?"":"cry"}"><path d="M257 249q9-8 18-4M311 245q9-4 18 4M281 285q12-11 24 0" stroke="#FBE3EE" stroke-width="3.200" fill="none" stroke-linecap="round"/><g fill="#FBE3EE"><ellipse cx="269" cy="261" rx="5.500" ry="7"/><ellipse cx="317" cy="261" rx="5.500" ry="7"/></g>${tear(269,270)}${tear(317,270,1,.4)}</g>`;
/* lite — картинка для магазина, без нажатий; full — со всеми друзьями */
function room({ own, set, lite=false, full=false, vb="0 0 640 480" }={}){ own ||= lite&&!full ? [] : S.owned.filter(x=>!S.off.includes(x)); set ||= S.set; const o=x=>own.includes(x), M=k=>lite&&!full?3:Pals.mood(k), all=!lite||full;
  const [x0,y0,vw,vh]=vb.split(" ").map(Number), see=b=>b&&b[0]<x0+vw&&b[0]+b[2]>x0&&b[1]<y0+vh&&b[1]+b[3]>y0;
  const im=(k,f=k)=>{ const b=ROOM[k]; return see(b)?`<image href="room/${f}.webp" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" preserveAspectRatio="none"/>`:""; };
  const hot=(id,label,art)=>!art?"":lite?`<g>${art}</g>`:`<g class="hot" data-k="${id}"><g>${art}</g></g>`;
  /* Нажатия ловят невидимые области поверх всех слоёв: сами картинки прямоугольные и загораживали бы друг друга */
  const HIT={ sofa:["Диван","M140 224H432V366H140z"], parrot:["Попугай-полиглот","M146 188H202V322H146z"], ficus:["Фикус Бенжамин","M0 136H128V232H78V382H0z"], car:["Жан Рено","M129 104H312V218H129z"], dog:["Арчи","M282 312H434V480H282z"] };
  const hits=lite?"":Object.keys(HIT).filter(k=>k!=="parrot"||o(k)).map(k=>`<path class="hit" d="${HIT[k][1]}" data-act="pal" data-k="${k}" role="button" tabindex="0" aria-label="${HIT[k][0]}"/>`).join("");
  const it=k=>o(k)?im(k):"";
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" ${lite?"":'role="group" aria-label="Ваш кабинет"'}><defs><radialGradient id="gLamp"><stop offset="0" stop-color="#FFF6CF" stop-opacity=".95"/><stop offset="1" stop-color="#FFE9A0" stop-opacity="0"/></radialGradient><clipPath id="cWin"><rect x="36" y="40" width="298" height="178"/></clipPath></defs>
  <rect width="640" height="480" fill="#E9E3E6"/>${see([36,40,298,178])?`<g clip-path="url(#cWin)"><image href="room/view-${set.view||"day"}.webp" x="36" y="40" width="298" height="180" preserveAspectRatio="xMidYMid slice"/>${hot("car","Жан Рено",`<g transform="translate(112 126) scale(.27)">${carPic(M("car"),set.car)}</g>`)}</g>`:""}
  ${im("wall","wall-"+(set.wall||"lav"))}${im("floor","floor-"+(set.floor||"oak"))}
  ${it("lights")}${it("curtain")}${it("cactus")}${it("picture")||(o("pic")?im("picture"):"")}${it("clock")}${it("photo")}${it("shelf")}${o("globe")&&(o("shelf")||lite)?im("globe"):""}${it("rock")}${it("rug")}
  ${see(ROOM.sofa)||see(ROOM["sofa-wine"])?im("sofa-"+(set.sofa||"wine"))+(o("pillow")?im("pillow"):"")+hot("sofa","Диван",sofaFace(M("sofa")<3)):""}
  ${o("parrot")?hot("parrot","Попугай-полиглот",im("parrot")):""}
  ${all?im("ficus"+M("ficus"),"ficus"+M("ficus")+"s")+hot("ficus","Фикус Бенжамин",im("ficus"+M("ficus"),"ficus"+M("ficus")+"p")):""}${it("table")||(o("tea")?im("table"):"")}${it("lamp")}${it("disco")}${o("disco")?`<g class="disco">${[[60,70],[210,250],[330,150],[420,120],[540,200],[600,60],[120,360],[380,390],[560,410],[250,440]].map((p,i)=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="9" ry="7" fill="${["#fff","#FFD9EC","#D6F0FF"][i%3]}" opacity=".26"/>`).join("")}</g>`:""}
  ${it("goat")||(o("toy")?im("goat"):"")}${it("bowl")}
  ${all?hot("dog","Арчи",`<g transform="translate(${S.wear==="bee"?"268 306":"270 306"}) scale(.485)">${dogPic(S.wear,M("dog")<2)}</g>`):""}${lite?"":window.Deco?.room()||""}${hits}</svg>`; }
document.addEventListener("keydown", e => { if ((e.key==="Enter"||e.key===" ") && e.target.matches?.(".hit")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click",{bubbles:true})); } });
