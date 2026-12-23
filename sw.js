// Uso sem internet: busca a versão nova quando há rede e usa a cópia salva quando não há.
const CACHE = 'treinos-v6', FIG = 'figuras-1'; // mude FIG quando gerar as figuras de novo
const ARQUIVOS = ['./', 'index.html', 'estilo.css', 'letras.js', 'figuras.js', 'dados.js', 'equipamentos.js', 'plano.js', 'app.js', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png'];
const NOMES = ['agachamento', 'agachamentoBarra', 'agachamentoHalter', 'avanco', 'avancoHalter', 'avancoSaco', 'burpee', 'burpeeSalto', 'caminhada', 'corrida', 'desenvolvimento', 'escalador', 'farmers', 'farmersHalter', 'flexao', 'joelhoAlto', 'ponte', 'prancha', 'remadaBarra', 'remadaHalter', 'remo', 'ski', 'sledPull', 'sledPush', 'swingHalter', 'swingKettlebell', 'terra', 'terraHalter', 'thrusterHalter', 'wallBall'];
const FIGURAS = NOMES.flatMap(n => [`figuras/${n}.webp`, `figuras/${n}-g.webp`]);

async function baixarFiguras() { // uma falha aqui não impede o app de instalar; a imagem é salva no primeiro uso
  const c = await caches.open(FIG);
  await Promise.allSettled(FIGURAS.map(async f => { if (!(await c.match(f))) await c.add(f); }));
}
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(baixarFiguras).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => /^(treinos|figuras)-/.test(k) && k !== CACHE && k !== FIG).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/figuras\/[^/]+\.webp$/.test(u.pathname)) { // figuras não mudam: cópia salva primeiro
    e.respondWith((async () => {
      const c = await caches.open(FIG), s = await c.match(e.request, { ignoreSearch: true });
      if (s) return s;
      try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (err) { return Response.error(); }
    })());
    return;
  }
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
