// EXERCÍCIOS
// desenho: nome da figura em figuras.js. legendas: uma por imagem.
// Para usar fotos suas, adicione: imagens: ['img/ski-1.jpg', 'img/ski-2.jpg']
window.EXERCICIOS = {
  corrida:     { nome: 'Corrida', tipo: 'corrida', desenho: 'corrida', legendas: ['Joelho à frente', 'Troque a passada'], dica: 'Passada curta e ombros soltos. Guarde fôlego para a estação.' },
  trote:       { nome: 'Trote leve', tipo: 'corrida', desenho: 'corrida', legendas: ['Joelho à frente', 'Troque a passada'], dica: 'Ritmo em que você ainda consegue conversar.' },
  caminhada:   { nome: 'Caminhada', tipo: 'corrida', desenho: 'caminhada', legendas: ['Passo solto', 'Respire fundo'], dica: 'Deixe a respiração baixar aos poucos.' },
  ski:         { nome: 'SkiErg', tipo: 'estacao', desenho: 'ski', legendas: ['Braços no alto', 'Puxe até a coxa'], dica: 'Use o peso do tronco para puxar, não só os braços.' },
  sledPush:    { nome: 'Sled Push', tipo: 'estacao', desenho: 'sledPush', legendas: ['Tronco inclinado', 'Passos curtos'], dica: 'Empurre o chão com a frente do pé e não pare no meio.' },
  sledPull:    { nome: 'Sled Pull', tipo: 'estacao', desenho: 'sledPull', legendas: ['Alcance a corda', 'Puxe com o corpo'], dica: 'Joelhos dobrados e quadril para trás a cada puxada.' },
  burpeeSalto: { nome: 'Burpee Broad Jump', tipo: 'estacao', desenho: 'burpeeSalto', legendas: ['Peito no chão', 'Traga os pés', 'Salte à frente'], dica: 'Saltos médios e constantes cansam menos que saltos máximos.' },
  remo:        { nome: 'Remo', tipo: 'estacao', desenho: 'remo', legendas: ['Pernas dobradas', 'Estenda e puxe'], dica: 'Pernas primeiro, depois tronco, por último os braços.' },
  farmers:     { nome: 'Farmers Carry', tipo: 'estacao', desenho: 'farmers', legendas: ['Braços estendidos', 'Passos rápidos'], dica: 'Peito aberto, abdômen firme e pesos junto ao corpo.' },
  avancoSaco:  { nome: 'Sandbag Lunges', tipo: 'estacao', desenho: 'avancoSaco', legendas: ['Saco nos ombros', 'Joelho toca o chão'], dica: 'Tronco reto. Suba empurrando com o pé da frente.' },
  wallBall:    { nome: 'Wall Balls', tipo: 'estacao', desenho: 'wallBall', legendas: ['Agache com a bola', 'Suba e arremesse'], dica: 'Use o impulso das pernas para lançar a bola.' },
  joelhoAlto:  { nome: 'Joelho alto', tipo: 'corrida', desenho: 'joelhoAlto', legendas: ['Joelho no quadril', 'Troque rápido'], dica: 'Fique na ponta dos pés e use os braços.' },
  agachamento: { nome: 'Agachamento', tipo: 'estacao', desenho: 'agachamento', legendas: ['Em pé', 'Quadril para trás'], dica: 'Calcanhares no chão e peito aberto.' },
  avanco:      { nome: 'Avanço', tipo: 'estacao', desenho: 'avanco', legendas: ['Em pé', 'Joelho perto do chão'], dica: 'Alterne as pernas e mantenha o tronco reto.' },
  burpee:      { nome: 'Burpee', tipo: 'estacao', desenho: 'burpee', legendas: ['Peito no chão', 'Traga os pés', 'Salte'], dica: 'Para facilitar, troque o salto por ficar em pé.' },
  escalador:   { nome: 'Escalador', tipo: 'estacao', desenho: 'escalador', legendas: ['Joelho ao peito', 'Troque de perna'], dica: 'Mãos abaixo dos ombros e quadril baixo.' },
  corridaAcademia:  { nome: 'Corrida', tipo: 'corrida', desenho: 'corrida', legendas: ['Joelho à frente', 'Troque a passada'], dica: 'Na esteira ou na rua. Sem espaço, faça 2 minutos de joelho alto.' },
  agachamentoBarra: { nome: 'Agachamento com barra', tipo: 'estacao', desenho: 'agachamentoBarra', legendas: ['Barra nas costas', 'Quadril para trás'], dica: 'Abdômen firme e calcanhares no chão. Use as travas do suporte.' },
  terra:            { nome: 'Levantamento terra', tipo: 'estacao', desenho: 'terra', legendas: ['Barra junto à canela', 'Fique em pé'], dica: 'Costas retas do começo ao fim. Empurre o chão com as pernas.' },
  remadaBarra:      { nome: 'Remada curvada', tipo: 'estacao', desenho: 'remadaBarra', legendas: ['Braços estendidos', 'Puxe ao abdômen'], dica: 'Tronco parado. Leve os cotovelos para trás, sem dar impulso.' },
  thrusterHalter:   { nome: 'Thruster com halteres', tipo: 'estacao', desenho: 'thrusterHalter', legendas: ['Agache', 'Suba e empurre'], dica: 'Use o impulso das pernas para levar os halteres acima da cabeça.' },
  farmersHalter:    { nome: 'Caminhada com halteres', tipo: 'estacao', desenho: 'farmersHalter', legendas: ['Braços estendidos', 'Passos rápidos'], dica: 'Peito aberto e passos curtos. Faça ida e volta se faltar espaço.' },
  avancoHalter:     { nome: 'Avanço com halteres', tipo: 'estacao', desenho: 'avancoHalter', legendas: ['Em pé', 'Joelho perto do chão'], dica: 'Alterne as pernas e mantenha o tronco reto.' },
  swingHalter:      { nome: 'Swing com halter', tipo: 'estacao', desenho: 'swingHalter', legendas: ['Quadril para trás', 'Estenda o quadril'], dica: 'A força vem do quadril. Os braços só acompanham.' },
  descanso:    { nome: 'Descanso', tipo: 'descanso' }
};

