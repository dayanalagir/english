/* Чтобы сайт открывался и без интернета. Меняете файлы на GitHub — обновится само при следующем входе. */
const C = "english-v16";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("english-") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || /\/video\//.test(u.pathname)) return;
  const keep = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(C).then(x => x.put(e.request, c))); } return r; };
  if (/\/(audio|fonts|icons|pals|pics|room)\//.test(u.pathname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(keep)));
  else e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
