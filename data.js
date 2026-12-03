// Gerado a partir do cronograma (.docx) e do conteúdo unificado (.pdf)
const ROTEIRO = [
 {
  "etapa": "agente",
  "materia": "Língua Portuguesa",
  "itens": [
   "Interpretação de textos",
   "Sentido e significado",
   "Comunicação",
   "Linguagem",
   "Texto e discurso"
  ],
  "id": "r01",
  "n": 1
 },
 {
  "etapa": "agente",
  "materia": "Língua Portuguesa",
  "itens": [
   "Ortografia",
   "Acentuação",
   "Pontuação",
   "Classes de palavras",
   "Concordância",
   "Regência"
  ],
  "id": "r02",
  "n": 2
 },
 {
  "etapa": "agente",
  "materia": "Língua Portuguesa",
  "itens": [
   "Sintaxe",
   "Crase",
   "Colocação pronominal",
   "Coesão",
   "Coerência",
   "Figuras de linguagem"
  ],
  "id": "r03",
  "n": 3
 },
 {
  "etapa": "agente",
  "materia": "Matemática",
  "itens": [
   "Números",
   "Frações",
   "Operações",
   "Razão",
   "Proporção",
   "Regra de três",
   "Porcentagem"
  ],
  "id": "r04",
  "n": 4
 },
 {
  "etapa": "agente",
  "materia": "Matemática",
  "itens": [
   "Equações",
   "Funções",
   "Juros simples e compostos",
   "Tabelas",
   "Gráficos",
   "Raciocínio lógico"
  ],
  "id": "r05",
  "n": 5
 },
 {
  "etapa": "agente",
  "materia": "Administração Pública",
  "itens": [
   "Princípios",
   "Organização administrativa",
   "Poderes",
   "Atos administrativos",
   "Funções da administração"
  ],
  "id": "r06",
  "n": 6
 },
 {
  "etapa": "agente",
  "materia": "Rotinas administrativas",
  "itens": [
   "Rotinas da Câmara",
   "Documentos",
   "Processos",
   "Redação oficial",
   "Atendimento ao público",
   "Ética"
  ],
  "id": "r07",
  "n": 7
 },
 {
  "etapa": "agente",
  "materia": "Licitações — Lei nº 14.133/2021",
  "itens": [
   "Princípios",
   "Modalidades",
   "Fases",
   "Planejamento",
   "Estudo técnico preliminar (ETP)",
   "Termo de referência"
  ],
  "id": "r08",
  "n": 8
 },
 {
  "etapa": "agente",
  "materia": "Licitações e contratos",
  "itens": [
   "Contratação direta",
   "Habilitação",
   "Julgamento",
   "Recursos",
   "Contratos",
   "Fiscalização e gestão contratual"
  ],
  "id": "r09",
  "n": 9
 },
 {
  "etapa": "agente",
  "materia": "Orçamento público",
  "itens": [
   "PPA",
   "LDO",
   "LOA",
   "Receitas",
   "Despesas",
   "Visão geral da Lei nº 4.320/1964 e da Lei de Responsabilidade Fiscal"
  ],
  "id": "r10",
  "n": 10
 },
 {
  "etapa": "agente",
  "materia": "Patrimônio e legislação",
  "itens": [
   "Bens públicos",
   "Materiais",
   "Controle interno e externo",
   "Lei de Acesso à Informação (LAI)",
   "LGPD"
  ],
  "id": "r11",
  "n": 11
 },
 {
  "etapa": "agente",
  "materia": "Introdução à Contabilidade Pública",
  "itens": [
   "Conceito",
   "Objeto",
   "Regime",
   "Princípios",
   "Receita pública e despesa pública",
   "Primeiro contato com conteúdos de Contador"
  ],
  "id": "r12",
  "n": 12
 },
 {
  "etapa": "agente",
  "materia": "Revisão final",
  "itens": [
   "Processo Legislativo Municipal",
   "Lei Orgânica",
   "Regimento Interno",
   "Informática",
   "Simulado e revisão dos erros"
  ],
  "id": "r13",
  "n": 13
 },
 {
  "etapa": "contador",
  "materia": "Fundamentos da Contabilidade Pública",
  "itens": [
   "Conceito",
   "Objeto",
   "Campo de aplicação",
   "Princípios",
   "Regime",
   "Legislação básica"
  ],
  "id": "r14",
  "n": 14
 },
 {
  "etapa": "contador",
  "materia": "Receita pública",
  "itens": [
   "Conceito",
   "Classificação",
   "Categorias e fontes",
   "Etapas",
   "Aspectos patrimoniais e legais",
   "Contabilização",
   "Deduções",
   "Renúncia",
   "Dívida ativa"
  ],
  "id": "r15",
  "n": 15
 },
 {
  "etapa": "contador",
  "materia": "Despesa pública",
  "itens": [
   "Conceito",
   "Classificação",
   "Categorias",
   "Etapas",
   "Aspectos patrimoniais e legais",
   "Contabilização",
   "Dívida pública",
   "Operações de crédito"
  ],
  "id": "r16",
  "n": 16
 },
 {
  "etapa": "contador",
  "materia": "Revisão leve",
  "itens": [
   "Revisar receita e despesa pública",
   "Refazer questões e organizar dúvidas"
  ],
  "id": "r17",
  "n": 17
 },
 {
  "etapa": "contador",
  "materia": "Variações patrimoniais",
  "itens": [
   "Variações patrimoniais aumentativas e diminutivas",
   "Interferências",
   "Mutações",
   "Fatos permutativos e modificativos"
  ],
  "id": "r18",
  "n": 18
 },
 {
  "etapa": "contador",
  "materia": "MCASP e PCASP",
  "itens": [
   "MCASP",
   "Plano de Contas Aplicado ao Setor Público",
   "Tabela de eventos",
   "Sistemas de contas"
  ],
  "id": "r19",
  "n": 19
 },
 {
  "etapa": "contador",
  "materia": "Demonstrações contábeis",
  "itens": [
   "Balanço Financeiro",
   "Balanço Patrimonial",
   "Balanço Orçamentário",
   "Conceitos e aspectos legais"
  ],
  "id": "r20",
  "n": 20
 },
 {
  "etapa": "contador",
  "materia": "Demonstrações contábeis",
  "itens": [
   "Demonstração das Variações Patrimoniais (DVP)",
   "Elaboração",
   "Apresentação",
   "Análise das demonstrações"
  ],
  "id": "r21",
  "n": 21
 },
 {
  "etapa": "contador",
  "materia": "Lançamentos contábeis",
  "itens": [
   "Previsão da receita",
   "Fixação da despesa",
   "Descentralização orçamentária e financeira",
   "Empenho",
   "Liquidação",
   "Pagamento"
  ],
  "id": "r22",
  "n": 22
 },
 {
  "etapa": "contador",
  "materia": "Registros e encerramento",
  "itens": [
   "Arrecadação",
   "Recolhimento",
   "Destinação da receita",
   "Retenções tributárias",
   "Restos a Pagar",
   "Despesas de Exercícios Anteriores",
   "Suprimento de fundos",
   "Operações de crédito"
  ],
  "id": "r23",
  "n": 23
 },
 {
  "etapa": "contador",
  "materia": "Revisão leve",
  "itens": [
   "Revisar lançamentos contábeis e demonstrações",
   "Resolver questões selecionadas"
  ],
  "id": "r24",
  "n": 24
 },
 {
  "etapa": "contador",
  "materia": "Bens públicos e estoques",
  "itens": [
   "Bens de uso especial, dominicais e de uso comum",
   "Inventário",
   "Administração de materiais",
   "Métodos de avaliação e contabilização"
  ],
  "id": "r25",
  "n": 25
 },
 {
  "etapa": "contador",
  "materia": "Patrimônio público",
  "itens": [
   "Gestão de bens móveis, imóveis e intangíveis",
   "Depreciação",
   "Amortização",
   "Exaustão",
   "Provisões",
   "Contingências",
   "Reservas e perdas"
  ],
  "id": "r26",
  "n": 26
 },
 {
  "etapa": "contador",
  "materia": "Responsabilidade e encerramento",
  "itens": [
   "Prestação de contas",
   "Responsáveis",
   "Conformidade de gestão e contábil",
   "Encerramento do exercício",
   "Consórcios públicos"
  ],
  "id": "r27",
  "n": 27
 },
 {
  "etapa": "contador",
  "materia": "Orçamento público",
  "itens": [
   "Princípios",
   "Métodos",
   "Técnicas",
   "Ciclo orçamentário",
   "PPA",
   "LDO",
   "LOA",
   "Créditos adicionais",
   "Receitas e despesas"
  ],
  "id": "r28",
  "n": 28
 },
 {
  "etapa": "contador",
  "materia": "Licitações, contratos e convênios",
  "itens": [
   "Modalidades",
   "Dispensa",
   "Inexigibilidade",
   "Pregão",
   "Contratos",
   "Compras",
   "Convênios",
   "Instrumentos de repasse e cooperação"
  ],
  "id": "r29",
  "n": 29
 },
 {
  "etapa": "contador",
  "materia": "Legislação, auditoria e controladoria",
  "itens": [
   "LRF",
   "Lei nº 4.320/1964",
   "Auditoria interna e governamental",
   "Controladoria",
   "Planejamento financeiro",
   "LAI",
   "Ética"
  ],
  "id": "r30",
  "n": 30
 },
 {
  "etapa": "contador",
  "materia": "Revisão geral e simulado",
  "itens": [
   "Revisão dos pontos de maior dificuldade",
   "Português",
   "Matemática",
   "Simulado completo de Contador",
   "Correção detalhada"
  ],
  "id": "r31",
  "n": 31
 },
 {
  "etapa": "contador",
  "materia": "Véspera da prova",
  "itens": [
   "Revisão leve",
   "Fórmulas, classificações e lançamentos",
   "Leitura dos erros mais frequentes",
   "Descanso"
  ],
  "id": "r32",
  "n": 32
 }
];
const PROVAS = [
 {
  "etapa": "agente",
  "data": "20/12",
  "texto": "Concurso de Agente Administrativo — Câmara Municipal de Sete Barras."
 },
 {
  "etapa": "contador",
  "data": "10/01",
  "texto": "Concurso de Contador — Prefeitura Municipal de Sete Barras."
 }
];
const CONTEUDO = [
 {
  "id": "m01",
  "nome": "Língua Portuguesa",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Interpretação e compreensão de textos.",
    "id": "m01.1"
   },
   {
    "tag": "COMUM",
    "texto": "Significação das palavras: sinônimos, antônimos, sentido próprio e figurado.",
    "id": "m01.2"
   },
   {
    "tag": "COMUM",
    "texto": "Ortografia oficial, acentuação e pontuação.",
    "id": "m01.3"
   },
   {
    "tag": "COMUM",
    "texto": "Classes de palavras: substantivo, adjetivo, numeral, pronome, verbo, advérbio, preposição e conjunção.",
    "id": "m01.4"
   },
   {
    "tag": "COMUM",
    "texto": "Concordância verbal e nominal.",
    "id": "m01.5"
   },
   {
    "tag": "COMUM",
    "texto": "Regência verbal e nominal.",
    "id": "m01.6"
   },
   {
    "tag": "COMUM",
    "texto": "Crase.",
    "id": "m01.7"
   },
   {
    "tag": "COMUM",
    "texto": "Sintaxe.",
    "id": "m01.8"
   },
   {
    "tag": "COMUM",
    "texto": "Colocação pronominal.",
    "id": "m01.9"
   },
   {
    "tag": "CÂMARA",
    "texto": "Comunicação: linguagem, texto e discurso.",
    "id": "m01.10"
   },
   {
    "tag": "CÂMARA",
    "texto": "Texto, contexto e construção dos sentidos.",
    "id": "m01.11"
   },
   {
    "tag": "CÂMARA",
    "texto": "Coesão e coerência textuais.",
    "id": "m01.12"
   },
   {
    "tag": "CÂMARA",
    "texto": "Intertextualidade e polifonia.",
    "id": "m01.13"
   },
   {
    "tag": "CÂMARA",
    "texto": "Norma culta e variedades linguísticas; dialetos, registros e gírias.",
    "id": "m01.14"
   },
   {
    "tag": "CÂMARA",
    "texto": "Denotação e conotação; figuras de linguagem.",
    "id": "m01.15"
   },
   {
    "tag": "CÂMARA",
    "texto": "Homonímia, paronímia, polissemia e ambiguidade.",
    "id": "m01.16"
   },
   {
    "tag": "CÂMARA",
    "texto": "Estrutura e processos de formação de palavras.",
    "id": "m01.17"
   },
   {
    "tag": "CÂMARA",
    "texto": "Orações coordenadas e subordinadas.",
    "id": "m01.18"
   },
   {
    "tag": "CÂMARA",
    "texto": "Flexões, emprego e valores semânticos das classes de palavras, com ênfase em verbos, pronomes, conjunções e preposições.",
    "id": "m01.19"
   },
   {
    "tag": "CÂMARA",
    "texto": "Vícios de linguagem.",
    "id": "m01.20"
   }
  ]
 },
 {
  "id": "m02",
  "nome": "Matemática e Raciocínio Lógico",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Números inteiros e racionais: operações e propriedades.",
    "id": "m02.1"
   },
   {
    "tag": "COMUM",
    "texto": "Frações ordinárias e decimais; representação e operações.",
    "id": "m02.2"
   },
   {
    "tag": "COMUM",
    "texto": "Razão, proporção e grandezas proporcionais.",
    "id": "m02.3"
   },
   {
    "tag": "COMUM",
    "texto": "Regra de três simples e composta.",
    "id": "m02.4"
   },
   {
    "tag": "COMUM",
    "texto": "Porcentagem.",
    "id": "m02.5"
   },
   {
    "tag": "COMUM",
    "texto": "Equações do primeiro grau.",
    "id": "m02.6"
   },
   {
    "tag": "COMUM",
    "texto": "Sistema métrico e unidades de medida.",
    "id": "m02.7"
   },
   {
    "tag": "COMUM",
    "texto": "Geometria: área e volume.",
    "id": "m02.8"
   },
   {
    "tag": "COMUM",
    "texto": "Resolução de situações-problema.",
    "id": "m02.9"
   },
   {
    "tag": "COMUM",
    "texto": "Raciocínio lógico.",
    "id": "m02.10"
   },
   {
    "tag": "CÂMARA",
    "texto": "Estruturas lógicas, lógica da argumentação e diagramas lógicos.",
    "id": "m02.11"
   },
   {
    "tag": "CÂMARA",
    "texto": "Potenciação e radiciação.",
    "id": "m02.12"
   },
   {
    "tag": "CÂMARA",
    "texto": "Múltiplos e divisores; máximo divisor comum (MDC) e mínimo múltiplo comum (MMC).",
    "id": "m02.13"
   },
   {
    "tag": "CÂMARA",
    "texto": "Expressões numéricas.",
    "id": "m02.14"
   },
   {
    "tag": "CÂMARA",
    "texto": "Equações do segundo grau.",
    "id": "m02.15"
   },
   {
    "tag": "CÂMARA",
    "texto": "Sistemas de equações do primeiro e segundo graus.",
    "id": "m02.16"
   },
   {
    "tag": "CÂMARA",
    "texto": "Funções do primeiro e segundo graus.",
    "id": "m02.17"
   },
   {
    "tag": "CÂMARA",
    "texto": "Triângulo retângulo e relações métricas.",
    "id": "m02.18"
   },
   {
    "tag": "CÂMARA",
    "texto": "Semelhança de triângulos.",
    "id": "m02.19"
   },
   {
    "tag": "CÂMARA",
    "texto": "Relações trigonométricas: seno, cosseno e tangente.",
    "id": "m02.20"
   },
   {
    "tag": "CÂMARA",
    "texto": "Teorema de Pitágoras e ângulos.",
    "id": "m02.21"
   },
   {
    "tag": "CÂMARA",
    "texto": "Perímetro.",
    "id": "m02.22"
   },
   {
    "tag": "CÂMARA",
    "texto": "Médias aritméticas simples e ponderadas.",
    "id": "m02.23"
   },
   {
    "tag": "CÂMARA",
    "texto": "Conjunto dos números reais, números racionais e números primos.",
    "id": "m02.24"
   },
   {
    "tag": "CONTADOR",
    "texto": "Juros simples e compostos.",
    "id": "m02.25"
   },
   {
    "tag": "CONTADOR",
    "texto": "Tabelas e gráficos.",
    "id": "m02.26"
   }
  ]
 },
 {
  "id": "m03",
  "nome": "Conhecimentos Gerais e Atualidades",
  "topicos": [
   {
    "tag": "CÂMARA",
    "texto": "Conhecimentos municipais, estaduais e nacionais sobre política, economia, geografia, sociedade, cultura e história.",
    "id": "m03.1"
   },
   {
    "tag": "CÂMARA",
    "texto": "Atualidades de política, economia, sociedade, educação, segurança, tecnologia, energia e relações internacionais.",
    "id": "m03.2"
   },
   {
    "tag": "CÂMARA",
    "texto": "Desenvolvimento sustentável, responsabilidade socioambiental e ecologia, inclusive suas vinculações históricas.",
    "id": "m03.3"
   },
   {
    "tag": "CÂMARA",
    "texto": "Fatos e notícias locais, nacionais e internacionais veiculados em jornais, revistas, rádio, televisão e internet.",
    "id": "m03.4"
   }
  ]
 },
 {
  "id": "m04",
  "nome": "Administração Pública e Gestão Administrativa",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Administração Pública e organização administrativa.",
    "id": "m04.1"
   },
   {
    "tag": "COMUM",
    "texto": "Princípios da Administração Pública.",
    "id": "m04.2"
   },
   {
    "tag": "COMUM",
    "texto": "Controle interno e externo da Administração Pública.",
    "id": "m04.3"
   },
   {
    "tag": "COMUM",
    "texto": "Gestão administrativa e organização do trabalho público.",
    "id": "m04.4"
   },
   {
    "tag": "CÂMARA",
    "texto": "Poderes e atos administrativos.",
    "id": "m04.5"
   },
   {
    "tag": "CÂMARA",
    "texto": "Planejamento, organização, direção e controle.",
    "id": "m04.6"
   },
   {
    "tag": "CÂMARA",
    "texto": "Organização e funcionamento administrativo da Câmara Municipal.",
    "id": "m04.7"
   },
   {
    "tag": "CÂMARA",
    "texto": "Rotinas e procedimentos administrativos.",
    "id": "m04.8"
   },
   {
    "tag": "CÂMARA",
    "texto": "Gestão de documentos, processos e informações.",
    "id": "m04.9"
   },
   {
    "tag": "CÂMARA",
    "texto": "Redação oficial e elaboração de documentos administrativos.",
    "id": "m04.10"
   },
   {
    "tag": "CÂMARA",
    "texto": "Manual de Redação da Presidência da República.",
    "id": "m04.11"
   },
   {
    "tag": "CÂMARA",
    "texto": "Atendimento ao público, comunicação organizacional e relações interpessoais.",
    "id": "m04.12"
   },
   {
    "tag": "CÂMARA",
    "texto": "Ética, integridade e responsabilidade profissional.",
    "id": "m04.13"
   },
   {
    "tag": "CONTADOR",
    "texto": "Sistemas de informação contábil-gerencial.",
    "id": "m04.14"
   },
   {
    "tag": "CONTADOR",
    "texto": "Controladoria: definição e objetivos.",
    "id": "m04.15"
   },
   {
    "tag": "CONTADOR",
    "texto": "Planejamento de longo prazo: implementação, revisão e atualização de planos.",
    "id": "m04.16"
   },
   {
    "tag": "CONTADOR",
    "texto": "Planejamento financeiro e de investimentos de capital.",
    "id": "m04.17"
   },
   {
    "tag": "CONTADOR",
    "texto": "Planejamento orçamentário; integração entre planejamento e controle; organização do controle.",
    "id": "m04.18"
   }
  ]
 },
 {
  "id": "m05",
  "nome": "Orçamento e Finanças Públicas",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Orçamento público e planejamento das finanças públicas.",
    "id": "m05.1"
   },
   {
    "tag": "COMUM",
    "texto": "Plano Plurianual (PPA).",
    "id": "m05.2"
   },
   {
    "tag": "COMUM",
    "texto": "Lei de Diretrizes Orçamentárias (LDO).",
    "id": "m05.3"
   },
   {
    "tag": "COMUM",
    "texto": "Lei Orçamentária Anual (LOA).",
    "id": "m05.4"
   },
   {
    "tag": "CÂMARA",
    "texto": "Noções de orçamento e finanças públicas.",
    "id": "m05.5"
   },
   {
    "tag": "CONTADOR",
    "texto": "Princípios orçamentários.",
    "id": "m05.6"
   },
   {
    "tag": "CONTADOR",
    "texto": "Métodos, técnicas e instrumentos do orçamento público; normas legais aplicáveis.",
    "id": "m05.7"
   },
   {
    "tag": "CONTADOR",
    "texto": "Receita pública: categorias, fontes e estágios.",
    "id": "m05.8"
   },
   {
    "tag": "CONTADOR",
    "texto": "Dívida ativa.",
    "id": "m05.9"
   },
   {
    "tag": "CONTADOR",
    "texto": "Despesa pública: categorias e estágios.",
    "id": "m05.10"
   },
   {
    "tag": "CONTADOR",
    "texto": "Ciclo orçamentário.",
    "id": "m05.11"
   },
   {
    "tag": "CONTADOR",
    "texto": "Créditos adicionais.",
    "id": "m05.12"
   },
   {
    "tag": "CONTADOR",
    "texto": "Suprimento de fundos.",
    "id": "m05.13"
   },
   {
    "tag": "CONTADOR",
    "texto": "Restos a Pagar.",
    "id": "m05.14"
   },
   {
    "tag": "CONTADOR",
    "texto": "Despesas de exercícios anteriores.",
    "id": "m05.15"
   }
  ]
 },
 {
  "id": "m06",
  "nome": "Licitações e Contratos Administrativos",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Lei Federal nº 14.133/2021 — Lei de Licitações e Contratos Administrativos.",
    "id": "m06.1"
   },
   {
    "tag": "COMUM",
    "texto": "Modalidades, dispensa e inexigibilidade.",
    "id": "m06.2"
   },
   {
    "tag": "COMUM",
    "texto": "Contratos administrativos, compras públicas e procedimentos de contratação.",
    "id": "m06.3"
   },
   {
    "tag": "CÂMARA",
    "texto": "Princípios, objetivos, fases e critérios de julgamento.",
    "id": "m06.4"
   },
   {
    "tag": "CÂMARA",
    "texto": "Planejamento das contratações públicas.",
    "id": "m06.5"
   },
   {
    "tag": "CÂMARA",
    "texto": "Estudos Técnicos Preliminares (ETP), Termo de Referência e Projeto Básico.",
    "id": "m06.6"
   },
   {
    "tag": "CÂMARA",
    "texto": "Matriz de riscos, pesquisa de preços e orçamento estimado.",
    "id": "m06.7"
   },
   {
    "tag": "CÂMARA",
    "texto": "Editais, publicidade e prazos legais.",
    "id": "m06.8"
   },
   {
    "tag": "CÂMARA",
    "texto": "Licitação eletrônica e presencial.",
    "id": "m06.9"
   },
   {
    "tag": "CÂMARA",
    "texto": "Apresentação, julgamento e classificação de propostas.",
    "id": "m06.10"
   },
   {
    "tag": "CÂMARA",
    "texto": "Habilitação, negociação, recursos e impugnações.",
    "id": "m06.11"
   },
   {
    "tag": "CÂMARA",
    "texto": "Adjudicação, homologação, revogação e anulação.",
    "id": "m06.12"
   },
   {
    "tag": "CÂMARA",
    "texto": "Procedimentos auxiliares: credenciamento, pré-qualificação, Sistema de Registro de Preços, registro cadastral e Procedimento de Manifestação de Interesse.",
    "id": "m06.13"
   },
   {
    "tag": "CÂMARA",
    "texto": "Gestão e fiscalização de contratos; alterações, prorrogações, reajustes e reequilíbrio econômico-financeiro.",
    "id": "m06.14"
   },
   {
    "tag": "CÂMARA",
    "texto": "Responsabilidade dos agentes públicos e sanções administrativas.",
    "id": "m06.15"
   },
   {
    "tag": "CÂMARA",
    "texto": "Portal Nacional de Contratações Públicas (PNCP) e sistemas eletrônicos de contratações.",
    "id": "m06.16"
   },
   {
    "tag": "CONTADOR",
    "texto": "Pregão.",
    "id": "m06.17"
   },
   {
    "tag": "CONTADOR",
    "texto": "Contabilização de operações relacionadas a contratos e compras públicas.",
    "id": "m06.18"
   }
  ]
 },
 {
  "id": "m07",
  "nome": "Contabilidade Pública",
  "topicos": [
   {
    "tag": "CONTADOR",
    "texto": "Conceito, objeto e regime da Contabilidade Pública.",
    "id": "m07.1"
   },
   {
    "tag": "CONTADOR",
    "texto": "Princípios de Contabilidade sob a perspectiva do Setor Público.",
    "id": "m07.2"
   },
   {
    "tag": "CONTADOR",
    "texto": "Campo de aplicação e legislação básica.",
    "id": "m07.3"
   },
   {
    "tag": "CONTADOR",
    "texto": "Receita pública: conceito, classificação e estágios; aspectos patrimoniais e legais; contabilização, deduções, renúncia e destinação da receita; dívida ativa.",
    "id": "m07.4"
   },
   {
    "tag": "CONTADOR",
    "texto": "Despesa pública: conceito, classificação e estágios; aspectos patrimoniais e legais; contabilização, dívida pública e operações de crédito.",
    "id": "m07.5"
   },
   {
    "tag": "CONTADOR",
    "texto": "Variações Patrimoniais Ativas e Passivas: interferências, mutações, acréscimos e decréscimos patrimoniais.",
    "id": "m07.6"
   },
   {
    "tag": "CONTADOR",
    "texto": "Manual de Contabilidade Aplicada ao Setor Público (MCASP), em edição atualizada.",
    "id": "m07.7"
   },
   {
    "tag": "CONTADOR",
    "texto": "Plano de Contas Aplicado ao Setor Público (PCASP).",
    "id": "m07.8"
   },
   {
    "tag": "CONTADOR",
    "texto": "Tabela de Eventos: conceito, estrutura e fundamentos lógicos.",
    "id": "m07.9"
   },
   {
    "tag": "CONTADOR",
    "texto": "Sistemas de informações contábeis e sistemas de contas.",
    "id": "m07.10"
   },
   {
    "tag": "CONTADOR",
    "texto": "Manuais de Receita, Despesa e Dívida Ativa.",
    "id": "m07.11"
   },
   {
    "tag": "CONTADOR",
    "texto": "Demonstrações contábeis: Balanço Financeiro, Balanço Patrimonial, Balanço Orçamentário e Demonstração das Variações Patrimoniais; conceitos, aspectos legais, apresentação, elaboração e análise.",
    "id": "m07.12"
   },
   {
    "tag": "CONTADOR",
    "texto": "Registros de operações típicas: previsão da receita; dotação da despesa; descentralização de créditos orçamentários e recursos financeiros; empenho, liquidação e pagamento; arrecadação, recolhimento e destinação da receita; retenções tributárias; renúncia e deduções da receita; Restos a Pagar; despesas de exercícios anteriores; suprimento de fundos; operações de crédito.",
    "id": "m07.13"
   }
  ]
 },
 {
  "id": "m08",
  "nome": "Patrimônio e Bens Públicos",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Gestão de materiais, patrimônio e bens públicos.",
    "id": "m08.1"
   },
   {
    "tag": "CÂMARA",
    "texto": "Noções de gestão de materiais, patrimônio e controle dos bens públicos.",
    "id": "m08.2"
   },
   {
    "tag": "CONTADOR",
    "texto": "Bens públicos de uso especial, dominiais e de uso geral: conceitos e aspectos legais e contábeis.",
    "id": "m08.3"
   },
   {
    "tag": "CONTADOR",
    "texto": "Inventário e administração de material; métodos de avaliação e contabilização.",
    "id": "m08.4"
   },
   {
    "tag": "CONTADOR",
    "texto": "Gestão patrimonial de bens móveis, imóveis e intangíveis.",
    "id": "m08.5"
   },
   {
    "tag": "CONTADOR",
    "texto": "Registros patrimoniais: depreciação, amortização e exaustão.",
    "id": "m08.6"
   },
   {
    "tag": "CONTADOR",
    "texto": "Provisões; apropriação de receitas e despesas pelo regime de competência.",
    "id": "m08.7"
   },
   {
    "tag": "CONTADOR",
    "texto": "Contingências passivas, reservas, perdas e ajustes de exercícios anteriores.",
    "id": "m08.8"
   }
  ]
 },
 {
  "id": "m09",
  "nome": "Controle, Auditoria e Prestação de Contas",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Controle interno e externo da Administração Pública.",
    "id": "m09.1"
   },
   {
    "tag": "CONTADOR",
    "texto": "Tomada e prestação de contas.",
    "id": "m09.2"
   },
   {
    "tag": "CONTADOR",
    "texto": "Diversos responsáveis.",
    "id": "m09.3"
   },
   {
    "tag": "CONTADOR",
    "texto": "Conformidade de gestão e conformidade contábil.",
    "id": "m09.4"
   },
   {
    "tag": "CONTADOR",
    "texto": "Procedimentos de encerramento do exercício.",
    "id": "m09.5"
   },
   {
    "tag": "CONTADOR",
    "texto": "Noções de auditoria e normas brasileiras de auditoria interna.",
    "id": "m09.6"
   },
   {
    "tag": "CONTADOR",
    "texto": "Independência, competência profissional, âmbito e execução do trabalho e administração do órgão de auditoria interna.",
    "id": "m09.7"
   },
   {
    "tag": "CONTADOR",
    "texto": "Auditoria no Setor Público: finalidades, objetivos, abrangência, formas e tipos de auditoria governamental.",
    "id": "m09.8"
   }
  ]
 },
 {
  "id": "m10",
  "nome": "Legislação e Normas",
  "topicos": [
   {
    "tag": "COMUM",
    "texto": "Lei Federal nº 14.133/2021 — Licitações e Contratos Administrativos.",
    "id": "m10.1"
   },
   {
    "tag": "COMUM",
    "texto": "Lei Complementar nº 101/2000 — Lei de Responsabilidade Fiscal.",
    "id": "m10.2"
   },
   {
    "tag": "COMUM",
    "texto": "Lei Federal nº 12.527/2011 — Lei de Acesso à Informação.",
    "id": "m10.3"
   },
   {
    "tag": "CÂMARA",
    "texto": "Lei Orgânica do Município.",
    "id": "m10.4"
   },
   {
    "tag": "CÂMARA",
    "texto": "Regimento Interno da Câmara Municipal.",
    "id": "m10.5"
   },
   {
    "tag": "CÂMARA",
    "texto": "Lei Federal nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD).",
    "id": "m10.6"
   },
   {
    "tag": "CONTADOR",
    "texto": "Lei Federal nº 4.320/1964.",
    "id": "m10.7"
   },
   {
    "tag": "CONTADOR",
    "texto": "Lei Complementar nº 101/2000 — Lei de Responsabilidade Fiscal, inclusive administração da receita pública, previsão e arrecadação tributária, renúncia de receita e medidas de compensação.",
    "id": "m10.8"
   },
   {
    "tag": "CONTADOR",
    "texto": "Normas de Contabilidade Pública e MCASP.",
    "id": "m10.9"
   },
   {
    "tag": "CONTADOR",
    "texto": "Legislação aplicável a convênios, contratos de repasse e termos de cooperação.",
    "id": "m10.10"
   }
  ]
 },
 {
  "id": "m11",
  "nome": "Processo Legislativo Municipal",
  "topicos": [
   {
    "tag": "CÂMARA",
    "texto": "Organização e funcionamento da Câmara Municipal.",
    "id": "m11.1"
   },
   {
    "tag": "CÂMARA",
    "texto": "Competências do Poder Legislativo Municipal, da Mesa Diretora, da Presidência, dos Vereadores e das Comissões Legislativas.",
    "id": "m11.2"
   },
   {
    "tag": "CÂMARA",
    "texto": "Processo legislativo: iniciativa, elaboração, tramitação, discussão, votação, aprovação, sanção, veto, promulgação e publicação.",
    "id": "m11.3"
   },
   {
    "tag": "CÂMARA",
    "texto": "Espécies normativas municipais: leis ordinárias, leis complementares, decretos legislativos e resoluções.",
    "id": "m11.4"
   },
   {
    "tag": "CÂMARA",
    "texto": "Proposições: projetos de lei, requerimentos, indicações, moções e emendas.",
    "id": "m11.5"
   },
   {
    "tag": "CÂMARA",
    "texto": "Sessões legislativas e reuniões das Comissões.",
    "id": "m11.6"
   },
   {
    "tag": "CÂMARA",
    "texto": "Fiscalização e controle dos atos do Poder Executivo.",
    "id": "m11.7"
   },
   {
    "tag": "CÂMARA",
    "texto": "Lei Orgânica do Município e Regimento Interno da Câmara Municipal.",
    "id": "m11.8"
   }
  ]
 },
 {
  "id": "m12",
  "nome": "Informática",
  "topicos": [
   {
    "tag": "CÂMARA",
    "texto": "Windows 11.",
    "id": "m12.1"
   },
   {
    "tag": "CÂMARA",
    "texto": "Microsoft Word e Microsoft Excel.",
    "id": "m12.2"
   },
   {
    "tag": "CÂMARA",
    "texto": "Documentos Google e Planilhas Google.",
    "id": "m12.3"
   },
   {
    "tag": "CÂMARA",
    "texto": "Internet, navegação e pesquisa na web.",
    "id": "m12.4"
   },
   {
    "tag": "CÂMARA",
    "texto": "Correio eletrônico.",
    "id": "m12.5"
   },
   {
    "tag": "CÂMARA",
    "texto": "Navegadores Microsoft Edge e Google Chrome.",
    "id": "m12.6"
   },
   {
    "tag": "CÂMARA",
    "texto": "Armazenamento e compartilhamento de arquivos em nuvem; Google Drive.",
    "id": "m12.7"
   },
   {
    "tag": "CÂMARA",
    "texto": "Segurança da informação: conceitos, códigos maliciosos, golpes, ataques na internet e spam.",
    "id": "m12.8"
   },
   {
    "tag": "CÂMARA",
    "texto": "Riscos relacionados a cookies, janelas pop-up e plug-ins.",
    "id": "m12.9"
   },
   {
    "tag": "CÂMARA",
    "texto": "Mecanismos e procedimentos de segurança; uso seguro da internet.",
    "id": "m12.10"
   },
   {
    "tag": "CÂMARA",
    "texto": "Segurança de computadores, redes e dispositivos móveis.",
    "id": "m12.11"
   },
   {
    "tag": "CÂMARA",
    "texto": "Componentes básicos de computadores e periféricos.",
    "id": "m12.12"
   }
  ]
 },
 {
  "id": "m13",
  "nome": "Convênios e Consórcios Públicos",
  "topicos": [
   {
    "tag": "CONTADOR",
    "texto": "Consórcios públicos: conceito e contabilização.",
    "id": "m13.1"
   },
   {
    "tag": "CONTADOR",
    "texto": "Convênios, contratos de repasse e termos de cooperação celebrados por órgãos e entidades da Administração Pública Municipal com órgãos ou entidades públicas ou privadas sem fins lucrativos.",
    "id": "m13.2"
   },
   {
    "tag": "CONTADOR",
    "texto": "Execução de programas, projetos e atividades de interesse recíproco que envolvam transferência de recursos financeiros do Orçamento Fiscal do Município.",
    "id": "m13.3"
   }
  ]
 }
];
