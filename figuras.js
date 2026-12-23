// Boneco 3D: exibe as imagens prontas da pasta figuras (geradas por ferramentas/gerar.html).
(() => {
  // w, h: tamanho do quadro; n: quadros; col: colunas da folha; passo: ms por passada; pos: posições; g: imagem grande
  const FIGS = {
    agachamento: {"w":350,"h":500,"n":10,"col":4,"pos":2,"g":[984,1000]},
    agachamentoBarra: {"w":328,"h":500,"n":10,"col":4,"pos":2,"g":[898,1000]},
    agachamentoHalter: {"w":268,"h":500,"n":10,"col":5,"pos":2,"g":[737,1000]},
    avanco: {"w":289,"h":500,"n":10,"col":5,"pos":2,"g":[727,1000]},
    avancoHalter: {"w":289,"h":500,"n":10,"col":5,"pos":2,"g":[727,1000]},
    avancoSaco: {"w":305,"h":500,"n":10,"col":5,"pos":2,"g":[741,1000]},
    burpee: {"w":359,"h":500,"n":19,"col":6,"pos":3,"g":[362,1000]},
    burpeeSalto: {"w":408,"h":500,"n":19,"col":5,"pos":3,"g":[754,1000]},
    caminhada: {"w":301,"h":500,"n":16,"col":6,"passo":560,"g":[559,1000]},
    corrida: {"w":328,"h":500,"n":16,"col":5,"passo":340,"g":[701,1000]},
    desenvolvimento: {"w":217,"h":500,"n":10,"col":5,"pos":2,"g":[377,1000]},
    escalador: {"w":500,"h":330,"n":16,"col":4,"passo":340,"g":[1000,718]},
    farmers: {"w":301,"h":500,"n":16,"col":6,"passo":440,"g":[559,1000]},
    farmersHalter: {"w":301,"h":500,"n":16,"col":6,"passo":440,"g":[559,1000]},
    flexao: {"w":500,"h":295,"n":10,"col":3,"pos":2,"g":[1000,617]},
    joelhoAlto: {"w":315,"h":500,"n":16,"col":6,"passo":300,"g":[455,1000]},
    ponte: {"w":500,"h":270,"n":10,"col":3,"pos":2,"g":[1000,560]},
    prancha: {"w":500,"h":227,"n":10,"col":3,"pos":2,"g":[1000,454]},
    remadaBarra: {"w":474,"h":500,"n":10,"col":4,"pos":2,"g":[858,1000]},
    remadaHalter: {"w":395,"h":500,"n":10,"col":4,"pos":2,"g":[730,1000]},
    remo: {"w":500,"h":383,"n":10,"col":3,"pos":2,"g":[1000,756]},
    ski: {"w":375,"h":500,"n":10,"col":4,"pos":2,"g":[749,1000]},
    sledPull: {"w":500,"h":456,"n":10,"col":4,"pos":2,"g":[1000,906]},
    sledPush: {"w":500,"h":384,"n":16,"col":4,"passo":460,"g":[1000,813]},
    swingHalter: {"w":377,"h":500,"n":10,"col":4,"pos":2,"g":[649,1000]},
    swingKettlebell: {"w":389,"h":500,"n":10,"col":4,"pos":2,"g":[671,1000]},
    terra: {"w":315,"h":500,"n":10,"col":4,"pos":2,"g":[641,1000]},
    terraHalter: {"w":290,"h":500,"n":10,"col":5,"pos":2,"g":[473,1000]},
    thrusterHalter: {"w":231,"h":500,"n":10,"col":5,"pos":2,"g":[377,1000]},
    wallBall: {"w":361,"h":500,"n":19,"col":6,"pos":3,"g":[655,1000]},
  };
  const url = n => (window.FIG_DADOS && FIG_DADOS[n]) || `figuras/${n}.webp`;
  const folhas = {};
  const folha = nome => folhas[nome] || (folhas[nome] = (() => { const i = new Image(); i.decoding = 'async'; i.src = url(nome); i.onerror = () => { delete folhas[nome]; }; return i; })());
  const quadroDe = (F, p) => F.passo ? Math.round(p * F.n / 2) : p * 9; // quadro que mostra a posição p

  // Imagem parada de um quadro
  const parada = (nome, k) => { const F = FIGS[nome], l = Math.ceil(F.n / F.col);
    return `<svg class="figura" viewBox="0 0 ${F.w} ${F.h}" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><svg width="${F.w}" height="${F.h}"><image href="${url(nome)}" x="${-(k % F.col) * F.w}" y="${-Math.floor(k / F.col) * F.h}" width="${F.col * F.w}" height="${l * F.h}"/></svg></svg>`; };
  window.desenhoPoses = nome => { const F = FIGS[nome]; return [...Array(F.passo ? 2 : F.pos)].map((_, i) => parada(nome, quadroDe(F, i))); };
  window.desenhoCapa = nome => parada(nome, FIGS[nome].passo ? 6 : FIGS[nome].n - 1);
  window.figuraGrande = nome => ({ url: url(nome + '-g'), w: FIGS[nome].g[0], h: FIGS[nome].g[1] });
  window.carregarFiguras = nomes => nomes.forEach(folha);

  const RITMO = 900; // ms por trecho nos movimentos de ida e volta
  function instante(F, ms) {
    if (F.passo) { const f = ms / (2 * F.passo) % 1; return { k: Math.floor(f * F.n), pose: f < .25 || f >= .75 ? 0 : 1 }; }
    const T = F.pos - 1, n = Math.floor(ms / RITMO) % (2 * T), fr = ms % RITMO / RITMO, de = n < T ? n : 2 * T - n, para = n < T ? n + 1 : 2 * T - n - 1;
    const f = Math.min(1, Math.max(0, (fr - .12) / .76)), e = (1 - Math.cos(Math.PI * f)) / 2;
    return { k: Math.round((de + (para - de) * e) * 9), pose: e < .5 ? de : para };
  }
  // Mostra no elemento o quadro do instante ms e devolve o número da posição
  window.pintarFigura = (el, nome, ms) => {
    const F = FIGS[nome], img = folha(nome), m = ms == null ? { k: F.passo ? 6 : F.n - 1, pose: (F.pos || 2) - 1 } : instante(F, ms);
    let c = el.firstElementChild;
    if (!c || c.dataset.nome !== nome) { el.innerHTML = `<canvas class="figura" data-nome="${nome}" width="${F.w}" height="${F.h}"></canvas>`; c = el.firstElementChild; }
    if (img.complete && img.naturalWidth && c.dataset.k !== String(m.k)) {
      const g = c.getContext('2d'); g.clearRect(0, 0, F.w, F.h);
      g.drawImage(img, m.k % F.col * F.w, Math.floor(m.k / F.col) * F.h, F.w, F.h, 0, 0, F.w, F.h); c.dataset.k = m.k;
    }
    return m.pose;
  };
})();
