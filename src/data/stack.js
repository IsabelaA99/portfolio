import {
  siDjango,
  siDocker,
  siFastapi,
  siGit,
  siGithubactions,
  siGooglegemini,
  siHtml5,
  siHuggingface,
  siJavascript,
  siLinux,
  siMongodb,
  siMysql,
  siNodedotjs,
  siOllama,
  siOpenapiinitiative,
  siPostgresql,
  siPydantic,
  siPytest,
  siPython,
  siReact,
  siSpringboot,
  siSupabase,
  siTypescript,
  siVercel,
  siVite,
} from 'simple-icons'

// Só o que foi usado de verdade. Fora de propósito: Jenkins, Kubernetes, Grafana, Azure, C.
// `level` evita exagero: mostra onde cada tecnologia foi usada.
// `icon`: logo do simple-icons (CC0). Sem logo livre (Power BI, DAX, Power Query, conceitos), usa `abbr`.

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
  { name: 'Python', icon: siPython, abbr: 'Py', category: 'ia', level: 'profissional' },
  { name: 'Agentes com LLM', abbr: 'Ag', category: 'ia', level: 'projetos' },
  { name: 'Ollama (LLM local)', icon: siOllama, abbr: 'Ol', category: 'ia', level: 'projetos' },
  { name: 'RAG com Supabase + pgvector', icon: siSupabase, abbr: 'RG', category: 'ia', level: 'projetos' },
  { name: 'Google Gemini API', icon: siGooglegemini, abbr: 'Gm', category: 'ia', level: 'profissional' },
  { name: 'Transformers / BERTimbau', icon: siHuggingface, abbr: 'Tf', category: 'ia', level: 'projetos' },
  { name: 'Avaliação offline de IA', abbr: 'Ev', category: 'ia', level: 'projetos' },

  // Backend
  { name: 'FastAPI', icon: siFastapi, abbr: 'FA', category: 'backend', level: 'projetos' },
  { name: 'Pydantic', icon: siPydantic, abbr: 'Pd', category: 'backend', level: 'projetos' },
  { name: 'Django / DRF', icon: siDjango, abbr: 'Dj', category: 'backend', level: 'formacao' },
  { name: 'Node.js / Express', icon: siNodedotjs, abbr: 'No', category: 'backend', level: 'projetos' },
  { name: 'Java / Spring Boot', icon: siSpringboot, abbr: 'Jv', category: 'backend', level: 'profissional' },
  { name: 'APIs REST', icon: siOpenapiinitiative, abbr: 'API', category: 'backend', level: 'profissional' },
  { name: 'pytest', icon: siPytest, abbr: 'pt', category: 'backend', level: 'projetos' },

  // Dados/BI
  { name: 'SQL', abbr: 'SQL', category: 'dados', level: 'profissional' },
  { name: 'PostgreSQL', icon: siPostgresql, abbr: 'Pg', category: 'dados', level: 'projetos' },
  { name: 'MySQL', icon: siMysql, abbr: 'My', category: 'dados', level: 'profissional' },
  { name: 'MongoDB', icon: siMongodb, abbr: 'Mg', category: 'dados', level: 'projetos' },
  { name: 'Power BI', abbr: 'BI', category: 'dados', level: 'profissional' },
  { name: 'DAX', abbr: 'DAX', category: 'dados', level: 'profissional' },
  { name: 'Power Query', abbr: 'PQ', category: 'dados', level: 'profissional' },

  // Front-end
  { name: 'React', icon: siReact, abbr: 'Re', category: 'frontend', level: 'profissional' },
  { name: 'TypeScript', icon: siTypescript, abbr: 'TS', category: 'frontend', level: 'profissional' },
  { name: 'JavaScript', icon: siJavascript, abbr: 'JS', category: 'frontend', level: 'profissional' },
  { name: 'Vite', icon: siVite, abbr: 'Vi', category: 'frontend', level: 'profissional' },
  { name: 'HTML e CSS', icon: siHtml5, abbr: 'H/C', category: 'frontend', level: 'profissional' },

  // DevOps
  { name: 'Git e GitHub', icon: siGit, abbr: 'Git', category: 'devops', level: 'profissional' },
  { name: 'GitHub Actions', icon: siGithubactions, abbr: 'GA', category: 'devops', level: 'projetos' },
  { name: 'Docker', icon: siDocker, abbr: 'Dk', category: 'devops', level: 'formacao' },
  { name: 'Vercel', icon: siVercel, abbr: 'Vc', category: 'devops', level: 'projetos' },
  { name: 'Linux', icon: siLinux, abbr: 'Lx', category: 'devops', level: 'projetos' },
]