// TREINOS
// t(exercício, segundos): regressivo, avança sozinho.
// m(exercício, meta, segundos estimados, carga): progressivo, a pessoa toca em Concluir.
(function () {
  const t = (ex, seg, carga) => ({ ex, seg, carga });
  const m = (ex, meta, estimado, carga) => ({ ex, meta, estimado, carga });
  const d = seg => t('descanso', seg);
  const rodadas = (n, passos, entre, titulo = 'Rodada') => {
    const r = [];
    for (let i = 1; i <= n; i++) {
      passos.forEach(p => r.push({ ...p, rodada: `${titulo} ${i} de ${n}` }));
      if (i < n) r.push({ ...d(entre), rodada: `${titulo} ${i} de ${n}` });
    }
    return r;
  };

  window.TREINOS = [
    {
      id: 'academia-simples', nome: 'Academia simples', nivel: 'Intermediário',
      resumo: 'Força com barra e depois um circuito com halteres que imita as estações da prova.',
      equipamento: 'Barra, anilhas, suporte, halteres e esteira ou espaço para correr',
      passos: [
        t('trote', 180), t('agachamento', 45), t('avanco', 45),
        ...rodadas(3, [
          m('agachamentoBarra', '8 repetições', 40, 'Termine podendo fazer mais 2'), d(60),
          m('terra', '8 repetições', 40, 'Termine podendo fazer mais 2'), d(60),
          m('remadaBarra', '10 repetições', 40, 'Carga moderada')
        ], 90, 'Força, rodada'),
        { ...d(120), rodada: 'Troca de bloco' },
        ...rodadas(3, [
          m('corridaAcademia', '400 metros', 150),
          t('thrusterHalter', 40, 'Halteres leves'), d(20),
          t('farmersHalter', 40, 'Halteres pesados'), d(20),
          t('avancoHalter', 40, 'Carga moderada'), d(20),
          t('swingHalter', 40, 'Carga moderada')
        ], 90, 'Circuito, rodada'),
        t('caminhada', 120)
      ]
    },
    {
      id: 'primeiro-circuito', nome: 'Primeiro circuito', nivel: 'Iniciante',
      resumo: 'Três rodadas curtas para aprender as estações sem carga alta.',
      equipamento: 'SkiErg, remo, kettlebells, sandbag, wall ball',
      passos: [
        t('trote', 180),
        ...rodadas(3, [
          m('corrida', '200 metros', 80),
          t('ski', 45), d(30), t('remo', 45), d(30),
          t('farmers', 45, 'Carga leve'), d(30),
          t('avancoSaco', 45, 'Carga leve'), d(30),
          t('wallBall', 45, 'Bola leve')
        ], 90),
        t('caminhada', 120)
      ]
    },
    {
      id: 'meia-simulacao', nome: 'Meia simulação', nivel: 'Intermediário',
      resumo: 'Quatro corridas de 1 km, cada uma seguida de uma estação da prova. Sem descanso programado.',
      equipamento: 'Trenó, corda, wall ball',
      passos: [
        t('trote', 300),
        m('corrida', '1 quilômetro', 345), m('sledPush', '50 metros', 180, 'Carga da sua categoria'),
        m('corrida', '1 quilômetro', 345), m('sledPull', '50 metros', 240, 'Carga da sua categoria'),
        m('corrida', '1 quilômetro', 345), m('burpeeSalto', '80 metros', 330),
        m('corrida', '1 quilômetro', 345), m('wallBall', '100 repetições', 390, 'Bola da sua categoria'),
        t('caminhada', 180)
      ]
    },
    {
      id: 'em-casa', nome: 'Em casa', nivel: 'Sem equipamento',
      resumo: 'Intervalos de 40 segundos com 20 de descanso, usando só o peso do corpo.',
      equipamento: 'Nenhum',
      passos: [
        t('caminhada', 90),
        ...rodadas(3, [
          t('joelhoAlto', 40), d(20), t('agachamento', 40), d(20), t('burpee', 40), d(20),
          t('avanco', 40), d(20), t('escalador', 40)
        ], 60),
        t('caminhada', 90)
      ]
    }
  ];
})();
