// EQUIPAMENTOS
// O que cada exercício precisa, por qual exercício trocar quando falta algo e quais treinos dá para fazer.
(function () {
  const EX = window.EXERCICIOS;

  // figura: imagem mostrada no menu. curto: nome no meio de uma frase.
  const LISTA = [
    { id: 'halteres', grupo: 'Pesos', nome: 'Halteres', curto: 'halteres', figura: 'thrusterHalter', nota: 'Um par' },
    { id: 'kettlebell', grupo: 'Pesos', nome: 'Kettlebells', curto: 'kettlebells', figura: 'swingKettlebell', nota: 'Um par do mesmo peso' },
    { id: 'barra', grupo: 'Pesos', nome: 'Barra e anilhas', curto: 'barra e anilhas', figura: 'terra', nota: 'Barra longa' },
    { id: 'suporte', grupo: 'Pesos', nome: 'Suporte de agachamento', curto: 'suporte de agachamento', figura: 'agachamentoBarra', nota: 'Com travas, para usar com a barra' },
    { id: 'ski', grupo: 'Estações da prova', nome: 'SkiErg', curto: 'SkiErg', figura: 'ski' },
    { id: 'remo', grupo: 'Estações da prova', nome: 'Remo', curto: 'remo', figura: 'remo' },
    { id: 'treno', grupo: 'Estações da prova', nome: 'Trenó', curto: 'trenó', figura: 'sledPush' },
    { id: 'corda', grupo: 'Estações da prova', nome: 'Corda', curto: 'corda', figura: 'sledPull', nota: 'Para puxar o trenó' },
    { id: 'saco', grupo: 'Estações da prova', nome: 'Sandbag', curto: 'sandbag', figura: 'avancoSaco' },
    { id: 'bola', grupo: 'Estações da prova', nome: 'Wall ball', curto: 'wall ball', figura: 'wallBall', nota: 'Com parede ou alvo' },
    { id: 'correr', grupo: 'Corrida', nome: 'Esteira ou lugar para correr', curto: 'esteira ou lugar para correr', figura: 'corrida' }
  ];
  const CONJUNTOS = [
    { nome: 'Box completo', itens: ['halteres', 'kettlebell', 'barra', 'suporte', 'ski', 'remo', 'treno', 'corda', 'saco', 'bola', 'correr'] },
    { nome: 'Academia', itens: ['halteres', 'barra', 'suporte', 'correr'] },
    { nome: 'Só o corpo', itens: [] }
  ];
  const PRECISA = {
    corrida: ['correr'], trote: ['correr'], corridaAcademia: ['correr'],
    ski: ['ski'], remo: ['remo'], sledPush: ['treno'], sledPull: ['treno', 'corda'], avancoSaco: ['saco'], wallBall: ['bola'],
    farmers: ['kettlebell'], swingKettlebell: ['kettlebell'],
    thrusterHalter: ['halteres'], farmersHalter: ['halteres'], avancoHalter: ['halteres'], swingHalter: ['halteres'],
    agachamentoHalter: ['halteres'], terraHalter: ['halteres'], remadaHalter: ['halteres'], desenvolvimento: ['halteres'],
    agachamentoBarra: ['barra', 'suporte'], terra: ['barra'], remadaBarra: ['barra']
  };
  // igual: mesmo movimento com outro peso. parecido: outro movimento, com esforço próximo. Vale o primeiro que a pessoa puder fazer.
  const TROCAS = {
    trote: { igual: ['caminhada'] }, corrida: { parecido: ['joelhoAlto'] }, corridaAcademia: { parecido: ['joelhoAlto'] },
    ski: { parecido: ['swingKettlebell', 'swingHalter', 'remo'] }, remo: { parecido: ['ski', 'escalador'] },
    sledPush: { parecido: ['agachamentoBarra', 'agachamentoHalter'] }, sledPull: { parecido: ['remadaBarra', 'remadaHalter'] },
    farmers: { igual: ['farmersHalter'] }, farmersHalter: { igual: ['farmers'] },
    avancoSaco: { igual: ['avancoHalter'], parecido: ['avanco'] }, avancoHalter: { igual: ['avancoSaco'], parecido: ['avanco'] },
    wallBall: { parecido: ['thrusterHalter', 'agachamento'] }, thrusterHalter: { parecido: ['wallBall', 'agachamento'] },
    swingHalter: { igual: ['swingKettlebell'] },
    agachamentoBarra: { igual: ['agachamentoHalter'], parecido: ['agachamento'] },
    desenvolvimento: { parecido: ['flexao'] }, terra: { igual: ['terraHalter'], parecido: ['swingKettlebell'] }, remadaBarra: { igual: ['remadaHalter'] }
  };
  // Ao trocar por outro movimento, a meta vira repetições: segundos por repetição e máximo por passo
  const RITMO = {
    swingKettlebell: [2.5, 60], swingHalter: [2.5, 60], escalador: [1.2, 100], agachamento: [2.5, 60], avanco: [3, 60],
    agachamentoBarra: [4.4, 25], agachamentoHalter: [4, 30], remadaBarra: [3.6, 25], remadaHalter: [3.6, 25],
    flexao: [2.8, 30], thrusterHalter: [4.5, 60], wallBall: [3.6, 100]
  };
  const MESMA_META = { ski: ['remo'], remo: ['ski'], avancoSaco: ['avanco'], avancoHalter: ['avanco'] };
  const MAX_PARECIDO = 0.6;  // parte do tempo das estações que pode virar outro movimento
  const MAX_CORRIDA = 0.4;   // treinos com mais corrida que isso não são adaptados para quem não pode correr

  const dur = p => p.seg || p.estimado || 0;
  const faltaPara = (ex, tem) => (PRECISA[ex] || []).filter(e => !tem.has(e));
  const usados = passos => { const s = new Set(passos.flatMap(p => PRECISA[p.ex] || [])); return LISTA.filter(e => s.has(e.id)); };
  const juntar = nomes => nomes.length < 2 ? nomes.join('') : nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1];

  function cargaPara(ex, antes) {
    if (!(PRECISA[ex] || []).length || ex === 'ski' || ex === 'remo') return undefined;
    if (/leve/i.test(antes || '')) return 'Carga leve';
    if (/^Termine/.test(antes || '')) return antes;
    return ex === 'farmers' || ex === 'farmersHalter' ? 'Carga pesada' : 'Carga moderada';
  }
  function trocarPasso(p, ex) {
    const novo = { ...p, ex, carga: cargaPara(ex, p.carga) };
    if (ex === 'caminhada') novo.carga = 'No lugar';
    if (!p.meta) return novo;
    if (ex === 'joelhoAlto') { delete novo.meta; delete novo.estimado; novo.seg = Math.min(120, p.estimado); return novo; }
    const igual = ((TROCAS[p.ex] || {}).igual || []).includes(ex) || (MESMA_META[p.ex] || []).includes(ex);
    if (igual || !RITMO[ex]) return novo;
    const [seg, max] = RITMO[ex], n = Math.min(max, Math.max(5, Math.round(p.estimado / seg / 5) * 5));
    return { ...novo, meta: `${n} repetições`, estimado: Math.round(n * seg) };
  }

  // Treino com as trocas aplicadas. trocas: { ski: 'swingHalter' }
  function versao(t, trocas) {
    if (!trocas || !Object.keys(trocas).length) return t;
    if (Object.values(trocas).some(ex => !EX[ex])) return null;
    return { ...t, trocas, capa: trocas[t.capa] || t.capa, passos: t.passos.map(p => trocas[p.ex] ? trocarPasso(p, trocas[p.ex]) : p) };
  }
  const assinatura = trocas => Object.entries(trocas || {}).map(x => x.join('>')).sort().join();

  // estado: 'pronto', 'adaptado' (com trocas) ou 'falta'
  function plano(t, lista) {
    const tem = new Set(lista), exs = [...new Set(t.passos.map(p => p.ex))], trocas = {};
    const faltam = usados(t.passos).filter(e => !tem.has(e.id));
    if (!faltam.length) return { estado: 'pronto', treino: t, faltam };
    const falta = { estado: 'falta', treino: t, faltam };
    const tempo = fn => t.passos.filter(fn).reduce((s, p) => s + dur(p), 0);
    const corrida = p => p.ex === 'corrida' || p.ex === 'corridaAcademia', estacao = p => EX[p.ex].tipo === 'estacao';
    if (!tem.has('correr') && tempo(corrida) > MAX_CORRIDA * tempo(() => true)) return falta;
    if (!tem.has('correr') && tempo(p => p.ex === 'trote') > MAX_CORRIDA * tempo(() => true)) return falta;
    let mudou = 0;
    for (const ex of exs) {
      if (!faltaPara(ex, tem).length) continue;
      const { igual = [], parecido = [] } = TROCAS[ex] || {};
      const novo = [...igual, ...parecido].find(c => !faltaPara(c, tem).length && (ex === 'trote' || !exs.includes(c) && !Object.values(trocas).includes(c)));
      if (!novo) return falta;
      trocas[ex] = novo;
      if (estacao({ ex }) && !igual.includes(novo)) mudou += tempo(p => p.ex === ex);
    }
    if (mudou > MAX_PARECIDO * tempo(estacao)) return falta;
    return { estado: 'adaptado', treino: versao(t, trocas), faltam };
  }

  window.Equip = { LISTA, CONJUNTOS, PRECISA, TROCAS, usados, juntar, versao, assinatura, plano };
})();
