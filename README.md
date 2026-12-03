# Plano de Estudos — Concursos de Sete Barras/SP

Site simples (HTML/CSS/JS, sem build) para acompanhar os estudos de **Agente Administrativo** (Câmara) e **Contador** (Prefeitura).

- **Roteiro**: blocos de estudo do cronograma, em ordem sugerida e **sem datas**. Cada tópico pode ser marcado.
- **Conteúdo**: matérias e tópicos do edital (PDF unificado), com etiquetas COMUM / CÂMARA / CONTADOR.
- **Calendário**: mostra em quais dias algo foi marcado e as datas das provas (20/12/2026 e 10/01/2027).
- **Vídeo-aulas**: os 3 primeiros blocos têm opções de vídeo do YouTube (iframe). Ficam em `videos.js`; para incluir mais, basta acrescentar o código do vídeo. Precisam de internet.
- **Questões de prova**: os 3 primeiros blocos têm uma questão real (texto copiado do caderno oficial) e o vídeo que a resolve. Ficam em `questoes.js`. O gabarito não é exibido.
- Progresso salvo no próprio aparelho (`localStorage`), com exportar/importar backup.
- **PWA**: instalável e funciona offline (`manifest.webmanifest` + `sw.js`).

## Rodar localmente
    python3 -m http.server 8000   # abra http://localhost:8000

O service worker (offline/instalação) exige `localhost` ou HTTPS — por exemplo GitHub Pages.
Ao alterar arquivos do site, aumente `VERSAO` em `sw.js` para os aparelhos receberem a atualização.

Os dados (`data.js`) foram gerados a partir do cronograma (.docx) e do conteúdo unificado (.pdf).
