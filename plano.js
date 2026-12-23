// PLANO DE EVOLUÇÃO
// Monta as semanas a partir do nível, dos dias, do tempo e dos equipamentos, e ajusta conforme a pessoa responde.
(function () {
  const TREINOS = window.TREINOS, DIA = 864e5;
  const NIVEIS = ['Iniciante', 'Intermediário', 'Avançado'];
  const FOCOS = { forca: 'Força', corrida: 'Corrida e fôlego', estacoes: 'Estações', circuito: 'Circuito', simulacao: 'Simulação', leve: 'Leve' };
  const FASES = {
    base: { nome: 'Base', texto: 'Aprender os movimentos e ganhar fôlego. Termine cada treino sentindo que dava para fazer mais.' },
    construcao: { nome: 'Construção', texto: 'Mais trabalho por treino. Se a última rodada saiu bem, suba um pouco a carga na próxima vez.' },
    especifico: { nome: 'Específico', texto: 'Treinos parecidos com a prova. Ache o ritmo que você consegue manter até o fim.' },
    prova: { nome: 'Semana da prova', texto: 'Pouco treino e nada de novo. O objetivo é chegar descansado.' },
    teste: { nome: 'Teste final', texto: 'Dias leves e uma simulação para fechar o plano.' }
  };
  const TEXTO_LEVE = 'Semana mais leve, para o corpo assimilar o que você treinou. Não compense com carga.';

  // ---------- Volume: tira ou acrescenta rodadas ----------
  const RODADA = /^(.*?)rodada (\d+) de (\d+)$/i;
  function volume(t, v) {
    if (!v) return t;
    const blocos = []; // cada bloco de rodadas do treino
    t.passos.forEach((p, i) => {
      const m = RODADA.exec(p.rodada || ''), u = blocos[blocos.length - 1];
      if (!m) return;
      if (u && u.pre === m[1] && u.n === +m[3] && u.fim === i - 1) u.fim = i; else blocos.push({ pre: m[1], n: +m[3], ini: i, fim: i });
    });
    const b = blocos[t.foco === 'forca' ? 0 : blocos.length - 1];
    if (!b) return t;
    const novo = Math.max(2, Math.min(b.n + 3, b.n + v));
    if (novo === b.n) return t;
    const da = k => t.passos.slice(b.ini, b.fim + 1).filter(p => +RODADA.exec(p.rodada)[2] === k);
    const uma = da(b.n), primeira = da(1), entre = primeira.length > uma.length ? primeira[primeira.length - 1] : null;
    const palavra = /rodada/i.exec(uma[0].rodada)[0], passos = [];
    for (let i = 1; i <= novo; i++) {
      const rodada = `${b.pre}${palavra} ${i} de ${novo}`;
      uma.forEach(p => passos.push({ ...p, rodada }));
      if (entre && i < novo) passos.push({ ...entre, rodada });
    }
    return { ...t, volume: novo - b.n, passos: [...t.passos.slice(0, b.ini), ...passos, ...t.passos.slice(b.fim + 1)] };
  }
  // Endereço de um treino: "id" ou "id~volume"
  const ref = t => t.id + (t.volume ? '~' + t.volume : '');
  function achar(r) {
    const [id, v] = String(r || '').split('~'), t = TREINOS.find(x => x.id === id);
    return t && volume(t, Math.trunc(+v) || 0);
  }
  const minutos = t => Math.round(t.passos.reduce((s, p) => s + (p.seg || p.estimado || 0), 0) / 60);

  // ---------- Datas ----------
  const zerar = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const somar = (d, n) => { const x = zerar(d); x.setDate(x.getDate() + n); return x; };
  const diaDe = d => (new Date(d).getDay() + 6) % 7; // 0 é segunda-feira
  const segunda = d => somar(d, -diaDe(d));
  const lerData = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
  // Começa nesta semana se ainda der para fazer todos os dias; senão, na próxima segunda-feira
  const inicioPara = (dias, hoje) => diaDe(hoje) <= Math.min(...dias) ? segunda(hoje) : somar(segunda(hoje), 7);
  const semanasAte = (inicio, data) => Math.round((segunda(data) - inicio) / DIA / 7) + 1;

  // ---------- Montagem ----------
  const TABELA = {
    base: { 2: 'forca corrida', 3: 'forca corrida circuito', 4: 'forca corrida circuito corrida', 5: 'forca corrida leve circuito corrida' },
    construcao: { 2: 'circuito estacoes', 3: 'forca corrida estacoes', 4: 'forca corrida circuito estacoes', 5: 'forca corrida leve circuito estacoes' },
    especifico: { 2: 'corrida simulacao', 3: 'corrida estacoes simulacao', 4: 'forca corrida estacoes simulacao', 5: 'forca corrida leve estacoes simulacao' }
  };
  // Quando não há treino do tipo pedido, tenta o seguinte da lista
  const PARECIDOS = {
    forca: ['circuito', 'estacoes', 'corrida'], corrida: ['circuito', 'estacoes', 'forca'], estacoes: ['circuito', 'forca', 'corrida'],
    circuito: ['estacoes', 'forca', 'corrida'], simulacao: ['estacoes', 'circuito', 'corrida'], leve: []
  };
  const [I, M, A] = NIVEIS;
  const ALVO = {
    [I]: { base: [I], construcao: [I, M], especifico: [M, I] },
    [M]: { base: [M, I], construcao: [M, I], especifico: [M, A, I] },
    [A]: { base: [A, M, I], construcao: [A, M, I], especifico: [A, M, I] }
  };
  const SUBIDA = { [I]: [0, 1, 1, 1], [M]: [0, 1, 1, 2], [A]: [0, 1, 2, 2] }; // rodadas a mais a cada semana do bloco

  function fases(n, prova) {
    const r = n - 1, base = Math.max(1, Math.round(r * 0.4)), esp = Math.max(1, Math.round(r * 0.25)), lista = [];
    [['base', base], ['construcao', r - base - esp], ['especifico', esp]].forEach(([fase, L]) => {
      for (let i = 0; i < L; i++) {
        const meio = L >= 6 && i === Math.floor(L / 2) - 1, fim = L >= 3 && i === L - 1;
        lista.push({ fase, leve: meio || fim, bloco: fase + (L >= 6 && i >= Math.floor(L / 2) ? 2 : 1) });
      }
    });
    if (prova && n >= 6) lista[r - 1].leve = true;
    lista.push({ fase: prova ? 'prova' : 'teste', leve: false, bloco: 'final' });
    return lista;
  }

  const todos = () => Equip.LISTA.map(e => e.id);
  function criar(cfg, equip) {
    const lista = equip || todos(), dias = [...cfg.dias].sort((a, b) => a - b), n = dias.length, limite = cfg.duracao || 999;
    const corre = lista.includes('correr');
    // O que dá para fazer com os equipamentos e cabe no tempo, com menos rodadas se precisar
    const banco = TREINOS.map((t, ordem) => {
      for (const v of [0, -1, -2]) {
        const x = volume(t, v);
        if (v && (x.volume || 0) !== v) break;
        const p = Equip.plano(x, lista);
        if (p.estado === 'falta') return null;
        if (minutos(p.treino) <= limite) {
          const usa = Equip.usados(p.treino.passos);
          const escala = !!volume(x, -1).volume && (volume(x, -1).volume || 0) !== (x.volume || 0);
          let nota = ordem / 100 + (p.estado === 'adaptado' ? 3 : 0) - v + (escala || t.foco === 'simulacao' ? 0 : 1) + (lista.length && !usa.length && t.foco !== 'leve' ? (t.foco === 'forca' ? 5 : 2) : 0);
          if (t.foco === 'corrida' && corre && !usa.some(e => e.id === 'correr')) nota += 6;
          return { t, v, nota, escala };
        }
      }
      return null;
    }).filter(Boolean);
    const uso = {};
    function escolher(foco, niveis, semana, leve) {
      const pegar = livre => {
        for (const f of [foco, ...PARECIDOS[foco]]) for (const nivel of niveis) {
          const c = banco.filter(b => b.t.foco === f && (f === 'leve' || b.t.nivel === nivel) && (!livre || !semana.has(b.t.id)) && (!leve || !livre || b.escala || f === 'leve'));
          if (c.length) return c.reduce((m, b) => b.nota + (uso[b.t.id] || 0) * 4 < m.nota + (uso[m.t.id] || 0) * 4 ? b : m);
        }
      };
      const b = pegar(true) || pegar(false) || banco[0];
      semana.add(b.t.id);
      uso[b.t.id] = (uso[b.t.id] || 0) + 1;
      return b;
    }
    const escolhas = {}, passo = {};
    const semanas = fases(cfg.semanas, cfg.prova).map(s => {
      const usados = new Set();
      if (s.fase === 'prova' || s.fase === 'teste') {
        const ultimo = s.fase === 'prova' ? diaDe(lerData(cfg.prova)) - 2 : 6; // véspera da prova é folga
        let ds = dias.filter(d => d <= ultimo);
        if (ds.length > 3) ds = [ds[0], ds[Math.floor(ds.length / 2)], ds[ds.length - 1]];
        return { fase: s.fase, leve: false, sessoes: ds.map((dia, i) => {
          const foco = s.fase === 'teste' && i === ds.length - 1 ? 'simulacao' : i === 0 && ds.length > 1 ? 'corrida' : 'leve';
          const b = escolher(foco, ALVO[cfg.nivel].especifico, usados);
          return { dia, id: b.t.id, vol: b.v + (foco === 'corrida' ? -1 : 0) };
        }) };
      }
      const k = s.leve ? 0 : (passo[s.bloco] = (passo[s.bloco] || 0) + 1) - 1;
      const sobe = s.leve ? -1 : SUBIDA[cfg.nivel][Math.min(3, k)];
      const sessoes = TABELA[s.fase][n].split(' ').map((foco, i) => {
        // Simulação pesa: só semana sim, semana não, e nunca na semana leve
        const f = foco === 'simulacao' && (s.leve || k % 2) ? 'circuito' : foco, chave = `${s.bloco}-${i}-${f}`;
        const pronto = escolhas[chave];
        const serve = pronto && !usados.has(pronto.t.id) && (!s.leve || pronto.escala || f === 'leve');
        const b = serve ? pronto : escolher(f, ALVO[cfg.nivel][s.fase], usados, s.leve);
        if (!s.leve) escolhas[chave] = b;
        usados.add(b.t.id);
        return { dia: dias[i], id: b.t.id, vol: b.v + (b.t.foco === 'leve' ? 0 : sobe) };
      });
      return { fase: s.fase, leve: s.leve, sessoes };
    });
    // Prova na segunda-feira: a véspera é o domingo da semana anterior
    if (cfg.prova && diaDe(lerData(cfg.prova)) === 0) { const ante = semanas[semanas.length - 2]; ante.sessoes = ante.sessoes.filter(x => x.dia !== 6); }
    return { ...cfg, dias, semanas: undefined, total: cfg.semanas, lista: semanas, ajuste: 0, serie: [], feitas: {} };
  }

  // Sessão pronta para mostrar: aplica o ajuste da pessoa e respeita o tempo dela
  function sessao(pl, s, i, equip) {
    const sem = pl.lista[s], x = sem.sessoes[i], feita = pl.feitas[`${s}-${i}`] || null, base = TREINOS.find(t => t.id === x.id);
    const montar = t => Equip.plano(t, equip || todos()).treino;
    if (feita) { const t = achar(feita.ref); if (t) return { s, i, dia: x.dia, treino: montar(t), feita }; }
    const ajusta = TABELA[sem.fase] && base.foco !== 'leve';
    let v = x.vol + (ajusta ? sem.leve ? Math.min(0, pl.ajuste) : pl.ajuste : 0), t = montar(volume(base, v));
    while (v > -2 && minutos(t) > (pl.duracao || 999)) t = montar(volume(base, --v));
    return { s, i, dia: x.dia, treino: t, feita: null };
  }
  const semana = (pl, s, equip) => pl.lista[s].sessoes.map((_, i) => sessao(pl, s, i, equip));
  const atual = (pl, hoje) => Math.max(0, Math.min(pl.total, Math.round((segunda(hoje) - pl.inicio) / DIA / 7))); // igual a total: plano encerrado
  const dataDe = (pl, s, dia) => somar(pl.inicio, s * 7 + dia);

  // Próxima sessão: a de hoje, a seguinte da semana, a que ficou para trás ou a primeira da semana que vem
  function proxima(pl, hoje, equip) {
    const c = atual(pl, hoje), d = zerar(hoje) < zerar(pl.inicio) ? 0 : diaDe(hoje);
    for (let s = c; s < pl.total; s++) {
      const abertas = pl.lista[s].sessoes.map((x, i) => ({ s, i, dia: x.dia })).filter(x => !pl.feitas[`${x.s}-${x.i}`]);
      const x = s === c ? abertas.find(a => a.dia >= d) || abertas[0] : abertas[0];
      if (x) return { ...sessao(pl, x.s, x.i, equip), data: dataDe(pl, x.s, x.dia) };
    }
    return null;
  }
  // Liga um treino concluído à sessão do plano: semana atual, depois as anteriores, depois a próxima
  function marcar(pl, t, quando, total) {
    const c = Math.min(pl.total - 1, atual(pl, quando));
    const ordem = [c, ...Array.from({ length: c }, (_, i) => c - 1 - i), c + 1].filter(s => s < pl.total);
    for (const s of ordem) {
      const i = pl.lista[s].sessoes.findIndex((x, j) => x.id === t.id && !pl.feitas[`${s}-${j}`]);
      if (i >= 0) { pl.feitas[`${s}-${i}`] = { ref: ref(t), quando, total }; return { s, i }; }
    }
    return null;
  }
  // nota: 1 fácil, 0 na medida, -1 pesado. Duas respostas iguais seguidas mudam os próximos treinos. Devolve a mudança.
  function responder(pl, s, i, nota) {
    pl.feitas[`${s}-${i}`].nota = nota;
    if (pl.lista[s].leve || !TABELA[pl.lista[s].fase]) return 0; // treino leve deve mesmo parecer fácil
    pl.serie = [...pl.serie, nota].slice(-2);
    if (pl.serie.length < 2 || !nota || pl.serie[0] !== nota) return 0;
    const novo = Math.max(-1, Math.min(2, pl.ajuste + nota)), mudou = novo - pl.ajuste;
    pl.ajuste = novo; pl.serie = [];
    return mudou;
  }
  // Mudou o equipamento: troca só o que ainda não foi feito, desta semana em diante
  function refazer(pl, equip, hoje) {
    const novo = criar({ nivel: pl.nivel, dias: pl.dias, duracao: pl.duracao, prova: pl.prova, inicio: pl.inicio, semanas: pl.total }, equip), c = atual(pl, hoje);
    pl.lista = pl.lista.map((sem, s) => s < c ? sem : { ...sem, sessoes: sem.sessoes.map((x, i) => pl.feitas[`${s}-${i}`] ? x : novo.lista[s].sessoes[i]) });
    return pl;
  }
  // Semanas inteiras sem treino, sem prova marcada: devolve a semana de onde retomar
  function parou(pl, hoje) {
    const c = atual(pl, hoje);
    if (pl.prova || !c) return -1;
    let s = c;
    while (s > 0 && !pl.lista[s - 1].sessoes.some((_, i) => pl.feitas[`${s - 1}-${i}`])) s--;
    return s < c ? s : -1;
  }
  function retomar(pl, s, hoje) { pl.inicio = +somar(segunda(hoje), -7 * s); return pl; }

  window.Plano = { NIVEIS, FOCOS, FASES, TEXTO_LEVE, volume, ref, achar, minutos, criar, sessao, semana, atual, dataDe, proxima, marcar, responder, refazer, parou, retomar, inicioPara, semanasAte, lerData, diaDe, somar, segunda };
})();
