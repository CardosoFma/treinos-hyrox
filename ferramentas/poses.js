// Movimentos. Coordenadas do desenho original: 200 x 200, y para baixo, chão em 178 (tornozelo).
// poses: vai e volta entre posições. ciclo: passada completa de um lado; o outro lado usa meia volta de diferença.
const pesCorrida = [[112,176,-8],[94,178,0],[74,176,25],[56,163,60],[58,138,85],[84,134,50],[112,140,15],[124,160,-12]];
const pesPasso = [[118,177,-15],[104,178,0],[90,178,0],[76,177,15],[66,170,40],[78,166,30],[98,170,5],[114,172,-12]];
const quieta = [[97,113]];
const chaoB = { q: [88,168], t: 88, th: 70, tp: 90, p1: [18,168,62], p2: [18,168,62], m1: [128,177], m2: [128,177], chao: 1, cot: .5 };
const agachaB = { q: [76,146], t: 62, th: 45, p1: [80,176,12], p2: [76,176,12], m1: [122,177], m2: [122,177], chao: 1, cot: .5 };
const EX3D = {
  agachamentoBarra: { eq: 'barra', pega: 'barra', naCosta: [-8.5, 45], hz: 25, abre: .3, fz: 12, cot: .1, poses: [
    { q: [95,108], t: 5, th: 4, p1: [95,178], p2: [95,178], m1: [104,64], m2: [104,64] },
    { q: [72,146], t: 32, th: 10, p1: [90,178], p2: [90,178], m1: [99,108], m2: [99,108] }] },
  terra: { eq: 'barra', pega: 'barra', hz: 18, abre: .15, fz: 9, cot: .1, poses: [
    { q: [70,134], t: 56, th: 34, p1: [92,178], p2: [92,178], m1: [107,158], m2: [107,158] },
    { q: [95,107], t: 0, th: 0, p1: [95,178], p2: [95,178], m1: [104,115], m2: [104,115] }] },
  remadaBarra: { eq: 'barra', pega: 'barra', hz: 20, abre: .15, poses: [
    { q: [72,119], t: 60, th: 38, p1: [90,178], p2: [90,178], m1: [112,146], m2: [112,146] },
    { q: [72,119], t: 60, th: 38, p1: [90,178], p2: [90,178], m1: [98,121], m2: [98,121] }] },
  thrusterHalter: { eq: 'halteres', hz: 18, abre: .28, fz: 11, cot: .3, poses: [
    { q: [73,146], t: 20, th: 4, p1: [90,178], p2: [90,178], m1: [106,97], m2: [106,97] },
    { q: [93,107], t: 0, th: -4, p1: [93,178], p2: [93,178], m1: [98,16], m2: [98,16] }] },
  farmersHalter: { eq: 'halteres', hz: 22, passo: 440, t: 3, q: [[95,110],[95,109]], pes: pesPasso, maos: quieta },
  avancoHalter: { eq: 'halteres', hz: 22, poses: [
    { q: [95,108], t: 1, p1: [97,178], p2: [93,178], m1: [97,114], m2: [97,114] },
    { q: [91,142], t: 3, p1: [124,178], p2: [44,167,60], m1: [93,148], m2: [93,148] }] },
  swingHalter: { eq: 'halter', arco: 1, hz: 3.6, abre: .22, fz: 13, cot: .5, poses: [
    { q: [68,120], t: 56, th: 34, p1: [88,178], p2: [88,178], m1: [82,131], m2: [82,131] },
    { q: [93,107], t: -2, th: 0, p1: [93,178], p2: [93,178], m1: [142,68], m2: [142,68] }] },
  swingKettlebell: { eq: 'kettlebellUm', arco: 1, hz: 3.6, abre: .22, fz: 13, cot: .5, poses: [
    { q: [68,120], t: 56, th: 34, p1: [88,178], p2: [88,178], m1: [82,131], m2: [82,131] },
    { q: [93,107], t: -2, th: 0, p1: [93,178], p2: [93,178], m1: [142,68], m2: [142,68] }] },
  agachamentoHalter: { eq: 'halteres', hz: 23, abre: .28, fz: 11, poses: [
    { q: [95,108], t: 2, th: 2, p1: [95,178], p2: [95,178], m1: [97,114], m2: [97,114] },
    { q: [72,144], t: 32, th: 10, p1: [90,178], p2: [90,178], m1: [98,152], m2: [98,152] }] },
  terraHalter: { eq: 'halteres', hz: 20, abre: .15, fz: 9, poses: [
    { q: [68,128], t: 60, th: 36, p1: [90,178], p2: [90,178], m1: [106,156], m2: [106,156] },
    { q: [95,107], t: 0, th: 0, p1: [95,178], p2: [95,178], m1: [99,114], m2: [99,114] }] },
  remadaHalter: { eq: 'halteres', hz: 20, abre: .15, poses: [
    { q: [72,119], t: 60, th: 38, p1: [90,178], p2: [90,178], m1: [112,146], m2: [112,146] },
    { q: [72,119], t: 60, th: 38, p1: [90,178], p2: [90,178], m1: [92,121], m2: [92,121] }] },
  flexao: { chao: 1, hz: 17, abre: .1, cot: .5, capa: 0, poses: [
    { q: [88,146], t: 68, th: 60, tp: 68, p1: [22,167,60], p2: [22,167,60], m1: [126,177], m2: [126,177], chao: 1 },
    { q: [88,163], t: 84, th: 74, tp: 84, p1: [20,168,60], p2: [20,168,60], m1: [126,177], m2: [126,177], chao: 1 }] },
  prancha: { hz: 17, abre: .1, poses: [
    { q: [88,157.5], t: 77, th: 70, tp: 78, p1: [20,168,60], p2: [20,168,60], m1: [158,176], m2: [158,176], chao: 1 },
    { q: [88,155.5], t: 76, th: 68, tp: 78, p1: [20,168,60], p2: [20,168,60], m1: [158,176], m2: [158,176], chao: 1 }] },
  ponte: { hz: 17, abre: .1, poses: [
    { q: [98,168], t: -90, th: -88, tp: -90, p1: [134,178], p2: [134,178], m1: [100,177], m2: [100,177], chao: 1 },
    { q: [98,144], t: -118, th: -97, tp: -122, p1: [134,178], p2: [134,178], m1: [100,177], m2: [100,177], chao: 1 }] },
  desenvolvimento: { eq: 'halteres', hz: 18, abre: .2, fz: 10, cot: .3, poses: [
    { q: [94,107], t: 0, th: -2, p1: [94,178], p2: [94,178], m1: [108,58], m2: [108,58] },
    { q: [94,107], t: 0, th: -4, p1: [94,178], p2: [94,178], m1: [99,16], m2: [99,16] }] },
  corrida: { passo: 340, t: 9, th: 4, q: [[95,109],[95,110],[96,105],[96,102]], pes: pesCorrida, hz: 15, fz: 6, cot: .3, 
    maos: [[88,95],[104,92],[122,80],[131,68],[126,73],[110,86],[92,95],[83,94]] },
  ski: { eq: 'ski', hz: 11, poses: [
    { q: [88,107], t: 6, th: 0, p1: [88,178], p2: [88,178], m1: [118,22], m2: [118,22] },
    { q: [70,124], t: 54, th: 34, p1: [90,178], p2: [90,178], m1: [88,132], m2: [88,132] }] },
  sledPush: { eq: 'treno', hz: 14, passo: 460, t: 58, th: 50, q: [[62,122],[62,121]], maos: [[134,99]], cot: .5,
    pes: [[84,177,10],[70,177,15],[54,175,28],[38,171,42],[24,167,55],[32,158,50],[56,162,30],[78,170,10]] },
  sledPull: { eq: 'trenoCorda', hz: 3.5, cot: .6, abre: .22, fz: 12, poses: [
    { q: [62,126], t: 24, th: 10, p1: [82,178], p2: [58,178], m1: [126,103], m2: [118,105] },
    { q: [55,126], t: -14, th: 0, p1: [82,178], p2: [58,178], m1: [72,108], m2: [80,106] }] },
  burpeeSalto: { aberta: 1, hz: 19, poses: [ chaoB, agachaB,
    { q: [104,96], t: 24, th: 10, p1: [74,142,45], p2: [82,148,40], m1: [150,30], m2: [146,28], chao: 0 }] },
  burpee: { aberta: 1, hz: 19, poses: [ chaoB, agachaB,
    { q: [98,98], t: 0, th: -4, p1: [95,164,55], p2: [93,164,55], m1: [106,12], m2: [106,12], chao: 0 }] },
  remo: { eq: 'remo', hz: 13, pega: 'barra', abre: .1, fz: 8, poses: [
    { q: [78,143], t: 26, th: 12, p1: [130,152,-42], p2: [130,152,-42], m1: [138,122], m2: [138,122] },
    { q: [62,143], t: -20, th: -8, p1: [130,152,-42], p2: [130,152,-42], m1: [66,119], m2: [66,119] }] },
  farmers: { eq: 'kettlebell', hz: 24, passo: 440, t: 3, q: [[95,110],[95,109]], pes: pesPasso, maos: quieta },
  avancoSaco: { eq: 'saco', hz: 17, cot: .25, poses: [
    { q: [95,108], t: 4, th: 6, p1: [97,178], p2: [93,178], m1: [108,56], m2: [108,56] },
    { q: [91,142], t: 5, th: 6, p1: [124,178], p2: [44,167,60], m1: [106,90], m2: [106,90] }] },
  avanco: { hz: 20, poses: [
    { q: [95,108], t: 1, p1: [97,178], p2: [93,178], m1: [98,113], m2: [98,113] },
    { q: [91,142], t: 3, p1: [124,178], p2: [44,167,60], m1: [112,122], m2: [112,122] }] },
  wallBall: { eq: 'bola', hz: 12.5, aberta: 1, abre: .28, fz: 12, cot: .6, poses: [
    { q: [70,146], t: 26, th: 6, p1: [86,178], p2: [86,178], m1: [110,107], m2: [110,107], voo: 0 },
    { q: [90,107], t: 3, th: -14, p1: [90,178], p2: [90,178], m1: [116,22], m2: [116,22], voo: 0 },
    { q: [90,107], t: 3, th: -18, p1: [90,178], p2: [90,178], m1: [119,24], m2: [119,24], voo: 1 }] },
  agachamento: { aberta: 1, hz: 14, abre: .28, fz: 12, poses: [
    { q: [95,107], t: 1, p1: [95,178], p2: [95,178], m1: [99,113], m2: [99,113], hz: 19 },
    { q: [71,146], t: 32, th: 10, p1: [89,178], p2: [89,178], m1: [143,102], m2: [143,102], hz: 12 }] },
  joelhoAlto: { passo: 300, t: 2, q: [[95,108],[95,107],[95,104],[95,106]], hz: 16, fz: 7,
    pes: [[96,178,0],[94,178,0],[92,177,10],[90,166,40],[98,146,35],[114,138,15],[112,142,8],[100,164,5]],
    maos: [[90,95],[103,92],[116,82],[126,70],[122,74],[106,88],[90,95],[82,93]] },
  escalador: { passo: 340, t: 78, th: 58, tp: 80, chao: 1, aberta: 1, hz: 17, maos: [[142,177]], q: [[94,136],[94,135]],
    pes: [[106,166,42],[104,167,42],[80,162,50],[48,162,58],[32,168,60],[32,168,60],[54,160,55],[86,160,45]] },
  caminhada: { passo: 560, t: 1, q: [[95,110],[95,109]], hz: 19, pes: pesPasso,
    maos: [[78,110],[88,114],[100,114],[112,109],[116,107],[108,112],[94,114],[82,112]] }
};
const spl = (K, f) => { const n = K.length; f = ((f % 1) + 1) % 1 * n; const i = Math.floor(f), u = f - i, g = j => K[(i + j + n) % n]; if (n === 1) return K[0].slice();
  return K[0].map((_, c) => { const a = g(-1)[c], b = g(0)[c], d = g(1)[c], e = g(2)[c]; return .5 * (2*b + (d-a)*u + (2*a-5*b+4*d-e)*u*u + (3*b-a-3*d+e)*u*u*u); }); };
