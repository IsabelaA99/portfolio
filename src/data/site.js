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
  navLabel: 'Navegação principal',
  notFoundTitle: 'Página não encontrada',
  notFoundBody: 'O endereço não existe ou foi movido.',
  backHome: 'Voltar ao início',
}
