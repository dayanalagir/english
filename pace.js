/* Спокойный темп: три шага урока для закрепления, пауза посередине, план на оставшееся время */
const Pace = {
  mins: () => Math.floor(today().sec/60),
  left(){ return Math.max(0, S.mins - this.mins()); },

  /* ---------- Дополнительные шаги урока ---------- */
  fix(l,i){ const prev=LESSONS.filter(x=>x.id<l.id&&x.id>=l.id-4&&lesDone(x.id)).slice(-3); prev.forEach(x=>loadPack(More.pk(x)).catch(()=>{}));
    const its=()=>{ const seen=new Set(), key=x=>x.k+(x.q||x.ru||x.en||x.audio); return [...pick(More.mix(l),prev.length?10:14),...prev.flatMap(x=>pick(More.mix(x),2))].filter(x=>!seen.has(key(x))&&seen.add(key(x))); };
    page(`<div class="stack"><p class="kick">Закрепление</p><h1>Ещё раз, но по-другому</h1><p>Те же слова и правило в новых предложениях${prev.length?", а в конце немного из прошлых уроков":""}. Отвечайте не торопясь: время здесь не ограничено.</p><p class="soft">Если сомневаетесь, скажите фразу вслух. Ухо часто знает раньше головы.</p></div>`);
    foot("Начать",()=>quiz(its(),{ title:"Закрепление", reward:1, done:r=>More.sum(r,()=>stepDone(l,i,10)) })); },

  listen(l,i){ page(`<div class="stack"><p class="kick">Аудирование</p><h1>Только на слух</h1><p>Короткие задания без текста перед глазами. Каждую фразу можно включать сколько угодно раз, а кнопка «Медленно» действует на все.</p>${slowBtn()}</div>`,{ slow:slowAct });
    foot("Начать",()=>quiz([...More.hear(l,3),...Learn.gaps(l,l.txt.s.map(x=>({ t:x[0] })),2,"Аудирование"),...More.dict(l,3)],{ title:"На слух", done:()=>stepDone(l,i,10) })); },

  /* Сначала фразы по одной, потом сцена по ролям. Дальше только по кнопке, без отсчёта */
  aloud(l,i){ const L=l.dlg.lines.map(x=>({ t:x[1], ru:x[2], m:x[0]==="B" })); let n=0;
    const one=()=>{ const x=L[n]; page(`<div class="stack"><p class="kick">Вслух за диктором · ${n+1} из ${L.length}</p><p class="phr" lang="en">${tapWords(esc(x.t).replace(/&#39;/g,"'"))}</p><p class="soft">${esc(x.ru)}</p><div class="row">${sayBtn(x.t,x.m,"big")}${slowBtn()}</div><p>Послушайте, повторите вместе с диктором, потом ещё раз сами.</p></div>`,{ slow:slowAct });
      backFn=n?()=>{ stopAll(); n--; one(); }:null; say(x.t,{ m:x.m }); foot("Повторила, дальше",()=>{ stopAll(); if (++n<L.length) one(); else scene("A"); }); };
    const scene=me=>{ let run=0; const mine=x=>x.m===(me==="B");
      page(`<div class="stack"><p class="kick">Вслух за диктором</p><h1>А теперь сцена</h1><p>Диктор говорит за одного, вы за другого. Ваши реплики выделены. Сказали, нажмите кнопку, и сцена пойдёт дальше.</p><div class="chips"><button class="chip ${me==="A"?"on":""}" data-act="me" data-v="A">Я начинаю</button><button class="chip ${me==="B"?"on":""}" data-act="me" data-v="B">Я отвечаю</button>${slowBtn()}</div><div>${L.map(x=>`<div class="line">${sayBtn(x.t,x.m)}<p><span class="en" lang="en">${mine(x)?`<b>${esc(x.t)}</b>`:esc(x.t)}</span><br><span class="small soft">${esc(x.ru)}</span></p></div>`).join("")}</div><div class="card stack"><h3>Запишите сцену целиком</h3><p class="soft">По желанию. Запись остаётся у вас.</p><div id="rec"></div></div></div>`,{ slow:slowAct, me:b=>{ stopAll(); Rec.kill(); scene(b.dataset.v); } });
      backFn=()=>{ stopAll(); Rec.kill(); run=-1; n=L.length-1; one(); }; recorder($("#rec"),()=>{});
      const mark=j=>{ $$(".line").forEach((e,q)=>e.classList.toggle("on",q===j)); $$(".line")[j]?.scrollIntoView({ block:"center", behavior:"smooth" }); };
      const end=()=>{ stopAll(); foot("Дальше",()=>{ Rec.kill(); stepDone(l,i,10); },'<button class="btn wide" id="again">Сыграть ещё раз</button>'); $("#again").onclick=()=>play(0); };
      const play=async j=>{ const my=++run, box=$(".line"); for (;j<L.length;j++) { if (my!==run||!box.isConnected) return; mark(j); if (mine(L[j])) { const k=j+1; stopAll(); foot("Сказала, дальше",()=>play(k)); return; } noFoot(); await say(L[j].t,{ m:L[j].m }); await new Promise(r=>setTimeout(r,400)); } if (my===run&&box.isConnected) { mark(-1); end(); } };
      foot("Начать сцену",()=>play(0)); };
    one(); },

  /* ---------- Пауза посередине урока ---------- */
  half(l, next){ stopAll(); Care.sec=0; const m=this.mins(); page(`<div class="stack"><p class="kick">Половина урока позади</p><h1>Выдохните</h1><p>${m>2?`Вы занимаетесь уже ${m} ${plural(m,"минуту","минуты","минут")}. `:""}Самое новое пройдено. Впереди закрепление, текст, слух, письмо и разговор.</p><p>Можно налить чаю и продолжить, а можно оставить вторую половину на другой день. Всё сохранено.</p>${Care.note(Care.any(LOVE.brk))}</div>`);
    foot("Продолжить урок",next,"","care"); $("#foot>div").insertAdjacentHTML("beforeend",'<button class="skip" id="later">Продолжу в другой день</button>'); $("#later").onclick=()=>go("home"); },

  /* ---------- Чем заполнить оставшееся время ---------- */
  ideas(){ const act=(today().act||[]).join("|"), last=MYLES.filter(l=>lesDone(l.id)).at(-1), film=MYLES.filter(l=>lesDone(l.id)&&WATCH[l.id]&&!S.vid["w"+l.id]).at(-1), due=dueWords().length, day=new Date().getDate();
    const o=[due&&["Повторить слова",Math.min(8,Math.ceil(due/3)+1),'data-tab="review"'],
      last&&!act.includes("Практика к уроку")&&[`Ещё практика: урок ${last.id}`,8,`data-go="more" data-arg="${last.id}"`],
      film&&["Видео: "+WATCH[film.id].t,10,`data-go="watch" data-arg="${film.id}"`],
      !act.includes("зарядка")&&["Фонетическая зарядка",5,'data-go="labpron" data-arg="warm"'],
      !/разговор|интервью|пересказ/.test(act)&&(day%2?["Тема для разговора",8,'data-go="labtalk" data-arg="topic"']:["Пересказать историю",8,'data-go="labtalk" data-arg="retell"']),
      !act.includes("диктант")&&["Диктант",8,'data-go="labdict" data-arg="full"'],
      !act.includes("марафон")&&["Марафон, 30 заданий",15,'data-go="drill" data-arg="mix"'],
      !Object.entries(S.lab).some(([k,v])=>k.startsWith("r-")&&v.d===dayKey())&&["Подлинный текст",12,'data-go="lab" data-arg="read"']].filter(Boolean);
    const left=this.left(), out=[]; let sum=0; for (const x of o) { if (sum>=left||out.length>=5) break; out.push(x); sum+=x[1]; } return out; },
  menu(){ return `<div class="menu">${this.ideas().map(x=>`<button ${x[2]}>${esc(x[0])}<span class="nowrap">${x[1]} мин</span></button>`).join("")}</div>`; },
  card(){ const m=this.mins(), left=this.left(); if (!m) return ""; const has=MYLES.some(l=>lesDone(l.id));
    return `<section class="card"><h3>Сегодня: ${m} из ${S.mins} мин</h3><div class="bar" style="margin:.7rem 0"><b style="width:${Math.min(100,m/S.mins*100)}%"></b></div>${left?has?`<p class="soft" style="margin:0 0 .4rem">Осталось ${left} мин. Если есть силы, вот чем их занять:</p>${this.menu()}`:'<p class="soft" style="margin:0">Продолжайте урок в своём темпе.</p>':'<p class="soft" style="margin:0">Занятие выполнено целиком. Можно отдыхать.</p>'}</section>`; },
  after(){ const left=this.left(); return left>4?`<section class="card"><h3>До конца занятия ${left} мин</h3><p class="soft" style="margin:.3rem 0 .4rem">По желанию. Урок уже засчитан.</p>${this.menu()}</section>`:""; }
};
