// Vídeo-aulas por bloco do roteiro (até 3 opções por bloco). Para incluir mais, é só acrescentar aqui.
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
    { id: 'qFYxm6HrNrM', titulo: 'CONCORDÂNCIA verbal e nominal para concursos públicos', canal: 'Concurseiro Nômade', cobre: 'Concordância' }
  ],
  r03: [ // Dia 3 — Sintaxe, crase, colocação pronominal, coesão, coerência, figuras
    { id: 'Sy0Qs56P_QE', titulo: 'Crase: saiba quando usar e quando não usar', canal: 'Aprova Concursos', cobre: 'Crase' },
    { id: '6zsVwix7Uh0', titulo: 'COLOCAÇÃO PRONOMINAL (para concurso)', canal: 'Prof. Álvaro Ferreira', cobre: 'Colocação pronominal' },
    { id: 'f1vCAm294i8', titulo: 'COESÃO E COERÊNCIA — anáfora, catáfora e muito mais', canal: 'Prof. Álvaro Ferreira', cobre: 'Coesão e coerência' }
  ]
};
