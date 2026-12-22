// Uso sem internet: busca a versão nova quando há rede e usa a cópia salva quando não há.
const CACHE = 'treinos-v2';
const ARQUIVOS = ['./', 'index.html', 'estilo.css', 'figuras.js', 'dados.js', 'app.js', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('treinos-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const salvo = () => cache.match(e.request, { ignoreSearch: true });
    const rede = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    rede.catch(() => {});
    // Com sinal fraco, não espera mais de 3 segundos se já houver cópia
    const limite = new Promise(ok => setTimeout(ok, 3000));
    try { return (await Promise.race([rede, limite])) || (await salvo()) || (await rede); }
    catch (err) { return (await salvo()) || Response.error(); }
  })());
});
