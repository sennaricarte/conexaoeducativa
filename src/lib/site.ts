export const SITE = {
  name: 'Conexão Educativa',
  url: 'https://conexaoeducativa.com.br',
  tagline: 'Educação explicada para quem precisa decidir',
  description:
    'Guia de decisão educacional para pais e estudantes: bolsas e acesso, escolha de escola e faculdade, cursos e carreira, família e aprendizagem, com fonte primária, prazo conferido e passo a passo.',
};

export const EDITORIAS = [
  {
    slug: 'bolsas-e-acesso',
    nome: 'Bolsas e acesso',
    chamada: 'Enem, Sisu, ProUni, Fies e bolsa em escola particular, com prazo conferido no edital.',
    descricao:
      'Tudo que decide a entrada: Enem, Sisu, ProUni, Fies, bolsa em escola particular e curso gratuito. Cada guia parte do edital ou da fonte oficial, mostra quem pode participar, o que conferir antes de se inscrever e o que fazer depois do resultado.',
    perguntas: [
      'Quem pode se inscrever e qual é a nota ou renda mínima?',
      'Qual é o prazo exato, e onde a inscrição é feita de verdade?',
      'O que acontece depois do resultado: matrícula, lista de espera e documentos?',
      'Bolsa ou financiamento: qual compensa no meu caso, com a conta feita?',
    ],
    fontes: 'MEC, Inep, FNDE, Diário Oficial da União e Portal Único de Acesso ao Ensino Superior.',
  },
  {
    slug: 'escola-e-faculdade',
    nome: 'Escola e faculdade',
    chamada: 'Como escolher, quanto custa de verdade e como conferir se a instituição é reconhecida.',
    descricao:
      'A escolha da escola e da faculdade sem propaganda: custo total além da mensalidade, contrato, EAD ou presencial e a conferência de instituição e curso no e-MEC antes de assinar qualquer matrícula.',
    perguntas: [
      'Quanto custa de verdade, somando mensalidade, taxas, material e transporte?',
      'A faculdade e o curso são reconhecidos pelo MEC? Como conferir no e-MEC?',
      'EAD ou presencial: o que muda no diploma, na rotina e no bolso?',
      'O que observar numa visita à escola antes de fechar o contrato?',
    ],
    fontes: 'e-MEC, MEC, Lei nº 9.870/1999, Código de Defesa do Consumidor e Procon.',
  },
  {
    slug: 'cursos-e-carreira',
    nome: 'Cursos e carreira',
    chamada: 'Curso técnico, graduação e profissão com empregabilidade, com dado oficial e sem achismo.',
    descricao:
      'Formação ligada a trabalho: curso técnico ou faculdade, tempo e custo de cada caminho, e quais áreas empregam, sempre com dado de fonte oficial em vez de lista de profissão em alta copiada de release.',
    perguntas: [
      'Curso técnico ou faculdade: qual entrega retorno mais rápido na minha área?',
      'Quanto tempo e quanto dinheiro cada caminho exige até o primeiro emprego?',
      'Quais áreas estão contratando, segundo dado oficial de emprego?',
      'O certificado desse curso vale para concurso e para o mercado?',
    ],
    fontes: 'MEC, Inep, Censo da Educação Superior, Novo Caged e IBGE.',
  },
  {
    slug: 'familia-e-aprendizagem',
    nome: 'Família e aprendizagem',
    chamada: 'Rotina de estudo, celular na escola, inclusão e transição de ciclo, sem promessa milagrosa.',
    descricao:
      'O lado da família na aprendizagem: rotina de estudo possível, regras do celular na escola, bullying, inclusão e as transições de ciclo. Tema sensível tratado com fonte especializada, sem diagnóstico disfarçado de artigo.',
    perguntas: [
      'Como montar uma rotina de estudo que a família consegue manter?',
      'O que a lei do celular na escola permite e o que proíbe?',
      'Quais são os direitos do aluno com deficiência ou transtorno de aprendizagem?',
      'Como preparar a criança para a troca de escola ou de ciclo?',
    ],
    fontes: 'Lei nº 15.100/2025, LDB, MEC, sociedades médicas e de psicologia e literatura especializada.',
  },
  {
    slug: 'professor-e-escola',
    nome: 'Professor e escola',
    chamada: 'Tecnologia e IA em sala de aula, BNCC explicada, gestão e captação de alunos.',
    descricao:
      'A frente para quem ensina e gere: tecnologia e inteligência artificial em sala de aula com limites claros, BNCC explicada sem juridiquês, gestão escolar e captação de alunos com prova, não com promessa.',
    perguntas: [
      'O que o professor pode usar de IA hoje, e onde estão os limites?',
      'O que a BNCC pede em cada etapa, traduzido para a prática?',
      'Como a escola capta alunos sem depender só de desconto?',
      'Quais ferramentas gratuitas valem o tempo da equipe?',
    ],
    fontes: 'MEC, BNCC, Inep, Censo Escolar e pesquisa educacional revisada.',
  },
] as const;

export type EditoriaSlug = (typeof EDITORIAS)[number]['slug'];

export const editoriaNome = (slug: string) =>
  EDITORIAS.find((e) => e.slug === slug)?.nome ?? slug;

export const fmtData = (d: Date) =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Sao_Paulo',
  }).format(d);
