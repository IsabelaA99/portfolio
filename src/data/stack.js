// Só o que foi usado de verdade. Fora de propósito: Jenkins, Kubernetes, Grafana, Azure, C.
// `level` evita exagero: mostra onde cada tecnologia foi usada.

export const stackSection = {
  label: 'Stack',
  number: '03',
  title: ['Ferramentas que', 'já usei em entrega.'],
  levels: {
    profissional: 'Uso profissional',
    projetos: 'Uso em projetos',
    formacao: 'Em formação',
  },
}

export const stackCategories = [
  { id: 'todas', label: 'Todas' },
  { id: 'ia', label: 'IA/ML' },
  { id: 'backend', label: 'Backend' },
  { id: 'dados', label: 'Dados/BI' },
  { id: 'frontend', label: 'Front-end' },
  { id: 'devops', label: 'DevOps' },
]

export const stack = [
  // IA/ML
  { name: 'Python', abbr: 'Py', category: 'ia', level: 'profissional' },
  { name: 'Agentes com LLM', abbr: 'Ag', category: 'ia', level: 'projetos' },
  { name: 'Ollama (LLM local)', abbr: 'Ol', category: 'ia', level: 'projetos' },
  { name: 'RAG com Supabase + pgvector', abbr: 'RG', category: 'ia', level: 'projetos' },
  { name: 'Google Gemini API', abbr: 'Gm', category: 'ia', level: 'profissional' },
  { name: 'Transformers / BERTimbau', abbr: 'Tf', category: 'ia', level: 'projetos' },
  { name: 'Avaliação offline de IA', abbr: 'Ev', category: 'ia', level: 'projetos' },

  // Backend
  { name: 'FastAPI', abbr: 'FA', category: 'backend', level: 'projetos' },
  { name: 'Pydantic', abbr: 'Pd', category: 'backend', level: 'projetos' },
  { name: 'Django / DRF', abbr: 'Dj', category: 'backend', level: 'formacao' },
  { name: 'Node.js / Express', abbr: 'No', category: 'backend', level: 'projetos' },
  { name: 'Java / Spring Boot', abbr: 'Jv', category: 'backend', level: 'profissional' },
  { name: 'APIs REST', abbr: 'API', category: 'backend', level: 'profissional' },
  { name: 'pytest', abbr: 'pt', category: 'backend', level: 'projetos' },

  // Dados/BI
  { name: 'SQL', abbr: 'SQL', category: 'dados', level: 'profissional' },
  { name: 'PostgreSQL', abbr: 'Pg', category: 'dados', level: 'projetos' },
  { name: 'MySQL', abbr: 'My', category: 'dados', level: 'profissional' },
  { name: 'MongoDB', abbr: 'Mg', category: 'dados', level: 'projetos' },
  { name: 'Power BI', abbr: 'BI', category: 'dados', level: 'profissional' },
  { name: 'DAX', abbr: 'DAX', category: 'dados', level: 'profissional' },
  { name: 'Power Query', abbr: 'PQ', category: 'dados', level: 'profissional' },

  // Front-end
  { name: 'React', abbr: 'Re', category: 'frontend', level: 'profissional' },
  { name: 'TypeScript', abbr: 'TS', category: 'frontend', level: 'profissional' },
  { name: 'JavaScript', abbr: 'JS', category: 'frontend', level: 'profissional' },
  { name: 'Vite', abbr: 'Vi', category: 'frontend', level: 'profissional' },
  { name: 'HTML e CSS', abbr: 'H/C', category: 'frontend', level: 'profissional' },

  // DevOps
  { name: 'Git e GitHub', abbr: 'Git', category: 'devops', level: 'profissional' },
  { name: 'GitHub Actions', abbr: 'GA', category: 'devops', level: 'projetos' },
  { name: 'Docker', abbr: 'Dk', category: 'devops', level: 'formacao' },
  { name: 'Vercel', abbr: 'Vc', category: 'devops', level: 'projetos' },
  { name: 'Linux', abbr: 'Lx', category: 'devops', level: 'projetos' },
]
