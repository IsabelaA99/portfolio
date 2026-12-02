// Projetos em destaque. A ordem do array é a ordem de exibição.
//
// Para adicionar um projeto: copie um objeto, troque os campos e, se quiser,
// coloque a capa em public/projects/<slug>.jpg (16:9) e informe `cover: '/projects/<slug>.jpg'`.
// Sem capa, o site gera uma automaticamente com as cores de `accent`.
//
// Campos:
//   slug, title, tagline (1 linha), summary (até 2 linhas no cartão), period, context,
//   team, role, stack[], skills[] (chips da página de detalhe), status (opcional),
//   links { repo, repoPrivate, demo, extra[] }, cover, coverAlt (o que a imagem da capa mostra), accent,
//   problem, solution (até 3 linhas cada), contributions[{ title, body }], results[], learnings[]
//   highlights[{ value, label }] (opcional: 3 ou 4 números do bloco "Em 30 segundos")
//   gallery[{ src, alt, caption }] (opcional: prints em public/projects/<slug>/, até 1600 px de largura)

export const projectsSection = {
  label: 'Projetos',
  number: '04',
  title: ['Três projetos,', 'papéis claros.'],
  tabs: { projects: 'Projetos', certificates: 'Certificados' },
}

export const projects = [
  {
    slug: 'bsbora',
    title: 'BSBora',
    tagline: 'Planejador de passeios com IA para o Distrito Federal',
    summary:
      'Sistema multiagente com LLM local e RAG que sugere passeios no DF dentro do orçamento e explica cada escolha.',
    period: 'Nov/2026',
    context: 'Residência em IA (Challenge 2) · Instituto Eldorado e UnB',
    team: 'Equipe de 5 pessoas',
    role: 'Desenvolvedora de IA / Backend — Agente Planejador',
    officialTitle: 'Operação', // título formal na equipe (README do projeto)
    stack: ['Python', 'FastAPI', 'Pydantic v2', 'Ollama', 'Supabase + pgvector', 'JavaScript', 'GitHub Actions', 'pytest'],
    skills: [
      'Orquestração de agentes com LLM',
      'RAG e busca vetorial',
      'APIs com FastAPI e Pydantic',
      'Segurança em IA (injeção de prompt, minimização de dados)',
      'Avaliação offline e modo sombra',
      'ADR',
      'Testes automatizados',
      'CI com GitHub Actions',
      'Git e pull requests em equipe',
    ],
    links: {
      // Repositório privado: o site mostra o aviso e não linka o código.
      // TODO: adicionar prints ou GIF da demo em public/projects/ (sem expor código)
      repo: null,
      repoPrivate: true,
      demo: null,
    },
    cover: null,
    accent: ['#3b82f6', '#22d3ee'],
    highlights: [
      { value: '30/30', label: 'resultados reproduzidos na avaliação offline' },
      { value: '48/50', label: 'acertos do gatilho de busca web' },
      { value: '< 1 ms', label: 'para o gatilho decidir, sem chamada de rede' },
      { value: '0', label: 'dados enviados a provedores de nuvem (LLM local)' },
    ],
    problem:
      'Quem mora no DF ou visita a cidade tem pouco tempo e orçamento curto, e as informações de passeios, eventos e transporte estão espalhadas. Montar um roteiro que caiba no bolso exige cruzar tudo à mão.',
    solution:
      'A pessoa informa gostos, dias livres e orçamento. Um orquestrador coordena agentes de Eventos, Transporte e Financeiro e devolve passeios justificados, com custo total e saldo; um chat com RAG responde a partir do catálogo. O LLM roda localmente, sem enviar dados para a nuvem.',
    contributions: [
      {
        title: 'Agente Planejador',
        body: 'Projetei e implementei os contratos entre agentes, os schemas, o orquestrador, as sessões, o cliente do LLM e as rotas da API. Comecei com mocks e testes para não depender das outras frentes e troquei pelos agentes reais quando ficaram prontos. O orquestrador consolida até três sugestões aprovadas pelo Financeiro e faz novas rodadas quando uma proposta é reprovada. Documentei a integração em um CONTRATOS.md.',
      },
      {
        title: 'Planejamento a partir de cartaz de evento',
        body: 'Rota que recebe a foto de um cartaz e uma pergunta como "só posso depois das 18h e tenho R$ 50". O fluxo cruza horário e orçamento com os dados lidos por OCR, consulta o Transporte e devolve a primeira sessão viável com total e saldo. Por decisão de projeto, nenhum texto do cartaz chega ao LLM, o que fecha a porta para injeção de prompt pela imagem. Dado ilegível ou divergente vira pendência explícita, nunca número inventado. A imagem é validada por tipo e tamanho (erros 413, 415 e 422).',
      },
      {
        title: 'Busca web complementar (ADR-003, etapas 1 e 2)',
        body: 'Escrevi a decisão de arquitetura de um pipeline híbrido que só busca na web quando o catálogo não basta. Entreguei um classificador de intenção por regras dentro do orçamento de 5 s e um gatilho de três sinais rodando em modo sombra: ele só registra quando acionaria a busca. A consulta externa usa um tipo próprio montado com critérios extraídos, a mensagem do usuário nunca sai do sistema nem vai para os logs, e a busca fica desligada por padrão. Perguntas sobre lugares fora do DF nunca vão para a web. O ADR ainda está como "Proposto".',
      },
      {
        title: 'Avaliação do sistema de IA',
        body: 'Conferi fontes e campos críticos do catálogo (preço, horário, acessibilidade), revisei o gabarito e fiz a avaliação factual das respostas do modelo, com revisão cruzada dos casos críticos.',
      },
      {
        title: 'Dados e interface',
        body: 'Script que busca fotos dos passeios na Wikimedia Commons com crédito, automatizado com GitHub Actions e revisão humana. Também troquei o modelo padrão para qwen2.5:3b para cumprir o requisito de latência e atualizei a documentação de execução.',
      },
    ],
    results: [
      'Avaliação offline reprodutível: 30 de 30 resultados idênticos ao experimento gravado.',
      'Em 50 perguntas, o gatilho de busca concordou com o esperado em 48 e acionaria a web em 20% dos casos.',
      'O gatilho decide em menos de 1 ms por pergunta, sem chamada de rede.',
      // TODO: reconferir com git log/pytest antes de trocar por "78 testes em 4 suítes".
      'Dezenas de testes automatizados escritos por mim em 4 suítes (Planejador, cartaz, intenção e gatilho web).',
    ],
    learnings: [
      'Contratos e mocks primeiro permitem que cinco pessoas trabalhem em paralelo sem travar umas às outras.',
      'Nem tudo precisa passar pelo LLM: um fluxo determinístico foi mais seguro e mais fácil de testar.',
      'Modo sombra deixa medir uma funcionalidade nova antes de ela mudar a resposta para o usuário.',
    ],
  },
  {
    slug: 'apura',
    title: 'Apura',
    tagline: 'Apoio à avaliação de notícias em português (Fake Eyes)',
    summary:
      'Classificador BERTimbau com índice de risco de 0 a 100 que se abstém quando o modelo está incerto. Projeto de equipe.',
    period: 'Set–Out/2026',
    context: 'Residência em IA · Instituto Eldorado e UnB',
    team: 'Projeto de equipe',
    role: 'Chatbot de WhatsApp, integração de APIs e front-end',
    stack: ['Python', 'BERTimbau', 'Django REST Framework', 'React 19', 'Vite', 'Docker', 'PostgreSQL'],
    skills: [
      'NLP em português',
      'Análise exploratória de dados',
      'Integração de APIs',
      'Chatbot de WhatsApp',
      'Front-end acessível (WCAG 2.2 AA)',
      'IA responsável',
    ],
    links: {
      repo: 'https://github.com/aqela-batata-alt/verificAI',
      repoPrivate: false,
      demo: null,
      extra: [
        { label: 'Documentação do Fake Eyes', url: 'https://github.com/IsabelaA99/fakenews' },
        // TODO: link do repositório apura-whatsapp (chatbot), se for público
      ],
    },
    cover: null,
    accent: ['#8b5cf6', '#ec4899'],
    problem:
      'Notícias falsas em português circulam rápido, e muita ferramenta de checagem devolve um "verdadeiro" ou "falso" sem mostrar o quanto o modelo tem certeza. Uma resposta confiante e errada pode piorar o problema.',
    solution:
      'O usuário envia um texto ou um link. Um BERTimbau ajustado para desinformação analisa a matéria em janelas sobrepostas e combina o resultado com indicadores linguísticos e checagens externas num índice de risco de 0 a 100. Quando a confiança é baixa ou as janelas discordam, o sistema se abstém e diz que a análise foi inconclusiva. Links passam por proteção contra SSRF, e CPF, telefone e e-mail são mascarados antes de qualquer consulta externa.',
    contributions: [
      {
        title: 'Chatbot de WhatsApp',
        body: 'Levei a análise para o WhatsApp, onde a desinformação mais circula, integrando o chatbot à API do projeto.',
      },
      {
        title: 'Integração de APIs e front-end',
        body: 'Trabalhei na integração entre interface e API e no front-end em React, que comunica a incerteza do modelo em vez de escondê-la.',
      },
      {
        title: 'Dados e experimentos',
        body: 'Na fase de documentação do Fake Eyes, fiz análise exploratória, limpeza e padronização de bases de notícias em português com Python e comparei regressão logística com BERTimbau.',
      },
    ],
    results: [
      'Mais de 600 testes automatizados no projeto Apura (back-end e front-end, trabalho da equipe).',
      'Índice de risco com abstenção explícita: sem número quando o modelo não tem confiança suficiente.',
      'Interface feita para atender WCAG 2.2 AA.',
    ],
    learnings: [
      'Dizer "não sei" é uma funcionalidade: a abstenção torna o sistema mais honesto com quem usa.',
      'Privacidade precisa estar no pipeline, mascarando dados antes de chamar serviços externos.',
    ],
  },
  {
    slug: 'rosa-ia',
    title: 'Rosa IA',
    tagline: 'Chatbot no WhatsApp sobre prevenção do câncer de mama',
    summary:
      'Chatbot com Google Gemini e Twilio que responde dúvidas sobre câncer de mama com base em fontes oficiais. Virou resumo publicado em anais.',
    period: '2025',
    context: 'Empresa Júnior da UNICEPLAC · iniciação científica concluída',
    team: 'Projeto de equipe',
    role: 'Prompt de sistema, integração Twilio–WhatsApp, interface e testes',
    stack: ['Google Gemini API', 'Twilio (WhatsApp)', 'Python', 'React', 'Vite', 'TypeScript', 'Vercel'],
    skills: ['IA generativa', 'Engenharia de prompt', 'Integração de APIs', 'Testes de respostas de IA', 'Deploy na Vercel'],
    links: {
      // O repositório público é o da landing page do projeto.
      repo: 'https://github.com/IsabelaA99/rosa-ia',
      repoLabel: 'Repositório da landing page',
      repoPrivate: false,
      demo: null, // TODO: link da landing page publicada na Vercel, se existir
      extra: [{ label: 'Resumo em anais (DOI 10.70745/bjrtr.v2.175)', url: 'https://doi.org/10.70745/bjrtr.v2.175' }],
    },
    cover: null,
    accent: ['#f472b6', '#fb7185'],
    highlights: [
      { value: '3', label: 'fontes oficiais no prompt (INCA, Ministério da Saúde e OMS)' },
      { value: 'DOI', label: 'resumo publicado em anais científicos' },
      { value: '2025', label: 'iniciação científica concluída' },
    ],
    problem:
      'Informação confiável sobre prevenção, sintomas e exames de câncer de mama nem sempre chega a quem precisa, e o primeiro lugar onde muita gente pergunta é o WhatsApp.',
    solution:
      'Um chatbot no WhatsApp, via Twilio, usa o Google Gemini com um prompt de sistema que restringe as respostas a fontes oficiais (INCA, Ministério da Saúde e OMS) e mantém uma linguagem acolhedora. O projeto foi feito em parceria com estudantes de Radiologia.',
    contributions: [
      {
        title: 'Prompt de sistema e integração',
        body: 'Escrevi o prompt de sistema do chatbot e integrei Gemini e Twilio para o atendimento no WhatsApp.',
      },
      {
        title: 'Interface e scripts',
        body: 'Desenvolvi a landing page em React/Vite, com ajustes de responsividade, e scripts em Python de apoio ao chatbot.',
      },
      {
        title: 'Testes e documentação',
        body: 'Testei as respostas da IA e documentei o projeto, que também foi registrado como iniciação científica.',
      },
    ],
    results: [
      'Iniciação científica concluída em 2025.',
      'Resumo publicado em anais (DOI 10.70745/bjrtr.v2.175).',
    ],
    learnings: [
      'Em saúde, restringir as fontes no prompt importa tanto quanto a qualidade do modelo.',
    ],
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}
