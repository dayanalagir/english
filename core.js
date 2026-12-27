/* Общие функции для страницы ученицы и страницы Даяны */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LESSONS = window.COURSE.flatMap(m => m.lessons.map(l => (l.mod = m.id, l)));
const lessonById = id => LESSONS.find(l => l.id === +id);
const dayKey = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const addDays = (n, from=new Date()) => { const d = new Date(from); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return dayKey(d); };
const ruDate = k => { const [y,m,d] = k.slice(0,10).split("-"); return `${+d} ${["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"][m-1]}`; };
const lesName = id => { if (id==="lab") return "Мастерская"; const l = lessonById(id); return l ? `Урок ${l.id}` : examName(String(id)); };
const plural = (n, a, b, c) => { const x = Math.abs(n)%100, y = x%10; return x>10&&x<20 ? c : y===1 ? a : y>1&&y<5 ? b : c; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);
/* Шаги урока: в первой части двенадцать, в продолжении (уроки 31–66) четырнадцать */
const STEPS1 = ["Разминка","Диалог","Слова","Звук","Правило","Практика","Закрепление","Чтение","Аудирование","Вслух за диктором","Письмо","Говорение"];
const STEPS2 = ["Разминка","Диалог","Слова","Выражения","Звук","Правило","Практика: выбор и порядок","Практика: перевод и ошибки","Закрепление","Чтение","Аудирование","Вслух за диктором","Письмо","Говорение"];
/* Декабрь 2026: шагов стало больше, занятие длиннее. Старый прогресс переводим на новые номера шагов */
const STEP_MOVE = [[0,1,2,3,4,5,7,10,11,12],[0,1,2,3,4,5,6,7,9,10,12,13,14]];
function up(o){ if (!o || !o.lessons || (o.sv||0)>=2) return o; for (const [id,p] of Object.entries(o.lessons)) { const m=STEP_MOVE[+id>30?1:0]; if (p.step) p.step=m[p.step]??p.step; if (p.skip) p.skip=p.skip.map(i=>m[i]??i); } if (o.mins<60) o.mins=60; o.sv=2; return o; }
const stepsOf = l => (l.id??l)>30 ? STEPS2 : STEPS1;
const modById = id => window.COURSE.find(m => m.id===+id);
const LEVEL_TEST = { 4:"mid", 10:"final", 14:"a2", 18:"b1", 22:"b2" };
const examName = k => window.EXAMS[k] ? "Тест: "+window.EXAMS[k].name : `Тест модуля ${k.slice(1)}`;

const ICON = {
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  stop:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9" rx="2" fill="currentColor"/><path d="M8.5 10V8a3.5 3.5 0 017 0v2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5A2.5 2.5 0 017.500 3H19v15H7.500A2.500 2.500 0 005 20.500z M5 20.500A2.500 2.500 0 007.500 21H19v-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  lesson:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18l6-9 4 5 3-4 5 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  repeat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11a7 7 0 0112-4l2 2M19 13a7 7 0 01-12 4l-2-2M19 4.500V9h-4.500M5 19.500V15h4.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5.500v-5.500h-5V20H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
};
/* Бубочка — золотая бусина-пуговка, жанеттка — камея с буквой Ж */
const COIN_B = '<svg class="coin" viewBox="0 0 32 32" role="img" aria-label="бубочки"><circle cx="16" cy="16" r="14" fill="#E3A92B"/><circle cx="16" cy="16" r="10.500" fill="#F6CD62"/><g fill="#9A6A0C"><circle cx="12.800" cy="12.800" r="1.700"/><circle cx="19.200" cy="12.800" r="1.700"/><circle cx="12.800" cy="19.200" r="1.700"/><circle cx="19.200" cy="19.200" r="1.700"/></g></svg>';
const COIN_Z = '<svg class="coin" viewBox="0 0 32 32" role="img" aria-label="жанеттки"><ellipse cx="16" cy="16" rx="12.500" ry="15" fill="#E3A92B"/><ellipse cx="16" cy="16" rx="10" ry="12.500" fill="#7A1F4B"/><path d="M16 9v14M10.500 9.500c0 4 2 6.500 5.500 6.500s5.500-2.500 5.500-6.500M10.500 22.500c0-4 2-6.500 5.500-6.500s5.500 2.500 5.500 6.500" fill="none" stroke="#FBE3EE" stroke-width="2" stroke-linecap="round"/></svg>';
const nB = n => `${n} ${plural(n,"бубочка","бубочки","бубочек")}`;
const nZ = n => `${n} ${plural(n,"жанеттка","жанеттки","жанетток")}`;

