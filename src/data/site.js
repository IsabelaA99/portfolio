// Textos de interface (menu, rótulos, botões). Conteúdo pessoal fica em profile.js e afins.
// Mantido em um único objeto para facilitar a tradução futura (i18n).

export const nav = [
  // `sections`: ids das seções que deixam este item ativo no menu
  { id: 'inicio', label: 'Início', sections: ['inicio'] },
  { id: 'sobre', label: 'Sobre', sections: ['sobre', 'experiencia', 'stack'] },
  { id: 'projetos', label: 'Projetos', sections: ['projetos'] },
  { id: 'contato', label: 'Contato', sections: ['contato'] },
]

export const ui = {
  skipLink: 'Pular para o conteúdo',
  loading: 'Carregando o portfólio',
  navLabel: 'Navegação principal',
  notFoundTitle: 'Página não encontrada',
  notFoundBody: 'O endereço não existe ou foi movido.',
  backHome: 'Voltar ao início',
  errorTitle: 'Algo deu errado',
  errorBody: 'Um erro inesperado impediu a página de carregar. Tente recarregar.',
  reload: 'Recarregar',

  hero: {
    ctaProjects: 'Ver projetos',
    ctaResume: 'Currículo',
    social: 'Redes',
  },

  about: { educationTitle: 'Formação', metricsTitle: 'Em números' },

  stack: { filterLabel: 'Filtrar por área', countSuffix: 'tecnologias' },

  projects: {
    details: 'Detalhes',
    detailsOf: (title) => `Ver detalhes de ${title}`,
    certificatesEmpty: 'Nenhum certificado cadastrado.',
  },

  projectDetail: {
    back: 'Voltar',
    breadcrumbLabel: 'Trilha de navegação',
    role: 'Meu papel',
    officialTitle: 'Título na equipe',
    team: 'Equipe',
    period: 'Quando',
    context: 'Contexto',
    highlights: 'Em 30 segundos',
    problem: 'Problema',
    solution: 'Solução',
    gallery: 'Telas',
    openImage: 'Abrir imagem em tamanho real (nova aba)',
    contributions: 'O que eu fiz',
    stack: 'Stack',
    skills: 'Competências demonstradas',
    results: 'Resultados',
    learnings: 'Aprendizados',
    links: 'Links',
    repo: 'Repositório',
    repoPrivate: 'Repositório privado',
    repoPrivateNote: 'O código é de um repositório privado da equipe. Os detalhes acima descrevem só o que eu fiz.',
    demo: 'Demo',
    next: 'Próximo projeto',
  },

  contact: {
    label: 'Contato',
    number: '05',
    title: ['Vamos conversar', 'sobre uma vaga?'],
    intro: 'Escreva pelo formulário (ele abre o seu programa de e-mail) ou me chame no LinkedIn.',
    name: 'Nome',
    email: 'Seu e-mail',
    message: 'Mensagem',
    submit: 'Preparar e-mail',
    note: 'Nada é enviado por este site: o botão abre o seu programa de e-mail com a mensagem pronta.',
    missingEmail: 'O e-mail de contato ainda não foi configurado. Use o LinkedIn.',
    subject: (name) => `Contato pelo portfólio — ${name}`,
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },

  resumeModal: {
    title: 'Currículo',
    close: 'Fechar',
    open: 'Abrir em nova aba',
    unavailable: 'A versão pública do currículo está sendo atualizada. Enquanto isso, veja minha trajetória no LinkedIn.',
  },

  footer: {
    backToTop: 'Voltar ao topo',
    rights: (year, name) => `© ${year} ${name}`,
  },
}
