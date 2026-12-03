// Vídeo-aulas por bloco do roteiro (várias opções por bloco). Para incluir mais, é só acrescentar aqui.
// id = código do vídeo no YouTube (o que aparece depois de "v=" no endereço).
const VIDEOS = {
  r01: [ // Dia 1 — Interpretação, sentido, comunicação, linguagem
    { id: 'tDnUxMCQa9w', titulo: 'Compreensão e interpretação de texto para concurso público', canal: 'Aprova Concursos', cobre: 'Interpretação de textos' },
    { id: 'VZ544xk4aHs', titulo: 'Construção de sentidos e Significação das palavras (denotação, conotação, polissemia e sinonímia)', canal: 'Prof. Gustavo Diniz', cobre: 'Sentido e significado' },
    { id: 'QBXvgSv3tgk', titulo: 'Como dominar as Funções de Linguagem em concursos', canal: 'Aprova Concursos', cobre: 'Comunicação e linguagem' }
  ],
  r02: [ // Dia 2 — Ortografia, acentuação, pontuação, classes, concordância, regência
    { id: 'G8Stjzy-87k', titulo: 'PONTUAÇÃO — Aulão completo para Concurso Público', canal: 'Prof. Álvaro Ferreira', cobre: 'Pontuação' },
    { id: 'nWQVPQmxWTk', titulo: 'ACENTUAÇÃO para concurso: oxítona, paroxítona, proparoxítona…', canal: 'Prof. Álvaro Ferreira', cobre: 'Acentuação' },
    { id: 'qFYxm6HrNrM', titulo: 'CONCORDÂNCIA verbal e nominal para concursos públicos', canal: 'Concurseiro Nômade', cobre: 'Concordância' },
    { id: 'cQOl7Ejes00', titulo: 'ORTOGRAFIA OFICIAL: as palavras mais cobradas em concurso público', canal: 'Prof. Álvaro Ferreira', cobre: 'Ortografia' },
    { id: '8MWNzazS40E', titulo: 'Quais são as CLASSES DE PALAVRAS + como são cobradas em concurso público', canal: 'Prof. Álvaro Ferreira', cobre: 'Classes de palavras' },
    { id: 'Ul6rogRczCs', titulo: 'Regência verbal e nominal — aprenda a teoria e acerte as questões', canal: 'Prof. Álvaro Ferreira', cobre: 'Regência' }
  ],
  r03: [ // Dia 3 — Sintaxe, crase, colocação pronominal, coesão, coerência, figuras
    { id: 'Sy0Qs56P_QE', titulo: 'Crase: saiba quando usar e quando não usar', canal: 'Aprova Concursos', cobre: 'Crase' },
    { id: '6zsVwix7Uh0', titulo: 'COLOCAÇÃO PRONOMINAL (para concurso)', canal: 'Prof. Álvaro Ferreira', cobre: 'Colocação pronominal' },
    { id: 'f1vCAm294i8', titulo: 'COESÃO E COERÊNCIA — anáfora, catáfora e muito mais', canal: 'Prof. Álvaro Ferreira', cobre: 'Coesão e coerência' },
    { id: 'TKDPuT7R-gQ', titulo: 'Aulão de SUJEITO e PREDICADO para concurso público', canal: 'Prof. Álvaro Ferreira', cobre: 'Sintaxe' },
    { id: 'yiNBsB6hfPo', titulo: 'FIGURAS DE LINGUAGEM — as que mais caem em concurso', canal: 'Prof. Álvaro Ferreira', cobre: 'Figuras de linguagem' }
  ]
};
