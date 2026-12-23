// Alfabeto próprio do app, desenhado em traços. Altura das maiúsculas = 100.
// O peso do traço é um parâmetro, então letras e números podem engrossar ao vivo.
(function () {
  const f = n => +n.toFixed(1);
  // Linha com cantos arredondados: cada ponto é [x, y, raio?]
  function traco(pts, ox, fechado) {
    const n = pts.length, lado = (p, q, r) => {
      const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = Math.min(r, q[2] ? d / 2 : d);
      return [p[0] + (q[0] - p[0]) * m / d, p[1] + (q[1] - p[1]) * m / d];
    };
    const P = p => f(p[0] + ox) + ' ' + f(p[1]);
    let s = '';
    pts.forEach((p, i) => {
      const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
      const redondo = p[2] && (fechado || i > 0 && i < n - 1);
      if (redondo) s += (s ? 'L' : 'M') + P(lado(p, a, p[2])) + 'Q' + P(p) + ' ' + P(lado(p, b, p[2]));
      else s += (s ? 'L' : 'M') + P(p);
    });
    return s + (fechado ? 'Z' : '');
  }

  // Cada letra devolve { W: largura, l: linhas abertas, c: formas fechadas }
  function forma(ch, w) {
    const a = w / 2, T = a, B = 100 - a, L = a;
    const r = Math.max(10, 34 - a);
    const m = (W, fn) => { const R = W - a, C = W / 2; return Object.assign({ W, l: [], c: [] }, fn(R, C, W)); };
    const cx = (R, y0 = T, y1 = B, l = L, k = r) => [[l, y0, k], [R, y0, k], [R, y1, k], [l, y1, k]];
    switch (ch) {
      case '0': return m(64, R => ({ c: [cx(R)] }));
      case '1': return m(64, () => ({ l: [[[8, T + 21], [42 - a / 2, T], [42 - a / 2, 104]]] }));
      case '2': return m(64, (R, C, W) => ({ l: [[[L, 33], [L, T, r], [R, T, r], [R, 52, r], [L, 52, r], [L, B], [W, B]]] }));
      case '3': return m(64, R => ({ l: [[[0, T], [R, T, r], [R, 50, r], [18, 50]], [[18, 50], [R, 50, r], [R, B, r], [0, B]]] }));
      case '4': return m(64, (R, C, W) => ({ l: [[[L, -4], [L, 68], [W, 68]], [[R - 6, 34], [R - 6, 104]]] }));
      case '5': return m(64, (R, C, W) => ({ l: [[[W - 2, T], [L, T], [L, 44], [R, 44, r], [R, B, r], [0, B]]] }));
      case '6': return m(64, R => ({ l: [[[R, 31], [R, T, r], [L, T, r], [L, B, r], [R, B, r], [R, 44, r], [L, 44]]] }));
      case '7': return m(64, R => ({ l: [[[0, T], [R - 1, T], [20, 106]]] }));
      case '8': return m(64, R => ({ c: [cx(R - 2, T, 49, L + 2), cx(R, 49, B)] }));
      case '9': return m(64, R => ({ l: [[[L, 69], [L, B, r], [R, B, r], [R, T, r], [L, T, r], [L, 56, r], [R, 56]]] }));
      case ':': return m(32, (R, C) => ({ l: [[[C, 31 - a], [C, 31 + a]], [[C, 69 - a], [C, 69 + a]]] }));
      case 'A': return m(84, (R, C) => ({ l: [[[L - 6, 106], [C - 5, T], [C + 5, T], [R + 6, 106]], [[20, 68], [64, 68]]] }));
      case 'B': return m(74, R => ({ c: [[[L, T], [R - 3, T, r], [R - 3, 49, r], [L, 49]], [[L, 49], [R, 49, r], [R, B, r], [L, B]]] }));
      case 'C': return m(76, R => ({ l: [[[R, 34], [R, T, r], [L, T, r], [L, B, r], [R, B, r], [R, 66]]] }));
      case 'D': return m(78, R => ({ c: [[[L, T], [R, T, r + 8], [R, B, r + 8], [L, B]]] }));
      case 'E': return m(66, (R, C, W) => ({ l: [[[W, T], [L, T], [L, B], [W, B]], [[L, 50], [W - 7, 50]]] }));
      case 'F': return m(64, (R, C, W) => ({ l: [[[W, T], [L, T], [L, 104]], [[L, 52], [W - 7, 52]]] }));
      case 'G': return m(78, (R, C) => ({ l: [[[R, 31], [R, T, r], [L, T, r], [L, B, r], [R, B, r], [R, 54], [C + 2, 54]]] }));
      case 'H': return m(78, R => ({ l: [[[L, -4], [L, 104]], [[R, -4], [R, 104]], [[L, 50], [R, 50]]] }));
      case 'I': return m(w, () => ({ l: [[[a, -4], [a, 104]]] }));
      case 'J': return m(66, R => ({ l: [[[R, -4], [R, B, r], [L, B, r], [L, 64]]] }));
      case 'K': return m(76, R => ({ l: [[[L, -4], [L, 104]], [[R + 5, -6], [L + 6, 54]], [[L + 20, 44], [R + 5, 106]]] }));
      case 'L': return m(62, (R, C, W) => ({ l: [[[L, -4], [L, B], [W, B]]] }));
      case 'M': return m(94, (R, C) => ({ l: [[[L, 104], [L, 2], [C, 70], [R, 2], [R, 104]]] }));
      case 'N': return m(80, R => ({ l: [[[L, 104], [L, 2], [R, 98], [R, -4]]] }));
      case 'O': return m(80, R => ({ c: [cx(R)] }));
      case 'P': return m(72, R => ({ l: [[[L, 104], [L, T], [R, T, r], [R, 58, r], [L, 58]]] }));
      case 'Q': return m(80, (R, C) => ({ c: [cx(R)], l: [[[C + 4, 66], [R + 6, 106]]] }));
      case 'R': return m(74, (R, C) => ({ l: [[[L, 104], [L, T], [R, T, r], [R, 57, r], [L, 57]], [[C - 1, 57], [R + 2, 106]]] }));
      case 'S': return m(74, R => ({ l: [[[R, 32], [R, T, r], [L, T, r], [L, 50, r], [R, 50, r], [R, B, r], [L, B, r], [L, 68]]] }));
      case 'T': return m(72, (R, C, W) => ({ l: [[[0, T], [W, T]], [[C, T], [C, 104]]] }));
      case 'U': return m(78, R => ({ l: [[[L, -4], [L, B, r], [R, B, r], [R, -4]]] }));
      case 'V': return m(82, (R, C) => ({ l: [[[L - 5, -6], [C - 5, B], [C + 5, B], [R + 5, -6]]] }));
      case 'W': return m(112, (R, C) => ({ l: [[[L - 3, -6], [31, 96], [C, 26], [81, 96], [R + 3, -6]]] }));
      case 'X': return m(80, R => ({ l: [[[L - 2, -6], [R + 2, 106]], [[R + 2, -6], [L - 2, 106]]] }));
      case 'Y': return m(78, (R, C) => ({ l: [[[L - 4, -6], [C, 56], [R + 4, -6]], [[C, 52], [C, 104]]] }));
      case 'Z': return m(72, (R, C, W) => ({ l: [[[0, T], [R - 2, T], [L + 2, B], [W, B]]] }));
      case '-': return m(44, () => ({ l: [[[2, 52], [42, 52]]] }));
      case ',': return m(w, () => ({ l: [[[a, B - a], [a, 112]]] }));
      default: return m(34, () => ({}));
    }
  }
  const SINAL = { '\u0301': 'agudo', '\u0302': 'circ', '\u0303': 'til', '\u0327': 'ced', '\u0300': 'grave' };
  function acento(nome, C, o) {
    const x = n => f(C + o + n);
    return {
      agudo: `M${x(-6)} -13L${x(13)} -31`, grave: `M${x(6)} -13L${x(-13)} -31`, circ: `M${x(-19)} -13L${x(0)} -29L${x(19)} -13`,
      til: `M${x(-22)} -15Q${x(-20)} -27 ${x(-9)} -25Q${x(0)} -22 ${x(8)} -18Q${x(20)} -14 ${x(22)} -28`, ced: `M${x(2)} 98V112Q${x(2)} 121 ${x(-14)} 121`
    }[nome] || '';
  }

  // Compõe um texto em um único caminho
  function compor(texto, w, fixo) {
    let x = 0, d = '', ac = '', C = 0;
    const esp = fixo || 11 + (22 - w) * 0.25;
    for (const ch of texto.toUpperCase().normalize('NFD')) {
      if (SINAL[ch]) { ac += acento(SINAL[ch], C, 0); continue; }
      const g = forma(ch, w);
      g.l.forEach(p => { d += traco(p, x); });
      g.c.forEach(p => { d += traco(p, x, true); });
      C = x + g.W / 2;
      x += g.W + esp;
    }
    return { d, ac, W: Math.max(1, f(x - esp)) };
  }
  const caminhos = (c, w) => `<path clip-path="url(#maiusculas)" d="${c.d}" stroke-width="${f(w)}"/>${c.ac ? `<path d="${c.ac}" stroke-width="${f(w * 0.72)}"/>` : ''}`;

  window.Letras = {
    defs: '<clipPath id="maiusculas"><rect x="-60" y="0" width="9000" height="100"/></clipPath>',
    // Título: uma imagem por palavra, para quebrar linha normalmente
    html(texto, w = 17) {
      return `<span class="sr">${texto}</span><span class="letreiro" aria-hidden="true">${texto.split(' ').map(p => {
        const c = compor(p, w);
        return `<svg class="traco" viewBox="0 -34 ${c.W} 158" style="aspect-ratio:${c.W}/158">${caminhos(c, w)}</svg>`;
      }).join('')}</span>`;
    },
    // Número em uma linha só, sem espaço para acentos
    numero(texto, w = 17, cls = '') {
      const c = compor(texto, w, 9);
      return `<svg class="traco numero ${cls}" aria-hidden="true" viewBox="0 0 ${c.W} 100" style="aspect-ratio:${c.W}/100">${caminhos(c, w)}</svg>`;
    },
    compor,
    // Para montar imagens: texto com a altura "cap" na posição x, y
    grupo(texto, x, y, cap, w, cor, alinhar = 0) {
      const c = compor(texto, w), k = cap / 100;
      return `<g class="traco" transform="translate(${f(x - c.W * k * alinhar)} ${y}) scale(${k})" stroke="${cor}">${caminhos(c, w)}</g>`;
    }
  };
})();
