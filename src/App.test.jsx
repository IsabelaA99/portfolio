import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App'

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('roteamento', () => {
  it('mostra o menu com os quatro itens', () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: /navegação principal/i })
    for (const label of ['Início', 'Sobre', 'Projetos', 'Contato']) {
      expect(nav).toHaveTextContent(label)
    }
  })

  it('tem link para pular para o conteúdo', () => {
    renderAt('/')
    expect(screen.getByRole('link', { name: /pular para o conteúdo/i })).toHaveAttribute('href', '#conteudo')
  })

  it('mostra 404 em rota inexistente', () => {
    renderAt('/nao-existe')
    expect(screen.getByRole('heading', { name: /página não encontrada/i })).toBeInTheDocument()
  })
})