/* ---------- Упаковка отчёта в короткий код ---------- */
const b64u = u8 => { let s=""; for (let i=0;i<u8.length;i+=8192) s += String.fromCharCode(...u8.subarray(i,i+8192)); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); };
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")), c => c.charCodeAt(0));
async function pack(obj){
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if (!window.CompressionStream) return "P" + b64u(raw);
  const st = new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"));
  return "Z" + b64u(new Uint8Array(await new Response(st).arrayBuffer()));
}
async function unpack(code){
  code = code.trim(); const i = code.search(/#(r|fb)=/); if (i>=0) code = code.slice(code.indexOf("=",i)+1);
  code = code.replace(/\s+/g,"");
  const u8 = unb64u(code.slice(1));
  if (code[0]==="P") return JSON.parse(new TextDecoder().decode(u8));
  if (code[0]!=="Z") throw new Error("bad code");
  const st = new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate"));
  return JSON.parse(await new Response(st).text());
}

/* ---------- Хранилище GitHub (закрытый репозиторий) ---------- */
const Cloud = {
  conf(){ try { return JSON.parse(localStorage.getItem("zh-cloud")||"null"); } catch(e){ return null; } },
  set(c){ c ? localStorage.setItem("zh-cloud", JSON.stringify(c)) : localStorage.removeItem("zh-cloud"); },
  req(path, opt={}, accept="application/vnd.github+json"){
    const c = opt.conf || this.conf(); if (!c) return Promise.reject(new Error("нет настроек"));
    return fetch(`https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}${path}`, {
      method: opt.method||"GET", body: opt.body, cache:"no-store",
      headers:{ Accept:accept, Authorization:"Bearer "+c.token, "X-GitHub-Api-Version":"2022-11-28" }
    });
  },
  async test(conf){ const r = await this.req("", {conf}); if (!r.ok) throw new Error(r.status===401 ? "Ключ не подошёл" : r.status===404 ? "Репозиторий не найден или ключ не имеет к нему доступа" : "Ошибка "+r.status);
    const j = await r.json(); if (!j.private) throw new Error("Репозиторий открытый. Сделайте его закрытым (Private), иначе ошибки и письма увидят все."); return true; },
  async getJSON(name){ const r = await this.req("/contents/"+name, {}, "application/vnd.github.raw+json"); if (r.status===404) return null; if (!r.ok) throw new Error("Ошибка "+r.status); return r.json(); },
  async sha(name){ const r = await this.req("/contents/"+name, {}, "application/vnd.github.object+json"); if (r.status===404) return undefined; if (!r.ok) throw new Error("Ошибка "+r.status); return (await r.json()).sha; },
  async put(name, u8, again=true){
    let s=""; for (let i=0;i<u8.length;i+=8192) s += String.fromCharCode(...u8.subarray(i,i+8192));
    const sha = await this.sha(name);
    const r = await this.req("/contents/"+name, { method:"PUT", body: JSON.stringify({ message:"update "+name, content:btoa(s), sha }) });
    if (r.status===409 && again) return this.put(name, u8, false);
    if (!r.ok) throw new Error("Ошибка "+r.status);
  },
  putJSON(name, o){ return this.put(name, new TextEncoder().encode(JSON.stringify(o))); }
};

function toast(html, ms=2600){
  let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id="toast"; t.setAttribute("role","status"); document.body.append(t); }
  t.innerHTML = html; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(()=>t.classList.remove("on"), ms);
}
