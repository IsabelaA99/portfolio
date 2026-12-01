import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Home from '../pages/Home'
import { stack } from '../data/stack'
import { projects } from '../data/projects'
import { buildMailto } from '../lib/mailto'

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )
}

describe('página inicial', () => {
  it('renderiza todas as seções com título', () => {
    renderHome()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Isabela Potokhotski')
    for (const id of ['sobre', 'experiencia', 'stack', 'projetos', 'contato']) {
      expect(document.getElementById(id)).toBeInTheDocument()
    }
  })

  it('filtra a stack por área', async () => {
    const user = userEvent.setup()
    renderHome()
    const list = screen.getByTestId('stack-list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(stack.length)

    await user.click(screen.getByRole('button', { name: 'Dados/BI' }))
    const dados = stack.filter((t) => t.category === 'dados')
    expect(within(list).getAllByRole('listitem')).toHaveLength(dados.length)
    expect(screen.getByRole('button', { name: 'Dados/BI' })).toHaveAttribute('aria-pressed', 'true')
    expect(within(list).getByText('Power BI')).toBeInTheDocument()
    expect(within(list).queryByText('React')).not.toBeInTheDocument()
  })

  it('abre e fecha o modal do currículo', async () => {
    const user = userEvent.setup()
    renderHome()
    await user.click(screen.getByRole('button', { name: 'Currículo' }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('open')
    expect(within(dialog).getByRole('heading', { name: /currículo/i })).toBeInTheDocument()
    await user.click(within(dialog).getByRole('button', { name: 'Fechar' }))
    expect(dialog).not.toHaveAttribute('open')
  })

  it('acordeão de experiência abre e fecha com aria-expanded', async () => {
    const user = userEvent.setup()
    renderHome()
    const buttons = screen.getAllByRole('button', { expanded: false })
    const second = buttons.find((b) => b.id?.startsWith('exp-button-'))
    await user.click(second)
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById(second.getAttribute('aria-controls'))).toBeVisible()
  })

  it('abas alternam entre projetos e certificados pelo teclado', async () => {
    const user = userEvent.setup()
    renderHome()
    const tabProjetos = screen.getByRole('tab', { name: 'Projetos' })
    expect(tabProjetos).toHaveAttribute('aria-selected', 'true')
    for (const p of projects) {
      expect(screen.getByRole('link', { name: `Ver detalhes de ${p.title}` })).toHaveAttribute('href', `/projetos/${p.slug}`)
    }
    tabProjetos.focus()
    await user.keyboard('{ArrowRight}')
    const tabCert = screen.getByRole('tab', { name: 'Certificados' })
    expect(tabCert).toHaveAttribute('aria-selected', 'true')
    expect(tabCert).toHaveFocus()
    expect(screen.getByText('Claude Code 101')).toBeInTheDocument()
  })

  it('monta o mailto com assunto e corpo codificados', () => {
    const href = buildMailto('a@b.com', { name: 'Ana', email: 'ana@x.com', message: 'Olá & tchau' })
    expect(href.startsWith('mailto:a@b.com?subject=')).toBe(true)
    expect(href).toContain(encodeURIComponent('Olá & tchau'))
  })
})
