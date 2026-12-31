/* Чтобы сайт открывался и без интернета. Меняете файлы на GitHub — обновится само при следующем входе. */
const C = "english-v19", WAIT = 6000;
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("english-") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), nav = e.request.mode === "navigate";
  if (e.request.method !== "GET" || u.origin !== location.origin || /\/video\//.test(u.pathname)) return;
  const keep = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(C).then(x => x.put(e.request, c)).catch(() => {})); } return r; };
  /* Файлы разных версий не смешиваем: ищем точный адрес, без учёта ?… только сама страница */
  const old = () => caches.match(e.request, { ignoreSearch: nav });
  if (/\/(audio|fonts|icons|pals|pics|room|deco)\//.test(u.pathname)) return e.respondWith(old().then(r => r || fetch(e.request).then(keep)));
  /* Сначала сеть, но если она молчит шесть секунд, открываем сохранённое */
  const net = fetch(e.request).then(keep);
  const slow = new Promise(ok => setTimeout(ok, WAIT)).then(old).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(() => old().then(r => r || net)));
});
