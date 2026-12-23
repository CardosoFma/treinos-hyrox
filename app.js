(function () {
  const app = document.getElementById('app');
  const EX = window.EXERCICIOS, TREINOS = window.TREINOS;
  const PREPARO = 10, DIA = 864e5;
  const $ = id => document.getElementById(id);
  let S = null; // sessão de treino em andamento

  // Peças compartilhadas pelos desenhos
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Letras.defs}</defs></svg>`);

  // ---------- Dados salvos no aparelho ----------
  const guardado = {
    ler(chave, padrao) { try { const v = JSON.parse(localStorage.getItem(chave)); return v == null ? padrao : v; } catch (e) { return padrao; } },
    gravar(chave, v) { try { localStorage.setItem(chave, JSON.stringify(v)); return true; } catch (e) { return false; } },
    apagar(chave) { try { localStorage.removeItem(chave); } catch (e) {} }
  };
  let historico = guardado.ler('historico', []);
  let som = guardado.ler('som', true) !== false;
  let mover = guardado.ler('mover', !matchMedia('(prefers-reduced-motion: reduce)').matches) === true;
  let filtro = guardado.ler('filtro', { nivel: '' });
  let equip = guardado.ler('equipamentos', null); // null: a pessoa ainda não escolheu
  if (!Array.isArray(equip)) equip = null;
  const originais = new Set(); // treinos em que a pessoa preferiu a versão sem trocas

  // ---------- Utilidades ----------
  const dur = p => p.seg || p.estimado || 0;
  const minutos = tr => Math.round(tr.passos.reduce((s, p) => s + dur(p), 0) / 60);
  const relogio = seg => {
    const h = Math.floor(seg / 3600), m = Math.floor(seg % 3600 / 60), s = seg % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
  };
  const alvo = p => p.meta || relogio(p.seg);
  const falaTempo = s => {
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60;
    return [h && `${h} ${h > 1 ? 'horas' : 'hora'}`, m && `${m} ${m > 1 ? 'minutos' : 'minuto'}`, r && `${r} ${r > 1 ? 'segundos' : 'segundo'}`].filter(Boolean).join(' e ');
  };
  const dataCurta = ms => new Date(ms).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '');
  const temMeta = t => t.passos.some(p => p.meta);
  // Registros comparáveis: mesmo treino, sem mudança na lista de passos
  const registros = t => historico.filter(h => h.id === t.id && h.passos === t.passos.length && Equip.assinatura(h.trocas) === Equip.assinatura(t.trocas));
  const planoDe = t => equip ? Equip.plano(t, equip) : { estado: 'pronto', treino: t, faltam: [] };
  const atual = t => originais.has(t.id) ? t : planoDe(t).treino;
  const nomesDe = lista => Equip.juntar(lista.map(e => e.curto));
  const melhor = t => registros(t).filter(h => !h.pulou).reduce((m, h) => !m || h.total < m.total ? h : m, null);
  const parcialDe = (h, n) => { const x = h && h.parciais.find(p => p[0] === n); return x ? x[1] : 0; };
  // Silhueta do treino: largura é tempo, altura é esforço
  const perfil = (passos, cls = '') => `<div class="perfil ${cls}" aria-hidden="true">${passos.map(p =>
    `<i class="${EX[p.ex].tipo}" style="flex-grow:${dur(p)}"></i>`).join('')}</div>`;
  const capa = t => t.capa || t.passos.map(p => p.ex).find(e => EX[e].tipo === 'estacao') || 'corrida';
  const ICONES = {
    fechar: 'M5 5L19 19M19 5L5 19', voltar: 'M15 4L7 12L15 20', anterior: 'M18 5V19L8 12ZM6 5V19', pausa: 'M8 5V19M16 5V19', tocar: 'M7 4V20L20 12Z',
    som: 'M4 9V15H8L13 19V5L8 9ZM16.5 9Q18.5 12 16.5 15M19 6.5Q23 12 19 17.5', mudo: 'M4 9V15H8L13 19V5L8 9ZM17 9.5L22 14.5M22 9.5L17 14.5',
    historico: 'M12 7V12L15.5 14M4 12A8 8 0 1 0 7 5.8M7 2.5V6H3.5', seguir: 'M4 12H20M13 5L20 12L13 19', enviar: 'M12 15V3M7 8L12 3L17 8M5 13V20H19V13'
  };
  const icone = n => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONES[n]}"/></svg>`;

  // ---------- Demonstração: movimento ou posições paradas ----------
  const imagensDe = ex => ex.imagens ? ex.imagens.map(u => `<img src="${u}" alt="">`) : desenhoPoses(ex.desenho);
  function demo(chave, cls = '') {
    const ex = EX[chave];
    const parado = `<span class="poses">${imagensDe(ex).map((img, i) => `<span class="pose">${img}<small>${ex.legendas[i] || ''}</small></span>`).join('')}</span>`;
    if (ex.imagens) return `<div class="demo ${cls}">${parado}</div>`;
    return `<button type="button" class="demo ${cls}" data-ex="${chave}" data-cls="${cls}" aria-label="${ex.nome}: ${ex.legendas.join(', ')}. ${mover ? 'Ver posições paradas' : 'Ver movimento'}">
      ${mover ? '<span class="movimento"><span class="tela"></span><small></small></span>' : parado}<span class="modo">${mover ? 'Ver posições' : 'Ver movimento'}</span></button>`;
  }
  app.addEventListener('click', e => {
    const b = e.target.closest('button.demo');
    if (!b) return;
    mover = !mover;
    guardado.gravar('mover', mover);
    const chave = b.dataset.ex;
    app.querySelectorAll('button.demo').forEach(x => { x.outerHTML = demo(x.dataset.ex, x.dataset.cls); });
    const novo = [...app.querySelectorAll('button.demo')].find(x => x.dataset.ex === chave && x.offsetParent);
    if (novo) novo.focus({ preventScroll: true });
    animar();
  });
  let quadro = 0, ultimo = 0;
  function animar() {
    cancelAnimationFrame(quadro);
    const pintar = (f, agora) => {
      const chave = f.dataset.fig || f.closest('.demo').dataset.ex, pose = pintarFigura(f.querySelector(".tela"), EX[chave].desenho, mover ? agora : null);
      const leg = f.querySelector('small'), txt = EX[chave].legendas[pose];
      if (leg && leg.textContent !== txt) leg.textContent = txt;
    };
    const passo = agora => {
      const figs = app.querySelectorAll('.movimento');
      if (!figs.length) return;
      if (agora - ultimo > 30) {
        ultimo = agora;
        figs.forEach(f => {
          if (S && S.pausa && f.querySelector("[data-k]")) return;
          if (!f.offsetParent) return; // dentro de um item fechado
          const r = f.getBoundingClientRect();
          if (r.bottom > 0 && r.top < innerHeight) pintar(f, agora);
        });
      }
      quadro = requestAnimationFrame(passo);
    };
    app.querySelectorAll('.movimento').forEach(f => pintar(f, performance.now()));
    quadro = requestAnimationFrame(passo);
  }

  // ---------- Avisos: voz, bipe, vibração, tela acesa ----------
  let audio = null, trava = null;
  const calar = () => { if (window.speechSynthesis) speechSynthesis.cancel(); };
  function falar(texto) {
    if (!som || !window.speechSynthesis) return;
    calar();
    const f = new SpeechSynthesisUtterance(texto);
    f.lang = 'pt-BR';
    const voz = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-') === 'pt-BR');
    if (voz) f.voice = voz;
    speechSynthesis.speak(f);
  }
  function ligarAudio() { // precisa ser chamado a partir de um toque
    const A = window.AudioContext || window.webkitAudioContext;
    if (!audio && A) audio = new A();
    if (audio && audio.state !== 'running') audio.resume().catch(() => {});
  }
  function bipe(freq, seg) {
    if (!som || !audio) return;
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + seg);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + seg);
  }
  const vibrar = v => { if (navigator.vibrate) navigator.vibrate(v); };
  async function manterTela() {
    if (!S || !navigator.wakeLock || document.hidden) return;
    try {
      const nova = await navigator.wakeLock.request('screen');
      if (S) trava = nova; else nova.release();
    } catch (e) {}
  }
  function soltarTela() { if (trava) trava.release().catch(() => {}); trava = null; }
  const barra = cor => document.querySelector('meta[name=theme-color]').setAttribute('content', cor);

  // ---------- Início ----------
  const tema = (nome, cor) => { document.body.dataset.tema = nome; barra(cor); };
  function semana() {
    if (!historico.length) return '';
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const desde = (hoje.getDay() + 6) % 7; // dias desde segunda-feira
    const dias = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((letra, i) => {
      const ini = new Date(hoje); ini.setDate(hoje.getDate() - desde + i);
      const fim = new Date(ini); fim.setDate(ini.getDate() + 1);
      return { letra, hoje: i === desde, n: historico.filter(h => h.quando >= +ini && h.quando < +fim).length };
    });
    const n = dias.reduce((s, d) => s + d.n, 0);
    return `<a class="semana" href="#/historico"><span>${n ? `${n} ${n > 1 ? 'treinos' : 'treino'} nesta semana` : 'Nenhum treino nesta semana'}</span>
      <span class="dias" aria-hidden="true">${dias.map(d => `<i class="${d.n ? 'feito' : ''} ${d.hoje ? 'hoje' : ''}">${d.letra}</i>`).join('')}</span></a>`;
  }
  function retomavel() {
    const r = guardado.ler('sessao', null);
    if (!r) return null;
    const base = TREINOS.find(x => x.id === r.id), t = base && Equip.versao(base, r.trocas);
    if (!t || r.passos !== t.passos.length || Date.now() - r.visto > DIA / 4) { guardado.apagar('sessao'); return null; }
    return { r, t };
  }
  const vezes = t => historico.filter(h => h.id === t.id).length;
  // Com equipamentos escolhidos: primeiro os que usam o que a pessoa tem, depois os adaptados e os só com o corpo
  function filtrados() {
    const planos = TREINOS.filter(t => !filtro.nivel || t.nivel === filtro.nivel).map(planoDe);
    const ordem = p => p.estado === 'adaptado' ? 1 : Equip.usados(p.treino.passos).length ? 0 : 2;
    return { pode: equip ? planos.filter(p => p.estado !== 'falta').sort((a, b) => ordem(a) - ordem(b)) : planos, falta: planos.filter(p => p.estado === 'falta') };
  }
  function menuEquip() {
    const tem = equip && Equip.LISTA.filter(e => equip.includes(e.id)), n = tem ? tem.length : 0;
    const txt = !equip ? 'Marque o que você tem e veja os treinos que dá para fazer' : !n ? 'Só o peso do corpo' : n > 3 ? `${tem.slice(0, 2).map(e => e.nome).join(', ')} e mais ${n - 2}` : Equip.juntar(tem.map((e, i) => i ? e.curto : e.nome));
    return `<a class="abrir-equip" href="#/equipamentos"><span><b>${equip ? 'Seus equipamentos' : 'Quais equipamentos você tem?'}</b><small>${txt}</small></span>${icone('seguir')}</a>`;
  }
  function destaque(v) {
    if (v) {
      const p = v.t.passos[Math.max(0, v.r.i - 1)];
      return `<section class="capa estacao"><div class="fundo">${Letras.numero(relogio(Math.max(0, Math.floor((v.r.visto - v.r.zero) / 1000))), 26)}</div>
        <div class="movimento" data-fig="${EX[p.ex].tipo === 'descanso' ? capa(v.t) : p.ex}"><div class="tela"></div></div>
        <div class="texto"><p>Treino interrompido no passo ${Math.max(1, v.r.i)} de ${v.t.passos.length}</p><h2>${Letras.html(v.t.nome, 20)}</h2>
        <div class="dupla"><button class="botao" id="retomar">Continuar</button><button class="botao vazio" id="descartar">Descartar</button></div></div></section>`;
    }
    const t = filtrados().pode.map(p => p.treino).reduce((m, x) => vezes(x) < vezes(m) ? x : m);
    return `<a class="capa estacao" href="#/treino/${t.id}"><div class="fundo">${Letras.numero(String(minutos(t)), 30)}</div>
      <div class="movimento" data-fig="${capa(t)}"><div class="tela"></div></div>
      <div class="texto"><p>${equip ? 'Sugestão para o que você tem' : historico.length ? 'Seu próximo treino' : 'Comece por aqui'}</p><h2>${Letras.html(t.nome, 20)}</h2>
      <p class="ir">${minutos(t)} minutos, ${t.nivel.toLowerCase()} ${icone('seguir')}</p></div></a>`;
  }
  function telaInicio() {
    const v = retomavel();
    const grupo = (campo, nome, ops) => `<div class="filtro" role="group" aria-label="${nome}">${ops.map(([valor, txt]) =>
      `<button type="button" data-campo="${campo}" data-valor="${valor}" aria-pressed="${filtro[campo] === valor}">${txt}</button>`).join('')}</div>`;
    tema('inicio', '#ff5a36');
    app.innerHTML = `<header class="cabeca"><h1>${Letras.html('Treinos HYROX', 19)}</h1><a class="redondo" href="#/historico" aria-label="Histórico">${icone('historico')}</a></header>
      <div id="capa">${destaque(v)}</div>
      <div class="pagina">${semana()}${menuEquip()}
      <div class="filtros">
        ${grupo('nivel', 'Nível', [['', 'Todos'], ['Iniciante', 'Iniciante'], ['Intermediário', 'Médio'], ['Avançado', 'Avançado']])}
      </div>
      <div id="lista"></div></div>`;
    listar();
    app.querySelectorAll('.filtro button').forEach(b => b.onclick = () => {
      filtro[b.dataset.campo] = b.dataset.valor;
      guardado.gravar('filtro', filtro);
      b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      listar();
      if (!v) { $('capa').innerHTML = destaque(); animar(); }
    });
    if (v) {
      $('retomar').onclick = () => { ligarAudio(); iniciar(v.t, v.r); history.pushState(null, '', `#/treino/${v.t.id}/agora`); };
      $('descartar').onclick = () => { guardado.apagar('sessao'); telaInicio(); };
    }
    animar();
  }
  function listar() {
    const { pode, falta } = filtrados();
    const item = ({ estado, treino: t, faltam }) => {
      const n = vezes(t), m = temMeta(t) && melhor(t);
      const feito = n ? `<p class="feito">Feito ${n} ${n > 1 ? 'vezes' : 'vez'}${m ? `, melhor tempo ${relogio(m.total)}` : ''}</p>` : '';
      const k = Object.keys(t.trocas || {}).length;
      const nota = estado === 'falta' ? `<p class="nota">${faltam.length > 1 ? 'Faltam' : 'Falta'} ${nomesDe(faltam)}</p>` : k ? `<p class="nota">Adaptado com ${k} ${k > 1 ? 'trocas' : 'troca'}</p>` : '';
      return `<li><a href="#/treino/${t.id}"><span class="min"><span class="sr">${minutos(t)} minutos</span>${Letras.numero(String(minutos(t)), 14)}</span>
        <div><h2>${Letras.html(t.nome, 18)}</h2><p>${t.nivel}. ${t.resumo}</p>${nota}${feito}${perfil(t.passos)}</div></a></li>`;
    };
    const lista = l => `<ul class="treinos">${l.map(item).join('')}</ul>`;
    $('lista').innerHTML = lista(pode) + (falta.length ? `<details class="fora"><summary>${falta.length > 1 ? `Outros ${falta.length} treinos pedem` : 'Outro treino pede'} mais equipamento</summary>${lista(falta)}</details>` : '');
  }

  // ---------- Equipamentos ----------
  function telaEquip() {
    tema('equipamentos', '#0b3028');
    const marcados = new Set(equip || []);
    const grupos = [...new Set(Equip.LISTA.map(e => e.grupo))];
    app.innerHTML = `<div class="pagina detalhe">
      <a class="redondo" href="#/" aria-label="Todos os treinos">${icone('voltar')}</a>
      <div class="abre"><h1>${Letras.html('Seus equipamentos', 22)}</h1><p class="sub">Marque o que você tem. Se faltar algo, o app troca por um exercício parecido quando dá.</p></div>
      <div class="filtro conjuntos" role="group" aria-label="Marcar de uma vez">${Equip.CONJUNTOS.map((c, i) => `<button type="button" data-i="${i}">${c.nome}</button>`).join('')}</div>
      ${grupos.map(g => `<fieldset class="equip"><legend>${Letras.html(g, 17)}</legend>${Equip.LISTA.filter(e => e.grupo === g).map(e =>
        `<label><span class="mini">${desenhoCapa(e.figura)}</span><span><b>${e.nome}</b>${e.nota ? `<small>${e.nota}</small>` : ''}</span><input type="checkbox" value="${e.id}"></label>`).join('')}</fieldset>`).join('')}
      <button type="button" class="ligacao" id="sem-equip" hidden>Não filtrar por equipamento</button>
      <div class="rodape"><p id="conta" role="status"></p><button class="botao" id="ver">Ver treinos sugeridos</button></div></div>`;
    const caixas = [...app.querySelectorAll('.equip input')], botoes = [...app.querySelectorAll('.conjuntos button')];
    const mostrar = () => {
      const lista = [...marcados], planos = TREINOS.map(t => Equip.plano(t, lista)), n = e => planos.filter(p => p.estado === e).length, a = n('adaptado');
      caixas.forEach(c => { c.checked = marcados.has(c.value); });
      botoes.forEach((b, i) => { const { itens } = Equip.CONJUNTOS[i]; b.setAttribute('aria-pressed', !!equip && itens.length === marcados.size && itens.every(x => marcados.has(x))); });
      $('conta').textContent = `${n('pronto')} treinos prontos${a ? ` e ${a} ${a > 1 ? 'adaptados' : 'adaptado'}` : ''}`;
      $('sem-equip').hidden = !equip;
    };
    const salvar = () => {
      equip = Equip.LISTA.map(e => e.id).filter(id => marcados.has(id));
      originais.clear();
      guardado.gravar('equipamentos', equip);
      mostrar();
    };
    caixas.forEach(c => c.onchange = () => { marcados[c.checked ? 'add' : 'delete'](c.value); salvar(); });
    botoes.forEach((b, i) => b.onclick = () => { marcados.clear(); Equip.CONJUNTOS[i].itens.forEach(x => marcados.add(x)); salvar(); });
    $('ver').onclick = () => { salvar(); location.hash = '#/'; };
    $('sem-equip').onclick = () => { equip = null; originais.clear(); guardado.apagar('equipamentos'); location.hash = '#/'; };
    mostrar();
  }

  // ---------- Detalhe ----------
  // Junta rodadas iguais: "Rodada 1 de 3", "2 de 3"... viram um bloco só
  function grupos(t) {
    const lista = [];
    t.passos.forEach(p => {
      const u = lista[lista.length - 1];
      if (u && u.nome === p.rodada) u.passos.push(p); else lista.push({ nome: p.rodada, passos: [p] });
    });
    const juntos = [];
    lista.forEach((g, i) => {
      const m = /^(.*?),? ?rodada (\d+) de (\d+)$/i.exec(g.nome || '');
      if (!m) { juntos.push({ ...g, titulo: g.nome || (lista.length === 1 ? 'Sequência' : i ? 'Para terminar' : 'Aquecimento') }); return; }
      const passos = [...g.passos];
      const entre = passos.length > 1 && passos[passos.length - 1].ex === 'descanso' ? passos.pop().seg : 0;
      const u = juntos[juntos.length - 1];
      if (u && u.base === m[1] && u.total === m[3]) { u.entre = u.entre || entre; return; }
      juntos.push({ base: m[1], total: m[3], passos, entre, titulo: `${m[1] ? m[1] + ' ' : ''}${m[3]} rodadas` });
    });
    return juntos;
  }
  // Diz o que foi trocado ou o que falta, e deixa a pessoa escolher a versão
  function avisoEquip(base) {
    const { estado, treino, faltam } = planoDe(base);
    if (estado === 'pronto') return '';
    const mudar = '<a class="ligacao" href="#/equipamentos">Mudar equipamentos</a>';
    if (estado === 'falta') return `<section class="aviso"><p><b>${faltam.length > 1 ? 'Faltam' : 'Falta'} ${nomesDe(faltam)}</b></p><p>Este treino depende disso, então ele aparece na versão original.</p>${mudar}</section>`;
    if (originais.has(base.id)) return `<section class="aviso"><p><b>Versão original</b></p><p>Pede ${nomesDe(faltam)}.</p><button type="button" class="ligacao" id="trocar-versao">Usar a versão adaptada</button></section>`;
    return `<section class="aviso"><p><b>Adaptado ao que você tem</b></p><ul>${Object.entries(treino.trocas).map(([de, para]) => `<li>${EX[para].nome} <small>no lugar de ${EX[de].nome}</small></li>`).join('')}</ul>
      <button type="button" class="ligacao" id="trocar-versao">Ver a versão original</button></section>`;
  }
  function telaDetalhe(base) {
    const t = atual(base);
    const item = p => {
      const ex = EX[p.ex];
      if (ex.tipo === 'descanso') return `<div class="pausa"><span>Descanso</span><span>${alvo(p)}</span></div>`;
      return `<details><summary><span class="mini">${ex.imagens ? imagensDe(ex)[0] : desenhoCapa(ex.desenho)}</span><span><b>${ex.nome}</b>${p.carga ? `<small>${p.carga}</small>` : ''}</span><span class="qt">${alvo(p)}</span></summary>
        <div class="palco ${ex.tipo}">${demo(p.ex)}</div><p>${ex.dica}</p></details>`;
    };
    const m = temMeta(t) && melhor(t), u = registros(t)[0];
    tema('detalhe', '#0b3028');
    app.innerHTML = `<div class="pagina detalhe">
      <a class="redondo" href="#/" aria-label="Todos os treinos">${icone('voltar')}</a>
      <div class="abre"><h1>${Letras.html(t.nome, 22)}</h1><p class="sub">${t.resumo}</p></div>
      ${avisoEquip(base)}${perfil(t.passos, 'grande')}
      <dl class="dados"><div><dt>Duração</dt><dd>${minutos(t)} min</dd></div><div><dt>Nível</dt><dd>${t.nivel}</dd></div>
      ${m ? `<div><dt>Seu melhor</dt><dd>${relogio(m.total)}</dd></div>` : ''}${u ? `<div><dt>Última vez</dt><dd>${relogio(u.total)}, ${dataCurta(u.quando)}</dd></div>` : ''}
      <div class="largo"><dt>Equipamento</dt><dd>${Equip.juntar(Equip.usados(t.passos).map((e, i) => i ? e.curto : e.nome)) || 'Nenhum'}</dd></div></dl>
      ${grupos(t).map(g => `<section class="seq"><h2>${Letras.html(g.titulo, 17)}</h2>${g.entre ? `<p class="sub">${falaTempo(g.entre)} de descanso entre as rodadas</p>` : ''}${g.passos.map(item).join('')}</section>`).join('')}
      <div class="rodape"><button class="botao" id="iniciar">Iniciar treino</button></div>
    </div>`;
    if ($('trocar-versao')) $('trocar-versao').onclick = () => { if (!originais.delete(base.id)) originais.add(base.id); telaDetalhe(base); };
    $('iniciar').onclick = () => { ligarAudio(); location.hash = `#/treino/${t.id}/agora`; };
    app.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { if (d.open) animar(); }));
    animar();
  }

  // ---------- Treino ----------
  // Todo o tempo é calculado pelo relógio do aparelho, então não atrasa se a tela apagar.
  function iniciar(t, r) {
    carregarFiguras([...new Set(t.passos.map(p => EX[p.ex].desenho).filter(Boolean))]);
    const agora = Date.now();
    S = { treino: t, passos: [{ ex: 'preparo', seg: PREPARO }, ...t.passos], i: 0, inicio: agora, zero: agora + PREPARO * 1000, pausa: 0, parciais: [], ditos: {}, visto: 0, timer: 0, antes: registros(t)[0] || null };
    if (r) { // retoma do último instante salvo
      const salto = agora - r.visto;
      Object.assign(S, { i: r.i, inicio: r.inicio + salto, zero: r.zero + salto, parciais: r.parciais });
    }
    manterTela();
    entrarNoPasso();
    S.timer = setInterval(tique, 100);
  }
  function salvarSessao() {
    S.visto = Date.now();
    guardado.gravar('sessao', { id: S.treino.id, trocas: S.treino.trocas, passos: S.treino.passos.length, i: S.i, inicio: S.inicio, zero: S.zero, parciais: S.parciais, visto: S.pausa || S.visto });
  }
  function encerrar() {
    if (!S) return;
    clearInterval(S.timer);
    S = null;
    guardado.apagar('sessao');
    soltarTela();
    calar();
  }

  function entrarNoPasso() {
    S.ditos = {};
    desenharTreino();
    salvarSessao();
    const p = S.passos[S.i], prox = S.passos[S.i + 1];
    if (p.ex === 'preparo') falar(`Prepare-se. Primeiro exercício: ${EX[prox.ex].nome}, ${prox.meta || falaTempo(prox.seg)}.`);
    else {
      bipe(1175, 0.5); vibrar(400);
      if (p.ex === 'descanso') falar(`Descanso, ${falaTempo(p.seg)}. Próximo: ${EX[prox.ex].nome}${prox.meta ? ', ' + prox.meta : ''}.`);
      else falar(`${EX[p.ex].nome}, ${p.meta || falaTempo(p.seg)}.${prox ? '' : ' Último passo.'}`);
    }
    tique();
  }

  // quando: instante em que o passo terminou. Devolve false se o treino acabou.
  function fecharPasso(quando) {
    const p = S.passos[S.i], ms = quando - S.inicio;
    if (S.i === 0) S.zero = quando;
    else S.parciais.push({ n: S.i - 1, seg: Math.round(ms / 1000), pulou: !!p.seg && p.ex !== 'descanso' && ms < p.seg * 1000 - 1000 });
    S.inicio = quando;
    if (S.i + 1 >= S.passos.length) { concluir(quando); return false; }
    S.i++;
    return true;
  }
  function avancar() {
    if (S.pausa) alternarPausa();
    if (fecharPasso(Date.now())) entrarNoPasso();
  }
  function voltarPasso() {
    if (S.i < 2) return;
    if (S.pausa) alternarPausa();
    S.parciais.pop();
    S.i--;
    S.inicio = Date.now();
    entrarNoPasso();
  }
  function alternarPausa() {
    const agora = Date.now();
    if (S.pausa) { S.inicio += agora - S.pausa; S.zero += agora - S.pausa; S.pausa = 0; }
    else { S.pausa = agora; calar(); }
    app.firstElementChild.classList.toggle('pausado', !!S.pausa);
    $('pausar').innerHTML = icone(S.pausa ? 'tocar' : 'pausa');
    $('pausar').setAttribute('aria-label', S.pausa ? 'Retomar' : 'Pausar');
    salvarSessao();
    tique();
  }

  function tique() {
    if (!S) return;
    const agora = S.pausa || Date.now();
    let mudou = false;
    // Recupera os passos vencidos enquanto o app esteve em segundo plano
    while (S.passos[S.i].seg && agora >= S.inicio + S.passos[S.i].seg * 1000) {
      if (!fecharPasso(S.inicio + S.passos[S.i].seg * 1000)) return;
      mudou = true;
    }
    if (mudou) return entrarNoPasso();
    const p = S.passos[S.i], ms = agora - S.inicio;
    const seg = p.seg ? Math.ceil((p.seg * 1000 - ms) / 1000) : Math.floor(ms / 1000);
    // Tempo que falta ou, nas metas, o seu tempo da última vez
    const base = p.seg || parcialDe(S.antes, S.i - 1), gasto = base ? Math.min(1, ms / (base * 1000)) : 0;

    // Os números engrossam conforme o tempo acaba
    const txt = relogio(seg), peso = base ? (p.seg && seg <= 3 ? 30 : 11 + 17 * gasto * gasto) : 17;
    if (S.txt !== txt || Math.abs(S.peso - peso) > 0.25) {
      S.peso = peso;
      $('numeros').innerHTML = Letras.numero(txt, peso);
      if (S.txt !== txt) { S.txt = txt; $('relogio').textContent = txt; $('numeros').classList.toggle('longo', txt.length > 4); }
    }
    $('total').textContent = relogio(Math.max(0, Math.floor((agora - S.zero) / 1000)));
    $('cor').style.transform = `scaleY(${base ? (1 - gasto).toFixed(4) : 1})`; // a cor escorre

    if (S.pausa) return;
    if (Date.now() - S.visto > 2000) salvarSessao();
    const uma = (chave, fn) => { if (!S.ditos[chave]) { S.ditos[chave] = true; fn(); } };
    if (!p.seg || p.ex === 'preparo' && seg > 3) return;
    if (seg <= 3 && seg > 0) uma(seg, () => { bipe(784, 0.15); vibrar(80); });
    else if (seg === 10 && p.seg >= 30) uma('dez', () => falar(p.ex === 'descanso' ? `Dez segundos para ${EX[S.passos[S.i + 1].ex].nome}.` : 'Dez segundos.'));
    else if (p.seg >= 60 && p.ex !== 'descanso' && seg === Math.floor(p.seg / 2)) uma('meio', () => falar('Metade.'));
  }

  const FUNDO = { estacao: '#e0401f', corrida: '#0a2a23', descanso: '#e4e9f1', preparo: '#d3d9d2' };
  const faseDe = p => p.ex === 'preparo' ? 'preparo' : EX[p.ex].tipo;
  function desenharTreino() {
    const p = S.passos[S.i], prox = S.passos[S.i + 1];
    const parado = p.ex === 'preparo' || p.ex === 'descanso';
    const ref = parado ? prox : p; // no descanso, mostra o que vem a seguir
    const ex = EX[ref.ex], fase = faseDe(p);
    const linha = p.ex === 'preparo' ? 'Prepare-se para' : p.ex === 'descanso' ? 'Descanso. A seguir' : (p.rodada || `Passo ${S.i} de ${S.passos.length - 1}`);
    const antes = p.meta && parcialDe(S.antes, S.i - 1);
    const veu = S.fase && S.fase !== fase ? `<div class="veu" style="background:${FUNDO[S.fase]}"></div>` : '';
    S.fase = fase; S.txt = ''; S.peso = 0;
    tema('treino', FUNDO[fase]);
    app.innerHTML = `<div class="treino ${fase}"><div class="cor" id="cor"></div>${veu}
      <div class="topo"><button class="redondo" id="fechar" aria-label="Sair do treino">${icone('fechar')}</button><span class="total"><span class="sr">Tempo total</span> <span id="total"></span></span><button class="redondo" id="som" aria-pressed="${som}" aria-label="Som">${icone(som ? 'som' : 'mudo')}</button></div>
      ${perfil(S.treino.passos, 'andamento')}
      <div class="titulo"><p>${linha}</p><h1>${Letras.html(ex.nome, 21)}</h1><p class="meta"><b>${alvo(ref)}</b>${ref.carga ? `<span>${ref.carga}</span>` : ''}</p></div>
      ${demo(ref.ex, 'no-treino')}
      <div class="centro"><span class="sr" id="relogio" role="timer"></span><div id="numeros"></div>${antes ? `<p>Última vez <b>${relogio(antes)}</b></p>` : ''}</div>
      <p class="prox">${parado ? ex.dica : prox ? `Depois <b>${EX[prox.ex].nome}</b>, ${alvo(prox)}` : 'Último passo do treino'}</p>
      <div class="controles"><button class="redondo" id="anterior" aria-label="Voltar um passo" ${S.i < 2 ? 'disabled' : ''}>${icone('anterior')}</button><button class="redondo" id="pausar" aria-label="Pausar">${icone('pausa')}</button><button class="botao" id="avancar">${p.meta ? 'Concluir' : 'Pular'}</button></div>
    </div>`;
    app.querySelectorAll('.andamento i').forEach((f, n) => { f.classList.toggle('feito', n < S.i - 1); f.classList.toggle('atual', n === S.i - 1); });
    $('fechar').onclick = pedirSaida;
    $('anterior').onclick = voltarPasso;
    $('pausar').onclick = () => { ligarAudio(); alternarPausa(); };
    const nasceu = Date.now();
    $('avancar').onclick = () => { if (Date.now() - nasceu > 500) avancar(); }; // evita toque duplo
    $('som').onclick = e => {
      som = !som;
      guardado.gravar('som', som);
      if (som) ligarAudio(); else calar();
      e.currentTarget.innerHTML = icone(som ? 'som' : 'mudo');
      e.currentTarget.setAttribute('aria-pressed', som);
    };
    animar();
  }

  // ---------- Resultado ----------
  function linhas(t, parciais, antes) {
    const uteis = parciais.filter(([n]) => t.passos[n].ex !== 'descanso'), max = Math.max(1, ...uteis.map(x => x[1]));
    return `<ol class="parciais">${uteis.map(([n, seg]) => {
      const p = t.passos[n], a = p.meta && parcialDe(antes, n), dif = a ? seg - a : 0;
      const nota = a ? `<small class="${dif < 0 ? 'melhor' : ''}">${dif ? relogio(Math.abs(dif)) + (dif < 0 ? ' mais rápido' : ' mais lento') : 'igual à última vez'}</small>` : '';
      return `<li><span><b>${EX[p.ex].nome}</b><small>${[p.rodada, p.meta].filter(Boolean).join(', ')}</small></span><span class="qt">${relogio(seg)}${nota}</span><i class="${EX[p.ex].tipo}" style="width:${(seg / max * 100).toFixed(1)}%"></i></li>`;
    }).join('')}</ol>`;
  }

  function concluir(quando) {
    const { treino, parciais, zero, antes } = S;
    const total = Math.round((quando - zero) / 1000), rec = melhor(treino);
    const reg = { id: treino.id, nome: treino.nome, trocas: treino.trocas, quando, total, passos: treino.passos.length, pulou: parciais.some(p => p.pulou), parciais: parciais.map(p => [p.n, p.seg]) };
    encerrar();
    if (dialogo.open) dialogo.close();
    historico.unshift(reg);
    const salvou = guardado.gravar('historico', historico);
    history.replaceState(null, '', '#/treino/' + treino.id);
    let frase = 'Primeiro registro deste treino. Na próxima vez, você verá a comparação de cada parcial.', recorde = false;
    if (reg.pulou) frase = 'Você pulou parte de um exercício, então este tempo não conta para recorde.';
    else if (!temMeta(treino)) frase = `${registros(treino).length}ª vez neste treino.`;
    else if (rec && total < rec.total) { recorde = true; frase = `${relogio(rec.total - total)} mais rápido que o seu melhor tempo anterior.`; }
    else if (rec) frase = total === rec.total ? 'Igual ao seu recorde.' : `${relogio(total - rec.total)} acima do seu recorde, ${relogio(rec.total)}.`;
    tema('resultado', '#ff5a36');
    app.innerHTML = `<section class="final estacao"><div class="movimento" data-fig="${capa(treino)}"><div class="tela"></div></div>
        <div class="texto"><h1>${Letras.html(recorde ? 'Novo recorde' : 'Treino concluído', 21)}</h1><p>${treino.nome}</p>
        <div class="tempo-final"><span class="sr">${relogio(total)}</span>${Letras.numero(relogio(total), 24)}</div><p class="frase">${frase}</p>
        ${salvou ? '' : '<p class="frase">Não foi possível salvar este resultado neste navegador.</p>'}
        <div class="dupla"><button class="botao" id="compartilhar">${icone('enviar')} Compartilhar</button><a class="botao vazio" href="#/">Ver treinos</a></div></div></section>
      <div class="pagina"><h2 class="sec">${Letras.html('Parciais', 17)}</h2>${linhas(treino, reg.parciais, antes)}</div>`;
    $('compartilhar').onclick = () => compartilhar(treino, reg, recorde);
    scrollTo(0, 0);
    animar();
    bipe(1175, 0.8); vibrar([300, 100, 300]);
    falar(`Treino concluído em ${falaTempo(total) || 'zero segundos'}. ${recorde ? 'Novo recorde!' : 'Parabéns!'}`);
  }

  // ---------- Cartão para compartilhar ----------
  function cartao(t, reg, recorde, foto) {
    const tinta = '#1d0c07', giz = '#f6f5f0', L = 80, W = 920;
    const tempo = relogio(reg.total), cap = Math.min(290, W * 100 / Letras.compor(tempo, 25).W);
    const nome = []; // quebra o nome em linhas
    t.nome.split(' ').forEach(p => {
      const u = nome[nome.length - 1];
      if (u && Letras.compor(u + ' ' + p, 20).W * 0.6 <= W) nome[nome.length - 1] = u + ' ' + p; else nome.push(p);
    });
    const yNome = 1138 - (nome.length - 1) * 88, yTempo = yNome - cap - 56;
    const soma = t.passos.reduce((s, p) => s + dur(p), 0), ALT = { estacao: 60, corrida: 36, descanso: 12 };
    let x = L;
    const barras = t.passos.map(p => { const w = dur(p) / soma * W, h = ALT[EX[p.ex].tipo], r = `<rect x="${x.toFixed(1)}" y="${1290 - h}" width="${Math.max(1, w - 3).toFixed(1)}" height="${h}" fill="${tinta}" opacity="${EX[p.ex].tipo === 'descanso' ? 0.45 : 1}"/>`; x += w; return r; }).join('');
    const G = figuraGrande(EX[capa(t)].desenho), esc = Math.min(840 / G.w, (yTempo - 96) / G.h), gw = G.w * esc, gh = G.h * esc;
    const fig = `<image href="${foto || G.url}" x="${(600 - gw / 2).toFixed(1)}" y="${(yTempo + 24 - gh).toFixed(1)}" width="${gw.toFixed(1)}" height="${gh.toFixed(1)}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
      <style>.traco path{fill:none;stroke-linejoin:miter;stroke-miterlimit:5}</style><defs>${Letras.defs}</defs><rect width="1080" height="1350" fill="#ff5a36"/><rect y="${yTempo + cap * 0.5}" width="1080" height="1350" fill="#e0401f" opacity=".55"/>
      ${fig}${Letras.grupo('Treinos HYROX', L, 84, 30, 20, giz)}${Letras.grupo(new Date(reg.quando).toLocaleDateString('pt-BR').replace(/\//g, '-'), L, 138, 22, 15, giz)}
      ${recorde ? Letras.grupo('Novo', L, yTempo - 150, 40, 24, giz) + Letras.grupo('recorde', L, yTempo - 96, 40, 24, giz) : ''}
      ${Letras.grupo(tempo, L, yTempo, cap, 25, giz)}${nome.map((n, i) => Letras.grupo(n, L, yNome + i * 88, 56, 20, giz)).join('')}${barras}</svg>`;
  }
  async function compartilhar(t, reg, recorde) {
    const b = $('compartilhar');
    b.disabled = true;
    try {
      // A imagem precisa ir embutida no cartão
      const dados = await fetch(figuraGrande(EX[capa(t)].desenho).url).then(r => r.blob());
      const foto = await new Promise((ok, erro) => { const l = new FileReader(); l.onload = () => ok(l.result); l.onerror = erro; l.readAsDataURL(dados); });
      const url = URL.createObjectURL(new Blob([cartao(t, reg, recorde, foto)], { type: 'image/svg+xml' }));
      const img = new Image();
      await new Promise((ok, erro) => { img.onload = ok; img.onerror = erro; img.src = url; });
      const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
      c.getContext('2d').drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      const png = await new Promise(ok => c.toBlob(ok, 'image/png'));
      const arq = new File([png], `treino-${reg.id}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [arq] })) await navigator.share({ files: [arq] });
      else {
        const a = document.createElement('a'), u = URL.createObjectURL(png);
        a.href = u; a.download = arq.name; a.click();
        setTimeout(() => URL.revokeObjectURL(u), 5000);
      }
    } catch (e) {
      if (e.name !== 'AbortError') perguntar('A imagem não foi criada', 'Tente de novo. Se continuar, tire uma captura desta tela.', 'Fechar', '', null);
    }
    b.disabled = false;
  }
  window.cartaoDeTreino = cartao; // usado para gerar imagens de divulgação

  // ---------- Histórico ----------
  function telaHistorico() {
    tema('historico', '#0b3028');
    const soma = historico.reduce((s, h) => s + h.total, 0);
    app.innerHTML = `<div class="pagina detalhe"><a class="redondo" href="#/" aria-label="Todos os treinos">${icone('voltar')}</a>
      <div class="abre"><h1>${Letras.html('Histórico', 22)}</h1>
      <p class="sub">${historico.length ? `${historico.length} ${historico.length > 1 ? 'treinos' : 'treino'}, ${falaTempo(Math.max(60, Math.round(soma / 60) * 60))} no total. Os registros ficam só neste aparelho.` : 'Nenhum treino ainda. Quando você concluir um, ele aparece aqui com o tempo e as parciais.'}</p></div>
      ${historico.length ? '' : '<a class="botao" href="#/">Escolher um treino</a>'}
      <div class="seq hist">${historico.map(h => {
        const base = TREINOS.find(x => x.id === h.id && x.passos.length === h.passos), t = base && Equip.versao(base, h.trocas);
        const rec = t && temMeta(t) && melhor(t) === h;
        return `<details><summary><span><b>${h.nome}</b><small>${dataCurta(h.quando)}${h.trocas ? ', versão adaptada' : ''}</small>${rec ? '<small class="melhor">Seu melhor tempo</small>' : ''}</span><span class="grande"><span class="sr">${relogio(h.total)}</span>${Letras.numero(relogio(h.total), 15)}</span></summary>
          ${t ? linhas(t, h.parciais) : '<p>Este treino mudou desde então, e as parciais não estão mais disponíveis.</p>'}
          <button class="botao vazio apagar" data-quando="${h.quando}">Apagar registro</button></details>`;
      }).join('')}</div></div>`;
    app.querySelectorAll('.apagar').forEach(b => b.onclick = () => perguntar('Apagar este registro?', 'O tempo e as parciais não poderão ser recuperados.', 'Manter', 'Apagar', () => {
      historico = historico.filter(h => h.quando !== +b.dataset.quando);
      guardado.gravar('historico', historico);
      telaHistorico();
    }));
  }

  // ---------- Diálogo e navegação ----------
  const dialogo = $('dialogo');
  function perguntar(titulo, texto, nao, sim, acao) {
    if (dialogo.open) return;
    $('d-titulo').textContent = titulo; $('d-texto').textContent = texto;
    $('d-nao').textContent = nao; $('d-sim').textContent = sim; $('d-sim').hidden = !sim;
    $('d-nao').onclick = () => dialogo.close();
    $('d-sim').onclick = () => { dialogo.close(); acao(); };
    dialogo.showModal();
  }
  function pedirSaida() {
    perguntar('Sair do treino?', 'O tempo e as parciais deste treino serão perdidos.', 'Continuar treino', 'Sair', () => {
      const id = S && S.treino.id;
      encerrar();
      if (id) { history.replaceState(null, '', '#/treino/' + id); rota(); }
    });
  }

  function rota() {
    const [, pagina, id, agora] = location.hash.split('/');
    const t = TREINOS.find(x => x.id === id);
    if (S) { // botão voltar do celular durante o treino
      if (!(agora && t && t.id === S.treino.id)) { history.pushState(null, '', `#/treino/${S.treino.id}/agora`); pedirSaida(); }
      return;
    }
    if (dialogo.open) dialogo.close();
    if (pagina === 'historico') telaHistorico();
    else if (pagina === 'equipamentos') telaEquip();
    else if (t && agora) iniciar(atual(t));
    else if (t) telaDetalhe(t);
    else telaInicio();
    scrollTo(0, 0);
  }
  addEventListener('hashchange', rota);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (S) salvarSessao(); } else { manterTela(); tique(); }
  });
  // Recarregar no meio do treino volta ao início, onde dá para continuar: a voz exige um toque
  if (location.hash.endsWith('/agora')) history.replaceState(null, '', '#/');
  rota();

  // Uso sem internet, só na versão publicada (o arquivo único não tem manifesto)
  if (document.querySelector('link[rel=manifest]') && 'serviceWorker' in navigator && location.protocol.startsWith('http'))
    navigator.serviceWorker.register('sw.js').catch(() => {});
})();
