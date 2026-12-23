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

  // local: 'Box' (equipamento da prova), 'Academia' (barra e halteres) ou 'Casa' (peso do corpo)
  const SUA = 'Carga da sua categoria';
  const bloco = (nome, p) => ({ ...p, rodada: nome });

  window.TREINOS = [
    // ---------- Iniciante ----------
    {
      id: 'primeiro-circuito', capa: 'avancoSaco', nome: 'Primeiro circuito', nivel: 'Iniciante', local: 'Box',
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
      id: 'conhecer-estacoes', capa: 'wallBall', nome: 'Conhecer as 8 estações', nivel: 'Iniciante', local: 'Box',
      resumo: 'Um minuto em cada estação, na ordem da prova, com descanso igual. Foco na técnica.',
      equipamento: 'Todas as estações da prova',
      passos: [
        t('trote', 240),
        t('ski', 60, 'Ritmo leve'), d(60), t('sledPush', 60, 'Trenó leve'), d(60),
        t('sledPull', 60, 'Trenó leve'), d(60), t('burpeeSalto', 60), d(60),
        t('remo', 60, 'Ritmo leve'), d(60), t('farmers', 60, 'Carga leve'), d(60),
        t('avancoSaco', 60, 'Carga leve'), d(60), t('wallBall', 60, 'Bola leve'),
        t('caminhada', 120)
      ]
    },
    {
      id: 'academia-base', capa: 'swingHalter', nome: 'Base na academia', nivel: 'Iniciante', local: 'Academia',
      resumo: 'Movimentos simples com halteres e corridas curtas para criar base.',
      equipamento: 'Halteres e esteira ou espaço para correr',
      passos: [
        t('trote', 180),
        ...rodadas(3, [
          m('corridaAcademia', '200 metros', 80),
          t('agachamento', 40), d(25), t('farmersHalter', 40, 'Carga leve'), d(25),
          t('avanco', 40), d(25), t('swingHalter', 40, 'Carga leve')
        ], 90),
        t('caminhada', 120)
      ]
    },
    {
      id: 'em-casa', capa: 'burpee', nome: 'Em casa', nivel: 'Iniciante', local: 'Casa',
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
    },

    // ---------- Intermediário ----------
    {
      id: 'academia-simples', capa: 'agachamentoBarra', nome: 'Academia simples', nivel: 'Intermediário', local: 'Academia',
      resumo: 'Força com barra e depois um circuito com halteres que imita as estações da prova.',
      equipamento: 'Barra, anilhas, suporte, halteres e esteira ou espaço para correr',
      passos: [
        t('trote', 180), t('agachamento', 45), t('avanco', 45),
        ...rodadas(3, [
          m('agachamentoBarra', '8 repetições', 40, 'Termine podendo fazer mais 2'), d(60),
          m('terra', '8 repetições', 40, 'Termine podendo fazer mais 2'), d(60),
          m('remadaBarra', '10 repetições', 40, 'Carga moderada')
        ], 90, 'Força, rodada'),
        bloco('Troca de bloco', d(120)),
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
      id: 'motor-academia', capa: 'thrusterHalter', nome: 'Motor de academia', nivel: 'Intermediário', local: 'Academia',
      resumo: 'Cinco rodadas contra o relógio: corrida, thruster e caminhada com halteres.',
      equipamento: 'Halteres e esteira ou espaço para correr',
      passos: [
        t('trote', 240),
        ...rodadas(5, [
          m('corridaAcademia', '400 metros', 145),
          m('thrusterHalter', '12 repetições', 45, 'Carga moderada'),
          m('farmersHalter', '40 metros', 35, 'Halteres pesados')
        ], 60),
        t('caminhada', 120)
      ]
    },
    {
      id: 'meia-simulacao', capa: 'sledPull', nome: 'Meia simulação', nivel: 'Intermediário', local: 'Box',
      resumo: 'Quatro corridas de 1 km, cada uma seguida de uma estação da prova. Sem descanso programado.',
      equipamento: 'Trenó, corda, wall ball',
      passos: [
        t('trote', 300),
        m('corrida', '1 quilômetro', 345), m('sledPush', '50 metros', 180, SUA),
        m('corrida', '1 quilômetro', 345), m('sledPull', '50 metros', 240, SUA),
        m('corrida', '1 quilômetro', 345), m('burpeeSalto', '80 metros', 330),
        m('corrida', '1 quilômetro', 345), m('wallBall', '100 repetições', 390, SUA),
        t('caminhada', 180)
      ]
    },
    {
      id: 'prova-curta', capa: 'corrida', nome: 'Prova curta', nivel: 'Intermediário', local: 'Box',
      resumo: 'As 8 estações na ordem oficial, com metade de cada distância.',
      equipamento: 'Todas as estações da prova',
      passos: [
        t('trote', 300),
        m('corrida', '500 metros', 165), m('ski', '500 metros', 135),
        m('corrida', '500 metros', 165), m('sledPush', '25 metros', 80, SUA),
        m('corrida', '500 metros', 165), m('sledPull', '25 metros', 110, SUA),
        m('corrida', '500 metros', 165), m('burpeeSalto', '40 metros', 150),
        m('corrida', '500 metros', 165), m('remo', '500 metros', 130),
        m('corrida', '500 metros', 165), m('farmers', '100 metros', 60, SUA),
        m('corrida', '500 metros', 165), m('avancoSaco', '50 metros', 130, SUA),
        m('corrida', '500 metros', 165), m('wallBall', '50 repetições', 170, SUA),
        t('caminhada', 180)
      ]
    },
    {
      id: 'corrida-quebrada', capa: 'corrida', nome: 'Corrida quebrada', nivel: 'Intermediário', local: 'Box',
      resumo: 'Tiros de 400 metros alternados com SkiErg e remo para manter o ritmo com o corpo cansado.',
      equipamento: 'SkiErg e remo',
      passos: [
        t('trote', 300),
        ...rodadas(4, [
          m('corrida', '400 metros', 125), m('ski', '250 metros', 65),
          m('corrida', '400 metros', 125), m('remo', '250 metros', 60)
        ], 120),
        t('caminhada', 180)
      ]
    },
    {
      id: 'escada-casa', capa: 'avanco', nome: 'Escada em casa', nivel: 'Intermediário', local: 'Casa',
      resumo: 'As repetições caem a cada rodada: 20, 16, 12, 8 e 4. Faça no menor tempo com boa técnica.',
      equipamento: 'Nenhum',
      passos: [
        t('caminhada', 120),
        ...[20, 16, 12, 8, 4].flatMap(n => [
          m('agachamento', `${n} repetições`, n * 2.5), m('avanco', `${n} repetições`, n * 3),
          m('escalador', `${n * 2} repetições`, n * 2), m('burpee', `${n / 2} repetições`, n * 2.5),
          t('joelhoAlto', 45)
        ].map(p => bloco(`Rodada de ${n}`, p))),
        t('caminhada', 120)
      ]
    },

    // ---------- Avançado ----------
    {
      id: 'pernas-pesadas', capa: 'avancoSaco', nome: 'Pernas pesadas', nivel: 'Avançado', local: 'Box',
      resumo: 'Trenó e sandbag em sequência, com corrida logo antes. Prepara para a parte mais dura da prova.',
      equipamento: 'Trenó, corda, sandbag',
      passos: [
        t('trote', 300),
        ...rodadas(4, [
          m('corrida', '600 metros', 175), m('sledPush', '25 metros', 80, 'Acima da sua categoria'),
          m('sledPull', '25 metros', 105, SUA), m('avancoSaco', '25 metros', 65, SUA)
        ], 120),
        t('caminhada', 240)
      ]
    },
    {
      id: 'corrida-sob-fadiga', capa: 'wallBall', nome: 'Corrida sob fadiga', nivel: 'Avançado', local: 'Box',
      resumo: 'Cinco quilômetros divididos por wall balls e burpees. Tente manter igual o tempo das corridas.',
      equipamento: 'Wall ball',
      passos: [
        t('trote', 300),
        ...rodadas(5, [
          m('corrida', '1 quilômetro', 290), m('wallBall', '25 repetições', 75, SUA), m('burpeeSalto', '20 metros', 70)
        ], 60),
        t('caminhada', 240)
      ]
    },
    {
      id: 'academia-forte', capa: 'terra', nome: 'Força e fôlego', nivel: 'Avançado', local: 'Academia',
      resumo: 'Séries pesadas de barra e depois três rodadas longas de corrida com halteres.',
      equipamento: 'Barra, anilhas, suporte, halteres e esteira ou espaço para correr',
      passos: [
        t('trote', 240), t('agachamento', 45), t('avanco', 45),
        ...rodadas(4, [
          m('agachamentoBarra', '5 repetições', 35, 'Termine podendo fazer mais 2'), d(90),
          m('terra', '5 repetições', 35, 'Termine podendo fazer mais 2')
        ], 120, 'Força, rodada'),
        bloco('Troca de bloco', d(120)),
        ...rodadas(3, [
          m('corridaAcademia', '800 metros', 230), m('thrusterHalter', '20 repetições', 75, 'Carga moderada'),
          m('avancoHalter', '20 repetições', 60, 'Carga moderada'), m('farmersHalter', '60 metros', 50, 'Halteres pesados')
        ], 90, 'Circuito, rodada'),
        t('caminhada', 180)
      ]
    },
    {
      id: 'casa-sem-tregua', capa: 'escalador', nome: 'Casa sem trégua', nivel: 'Avançado', local: 'Casa',
      resumo: 'Cinco rodadas de 45 segundos de trabalho com só 15 de descanso.',
      equipamento: 'Nenhum',
      passos: [
        t('caminhada', 90), t('joelhoAlto', 45),
        ...rodadas(5, [
          t('burpee', 45), d(15), t('agachamento', 45), d(15), t('escalador', 45), d(15),
          t('avanco', 45), d(15), t('joelhoAlto', 45)
        ], 60),
        t('caminhada', 120)
      ]
    },
    {
      id: 'simulacao-academia', capa: 'avancoHalter', nome: 'Simulação na academia', nivel: 'Avançado', local: 'Academia',
      resumo: 'A estrutura da prova com 8 corridas de 1 km, trocando os aparelhos por barra e halteres.',
      equipamento: 'Barra, anilhas, suporte, halteres e esteira ou espaço para correr',
      passos: [
        t('trote', 300),
        m('corridaAcademia', '1 quilômetro', 315), m('swingHalter', '60 repetições', 150, 'Carga moderada'),
        m('corridaAcademia', '1 quilômetro', 315), m('agachamentoBarra', '25 repetições', 110, 'Carga leve'),
        m('corridaAcademia', '1 quilômetro', 315), m('remadaBarra', '25 repetições', 90, 'Carga leve'),
        m('corridaAcademia', '1 quilômetro', 315), m('burpeeSalto', '80 metros', 300),
        m('corridaAcademia', '1 quilômetro', 315), m('escalador', '100 repetições', 120),
        m('corridaAcademia', '1 quilômetro', 315), m('farmersHalter', '200 metros', 140, 'Halteres pesados'),
        m('corridaAcademia', '1 quilômetro', 315), m('avancoHalter', '100 metros', 270, 'Carga moderada'),
        m('corridaAcademia', '1 quilômetro', 315), m('thrusterHalter', '60 repetições', 270, 'Halteres leves'),
        t('caminhada', 240)
      ]
    },
    {
      id: 'simulacao-completa', capa: 'burpeeSalto', nome: 'Simulação completa', nivel: 'Avançado', local: 'Box',
      resumo: 'A prova inteira: 8 corridas de 1 km e as 8 estações, na ordem e nas distâncias oficiais.',
      equipamento: 'Todas as estações da prova',
      passos: [
        t('trote', 300),
        m('corrida', '1 quilômetro', 315), m('ski', '1000 metros', 270),
        m('corrida', '1 quilômetro', 315), m('sledPush', '50 metros', 180, SUA),
        m('corrida', '1 quilômetro', 315), m('sledPull', '50 metros', 270, SUA),
        m('corrida', '1 quilômetro', 315), m('burpeeSalto', '80 metros', 300),
        m('corrida', '1 quilômetro', 315), m('remo', '1000 metros', 285),
        m('corrida', '1 quilômetro', 315), m('farmers', '200 metros', 130, SUA),
        m('corrida', '1 quilômetro', 315), m('avancoSaco', '100 metros', 290, SUA),
        m('corrida', '1 quilômetro', 315), m('wallBall', '100 repetições', 360, SUA),
        t('caminhada', 240)
      ]
    }
  ];
})();
