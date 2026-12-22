/* Страница Даяны */
const V = $("#view"), CFG = window.CONFIG; let R = null, out = [], msg = "";
const hash = async s => { try { return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("zh"+s)))].map(b=>b.toString(16).padStart(2,"0")).join(""); } catch(e){ return "p"+s; } };
try { R = JSON.parse(localStorage.getItem("zh-t-report")||"null"); out = JSON.parse(localStorage.getItem("zh-t-out")||"[]"); } catch(e){}
const keep = () => { localStorage.setItem("zh-t-report", JSON.stringify(R)); localStorage.setItem("zh-t-out", JSON.stringify(out)); };

async function gate(){
  const saved = localStorage.getItem("zh-t-pin");
  V.innerHTML = `<form class="card stack" style="max-width:420px;margin:2rem auto"><h1>${saved?"Вход":"Придумайте код"}</h1><p class="soft">${saved?"Введите код этого устройства.":"Код закрывает страницу от случайного взгляда на этом устройстве."}</p><input type="password" id="pin" autocomplete="off" aria-label="Код" required minlength="4"><p class="badt" id="e" role="alert"></p><button class="btn main wide">${saved?"Войти":"Сохранить и войти"}</button>${saved?'<button type="button" class="link" id="forgot">Забыла код</button>':""}</form>`;
  $("#pin").focus();
  $("form").onsubmit = async e => { e.preventDefault(); const h = await hash($("#pin").value); if (saved && h!==saved) return void ($("#e").textContent="Код не подошёл."); localStorage.setItem("zh-t-pin",h); start(); };
  if (saved) $("#forgot").onclick = () => { if (confirm("Сбросить код? Сохранённый здесь отчёт и ключ GitHub тоже удалятся. Прогресс мамы не пострадает.")) { ["zh-t-pin","zh-t-report","zh-t-out","zh-cloud"].forEach(k=>localStorage.removeItem(k)); location.reload(); } };
}
async function start(){
  if (location.hash.startsWith("#r=")) { try { R = await unpack(location.hash); keep(); } catch(e){ msg = "Ссылка с отчётом повреждена. Попросите отправить отчёт файлом."; } history.replaceState(null,"",location.pathname); }
  else if (Cloud.conf()) await load();
  draw();
}
async function load(){ try { const p = await Cloud.getJSON("progress.json"); if (p?.report) { R = p.report; keep(); msg=""; } else msg = "Подключено. Данные появятся после первого занятия."; } catch(e){ msg = "Не удалось загрузить: "+e.message; } }

