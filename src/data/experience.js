// Experiências, da mais recente para a mais antiga.
// Regra: nenhum dado ou print real do Ministério dos Transportes.

export const experienceSection = {
  label: 'Experiência',
  number: '02',
  title: ['Onde apliquei', 'o que sei.'],
  hint: 'Abra cada experiência para ver as entregas.',
}

export const experience = [
  {
    id: 'residencia-ia',
    role: 'Residente em Inteligência Artificial',
    company: 'Instituto Eldorado e UnB',
    period: 'Set/2026 – atual', // TODO: confirmar término previsto (Abr/2027?)
    mode: 'Presencial',
    highlights: [
      'Programa de formação prática em IA (PBIA/MCTI e Softex) com Challenge Based Learning, em equipes de 5 pessoas.',
      'BSBora: projetei e implementei o Agente Planejador, que orquestra os agentes de Eventos, Transporte e Financeiro com LLM local.',
      'Apura (Fake Eyes): análise exploratória e limpeza de bases de notícias em português com Python; comparação entre regressão logística e BERTimbau.',
      'Avaliação factual de respostas de modelo e revisão de catálogo e gabarito usados nos testes.',
    ],
  },
  {
    id: 'ministerio-transportes',
    role: 'Estagiária de BI e Análise de Dados',
    company: 'Ministério dos Transportes',
    period: 'Set/2025 – Set/2026',
    mode: 'Presencial',
    highlights: [
      'Sistema de cadastro de empreendimentos rodoviários em Java/Spring Boot: análise, revisão de código e validação dos dados migrados de SharePoint.',
      'Migração de planilhas, tratamento no Power Query e consultas SQL para alimentar o Power BI.',
      'Dashboards e indicadores em Power BI e Excel; automação de processos internos com Power Apps e SharePoint.',
      'Levantamento de requisitos com as áreas de negócio, em rotina ágil (Scrum e Kanban).',
    ],
  },
  {
    id: 'empresa-junior',
    role: 'Desenvolvedora Full Stack',
    company: 'Empresa Júnior da UNICEPLAC',
    period: 'Mar/2025 – Dez/2025',
    mode: 'Brasília, DF',
    highlights: [
      'Aplicações web com React, TypeScript e JavaScript, em equipe com Scrum e Kanban.',
      'APIs REST e integração com Google Gemini e Twilio; scripts Python de IA generativa, incluindo análise de sentimentos.',
      'Rosa IA: chatbot de prevenção do câncer de mama no WhatsApp, com prompt de sistema, interface e testes das respostas.',
      'Banco MySQL e versionamento com Git e GitHub.',
    ],
  },
]
