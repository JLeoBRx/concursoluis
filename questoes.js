// Questões reais de prova, uma por bloco, com o vídeo que a resolve.
// Texto copiado do caderno oficial. **negrito** reproduz o destaque do original.
// O gabarito não é exibido: a resolução está no vídeo.
const FONTE_ESFCEX = 'EsFCEx · Concurso de Admissão/2022 (Curso de Formação de Oficiais do Quadro Complementar, caderno de Informática) · Língua Portuguesa · banca VUNESP';

const TEXTO_DUNKER = {
  titulo: 'Texto das questões 1 a 3',
  paragrafos: [
    'Nossa relação com os animais repete, de maneira invertida, os cuidados que recebemos na primeira infância. Nós também fomos, no início, dependentes, desamparados e estávamos nas mãos de uma figura prestativa e generosa, mas que tinha todo poder sobre nós. Nossa capacidade de sentir piedade vem daí. A irresistível combinação de piedade, simpatia e acolhimento que a imagem de um animal fofinho desperta em nós, também. Contudo, esse é um amor de baixa qualidade e de grande aptidão à dispersão quando falamos em um projeto de longo prazo. Animais de estimação são como filhos. Mas filhos que não crescem, não resistem para ir à escola, não reclamam por autonomias adolescentes nem vão embora para a faculdade e se casam, deixando-nos para trás.',
    'Com os animais de estimação cada um revive a forma de amar e ser amado que Freud descreveu como narcisismo. Nele, confunde-se o amar o outro e o amar-se a si mesmo através do outro. E muitas vezes essa confusão se infiltra e atrapalha decisivamente a vida dos casais. Quando alguém declara que ama os cães a ponto de ter dois ou sete deles em casa, isso não representa nenhuma contradição com o ato de maltratá-los. Tudo depende da qualidade do laço que se estabelece nesse amor.',
    'Quando amamos nossos cães, nossos filhos ou nossas mulheres como a nós mesmos, podemos chegar a maltratá-los da pior maneira. Daí a importância de amar o outro conferindo algum espaço para o fato de que ele é um estranho, alguém diferente de mim. O amor não é garantia nem de si mesmo nem do desejo que ele deve habilitar. Isso vai aparecer na relação com os animais, como uma espécie de raio x das nossas formas de amar. Quem trata seus animais como uma parte de si mesmo, humanizando-os realmente como filhos, chamando-os de nenês, por exemplo, pode estar indicando uma forma mais simples e narcísica de amar.'
  ],
  fonte: '(Christian Dunker, Reinvenção da intimidade – políticas do sofrimento cotidiano. Adaptado)'
};

const TEXTO_WAAL = {
  titulo: 'Texto das questões 4 a 6',
  paragrafos: [
    'Estamos sempre em contato com nossos sentimentos, mas a parte complicada é que nossas emoções e nossos sentimentos não são a mesma coisa. Tendemos a confundi-los, mas sentimentos são estados subjetivos internos que, falando em sentido estrito, são conhecidos apenas por aqueles que os possuem. Conheço meus sentimentos, mas não conheço os seus, exceto pelo que você me conta sobre eles. Nós nos comunicamos sobre nossos sentimentos pela linguagem. Emoções, por outro lado, são estados corporais e mentais − a raiva, o medo, a afeição, bem como a busca de vantagens − que movem o comportamento. Desencadeadas por certos estímulos e acompanhadas de mudanças comportamentais, as emoções são detectáveis externamente na expressão facial, na cor da pele, no timbre da voz, nos gestos, no odor e assim por diante. Somente quando a pessoa que experimenta essas mudanças toma consciência delas é que elas se tornam sentimentos, que são experiências conscientes. Mostramos nossas emoções, mas falamos sobre nossos sentimentos.'
  ],
  fonte: '(Frans de Waal, O último abraço da matriarca: as emoções dos animais e o que elas revelam sobre nós.)'
};

const QUESTOES = {
  r01: { // Dia 1 — interpretação de texto
    tema: 'Interpretação de texto', numero: 1, fonte: FONTE_ESFCEX, texto: TEXTO_DUNKER,
    enunciado: 'De acordo com o texto, é possível afirmar que',
    alternativas: [
      'quando tratamos os animais de estimação como se fossem crianças, tendemos a cuidar melhor deles.',
      'diferentemente do amor que nutrimos por animais de estimação, o amor pelos filhos tende a ser narcisista.',
      'é mais simples amar pessoas do que animais de estimação, pois estes podem ser muito agressivos.',
      'aqueles que conseguem amar pessoas diferentes de si apresentam maior capacidade de empatia e afeição.',
      'o modo como alguém se relaciona com seus animais de estimação pode revelar o modo como ama as pessoas.'
    ],
    video: { id: 'C8-B2JlM1bw', titulo: 'Português VUNESP EsFCEx 2022 — Conhecimentos Básicos, Questão 1', canal: 'Sistema de Questões · Décio Terror' }
  },
  r02: { // Dia 2 — pontuação (e crase)
    tema: 'Pontuação e crase', numero: 2, fonte: FONTE_ESFCEX, texto: TEXTO_DUNKER,
    enunciado: 'Assinale a alternativa cujo trecho reescrito está de acordo com a norma-padrão de pontuação e crase.',
    alternativas: [
      'Contudo, esse é um amor, de baixa qualidade e de grande aptidão à se dispersar...',
      'E, muitas vezes, essa confusão se infiltra e causa prejuízos à vida dos casais.',
      'Nossa relação, com os animais repete, de maneira invertida, os cuidados ofertados à nós...',
      'Em relação à animais de estimação, cada um, revive a forma de amar e ser amado...',
      'Daí a importância de amar, o outro, dando à ele, algum espaço, para à realidade de ser um estranho...'
    ],
    video: { id: '6P1ZUO2YFiU', titulo: 'Português VUNESP EsFCEx 2022 — Conhecimentos Básicos, Questão 2', canal: 'Sistema de Questões · Décio Terror' }
  },
  r03: { // Dia 3 — sintaxe
    tema: 'Sintaxe (função sintática)', numero: 5, fonte: FONTE_ESFCEX, texto: TEXTO_WAAL,
    enunciado: 'No trecho − Estamos **sempre** em contato com nossos sentimentos... −, a expressão em destaque tem a mesma função sintática do que se destacou em:',
    alternativas: [
      '...nossas emoções e nossos sentimentos não são **a mesma coisa**.',
      '...não conheço **os seus**, exceto pelo que você me conta sobre eles.',
      'Tendemos a confundi-**los** ...',
      '...quando a pessoa que experimenta essas mudanças toma consciência **delas**...',
      '...falando **em sentido estrito**, são conhecidos apenas por aqueles que os possuem.'
    ],
    video: { id: 'nv4nR7JcLBE', titulo: 'Português VUNESP EsFCEx 2022 — Conhecimentos Básicos, Questão 5', canal: 'Sistema de Questões · Décio Terror' }
  }
};