const rows = (h, r) => `<div class="tbl"><table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.join("")}</table></div>`;
function draw(){
  const c = Cloud.conf();
  V.innerHTML = `<div class="stack">${msg?`<div class="card">${esc(msg)}</div>`:""}${R?dash():`<h1>Отчёта пока нет</h1><p>Подключите автоматическую отправку или откройте файл отчёта, который пришлёт мама.</p>`}
  <section class="mod"><h2>Откуда брать данные</h2><div class="row" style="margin:.8rem 0"><button class="btn" data-a="file">Открыть файл отчёта</button><button class="btn" data-a="paste">Вставить код или ссылку</button>${c?'<button class="btn main" data-a="reload">Обновить с GitHub</button>':""}<input type="file" id="f" hidden accept=".txt,.json"></div>
  <details ${c||R?"":"open"}><summary>Автоматически через GitHub</summary><div class="stack" style="margin-top:.8rem;max-width:460px"><p class="soft">Как получить ключ, описано в README. Тот же ключ введите на телефоне мамы: Кабинет → Настройки.</p><label class="f">Логин GitHub<input type="text" id="co" autocomplete="off" value="${esc(c?.owner||"")}"></label><label class="f">Закрытый репозиторий<input type="text" id="cr" autocomplete="off" value="${esc(c?.repo||"english-progress")}"></label><label class="f">Ключ доступа<input type="password" id="ct" autocomplete="off" value="${esc(c?.token||"")}"></label><p id="cs" role="status"></p><div class="row"><button class="btn main" data-a="cloud">Подключить</button>${c?'<button class="link" data-a="uncloud">Отключить</button>':""}</div></div></details></section></div>`;
}
function dash(){
  const done = LESSONS.filter(l=>R.lessons[l.id]?.done), cur = LESSONS.find(l=>!R.lessons[l.id]?.done), last = R.days.filter(d=>d[3].length||d[1]>30).at(-1), mins = Math.round(R.days.reduce((a,d)=>a+d[1],0)/60);
  const wk = [...Array(14)].map((_,i)=>addDays(i-13)), dm = Object.fromEntries(R.days.map(d=>[d[0],d]));
  const by = {}; R.mist.forEach(m=>{ const k=m.q+"|"+m.c; (by[k] ||= { ...m, n:0, as:[] }).n++; by[k].as.push(m.a); by[k].d=m.d; });
  const ms = Object.values(by).sort((a,b)=>b.n-a.n||(b.d>a.d?1:-1)).slice(0,40), waitCalls = Object.entries(R.calls).filter(([,v])=>!v.ok);
  const KIND = { a:"слух", l:"диктант", t:"перевод", o:"порядок слов", c:"выбор", m:"пары" }, cnt={}; R.mist.forEach(m=>cnt[m.k]=(cnt[m.k]||0)+1);
  const spk=[...LESSONS.filter(l=>R.lessons[l.id]&&!R.lessons[l.id].skipped&&(R.lessons[l.id].done||(R.lessons[l.id].step||0)>=8)).map(l=>[String(l.id),`Урок ${l.id}. ${l.ru}`,l.sp.p]),...Object.keys(R.tests).filter(k=>EXAMS[k]).map(k=>["t"+k,examName(k),EXAMS[k].speak.p])].reverse();
  return `<div><h1>${esc(CFG.student)}</h1><p class="soft">Отчёт от ${new Date(R.at).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}. ${last?`Последнее занятие: ${ruDate(last[0])}`:"Занятий ещё не было"}</p></div>
  <div class="nums"><div><b>${done.length} / ${LESSONS.length}</b>уроков</div><div><b>${mins}</b>минут всего</div><div><b>${R.words}</b>слов начато</div><div><b>${R.strong}</b>слов закреплено</div><div><b>${R.coins.b}</b>бубочек</div><div><b>${R.coins.z}</b>жанетток</div></div>
  <p>${cur?`Сейчас: урок ${cur.id}, ${esc(cur.ru)}, шаг ${(R.lessons[cur.id]?.step||0)+1} из 9.`:"Курс пройден."} К повторению ждут ${R.due} ${plural(R.due,"слово","слова","слов")}.${R.pals?` ${R.rest?`Мама в отпуске до ${ruDate(R.rest)}. `:""}Друзья: ${R.pals.map(p=>`${esc(p[0])} ${p[1]}%`).join(", ")}.`:""}</p>
  <div class="row" style="gap:.35rem" role="img" aria-label="Занятия за 14 дней">${wk.map(k=>{ const d=dm[k], m=d?Math.round(d[1]/60):0; return `<span title="${ruDate(k)}: ${m} мин" style="width:38px;text-align:center" class="small"><span style="display:block;height:38px;border-radius:9px;background:${d&&(d[3].length||m)?"var(--ok)":"var(--line)"};color:var(--card);line-height:38px;font-weight:600">${m||""}</span>${+k.slice(8)}</span>`; }).join("")}</div>
  ${waitCalls.length||R.coupons.some(x=>!x.used)?`<section class="mod"><h2>Ждёт вас</h2>${waitCalls.map(([k,v])=>`<div class="dict"><span style="flex:1"><b>Созвон, модуль ${k.slice(1)}</b><br><span class="soft">Мама отметила ${ruDate(v.d)}</span></span>${out.some(o=>o.to==="call:"+k)?'<span class="okt">Подтверждён</span>':`<button class="btn main" data-a="call" data-k="${k}">Подтвердить, +2 ${COIN_Z}</button>`}</div>`).join("")}${R.coupons.filter(x=>!x.used).map(x=>`<div class="dict"><span><b>Купон: ${esc(x.name)}</b><br><span class="soft">Куплен ${ruDate(x.d)}</span></span></div>`).join("")}</section>`:""}
  <section class="mod"><h2>Ошибки</h2>${ms.length?`<p class="soft">Чаще всего: ${Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,n])=>`${KIND[k]||"другое"} (${n})`).join(", ")}</p>${rows(["Задание","Ответ мамы","Правильно","Урок","Раз"],ms.map(m=>`<tr><td>${esc(m.q)}</td><td class="badt">${esc([...new Set(m.as)].slice(-3).join("; ")||"—")}</td><td><b>${esc(m.c)}</b></td><td>${m.l||""}</td><td>${m.n}</td></tr>`))}`:'<p class="soft">Ошибок пока нет.</p>'}
  ${R.hard.length?`<h3 style="margin:1.2rem 0 .6rem">Трудные слова</h3><div class="chips">${R.hard.map(h=>`<span class="chip">${esc(h[0])} <span class="soft small">${h[1]}</span></span>`).join("")}</div>`:""}</section>
  <section class="mod"><h2>Письмо</h2>${R.writ.length?R.writ.slice().reverse().map(w=>`<div class="card" style="margin-top:.8rem"><span class="small soft">${ruDate(w.d)}, ${lesName(w.l)}. ${esc((lessonById(w.l)||EXAMS[w.l].write&&{wr:EXAMS[w.l].write}).wr.free)}</span><p class="pre" lang="en">${esc(w.txt)}</p>${w.chk?.length?`<p class="small badt">Программа заметила: ${esc(w.chk.join("; "))}</p>`:""}${w.fb||out.some(o=>o.to==="w:"+w.id)?'<p class="okt">Комментарий отправлен</p>':`<textarea style="min-height:4.5rem" data-w="${w.id}" aria-label="Комментарий"></textarea><button class="btn" style="margin-top:.5rem" data-a="wfb" data-id="${w.id}">Ответить, +10 ${COIN_B}</button>`}</div>`).join(""):'<p class="soft">Текстов пока нет.</p>'}</section>
  <section class="mod"><h2>Говорение</h2><p class="soft">Записи приходят в Telegram. Отметьте те, что получили, даже если мама забыла нажать «Сделано».</p>${spk.map(([id,n,p])=>{ const v=(R.spk||{})[id], ok=v?.ok||out.some(o=>o.to==="sp:"+id); return `<div class="dict"><span style="flex:1"><b>${esc(n)}</b><br><span class="soft">${esc(p)}</span><br><span class="small ${v?"okt":"soft"}">${v?"Мама отметила: отправлено "+ruDate(v.d):"Мама ещё не отметила"}</span></span>${ok?'<span class="okt">Засчитано</span>':`<button class="btn" data-a="spk" data-id="${id}">Получила, +10 ${COIN_B}</button>`}</div>`; }).join("")||'<p class="soft">Пока нечего проверять.</p>'}</section>
  <section class="mod"><h2>Уроки и тесты</h2>${rows(["Урок","Пройден","С первого раза","Нажала «всё поняла»","Ощущение"],LESSONS.filter(l=>R.lessons[l.id]).map(l=>{ const p=R.lessons[l.id]; return `<tr><td>${l.id}. ${esc(l.ru)}</td><td>${p.skipped?`пропуск, ${ruDate(p.done)}`:p.done?ruDate(p.done):`шаг ${(p.step||0)+1} из 9`}</td><td>${p.all?`${p.ok} из ${p.all}`:"—"}</td><td>${esc((p.skip||[]).map(i=>["разминка","диалог","слова","звук","правило","практика","чтение","письмо"][i]).join(", ")||"—")}</td><td>${esc(p.mood||"—")}</td></tr>`; }))}${Object.keys(R.tests).length?rows(["Тест","Лучший, по разделам","Последний","Попыток"],Object.entries(R.tests).map(([k,t])=>`<tr><td>${examName(k)}</td><td><b>${t.best}%</b>${t.sec?`<br><span class="small soft">${t.sec.map(x=>x[0]+" "+x[1]+"%").join(", ")}</span>`:""}</td><td>${t.last}%, ${ruDate(t.d)}</td><td>${t.n}</td></tr>`)):""}</section>
  <section class="mod"><h2>Написать маме</h2><div class="stack" style="margin-top:.7rem"><textarea id="mt" style="min-height:5rem" aria-label="Сообщение" placeholder="Мама, ты умница!"></textarea><div class="row"><label class="f" style="width:9rem">Бубочки<input type="text" inputmode="numeric" id="mb" value="0"></label><label class="f" style="width:9rem">Жанеттки<input type="text" inputmode="numeric" id="mz" value="0"></label></div><button class="btn main" data-a="msg">Отправить сообщение</button></div></section>`;
}
async function send(item){
  item = { id:uid(), d:dayKey(), ...item };
  if (Cloud.conf()) { try { const f = await Cloud.getJSON("feedback.json") || { items:[] }; f.items = [...f.items, item].slice(-200); await Cloud.putJSON("feedback.json", f); out.push(item); keep(); draw(); toast("Отправлено. Мама увидит при следующем входе"); } catch(e){ toast("Не отправилось: "+esc(e.message),4500); } return; }
  const code = await pack({ items:[item] }), url = new URL("index.html", location.href.split(/[?#]/)[0]).href+"#fb="+code;
  const mark = () => { out.push(item); keep(); draw(); };
  if (navigator.share) { try { await navigator.share({ url, title:"Ответ Даяны" }); return mark(); } catch(e){ if (e.name==="AbortError") return; } }
  try { await navigator.clipboard.writeText(url); mark(); toast("Ссылка скопирована. Отправьте её маме, пусть откроет",4500); } catch(e){ prompt("Скопируйте ссылку и отправьте маме:", url); mark(); }
}
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
  if (a==="file") { $("#f").onchange = async x => { try { R = await unpack(await x.target.files[0].text()); msg=""; keep(); draw(); scrollTo(0,0); } catch(y){ toast("Файл не читается. Нужен файл отчёта из маминого кабинета."); } }; $("#f").click(); }
  if (a==="paste") { const s = prompt("Вставьте код или ссылку из сообщения:"); if (s) try { R = await unpack(s); msg=""; keep(); draw(); scrollTo(0,0); } catch(y){ toast("Код не читается. Скопируйте его целиком."); } }
  if (a==="reload") { b.disabled=true; b.textContent="Загружаю…"; await load(); draw(); scrollTo(0,0); }
  if (a==="cloud") { const conf={ owner:$("#co").value.trim(), repo:$("#cr").value.trim(), token:$("#ct").value.trim() }; if (!conf.owner||!conf.repo||!conf.token) return void ($("#cs").textContent="Заполните все три поля."); $("#cs").textContent="Проверяю…"; try { await Cloud.test(conf); Cloud.set(conf); await load(); draw(); scrollTo(0,0); } catch(x){ $("#cs").textContent=x.message; } }
  if (a==="uncloud") { Cloud.set(null); draw(); }
  if (a==="call") { b.disabled=true; await send({ to:"call:"+b.dataset.k, txt:"Созвон засчитан! Горжусь тобой, мама.", z:2 }); b.disabled=false; }
  if (a==="wfb") { const t=$(`[data-w="${b.dataset.id}"]`).value.trim(); if (!t) return toast("Напишите комментарий"); b.disabled=true; await send({ to:"w:"+b.dataset.id, txt:"О твоём тексте: "+t, b:10 }); b.disabled=false; }
  if (a==="msg") { const t=$("#mt").value.trim(), n=x=>Math.min(500,Math.max(0,parseInt($(x).value)||0)); if (!t&&!n("#mb")&&!n("#mz")) return toast("Напишите сообщение или добавьте подарок"); b.disabled=true; await send({ to:"msg", txt:t, b:n("#mb"), z:n("#mz") }); b.disabled=false; }
  if (a==="spk") { b.disabled=true; await send({ to:"sp:"+b.dataset.id, txt:"Мама, говорение получила и послушала. Засчитано! Ты умница.", b:10 }); b.disabled=false; }
});
gate();
