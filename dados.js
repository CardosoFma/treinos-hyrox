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
  swingKettlebell:   { nome: 'Swing com kettlebell', tipo: 'estacao', desenho: 'swingKettlebell', legendas: ['Quadril para trás', 'Estenda o quadril'], dica: 'A força vem do quadril. Os braços só acompanham.' },
  agachamentoHalter: { nome: 'Agachamento com halteres', tipo: 'estacao', desenho: 'agachamentoHalter', legendas: ['Halteres ao lado', 'Quadril para trás'], dica: 'Peito aberto e calcanhares no chão.' },
  terraHalter:       { nome: 'Terra com halteres', tipo: 'estacao', desenho: 'terraHalter', legendas: ['Halteres junto à canela', 'Fique em pé'], dica: 'Costas retas do começo ao fim. Desça só até onde conseguir manter a posição.' },
  remadaHalter:      { nome: 'Remada com halteres', tipo: 'estacao', desenho: 'remadaHalter', legendas: ['Braços estendidos', 'Puxe ao quadril'], dica: 'Tronco parado. Leve os cotovelos para trás, sem dar impulso.' },
  desenvolvimento:   { nome: 'Desenvolvimento com halteres', tipo: 'estacao', desenho: 'desenvolvimento', legendas: ['Halteres nos ombros', 'Empurre para cima'], dica: 'Abdômen firme e costas retas. Desça os halteres com controle.' },
  flexao:      { nome: 'Flexão', tipo: 'estacao', desenho: 'flexao', legendas: ['Braços estendidos', 'Peito perto do chão'], dica: 'Corpo reto da cabeça aos pés. Para facilitar, apoie os joelhos no chão.' },
  prancha:     { nome: 'Prancha', tipo: 'estacao', desenho: 'prancha', legendas: ['Antebraços no chão', 'Quadril alinhado'], dica: 'Contraia abdômen e glúteos e continue respirando. Pare se a lombar afundar.' },
  ponte:       { nome: 'Ponte de glúteo', tipo: 'estacao', desenho: 'ponte', legendas: ['Quadril no chão', 'Suba o quadril'], dica: 'Empurre o chão com os calcanhares e segure um instante no alto.' },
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
      if (i < n && entre) r.push({ ...d(entre), rodada: `${titulo} ${i} de ${n}` });
    }
    return r;
  };

  const SUA = 'Carga da sua categoria';
  const bloco = (nome, p) => ({ ...p, rodada: nome });

  window.TREINOS = [
    // ---------- Iniciante ----------
    {
      id: 'primeiro-circuito', foco: 'estacoes', capa: 'avancoSaco', nome: 'Primeiro circuito', nivel: 'Iniciante',
      resumo: 'Três rodadas curtas para aprender as estações sem carga alta.',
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
      id: 'conhecer-estacoes', foco: 'estacoes', capa: 'wallBall', nome: 'Conhecer as 8 estações', nivel: 'Iniciante',
      resumo: 'Um minuto em cada estação, na ordem da prova, com descanso igual. Foco na técnica.',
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
      id: 'academia-base', foco: 'circuito', capa: 'swingHalter', nome: 'Base na academia', nivel: 'Iniciante',
      resumo: 'Movimentos simples com halteres e corridas curtas para criar base.',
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
      id: 'em-casa', foco: 'circuito', capa: 'burpee', nome: 'Em casa', nivel: 'Iniciante',
      resumo: 'Intervalos de 40 segundos com 20 de descanso, usando só o peso do corpo.',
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
      id: 'academia-simples', foco: 'forca', capa: 'agachamentoBarra', nome: 'Academia simples', nivel: 'Intermediário',
      resumo: 'Força com barra e depois um circuito com halteres que imita as estações da prova.',
      passos: [
        t('trote', 180), t('agachamento', 45), t('avanco', 45),
        bloco('Séries leves', m('agachamentoBarra', '10 repetições', 45, 'Só a barra ou bem leve')), bloco('Séries leves', m('terra', '8 repetições', 40, 'Metade da carga de hoje')), bloco('Séries leves', d(60)),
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
      id: 'motor-academia', foco: 'circuito', capa: 'thrusterHalter', nome: 'Motor de academia', nivel: 'Intermediário',
      resumo: 'Cinco rodadas contra o relógio: corrida, thruster e caminhada com halteres.',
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
      id: 'meia-simulacao', foco: 'simulacao', capa: 'sledPull', nome: 'Meia simulação', nivel: 'Intermediário',
      resumo: 'Quatro corridas de 1 km, cada uma seguida de uma estação da prova. Sem descanso programado.',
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
      id: 'prova-curta', foco: 'simulacao', capa: 'corrida', nome: 'Prova curta', nivel: 'Intermediário',
      resumo: 'As 8 estações na ordem oficial, com metade de cada distância.',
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
      id: 'corrida-quebrada', foco: 'corrida', capa: 'corrida', nome: 'Corrida quebrada', nivel: 'Intermediário',
      resumo: 'Tiros de 400 metros alternados com SkiErg e remo para manter o ritmo com o corpo cansado.',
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
      id: 'escada-casa', foco: 'circuito', capa: 'avanco', nome: 'Escada em casa', nivel: 'Intermediário',
      resumo: 'As repetições caem a cada rodada: 20, 16, 12, 8 e 4. Faça no menor tempo com boa técnica.',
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
      id: 'pernas-pesadas', foco: 'estacoes', capa: 'avancoSaco', nome: 'Pernas pesadas', nivel: 'Avançado',
      resumo: 'Trenó e sandbag em sequência, com corrida logo antes. Prepara para a parte mais dura da prova.',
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
      id: 'corrida-sob-fadiga', foco: 'corrida', capa: 'wallBall', nome: 'Corrida sob fadiga', nivel: 'Avançado',
      resumo: 'Cinco quilômetros divididos por wall balls e burpees. Tente manter igual o tempo das corridas.',
      passos: [
        t('trote', 300),
        ...rodadas(5, [
          m('corrida', '1 quilômetro', 290), m('wallBall', '25 repetições', 75, SUA), m('burpeeSalto', '20 metros', 70)
        ], 60),
        t('caminhada', 240)
      ]
    },
    {
      id: 'academia-forte', foco: 'forca', capa: 'terra', nome: 'Força e fôlego', nivel: 'Avançado',
      resumo: 'Séries pesadas de barra e depois três rodadas longas de corrida com halteres.',
      passos: [
        t('trote', 240), t('agachamento', 45), t('avanco', 45),
        bloco('Séries leves', m('agachamentoBarra', '10 repetições', 45, 'Só a barra ou bem leve')), bloco('Séries leves', m('terra', '8 repetições', 40, 'Metade da carga de hoje')), bloco('Séries leves', d(60)),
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
      id: 'casa-sem-tregua', foco: 'circuito', capa: 'escalador', nome: 'Casa sem trégua', nivel: 'Avançado',
      resumo: 'Cinco rodadas de 45 segundos de trabalho com só 15 de descanso.',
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
      id: 'simulacao-academia', foco: 'simulacao', capa: 'avancoHalter', nome: 'Simulação na academia', nivel: 'Avançado',
      resumo: 'A estrutura da prova com 8 corridas de 1 km, trocando os aparelhos por barra e halteres.',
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
      id: 'simulacao-completa', foco: 'simulacao', capa: 'burpeeSalto', nome: 'Simulação completa', nivel: 'Avançado',
      resumo: 'A prova inteira: 8 corridas de 1 km e as 8 estações, na ordem e nas distâncias oficiais.',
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
    },

    // ---------- Força ----------
    {
      id: 'forca-corpo-1', foco: 'forca', capa: 'flexao', nome: 'Força sem peso', nivel: 'Iniciante',
      resumo: 'Pernas, empurrar e abdômen com o peso do corpo. Se precisar, faça a flexão com os joelhos no chão.',
      passos: [
        t('caminhada', 90, 'No lugar'), t('ponte', 30),
        ...rodadas(3, [
          t('agachamento', 40), d(20), t('flexao', 30), d(30), t('ponte', 40), d(20),
          t('avanco', 40), d(20), t('prancha', 25)
        ], 75),
        t('caminhada', 90, 'No lugar')
      ]
    },
    {
      id: 'forca-halteres-1', foco: 'forca', capa: 'agachamentoHalter', nome: 'Primeira força', nivel: 'Iniciante',
      resumo: 'Os movimentos básicos de força com halteres e bastante descanso para caprichar na técnica.',
      passos: [
        t('caminhada', 120, 'No lugar'), t('agachamento', 40), t('ponte', 40),
        ...rodadas(3, [
          m('agachamentoHalter', '10 repetições', 40, 'Termine podendo fazer mais 3'), d(60),
          m('remadaHalter', '10 repetições', 36, 'Termine podendo fazer mais 3'), d(60),
          m('terraHalter', '10 repetições', 40, 'Termine podendo fazer mais 3'), d(60),
          t('prancha', 25)
        ], 75),
        t('caminhada', 90, 'No lugar')
      ]
    },
    {
      id: 'forca-corpo-2', foco: 'forca', capa: 'avanco', nome: 'Controle total', nivel: 'Intermediário',
      resumo: 'Séries mais longas com o peso do corpo. Desça devagar em todas as repetições.',
      passos: [
        t('caminhada', 90, 'No lugar'), t('agachamento', 40), t('ponte', 40),
        ...rodadas(4, [
          m('avanco', '20 repetições', 60), d(30), m('flexao', '12 repetições', 34), d(45),
          m('ponte', '20 repetições', 50), d(30), t('prancha', 45)
        ], 75),
        t('caminhada', 90, 'No lugar')
      ]
    },
    {
      id: 'forca-halteres-2', foco: 'forca', capa: 'desenvolvimento', nome: 'Corpo inteiro', nivel: 'Intermediário',
      resumo: 'Quatro rodadas com halteres para pernas, costas e ombros, os músculos mais usados na prova.',
      passos: [
        t('caminhada', 120, 'No lugar'), t('agachamento', 40), t('ponte', 40),
        ...rodadas(4, [
          m('agachamentoHalter', '10 repetições', 40, 'Termine podendo fazer mais 2'), d(60),
          m('remadaHalter', '10 repetições', 36, 'Termine podendo fazer mais 2'), d(45),
          m('avancoHalter', '16 repetições', 48, 'Carga moderada'), d(60),
          m('desenvolvimento', '10 repetições', 32, 'Termine podendo fazer mais 2')
        ], 90),
        t('caminhada', 120, 'No lugar')
      ]
    },
    {
      id: 'forca-corpo-3', foco: 'forca', capa: 'flexao', nome: 'Corpo pesado', nivel: 'Avançado',
      resumo: 'Cinco rodadas de séries altas com pouco descanso. A força vem do volume.',
      passos: [
        t('caminhada', 90, 'No lugar'), t('agachamento', 45), t('ponte', 40),
        ...rodadas(5, [
          m('agachamento', '30 repetições', 70), m('flexao', '20 repetições', 55), d(30),
          m('avanco', '30 repetições', 85), t('prancha', 60)
        ], 75),
        t('caminhada', 120, 'No lugar')
      ]
    },

    // ---------- Corrida e fôlego ----------
    {
      id: 'correr-caminhar', foco: 'corrida', capa: 'corrida', nome: 'Correr e caminhar', nivel: 'Iniciante',
      resumo: 'Um minuto correndo e um e meio caminhando, para ganhar fôlego sem castigar as pernas.',
      passos: [t('caminhada', 180), ...rodadas(7, [t('corrida', 60, 'Ritmo confortável'), t('caminhada', 90)], 0), t('caminhada', 120)]
    },
    {
      id: 'folego-casa-1', foco: 'corrida', capa: 'joelhoAlto', nome: 'Fôlego em casa', nivel: 'Iniciante',
      resumo: 'Trinta segundos de esforço e trinta de pausa, para quem não tem onde correr.',
      passos: [
        t('caminhada', 120, 'No lugar'),
        ...rodadas(4, [t('joelhoAlto', 30), d(30), t('escalador', 30), d(30), t('joelhoAlto', 30), d(30), t('agachamento', 30)], 60),
        t('caminhada', 120, 'No lugar')
      ]
    },
    {
      id: 'tiros-200', foco: 'corrida', capa: 'corrida', nome: 'Tiros de 200', nivel: 'Intermediário',
      resumo: 'Tiros curtos e rápidos com pausa completa, para o ritmo da prova parecer mais fácil.',
      passos: [t('trote', 480), ...rodadas(8, [m('corrida', '200 metros', 50, 'Rápido, sem ser o máximo')], 75), t('trote', 240)]
    },
    {
      id: 'ritmo-prova', foco: 'corrida', capa: 'corrida', nome: 'Ritmo de prova', nivel: 'Intermediário',
      resumo: 'Repetições de 1 km no ritmo que você quer manter na prova. Todas devem sair com tempo parecido.',
      passos: [t('trote', 420), ...rodadas(4, [m('corrida', '1 quilômetro', 330, 'Ritmo de prova')], 90), t('trote', 240)]
    },
    {
      id: 'folego-casa-2', foco: 'corrida', capa: 'escalador', nome: 'Motor em casa', nivel: 'Intermediário',
      resumo: 'Blocos de três minutos sem parar, para treinar o fôlego em pouco espaço.',
      passos: [
        t('caminhada', 120, 'No lugar'),
        ...rodadas(5, [t('joelhoAlto', 60), t('escalador', 45), t('joelhoAlto', 45), t('burpee', 30)], 90),
        t('caminhada', 120, 'No lugar')
      ]
    },
    {
      id: 'seis-km', foco: 'corrida', capa: 'corrida', nome: 'Seis de um', nivel: 'Avançado',
      resumo: 'Seis repetições de 1 km um pouco mais rápidas que o ritmo de prova, com pausa curta.',
      passos: [t('trote', 480), ...rodadas(6, [m('corrida', '1 quilômetro', 285, 'Mais rápido que a prova')], 75), t('trote', 300)]
    },
    {
      id: 'folego-casa-3', foco: 'corrida', capa: 'joelhoAlto', nome: 'Sem ar', nivel: 'Avançado',
      resumo: 'Blocos de quatro minutos de esforço contínuo, com um minuto para se recuperar.',
      passos: [
        t('caminhada', 120, 'No lugar'), t('joelhoAlto', 45),
        ...rodadas(6, [t('joelhoAlto', 90), t('burpee', 45), t('escalador', 60), t('joelhoAlto', 45)], 60),
        t('caminhada', 180, 'No lugar')
      ]
    },

    // ---------- Estações ----------
    {
      id: 'estacoes-duplas', foco: 'estacoes', capa: 'remo', nome: 'Estações em dupla', nivel: 'Intermediário',
      resumo: 'Um aparelho seguido de uma estação de força, duas a duas, com pausa entre as rodadas.',
      passos: [
        t('trote', 300),
        ...rodadas(3, [
          m('ski', '400 metros', 110), m('wallBall', '20 repetições', 65, SUA), d(45),
          m('remo', '400 metros', 105), m('avancoSaco', '20 metros', 55, SUA), d(45),
          m('farmers', '80 metros', 50, SUA), m('burpeeSalto', '15 metros', 55)
        ], 120),
        t('caminhada', 180)
      ]
    },
    {
      id: 'estacoes-direto', foco: 'estacoes', capa: 'ski', nome: 'Sem pausa', nivel: 'Avançado',
      resumo: 'Seis estações seguidas por rodada, sem descanso entre elas. Ache um ritmo que dê para repetir.',
      passos: [
        t('trote', 360),
        ...rodadas(3, [
          m('ski', '500 metros', 125), m('sledPush', '25 metros', 80, SUA), m('burpeeSalto', '20 metros', 70),
          m('remo', '500 metros', 125), m('farmers', '100 metros', 60, SUA), m('wallBall', '30 repetições', 95, SUA)
        ], 150),
        t('caminhada', 240)
      ]
    },

    // ---------- Circuito ----------
    {
      id: 'kettlebell-base', foco: 'circuito', capa: 'swingKettlebell', nome: 'Kettlebell na mão', nivel: 'Iniciante',
      resumo: 'Circuito simples com kettlebells e peso do corpo, com pausa em todos os exercícios.',
      passos: [
        t('caminhada', 120, 'No lugar'), t('ponte', 40),
        ...rodadas(3, [
          t('swingKettlebell', 30, 'Carga leve'), d(30), t('agachamento', 40), d(20),
          t('farmers', 40, 'Carga leve'), d(30), t('flexao', 25), d(35), t('prancha', 25)
        ], 75),
        t('caminhada', 90, 'No lugar')
      ]
    },
    {
      id: 'casa-ritmo', foco: 'circuito', capa: 'flexao', nome: 'Ritmo de casa', nivel: 'Intermediário',
      resumo: 'Quarenta segundos de trabalho e vinte de pausa, alternando pernas, braços e fôlego.',
      passos: [
        t('caminhada', 90, 'No lugar'), t('ponte', 40),
        ...rodadas(4, [
          t('agachamento', 40), d(20), t('flexao', 40), d(20), t('joelhoAlto', 40), d(20),
          t('avanco', 40), d(20), t('burpee', 30)
        ], 75),
        t('caminhada', 120, 'No lugar')
      ]
    },
    {
      id: 'halteres-relogio', foco: 'circuito', capa: 'thrusterHalter', nome: 'Halteres no relógio', nivel: 'Intermediário',
      resumo: 'Quarenta segundos de trabalho e vinte de pausa com o mesmo par de halteres, sem precisar correr.',
      passos: [
        t('caminhada', 120, 'No lugar'), t('agachamento', 40),
        ...rodadas(4, [
          t('thrusterHalter', 40, 'Halteres leves'), d(20), t('remadaHalter', 40, 'Carga moderada'), d(20),
          t('swingHalter', 40, 'Carga moderada'), d(20), t('farmersHalter', 40, 'Carga moderada'), d(20), t('escalador', 40)
        ], 75),
        t('caminhada', 120, 'No lugar')
      ]
    },
    {
      id: 'circuito-forte', foco: 'circuito', capa: 'thrusterHalter', nome: 'Fundo do tanque', nivel: 'Avançado',
      resumo: 'Corrida e halteres sem descanso dentro da rodada, para aprender a trabalhar com as pernas cansadas.',
      passos: [
        t('trote', 300), t('agachamento', 40),
        ...rodadas(4, [
          m('corridaAcademia', '600 metros', 175), m('thrusterHalter', '15 repetições', 62, 'Carga moderada'),
          m('burpee', '10 repetições', 45), m('avancoHalter', '20 repetições', 60, 'Carga moderada')
        ], 90),
        t('caminhada', 180)
      ]
    },

    // ---------- Simulação ----------
    {
      id: 'primeira-simulacao', foco: 'simulacao', capa: 'sledPush', nome: 'Primeira simulação', nivel: 'Iniciante',
      resumo: 'As 8 estações na ordem oficial, com um quarto das distâncias, para sentir como a prova funciona.',
      passos: [
        t('trote', 240),
        m('corrida', '250 metros', 95), m('ski', '250 metros', 75, 'Ritmo leve'),
        m('corrida', '250 metros', 95), m('sledPush', '12 metros', 45, 'Trenó leve'),
        m('corrida', '250 metros', 95), m('sledPull', '12 metros', 60, 'Trenó leve'),
        m('corrida', '250 metros', 95), m('burpeeSalto', '20 metros', 85),
        m('corrida', '250 metros', 95), m('remo', '250 metros', 70, 'Ritmo leve'),
        m('corrida', '250 metros', 95), m('farmers', '50 metros', 35, 'Carga leve'),
        m('corrida', '250 metros', 95), m('avancoSaco', '25 metros', 75, 'Carga leve'),
        m('corrida', '250 metros', 95), m('wallBall', '25 repetições', 95, 'Bola leve'),
        t('caminhada', 180)
      ]
    },
    {
      id: 'simulacao-casa-1', foco: 'simulacao', capa: 'burpeeSalto', nome: 'Prova na sala', nivel: 'Iniciante',
      resumo: 'Oito blocos de joelho alto e uma estação, como na prova, usando só o corpo e pouco espaço.',
      passos: [
        t('caminhada', 120, 'No lugar'),
        ...[m('agachamento', '15 repetições', 38), t('escalador', 30), m('avanco', '12 repetições', 36), m('burpee', '5 repetições', 25),
          m('ponte', '15 repetições', 38), t('prancha', 25), m('avanco', '12 repetições', 36), m('agachamento', '20 repetições', 50)]
          .flatMap((p, i) => [t('joelhoAlto', 45), p, ...(i < 7 ? [d(20)] : [])].map(x => bloco(`Bloco ${i + 1} de 8`, x))),
        t('caminhada', 120, 'No lugar')
      ]
    },
    {
      id: 'simulacao-casa-2', foco: 'simulacao', capa: 'burpeeSalto', nome: 'Prova em casa', nivel: 'Avançado',
      resumo: 'Oito blocos longos sem descanso: dois minutos de joelho alto e uma estação com o peso do corpo.',
      passos: [
        t('caminhada', 120, 'No lugar'), t('joelhoAlto', 30),
        ...[m('escalador', '80 repetições', 96), m('agachamento', '40 repetições', 100), m('flexao', '20 repetições', 60), m('burpee', '20 repetições', 95),
          m('ponte', '40 repetições', 100), t('prancha', 75), m('avanco', '50 repetições', 150), m('agachamento', '60 repetições', 150)]
          .flatMap((p, i) => [t('joelhoAlto', 120), p].map(x => bloco(`Bloco ${i + 1} de 8`, x))),
        t('caminhada', 180, 'No lugar')
      ]
    },

    // ---------- Dias leves ----------
    {
      id: 'dia-leve', foco: 'leve', capa: 'ponte', nome: 'Dia leve', nivel: 'Iniciante',
      resumo: 'Movimento sem cansaço para chegar melhor ao próximo treino. Você deve terminar mais disposto do que começou.',
      passos: [
        t('caminhada', 240, 'No lugar ou na rua'),
        ...rodadas(3, [t('ponte', 40), d(20), t('agachamento', 30, 'Devagar'), d(20), t('prancha', 20), d(20), t('caminhada', 60)], 0),
        t('caminhada', 180, 'No lugar ou na rua')
      ]
    },
    {
      id: 'rodagem-leve', foco: 'leve', capa: 'corrida', nome: 'Rodagem leve', nivel: 'Intermediário',
      resumo: 'Trote contínuo em ritmo de conversa. Parece fácil demais, e é assim que deve ser.',
      passos: [t('caminhada', 120), t('trote', 1320), t('caminhada', 180)]
    }
  ];
})();