function mistura(a, b, k) {
  const r = {}, v = (x, y) => x + (y - x) * k, c = p => p.th != null ? p.th : p.t * .5;
  for (const n of ['q','p1','p2','m1','m2']) r[n] = [0,1,2].map(i => v(a[n][i] || 0, b[n][i] || 0));
  r.t = v(a.t, b.t); r.th = v(c(a), c(b)); r.tp = v(a.tp != null ? a.tp : a.t * .75, b.tp != null ? b.tp : b.t * .75);
  for (const n of ['voo','chao','hz','cot']) if (a[n] != null || b[n] != null) r[n] = v(a[n] != null ? a[n] : b[n] != null && n !== 'chao' ? b[n] : 0, b[n] != null ? b[n] : a[n] != null && n !== 'chao' ? a[n] : 0);
  return r;
}
const QUADROS = 16; // por ciclo de passada; nos outros, 9 por trecho + 1
function quadros(nome) {
  const o = EX3D[nome];
  if (o.pes) return [...Array(QUADROS)].map((_, i) => { const f = i / QUADROS;
    return { q: spl(o.q, f * 2), t: o.t, th: o.th != null ? o.th : o.t * .5, tp: o.tp != null ? o.tp : o.t * .75, p1: spl(o.pes, f), p2: spl(o.pes, f + .5), m1: spl(o.maos, f), m2: spl(o.maos, f + .5) }; });
  const P = o.poses, r = [];
  for (let s = 0; s < P.length - 1; s++) for (let i = 0; i < 9; i++) {
    const m = mistura(P[s], P[s + 1], i / 9);
    if (o.arco) { // mãos giram em volta do ombro, com os braços estendidos
      const om = p => [p.q[0] + 46 * Math.sin(p.t * Math.PI / 180), p.q[1] - 46 * Math.cos(p.t * Math.PI / 180)], pol = p => { const a = om(p), x = p.m1[0] - a[0], y = p.m1[1] - a[1]; return [Math.hypot(x, y), Math.atan2(y, x)]; };
      const a = pol(P[s]), b = pol(P[s + 1]), k = i / 9, d = a[0] + (b[0] - a[0]) * k, g = a[1] + (b[1] - a[1]) * k, c = om(m); m.m1 = m.m2 = [c[0] + d * Math.cos(g), c[1] + d * Math.sin(g)];
    }
    r.push(m);
  }
  r.push(mistura(P[P.length - 1], P[P.length - 1], 0)); return r;
}
