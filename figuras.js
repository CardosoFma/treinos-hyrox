// Desenha as imagens dos exercícios em SVG.
// Cada pose informa quadril, inclinação do tronco, pés e mãos; joelhos e cotovelos são calculados.
// Área de 200 x 200, chão em y = 180, atleta virado para a direita.
(function () {
  const COXA = 36, TRONCO = 46, BRACO = 26;
  const rad = g => g * Math.PI / 180;

  function junta(a, b, l, lado) {
    b = [b[0], b[1]];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    let d = Math.hypot(dx, dy) || 0.01;
    const max = 2 * l - 0.2;
    if (d > max) { b = [a[0] + dx * max / d, a[1] + dy * max / d]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = max; }
    const h = Math.sqrt(l * l - d * d / 4) * lado;
    return { meio: [(a[0] + b[0]) / 2 + dy / d * h, (a[1] + b[1]) / 2 - dx / d * h], fim: b };
  }

  const pts = l => l.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
  const linha = (l, w, cls) => `<polyline class="${cls}" points="${pts(l)}" stroke-width="${w}"/>`;

  function perna(quadril, pe, cls) {
    const j = junta(quadril, pe, COXA, 1);
    const a = rad(pe[2] || 0); // terceiro valor: ângulo do pé
    const ponta = [j.fim[0] + 12 * Math.cos(a), j.fim[1] + 12 * Math.sin(a)];
    return linha([quadril, j.meio, j.fim, ponta], 9, cls);
  }
  function braco(ombro, mao, cls) {
    const j = junta(ombro, mao, BRACO, -1);
    return linha([ombro, j.meio, j.fim], 7, cls);
  }

  // Equipamentos (classe "eq" = cor de destaque)
  const E = {
    barra: (p, r = 17) => `<circle class="eq-l" cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke-width="6"/><circle class="eq" cx="${p[0]}" cy="${p[1]}" r="4"/>`,
    halter: (p, g = 0) => `<g transform="rotate(${g} ${p[0]} ${p[1]})"><path class="eq-l" d="M${p[0] - 10} ${p[1]}h20" stroke-width="4"/><rect class="eq" x="${p[0] - 16}" y="${p[1] - 8}" width="9" height="16" rx="2"/><rect class="eq" x="${p[0] + 7}" y="${p[1] - 8}" width="9" height="16" rx="2"/></g>`,
    ski: m => `<path class="eq-l" d="M165 180V16M145 178H188M150 20H172" stroke-width="7"/><path class="eq-f" d="M158 22L${m[0]} ${m[1]}"/>`,
    trenoPush: () => `<path class="eq-l" d="M136 172V92M176 172V92M122 175H192" stroke-width="7"/><rect class="eq" x="142" y="146" width="28" height="24" rx="2"/>`,
    trenoPull: m => `<path class="eq-l" d="M148 175H196M154 172V128M190 172V128" stroke-width="6"/><rect class="eq" x="160" y="150" width="24" height="20" rx="2"/><path class="eq-f" d="M152 164L${m[0]} ${m[1]}"/>`,
    remo: m => `<path class="eq-l" d="M14 158H176M22 158V178M168 158V178" stroke-width="6"/><circle class="eq" cx="170" cy="134" r="20"/><path class="eq-f" d="M160 124L${m[0]} ${m[1]}"/>`,
    kettlebell: m => `<circle class="eq" cx="${m[0]}" cy="${m[1] + 17}" r="11"/><path class="eq-l" d="M${m[0] - 7} ${m[1] + 10}Q${m[0]} ${m[1] - 9} ${m[0] + 7} ${m[1] + 10}" stroke-width="4"/>`,
    saco: o => `<ellipse class="eq" cx="${o[0] - 6}" cy="${o[1] + 3}" rx="19" ry="10"/>`,
    bola: p => `<circle class="eq" cx="${p[0]}" cy="${p[1]}" r="14"/>`,
    parede: () => `<path class="eq-l" d="M190 4V180" stroke-width="6"/><path class="eq-l" d="M182 8V34" stroke-width="5"/>`
  };

  function desenhar(p) {
    const t = rad(p.t), q = p.q;
    const ombro = [q[0] + TRONCO * Math.sin(t), q[1] - TRONCO * Math.cos(t)];
    const tc = rad(p.t + (p.cabeca || 0));
    const cab = [ombro[0] + 20 * Math.sin(tc), ombro[1] - 20 * Math.cos(tc)];
    const tras = p.atras ? p.atras(ombro) : '', frente = p.frente ? p.frente(ombro) : '';
    return `<svg viewBox="0 0 200 200" aria-hidden="true">
      <path class="chao" d="M6 184H194"/>${tras}
      ${braco(ombro, p.m2, 'tras')}${perna(q, p.p2, 'tras')}
      ${perna(q, p.p1, 'corpo')}${linha([q, ombro], 15, 'corpo')}
      <circle class="cab" cx="${cab[0].toFixed(1)}" cy="${cab[1].toFixed(1)}" r="11"/>
      ${frente}${braco(ombro, p.m1, 'corpo')}</svg>`;
  }

  const kb2 = () => E.kettlebell([99, 115]);
  const chaoBurpee = { q: [88, 169], t: 90, p1: [18, 174, 60], p2: [20, 174, 60], m1: [128, 177], m2: [130, 177] };
  const agachaBurpee = { q: [76, 146], t: 65, cabeca: -15, p1: [80, 178], p2: [74, 178], m1: [124, 176], m2: [128, 176] };

  const POSES = {
    agachamentoBarra: [
      { q: [95, 108], t: 4, p1: [95, 178], p2: [91, 178], m1: [104, 64], m2: [106, 64], atras: o => E.barra([o[0] - 7, o[1] - 3]) },
      { q: [70, 146], t: 30, cabeca: -20, p1: [86, 178], p2: [82, 178], m1: [99, 108], m2: [101, 108], atras: o => E.barra([o[0] - 7, o[1] - 3]) }
    ],
    terra: [
      { q: [72, 132], t: 58, cabeca: -15, p1: [92, 178], p2: [88, 178], m1: [106, 157], m2: [108, 157], atras: () => E.barra([107, 160]) },
      { q: [95, 108], t: 0, p1: [95, 178], p2: [91, 178], m1: [101, 112], m2: [103, 112], atras: () => E.barra([104, 114]) }
    ],
    remadaBarra: [
      { q: [74, 118], t: 62, cabeca: -15, p1: [90, 178], p2: [86, 178], m1: [112, 146], m2: [114, 146], atras: () => E.barra([113, 148]) },
      { q: [74, 118], t: 62, cabeca: -15, p1: [90, 178], p2: [86, 178], m1: [98, 118], m2: [100, 118], atras: () => E.barra([99, 120]) }
    ],
    thrusterHalter: [
      { q: [72, 146], t: 18, cabeca: -10, p1: [88, 178], p2: [84, 178], m1: [104, 98], m2: [106, 98], frente: () => E.halter([107, 97]) },
      { q: [92, 108], t: 0, p1: [92, 178], p2: [88, 178], m1: [106, 14], m2: [108, 14], frente: () => E.halter([107, 13]) }
    ],
    farmersHalter: [
      { q: [95, 110], t: 2, p1: [116, 177], p2: [72, 172, 30], m1: [97, 115], m2: [101, 114], frente: () => E.halter([98, 118]) },
      { q: [95, 110], t: 2, p1: [72, 172, 30], p2: [116, 177], m1: [97, 115], m2: [101, 114], frente: () => E.halter([98, 118]) }
    ],
    avancoHalter: [
      { q: [95, 108], t: 0, p1: [97, 178], p2: [91, 178], m1: [97, 112], m2: [100, 111], frente: () => E.halter([97, 116]) },
      { q: [92, 136], t: 2, p1: [124, 178], p2: [48, 170, 60], m1: [94, 141], m2: [98, 140], frente: () => E.halter([94, 145]) }
    ],
    swingHalter: [
      { q: [70, 120], t: 58, cabeca: -15, p1: [86, 178], p2: [82, 178], m1: [84, 130], m2: [86, 130], frente: () => E.halter([76, 140], 125) },
      { q: [92, 108], t: 0, p1: [92, 178], p2: [88, 178], m1: [142, 66], m2: [142, 64], frente: () => E.halter([156, 64]) }
    ],
    corrida: [
      { q: [95, 105], t: 10, p1: [126, 146, 10], p2: [62, 160, 50], m1: [82, 92], m2: [128, 74] },
      { q: [95, 107], t: 10, p1: [74, 172, 40], p2: [116, 166, -10], m1: [126, 76], m2: [80, 92] }
    ],
    ski: [
      { q: [84, 108], t: 6, p1: [84, 178], p2: [80, 178], m1: [112, 26], m2: [116, 26], atras: () => E.ski([114, 26]) },
      { q: [72, 121], t: 52, cabeca: -10, p1: [88, 178], p2: [84, 178], m1: [90, 128], m2: [94, 128], atras: () => E.ski([92, 128]) }
    ],
    sledPush: [
      { q: [62, 122], t: 60, p1: [72, 178], p2: [18, 172, 35], m1: [136, 112], m2: [136, 106], atras: E.trenoPush },
      { q: [62, 122], t: 60, p1: [18, 172, 35], p2: [72, 178], m1: [136, 112], m2: [136, 106], atras: E.trenoPush }
    ],
    sledPull: [
      { q: [62, 124], t: 28, cabeca: -15, p1: [80, 178], p2: [54, 178], m1: [130, 104], m2: [120, 106], atras: () => E.trenoPull([124, 105]) },
      { q: [56, 124], t: -14, cabeca: 15, p1: [80, 178], p2: [54, 178], m1: [68, 108], m2: [88, 104], atras: () => E.trenoPull([70, 108]) }
    ],
    burpeeSalto: [
      chaoBurpee, agachaBurpee,
      { q: [98, 96], t: 28, p1: [70, 144, 40], p2: [80, 150, 40], m1: [156, 34], m2: [150, 28], atras: () => '<path class="eq-f" d="M112 150Q150 122 176 166M164 160L177 168L182 153"/>' }
    ],
    burpee: [
      chaoBurpee, agachaBurpee,
      { q: [98, 98], t: 0, p1: [94, 164, 60], p2: [90, 164, 60], m1: [120, 10], m2: [126, 14] }
    ],
    remo: [
      { q: [74, 142], t: 24, p1: [128, 152, -50], p2: [130, 152, -50], m1: [140, 120], m2: [140, 118], atras: () => E.remo([140, 119]) },
      { q: [58, 142], t: -20, cabeca: 12, p1: [128, 152, -50], p2: [130, 152, -50], m1: [66, 120], m2: [68, 118], atras: () => E.remo([67, 119]) }
    ],
    farmers: [
      { q: [95, 110], t: 2, p1: [116, 177], p2: [72, 172, 30], m1: [97, 115], m2: [101, 114], frente: kb2 },
      { q: [95, 110], t: 2, p1: [72, 172, 30], p2: [116, 177], m1: [97, 115], m2: [101, 114], frente: kb2 }
    ],
    avancoSaco: [
      { q: [95, 108], t: 2, p1: [97, 178], p2: [91, 178], m1: [113, 55], m2: [115, 55], frente: E.saco },
      { q: [92, 136], t: 2, p1: [124, 178], p2: [48, 170, 60], m1: [110, 83], m2: [112, 83], frente: E.saco }
    ],
    avanco: [
      { q: [95, 108], t: 0, p1: [97, 178], p2: [91, 178], m1: [97, 112], m2: [100, 111] },
      { q: [92, 136], t: 2, p1: [124, 178], p2: [48, 170, 60], m1: [100, 134], m2: [104, 132] }
    ],
    wallBall: [
      { q: [68, 146], t: 26, cabeca: -15, p1: [84, 178], p2: [80, 178], m1: [110, 112], m2: [112, 110], atras: E.parede, frente: () => E.bola([118, 104]) },
      { q: [88, 107], t: 4, p1: [86, 178], p2: [82, 178], m1: [116, 22], m2: [120, 24], atras: E.parede, frente: () => E.bola([150, 24]) }
    ],
    agachamento: [
      { q: [95, 108], t: 0, p1: [95, 178], p2: [91, 178], m1: [97, 112], m2: [100, 111] },
      { q: [70, 146], t: 32, cabeca: -20, p1: [86, 178], p2: [82, 178], m1: [144, 104], m2: [144, 101] }
    ],
    joelhoAlto: [
      { q: [95, 107], t: 3, p1: [114, 138, 10], p2: [93, 178], m1: [84, 92], m2: [128, 72] },
      { q: [95, 107], t: 3, p1: [93, 178], p2: [114, 138, 10], m1: [128, 72], m2: [84, 92] }
    ],
    escalador: [
      { q: [94, 136], t: 78, cabeca: -10, p1: [100, 170, 40], p2: [32, 168, 60], m1: [140, 177], m2: [144, 177] },
      { q: [94, 136], t: 78, cabeca: -10, p1: [32, 168, 60], p2: [100, 170, 40], m1: [140, 177], m2: [144, 177] }
    ],
    caminhada: [
      { q: [95, 110], t: 0, p1: [116, 177], p2: [72, 172, 30], m1: [80, 106], m2: [116, 104] },
      { q: [95, 110], t: 0, p1: [72, 172, 30], p2: [116, 177], m1: [116, 104], m2: [80, 106] }
    ]
  };

  window.desenhoPoses = nome => (POSES[nome] || []).map(desenhar);

  // ---------- Movimento: posições intermediárias entre duas poses ----------
  const NUM = /-?\d+(?:\.\d+)?/g;
  const ombroDe = p => [p.q[0] + TRONCO * Math.sin(rad(p.t)), p.q[1] - TRONCO * Math.cos(rad(p.t))];
  // Interpola os números do desenho do equipamento
  function misturar(a, b, k) {
    const na = a.match(NUM) || [], nb = b.match(NUM) || [];
    if (na.length !== nb.length) return k < 0.5 ? a : b;
    let i = 0;
    return a.replace(NUM, n => (+n + (nb[i++] - n) * k).toFixed(1));
  }
  function entre(a, b, k) {
    const v = (x, y) => x + (y - x) * k;
    const mao = (x, y) => [v(x[0], y[0]), v(x[1], y[1])];
    const pe = (x, y) => { // o pé que avança sai do chão
      const sobe = y[0] - x[0] > 15 ? 12 * Math.sin(Math.PI * k) : 0;
      return [v(x[0], y[0]), v(x[1], y[1]) - sobe, v(x[2] || 0, y[2] || 0)];
    };
    const eq = c => a[c] || b[c] ? () => misturar(a[c] ? a[c](ombroDe(a)) : '', b[c] ? b[c](ombroDe(b)) : '', k) : null;
    return {
      q: mao(a.q, b.q), t: v(a.t, b.t), cabeca: v(a.cabeca || 0, b.cabeca || 0),
      p1: pe(a.p1, b.p1), p2: pe(a.p2, b.p2), m1: mao(a.m1, b.m1), m2: mao(a.m2, b.m2),
      atras: eq('atras'), frente: eq('frente')
    };
  }
  // Duração, em ms, de cada trecho do movimento
  const RITMO = { corrida: 330, joelhoAlto: 300, escalador: 340, caminhada: 560, farmers: 440, farmersHalter: 440, sledPush: 440 };

  // Devolve o desenho no instante ms e o número da pose mais próxima
  window.desenhoMovimento = (nome, ms) => {
    const P = POSES[nome], dur = RITMO[nome] || 850, trechos = 2 * (P.length - 1);
    const n = Math.floor(ms / dur) % trechos, fr = ms % dur / dur;
    const pos = i => i < P.length ? i : trechos - i;
    const de = pos(n), para = pos((n + 1) % trechos);
    const f = RITMO[nome] ? fr : Math.min(1, Math.max(0, (fr - 0.12) / 0.76)); // pequena pausa em cada posição
    const k = (1 - Math.cos(Math.PI * f)) / 2;
    return { svg: desenhar(entre(P[de], P[para], k)), pose: k < 0.5 ? de : para };
  };
})();
