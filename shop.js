/* Магазин. b — цена в бубочках, z — в жанеттках. Цены и названия можно менять.
   at — какой кусок комнаты показать на картинке: левый край, верх, ширина. */
window.SHOP = {
  help: [
    { id:"hw",    b:40, name:"Заморозка домашки", about:"Плюс 7 дней к сроку одной домашки. Включается на главной, у самой домашки" },
    { id:"time",  b:50, name:"Доп. время на тесте", about:"Плюс 10 минут, один раз за тест. Предложим, когда время выйдет" },
    { id:"half",  b:30, name:"50 на 50", about:"Убирает неверные варианты в вопросе теста, остаются два" },
    { id:"again", b:60, name:"Вторая попытка", about:"Ошиблись в тесте? Можно ответить на вопрос ещё раз" },
    { id:"x2",    z:1,  name:"Двойные бубочки", about:"Следующий новый урок приносит вдвое больше бубочек", on:"Включить" },
    { id:"rest",  z:2,  name:"Отпуск на неделю", about:"Друзья сыты 7 дней, а сроки домашек сдвигаются", on:"Уйти в отпуск" },
    { id:"skip",  z:3,  name:"Пропуск урока", about:"Урок засчитан, его слова уходят в повторение. Включается на главной", }
  ],
  items: [
    { id:"cactus",  b:45,  name:"Кактус на окно", at:[262,140,110] },
    { id:"bowl",    b:40,  name:"Миска Арчи", at:[394,396,110] },
    { id:"pillow",  b:50,  name:"Подушки на диван", at:[190,220,250] },
    { id:"toy",     b:60,  name:"Козлик для Арчи", at:[170,384,125] },
    { id:"lamp",    b:60,  name:"Лампа", at:[328,0,140] },
    { id:"clock",   b:70,  name:"Часы: tea time", at:[460,68,105] },
    { id:"rug",     b:70,  name:"Ковёр с узором", at:[80,330,480,150] },
    { id:"globe",   b:80,  name:"Глобус", need:"shelf", at:[442,112,115] },
    { id:"lights",  b:80,  name:"Гирлянда", at:[180,0,280] },
    { id:"curtain", b:90,  name:"Шторы", at:[5,20,360,215] },
    { id:"pic",     b:100, name:"Картина «Маки»", at:[352,62,145] },
    { id:"tea",     b:110, name:"Чайный столик", at:[455,340,155] },
    { id:"photo",   b:120, name:"Портрет Арчуни", at:[530,30,100] },
    { id:"shelf",   b:140, name:"Книжный шкаф", at:[360,170,235] },
    { id:"disco",   b:150, name:"Диско-шар", at:[395,0,150] },
    { id:"rock",    b:170, name:"Скала с водопадом", at:[395,112,245,270] },
    { id:"parrot",  b:200, name:"Попугай-полиглот", about:"Нажмите на него, и он скажет фразу по-английски", at:[170,180,110] }
  ],
  colors: [
    ["wall","Стены",[["lav","Лаванда",0],["mint","Мята",40],["peach","Персик",40],["sky","Небо",40],["olive","Олива",60],["wine","Вишня",60],["stripe","В полоску",90],["bloom","В цветочек",90]]],
    ["sofa","Диван",[["wine","Вишнёвый",0],["emerald","Изумрудный",90],["blue","Синий",90],["mustard","Горчичный",90]]],
    ["floor","Пол",[["oak","Дуб",0],["light","Светлый",60],["dark","Орех",60]]],
    ["view","Вид из окна",[["day","День",0],["sunset","Закат",80],["snow","Снег",80],["night","Звёздная ночь",80],["sea","Море",100]]]
  ],
  wear: [["bow","Бабочка",50],["glasses","Очки профессора",70],["bee","Костюм пчёлки",100],["parka","Зимняя парка",150],["crown","Корона",250]],
  tune: [["bags","Чемоданы на крышу",80],["tree","Ёлка на крышу",90]],
  themes: [["emerald","Сайт в изумрудном",100],["night","Тёмный сайт",100]]
};

