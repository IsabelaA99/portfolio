import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from '../App'
import { projects } from '../data/projects'

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('página de detalhe do projeto', () => {
  it.each(projects.map((p) => [p.slug, p]))('renderiza %s com as seções principais', (_slug, project) => {
    renderAt(`/projetos/${project.slug}`)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(project.title)
    for (const title of ['Problema', 'Solução', 'O que eu fiz', 'Stack']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
    expect(screen.getByText(project.role)).toBeInTheDocument()
    const crumbs = screen.getByRole('navigation', { name: /trilha/i })
    expect(within(crumbs).getByRole('link', { name: /voltar/i })).toHaveAttribute('href', '/#projetos')
  })

  it('BSBora mostra o aviso de repositório privado e o título Operação', () => {
    renderAt('/projetos/bsbora')
    expect(screen.getByText(/código é de um repositório privado/i)).toBeInTheDocument()
    expect(screen.getByText(/Título na equipe: Operação/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /^repositório$/i })).not.toBeInTheDocument()
  })

  it('mostra os destaques "Em 30 segundos" quando o projeto tem highlights', () => {
    renderAt('/projetos/bsbora')
    const bloco = screen.getByRole('region', { name: /em 30 segundos/i })
    expect(within(bloco).getByText('48/50')).toBeInTheDocument()
    expect(within(bloco).getByText(/gatilho de busca web/i)).toBeInTheDocument()
  })

  it('slug inexistente mostra 404', () => {
    renderAt('/projetos/nao-existe')
    expect(screen.getByRole('heading', { name: /página não encontrada/i })).toBeInTheDocument()
  })
})
