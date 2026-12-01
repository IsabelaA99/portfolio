// Dados pessoais e textos da página inicial. Fonte única de verdade: componentes só leem daqui.
// Telefone e e-mail pessoal NÃO entram aqui de propósito (privacidade).

export const profile = {
  name: 'Isabela França Potokhotski',
  shortName: 'Isabela Potokhotski',
  initials: 'IP',
  location: 'Brasília, DF',
  role: 'IA Aplicada · Dados · Full Stack',
  headline: ['Do dado ao agente,', 'com teste e contexto.'],
  intro:
    'Desenvolvedora júnior em Brasília. Construo agentes com LLM, pipelines de dados e as interfaces que usam esses sistemas, sempre com testes e documentação.',
  availability: 'Aberta a vagas júnior',

  links: {
    linkedin: 'https://www.linkedin.com/in/isabela-potokhotski/',
    github: 'https://github.com/IsabelaA99',
  },

  // E-mail de contato vem de variável de ambiente (VITE_CONTACT_EMAIL) para não ficar no código.
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || '',

  resume: {
    // TODO: gerar o PDF do currículo SEM telefone e e-mail e salvar em public/curriculo.pdf
    file: '/curriculo.pdf',
    available: false,
  },

  photo: {
    // Arquivo em src/assets/foto.jpg (recortado 3:4, sem metadados)
    available: true,
    alt: 'Foto de Isabela Potokhotski, de cabelo cacheado, sorrindo',
  },
}

export const about = {
  label: 'Sobre',
  number: '01',
  title: ['IA, dados e interface', 'no mesmo projeto.'],
  intro:
    'Formada em Análise e Desenvolvimento de Sistemas, hoje faço a Residência em IA do Instituto Eldorado com a UnB. Trabalhei com BI no Ministério dos Transportes e com desenvolvimento web numa empresa júnior.',
  pillars: [
    {
      title: 'IA que roda em produção',
      body: 'Trato IA como software: contratos entre agentes, testes automatizados, avaliação offline e proteção contra injeção de prompt.',
    },
    {
      title: 'Dados confiáveis',
      body: 'Antes do dashboard vem a limpeza. Uso SQL, Power Query e Python para validar e consolidar dados que outras pessoas vão usar para decidir.',
    },
    {
      title: 'Interface acessível',
      body: 'Front-end em React com navegação por teclado, contraste adequado e textos que mostram a incerteza do modelo em vez de escondê-la.',
    },
  ],
  // Só números verificáveis.
  metrics: [
    { value: '3', label: 'projetos de IA em destaque' },
    { value: '3', label: 'experiências práticas em IA, dados e software' },
    { value: '1', label: 'resumo publicado em anais científicos' },
  ],
  education: [
    {
      period: '2024 – 2026',
      title: 'Análise e Desenvolvimento de Sistemas',
      place: 'UNICEPLAC · concluído',
    },
    {
      period: 'Set/2026 – atual', // TODO: confirmar término previsto (Abr/2027?)
      title: 'Residência em Inteligência Artificial',
      place: 'Instituto Eldorado e UnB · PBIA/MCTI e Softex',
    },
    {
      period: 'Em andamento', // TODO: informar ano de início do curso na UCB
      title: 'Engenharia de Software',
      place: 'Universidade Católica de Brasília · 1º semestre',
    },
  ],
}