const Shop = {
  tab:"help", tabs:[["help","Помощь"],["room","Кабинет"],["color","Цвета"],["pals","Арчи и машина"],["gift","От Даяны"]],
  n: id => S.inv[id]||0,
  use(id){ if (!this.n(id)) return false; S.inv[id]--; save(); return true; },
  can: x => x.z ? S.coins.z>=x.z : S.coins.b>=(x.b||0),
  pay(x){ if (!this.can(x)) return false; if (x.z) S.coins.z-=x.z; else S.coins.b-=x.b||0; save(); drawPurse(); Sync.soon(); return true; },
  price: x => x.z ? `${x.z} ${COIN_Z}` : `${x.b} ${COIN_B}`,
  own: id => S.owned.includes(id),
  resting: () => !!S.rest && S.rest>=dayKey(),
  /* Домашка: 4 дня после урока, заморозка и отпуск добавляют по 7 */
  due: id => addDays(4+(S.hwx[id]||0), new Date(S.lessons[id].done+"T12:00")),
  late(id){ return S.lessons[id]?.done && this.due(id)<dayKey(); },
  freeze(id){ if (!this.use("hw")) return; const miss = this.late(id) ? Math.round((new Date(dayKey())-new Date(this.due(id)))/864e5) : 0; S.hwx[id]=(S.hwx[id]||0)+7+miss; save(); toast(`Заморожено! Сдать до ${ruDate(this.due(id))}`); },
  goRest(){ if (this.resting() || !this.use("rest")) return; S.rest=addDays(7);
    Pals.keys.forEach(k=>{ const p=Pals.st(k); p.v=Pals.level(k); p.t=Math.max(Date.now(),p.t)+7*864e5; });
    LESSONS.forEach(l=>{ if (lesDone(l.id)&&!S.spk[l.id]) S.hwx[l.id]=(S.hwx[l.id]||0)+7; }); save(); toast(`Отпуск до ${ruDate(S.rest)}. Отдыхайте!`,3500); },
  skip(id){ const l=lessonById(id); sheet(`<h2>Пропустить урок ${l.id}?</h2><p>«${esc(l.ru)}» будет засчитан, ${l.words.length} слов уйдут в повторение. Вернуться к уроку можно в любой момент.</p><div class="row"><button class="btn main" data-act="y">Пропустить</button><button class="btn" data-act="x">Нет, пройду</button></div>`,
    { x:closeSheet, y:()=>{ if (!this.use("skip")) return closeSheet(); const p=S.lessons[l.id] ||= { step:0 }; p.done=dayKey(); p.skipped=true; l.words.forEach(w=>srsAdd(w[0],l.id)); save(); Sync.soon(); closeSheet(); go("home"); toast("Урок пропущен. Слова ждут в повторении",3500); } }); },

  /* Картинка товара: кусочек вашей комнаты с этой вещью */
  view(o, at){ const [x,y,w,h=w*.75]=at||[0,0,640,480]; return `<div class="shot" aria-hidden="true">${room({ lite:true, vb:`${x} ${y} ${w} ${h}`, ...o })}</div>`; },
  btn(x, act, id, label){ return `<button class="btn" data-act="${act}" data-id="${id}" ${this.can(x)?"":"disabled"}>${label||this.price(x)}</button>`; },
  card: (pic,name,about,btn) => `<div class="card good">${pic}<b>${esc(name)}</b>${about?`<span class="small soft">${esc(about)}</span>`:""}${btn}</div>`,
  page(){ tab="cab"; shell(); const T=this.tab, W=SHOP; let h="";
    if (T==="help") h=`${this.resting()?`<div class="card"><b>Вы в отпуске до ${ruDate(S.rest)}.</b><br><span class="soft">Друзья сыты, сроки сдвинуты.</span></div>`:""}${S.boost?'<div class="card"><b>Двойные бубочки включены.</b><br><span class="soft">Сработают на следующем новом уроке.</span></div>':""}<div class="goods">${W.help.map(x=>this.card("",x.name,x.about,`${this.n(x.id)?`<span class="have">У вас: ${this.n(x.id)}</span>${x.on?`<button class="btn main" data-act="on" data-id="${x.id}" ${(x.id==="x2"&&S.boost)||(x.id==="rest"&&this.resting())?"disabled":""}>${x.on}</button>`:""}`:""}${this.btn(x,"help",x.id)}`)).join("")}</div>
      <div class="card stack"><h3>Обменник</h3><div class="row"><button class="btn" data-act="ex" ${S.coins.b>=150?"":"disabled"}>150 ${COIN_B} на 1 ${COIN_Z}</button><button class="btn" data-act="ex2" ${S.coins.z?"":"disabled"}>1 ${COIN_Z} на 120 ${COIN_B}</button></div></div>`;
    if (T==="room") h=`<p class="soft">Нажмите на картинку, чтобы примерить вещь в своём кабинете.</p><div class="goods sm">${W.items.map(x=>this.card(`<button class="try" data-act="try" data-id="${x.id}" aria-label="Примерить: ${esc(x.name)}">${this.view({ own:[x.id,...(x.need?[x.need]:[])] },x.at)}</button>`,x.name,x.about||(x.need&&!this.own(x.need)?"Ставится на книжный шкаф":""),this.own(x.id)?`<button class="btn" data-act="hide" data-id="${x.id}">${S.off.includes(x.id)?"Поставить":"Убрать"}</button>`:x.need&&!this.own(x.need)?'<button class="btn" disabled>Сначала шкаф</button>':this.btn(x,"item",x.id))).join("")}</div>`;
    if (T==="color") h=W.colors.map(([slot,title,list])=>`<h2>${title}</h2><div class="goods sm">${list.map(([v,n,b])=>{ const id=slot+":"+v, on=(S.set[slot]||list[0][0])===v, at={wall:[330,20,250],sofa:[160,226,270],floor:[180,330,200],view:[24,24,322,206]}[slot]; return this.card(`<button class="try" data-act="tryc" data-slot="${slot}" data-id="${v}" aria-label="Примерить: ${title}, ${n}">${this.view({ own:slot==="floor"?[]:slot==="wall"?["pic"]:[], set:{ ...S.set, [slot]:v } },at)}</button>`,n,"",on?'<button class="btn" disabled>Выбрано</button>':!b||this.own(id)?`<button class="btn" data-act="set" data-slot="${slot}" data-id="${v}">Выбрать</button>`:`<button class="btn" data-act="color" data-slot="${slot}" data-id="${v}" ${S.coins.b>=b?"":"disabled"}>${b} ${COIN_B}</button>`); }).join("")}</div>`).join("")+`<h2>Весь сайт</h2><div class="goods sm">${W.themes.map(([v,n,b])=>this.card("",n,"",this.own(v)?`<button class="btn" data-act="theme" data-id="${v}">${S.theme===v?"Выключить":"Включить"}</button>`:this.btn({b},"buytheme",v))).join("")}</div>`;
    if (T==="pals") h=`<h2>Наряды для Арчи</h2><div class="goods sm">${W.wear.map(([v,n,b])=>this.card(["bee","parka"].includes(v)?`<img class="wimg" src="pals/archie-${v}.jpg" alt="">`:`<div class="shot dogshot" aria-hidden="true"><svg viewBox="-80 -152 160 160">${ART.dog(3,v)}</svg></div>`,n,"",this.own(v)?`<button class="btn" data-act="wear" data-id="${v}">${S.wear===v?"Снять":"Надеть"}</button>`:this.btn({b},"buywear",v))).join("")}</div>
      <h2>Для Жанреношки</h2><div class="goods sm">${W.tune.map(([v,n,b])=>this.card(this.view({ set:{ ...S.set, car:v } },[70,66,250,154]),n,"",this.own("car:"+v)?`<button class="btn" data-act="tune" data-id="${v}">${S.set.car===v?"Снять":"Поставить"}</button>`:this.btn({b},"buytune",v))).join("")}</div>`;
    if (T==="gift") h=`<p class="soft">Это можно получить и на расстоянии. Жанеттки дают за тесты, созвоны и цель недели.</p><div class="goods">${CFG.coupons.map(c=>this.card("",c.name,c.about,this.btn(c,"cp",c.id))).join("")}</div>${S.coupons.length?`<h2>Мои купоны</h2><div>${S.coupons.map(c=>`<div class="row between dict"><span><b>${esc(c.name)}</b><br><span class="small soft">Куплен ${ruDate(c.d)}</span></span>${c.used?'<span class="soft">Использован</span>':`<button class="btn" data-act="used" data-id="${c.id}">Использован</button>`}</div>`).join("")}</div>`:""}`;
    const re=()=>{ const y=scrollY; this.page(); scrollTo(0,y); }, show=(t)=>sheet(`<h2>${esc(t)}</h2><div class="room" style="margin:1rem 0">${room()}</div><button class="btn main wide" data-act="x">Прекрасно</button>`,{ x(){ closeSheet(); re(); } });
    const buyItem=x=>{ if (this.own(x.id)||!this.pay(x)) return; S.owned.push(x.id); save(); show(x.name+": теперь в кабинете"); };
    const buyColor=(slot,v)=>{ const g=SHOP.colors.find(c=>c[0]===slot), o=g[2].find(c=>c[0]===v); if (this.own(slot+":"+v)||!this.pay({b:o[2]})) return; S.owned.push(slot+":"+v); S.set[slot]=v; save(); show(`${g[1]}: ${o[1].toLowerCase()}`); };
    page(`<div class="stack shop">${backCab}<h1>Магазин</h1><div class="chips" role="tablist">${this.tabs.map(t=>`<button class="chip ${T===t[0]?"on":""}" role="tab" aria-selected="${T===t[0]}" data-act="tab" data-id="${t[0]}">${t[1]}</button>`).join("")}</div>${h}</div>`,{
      tab:b=>{ this.tab=b.dataset.id; this.page(); },
      help:b=>{ const x=W.help.find(i=>i.id===b.dataset.id); if (this.pay(x)) { S.inv[x.id]=this.n(x.id)+1; save(); re(); toast(`${esc(x.name)}: теперь у вас ${this.n(x.id)}`); } },
      on:b=>{ if (b.dataset.id==="rest") this.goRest(); else if (!S.boost && this.use("x2")) { S.boost=true; save(); toast("Включено! Следующий новый урок принесёт вдвое больше"); } re(); },
      ex:()=>{ if (S.coins.b<150) return; S.coins.b-=150; S.coins.z++; save(); re(); toast(`+1 ${COIN_Z}`); }, ex2:()=>{ if (!S.coins.z) return; S.coins.z--; S.coins.b+=120; save(); re(); toast(`+120 ${COIN_B}`); },
      item:b=>buyItem(W.items.find(i=>i.id===b.dataset.id)), hide:b=>{ const id=b.dataset.id; S.off=S.off.includes(id)?S.off.filter(x=>x!==id):[...S.off,id]; save(); re(); },
      try:b=>{ const x=W.items.find(i=>i.id===b.dataset.id), got=this.own(x.id), ok=!got&&this.can(x)&&(!x.need||this.own(x.need)); sheet(`<h2>${esc(x.name)}</h2><div class="room" style="margin:1rem 0" aria-hidden="true">${room({ lite:true, full:true, own:[...S.owned.filter(i=>!S.off.includes(i)),x.id,...(x.need?[x.need]:[])] })}</div><div class="row">${got?"":`<button class="btn main" data-act="y" ${ok?"":"disabled"}>${this.price(x)}</button>`}<button class="btn" data-act="x">Закрыть</button></div>`,{ x:closeSheet, y:()=>{ closeSheet(); buyItem(x); } }); },
      tryc:b=>{ const {slot,id:v}=b.dataset, o=W.colors.find(c=>c[0]===slot)[2].find(c=>c[0]===v), got=!o[2]||this.own(slot+":"+v); sheet(`<h2>${esc(o[1])}</h2><div class="room" style="margin:1rem 0" aria-hidden="true">${room({ lite:true, full:true, set:{ ...S.set, [slot]:v } })}</div><div class="row"><button class="btn main" data-act="y" ${got||S.coins.b>=o[2]?"":"disabled"}>${got?"Выбрать":`${o[2]} ${COIN_B}`}</button><button class="btn" data-act="x">Закрыть</button></div>`,{ x:closeSheet, y:()=>{ closeSheet(); if (got) { S.set[slot]=v; save(); re(); } else buyColor(slot,v); } }); },
      color:b=>buyColor(b.dataset.slot,b.dataset.id), set:b=>{ S.set[b.dataset.slot]=b.dataset.id; save(); re(); },
      buytheme:b=>{ const t=W.themes.find(x=>x[0]===b.dataset.id); if (this.pay({b:t[2]})) { S.owned.push(t[0]); S.theme=t[0]; look(); save(); re(); } }, theme:b=>{ S.theme=S.theme===b.dataset.id?"":b.dataset.id; look(); save(); re(); },
      buywear:b=>{ const t=W.wear.find(x=>x[0]===b.dataset.id); if (this.pay({b:t[2]})) { S.owned.push(t[0]); S.wear=t[0]; save(); show(t[1]+": Арчи доволен"); } }, wear:b=>{ S.wear=S.wear===b.dataset.id?"":b.dataset.id; save(); re(); },
      buytune:b=>{ const t=W.tune.find(x=>x[0]===b.dataset.id); if (this.pay({b:t[2]})) { S.owned.push("car:"+t[0]); S.set.car=t[0]; save(); show(t[1]+": можно в путь"); } }, tune:b=>{ S.set.car=S.set.car===b.dataset.id?"":b.dataset.id; save(); re(); },
      cp:b=>{ const c=CFG.coupons.find(x=>x.id===b.dataset.id); if (!this.can(c)) return; sheet(`<h2>${esc(c.name)}</h2><p>${esc(c.about)}</p><p>Купить за ${nZ(c.z)}? Даяна увидит купон в вашем отчёте.</p><div class="row"><button class="btn main" data-act="y">Купить</button><button class="btn" data-act="x">Не сейчас</button></div>`,{ x:closeSheet, y:()=>{ if (!this.pay(c)) return; S.coupons.push({ id:uid(), name:c.name, d:dayKey() }); save(); closeSheet(); re(); toast("Купон ваш!"); } }); },
      used:b=>{ S.coupons.find(c=>c.id===b.dataset.id).used=dayKey(); save(); re(); } }); }
};

/* Часы теста: идут, только пока на экране вопрос. Разбор ответа время не тратит */
const Clock = { left:0, on:false, extra:false,
  start(sec, extra){ this.on=CFG.testTimer!==false; this.left=sec; this.extra=!!extra; },
  stop(){ this.on=false; },
  tick(){ if (this.on && this.left>0 && !$("#foot.ok,#foot.bad") && $("#view .opts,#view #bank,#view #ans")) this.left--; },
  html(){ const m=Math.floor(this.left/60); return this.left>0 ? `${ICON.clock}${m}:${String(this.left%60).padStart(2,"0")}` : `${ICON.clock}0:00`; }
};
