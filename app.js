/* Страница ученицы */
const CFG = window.CONFIG, PREVIEW = new URLSearchParams(location.search).has("preview");
const KEY = PREVIEW ? "zh-preview" : "zh-english";
/* Одна страница на все уровни. PART2 — ученица сейчас занимается на B1 или B2, MODS и MYLES — модули и уроки этой половины курса */
const HALF = [COURSE.filter(m=>m.id<=14),COURSE.filter(m=>m.id>14)], HALFL = HALF.map(a=>a.flatMap(m=>m.lessons));
const begun = l => !!S.lessons[l.id]?.done||S.lessons[l.id]?.step>0, noStart = () => !LESSONS.some(l=>!l.lv&&begun(l));
Object.defineProperties(window,{ PART2:{ get:()=>/^b[12]$/.test(S.lvl)||(!S.lvl&&HALFL[1].some(begun)&&(!!S.tests.a2||noStart())) }, MODS:{ get:()=>HALF[+PART2] }, MYLES:{ get:()=>HALFL[+PART2] } });
const GAPS = [1,1,3,7,14,30,60];

/* ---------- Состояние ---------- */
const fresh = () => ({ v:1, created:dayKey(), goal:CFG.goalPerWeek, mins:CFG.minutes, days:{}, coins:{b:0,z:0}, earned:{b:0,z:0}, lessons:{}, tests:{}, calls:{}, srs:{}, custom:[], notes:[], mist:[], writ:[], spk:{}, exam:null, phon:{}, vid:{}, tr:{}, lvl:"", lab:{}, tasks:[], bingo:null, labLv:"", owned:[], pals:null, sup:{food:0,water:0,fuel:0}, supv:0, wear:"", inv:{}, off:[], set:{}, gym:{}, asks:[], star:{}, hwx:{}, boost:false, rest:"", coupons:[], applied:[], msgs:[], weeks:{}, theme:"", fs:21, brk:8, slow:false, remind:{days:[1,3,5],time:"19:00"} });
let S;
try { S = Object.assign(fresh(), up(JSON.parse(localStorage.getItem(KEY)||"{}"))); } catch(e){ S = fresh(); }
/* Раньше порции давались и без уроков: убираем лишние */
if (!S.supv) { const n = Object.values(S.lessons).filter(p=>p.done&&!p.skipped).length; if (!n) S.pals = null; for (const k in S.sup) S.sup[k] = Math.min(S.sup[k], n); S.supv = 1; }
let dirty = false, saveFail = false;
let gone = false; /* вышли из аккаунта: больше ничего не записываем */
function save(){ if (VIEW||gone) return; dirty = true; S.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){ if (!saveFail) { saveFail = true; toast("Браузер не даёт сохранить прогресс. Проверьте, не включён ли режим инкогнито.", 6000); } } }
if (navigator.storage?.persist && !PREVIEW) navigator.storage.persist().catch(()=>{});
const today = () => S.days[dayKey()] ||= { sec:0, b:0, act:[] };
function earn(b=0, z=0){ if (b && S.boost && lessonCtx && !S.lessons[lessonCtx.l.id]?.done) b*=2; S.coins.b+=b; S.earned.b+=b; S.coins.z+=z; S.earned.z+=z; today().b+=b; save(); drawPurse(); }
function weekKeys(){ const d = new Date(), w = (d.getDay()+6)%7; return [...Array(7)].map((_,i)=>addDays(i-w)); }
const activeDays = () => weekKeys().filter(k => S.days[k]?.act?.length);
function activity(name){
  today().act.push(name); save();
  const wk = weekKeys()[0];
  if (activeDays().length >= S.goal && !S.weeks[wk]) { S.weeks[wk] = 1; earn(0,1); setTimeout(()=>toast(`Цель недели выполнена! +1 ${COIN_Z}`,4000), 1200); }
}
function look(){ document.documentElement.dataset.theme = S.theme || (S.warm===0?"":"warm"); document.documentElement.style.setProperty("--fs", S.fs+"px"); }
look();

/* ---------- Звук ---------- */
const PACKS = {}; window.AUDIO_PACK = (id,o) => PACKS[id] = o;
const AU = new Audio(); let playToken = 0;
const loadPack = id => PACKS[id] ? Promise.resolve() : new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=`audio/${id}.js`; s.onload=ok; s.onerror=()=>{ s.remove(); no(); }; document.head.append(s); });
const aKey = (t,m) => (m?"m|":"") + t.replace(/’/g,"'").trim().toLowerCase();
function findAudio(k){ for (const p in PACKS) if (PACKS[p][k]) return PACKS[p][k]; }
async function say(text, {m=false, slow=S.slow}={}){
  const tk = ++playToken; let k = aKey(text,m), src = findAudio(k);
  if (!src && m && !window.AUDIO_INDEX?.[k]) { k = aKey(text); src = findAudio(k); }
  if (!src && window.AUDIO_INDEX?.[k]) { try { await loadPack(window.AUDIO_INDEX[k]); src = findAudio(k); } catch(e){} }
  if (tk !== playToken) return;
  AU.pause(); window.speechSynthesis?.cancel();
  if (src) {
    AU.src = "data:audio/mpeg;base64,"+src; AU.playbackRate = slow ? .72 : 1; AU.preservesPitch = true;
    await new Promise(ok => { AU.onended = AU.onerror = AU.onpause = ok; AU.play().catch(ok); });
  } else if (window.speechSynthesis) {
    await new Promise(ok => { const u = new SpeechSynthesisUtterance(text.replace(/^letter /,"")); u.lang="en-US"; u.rate = slow?.6:.85; u.onend=u.onerror=ok; speechSynthesis.speak(u); setTimeout(ok, 9000); });
  }
}
function hush(){ playToken++; AU.pause(); window.speechSynthesis?.cancel(); }
async function sayAll(lines, mark){ hush(); const my = sayAll.t = {}; for (let i=0;i<lines.length;i++) { if (sayAll.t!==my) return; mark?.(i); await say(lines[i].t, {m:lines[i].m}); if (sayAll.t!==my) return; await new Promise(r=>setTimeout(r,280)); } mark?.(-1); }
const stopAll = () => { sayAll.t = null; hush(); };
const sayBtn = (t,m,cls="") => `<button class="round ${cls}" data-say="${esc(t)}" ${m?'data-m="1"':""} aria-label="Послушать: ${esc(t)}">${ICON.play}</button>`;

