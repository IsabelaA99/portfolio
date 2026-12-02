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
      // Repositório privado: o site mostra o aviso e não linka o código. Os prints mostram só a interface.
      repo: null,
      repoPrivate: true,
      demo: null,
    },
    cover: '/projects/bsbora/explorar.jpg',
    coverAlt: 'Tela inicial do BSBora: chat de passeios e destaque para planejar o mês no Distrito Federal',
    gallery: [
      {
        src: '/projects/bsbora/plano-com-custo.jpg',
        alt: 'Formulário Plano com custo, com campo para anexar cartaz, origem, data, participantes e orçamento',
        caption: 'Plano com custo: aciona o orquestrador que implementei. O anexo de cartaz usa a rota de planejamento por cartaz.',
      },
      {
        src: '/projects/bsbora/passeios.jpg',
        alt: 'Catálogo de passeios com custo estimado por grupo e painel de orçamento do mês',
        caption: 'Catálogo com custo estimado por grupo e orçamento do mês (interface da equipe).',
      },
    ],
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
      // Conferido em 02/12/2026: pytest --collect-only nas 4 suítes criadas por mim (78 funções, 166 casos).
      '78 testes automatizados escritos por mim em 4 suítes (Planejador, cartaz, intenção e gatilho web), somando 166 casos com parametrização.',
    ],
    learnings: [
      'Contratos e mocks primeiro permitem que cinco pessoas trabalhem em paralelo sem travar umas às outras.',
      'Nem tudo precisa passar pelo LLM: um fluxo determinístico foi mais seguro e mais fácil de testar.',
      'Modo sombra deixa medir uma funcionalidade nova antes de ela mudar a resposta para o usuário.',
    ],
  },
  {
    slug: 'aprova',
    title: 'Aprova',
    tagline: 'Plano de estudos com IA para o concurso de Analista de TI do Banco Central',
    summary:
      'App de estudo com radar de probabilidade, repetição espaçada, discursivas comentadas e recursos com o Claude. Projeto pessoal, no ar.',
    period: 'Out/2026',
    context: 'Projeto pessoal',
    team: 'Individual',
    role: 'Produto, conteúdo e desenvolvimento (com assistência de IA)',
    stack: ['JavaScript', 'HTML e CSS', 'Claude (LLM)', 'PDF.js', 'localStorage', 'Vercel'],
    skills: [
      'Desenho de produto',
      'Engenharia de prompt',
      'Integração com LLM',
      'Repetição espaçada',
      'Visualização de dados (gráficos em SVG)',
      'Leitura de PDF no navegador',
      'Desenvolvimento assistido por IA',
    ],
    links: {
      repo: 'https://github.com/IsabelaA99/Aprova',
      repoPrivate: false,
      demo: 'https://aprova-isabela.vercel.app',
    },
    cover: '/projects/aprova/hoje.jpg',
    coverAlt: 'Tela Hoje do Aprova: assuntos do dia, contagem regressiva para a prova e a semana planejada',
    accent: ['#f97316', '#facc15'],
    highlights: [
      { value: '610', label: 'itens de Certo ou Errado em 70 assuntos' },
      { value: '10', label: 'provas discursivas com resposta modelo comentada' },
      { value: '12', label: 'fichas de normas com revisão em lacuna' },
    ],
    problem:
      'O edital de Analista de TI do BCB tem 70 tópicos, e o próximo ainda não saiu. Estudar tudo com o mesmo peso não funciona: é preciso saber o que mais cai, revisar no tempo certo e treinar no formato Cebraspe.',
    solution:
      'Um app que prioriza os tópicos por chance de cair × quanto eu ainda erro, agenda revisões espaçadas, treina itens de Certo ou Errado e discursivas comentadas e mostra a evolução. No claude.ai, o Claude gera itens, explica erros e corrige explicações.',
    gallery: [
      {
        src: '/projects/aprova/radar.jpg',
        alt: 'Radar de probabilidade com os tópicos ordenados por chance de cair',
        caption: 'Radar: estima quantos itens de cada tópico devem cair e diz onde estudar primeiro.',
      },
      {
        src: '/projects/aprova/discursiva.jpg',
        alt: 'Resposta modelo de discursiva com trechos grifados e comentários por aspecto',
        caption: 'Discursiva comentada: o que foi feito em cada trecho, como e qual exigência da banca atende.',
      },
      {
        src: '/projects/aprova/flashcards.jpg',
        alt: 'Tela de flashcards de Certo ou Errado com filtros e desempenho',
        caption: 'Flashcards de Certo ou Errado com repetição espaçada (1, 3, 7, 14, 30 e 60 dias).',
      },
    ],
    contributions: [
      {
        title: 'Produto e método',
        body: 'Defini o problema, as telas e as regras: a prioridade por chance de cair × taxa de erro, os intervalos da repetição espaçada, a pontuação Cebraspe (um erro anula um acerto) e o cronograma até a data da prova.',
      },
      {
        title: 'Radar de probabilidade',
        body: 'Modelei uma estimativa de itens por tópico cruzando a distribuição oficial do edital de 2024, o que caiu na prova de 2024 (inferido do gabarito extraoficial) e um peso editorial por tópico. A tela deixa claro que é uma estimativa, não uma previsão da banca.',
      },
      {
        title: 'Conteúdo autoral',
        body: '610 itens de Certo ou Errado em 70 assuntos, 10 provas discursivas com resposta modelo comentada linha por linha e 12 fichas de normas (LGPD, LAI, Pix, Open Finance, resoluções do CMN). Questões de bancos pagos não são copiadas.',
      },
      {
        title: 'IA integrada e opcional',
        body: 'No claude.ai, o Claude gera itens novos, explica erros, conduz a técnica de Feynman, monta simulados e transforma PDFs de questões já resolvidas em itens de revisão. O app detecta se a IA está disponível: na versão pública, esses recursos somem e todo o resto funciona offline.',
      },
      {
        title: 'Desenvolvimento assistido por IA',
        body: 'Construí o app com o Claude como par de programação: eu especificava cada tela e regra, revisava o resultado e testava cada fluxo. Para publicar, revisei o conteúdo, testei as 12 telas fora do claude.ai e documentei o projeto.',
      },
    ],
    results: [
      'No ar na Vercel, com repositório público e README documentado.',
      '12 telas funcionando sem servidor, com os dados salvos no navegador.',
      'Próximo passo: v2 com RAG (FastAPI, LangChain e pgvector), com respostas citando o trecho do material.',
    ],
    learnings: [
      'Priorizar por probabilidade × erro rende mais que seguir o edital em ordem.',
      'IA como recurso opcional: o produto precisa continuar útil quando o modelo não está disponível.',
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
