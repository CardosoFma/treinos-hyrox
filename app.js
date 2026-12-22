(function () {
  const app = document.getElementById('app');
  const EX = window.EXERCICIOS, TREINOS = window.TREINOS;
  const PREPARO = 10;
  let S = null; // sessão de treino em andamento

  // ---------- Utilidades ----------
  const dur = p => p.seg || p.estimado || 0;
  const minutos = tr => Math.round(tr.passos.reduce((s, p) => s + dur(p), 0) / 60);
  const relogio = seg => {
    const h = Math.floor(seg / 3600), m = Math.floor(seg % 3600 / 60), s = seg % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
  };
  const alvo = p => p.meta || relogio(p.seg);
  const falaTempo = s => {
    const m = Math.floor(s / 60), r = s % 60;
    return [m && `${m} ${m > 1 ? 'minutos' : 'minuto'}`, r && `${r} segundos`].filter(Boolean).join(' e ');
  };
  const imagensDe = ex => ex.imagens ? ex.imagens.map(u => `<img src="${u}" alt="">`) : desenhoPoses(ex.desenho);
  const poses = (ex, cls = '') => `<div class="poses ${cls}">${imagensDe(ex).map((img, i) =>
    `<figure>${img}<figcaption>${i + 1}. ${ex.legendas[i] || ''}</figcaption></figure>`).join('')}</div>`;
  const perfil = (passos, cls = '') => `<div class="perfil ${cls}" aria-hidden="true">${passos.map(p =>
    `<i class="${EX[p.ex].tipo}" style="flex-grow:${dur(p)}"></i>`).join('')}</div>`;

  // ---------- Avisos: voz, bipe, vibração, tela acesa ----------
  let audio = null, trava = null;
  let som = true;
  try { som = localStorage.getItem('som') !== 'nao'; } catch (e) {}

  function falar(texto) {
    if (!som || !window.speechSynthesis) return;
    speechSynthesis.cancel();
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

  // ---------- Telas ----------
  function telaInicio() {
    app.innerHTML = `<div class="pagina">
      <h1>Treinos HYROX</h1>
      <p class="sub">Escolha um treino. A voz avisa cada exercício e o relógio cuida do resto.</p>
      <ul class="treinos">${TREINOS.map(t => `<li><a href="#/treino/${t.id}">
        <div class="linha"><h2>${t.nome}</h2><span class="min">${minutos(t)} min</span></div>
        <p>${t.nivel}. ${t.resumo}</p>${perfil(t.passos)}</a></li>`).join('')}</ul>
      <div class="legenda"><span style="--c:var(--corrida)">Corrida</span><span style="--c:var(--estacao)">Estação</span><span style="--c:var(--descanso)">Descanso</span></div>
    </div>`;
  }

  function telaDetalhe(t) {
    let rodada;
    const lista = t.passos.map(p => {
      const ex = EX[p.ex];
      const titulo = p.rodada !== rodada ? `<h3>${p.rodada || 'Para terminar'}</h3>` : '';
      rodada = p.rodada;
      if (ex.tipo === 'descanso') return titulo + `<div class="pausa"><span>Descanso</span><span>${alvo(p)}</span></div>`;
      return titulo + `<details><summary>${imagensDe(ex)[0]}<span><b>${ex.nome}</b>${p.carga ? `<small>${p.carga}</small>` : ''}</span><span class="qt">${alvo(p)}</span></summary>
        ${poses(ex)}<p>${ex.dica}</p></details>`;
    }).join('');
    app.innerHTML = `<div class="pagina">
      <a class="voltar" href="#/">Todos os treinos</a>
      <h1>${t.nome}</h1><p class="sub">${t.resumo}</p>
      <dl class="dados"><dt>Nível</dt><dd>${t.nivel}</dd><dt>Duração</dt><dd>cerca de ${minutos(t)} minutos</dd><dt>Equipamento</dt><dd>${t.equipamento}</dd></dl>
      ${perfil(t.passos)}
      <section class="seq"><h2>Sequência</h2><p class="sub">Toque em um exercício para ver a execução.</p>${lista}</section>
      <div class="rodape"><button class="botao" id="iniciar">Iniciar treino</button></div>
    </div>`;
    document.getElementById('iniciar').onclick = () => { ligarAudio(); location.hash = `#/treino/${t.id}/agora`; };
  }

  // ---------- Treino ----------
  // Todo o tempo é calculado pelo relógio do aparelho, então não atrasa se a tela apagar.
  function iniciar(t) {
    const agora = Date.now();
    S = { treino: t, passos: [{ ex: 'preparo', seg: PREPARO }, ...t.passos], i: 0, inicio: agora, zero: agora + PREPARO * 1000, pausa: 0, parciais: [], bip: null, timer: 0 };
    manterTela();
    entrarNoPasso();
    S.timer = setInterval(tique, 100);
  }
  function encerrar() {
    if (!S) return;
    clearInterval(S.timer);
    S = null;
    soltarTela();
    if (window.speechSynthesis) speechSynthesis.cancel();
  }

  function entrarNoPasso() {
    S.bip = null;
    desenharTreino();
    const p = S.passos[S.i], prox = S.passos[S.i + 1];
    if (p.ex === 'preparo') falar(`Prepare-se. Primeiro exercício: ${EX[prox.ex].nome}, ${prox.meta || falaTempo(prox.seg)}.`);
    else {
      bipe(1175, 0.5); vibrar(400);
      if (p.ex === 'descanso') falar(`Descanso, ${falaTempo(p.seg)}. Próximo: ${EX[prox.ex].nome}${prox.meta ? ', ' + prox.meta : ''}.`);
      else falar(`${EX[p.ex].nome}, ${p.meta || falaTempo(p.seg)}.`);
    }
    tique();
  }

  // quando: instante em que o passo terminou. Devolve false se o treino acabou.
  function fecharPasso(quando) {
    const p = S.passos[S.i];
    if (S.i === 0) S.zero = quando;
    else S.parciais.push({ p, seg: Math.round((quando - S.inicio) / 1000) });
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
    else { S.pausa = agora; if (window.speechSynthesis) speechSynthesis.cancel(); }
    app.firstElementChild.classList.toggle('pausado', !!S.pausa);
    document.getElementById('pausar').textContent = S.pausa ? 'Retomar' : 'Pausar';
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
    const el = document.getElementById('relogio');
    const txt = relogio(seg);
    if (el.textContent !== txt) { el.textContent = txt; el.classList.toggle('longo', txt.length > 4); }
    document.getElementById('total').textContent = relogio(Math.max(0, Math.floor((agora - S.zero) / 1000)));
    if (p.seg && seg <= 3 && seg > 0 && S.bip !== seg && !S.pausa) { S.bip = seg; bipe(784, 0.15); vibrar(80); }
  }

  function desenharTreino() {
    const p = S.passos[S.i], prox = S.passos[S.i + 1];
    const parado = p.ex === 'preparo' || p.ex === 'descanso';
    const ref = parado ? prox : p; // no descanso, mostra as imagens do que vem a seguir
    const ex = EX[ref.ex];
    const fase = p.ex === 'preparo' ? 'preparo' : EX[p.ex].tipo;
    const linha = p.ex === 'preparo' ? 'Prepare-se para' : p.ex === 'descanso' ? 'Descanso. A seguir' : (p.rodada || `Passo ${S.i} de ${S.passos.length - 1}`);
    app.innerHTML = `<div class="treino ${fase}">
      <div class="topo"><button id="fechar">Sair</button><span class="total" id="total" aria-label="Tempo total"></span><button id="som" aria-pressed="${som}">${som ? 'Som ligado' : 'Som desligado'}</button></div>
      ${perfil(S.treino.passos, 'andamento')}
      <div class="titulo"><div><p>${linha}</p><h1>${ex.nome}</h1></div><div class="meta">${alvo(ref)}${ref.carga ? `<small>${ref.carga}</small>` : ''}</div></div>
      ${poses(ex, 'no-treino')}
      <div class="relogio" id="relogio" role="timer"></div>
      <p class="prox">${parado ? ex.dica : prox ? `Depois: <b>${EX[prox.ex].nome}</b>, ${alvo(prox)}` : 'Último passo do treino'}</p>
      <div class="controles"><button class="botao vazio" id="anterior" ${S.i < 2 ? 'disabled' : ''}>Voltar</button><button class="botao vazio" id="pausar">Pausar</button><button class="botao" id="avancar">${p.meta ? 'Concluir' : 'Pular'}</button></div>
    </div>`;
    app.querySelectorAll('.andamento i').forEach((f, n) => f.classList.toggle('feito', n < S.i));
    document.getElementById('fechar').onclick = pedirSaida;
    document.getElementById('anterior').onclick = voltarPasso;
    document.getElementById('pausar').onclick = () => { ligarAudio(); alternarPausa(); };
    const nasceu = Date.now();
    document.getElementById('avancar').onclick = () => { if (Date.now() - nasceu > 500) avancar(); }; // evita toque duplo
    document.getElementById('som').onclick = e => {
      som = !som;
      try { localStorage.setItem('som', som ? 'sim' : 'nao'); } catch (err) {}
      if (!som && window.speechSynthesis) speechSynthesis.cancel();
      e.currentTarget.textContent = som ? 'Som ligado' : 'Som desligado';
      e.currentTarget.setAttribute('aria-pressed', som);
    };
  }

  function concluir(quando) {
    const { treino, parciais, zero } = S;
    const total = Math.round((quando - zero) / 1000);
    encerrar();
    dialogo.close();
    history.replaceState(null, '', '#/treino/' + treino.id);
    app.innerHTML = `<div class="pagina"><h1>Treino concluído</h1><p class="sub">${treino.nome}</p>
      <div class="tempo-final">${relogio(total)}</div>
      <table><thead><tr><th>Parcial</th><th>Tempo</th></tr></thead><tbody>${parciais.filter(x => x.p.ex !== 'descanso').map(x =>
        `<tr><td>${EX[x.p.ex].nome}<small>${[x.p.rodada, x.p.meta].filter(Boolean).join(', ')}</small></td><td>${relogio(x.seg)}</td></tr>`).join('')}</tbody></table>
      <a class="botao" style="display:block" href="#/">Voltar aos treinos</a></div>`;
    scrollTo(0, 0);
    bipe(1175, 0.8); vibrar([300, 100, 300]);
    falar(`Treino concluído em ${falaTempo(total) || 'zero segundos'}. Parabéns!`);
  }

  // ---------- Saída e navegação ----------
  const dialogo = document.getElementById('sair');
  function pedirSaida() { if (!dialogo.open) dialogo.showModal(); }
  document.getElementById('sair-nao').onclick = () => dialogo.close();
  document.getElementById('sair-sim').onclick = () => {
    const id = S && S.treino.id;
    dialogo.close();
    encerrar();
    if (id) { history.replaceState(null, '', '#/treino/' + id); rota(); }
  };

  function rota() {
    const [, , id, agora] = location.hash.split('/');
    const t = TREINOS.find(x => x.id === id);
    if (S) { // botão voltar do celular durante o treino
      if (!(agora && t === S.treino)) { history.pushState(null, '', `#/treino/${S.treino.id}/agora`); pedirSaida(); }
      return;
    }
    if (t && agora) iniciar(t);
    else if (t) telaDetalhe(t);
    else telaInicio();
    scrollTo(0, 0);
  }
  addEventListener('hashchange', rota);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { manterTela(); tique(); } });
  // Recarregar no meio do treino volta para o detalhe: som e voz exigem um toque para iniciar
  if (location.hash.endsWith('/agora')) history.replaceState(null, '', location.hash.replace('/agora', ''));
  rota();
})();