/* ---------- Слова ---------- */
const VOC = {}; LESSONS.forEach(l => l.words.forEach(w => { const k = w[0].toLowerCase(); VOC[k] ||= { en:w[0], ipa:w[1], ru:w[2], ex:w[3], exRu:w[4], de:w[5], l:l.id }; }));
const LEX = new Set(Object.keys(window.GLOSS)); Object.keys(VOC).forEach(k => k.split(" ").forEach(x => LEX.add(x)));
LESSONS.forEach(l => [...l.txt.s.map(x=>x[0]), ...l.dlg.lines.map(x=>x[1]), l.wr.model, l.sp.model, ...(EXTRA[l.id].fact?.s||[]).map(x=>x[0]), ...(l.phr||[]).map(x=>x[0]), ...(l.wr.tr.flatMap(x=>x[1])), ...l.ex.filter(e=>e[0]!=="c").flatMap(e=>e[0]==="t"||e[0]==="e"||e[0]==="w"?e[2]:e[0]==="r"?[e[1],...e[3]]:[e[1]]), ...l.snd.words].join(" ").toLowerCase().match(/[a-zé']+/g).forEach(x => LEX.add(x)));
const vocOf = k => VOC[k] || S.custom.find(c => c.en.toLowerCase()===k);
function lookup(tok){
  const t = tok.toLowerCase().replace(/’/g,"'").replace(/^'|'$/g,"");
  for (const c of [t, t.replace(/s$/,""), t.replace(/es$/,""), t.replace(/'s$/,"")]) { if (VOC[c]) return { ...VOC[c], tok:t }; if (window.GLOSS[c]) return { en:t, ru:window.GLOSS[c], tok:t }; }
  for (const c of lemmas(t)) { if (VOC[c]) return { ...VOC[c], tok:t }; if (window.GLOSS[c]) return { en:t, ru:`${window.GLOSS[c]} (от ${c})`, tok:t }; }
  if (/^[A-Z]/.test(tok)) return { en:t, ru:"Имя или название", tok:t };
  return { en:t, ru:"", tok:t };
}
/* Начальная форма: worked → work, tried → try, stopped → stop, broken → break */
const IRR = {}; (window.TRAIN?.irr||[]).forEach(v=>{ IRR[v[1]]||=v[0]; IRR[v[2]]||=v[0]; });
function lemmas(t){ const o=[]; if (IRR[t]) o.push(IRR[t]); const put=(b,e)=>o.push(b,b+"e",b.replace(/i$/,"y"),/(.)\1$/.test(b)?b.slice(0,-1):b); for (const e of ["ed","ing","er","est","ly","d","r"]) if (t.length>e.length+2&&t.endsWith(e)) put(t.slice(0,-e.length)); if (t.endsWith("ies")) o.push(t.slice(0,-3)+"y"); return o; }
const tapWords = s => s.replace(/[A-Za-zé][A-Za-zé'’]*/g, w => `<span class="w" data-w="${esc(w)}">${w}</span>`);
function srsAdd(k, l){ k = k.toLowerCase(); if (!S.srs[k]) S.srs[k] = { b:0, due:addDays(1), ok:0, bad:0, l }; }
function srsRate(k, r){ const c = S.srs[k]; if (!c) return; if (r===0) { c.b=0; c.bad++; } else if (r===2) { c.b=Math.min(c.b+1,GAPS.length-1); c.ok++; } else c.ok++; c.due = addDays(r===0?1:GAPS[c.b]); c.last = dayKey(); }
const dueWords = () => Object.keys(S.srs).filter(k => S.srs[k].due <= dayKey() && vocOf(k)).sort((a,b)=>S.srs[a].b-S.srs[b].b || S.srs[b].bad-S.srs[a].bad);
function mistake(l, q, a, c, kind){ S.mist.push({ d:dayKey(), l, q, a, c, k:kind }); if (S.mist.length>250) S.mist.shift(); save(); }

/* ---------- Проверка ответов ---------- */
function norm(s){
  return " "+s.toLowerCase().replace(/[’`‘]/g,"'").replace(/é/g,"e").replace(/\bcan't\b|\bcannot\b/g,"can not").replace(/\bwon't\b/g,"will not").replace(/'ve\b/g," have").replace(/'ll\b/g," will").replace(/n't\b/g," not").replace(/\bi'm\b/g,"i am").replace(/'re\b/g," are")
    .replace(/\bi'd\b/g,"i would").replace(/\b(it|he|she|that|what|where|who|how|there|here)'s\b/g,"$1 is").replace(/\bcolor/g,"colour").replace(/\bfavorite/g,"favourite").replace(/-/g," ").replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();
}
function lev(a,b){ const p=[...Array(b.length+1).keys()]; for (let i=1;i<=a.length;i++){ let d=p[0]; p[0]=i; for (let j=1;j<=b.length;j++){ const t=p[j]; p[j]=Math.min(p[j]+1,p[j-1]+1,d+(a[i-1]===b[j-1]?0:1)); d=t; } } return p[b.length]; }
/* 'd бывает would и had, 's бывает is и has: принимаем оба чтения */
const variants = s => { const t=s.replace(/[’`‘]/g,"'"); return [t, t.replace(/'d\b/gi," had"), t.replace(/'s\b/gi," has"), t.replace(/'d\b/gi," had").replace(/'s\b/gi," has")]; };
function judge(ans, acc){ if (/'[ds]\b/i.test(ans.replace(/[’`‘]/g,"'"))) for (const v of variants(ans).slice(1)) if (acc.some(x=>norm(x)===norm(v))) return { ok:true };
  const a = norm(ans); if (!a.trim()) return { ok:false, hint:"" };
  for (const x of acc) if (norm(x)===a) return { ok:true };
  for (const x of acc) { const A=a.trim().split(" "), X=norm(x).trim().split(" "); if (A.length===X.length) { const df=A.map((w,i)=>[w,X[i]]).filter(p=>p[0]!==p[1]); if (df.length===1 && df[0][1].length>3 && !LEX.has(df[0][0]) && lev(...df[0])<=(df[0][1].length>6?2:1)) return { ok:true, typo:df[0] }; } }
  const strip = (s,re) => norm(s).replace(re," ").replace(/\s+/g," ").trim();
  const art=/\b(a|an|the)\b/g, be=/\b(am|is|are)\b/g;
  if (acc.some(x=>strip(x,art)===strip(ans,art))) return { ok:false, hint:"Почти! Проверьте артикль: a, an или the." };
  if (acc.some(x=>strip(x,be)===strip(ans,be))) return { ok:false, hint:"Почти! Проверьте глагол am / is / are." };
  if (acc.some(x=>[...norm(x).trim().split(" ")].sort().join()===[...a.trim().split(" ")].sort().join())) return { ok:false, hint:"Слова верные, порядок другой." };
  return { ok:false, hint:"" };
}
const shuffle = a => { a=[...a]; for (let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick = (a,n) => shuffle(a).slice(0,n);

/* ---------- Каркас ---------- */
const V = $("#view"); let tab = "home", onClick = {};
function drawPurse(){ const p=$("#purse"); if (p) p.innerHTML = `<span>${COIN_B} ${S.coins.b}</span><span>${COIN_Z} ${S.coins.z}</span>`; }
function shell(){
  document.body.classList.remove("inlesson");
  const due = dueWords().length, tabs=[["home","Уроки",ICON.lesson],["review","Повторение",ICON.repeat],["dict","Словарь",ICON.book],["cab","Кабинет",ICON.home]];
  $("#chrome").innerHTML = `${VIEW?`<div class="viewbar"><b>Мамин прогресс</b> ${S.at||S.synced?"на "+new Date(S.at||S.synced).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}):""}. Можно смотреть и нажимать, ничего не сохранится. <a class="link" href="teacher.html">К отчёту</a></div>`:""}<div class="top"><span class="brand">${PREVIEW?"Просмотр для Даяны":"English для "+esc(CFG.student.split(" ")[0]==="Жанетта"?"Жанетты":"вас")}</span><button class="purse" id="purse" data-go="shop" aria-label="Магазин"></button></div>
  <nav class="tabs" aria-label="Разделы">${tabs.map(t=>`<button data-tab="${t[0]}" ${tab===t[0]?'aria-current="page"':""}>${t[2]}${t[1]}${t[0]==="review"&&due?`<i>${due}</i>`:""}</button>`).join("")}</nav>`;
  drawPurse(); navigator.setAppBadge?.(due).catch(()=>{});
}
let backFn = null, depth = 0;
function page(html, acts={}){ backFn = null; depth++; onClick = acts; V.innerHTML = html; scrollTo(0,0); }
const PAGES = {};
function go(name, ...a){ clearInterval(Lab.t); clearTimeout(Lab.t2); document.body.dataset.p=name; stopAll(); closeSheet(); Rec.kill(); $("#foot").innerHTML=""; $("#foot").className=""; if (["home","review","dict","cab"].includes(name)) tab = name; leaveLesson(); shell(); try { PAGES[name](...a); } catch(e){ console.error(e); oops(name,a,e); } }
/* Страница не открылась: не молчим, а предлагаем обновить сайт. Прогресс при этом не трогаем */
async function freshen(){ save(); try { for (const k of await caches.keys()) if (k.startsWith("english-")) await caches.delete(k); } catch(e){} location.reload(); }
function oops(name, a, e){ page(`<div class="stack"><h1>Страница не открылась</h1><p>Ваш прогресс на месте. Нажмите «Обновить», обычно этого хватает.</p><button class="btn main wide" data-act="re">Обновить</button><button class="btn wide" data-act="ho">К урокам</button><p class="small soft">Если не помогло, пришлите Даяне снимок этого экрана: ${esc(name)}, ${esc(String(e?.message||e).slice(0,140))}</p></div>`,{ re:freshen, ho:()=>go(name==="home"?"review":"home") }); }
/* Картинка не дошла из-за связи: пробуем ещё три раза */
document.addEventListener("error",e=>{ const t=e.target, svg=t.tagName==="image", u=svg?t.getAttribute("href"):t.tagName==="IMG"?t.getAttribute("src"):""; if (!/^(room|pics|pals)\//.test(u||"")) return; const n=+(t.dataset.n||0); if (n>2) return; t.dataset.n=n+1; setTimeout(()=>t.setAttribute(svg?"href":"src",u.split("?")[0]+"?r="+(n+1)),1200*(n+1)); },true);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say],[data-w],[data-go],[data-tab],[data-act]"); if (!b) return;
  if (b.dataset.say!==undefined) { sayAll.t=null; return void say(b.dataset.say, {m:!!b.dataset.m}); }
  if (b.dataset.w) return wordSheet(b.dataset.w);
  if (b.dataset.tab) return go(b.dataset.tab);
  if (b.dataset.go) return go(b.dataset.go, b.dataset.arg);
  const f = sheetActs[b.dataset.act] || onClick[b.dataset.act]; if (f) f(b);
});
let sheetActs = {}, lastFocus;
function sheet(html, acts={}){ closeSheet(); lastFocus=document.activeElement; sheetActs = acts; const d=document.createElement("div"); d.className="sheet"; d.innerHTML=`<div role="dialog" aria-modal="true" tabindex="-1">${html}</div>`; d.addEventListener("click",e=>{ if(e.target===d) closeSheet(); }); document.body.append(d); d.firstChild.focus(); }
function closeSheet(){ $(".sheet")?.remove(); sheetActs={}; lastFocus?.focus?.(); lastFocus=null; }
addEventListener("keydown", e => { if (e.key==="Escape") closeSheet(); if ($(".sheet")||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return; if (/^[1-4]$/.test(e.key)) { const o=$$(".opts .opt")[e.key-1]||$$("#foot [data-r]")[e.key-1]; if (o&&!o.disabled) o.click(); } if (e.key==="Enter"&&!/BUTTON|A|SUMMARY/.test(document.activeElement?.tagName)) { const n=$("#next"); if (n&&!n.disabled) { e.preventDefault(); n.click(); } } });
function wordSheet(tok){
  const w = lookup(tok), full = VOC[w.en.toLowerCase()], k = w.en.toLowerCase(), have = !!S.srs[k];
  say(w.tok);
  sheet(`<div class="row between"><h2>${esc(w.tok)}</h2>${sayBtn(w.tok)}</div>${full?`<p class="ipa">[${full.ipa}]${full.en.toLowerCase()!==w.tok?` · форма слова ${esc(full.en)}`:""}</p>`:""}
  <p class="q">${esc(w.ru||"Этого слова нет в словаре курса. Добавьте его со своим переводом.")}</p>${full?.de?`<p class="small soft">По-немецки: ${esc(full.de)}</p>`:""}${Learn.dict(w.tok)}
  <div class="row"><button class="btn" data-act="x">Закрыть</button>${have?'<span class="soft">Уже в повторении</span>':'<button class="btn main" data-act="add">В мой словарь</button>'}</div>`,
  { x:closeSheet, add(){ if (full) { srsAdd(k, full.l); save(); closeSheet(); toast("Добавлено в повторение"); } else addWordForm(w.en, w.ru); } }); Learn.mw(w.tok);
}

/* ---------- Таймер занятия ---------- */
let inLesson = false, lessonCtx = null;
setInterval(()=>{ if (!inLesson || document.hidden) return; const t = today(); t.sec++; Care.sec++; if (t.sec%10===0) save(); Clock.tick(); drawTime();
  if (t.sec === S.mins*60 && !t.timed) { t.timed = true; const c=Math.max(10,Math.round(S.mins/15)*10); earn(c); toast(`${S.mins} минут позади! +${c} ${COIN_B} Можно закончить шаг и отдыхать`,4500); } }, 1000);
function drawTime(){ const el=$("#time"); if (!el) return; if (Clock.on) { el.className="time"+(Clock.left<60?" low":""); el.innerHTML=Clock.html(); return; } const left = S.mins*60 - today().sec; el.className = "time"+(left<=0?" ok":""); el.innerHTML = left>0 ? `${S.boost&&lessonCtx?"<b>×2</b> ":""}${ICON.clock}${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}` : `${ICON.check}${Math.floor(today().sec/60)} мин`; }
function leaveLesson(){ Learn.prev = null; Clock.stop(); inLesson = false; lessonCtx = null; if (dirty) Sync.soon(); }
function lessonShell(i, n, exit){ document.body.classList.add("inlesson"); inLesson = true;
  $("#chrome").innerHTML = `<div class="lhead"><div><button class="round" id="back" aria-label="Назад, к предыдущему">${ICON.back}</button><div class="segs" role="img" aria-label="Шаг ${i+1} из ${n}">${[...Array(n)].map((_,j)=>`<i class="${j<=i?"on":""}"></i>`).join("")}</div><span id="time" class="time"></span><button class="round" id="exit" aria-label="Выйти, прогресс сохранится">${ICON.close}</button></div></div>`;
  $("#exit").onclick = exit; $("#back").onclick = goBack; drawTime(); }
/* Назад: предыдущий вопрос или слово, потом начало шага, потом предыдущий шаг */
function goBack(){ if ($(".sheet")) return closeSheet(); if (backFn) return backFn(); if (Clock.on) return toast("В тесте вернуться к прошлому вопросу нельзя. Выйти можно крестиком, тест сохранится",3500);
  if (lessonCtx) { const {l,i}=lessonCtx; if (depth>1) return runStep(l,i); return i>0 ? runStep(l,i-1) : go("home"); }
  if (Learn.prev) return Learn.prev(); $("#exit")?.click(); }
const SKIPB = [6,8,26,12,8,28,10,14];
const skipOnly = () => lessonCtx && lessonCtx.i<stepsOf(lessonCtx.l).length-1 ? '<button class="skip" data-skip>Я всё поняла, дальше</button>' : "";
const skipBtn = () => { const a=skipOnly(), b=Explain.btn(); return a||b ? `<div class="mini">${b}${a}</div>` : ""; };
function foot(label, fn, extra="", cls=""){ const f=$("#foot"); f.className="foot "+cls; f.innerHTML=`<div>${extra}<button class="btn main wide" id="next">${label}</button>${!cls?skipBtn():cls==="bad"&&Explain.cur?.done&&Explain.btn()?`<div class="mini">${Explain.btn().replace("Я не поняла","Почему так?")}</div>`:""}</div>`; $("#next").onclick=fn; return $("#next"); }
const noFoot = () => { const s=skipBtn(); $("#foot").className=s?"foot":""; $("#foot").innerHTML=s?`<div>${s}</div>`:""; };
document.addEventListener("click", e => { if (!e.target.closest("[data-skip]")||!lessonCtx) return; const {l,i}=lessonCtx, p=S.lessons[l.id]; stopAll(); Rec.kill();
  if (i===2) l.words.forEach(w=>srsAdd(w[0],l.id));
  if (!p.done && (p.step||0)<=i) { (p.skip ||= []).push(i); const sb=SKIPB[i]||10; earn(sb); toast(`Засчитано! +${sb*(S.boost?2:1)} ${COIN_B}`); } stepDone(l,i); });

/* ---------- Упражнения ---------- */
/* items: {k:'c'|'a'|'o'|'t'|'l'|'m', l:урок, ...}. done({ok,all,wrong}) */
function quiz(items, { test=false, reward=2, title="", done, state, keep, limit }){
  if (limit) Clock.start(state?.left ?? limit, state?.extra);
  let queue = state?.queue || items.map(x=>({...x})), n=state?.n||0, ok=state?.ok||0; const all = state?.all || items.length, wrong=state?.wrong||[];
  const next = () => { stopAll(); keep?.({ queue:[...queue], n, ok, all, wrong, left:Clock.left, extra:Clock.extra }); Care.maybe(step); };
  let hist=[], cur=null, answered=false;
  const back = () => { stopAll(); const p=hist.pop(); if (!p) return; if (cur && !answered) { queue.unshift(cur); if (!cur.again) n--; } cur={ ...p, again:true, rev:true }; answered=true; noFoot(); show(cur); arm(); };
  const arm = () => { backFn = !test && hist.length ? back : null; };
  const step = () => { noFoot(); if (!queue.length) { Clock.stop(); Explain.cur=null; return done({ ok, all, wrong }); } if (Clock.on && Clock.left<=0) return timeUp(); const it = queue.shift(); if (!it.again) n++; if (cur && !cur.rev) hist.push(cur); cur=it; answered=false; show(it); arm(); };
  const ansOf = it => it.k==="c"||it.k==="a" ? it.opts[0] : it.k==="t" ? it.acc[0] : it.en;
  function timeUp(){ const x=SHOP.help.find(h=>h.id==="time"), have=Shop.n("time"), can=!Clock.extra&&(have||Shop.can(x)); $("#foot").innerHTML="";
    page(`<div class="stack"><p class="kick">Тест</p><h1>Время вышло</h1><p>Осталось вопросов: ${queue.length}. ${Clock.extra?"Дополнительное время уже использовано.":can?"Можно добавить 10 минут.":`Дополнительное время стоит ${nB(x.b)}.`} Если закончить сейчас, вопросы без ответа засчитаются как ошибки. Тест можно пересдать.</p></div>`);
    const end=()=>{ queue.forEach(it=>wrong.push({ ...it, given:"не успела", right:ansOf(it) })); queue=[]; Clock.stop(); done({ ok, all, wrong }); };
    if (!can) return foot("Закончить тест",end);
    foot(have?`Добавить 10 минут · у вас ${have}`:`Добавить 10 минут за ${Shop.price(x)}`,()=>{ if (have?Shop.use("time"):Shop.pay(x)) { Clock.left=600; Clock.extra=true; next(); } });
    $("#foot>div").insertAdjacentHTML("beforeend",'<button class="skip" id="end">Закончить тест</button>'); $("#end").onclick=end; }
  function chance(it, cont){ foot(`Вторая попытка · у вас ${Shop.n("again")}`,()=>{ Shop.use("again"); noFoot(); show({ ...it, re:true }); },'<div class="msg"><b>Пока нет.</b> Хотите ответить ещё раз?</div>',"bad"); $("#foot>div").insertAdjacentHTML("beforeend",'<button class="skip" id="keepit">Оставить как есть</button>'); $("#keepit").onclick=cont; }
  const head = it => `<p class="kick">${it.rev?"Предыдущее задание":it.again?"Вернёмся к ошибке":`${it.sec||title?(it.sec||title)+" · ":""}${Math.min(n,all)} из ${all}`}</p>`;
  function result(good, it, given, right, { typo, hint, sound, reveal }={}){
    if (test && !good && !it.re && Shop.n("again")) return chance(it,()=>result(good,{ ...it, re:true },given,right,{ typo, hint, sound, reveal }));
    reveal?.(); if (cur && !cur.rev) answered=true; Explain.cur={ it, test, done:1, good, given, right };
    if (!it.again) { if (good) ok++; else { wrong.push({ ...it, given, right }); mistake(it.l, it.label||it.q||it.ru, given, right, it.k); if (it.word) { const c=S.srs[it.word.toLowerCase()]; if (c) { c.bad++; c.due=dayKey(); } } if (!test) queue.push({ ...it, again:true }); } }
    const c = good && !it.rev ? (it.again?1:reward) : 0; if (c) earn(c);
    const say1 = sound===undefined ? right : sound;
    foot("Дальше", next, `<div class="msg row between"><div><b>${good?(typo?"Верно, с опечаткой":pick(["Верно!","Отлично!","Именно так!","Прекрасно!"],1)[0]):"Пока нет"}</b>${good&&c?` <span class="small">+${c} ${COIN_B}</span>`:""}${!good||typo?`<br>${hint?esc(hint)+"<br>":""}${typo?`Пишется: ${esc(typo[1])}`:`Правильно: <strong>${esc(right)}</strong>`}`:""}${it.k==="l"||it.k==="o"||(it.k==="c"&&it.tr)?`<br><span class="small">${esc(it.ru||it.tr||"")}</span>`:""}</div>${say1?sayBtn(say1):""}</div>`, good?"ok":"bad").focus({preventScroll:true});
    if (say1) say(say1);
  }
  function show(it){ Explain.cur={ it, test };
    if (it.k==="c"||it.k==="a") {
      const opts = shuffle(it.opts), right = it.opts[0];
      page(`<div class="stack">${head(it)}${it.k==="a"?`<h2>Что вы слышите?</h2><div style="text-align:center">${sayBtn(it.audio,0,"big")}</div>`:`${it.aud?`<div style="text-align:center"><button class="round big" data-act="aud" aria-label="Слушать">${ICON.play}</button></div><p class="soft">Послушайте. Можно включить сколько угодно раз.</p>`:""}${it.ctx?`<div class="card" lang="en">${it.ctx.map(x=>`<p style="margin:0 0 .35rem">${esc(x)}</p>`).join("")}</div>`:""}<p class="q">${esc(it.q)}</p>`}<div class="opts">${opts.map(o=>`<button class="opt" data-act="o" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>${test&&opts.length>2&&Shop.n("half")?`<button class="chip" data-act="half">50 на 50 · у вас ${Shop.n("half")}</button>`:""}</div>`,
      { half(b){ if ($(".opt[disabled]")||!Shop.use("half")) return; b.remove(); const bad=$$(".opt").filter(x=>x.dataset.v!==right); shuffle(bad).slice(1).forEach(x=>x.remove()); }, aud(){ sayAll(it.aud.map(t=>t.t?t:{t})); }, o(b){ if (b.disabled) return; sayAll.t=null; const good=b.dataset.v===right; $$(".opt").forEach(x=>{ x.disabled=true; }); if(!good) b.classList.add("bad"); result(good,it,b.dataset.v,right,{ reveal(){ $$(".opt").forEach(x=>{ if (x.dataset.v===right) x.classList.add("ok"); }); }, sound: it.k==="a"?it.audio:(it.full||null) }); } });
      if (it.k==="a") say(it.audio); else if (it.aud) sayAll(it.aud.map(t=>t.t?t:{t}));
    } else if (it.k==="o") {
      const words = it.en.replace(/[?.!,]/g,"").split(" "); let order = shuffle(words.map((w,i)=>i)); if (words.length>2 && order.every((x,i)=>x===i)) order.reverse(); const put=[];
      const draw = () => { $("#drop").innerHTML = put.map(i=>`<button class="chip" data-act="back" data-i="${i}">${esc(words[i])}</button>`).join("")||'<span class="soft">Нажимайте на слова по порядку</span>'; $("#bank").innerHTML = order.map(i=>`<button class="chip" data-act="put" data-i="${i}" ${put.includes(i)?"disabled":""}>${esc(words[i])}</button>`).join(""); $("#next").disabled = put.length!==words.length; };
      page(`<div class="stack">${head(it)}<h2>Соберите предложение</h2><p class="q">${esc(it.ru)}</p><div class="drop" id="drop"></div><div class="chips" id="bank"></div></div>`,
      { put(b){ if (!answered) { put.push(+b.dataset.i); draw(); } }, back(b){ if (!answered) { put.splice(put.indexOf(+b.dataset.i),1); draw(); } } });
      let answered=false; foot("Проверить",()=>{ answered=true; const g=put.map(i=>words[i]).join(" "); result(norm(g)===norm(it.en),it,g,it.en); }); draw();
    } else if (it.k==="t"||it.k==="l") {
      page(`<div class="stack">${head(it)}<h2>${it.k==="t"?(it.ttl||"Напишите по-английски"):"Напишите, что слышите"}</h2>${it.k==="t"?`<p class="q">${esc(it.ru)}</p>`:`<div style="text-align:center">${sayBtn(it.en,0,"big")}</div>`}<input type="text" id="ans" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" lang="en" aria-label="Ваш ответ" placeholder="Ответ по-английски" value="${esc(it.start?it.start+" ":"")}"><button class="link" data-act="hint">Подсказка</button></div>`,
      { hint(){ const a=(it.acc||[it.en])[0]; $("#ans").placeholder = a.split(" ").map((w,i)=>i%2?w[0]+"…":w).join(" "); $("#ans").value=it.start?it.start+" ":""; if (it.start) toast(esc(a.split(" ").map((w,i)=>i%2?w[0]+"…":w).join(" ")),6000); $("#ans").focus(); } });
      const go1=()=>{ const v=$("#ans").value; if (!v.trim()) return $("#ans").focus(); $("#ans").disabled=true; const acc=it.acc||[it.en], j=judge(v,acc); result(j.ok,it,v,acc[0],{...j, sound:acc[0]}); };
      foot("Проверить",go1); $("#ans").onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); go1(); } }; if (it.k==="l") say(it.en); if (matchMedia("(hover:hover)").matches) $("#ans").focus();
    } else if (it.k==="m") {
      const L=shuffle(it.pairs), R=shuffle(it.pairs); let sel=null, left=it.pairs.length, miss=0;
      page(`<div class="stack">${head(it)}<h2>Найдите пары</h2><div class="pairs">${L.map((p,i)=>`<button class="opt" data-act="p" data-s="e" data-v="${esc(p[0])}">${esc(p[0])}</button><button class="opt" data-act="p" data-s="r" data-v="${esc(R[i][0])}">${esc(R[i][1])}</button>`).join("")}</div></div>`,
      { p(b){ if (b.dataset.s==="e") say(b.dataset.v); if (!sel||sel.dataset.s===b.dataset.s) { sel?.classList.remove("sel"); sel=b; b.classList.add("sel"); return; }
        if (sel.dataset.v===b.dataset.v) { [sel,b].forEach(x=>x.classList.add("gone")); sel=null; if (!--left) result(miss<2,{...it,again:it.again||miss>=2},"","все пары найдены",{sound:null}); }
        else { miss++; const s=sel; [s,b].forEach(x=>x.classList.add("bad")); setTimeout(()=>[s,b].forEach(x=>x.classList.remove("bad","sel")),500); sel=null; } } });
      noFoot();
    }
  }
  next();
}
const fullOf = e => { const s=e[1].replace(/\s*\([^)]*[а-яё][^)]*\)/i,""); return s.includes("___")&&!/[а-яё]/i.test(s)&&!/[а-яё]/i.test(e[2][0]) ? clean(s,e[2][0]) : null; };
const clean = (s,x) => { const t = x==="—" ? s.replace(/___ ?/,"") : s.replace("___",x); return t[0].toUpperCase()+t.slice(1); };
const exItem = (e,l) => e[0]==="c" ? { k:"c", q:e[1], opts:e[2], full:fullOf(e), l:l.id } : e[0]==="o" ? { k:"o", en:e[1], ru:e[2], l:l.id } : e[0]==="t" ? { k:"t", ru:e[1], acc:e[2], l:l.id }
 : e[0]==="e" ? { k:"t", ttl:"Найдите и исправьте ошибку", ru:e[1], acc:e[2], label:"Исправить: "+e[1], l:l.id } : e[0]==="r" ? { k:"t", ttl:"Скажите иначе", ru:e[1], start:e[2], acc:e[3], label:`Перефразировать: ${e[1]} (${e[2]}…)`, l:l.id }
 : e[0]==="w" ? { k:"t", ttl:"Поставьте слово в нужную форму", ru:e[1], acc:e[2], label:"Форма слова: "+e[1], l:l.id } : { k:"l", en:e[1], ru:e[2], label:"Диктант: "+e[2], l:l.id };
function wordItem(w, l, kind){ const others = pick(l.words.filter(x=>x[2]!==w[2]&&x[0]!==w[0]),3);
  if (kind==="a") return { k:"a", audio:w[0], opts:[w[2],...others.map(x=>x[2])], label:`На слух: ${w[0]}`, word:w[0], l:l.id };
  if (kind==="r") return { k:"c", q:`Как по-английски «${w[2]}»?`, opts:[w[0],...others.map(x=>x[0])], full:w[0], word:w[0], l:l.id };
  return { k:"t", ru:w[2], acc:[w[0]], word:w[0], l:l.id }; }
const qa = (q,l,tag) => ({ k:"c", q:q[0], opts:q[1], full:/[а-яё]/i.test(q[1][0])?null:(q[0].includes("___")&&!/[а-яё]/i.test(q[0])?q[0].replace("___",q[1][0]):q[1][0]), label:`${tag}: ${q[0]}`, l:l.id });

/* ---------- Запись голоса ---------- */
const Rec = { r:null, async start(cb){ stopAll(); if (!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder) throw new Error("no"); const st=await navigator.mediaDevices.getUserMedia({audio:true}); const type=["audio/webm;codecs=opus","audio/mp4","audio/ogg"].find(t=>MediaRecorder.isTypeSupported?.(t)); const r=this.r=new MediaRecorder(st, type?{mimeType:type,audioBitsPerSecond:32000}:{}); const ch=[]; r.ondataavailable=e=>ch.push(e.data); r.onstop=()=>{ st.getTracks().forEach(t=>t.stop()); this.r=null; if (!r.dead) cb(new Blob(ch,{type:(r.mimeType||"audio/webm").split(";")[0]})); }; r.start(); },
  stop(){ this.r?.state==="recording" && this.r.stop(); }, kill(){ if (this.r) { this.r.dead=true; this.r.stop(); } } };
/* Виджет: слушаем образец, записываем себя, сравниваем */
function recorder(box, onRec){
  let url; const idle = () => box.innerHTML = `<div class="rec"><button class="round big" aria-label="Начать запись">${ICON.mic}</button><div><b>Нажмите и говорите</b><br><span class="small soft">Второе нажатие остановит запись</span></div></div><div class="out"></div>`;
  idle(); const bind = () => { const b=$(".round",box); b.onclick = async()=>{ if (Rec.r) return Rec.stop();
    try { await Rec.start(blob=>{ b.classList.remove("on","pulse"); b.innerHTML=ICON.mic; $("b",box).textContent="Записать ещё раз"; if (url) URL.revokeObjectURL(url); url=URL.createObjectURL(blob); $(".out",box).innerHTML=`<p style="margin-top:.9rem" class="small soft">Ваша запись:</p><audio controls src="${url}"></audio>`; onRec(blob); });
      b.classList.add("on","pulse"); b.innerHTML=ICON.stop; $("b",box).textContent="Идёт запись…"; }
    catch(e){ $(".out",box).innerHTML=`<p class="badt" style="margin-top:.8rem">Микрофон недоступен. Разрешите доступ к микрофону в браузере или запишите голосовое в мессенджере.</p>`; onRec(null,true); } }; };
  bind();
}
const SR = window.SpeechRecognition||window.webkitSpeechRecognition;
function checkSpeech(target, out){ stopAll(); Rec.kill(); const r=new SR(); r.lang="en-US"; r.maxAlternatives=3; out.innerHTML='<p class="soft">Слушаю… говорите</p>';
  let got=false; r.onresult=e=>{ got=true; const alts=[...e.results[0]].map(a=>norm(a.transcript).trim().split(" ")); const T=norm(target).trim().split(" "); const best=alts.map(a=>T.map(w=>a.includes(w))).sort((x,y)=>y.filter(Boolean).length-x.filter(Boolean).length)[0]; const p=best.filter(Boolean).length/T.length;
    out.innerHTML=`<p>${T.map((w,i)=>`<strong class="${best[i]?"okt":"badt"}">${esc(w)}</strong>`).join(" ")}</p><p class="small">${p===1?"Каждое слово распознано. Прекрасно!":p>=.6?"Хорошо! Красные слова послушайте и повторите.":"Программа вас не расслышала. Послушайте медленно и попробуйте ещё раз."}</p>`; if (p>=.6) earn(2); };
  r.onerror=e=>{ got=true; out.innerHTML=`<p class="soft">${e.error==="not-allowed"?"Нет доступа к микрофону.":"Проверка сейчас недоступна. Запишите себя и сравните с образцом на слух."}</p>`; }; r.onend=()=>{ if(!got) out.innerHTML='<p class="soft">Ничего не услышала. Попробуйте ещё раз.</p>'; }; try { r.start(); } catch(e){ out.innerHTML=""; } }

/* ---------- Главная ---------- */
const lesDone = id => !!S.lessons[id]?.done;
const modDone = m => m.lessons.every(l=>lesDone(l.id));
/* Уровень можно выбрать самой: тогда его первый урок открыт сразу. Иначе всё открывается по порядку */
const straight = () => !PART2 && S.lvl==="a2" && (!!S.jump||noStart());
const levelStart = l => l.lv && (PART2||begun(l)||(l.lv==="a2"?straight():!!S.tests.a2)) && l.id===modById(LV2[l.lv].mods[0]).lessons[0].id;
const opened = l => PREVIEW || l.id===1 || levelStart(l) || lesDone(l.id) || (lesDone(l.id-1) && (lessonById(l.id-1).mod===l.mod || !!S.tests["m"+(l.mod-1)]));
const myLvl = () => PART2 ? (S.lvl==="b2"||(S.tests.b1&&HALFL[1].every(l=>l.lv!=="b1"||lesDone(l.id))) ? "b2" : "b1") : "";
const nextLesson = () => { const f=k=>MYLES.find(l=>l.lv===k&&!lesDone(l.id)); return PART2 ? f(myLvl())||(myLvl()==="b1"?f("b2"):undefined) : straight() ? f("a2") : MYLES.find(l=>!lesDone(l.id)); };
function pendingTest(){ for (const m of MODS) { if (modDone(m)&&!S.tests["m"+m.id]) return "m"+m.id; const x=LEVEL_TEST[m.id]; if (x&&modDone(m)&&!S.tests[x]) return x; } return null; }
PAGES.home = () => {
  const h=new Date().getHours(), gr = h<5?["Good night","Доброй ночи"]:h<12?["Good morning","Доброе утро"]:h<17?["Good afternoon","Добрый день"]:["Good evening","Добрый вечер"];
  const l=nextLesson(), pt=pendingTest(), st=l&&S.lessons[l.id]?.step||0, due=dueWords().length, act=activeDays().length, unread=S.msgs.filter(m=>!m.read);
  const gp = Grow.next(pt), pl = gp ? null : Plus.next();
  const main = gp ? Grow.main(gp,pt,l) : pl ? Plus.main(pl,pt,l) : pt ? `<p class="soft">${EXAMS[pt]?"Готовы проверить уровень?":`Модуль ${pt.slice(1)} пройден`}</p><h2>${examName(pt)}</h2><p>${EXAMS[pt]?"Все умения сразу. Можно делать частями.":(+pt.slice(1)>10?"18 вопросов и 20 минут, этого хватает с запасом.":"15 вопросов и 15 минут, этого хватает с запасом.")} За тест вы получите жанеттку.</p><button class="btn wide" data-go="exam" data-arg="${pt}">${S.exam?.k===pt?"Продолжить":"Начать"} тест</button>${l&&opened(l)?`<button class="link" data-go="lesson" data-arg="${l.id}">Сначала урок ${l.id}</button><br>`:""}`
   : !PART2 && !straight() && Learn.first() ? Learn.firstCard(l) : l ? `<p class="soft">${PART2?`${LV2[l.lv].t}, урок ${l.id} из 66`:`${More.lvOf(l.mod)}, урок ${l.id} из 66`}</p><h2>${esc(l.t)}</h2><p>${esc(l.ru)}. ${esc(l.goal)}</p>${st?`<div class="bar"><b style="width:${st/stepsOf(l).length*100}%"></b></div>`:""}<button class="btn wide" data-go="lesson" data-arg="${l.id}">${st?`Продолжить: ${stepsOf(l)[st].toLowerCase()}`:"Начать урок"}</button>${Shop.n("skip")&&opened(l)?`<button class="link" data-act="skipl" data-id="${l.id}">Пропустить урок · у вас ${Shop.n("skip")}</button><br>`:""}`
   : !PART2 ? `<h2>A2 ваш. Congratulations!</h2><p>Дальше B1: больше грамматики и живой речи. Всё накопленное перейдёт с вами.</p><button class="btn wide" data-act="track" data-v="b1">Перейти к B1</button>`
   : `<h2>Курс пройден. Congratulations!</h2><p>Повторяйте слова и возвращайтесь к любимым урокам.</p><button class="btn wide" data-go="review">Повторить слова</button>`;
  const hw=LESSONS.filter(x=>lesDone(x.id)&&!S.lessons[x.id].skipped&&!S.spk[x.id]).slice(-3).reverse();
  page(`<div class="home"><div class="stack"><div><h1>${gr[0]}, ${esc(CFG.studentEn)}!</h1><p class="soft">${gr[1]}, ${esc(CFG.student)}</p></div>
  ${Care.note(h>=22||h<5?LOVE.late:Care.ofDay(LOVE.day))}
  ${unread.length?`<div class="card"><p class="kick">Сообщение от Даяны</p><p class="pre">${esc(unread[0].txt)}</p>${unread[0].b||unread[0].z?`<p>Подарок: ${unread[0].b?`${unread[0].b} ${COIN_B} `:""}${unread[0].z?`${unread[0].z} ${COIN_Z}`:""}</p>`:""}<button class="btn" data-act="read">Прочитано</button></div>`:""}
  <section class="card today">${main}<button class="link" data-go="quick">Сегодня мало сил? Занятие на 3 минуты</button><button class="link" data-act="toles">Все уроки</button></section>
  ${Plan.card()}
  ${Pals.strip()}
  <section class="card row between"><div><b>На этой неделе: ${act} из ${S.goal}</b>${Shop.resting()?` <span class="small soft">отпуск до ${ruDate(S.rest)}</span>`:""}<br><span class="small soft">${act>=S.goal?"Цель выполнена, жанеттка ваша":`Дойдёте до ${S.goal}, получите жанеттку`}</span></div><div class="week" aria-hidden="true">${[...Array(S.goal)].map((_,i)=>`<span class="${i<act?"on":""}">${i<act?ICON.check:""}</span>`).join("")}</div></section>
  ${Mem.card()}
  ${lesDone(1)||PART2?Stars.card():""}
  ${Tiles.html()}
  ${Tip.card(Tip.today())}
  <section class="card" id="fun">${Tiles.funHtml()}</section>
  ${hw.length?`<section class="card"><h3>Домашка: говорение</h3>${hw.map(x=>`<div class="hw"><span><b>${esc(x.t)}</b><br><span class="small soft">${esc(x.sp.p)}</span><br><span class="small ${Shop.late(x.id)?"badt":"soft"}">${Shop.late(x.id)?"Срок прошёл, но сдать можно: +5 вместо +15":`Сдать до ${ruDate(Shop.due(x.id))}`}</span></span>${Shop.n("hw")?`<button class="link" data-act="hwfr" data-id="${x.id}">Заморозить на 7 дней · у вас ${Shop.n("hw")}</button>`:""}<span class="row"><button class="btn" data-act="hw" data-id="${x.id}">Открыть</button><button class="btn" data-act="hwok" data-id="${x.id}">${ICON.check} Сделано</button></span></div>`).join("")}</section>`:""}</div><div class="mods">
  ${More.levels()}
  ${More.shown()==="A0"?Learn.homePhon():""}
  ${COURSE.filter(m=>More.lvOf(m.id)===More.shown()).map(m=>{ const t="m"+m.id, tOk=S.tests[t], cl=S.calls[t], md=PREVIEW||modDone(m); const ex=LEVEL_TEST[m.id];
    return `<section class="mod"><h2>${m.id}. ${esc(m.title)}</h2><p class="soft">${esc(m.sub)}</p>
    ${m.lessons.map(l2=>{ const d=lesDone(l2.id), o=opened(l2); return `<button class="les ${d?"done":o?"now":""}" ${o?"":"disabled"} data-go="lesson" data-arg="${l2.id}"><span class="n">${d?ICON.check:o?l2.id:ICON.lock}</span><span><b>${esc(l2.t)}</b><span class="small soft">${esc(l2.ru)}</span></span></button>${Grow.row(String(l2.id),d||PREVIEW)}${Plus.rows(l2.id)}`; }).join("")}
    <button class="les test ${tOk?"done":md?"now":""}" ${md?"":"disabled"} data-go="exam" data-arg="${t}"><span class="n">${tOk?ICON.check:md?"?":ICON.lock}</span><span><b>Тест модуля</b><span class="small soft">${tOk?`Лучший результат: ${tOk.best}%`:m.id>10?"18 вопросов":"15 вопросов"}</span></span></button>
    <button class="les test ${cl?.ok?"done":tOk||PREVIEW?"now":""}" ${tOk||PREVIEW?"":"disabled"} data-go="call" data-arg="${t}"><span class="n">${cl?.ok?ICON.check:tOk||PREVIEW?ICON.mic:ICON.lock}</span><span><b>Созвон с Даяной</b><span class="small soft">${cl?.ok?"Состоялся":cl?"Ждём подтверждения Даяны":"Произношение и разговор"}</span></span></button>
    ${ex?Grow.rows(m.id,md&&tOk||PREVIEW):""}
    ${ex?`<button class="les test ${S.tests[ex]?"done":tOk||PREVIEW?"now":""}" ${tOk||PREVIEW?"":"disabled"} data-go="exam" data-arg="${ex}"><span class="n">${S.tests[ex]?ICON.check:tOk||PREVIEW?"!":ICON.lock}</span><span><b>${examName(ex)}</b><span class="small soft">${S.tests[ex]?`${S.tests[ex].pass?"Уровень засчитан":"Можно пересдать"}. Лучший результат: ${S.tests[ex].best}%`:"Все разделы, 3 жанеттки"}</span></span></button>`:""}</section>`; }).join("")}
  ${/^A[12]$/.test(More.shown())?Learn.homePhon():""}</div></div>`,
  { hw(b){ const l3=lessonById(b.dataset.id); runStep(l3,stepsOf(l3).length-1); }, hwok(b){ spkMark(b.dataset.id); go("home"); }, hwfr(b){ Shop.freeze(+b.dataset.id); go("home"); }, skipl(b){ Shop.skip(+b.dataset.id); }, read(){ unread[0].read=true; save(); go("home"); }, lv(b){ if (PREVIEW) More.track(b.dataset.v.toLowerCase()); else More.view=b.dataset.v; const y=scrollY; go("home"); scrollTo(0,y); $(`[data-act=lv][data-v=${b.dataset.v}]`)?.focus({ preventScroll:true }); }, track(b){ More.track(b.dataset.v); go("home"); } });
};

/* ---------- Урок ---------- */
PAGES.lesson = id => { const l=lessonById(id), p=S.lessons[l.id] ||= { step:0 }; const ST=stepsOf(l); let i = p.done ? 0 : Math.min(p.step||0, ST.length-1);
  loadPack("l"+String(l.id).padStart(2,"0")).catch(()=>toast("Звук урока не загрузился. Проверьте интернет.",4000)); loadPack("gloss").catch(()=>{});
  if (p.done || i>0) return page(`<div class="stack"><button class="link" data-tab="home">К урокам</button><p class="kick">Урок ${l.id}</p><h1>${esc(l.t)}</h1><p>${esc(l.goal)}</p>${!p.done?`<button class="btn main wide" data-act="s" data-i="${i}">Продолжить: ${ST[i].toLowerCase()}</button>`:""}<div class="menu">${ST.map((s,j)=>`<button data-act="s" data-i="${j}" ${!p.done&&j>i?"disabled":""}>${s}<span>${p.done||j<i?"пройдено":j===i?"сейчас":"впереди"}</span></button>`).join("")}${WATCH[l.id]?`<button data-go="watch" data-arg="${l.id}">Видео: ${esc(WATCH[l.id].t)}<span>${S.vid["w"+l.id]?"просмотрено":"с заданием"}</span></button>`:""}${p.done||l.lv?`<button data-go="more" data-arg="${l.id}">Ещё практика по уроку<span>сколько захочется</span></button>`:""}<button data-act="note">Заметка к уроку<span>${esc((S.notes.find(n=>n.l===l.id)?.t||"").slice(0,30))}</span></button></div></div>`, { s:b=>Care.before(()=>runStep(l,+b.dataset.i)), note:()=>noteForm(S.notes.find(n=>n.l===l.id)||{l:l.id,t:""},()=>go("lesson",l.id)) });
  Care.before(()=>runStep(l,0)); };
function stepDone(l,i,b=0){ const p=S.lessons[l.id]; if (!p.done && (p.step||0)<=i) { p.step=i+1; if (b) earn(b); if (i>=1) activity(`Урок ${l.id}: ${stepsOf(l)[i].toLowerCase()}`); save(); if (b) toast(`+${S.boost?b*2:b} ${COIN_B}`); } if (i+1<stepsOf(l).length) Care.maybe(()=>runStep(l,i+1)); else finish(l); }
function runStep(l,i){ stopAll(); Rec.kill(); closeSheet(); noFoot(); lessonCtx={l,i}; depth=0; lessonShell(i,stepsOf(l).length,()=>go("home")); (l.id>30?More.steps:STEP)[i](l,i); drawTime(); }
const slowBtn = () => `<button class="chip ${S.slow?"on":""}" data-act="slow" aria-pressed="${S.slow}">Медленно</button>`;
const slowAct = b => { S.slow=!S.slow; save(); b.classList.toggle("on",S.slow); b.setAttribute("aria-pressed",S.slow); };
const videos = l => Learn.rutube(l.vid, l.id), vidAct = b => Learn.play(b);
const STEP = [
 function warm(l,i){ const due=dueWords().filter(k=>VOC[k]&&VOC[k].l!==l.id).slice(0,4);
   page(`<div class="stack"><p class="kick">Урок ${l.id}. Разминка</p><h1>${esc(l.t)}</h1><p class="soft">${esc(l.ru)}</p><div class="card"><p><b>Чему научимся.</b> ${esc(l.goal)}</p><p style="margin:0"><b>Подумайте.</b> ${esc(l.lead)}</p></div>${due.length?`<p class="soft">Начнём с ${due.length} ${plural(due.length,"слова","слов","слов")} из прошлых уроков.</p>`:'<p class="soft">Останавливаться можно на любом шаге: всё сохранится.</p>'}${videos(l)}</div>`,{vid:vidAct});
   Learn.bind(); foot("Поехали",()=>{ if (!due.length) return stepDone(l,i); quiz(due.map((k,j)=>{ const L=lessonById(VOC[k].l), w=L.words.find(x=>x[0].toLowerCase()===k); return wordItem(w,L,j%2?"r":"a"); }),{ title:"Вспоминаем", done:r=>{ due.forEach(k=>srsRate(k, r.wrong.some(w=>w.word?.toLowerCase()===k)?0:2)); save(); stepDone(l,i); } }); }); },
 function dlg(l,i){ const d=l.dlg; let first=true;
   const lines=d.lines.map(x=>({t:x[1],m:x[0]==="B"}));
   page(`<div class="stack"><p class="kick">Диалог</p><h1>${esc(d.ttl)}</h1><p>Послушайте один-два раза, не заглядывая в текст. Понимать каждое слово не нужно.</p><div class="row"><button class="btn main" data-act="play">${ICON.play} Слушать</button>${slowBtn()}</div></div>`,{ play:()=>sayAll(lines), slow:slowAct });
   foot("Послушала",()=>{ stopAll(); quiz([qa(d.q,l,"Диалог"),...Learn.dlgTasks(l)],{ title:"По диалогу", done:()=>{ let ru=false;
     const draw=()=>{ page(`<div class="stack"><p class="kick">Диалог</p><h1>${esc(d.ttl)}</h1><p class="soft">Нажмите на слово, чтобы увидеть перевод.</p><div class="row"><button class="btn main" data-act="play">${ICON.play} Весь диалог</button>${slowBtn()}<button class="chip ${ru?"on":""}" data-act="ru" aria-pressed="${ru}">Перевод</button></div><div>${d.lines.map((x,j)=>`<div class="line" id="ln${j}">${sayBtn(x[1],x[0]==="B")}<p><span class="en">${tapWords(esc(x[1]).replace(/&#39;/g,"'"))}</span>${ru?`<br><span class="small soft">${esc(x[2])}</span>`:""}</p></div>`).join("")}</div><p class="soft small">Прочитайте диалог вслух по ролям: сначала за одного, потом за другого.</p></div>`,
       { play:()=>sayAll(lines,j=>$$(".line").forEach((e,q)=>e.classList.toggle("on",q===j))), slow:slowAct, ru(){ ru=!ru; draw(); } }); foot("Дальше",()=>stepDone(l,i,5)); }; draw(); } }); }); },
 function words(l,i){ let n=0; const show=()=>{ const w=l.words[n];
   page(`<div class="stack"><p class="kick">Новые слова · ${n+1} из ${l.words.length}</p><div class="card word">${sayBtn(w[0],0,"big")}<div class="en" lang="en">${esc(w[0])}</div><div class="ipa">[${w[1]}]</div><div class="ru">${esc(w[2])}</div>${w[5]?`<p class="small soft" style="margin:.5rem 0 0">Немецкое: ${esc(w[5])}</p>`:""}<div class="ex row" style="flex-wrap:nowrap">${sayBtn(w[3])}<div><b>${tapWords(esc(w[3]).replace(/&#39;/g,"'"))}</b><br><span class="soft">${esc(w[4])}</span></div></div></div><div class="row between">${n?'<button class="link" data-act="prev">Предыдущее</button>':"<span></span>"}${slowBtn()}</div></div>`,{ prev(){ n--; show(); }, slow:slowAct });
   if (n) backFn=()=>{ n--; show(); }; say(w[0]); foot(n+1<l.words.length?"Следующее слово":"Проверить себя",()=>{ if (++n<l.words.length) return show(); l.words.forEach(x=>srsAdd(x[0],l.id)); save();
     const p=shuffle(l.words); quiz([{k:"m",pairs:p.slice(0,5).map(x=>[x[0],x[2]]),l:l.id,label:"Пары слов"},...p.slice(5,8).map(x=>wordItem(x,l,"a")),...p.slice(0,3).map(x=>wordItem(x,l,"r"))],{ title:"Слова", done:()=>stepDone(l,i,5) }); }); }; show(); },
 function sound(l,i){ const s=l.snd; let done=false;
   page(`<div class="stack"><p class="kick">Произношение</p><h1>${esc(s.ttl)}</h1>${l.abc?`<p>Нажимайте на буквы и повторяйте вслух.</p><div class="abc">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(c=>`<button data-act="let" data-c="${c}">${c}</button>`).join("")}</div>`:""}<p>${esc(s.how)}</p><div class="chips">${s.words.map(w=>`<button class="chip" data-say="${esc(w)}">${ICON.play}${esc(w)}</button>`).join("")}</div>${slowBtn()}
   <div class="card stack"><h3>Запишите себя и сравните</h3><p class="soft">Послушайте слова, повторите их подряд и включите обе записи.</p><div id="rec"></div>${SR?`<button class="btn" data-act="sr">${ICON.mic} Проверить произношение</button><div id="sr" aria-live="polite"></div>`:""}</div></div>`,{ slow:slowAct, let:b=>say("letter "+b.dataset.c.toLowerCase()), sr:()=>checkSpeech(s.words.slice(0,3).join(" "),$("#sr")) });
   if (SR) $("[data-act=sr]").insertAdjacentHTML("beforebegin",`<p class="small soft" style="margin-bottom:0">Скажите: ${esc(s.words.slice(0,3).join(", "))}</p>`);
   recorder($("#rec"),b=>{ if (b&&!done) { done=true; earn(3); toast(`+3 ${COIN_B}`); } });
   foot("Тренировать слух",()=>{ Rec.kill(); const r=[]; for (let j=0;j<6;j++){ const p=s.pairs[j%s.pairs.length], x=Math.random()<.5?0:1; r.push({k:"a",audio:p[x],opts:[p[x],p[1-x]],label:`Различить на слух: ${p.join(" / ")}`,l:l.id}); } quiz(r,{ title:"Какое слово звучит", reward:1, done:()=>stepDone(l,i,5) }); }); },
 function rule(l,i){ const g=l.gr;
   page(`<div class="stack"><p class="kick">Правило</p><h1>${esc(g.ttl)}</h1><ul class="pts">${g.pts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul><div class="card"><table class="gr">${g.table.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div><div class="de"><b>Мостик к немецкому.</b> ${esc(g.de)}</div><section><h2>Разобраться глубже</h2><p class="soft">Для тех, кому важно знать почему.</p>${EXTRA[l.id].deep.map(d=>`<details><summary>${esc(d[0])}</summary><p style="margin:.5rem 0 0">${esc(d[1])}</p></details>`).join("")}</section></div>`);
   foot("Проверить, всё ли понятно",()=>quiz([qa(g.chk,l,"Правило")],{ title:"Правило", done:()=>stepDone(l,i,5) })); },
 function practice(l,i){ const w=pick(l.words,3); quiz([...l.ex.filter(e=>e[0]==="c").map(e=>exItem(e,l)), wordItem(w[0],l,"t"), ...l.ex.filter(e=>e[0]==="o").map(e=>exItem(e,l)), wordItem(w[1],l,"t"), ...l.ex.filter(e=>"tl".includes(e[0])).map(e=>exItem(e,l))],
   { title:"Практика", done:r=>{ S.lessons[l.id].ok=r.ok; S.lessons[l.id].all=r.all; page(`<div class="stack"><p class="kick">Практика</p><h1>${r.ok} из ${r.all} с первого раза</h1><p>${r.ok/r.all>=.8?"Очень уверенно!":"Хорошая работа. Ошибки уже ушли в повторение, они ещё встретятся."}</p>${r.wrong.length?`<div class="card"><h3>На что обратить внимание</h3>${r.wrong.map(x=>`<p style="margin:.6rem 0 0"><span class="badt">${esc(x.given||"—")}</span><br><strong>${esc(x.right)}</strong></p>`).join("")}</div>`:""}<button class="btn wide" data-act="more">Хочу ещё потренироваться</button></div>`,{ more(){ quiz([...pick(l.words,4).map(x=>wordItem(x,l,"t")),...shuffle(l.ex).slice(0,4).map(e=>exItem(e,l)),...pick(l.dlg.lines,2).map(x=>({k:"o",en:x[1].split(/(?<=[.!?]) /)[0],ru:x[2].split(/(?<=[.!?]) /)[0],l:l.id})).filter(x=>x.en.split(" ").length>2)],{ title:"Дополнительно", done:()=>stepDone(l,i,5) }); } }); foot("Дальше",()=>stepDone(l,i,5)); } }); },
 function read(l,i){ let ru=false; const t=l.txt, lines=t.s.map(x=>({t:x[0]}));
   const draw=()=>{ page(`<div class="stack"><p class="kick">Чтение и аудирование</p><h1 lang="en">${esc(t.ttl)}</h1><div class="row"><button class="btn main" data-act="play">${ICON.play} Слушать текст</button>${slowBtn()}<button class="chip ${ru?"on":""}" data-act="ru" aria-pressed="${ru}">Перевод</button></div><div>${t.s.map(x=>`<div class="line">${sayBtn(x[0])}<p><span class="en">${tapWords(esc(x[0]).replace(/&#39;/g,"'"))}</span>${ru?`<br><span class="small soft">${esc(x[1])}</span>`:""}</p></div>`).join("")}</div></div>`,{ play:()=>sayAll(lines,j=>$$(".line").forEach((e,q)=>e.classList.toggle("on",q===j))), slow:slowAct, ru(){ ru=!ru; draw(); } });
   foot("К вопросам",()=>{ stopAll(); quiz([...t.q.map(q=>qa(q,l,"Текст")),...Learn.gaps(l,t.s.map(x=>({t:x[0]})),1,"Текст")],{ title:"По тексту", done:curious }); }); }; draw();
   function curious(){ if (!EXTRA[l.id].fact) return WATCH[l.id]?Learn.offer(l,()=>stepDone(l,i,5)):stepDone(l,i,5); const f=EXTRA[l.id].fact, fl=f.s.map(x=>({t:x[0]})); let r2=false; const dr=()=>{ page(`<div class="stack"><p class="kick">Любопытно</p><h1 lang="en">${esc(f.ttl)}</h1><p class="soft">Короткая история для удовольствия. В конце две маленькие загадки на слух.</p><div class="row"><button class="btn main" data-act="play">${ICON.play} Слушать</button>${slowBtn()}<button class="chip ${r2?"on":""}" data-act="ru" aria-pressed="${r2}">Перевод</button></div><div>${f.s.map(x=>`<div class="line">${sayBtn(x[0])}<p><span class="en">${tapWords(esc(x[0]).replace(/&#39;/g,"'"))}</span>${r2?`<br><span class="small soft">${esc(x[1])}</span>`:""}</p></div>`).join("")}</div></div>`,{ play:()=>sayAll(fl,j=>$$(".line").forEach((e,q)=>e.classList.toggle("on",q===j))), slow:slowAct, ru(){ r2=!r2; dr(); } }); foot("К загадкам",()=>{ stopAll(); quiz(Learn.gaps(l,fl,2,"Любопытно"),{ title:"На слух", reward:1, done:()=>WATCH[l.id]?Learn.offer(l,()=>stepDone(l,i,5)):stepDone(l,i,5) }); }); }; dr(); } },
 function write(l,i){ quiz(l.wr.tr.map(x=>({k:"t",ru:x[0],acc:x[1],l:l.id})),{ title:"Письмо", done:()=>{ const old=S.writ.filter(w=>w.l===l.id).at(-1);
   page(`<div class="stack"><p class="kick">Письмо</p><h1>Ваш текст</h1><p>${esc(l.wr.free)}</p><textarea id="wr" lang="en" spellcheck="false" autocapitalize="sentences" placeholder="Пишите по-английски" aria-label="Ваш текст">${esc(old?.txt||"")}</textarea><div class="row"><button class="btn" data-act="chk">Проверить текст</button><button class="link" data-act="mod">Показать образец</button></div><div id="chk" aria-live="polite"></div></div>`,
   { chk(){ $("#chk").innerHTML=chkHtml(checkText($("#wr").value,l)); }, mod(){ $("#chk").innerHTML=`<div class="card"><p class="small soft">Образец. Прочитайте, закройте и напишите по-своему.</p><p class="pre" style="margin:0">${esc(l.wr.model)}</p></div>`; } });
   foot("Сохранить и дальше",()=>{ const txt=$("#wr").value.trim(); if (!txt) return stepDone(l,i); const c=checkText(txt,l); if (old?.txt!==txt) S.writ.push({ id:uid(), d:dayKey(), l:l.id, txt, chk:c.filter(x=>!x.ok).map(x=>x.t) }); if (S.writ.length>60) S.writ.shift(); stepDone(l,i,10); });
 } }); },
 function speak(l,i){ let blob=null; const s=l.sp;
   page(`<div class="stack"><p class="kick">Говорение: домашнее задание</p><h1>${esc(s.p)}</h1><ul class="pts">${s.cues.map(c=>`<li lang="en">${esc(c)}</li>`).join("")}</ul><details><summary>Послушать образец</summary><div class="line">${sayBtn(s.model)}<p>${tapWords(esc(s.model).replace(/&#39;/g,"'"))}</p></div></details><div class="card stack"><div id="rec"></div><div id="spk" class="stack">${spkBox(l.id)}</div></div><p class="small soft">Можно закончить урок сейчас, а запись отправить позже: она подождёт на главной.</p></div>`,{ share:()=>shareRec(blob,"lesson-"+l.id), mark(){ spkMark(l.id); $("#spk").innerHTML=spkBox(l.id); } });
   recorder($("#rec"),b=>{ blob=b; }); foot("Закончить урок",()=>{ Rec.kill(); stepDone(l,i); }); }
];
const tgOpen = () => open(CFG.telegram?`https://t.me/${encodeURIComponent(CFG.telegram)}`:"https://web.telegram.org/","_blank","noopener");
async function shareRec(blob,name){ if (!blob) return tgOpen(); const ext=blob.type.includes("mp4")?"m4a":blob.type.includes("ogg")?"ogg":"webm", f=new File([blob],`speaking-${name}-${dayKey()}.${ext}`,{type:blob.type});
  if (navigator.canShare?.({files:[f]})) { try { await navigator.share({files:[f],title:"Говорение"}); return; } catch(e){ if (e.name==="AbortError") return; } }
  download(f,f.name); toast("Запись сохранена в загрузки. Прикрепите её в чат с Даяной.",4500); tgOpen(); }
function spkMark(id){ if (S.spk[id]) return; S.spk[id]={ d:dayKey(), ok:false }; const c=lessonById(id)&&Shop.late(id)?5:15; earn(c); save(); Sync.soon(); toast(`Домашка сдана! +${c} ${COIN_B}`); }
const spkBox = id => S.spk[id] ? `<p class="okt" style="margin:0"><b>${S.spk[id].ok?"Даяна получила и засчитала":"Отмечено: отправлено "+ruDate(S.spk[id].d)}</b></p>` : `<div class="row"><button class="btn" data-act="share">Отправить в Telegram</button><button class="btn" data-act="mark">${ICON.check} Сделано, отметить</button></div><p class="small soft" style="margin:0">Можно записать здесь или сразу голосовым в Telegram. Потом нажмите «Сделано».</p>`;
function download(blob,name){ const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000); }
function finish(l){ const p=S.lessons[l.id], first=!p.done, gift=S.boost?40:20; if (first) { p.done=dayKey(); earn(S.boost?40:20); S.boost=false; Pals.gain(); save(); Sync.soon(); }
  lessonCtx=null; noFoot(); stopAll(); const bonus=first?gift:0, ch=Care.any(CHEER), last=l===modById(l.mod).lessons.at(-1);
  page(`<div class="stack"><p class="kick">Урок ${l.id} пройден</p><h1>Well done, ${esc(CFG.studentEn)}!</h1>${Care.note(Care.any(LOVE.done))}<div class="line">${sayBtn(ch[0])}<p><span class="en">${esc(ch[0])}</span><br><span class="small soft">${esc(ch[1])}</span></p></div>${first?`<p>За завершение урока +${bonus} ${COIN_B}. Новые слова придут на повторение завтра.</p><div class="card"><p style="margin:0"><b>В следующий раз ничего нового.</b> ${last?"Перед тестом модуля":"Перед следующим уроком"} будет практика: те же слова, прошлые уроки и серия истории «${esc(STORY[l.id].ru)}».</p></div><div class="talk"><i class="pic">${Pals.pic("dog",1)}</i><div><b>${esc(Pals.name("dog"))}</b><p>Ура! Ты заработала еду для меня, воду для Бенжамина и бензин для Жанреношки.</p><button class="btn" data-tab="cab">Порадовать друзей</button></div></div>`:"<p>Повторение засчитано.</p>"}<div class="card"><p><b>Как вам урок?</b></p><div class="chips">${["Легко","Нормально","Трудно"].map(x=>`<button class="chip ${p.mood===x?"on":""}" data-act="mood" data-v="${x}">${x}</button>`).join("")}</div></div>${true?`<button class="btn wide" data-go="more" data-arg="${l.id}">Ещё практика по уроку</button>`:""}<button class="btn wide" data-act="note">Написать заметку</button>${videos(l)}</div>`,
  { mood(b){ p.mood=b.dataset.v; save(); $$("[data-act=mood]").forEach(x=>x.classList.toggle("on",x===b)); }, note:()=>noteForm(S.notes.find(n=>n.l===l.id)||{l:l.id,t:""},closeSheet), vid:vidAct });
  foot("На главную",()=>go("home")); }

/* ---------- Проверка свободного текста ---------- */
function checkText(txt, l){ const out=[], add=(ok,t)=>out.push({ok,t}); const sent=txt.split(/[.!?\n]+/).map(s=>s.trim()).filter(Boolean), low=" "+txt.toLowerCase().replace(/’/g,"'")+" ";
  if (/[а-яё]/i.test(txt)) add(false,"Есть русские буквы. Проверьте раскладку: а, е, о, с выглядят одинаково.");
  const need=l.wr.min; add(sent.length>=need, sent.length>=need?`Предложений: ${sent.length}. Достаточно`:`Предложений пока ${sent.length}, нужно хотя бы ${need}`);
  l.wr.must.forEach(m=>{ const v=m.split("|"), n=norm(txt), has=v.some(x=>n.includes(" "+norm(x).trim())||(n+" ").includes(norm(x)+" ")); if (!has) add(false,`Используйте ${v.map(x=>`«${x.replace(/^i\b/,"I")}»`).join(" или ")}`); });
  if (sent.some(s=>/^[a-z]/.test(s))) add(false,"Предложение начинается с большой буквы.");
  if (/(^|\s)i(\s|'|$)/.test(txt)) add(false,"I (я) всегда пишется с большой буквы.");
  if (txt.trim()&&!/[.!?]$/.test(txt.trim())&&!/regards/i.test(txt)) add(false,"В конце поставьте точку, вопросительный или восклицательный знак.");
  const P2T=(l.lv||window.LV2?.[l.id])&&typeof RX2!=="undefined";
  (P2T?RX2:[[/\bi (is|are)\b/,"I сочетается с am: I am"],[/\b(he|she|it) (am|are)\b/,"С he, she, it нужен is"],[/\b(we|you|they) (am|is)\b/,"С we, you, they нужен are"],[/\b(he|she|it) have\b/,"С he, she, it нужен has"],[/\b(i|we|you|they) has\b/,"С I, we, you, they нужен have"],[/\b(he|she) (work|go|read|drink|eat|live|like|love|sleep|speak|need|want|help|call|walk)\b/,"После he и she глагол получает -s: she works"],[/\b(he|she|it) don'?t\b/,"С he, she, it отрицание doesn't"],[/\bdoesn'?t \w+s\b(?<!always)/,"После doesn't глагол без -s"],[/\bcan to\b/,"После can не нужно to"],[/\b(i am|she is|he is|i'm) (teacher|manager|doctor|boss|driver|waiter)\b/,"Перед профессией нужен артикль: a teacher"],[/\ba (apple|egg|office|old|email|important|airport)\b/,"Перед гласным звуком an: an apple"],[/\b(two|three|four|five|six|seven|eight|nine|ten) (cat|dog|book|room|egg|sister|brother|friend|chair|table|window|car|bag|shop)\b/,"Если предметов несколько, добавьте -s"],[/\bi have \w+ years\b/,"Возраст: I am … years old"],[/\bpeoples\b/,"people уже множественное число, без -s"],[/\bwant (go|buy|visit|see|travel|be|eat|drink|read|sleep)\b/,"После want нужно to: I want to go"]]).forEach(([re,t])=>{ if (re.test(low)) add(false,t); });
  if (!P2T) sent.forEach(s=>{ const w=s.toLowerCase().match(/[a-z']+/g)||[]; if (w.length>=3 && /^(i|he|she|we|they|my \w+|our \w+) (from|a|an|the|in|at|very|not|happy|tired|busy|good|big|small|black|white|red|green|blue|old|new|kind|smart|tall|beautiful)\b/.test(w.join(" "))) add(false,`Кажется, пропущен глагол: «${s}»`); });
  const unk=[...new Set((txt.replace(/(?<=[a-z,] )[A-Z][a-z]+/g,"").toLowerCase().replace(/’/g,"'").match(/[a-z][a-z']+/g)||[]))].filter(w=>!LEX.has(w)&&!LEX.has(w.replace(/'?s$/,""))&&!LEX.has(w.replace(/(es|ed|ing|d)$/,""))&&!/^(isn't|aren't|wasn't|weren't|don't|it's|i'm|he's|she's|we're|they're|you're|that's|let's|i've)$/.test(w));
  unk.slice(0,P2T?40:4).forEach(w=>{ if (P2T&&w.length<5) return; const near=[...LEX].filter(x=>x.length>3&&w.length>3&&lev(x,w)===1)[0]; if (P2T&&!near) return; add(!near, near?`«${w}»: возможно, вы хотели написать «${near}»?`:`Слово «${w}» не из курса. Даяна посмотрит`); });
  if (out.every(x=>x.ok)) add(true,"Явных ошибок не нашла"); return out; }
const chkHtml = c => `<div class="card"><ul class="chk">${c.map(x=>`<li class="${x.ok?"":"no"}">${esc(x.t)}</li>`).join("")}</ul><p class="small soft" style="margin:.6rem 0 0">Это автоматическая проверка частых ошибок. Остальное прочитает Даяна.</p></div>`;

/* ---------- Тесты и созвоны ---------- */
const lim = n => Math.ceil(n/5)*300;
PAGES.exam = k => { if (EXAMS[k]) return levelTest(k); const big=false, ls=modById(k.slice(1)).lessons; ls.forEach(l=>loadPack("l"+String(l.id).padStart(2,"0")).catch(()=>{}));
  const all=(t)=>ls.flatMap(l=>l.ex.filter(e=>e[0]===t).map(e=>exItem(e,l))), W=ls.flatMap(l=>l.words.map(w=>[w,l])), n=big?[6,4,5,3,4,2]:[4,3,3,2,2,1];
  const w=shuffle(W); const items=[...w.slice(0,n[0]).map(x=>wordItem(...x,"a")),...w.slice(n[0],n[0]+n[1]).map(x=>wordItem(...x,"r")),...pick(all("c"),n[2]),...pick(all("o"),n[3]),...pick(all("t"),n[4]),...pick([...all("e"),...all("r"),...all("w")],3),...pick(all("l"),n[5])];
  lessonShell(0,1,()=>go("home")); page(`<div class="stack"><p class="kick">Проверяем себя</p><h1>${examName(k)}</h1><p>${items.length} вопросов: слух, слова, грамматика, письмо. ${CFG.testTimer===false?"Времени сколько угодно":`Время: ${lim(items.length)/60} минут, разбор ответов его не тратит`}. Пересдавать можно.</p><p>За первую сдачу: ${big?2:1} ${COIN_Z}, за результат от 90% ещё одна.</p></div>`);
  foot("Начать",()=>quiz(items,{ test:true, limit:lim(items.length), title:"Тест", reward:3, done:r=>{ const pc=Math.round(r.ok/r.all*100), o=S.tests[k], z=(o?0:big?2:1)+(pc>=90&&!(o?.best>=90)?1:0); S.tests[k]={ best:Math.max(pc,o?.best||0), last:pc, d:dayKey(), n:(o?.n||0)+1 }; if (z) earn(0,z); activity(examName(k)); save(); Sync.soon();
    page(`<div class="stack"><p class="kick">${examName(k)}</p><h1>${pc}%</h1><p>${pc>=90?"Блестяще!":pc>=70?"Очень хорошо. Материал усвоен.":"Половина дела сделана. Посмотрите разбор, повторите слова и попробуйте ещё раз, когда захочется."}</p>${z?`<p><b>+${z}</b> ${COIN_Z}</p>`:""}${r.wrong.length?`<div class="card"><h3>Разбор ошибок</h3>${r.wrong.map(x=>`<div class="line">${/[а-яё]/i.test(x.audio||x.right)?"":sayBtn(x.audio||x.right)}<p><span class="small soft">${esc(x.label||x.q||x.ru)}</span><br><span class="badt">${esc(x.given)}</span> → <strong>${esc(x.right)}</strong></p></div>`).join("")}</div>`:""}</div>`);
    foot(big?"На главную":"Дальше: созвон с Даяной",()=>big?go("home"):go("call",k)); } })); };
/* Переходный тест уровня: слух, чтение, слова, грамматика, перевод, письмо, говорение */
const secName = { li:"Аудирование", re:"Чтение", wo:"Слова", gr:"Грамматика", tr:"Перевод" };
const LV = k => window.LV2?.[k];
function levelTest(k){ const E=EXAMS[k], ls=LESSONS.filter(l=>k==="mid"?l.mod<=4:k==="final"?l.mod>=3&&l.mod<=10:l.lv===k), saved=S.exam?.k===k?S.exam:null; loadPack("exam").catch(()=>{}); ls.forEach(l=>loadPack("l"+String(l.id).padStart(2,"0")).catch(()=>{}));
  const c=k==="mid"?{a:4,l:2,w:5,c:6,o:3,t:4}:LV(k)?{a:4,l:4,w:7,c:12,o:4,t:6}:{a:5,l:3,w:6,c:10,o:5,t:6}, W=shuffle(ls.flatMap(l=>l.words.map(w=>[w,l]))), ex=(t,n)=>pick(ls.flatMap(l=>l.ex.filter(e=>e[0]===t).map(e=>exItem(e,l))),n);
  const txt=(list,key,sec)=>list.flatMap(t=>t.q.map(q=>({ k:"c", q:q[0], opts:q[1], [key]:t.s, sec, label:`${sec}: ${q[0]}`, l:0 }))), S1=(a,sec)=>a.map(x=>({...x,sec}));
  const build=()=>[...S1(W.slice(0,c.a).map(x=>wordItem(...x,"a")),secName.li),...txt(E.listen,"aud",secName.li),...S1(ex("l",c.l),secName.li),...txt(E.read,"ctx",secName.re),...S1(W.slice(c.a,c.a+c.w).map(x=>wordItem(...x,"r")),secName.wo),...S1([...ex("c",c.c),...ex("o",c.o),...(LV(k)?[...ex("e",4),...ex("r",4)]:[])],secName.gr),...S1(ex("t",c.t),secName.tr)];
  const items=saved?saved.items:build(), tot=items.length; let fin=saved?.fin||null;
  lessonShell(0,3,()=>go("home")); page(`<div class="stack"><p class="kick">Большой тест</p><h1>${esc(E.name)}</h1><p>${tot} вопросов по разделам: аудирование, чтение, слова, грамматика, перевод. Потом письмо и говорение.</p><p>Уровень засчитан, если всего верно от 70%, а в каждом разделе не меньше половины. Можно прерваться: тест продолжится с того же места.${CFG.testTimer===false?"":` На вопросы ${lim(tot)/60} минут, письмо и говорение без таймера.`}</p><p class="soft small">Это учебный тест. Официального сертификата он не заменяет.</p>${saved?`<button class="link" data-act="re">Начать заново</button>`:""}</div>`,{ re(){ S.exam=null; save(); go("exam",k); } });
  foot(saved?"Продолжить":"Начать",()=>fin?writing():quiz(items,{ test:true, limit:lim(tot), reward:3, state:saved?.st, keep:st=>{ S.exam={k,items,st}; save(); }, done:r=>{ fin=r; S.exam={k,items,fin}; save(); writing(); } }));
  function writing(){ lessonShell(1,3,()=>go("home")); const L={ id:k, wr:E.write }; page(`<div class="stack"><p class="kick">Письмо</p><h1>Напишите текст</h1><p>${esc(E.write.free)}</p><textarea id="wr" lang="en" spellcheck="false" aria-label="Ваш текст" placeholder="Пишите по-английски"></textarea><button class="btn" data-act="chk">Проверить текст</button><div id="chk" aria-live="polite"></div></div>`,{ chk(){ $("#chk").innerHTML=chkHtml(checkText($("#wr").value,L)); } });
    foot("Дальше",()=>{ const t=$("#wr").value.trim(); if (t) { S.writ.push({ id:uid(), d:dayKey(), l:k, txt:t, chk:checkText(t,L).filter(x=>!x.ok).map(x=>x.t) }); earn(20); } speaking(); }); }
  function speaking(){ lessonShell(2,3,()=>go("home")); let blob=null; const id="t"+k; page(`<div class="stack"><p class="kick">Говорение</p><h1>${esc(E.speak.p)}</h1><ul class="pts">${E.speak.cues.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="card stack"><div id="rec"></div><div id="spk" class="stack">${spkBox(id)}</div></div></div>`,{ share:()=>shareRec(blob,"test-"+k), mark(){ spkMark(id); $("#spk").innerHTML=spkBox(id); } }); recorder($("#rec"),b=>{ blob=b; }); foot("Узнать результат",()=>{ Rec.kill(); score(); }); }
  function score(){ const sec=Object.values(secName).map(n=>{ const a=items.filter(x=>x.sec===n).length, w=fin.wrong.filter(x=>x.sec===n).length; return [n,Math.round((a-w)/a*100)]; }), pc=Math.round(fin.ok/fin.all*100), pass=pc>=70&&sec.every(x=>x[1]>=50), o=S.tests[k], z=(pass&&!o?.pass?3:0)+(o?0:1);
    S.tests[k]={ best:Math.max(pc,o?.best||0), last:pc, d:dayKey(), n:(o?.n||0)+1, sec, pass:pass||!!o?.pass }; S.exam=null; if (z) earn(0,z); activity(examName(k)); save(); Sync.soon();
    const weak={}; fin.wrong.forEach(x=>{ if (x.l) weak[x.l]=(weak[x.l]||0)+1; }); const wl=Object.entries(weak).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>lessonById(x[0]));
    page(`<div class="stack"><p class="kick">${examName(k)}</p><h1>${pass?(k==="mid"?"Вы перешли на A1!":k==="final"?"A1 пройден. Welcome to A2!":k==="b2"?"B2 пройден. Brilliant!":`${LV(k).t} пройден. Welcome to ${EXAMS[k].up[1]}!`):`${pc}%: почти там`}</h1><p>${pass?`Общий результат ${pc}%. Поздравляю, ${esc(CFG.student)}!`:"До перехода немного не хватило. Повторите темы ниже и попробуйте ещё раз, когда захочется."}</p>${z?`<p><b>+${z}</b> ${COIN_Z}</p>`:""}<div class="card">${sec.map(x=>`<div class="row between" style="padding:.4rem 0"><span>${x[0]}</span><b class="${x[1]>=70?"okt":x[1]<50?"badt":""}">${x[1]}%</b></div>`).join("")}</div>${wl.length?`<div class="card"><h3>Что повторить</h3>${wl.map(l=>`<button class="link" style="display:block" data-go="lesson" data-arg="${l.id}">Урок ${l.id}. ${esc(l.ru)}</button>`).join("")}</div>`:""}${fin.wrong.length?`<details><summary>Разбор ошибок: ${fin.wrong.length}</summary>${fin.wrong.map(x=>`<p style="margin:.6rem 0 0"><span class="small soft">${esc(x.label||x.q||x.ru)}</span><br><span class="badt">${esc(x.given)}</span> → <strong>${esc(x.right)}</strong></p>`).join("")}</details>`:""}</div>`);
    foot("На главную",()=>go("home")); } }
PAGES.call = k => { const m=modById(k.slice(1)), c=S.calls[k]; lessonShell(0,1,()=>go("home"));
  page(`<div class="stack"><p class="kick">Модуль ${m.id}. ${esc(m.title)}</p><h1>Созвон с Даяной</h1><p>Позвоните Даяне в мессенджере. Эта страница будет шпаргалкой на 10–15 минут.</p>
  <div class="card"><h3>1. Прочитайте вслух</h3>${m.lessons.flatMap(l=>l.txt.s.slice(1,4)).map(x=>`<div class="line">${sayBtn(x[0])}<p><span class="en">${esc(x[0])}</span></p></div>`).join("")}</div>
  <div class="card"><h3>2. Звуки модуля</h3>${m.lessons.map(l=>`<p style="margin:.7rem 0 .4rem">${esc(l.snd.ttl)}</p><div class="chips">${l.snd.words.slice(0,4).map(w=>`<button class="chip" data-say="${esc(w)}">${esc(w)}</button>`).join("")}</div>`).join("")}</div>
  <div class="card"><h3>3. Поговорите</h3><ul class="pts" style="margin-top:.6rem">${m.lessons.map(l=>`<li>${esc(l.sp.p)}</li>`).join("")}</ul></div>
  <div class="card"><h3>Не получается созвониться?</h3><p class="soft" style="margin:.4rem 0 .7rem">Отправьте Даяне голосовое с ответами.</p><button class="btn" data-act="share">Открыть Telegram</button></div>
  ${c?.ok?'<p class="okt"><b>Созвон состоялся.</b></p>':""}</div>`,{ share:tgOpen });
  foot(c?"На главную":"Мы поговорили, отметить",async()=>{ if (!c) { S.calls[k]={ d:dayKey(), ok:false }; earn(20); activity("Созвон с Даяной"); save(); Sync.soon(); toast(`+20 ${COIN_B} Жанеттки придут, когда Даяна подтвердит`,4500); } go("home"); }); };
PAGES.quick = () => { const due=dueWords().filter(k=>VOC[k]).slice(0,5), known=due.length>=3?due:pick(Object.keys(S.srs).filter(k=>VOC[k]),5), l=MYLES.filter(x=>S.lessons[x.id]?.step>1||lesDone(x.id)).at(-1)||nextLesson()||MYLES[0]; loadPack("l"+String(l.id).padStart(2,"0")).catch(()=>{});
  lessonShell(0,2,()=>go("home")); page(`<div class="stack"><p class="kick">Три минуты</p><h1>${esc(l.dlg.ttl)}</h1><p>Просто послушайте. Отвечать не нужно.</p><button class="btn main" data-act="play">${ICON.play} Слушать</button><div>${l.dlg.lines.map(x=>`<div class="line"><p><span class="en">${esc(x[1])}</span><br><span class="small soft">${esc(x[2])}</span></p></div>`).join("")}</div></div>`,{ play:()=>sayAll(l.dlg.lines.map(x=>({t:x[1],m:x[0]==="B"})),j=>$$(".line").forEach((e,q)=>e.classList.toggle("on",q===j))) });
  const end=()=>{ if (!today().quick) { today().quick=1; earn(10); } activity("Занятие на 3 минуты"); const sp=Pals.small(); toast(`+10 ${COIN_B} ${sp?sp+". ":""}Этого на сегодня достаточно`,3800); go("home"); };
  foot(known.length?"Пять слов и всё":"Готово",()=>{ stopAll(); lessonShell(1,2,()=>go("home")); if (!known.length) return end(); quiz(known.map((k,j)=>{ const L=lessonById(VOC[k].l); return wordItem(L.words.find(x=>x[0].toLowerCase()===k),L,j%2?"r":"a"); }),{ title:"Вспоминаем", done:r=>{ known.forEach(k=>srsRate(k,r.wrong.some(w=>w.word?.toLowerCase()===k)?0:S.srs[k].due<=dayKey()?2:1)); save(); end(); } }); }); };

/* ---------- Повторение ---------- */
PAGES.review = () => { const due=dueWords(), keys=Object.keys(S.srs).filter(vocOf), hard=keys.filter(k=>S.srs[k].bad>=2&&S.srs[k].b<3).sort((a,b)=>S.srs[b].bad-S.srs[a].bad).slice(0,12);
  const plan=[[1,"Завтра"],[3,"В ближайшие 3 дня"],[7,"За неделю"]].map(([n,t])=>[t,keys.filter(k=>S.srs[k].due>dayKey()&&S.srs[k].due<=addDays(n)).length]);
  page(`<div class="stack"><h1>Повторение</h1><p>Слова возвращаются через день, три дня, неделю, две, месяц. Чем лучше помните, тем реже встречаетесь.</p>
  ${due.length?`<button class="btn main wide" data-act="go">Повторить ${Math.min(due.length,15)} ${plural(Math.min(due.length,15),"слово","слова","слов")}</button>${due.length>15?`<p class="soft small">Всего ждут ${due.length}. Берём по 15, чтобы не утомляться.</p>`:""}`:keys.length?'<div class="card"><b>На сегодня всё повторено.</b></div>':'<div class="card"><b>Здесь появятся слова</b> после первого урока.</div>'}
  ${keys.length?`<div class="card"><h3>Что впереди</h3>${plan.map(p=>`<div class="row between" style="padding:.4rem 0"><span>${p[0]}</span><b>${p[1]}</b></div>`).join("")}</div>`:""}
  ${hard.length?`<div class="card"><h3>Трудные слова</h3><div class="chips" style="margin:.7rem 0">${hard.map(k=>`<button class="chip" data-say="${esc(vocOf(k).en)}">${ICON.play}${esc(vocOf(k).en)}</button>`).join("")}</div><button class="btn" data-act="hard">Потренировать трудные</button></div>`:""}</div>`,
  { go:()=>cards(due.slice(0,15)), hard:()=>cards(hard) }); };
function cards(list){ let q=list.map((k,i)=>({k,m:i%3})), n=0; const tot=list.length; lessonShell(0,1,()=>go("review"));
  const next=()=>{ if (!q.length) { activity("Повторение слов"); Sync.soon(); const sp=Pals.small(); toast(`Повторили ${tot} ${plural(tot,"слово","слова","слов")}${sp?". "+sp:""}`,3500); return go("review"); } const c=q.shift(), w=vocOf(c.k); n++;
    const front=c.m===0?`<div class="en" lang="en">${esc(w.en)}</div><p class="soft">Что это значит?</p>`:c.m===1?`<div class="en">${esc(w.ru)}</div><p class="soft">Скажите вслух по-английски</p>`:`${sayBtn(w.en,0,"big")}<p class="soft" style="margin-top:1rem">Какое это слово?</p>`;
    page(`<div class="stack"><p class="kick">${c.again?"Ещё раз":`${Math.min(n,tot)} из ${tot}`}</p><div class="card word">${front}</div></div>`); if (c.m!==1) say(w.en);
    foot("Показать ответ",()=>{ say(w.en); page(`<div class="stack"><p class="kick">Вспомнили?</p><div class="card word">${sayBtn(w.en,0,"big")}<div class="en" lang="en">${esc(w.en)}</div>${w.ipa?`<div class="ipa">[${w.ipa}]</div>`:""}<div class="ru">${esc(w.ru)}</div>${w.ex?`<div class="ex row" style="flex-wrap:nowrap">${sayBtn(w.ex)}<div><b>${esc(w.ex)}</b><br><span class="soft">${esc(w.exRu||"")}</span></div></div>`:""}${w.note?`<div class="ex">${esc(w.note)}</div>`:""}</div></div>`);
      const f=$("#foot"); f.className="foot"; f.innerHTML=`<div class="row" style="flex-wrap:nowrap">${["Не помню","С трудом","Помню"].map((t,r)=>`<button class="btn ${r===2?"main":""}" style="flex:1;padding:.5rem" data-r="${r}">${t}</button>`).join("")}</div>`;
      $$("[data-r]",f).forEach(b=>b.onclick=()=>{ const r=+b.dataset.r; if (!c.again) srsRate(c.k,r); if (r===0&&(c.t||0)<2) q.push({k:c.k,m:0,again:true,t:(c.t||0)+1}); if (!c.again) earn(1); save(); next(); }); }); };
  next(); }

/* ---------- Словарь ---------- */
let dq="", df="mine";
PAGES.dict = () => { page(`<div class="stack"><h1>Словарь</h1><button class="btn wide" data-go="voc">Слова по темам: ${VOCAB.length} ${plural(VOCAB.length,"пачка","пачки","пачек")}</button><input type="search" id="dq" placeholder="Любое слово: по-русски или по-английски" aria-label="Поиск" value="${esc(dq)}"><div class="chips">${[["mine","Мои слова"],["hard","Трудные"],["all","Весь курс"]].map(x=>`<button class="chip ${df===x[0]?"on":""}" data-act="f" data-v="${x[0]}">${x[1]}</button>`).join("")}<button class="chip" data-act="add">+ Добавить слово</button></div><div id="dl"></div></div>`,{ f(b){ df=b.dataset.v; PAGES.dict(); }, add:()=>addWordForm(), w:b=>dictSheet(b.dataset.k) }); const inp=$("#dq"); inp.oninput=()=>{ dq=inp.value; list(); };
  const list=()=>{ const q=dq.trim().toLowerCase(); let ks=[...new Set([...Object.keys(VOC),...S.custom.map(c=>c.en.toLowerCase())])]; if (df==="mine"&&!q) ks=ks.filter(k=>S.srs[k]); if (df==="hard"&&!q) ks=ks.filter(k=>S.srs[k]?.bad>=2); if (q) ks=ks.filter(k=>k.includes(q)||vocOf(k).ru.toLowerCase().includes(q)); ks.sort();
    $("#dl").innerHTML = ks.map(k=>{ const w=vocOf(k); return `<div class="dict">${sayBtn(w.en)}<button data-act="w" data-k="${esc(k)}"><b>${esc(w.en)}</b> ${w.ipa?`<span class="ipa small">[${w.ipa}]</span>`:""}<br><span class="soft">${esc(w.ru)}</span></button></div>`; }).join("") || `<p class="soft">${q&&/^[a-z' -]+$/i.test(q)?`Такого слова в курсе нет. Посмотрите его в словарях.</p><button class="btn main" data-w="${esc(q)}">Найти «${esc(q)}» в словарях</button><p>`:q?"Такого слова пока нет. Попробуйте по-английски или добавьте его сами.":df==="hard"?"Трудных слов нет.":"Слова появятся после первого урока."}</p>`; }; list(); };
function dictSheet(k){ const w=vocOf(k), c=S.srs[k], mine=S.custom.includes(w); say(w.en);
  sheet(`<div class="row between"><h2>${esc(w.en)}</h2>${sayBtn(w.en)}</div>${w.ipa?`<p class="ipa">[${w.ipa}]</p>`:""}<p class="q">${esc(w.ru)}</p>${w.ex?`<div class="line">${sayBtn(w.ex)}<p>${esc(w.ex)}<br><span class="soft">${esc(w.exRu)}</span></p></div>`:""}${w.de?`<p class="soft">По-немецки: ${esc(w.de)}</p>`:""}${Learn.dict(w.en)}<label class="f">Моя заметка к слову<input type="text" id="wn" value="${esc(mine?w.note||"":c?.note||"")}"></label><p class="small soft" style="margin-top:.7rem">${c?`Следующее повторение: ${c.due<=dayKey()?"сегодня":ruDate(c.due)}. Ошибок: ${c.bad}`:"Пока не в повторении"}</p><div class="row"><button class="btn main" data-act="ok">Сохранить</button>${c?"":'<button class="btn" data-act="add">Учить это слово</button>'}${mine?'<button class="link" data-act="del">Удалить слово</button>':""}</div>`,
  { ok(){ const v=$("#wn").value.trim(); if (mine) w.note=v; else { if (v) { srsAdd(k,w.l); S.srs[k].note=v; } else if (c) delete c.note; } save(); closeSheet(); toast("Сохранено"); }, add(){ srsAdd(k,w.l); S.srs[k].due=dayKey(); save(); closeSheet(); shell(); toast("Добавлено в повторение"); }, del(){ S.custom=S.custom.filter(x=>x!==w); delete S.srs[k]; save(); closeSheet(); go("dict"); } }); Learn.mw(w.en); }
function addWordForm(en="",ru=""){ sheet(`<h2>Новое слово</h2><div class="stack" style="margin-top:.8rem"><label class="f">По-английски<input type="text" id="ne" lang="en" autocapitalize="off" value="${esc(en)}"></label><label class="f">Перевод<input type="text" id="nr" value="${esc(ru)}"></label><label class="f">Заметка, пример<input type="text" id="nn"></label><p class="badt small" id="nerr" role="alert"></p><div class="row"><button class="btn main" data-act="ok">Добавить</button><button class="btn" data-act="hear">Послушать</button><button class="btn" data-act="x">Отмена</button></div></div>`,
  { x:closeSheet, hear(){ const v=$("#ne").value.trim(); if (v) say(v); }, ok(){ const e=$("#ne").value.trim(), r=$("#nr").value.trim(), k=e.toLowerCase(); if (!e||!r) return void ($("#nerr").textContent="Заполните слово и перевод."); if (/[а-яё]/i.test(e)) return void ($("#nerr").textContent="В английском слове русские буквы. Переключите раскладку."); if (vocOf(k)) { srsAdd(k,VOC[k]?.l); } else { S.custom.push({ en:e, ru:r, note:$("#nn").value.trim() }); srsAdd(k,0); } S.srs[k].due=dayKey(); earn(1); save(); closeSheet(); toast("Слово добавлено"); if (tab==="dict"&&!inLesson) go("dict"); } }); }

/* ---------- Кабинет ---------- */
PAGES.cab = () => { const w0=Pals.worst(); const dn=LESSONS.filter(l=>lesDone(l.id)).length, mins=Math.round(Object.values(S.days).reduce((a,d)=>a+(d.sec||0),0)/60);
  page(`<div class="stack cab"><h1>Кабинет</h1><div class="stack roombox"><div class="room" id="room">${room()}</div><div class="talk" id="talk" aria-live="polite">${Pals.talk(w0,Pals.line(w0))}</div>${Pals.cards()}<p class="small soft">Один пройденный урок — по одной порции еды, воды и бензина.${nextLesson()?"":" Курс пройден, поэтому порцию раз в день даёт повторение слов."}</p></div><div class="nums"><div><b>${S.tests.b2?.pass?"B2":S.tests.b1?.pass?"B1":S.tests.a2?.pass?"A2":S.tests.final?.pass?"A1":S.tests.mid?.pass?"A1":"A0"}</b>ваш уровень</div><div><b>${dn}</b>${plural(dn,"урок","урока","уроков")} из ${LESSONS.length}</div><div><b>${Object.keys(S.srs).length}</b>${plural(Object.keys(S.srs).length,"слово","слова","слов")} в работе</div><div><b>${mins}</b>${plural(mins,"минута","минуты","минут")} занятий</div></div>
  <div class="menu"><button data-go="lab">Мастерская<span>${Object.keys(S.lab).length||""}</span></button><button data-go="way">Мой путь<span>${AWARDS.filter(a=>a[3](Way.st())).length} ${plural(AWARDS.filter(a=>a[3](Way.st())).length,"награда","награды","наград")}</span></button><button data-go="diary">Дневник спасибо<span></span></button><button data-go="can">Что я уже умею<span></span></button><button data-go="shop">Магазин<span>${nB(S.coins.b)}, ${nZ(S.coins.z)}</span></button><button data-go="notes">Заметки<span>${S.notes.length||""}</span></button><button data-go="results">Результаты и ошибки<span></span></button><button data-go="link">Связь с Даяной<span>${S.msgs.length?`${S.msgs.length} ${plural(S.msgs.length,"сообщение","сообщения","сообщений")}`:""}</span></button><button data-go="settings">Настройки и напоминания<span></span></button></div></div>`,{
    pal(b){ const k=b.dataset.k, h=$(`#room .hot[data-k=${k}]`); document.querySelectorAll("#room .hot.on").forEach(x=>x.classList.remove("on")); if (h) { void h.getBoundingClientRect(); h.classList.add("on"); } $("#talk").innerHTML=Pals.talk(k,Pals.line(k)); },
    sit(){ const l=nextLesson(); l?go("lesson",l.id):go("review"); },
    feed(b){ const k=b.dataset.k, r=Pals.feed(k); if (!r.no) { $("#room").innerHTML=room(); $(".palcards").outerHTML=Pals.cards(); $(`.hot[data-k=${k}]`).classList.add("on"); $(`[data-act=feed][data-k=${k}]`)?.focus({preventScroll:true}); Sync.soon(); } $("#talk").innerHTML=Pals.talk(k,r.t); $("#talk").scrollIntoView({block:"nearest"}); } }); };
const backCab = '<button class="link" data-tab="cab">Кабинет</button>';
PAGES.shop = t => { if (t) Shop.tab=t; Shop.page(); };
PAGES.notes = () => { page(`<div class="stack">${backCab}<div class="row between"><h1>Заметки</h1><button class="btn main" data-act="new">Новая</button></div>${S.notes.length?S.notes.slice().reverse().map(n=>`<button class="card" style="display:block;width:100%;text-align:left" data-act="ed" data-id="${n.id}"><span class="small soft">${ruDate(n.d)}${n.l?` · Урок ${n.l}: ${esc(lessonById(n.l).t)}`:""}</span><br><span class="pre">${esc(n.t)}</span></button>`).join(""):'<p class="soft">Записывайте всё, что хочется запомнить: правило, ассоциацию, смешную фразу.</p>'}</div>`,{ new:()=>noteForm({t:""},()=>go("notes")), ed:b=>noteForm(S.notes.find(n=>n.id===b.dataset.id),()=>go("notes")) }); };
function noteForm(n,then){ sheet(`<h2>${n.l?`Заметка к уроку ${n.l}`:"Заметка"}</h2><textarea id="nt" style="margin:.8rem 0" aria-label="Текст заметки">${esc(n.t)}</textarea><div class="row"><button class="btn main" data-act="ok">Сохранить</button><button class="btn" data-act="x">Отмена</button>${n.id?'<button class="link" data-act="del">Удалить</button>':""}</div>`,{ x:closeSheet, ok(){ const t=$("#nt").value.trim(); if (!t) return closeSheet(); if (n.id) n.t=t; else S.notes.push({ ...n, id:uid(), d:dayKey(), t }); save(); closeSheet(); then(); toast("Заметка сохранена"); }, del(){ S.notes=S.notes.filter(x=>x!==n); save(); closeSheet(); then(); } }); $("#nt").focus(); }
PAGES.results = () => { const t=Object.entries(S.tests), ms=S.mist.slice(-30).reverse(); page(`<div class="stack">${backCab}<h1>Результаты</h1>${t.length?`<div class="card">${t.map(([k,v])=>`<div class="row between" style="padding:.4rem 0"><span>${examName(k)}</span><b>${v.best}%</b></div>`).join("")}</div>`:'<p class="soft">Результаты тестов появятся после первого модуля.</p>'}
  <h2>Последние ошибки</h2>${ms.length?`<p class="soft">Ошибка означает, что вы попробовали сказать новое.</p><button class="btn" data-act="fix">Исправить ошибки</button><div>${ms.map(m=>`<div class="line">${/[а-яё]/i.test(m.c)?"":sayBtn(m.c)}<p><span class="small soft">${esc(m.q)}</span><br><span class="badt">${esc(m.a||"—")}</span> → <strong>${esc(m.c)}</strong></p></div>`).join("")}</div>`:'<p class="soft">Пока пусто.</p>'}
  ${S.writ.length?`<h2>Мои тексты</h2>${S.writ.slice().reverse().map(w=>`<div class="card"><span class="small soft">${ruDate(w.d)} · ${esc(w.q||lesName(w.l))}</span><p class="pre">${esc(w.txt)}</p>${w.fb?`<p class="de" style="margin:0"><b>Даяна:</b> ${esc(w.fb)}</p>`:""}</div>`).join("")}`:""}</div>`,
  { fix(){ const seen=new Set(), its=S.mist.slice().reverse().filter(m=>"tolcr".includes(m.k||"-")).map(m=>{ const l=lessonById(m.l); if (!l) return null; const e=l.ex.find(x=>("tew".includes(x[0])&&x[2][0]===m.c)||(x[0]==="r"&&x[3][0]===m.c)||(x[0]==="o"&&x[1]===m.c)||(x[0]==="l"&&x[1]===m.c)||(x[0]==="c"&&x[1]===m.q)); if (e) return exItem(e,l); const w=l.words.find(x=>x[0]===m.c||x[2]===m.c); return w?wordItem(w,l,"r"):null; }).filter(x=>{ if(!x) return false; const k=x.q||x.ru; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0,10); if (!its.length) return toast("Эти ошибки уже закрываются в повторении"); lessonShell(0,1,()=>go("results")); quiz(its,{ title:"Работа над ошибками", done:()=>{ activity("Работа над ошибками"); go("results"); } }); } }); };

/* ---------- Связь, синхронизация ---------- */
function report(){ const hard=Object.entries(S.srs).filter(([,c])=>c.bad).sort((a,b)=>b[1].bad-a[1].bad).slice(0,25).map(([k,c])=>[k,c.bad,c.ok]); const dl=Object.entries(S.days).slice(-60).map(([k,d])=>[k,d.sec,d.b,[...new Set(d.act)].slice(0,8)]);
  return { v:1, at:new Date().toISOString(), days:dl, lessons:S.lessons, tests:S.tests, calls:S.calls, words:Object.keys(S.srs).length, strong:Object.values(S.srs).filter(c=>c.b>=3).length, due:dueWords().length, hard, mist:S.mist.slice(-60), lab:Object.keys(S.lab).length, tasks:S.tasks.map(t=>({ id:t.id, done:t.done||"", res:t.res||"" })), writ:S.writ.slice(-14).map(w=>({id:w.id,q:w.q,d:w.d,l:w.l,txt:w.txt.slice(0,1500),chk:w.chk,fb:!!w.fb})), spk:S.spk, phon:S.phon, vid:S.vid, tr:S.tr, pr:Object.fromEntries(Object.entries(S.pr||{}).filter(([,p])=>p.step||p.done).map(([k,p])=>[k,[p.step,p.done||""]])), gp:S.gp||{}, cr:S.cr||{}, asks:S.asks||[], help:S.help||{}, mem:{ all:Mem.all().length, strong:Mem.strong(), due:Mem.due().n, err:Fix.open().length }, way:Way.st(), lvl:S.lvl, coins:S.coins, earned:S.earned, coupons:S.coupons, custom:S.custom.length, rest:Shop.resting()?S.rest:"", inv:S.inv, pals:Pals.keys.map(k=>[Pals.name(k),Math.round(Pals.level(k))]), goal:S.goal }; }
const Sync = { t:0, busy:false, err:"", soon(){ if (PREVIEW||VIEW||!Cloud.conf()) return; clearTimeout(this.t); this.t=setTimeout(()=>this.push(),2500); },
  /* Подтянуть занятия с другого маминого устройства */
  async merge(){ const o=await Cloud.getJSON("progress.json"); if (o?.state) { const n=mergeState(S,up(o.state)); Object.assign(S,n); localStorage.setItem(KEY,JSON.stringify(S)); look(); } return !!o?.state; },
  async push(){ if (this.busy||PREVIEW||VIEW||!Cloud.conf()) return; this.busy=true; try { dirty=false; const send=()=>Cloud.putJSON("progress.json",{ report:report(), state:S },LS("zh-sha")||""); let sha=await send(); if (sha===null) { if (inLesson) { dirty=true; this.busy=false; return; } const h=await Cloud.sha("progress.json"); await this.merge(); localStorage.setItem("zh-sha",h); sha=await send(); if (sha===null) throw new Error("Два устройства пишут одновременно"); if (!inLesson&&tab==="home"&&document.body.dataset.p==="home") go("home"); } localStorage.setItem("zh-sha",sha); S.synced=new Date().toISOString(); this.err=""; localStorage.setItem(KEY,JSON.stringify(S)); dirty=false; } catch(e){ dirty=true; this.err=e.message; } this.busy=false; },
  async pull(){ if (PREVIEW||VIEW||!Cloud.conf()) return; try { const h=await Cloud.sha("progress.json"); if (!h) await this.push(); else if (h!==LS("zh-sha")&&!inLesson) { await this.merge(); localStorage.setItem("zh-sha",h); if (document.body.dataset.p==="home") go("home"); } const f=await Cloud.getJSON("feedback.json"); if (f) applyFb(f.items||[]); } catch(e){ this.err=e.message; } } };
function applyFb(items){ let n=0; items.forEach(i=>{ if (!i.id||S.applied.includes(i.id)) return; S.applied.push(i.id); n++; if (i.to==="task") { S.tasks.push({ id:i.id, d:i.d, kind:i.kind, t:i.t||"Задание", txt:i.txt2||"", url:i.url||"" }); } if (i.to?.startsWith("w:")) { const w=S.writ.find(x=>x.id===i.to.slice(2)); if (w) w.fb=i.txt; } if (i.to?.startsWith("sp:")) { const k=i.to.slice(3); S.spk[k]={ ...S.spk[k], d:S.spk[k]?.d||dayKey(), ok:true }; } if (i.to?.startsWith("call:")) { S.calls[i.to.slice(5)] = { ...(S.calls[i.to.slice(5)]||{d:dayKey()}), ok:true }; } earn(+i.b||0,+i.z||0); S.msgs.push({ id:i.id, d:i.d, txt:i.txt||(i.to?.startsWith("call:")?"Созвон засчитан!":"Подарок для вас"), b:+i.b||0, z:+i.z||0 }); }); if (n) { save(); if (!inLesson) go(tab==="home"?"home":tab); } return n; }
PAGES.link = () => { const c=Cloud.conf(); page(`<div class="stack">${backCab}<h1>Связь с Даяной</h1>${c?`<div class="card"><b>${Sync.err?"Сейчас не получилось отправить":"Прогресс отправляется сам"}</b><p class="soft" style="margin:.3rem 0">${Sync.err?esc(Sync.err)+". Попробую снова после следующего задания.":S.synced?"Последняя отправка: "+new Date(S.synced).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}):"Ещё не отправлялось."}</p><button class="btn" data-act="now">Отправить сейчас</button></div>`:""}
  <div class="card"><h3>Отправить отчёт в мессенджер</h3><p class="soft" style="margin-top:.4rem">Даяна увидит уроки, ошибки, тексты и купоны. Заметок в отчёте нет.</p><button class="btn main" data-act="rep">Отправить отчёт</button></div>
  <div class="card"><h3>Ответ от Даяны</h3><p class="soft" style="margin-top:.4rem">Если Даяна прислала код, вставьте его сюда. Ссылку можно просто открыть.</p><input type="text" id="fbc" aria-label="Код от Даяны"><button class="btn" style="margin-top:.6rem" data-act="fb">Принять</button></div>
  <h2>Сообщения</h2>${S.msgs.length?S.msgs.slice().reverse().map(m=>`<div class="card"><span class="small soft">${m.d?ruDate(m.d):""}</span><p class="pre" style="margin:0">${esc(m.txt)}</p>${m.b||m.z?`<p style="margin:.4rem 0 0">${m.b?`+${m.b} ${COIN_B} `:""}${m.z?`+${m.z} ${COIN_Z}`:""}</p>`:""}</div>`).join(""):'<p class="soft">Здесь появятся ответы и подарки.</p>'}</div>`,
  { async now(b){ b.disabled=true; b.textContent="Отправляю…"; await Sync.push(); await Sync.pull(); PAGES.link(); toast(Sync.err?"Не получилось: "+esc(Sync.err):"Отправлено"); }, rep:sendReport, async fb(){ try { const o=await unpack($("#fbc").value); const n=applyFb(o.items||[]); toast(n?"Получено!":"Это сообщение уже принято"); if (n) PAGES.link(); } catch(e){ toast("Код не читается. Скопируйте его целиком."); } } }); };
async function sendReport(){ const code=await pack(report()), url=new URL("teacher.html",location.href.split(/[?#]/)[0]).href+"#r="+code;
  if (url.length<3500 && navigator.share) { try { await navigator.share({ title:"Мой английский", url }); return; } catch(e){ if (e.name==="AbortError") return; } }
  const f=new File([code],`english-report-${dayKey()}.txt`,{type:"text/plain"}); if (navigator.canShare?.({files:[f]})) { try { await navigator.share({files:[f]}); return; } catch(e){ if (e.name==="AbortError") return; } }
  download(f,f.name); toast("Файл отчёта в загрузках. Отправьте его Даяне.",4500); }

/* ---------- Настройки ---------- */
PAGES.settings = () => { const r=S.remind, c=Cloud.conf(), dn=["вс","пн","вт","ср","чт","пт","сб"]; const chips=(act,list,cur)=>`<div class="chips">${list.map(x=>`<button class="chip ${x[0]===cur?"on":""}" data-act="${act}" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>`;
  page(`<div class="stack">${backCab}<h1>Настройки</h1><section class="card stack"><button class="btn" data-aa>Свет, буквы и шрифт</button><button class="btn" data-go="mic">Проверить микрофон</button><h3>Размер текста</h3>${chips("fs",[[18,"Обычный"],[21,"Крупный"],[24,"Очень крупный"],[27,"Огромный"]],S.fs)}<h3>Отдых для глаз</h3>${chips("brk",[[5,"Каждые 5 минут"],[8,"Каждые 8 минут"],[12,"Каждые 12 минут"],[0,"Не напоминать"]],S.brk)}<h3>Мягкий экран</h3>${chips("warm",[[1,"Тёплый тон"],[0,"Обычный"]],S.warm===0?0:1)}<h3>Длина занятия</h3>${chips("mins",[[10,"10 минут"],[15,"15 минут"],[20,"20 минут"],[30,"30 минут"],[45,"45 минут"],[60,"60 минут"]],S.mins)}<h3>Занятий в неделю</h3>${chips("goal",[[2,"2"],[3,"3"],[4,"4"],[5,"5"],[7,"7"]],S.goal)}</section>
  <section class="card stack"><h3>Напоминания</h3><p class="soft">Выберите дни и время. Телефон сам напомнит через календарь, даже если сайт закрыт.</p><div class="chips">${[1,2,3,4,5,6,0].map(d=>`<button class="chip ${r.days.includes(d)?"on":""}" data-act="day" data-v="${d}">${dn[d]}</button>`).join("")}</div><label class="f">Время<input type="time" id="rt" value="${r.time}"></label><div class="row"><button class="btn main" data-act="ics">Добавить в календарь телефона</button><button class="btn" data-act="gcal">В Google Календарь</button></div></section>
  <section class="card stack"><h3>Копия прогресса</h3><p class="soft">Прогресс хранится в этом браузере. Перед сменой телефона сохраните копию.</p><div class="row"><button class="btn" data-act="exp">Сохранить копию</button><button class="btn" data-act="imp">Восстановить из копии</button><input type="file" id="impf" hidden accept=".json,.txt,application/json"></div></section>
  <section class="card stack"><h3>Вход</h3>${VIEW?'<p class="soft">Вы смотрите мамин прогресс.</p>':c?(LS("zh-user")?`<p style="margin:0">Вы вошли как <b>${esc(LS("zh-user"))}</b>. Даяна видит ваши занятия, а продолжить можно на любом устройстве.</p><div class="row"><button class="btn" data-go="account">Сменить логин или пароль</button><button class="btn" data-act="out">Выйти</button></div>`:`<p class="soft">Прогресс уходит Даяне сам. Придумайте логин и пароль, чтобы заходить и с других устройств.</p><button class="btn main" data-go="account">Придумать логин и пароль</button>`):`<p class="soft">Войдите, и прогресс будет одинаковым на всех устройствах.</p><button class="btn main" data-go="login">Войти</button>`}</section></div>`,
  { fs(b){ S.fs=+b.dataset.v; look(); save(); PAGES.settings(); }, brk(b){ S.brk=+b.dataset.v; save(); PAGES.settings(); }, warm(b){ S.warm=+b.dataset.v; look(); save(); PAGES.settings(); }, mins(b){ S.mins=+b.dataset.v; save(); PAGES.settings(); }, goal(b){ S.goal=+b.dataset.v; save(); PAGES.settings(); }, day(b){ const d=+b.dataset.v; r.days=r.days.includes(d)?r.days.filter(x=>x!==d):[...r.days,d]; save(); b.classList.toggle("on"); },
    ics(){ const x=cal(); if (!x) return; download(new Blob([["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//English//RU","BEGIN:VEVENT","UID:english-zhanetta@lesson","DTSTAMP:"+new Date().toISOString().replace(/[-:]|\.\d+/g,""),`DTSTART:${x.s}`,`DTEND:${x.e}`,`RRULE:${x.r}`,"SUMMARY:English и чай. Даяна рядом","DESCRIPTION:"+x.u,"URL:"+x.u,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:English","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n")],{type:"text/calendar"}),"english-reminders.ics"); toast("Откройте скачанный файл, и календарь предложит добавить напоминания",5000); },
    gcal(){ const x=cal(); if (x) open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("English: пора заниматься")}&dates=${x.s}/${x.e}&recur=${encodeURIComponent("RRULE:"+x.r)}&details=${encodeURIComponent(x.u)}`,"_blank","noopener"); },
    exp(){ download(new Blob([JSON.stringify(S)],{type:"application/json"}),`english-copy-${dayKey()}.json`); }, imp(){ $("#impf").click(); },
    out(){ sheet(`<h2>Выйти?</h2><p>Сначала сохраню прогресс. Потом на этом устройстве его не будет видно, пока вы снова не войдёте.</p><p id="cs" role="status"></p><div class="row"><button class="btn main" data-act="y">Выйти</button><button class="btn" data-act="x">Остаться</button></div>`,{ x:closeSheet, async y(b){ b.disabled=true; $("#cs").textContent="Сохраняю…"; await Sync.push(); if (Sync.err||dirty) { $("#cs").textContent="Не получилось сохранить: "+(Sync.err||"попробуйте ещё раз")+". Выходить пока нельзя, иначе занятия потеряются."; b.disabled=false; return; } gone=true; ["zh-cloud","zh-sha","zh-user",KEY].forEach(k=>localStorage.removeItem(k)); location.reload(); } }); } });
  $("#rt").onchange=e=>{ r.time=e.target.value||"19:00"; save(); };
  $("#impf").onchange=async e=>{ try { const o=JSON.parse(await e.target.files[0].text()); if (!o.lessons||!o.coins) throw 0; S=Object.assign(fresh(),up(o)); save(); look(); go("home"); toast("Прогресс восстановлен"); } catch(x){ toast("Это не похоже на копию прогресса."); } };
  function cal(){ if (!r.days.length) return void toast("Выберите хотя бы один день"); const [h,m]=r.time.split(":").map(Number), d=new Date(); d.setHours(h,m,0,0); while (!r.days.includes(d.getDay())||d<new Date()) d.setDate(d.getDate()+1); const f=x=>`${dayKey(x).replace(/-/g,"")}T${String(x.getHours()).padStart(2,"0")}${String(x.getMinutes()).padStart(2,"0")}00`; return { s:f(d), e:f(new Date(+d+S.mins*60000)), r:"FREQ=WEEKLY;BYDAY="+r.days.map(x=>["SU","MO","TU","WE","TH","FR","SA"][x]).join(","), u:location.href.split(/[?#]/)[0] }; }
};

/* ---------- Вход, приглашение, смена пароля ---------- */
async function enter(conf, name){ const was=Cloud.conf(); Cloud.set(conf); localStorage.removeItem("zh-sha"); localStorage.removeItem("zh-nologin"); if (name) localStorage.setItem("zh-user",name); await Sync.push(); if (Sync.err) { const e=Sync.err; Cloud.set(was); throw new Error("Не получилось связаться: "+e); } await Sync.pull(); go("home"); }
PAGES.login = () => { page(`<div class="stack"><h1>Вход</h1><form id="af" class="card stack">${Auth.fields(false)}<button class="btn main wide" type="submit">Войти</button></form><details class="card"><summary>Нет логина или забыли пароль</summary><p style="margin:.7rem 0 0">Напишите Даяне. Она пришлёт ссылку, по которой вы сами придумаете логин и новый пароль. Прогресс сохранится.</p></details><button class="link" data-act="no">Заниматься без входа</button></div>`,{ no(){ localStorage.setItem("zh-nologin","1"); go("home"); } }); Auth.bind(async (l,p)=>{ const u=await Auth.signIn(l,p); if (u.role==="teacher") { localStorage.setItem("zh-t-cloud",JSON.stringify(u.conf)); localStorage.setItem("zh-t-user",u.name); location.href="teacher.html"; return; } await enter(u.conf,u.name); toast("Здравствуйте! Прогресс загружен",3500); }); };
PAGES.join = code => { page(`<div class="stack"><p class="kick">Приглашение от Даяны</p><h1>Придумайте логин и пароль</h1><p>Потом с ними можно войти с телефона и с компьютера, и везде будет ваш прогресс. Запишите их или разрешите телефону запомнить.</p><form id="af" class="card stack">${Auth.fields(true)}<button class="btn main wide" type="submit">Готово</button></form><button class="link" data-go="login">У меня уже есть логин</button></div>`); Auth.bind(async (l,p)=>{ const a=await Auth.accept(code); await Auth.signUp("student",l,p,a.conf); await enter(a.conf,Auth.norm(l)); Auth.drop(a.conf,a.id).catch(()=>{}); Learn.joined(); }); };
PAGES.account = () => { const c=Cloud.conf(); if (!c||VIEW) return go("login"); page(`<div class="stack">${backCab}<h1>Логин и пароль</h1><form id="af" class="card stack">${Auth.fields(true,LS("zh-user")||"")}<button class="btn main wide" type="submit">Сохранить</button></form></div>`); Auth.bind(async (l,p)=>{ await Auth.signUp("student",l,p,c); go("settings"); toast("Сохранено. На других устройствах войдите с новыми данными",4500); }); };
function invited(code){ if (VIEW) return sheet(`<h2>Это приглашение для мамы</h2><p>На этом устройстве открыта ваша страница учителя. Отправьте ссылку маме, а сами её не открывайте: она одноразовая.</p><div class="row"><button class="btn main" data-act="x">Понятно</button><button class="btn" data-act="y">Это мамин телефон</button></div>`,{ x:closeSheet, y(){ ["zh-t-cloud","zh-t-user","zh-t-pin","zh-t-report","zh-t-out"].forEach(k=>localStorage.removeItem(k)); location.hash="#join="+code; location.reload(); } }); go("join",code); }

PAGES.phon = id => Learn.phon(id);
PAGES.watch = id => { const l=lessonById(id); lessonShell(0,1,()=>go("home")); Learn.watch(l,()=>go("home")); };

PAGES_MORE(); LAB_PAGES(); GROW_PAGES(); PLUS_PAGES(); PLAY_PAGES();

/* ---------- Запуск ---------- */
document.addEventListener("visibilitychange",()=>{ if (document.hidden) { const d=dirty; save(); stopAll(); if (d) Sync.push(); } });
(async()=>{ if (VIEW) { page('<div class="stack"><h1>Загружаю мамин прогресс…</h1></div>'); try { const o=await Cloud.getJSON("progress.json"); if (o?.state) { S=Object.assign(fresh(),up(o.state)); look(); } else toast("Мама ещё не подключена. Отправьте ей ссылку со своей страницы.",6000); } catch(e){ toast("Не получилось загрузить: "+esc(e.message),6000); } }
  go("home"); Learn.keys(); const setup=()=>{ const m=location.hash.match(/^#(setup|join)=(.+)$/); if (!m) return false; history.replaceState(null,"",location.pathname+location.search); m[1]==="join"?invited(m[2]):Learn.setupLink(m[2]); return true; }; if (!setup() && !Cloud.conf() && !VIEW && !PREVIEW && !LS("zh-nologin")) go("login"); addEventListener("hashchange",setup); const inbox=async()=>{ if (!location.hash.startsWith("#fb=")) return; try { const o=await unpack(location.hash); applyFb(o.items||[]); } catch(e){} history.replaceState(null,"",location.pathname+location.search); }; await inbox(); addEventListener("hashchange",inbox);
  await Sync.pull(); if (dirty) Sync.soon();
  if ("serviceWorker" in navigator && location.protocol==="https:") navigator.serviceWorker.register("sw.js").catch(()=>{}); })();
