(function () {
  const app = document.getElementById('app');
  const EX = window.EXERCICIOS, TREINOS = window.TREINOS;
  const PREPARO = 10, DIA = 864e5;
  const $ = id => document.getElementById(id);
  let S = null; // sessão de treino em andamento

  // ---------- Dados salvos no aparelho ----------
  const guardado = {
    ler(chave, padrao) { try { const v = JSON.parse(localStorage.getItem(chave)); return v == null ? padrao : v; } catch (e) { return padrao; } },
    gravar(chave, v) { try { localStorage.setItem(chave, JSON.stringify(v)); return true; } catch (e) { return false; } },
    apagar(chave) { try { localStorage.removeItem(chave); } catch (e) {} }
  };
  let historico = guardado.ler('historico', []);
  let som = guardado.ler('som', true) !== false;
  let mover = guardado.ler('mover', false) === true;
  let filtro = guardado.ler('filtro', { local: '', nivel: '' });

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
  const dataCurta = ms => new Date(ms).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
  const temMeta = t => t.passos.some(p => p.meta);
  // Registros comparáveis: mesmo treino, sem mudança na lista de passos
  const registros = t => historico.filter(h => h.id === t.id && h.passos === t.passos.length);
  const melhor = t => registros(t).filter(h => !h.pulou).reduce((m, h) => !m || h.total < m.total ? h : m, null);
  const parcialDe = (h, n) => { const x = h && h.parciais.find(p => p[0] === n); return x ? x[1] : 0; };
  const perfil = (passos, cls = '') => `<div class="perfil ${cls}" aria-hidden="true">${passos.map(p =>
    `<i class="${EX[p.ex].tipo}" style="flex-grow:${dur(p)}"></i>`).join('')}</div>`;

  // ---------- Demonstração: posições paradas ou movimento ----------
  const imagensDe = ex => ex.imagens ? ex.imagens.map(u => `<img src="${u}" alt="">`) : desenhoPoses(ex.desenho);
  function demo(chave, cls = '') {
    const ex = EX[chave];
    const parado = `<div class="poses">${imagensDe(ex).map((img, i) =>
      `<figure>${img}<figcaption>${i + 1}. ${ex.legendas[i] || ''}</figcaption></figure>`).join('')}</div>`;
    if (ex.imagens) return `<div class="demo ${cls}">${parado}</div>`;
    return `<button type="button" class="demo ${cls}" data-ex="${chave}" data-cls="${cls}" aria-label="${ex.nome}: ${ex.legendas.join(', ')}. ${mover ? 'Ver posições' : 'Ver movimento'}">
      <span class="modo">${mover ? 'Ver posições' : '<svg viewBox="0 0 10 10" aria-hidden="true"><polygon points="1,0 10,5 1,10"/></svg>Mover'}</span>
      ${mover ? '<div class="poses"><figure class="movimento"><div></div><figcaption></figcaption></figure></div>' : parado}</button>`;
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
    if (!mover) return;
    const passo = agora => {
      const figs = app.querySelectorAll('.movimento');
      if (!figs.length || !mover) return;
      if (agora - ultimo > 30) {
        ultimo = agora;
        if (!(S && S.pausa)) figs.forEach(f => {
          if (!f.offsetParent) return; // dentro de um item fechado
          const chave = f.closest('.demo').dataset.ex, m = desenhoMovimento(EX[chave].desenho, agora);
          f.firstElementChild.innerHTML = m.svg;
          const txt = EX[chave].legendas[m.pose];
          if (f.lastElementChild.textContent !== txt) f.lastElementChild.textContent = txt;
        });
      }
      quadro = requestAnimationFrame(passo);
    };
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
    return `<a class="semana" href="#/historico"><span class="dias" aria-hidden="true">${dias.map(d =>
      `<i class="${d.n ? 'feito' : ''} ${d.hoje ? 'hoje' : ''}">${d.letra}</i>`).join('')}</span>
      <span>${n ? `${n} ${n > 1 ? 'treinos' : 'treino'} nesta semana` : 'Nenhum treino nesta semana'}. <u>Ver histórico</u></span></a>`;
  }
  function retomavel() {
    const r = guardado.ler('sessao', null);
    if (!r) return null;
    const t = TREINOS.find(x => x.id === r.id);
    if (!t || r.passos !== t.passos.length || Date.now() - r.visto > DIA / 4) { guardado.apagar('sessao'); return null; }
    return { r, t };
  }
  function telaInicio() {
    const v = retomavel();
    const grupo = (campo, nome, ops) => `<div class="filtro" role="group" aria-label="${nome}">${ops.map(([valor, txt]) =>
      `<button type="button" data-campo="${campo}" data-valor="${valor}" aria-pressed="${filtro[campo] === valor}">${txt}</button>`).join('')}</div>`;
    app.innerHTML = `<div class="pagina">
      <h1>Treinos HYROX</h1>
      ${semana() || '<p class="sub">Escolha um treino. A voz avisa cada exercício e o relógio cuida do resto.</p>'}
      ${v ? `<div class="retomar"><h2>Treino interrompido</h2><p>${v.t.nome}, passo ${Math.max(1, v.r.i)} de ${v.t.passos.length}, aos ${relogio(Math.max(0, Math.floor((v.r.visto - v.r.zero) / 1000)))}.</p>
        <div class="dupla"><button class="botao" id="retomar">Continuar</button><button class="botao vazio" id="descartar">Descartar</button></div></div>` : ''}
      <div class="filtros">
        ${grupo('local', 'Local', [['', 'Todos'], ['Box', 'Box HYROX'], ['Academia', 'Academia'], ['Casa', 'Casa']])}
        ${grupo('nivel', 'Nível', [['', 'Todos'], ['Iniciante', 'Iniciante'], ['Intermediário', 'Médio'], ['Avançado', 'Avançado']])}
      </div>
      <ul class="treinos" id="lista"></ul>
      <div class="legenda"><span style="--c:var(--corrida)">Corrida</span><span style="--c:var(--estacao)">Estação</span><span style="--c:var(--descanso)">Descanso</span></div>
    </div>`;
    listar();
    app.querySelectorAll('.filtro button').forEach(b => b.onclick = () => {
      filtro[b.dataset.campo] = b.dataset.valor;
      guardado.gravar('filtro', filtro);
      b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      listar();
    });
    if (v) {
      $('retomar').onclick = () => { ligarAudio(); iniciar(v.t, v.r); history.pushState(null, '', `#/treino/${v.t.id}/agora`); };
      $('descartar').onclick = () => { guardado.apagar('sessao'); telaInicio(); };
    }
  }
  function listar() {
    const l = TREINOS.filter(t => (!filtro.local || t.local === filtro.local) && (!filtro.nivel || t.nivel === filtro.nivel));
    $('lista').innerHTML = l.map(t => {
      const n = historico.filter(h => h.id === t.id).length, m = temMeta(t) && melhor(t);
      const feito = n ? ` <b>Feito ${n} ${n > 1 ? 'vezes' : 'vez'}${m ? `, melhor ${relogio(m.total)}` : ''}.</b>` : '';
      return `<li><a href="#/treino/${t.id}"><div class="linha"><h2>${t.nome}</h2><span class="min">${minutos(t)} min</span></div>
        <p>${t.nivel}. ${t.resumo}${feito}</p>${perfil(t.passos)}</a></li>`;
    }).join('') || '<li class="nada">Nenhum treino com esses filtros.</li>';
  }

  // ---------- Detalhe ----------
  function telaDetalhe(t) {
    let rodada;
    const lista = t.passos.map(p => {
      const ex = EX[p.ex];
      const titulo = p.rodada !== rodada ? `<h3>${p.rodada || 'Para terminar'}</h3>` : '';
      rodada = p.rodada;
      if (ex.tipo === 'descanso') return titulo + `<div class="pausa"><span>Descanso</span><span>${alvo(p)}</span></div>`;
      return titulo + `<details><summary>${imagensDe(ex)[0]}<span><b>${ex.nome}</b>${p.carga ? `<small>${p.carga}</small>` : ''}</span><span class="qt">${alvo(p)}</span></summary>
        ${demo(p.ex)}<p>${ex.dica}</p></details>`;
    }).join('');
    const m = temMeta(t) && melhor(t), u = registros(t)[0];
    app.innerHTML = `<div class="pagina">
      <a class="voltar" href="#/">Todos os treinos</a>
      <h1>${t.nome}</h1><p class="sub">${t.resumo}</p>
      <dl class="dados"><dt>Nível</dt><dd>${t.nivel}</dd><dt>Duração</dt><dd>cerca de ${minutos(t)} minutos</dd><dt>Equipamento</dt><dd>${t.equipamento}</dd>
      ${m ? `<dt>Seu melhor</dt><dd>${relogio(m.total)}</dd>` : ''}${u ? `<dt>Última vez</dt><dd>${dataCurta(u.quando)}, ${relogio(u.total)}</dd>` : ''}</dl>
      ${perfil(t.passos)}
      <section class="seq"><h2>Sequência</h2><p class="sub">Toque em um exercício para ver a execução.</p>${lista}</section>
      <div class="rodape"><button class="botao" id="iniciar">Iniciar treino</button></div>
    </div>`;
    $('iniciar').onclick = () => { ligarAudio(); location.hash = `#/treino/${t.id}/agora`; };
    animar();
  }

  // ---------- Treino ----------
  // Todo o tempo é calculado pelo relógio do aparelho, então não atrasa se a tela apagar.
  function iniciar(t, r) {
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
    guardado.gravar('sessao', { id: S.treino.id, passos: S.treino.passos.length, i: S.i, inicio: S.inicio, zero: S.zero, parciais: S.parciais, visto: S.pausa || S.visto });
  }
  function encerrar() {
    if (!S) return;
    clearInterval(S.timer);
    S = null;
    guardado.apagar('sessao');
    soltarTela();
    calar();
    barra('#e6e8e3');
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
    $('pausar').textContent = S.pausa ? 'Retomar' : 'Pausar';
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
    const el = $('relogio'), txt = relogio(seg);
    if (el.textContent !== txt) { el.textContent = txt; el.classList.toggle('longo', txt.length > 4); }
    $('total').textContent = relogio(Math.max(0, Math.floor((agora - S.zero) / 1000)));

    // A cor escorre: tempo que falta ou, nas metas, o seu tempo da última vez
    const base = p.seg || parcialDe(S.antes, S.i - 1);
    $('cor').style.transform = `scaleY(${base ? Math.max(0, 1 - ms / (base * 1000)).toFixed(4) : 1})`;

    if (S.pausa) return;
    if (Date.now() - S.visto > 2000) salvarSessao();
    const uma = (chave, fn) => { if (!S.ditos[chave]) { S.ditos[chave] = true; fn(); } };
    if (!p.seg || p.ex === 'preparo' && seg > 3) return;
    if (seg <= 3 && seg > 0) uma(seg, () => { bipe(784, 0.15); vibrar(80); });
    else if (seg === 10 && p.seg >= 30) uma('dez', () => falar(p.ex === 'descanso' ? `Dez segundos para ${EX[S.passos[S.i + 1].ex].nome}.` : 'Dez segundos.'));
    else if (p.seg >= 60 && p.ex !== 'descanso' && seg === Math.floor(p.seg / 2)) uma('meio', () => falar('Metade.'));
  }

  const FRACAS = { estacao: '#ffb694', corrida: '#a9e3c7', descanso: '#c9e3f7', preparo: '#fae9a3' };
  function desenharTreino() {
    const p = S.passos[S.i], prox = S.passos[S.i + 1];
    const parado = p.ex === 'preparo' || p.ex === 'descanso';
    const ref = parado ? prox : p; // no descanso, mostra as imagens do que vem a seguir
    const ex = EX[ref.ex];
    const fase = p.ex === 'preparo' ? 'preparo' : EX[p.ex].tipo;
    const linha = p.ex === 'preparo' ? 'Prepare-se para' : p.ex === 'descanso' ? 'Descanso. A seguir' : (p.rodada || `Passo ${S.i} de ${S.passos.length - 1}`);
    const antes = p.meta && parcialDe(S.antes, S.i - 1);
    app.innerHTML = `<div class="treino ${fase}"><div class="cor" id="cor"></div>
      <div class="topo"><button id="fechar">Sair</button><span class="total" id="total" aria-label="Tempo total"></span><button id="som" aria-pressed="${som}">${som ? 'Som ligado' : 'Som desligado'}</button></div>
      ${perfil(S.treino.passos, 'andamento')}
      <div class="titulo"><div><p>${linha}</p><h1>${ex.nome}</h1></div><div class="meta">${alvo(ref)}${ref.carga ? `<small>${ref.carga}</small>` : ''}</div></div>
      ${demo(ref.ex, 'no-treino')}
      <div class="centro"><div class="relogio" id="relogio" role="timer"></div>${antes ? `<p>Última vez: <b>${relogio(antes)}</b></p>` : ''}</div>
      <p class="prox">${parado ? ex.dica : prox ? `Depois: <b>${EX[prox.ex].nome}</b>, ${alvo(prox)}` : 'Último passo do treino'}</p>
      <div class="controles"><button class="botao vazio" id="anterior" ${S.i < 2 ? 'disabled' : ''}>Voltar</button><button class="botao vazio" id="pausar">Pausar</button><button class="botao" id="avancar">${p.meta ? 'Concluir' : 'Pular'}</button></div>
    </div>`;
    barra(FRACAS[fase]);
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
      e.currentTarget.textContent = som ? 'Som ligado' : 'Som desligado';
      e.currentTarget.setAttribute('aria-pressed', som);
    };
    animar();
  }

  // ---------- Resultado ----------
  const linhas = (t, parciais, antes) => parciais.filter(([n]) => t.passos[n].ex !== 'descanso').map(([n, seg]) => {
    const p = t.passos[n], a = p.meta && parcialDe(antes, n), dif = a ? seg - a : 0;
    const nota = a ? `<small class="${dif < 0 ? 'melhor' : ''}">${dif ? relogio(Math.abs(dif)) + (dif < 0 ? ' mais rápido' : ' mais lento') : 'igual à última vez'}</small>` : '';
    return `<tr><td>${EX[p.ex].nome}<small>${[p.rodada, p.meta].filter(Boolean).join(', ')}</small></td><td>${relogio(seg)}${nota}</td></tr>`;
  }).join('');
  const tabela = corpo => `<table><thead><tr><th>Parcial</th><th>Tempo</th></tr></thead><tbody>${corpo}</tbody></table>`;

  function concluir(quando) {
    const { treino, parciais, zero, antes } = S;
    const total = Math.round((quando - zero) / 1000), rec = melhor(treino);
    const reg = { id: treino.id, nome: treino.nome, quando, total, passos: treino.passos.length, pulou: parciais.some(p => p.pulou), parciais: parciais.map(p => [p.n, p.seg]) };
    encerrar();
    dialogo.close();
    historico.unshift(reg);
    const salvou = guardado.gravar('historico', historico);
    history.replaceState(null, '', '#/treino/' + treino.id);
    let frase = 'Primeiro registro deste treino. Na próxima vez, você verá a comparação de cada parcial.', recorde = false;
    if (reg.pulou) frase = 'Você pulou parte de um exercício, então este tempo não conta para recorde.';
    else if (!temMeta(treino)) frase = `${registros(treino).length}ª vez neste treino.`;
    else if (rec && total < rec.total) { recorde = true; frase = `Novo recorde: ${relogio(rec.total - total)} mais rápido que o anterior.`; }
    else if (rec) frase = total === rec.total ? 'Igual ao seu recorde.' : `${relogio(total - rec.total)} acima do seu recorde, ${relogio(rec.total)}.`;
    app.innerHTML = `<div class="pagina"><h1>Treino concluído</h1><p class="sub">${treino.nome}</p>
      <div class="tempo-final ${recorde ? 'recorde' : ''}">${relogio(total)}</div><p class="frase">${frase}</p>
      ${salvou ? '' : '<p class="frase">Não foi possível salvar este resultado neste navegador.</p>'}
      ${tabela(linhas(treino, reg.parciais, antes))}
      <a class="botao bloco" href="#/">Voltar aos treinos</a></div>`;
    scrollTo(0, 0);
    bipe(1175, 0.8); vibrar([300, 100, 300]);
    falar(`Treino concluído em ${falaTempo(total) || 'zero segundos'}. ${recorde ? 'Novo recorde!' : 'Parabéns!'}`);
  }

  // ---------- Histórico ----------
  function telaHistorico() {
    app.innerHTML = `<div class="pagina"><a class="voltar" href="#/">Todos os treinos</a><h1>Histórico</h1>
      <p class="sub">${historico.length ? 'Os registros ficam só neste aparelho. Toque em um treino para ver as parciais.' : 'Nenhum treino ainda. Quando você concluir um, ele aparece aqui com o tempo e as parciais.'}</p>
      <div class="seq hist">${historico.map(h => {
        const t = TREINOS.find(x => x.id === h.id && x.passos.length === h.passos);
        const rec = t && temMeta(t) && melhor(t) === h;
        return `<details><summary><span><b>${h.nome}</b><small>${dataCurta(h.quando)}${rec ? ', seu melhor tempo' : ''}</small></span><span class="qt">${relogio(h.total)}</span></summary>
          ${t ? tabela(linhas(t, h.parciais)) : '<p>Este treino mudou desde então, e as parciais não estão mais disponíveis.</p>'}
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
    $('d-nao').textContent = nao; $('d-sim').textContent = sim;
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
      if (!(agora && t === S.treino)) { history.pushState(null, '', `#/treino/${S.treino.id}/agora`); pedirSaida(); }
      return;
    }
    if (dialogo.open) dialogo.close();
    if (pagina === 'historico') telaHistorico();
    else if (t && agora) iniciar(t);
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
