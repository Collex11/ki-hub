/* Damit KI-Hub auf dem Handy wie eine App startet: Ohne Verbindung zum PC kommt eine eigene Seite statt der Fehlermeldung
   des Browsers. Chats, Bilder und Dateien werden hier nicht abgelegt, sie bleiben auf dem PC. */
const LAGER = 'ki-hub-__VERSION__', OHNE_NETZ = '/handy/start.html?ohne-netz';
const FEST = [OHNE_NETZ, '/handy/symbol-192.png', '/schrift/Inter.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(FEST.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(n => Promise.all(n.filter(x => x !== LAGER).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate' && u.pathname === '/') e.respondWith(oeffnen(e.request));
  else if (FEST.includes(u.pathname)) e.respondWith(caches.match(u.pathname).then(r => r || fetch(e.request)));
});
async function oeffnen(anfrage) {
  try {
    const r = await Promise.race([fetch(anfrage), new Promise((_, weg) => setTimeout(weg, 9000))]);
    if (r.status < 500) return r;  // 502 heißt: der PC ist da, aber KI-Hub läuft gerade nicht
  } catch { /* kein Netz, oder der PC schläft */ }
  return (await caches.match(OHNE_NETZ)) || Response.error();
}
