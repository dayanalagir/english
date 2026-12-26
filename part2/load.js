/* Собирает уроки продолжения в формат, который понимает сайт */
window.LV2 = { a2:{ t:"A2", mods:[11,12,13,14] }, b1:{ t:"B1", mods:[15,16,17,18] }, b2:{ t:"B2", mods:[19,20,21,22] } };
window.P2 = (id,lv,title,sub,ls) => window.COURSE.push({ id, lv, title, sub, lessons: ls.map(x=>{
  window.EXTRA[x.id] = { deep:[x.gr.deep] };
  const v = (window.RUT2||{})[x.id]; if (v) window.RTASK[v[0]] = x.ex.filter(e=>e[0]==="c").slice(0,4).map(e=>[e[1],e[2]]);
  return { id:x.id, lv, t:x.t, ru:x.ru, goal:x.goal, lead:x.lead, words:x.w.map(w=>[w[0],(window.IPA2||{})[w[0]]||"",w[1],w[2],w[3]]), phr:x.p, dlg:{ ttl:x.dlg.ttl, q:x.dlg.q, lines:x.dlg.l }, snd:x.snd, gr:x.gr, ex:x.ex, txt:x.txt, wr:x.wr, sp:x.sp, vid:v?[v]:[] }; }) });
