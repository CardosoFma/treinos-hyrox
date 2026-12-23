# Treinos HYROX

App de treinos com cronômetro, avisos de voz, imagens dos exercícios e histórico. Projeto pessoal, sem vínculo com a HYROX.

- `dados.js`: exercícios e treinos
- `letras.js`: alfabeto e números próprios, com peso variável
- `figuras.js`: mostra o boneco 3D em movimento ou parado
- `figuras/`: imagens prontas do boneco. Para refazer: rode `ferramentas/receber.ps1`, abra `ferramentas/gerar.html` no servidor local, chame `gerar(Object.keys(EX3D))` no console, rode `ferramentas/atualizar-lista.sh` e mude o número de `FIG` em `sw.js`
- `ferramentas/`: modelo 3D (`render.js`) e movimentos (`poses.js`)
- `equipamentos.js`: lista de equipamentos, o que cada exercício precisa, as trocas e quais treinos dá para fazer
- `plano.js`: plano de evolução por semanas e ajuste de rodadas
- `app.js`: telas, relógio, voz e histórico
- `servidor.ps1`: abre o app em http://localhost:8123 para testes
- `gerar-celular.ps1`: junta tudo em `treinos-hyrox.html`
