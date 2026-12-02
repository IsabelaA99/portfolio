import { projects } from './projects'
import { stack, stackCategories } from './stack'
import { experience } from './experience'
import { certificates } from './certificates'

// Garante que adicionar um projeto em projects.js não quebre o site em silêncio.
describe('dados', () => {
  it('projetos têm slug único e campos obrigatórios', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const p of projects) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/)
      for (const key of ['title', 'summary', 'role', 'problem', 'solution']) {
        expect(p[key], `${p.slug}.${key}`).toBeTruthy()
      }
      expect(Array.isArray(p.stack) && p.stack.length).toBeTruthy()
      expect(Array.isArray(p.contributions) && p.contributions.length).toBeTruthy()
      expect(p.accent).toHaveLength(2)
      for (const h of p.highlights ?? []) {
        expect(h.value && h.label, `${p.slug}.highlights`).toBeTruthy()
      }
      for (const img of p.gallery ?? []) {
        expect(img.src, `${p.slug}.gallery.src`).toMatch(new RegExp(`^/projects/${p.slug}/`))
        expect(img.alt, `${p.slug}.gallery.alt`).toBeTruthy()
      }
    }
  })

  it('ordem de exibição: BSBora, Aprova, Rosa IA', () => {
    expect(projects.slice(0, 3).map((p) => p.slug)).toEqual(['bsbora', 'aprova', 'rosa-ia'])
  })

  it('toda tecnologia pertence a uma categoria existente', () => {
    const ids = stackCategories.map((c) => c.id)
    for (const t of stack) expect(ids).toContain(t.category)
  })

  it('a stack não lista tecnologias excluídas', () => {
    const names = stack.map((t) => t.name.toLowerCase())
    for (const banned of ['jenkins', 'kubernetes', 'grafana', 'azure']) {
      expect(names.some((n) => n.includes(banned))).toBe(false)
    }
    expect(names).not.toContain('c')
  })

  it('experiências e certificados estão preenchidos', () => {
    expect(experience.length).toBeGreaterThan(0)
    expect(certificates.length).toBeGreaterThan(0)
  })

  it('nenhum dado de contato pessoal no conteúdo', () => {
    const all = JSON.stringify({ projects, experience, certificates, stack })
    expect(all).not.toMatch(/\(?61\)?\s?9?\d{4}-?\d{4}/)
    expect(all).not.toMatch(/@gmail\.com/)
  })
})
