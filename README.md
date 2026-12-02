# Portfólio — Isabela França Potokhotski

Site pessoal de página única (com uma página por projeto) para vagas júnior em **IA aplicada, dados e full stack**.

**Stack:** Vite · React 19 · Tailwind CSS 4 · Framer Motion · React Router · three.js + React Three Fiber + Rapier (crachá 3D) · Vitest + Testing Library · Vercel.

## Como rodar

Requisitos: Node 20+ (testado com Node 24).

```bash
npm install
cp .env.example .env     # preencha VITE_CONTACT_EMAIL
npm run dev              # http://localhost:5173
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build de produção em `dist/` (gera também `sitemap.xml` e `robots.txt`) |
| `npm run preview` | serve o build em http://localhost:4173 |
| `npm test` | testes (Vitest) |
| `npm run lint` | ESLint |
| `npm run resume` | gera `public/curriculo.pdf` a partir de `resume/curriculo.html` (usa o Chrome) |

### Variáveis de ambiente

| Variável | Para quê |
| --- | --- |
| `VITE_CONTACT_EMAIL` | e-mail que recebe as mensagens do formulário (o formulário só monta um `mailto:`; nada é enviado pelo site). Sem ela, o botão fica desativado. |
| `VITE_SITE_URL` | URL pública, usada em canonical, Open Graph e sitemap. Padrão: `https://isabela-potokhotski.vercel.app`. |

O `.env` não vai para o Git. Na Vercel, cadastre as duas em **Settings → Environment Variables**.

## Onde fica o conteúdo

Nenhum texto fica dentro dos componentes. Tudo está em `src/data/`:

| Arquivo | Conteúdo |
| --- | --- |
| `profile.js` | nome, links, Sobre (pilares, métricas, formação), foto e currículo |
| `experience.js` | experiências (acordeão) |
| `stack.js` | tecnologias, categorias do filtro e nível de uso |
| `projects.js` | projetos e páginas de detalhe |
| `certificates.js` | certificados |
| `site.js` | textos de interface (menu, botões, rótulos), separados para facilitar uma futura versão em inglês |

## Como adicionar um projeto

1. Abra `src/data/projects.js` e copie um dos objetos do array `projects`.
2. Troque os campos. Os obrigatórios são `slug` (minúsculas e hífens), `title`, `summary`, `role`, `problem`, `solution`, `stack`, `contributions` e `accent` (duas cores).
3. Capa (opcional): salve a imagem em `public/projects/<slug>.jpg` (16:9) e informe `cover: '/projects/<slug>.jpg'`. Sem capa, o site gera uma com as cores de `accent`.
4. Destaques (opcional): `highlights: [{ value: '48/50', label: 'acertos do gatilho' }]`, com 3 ou 4 números que aparecem no bloco "Em 30 segundos".
5. Prints (opcional): salve em `public/projects/<slug>/` (JPG ou WebP, até 1600 px de largura) e liste em `gallery: [{ src: '/projects/<slug>/tela.jpg', alt: 'o que a tela mostra', caption: 'legenda curta' }]`.
6. Rode `npm test`: o teste de dados confere se o projeto novo tem tudo o que a página precisa.

A ordem do array é a ordem no site, e a página `/projetos/<slug>` é criada automaticamente.

## Decisões

- **Crachá 3D:** só aparece em telas ≥ 1024 px, com WebGL e sem *reduzir movimento*. O código 3D (cerca de 1,1 MB comprimido, quase todo do motor de física) é baixado sob demanda, quando o navegador fica ocioso. Em qualquer outro caso aparece o crachá estático (`BadgeFallback.jsx`).
- **Loader:** aparece só na primeira visita da sessão e some em no máximo 1,2 s.
- **Acessibilidade:** link "pular para o conteúdo", foco visível, menu, acordeão e abas operáveis pelo teclado (abas com setas), modal com `<dialog>` nativo e contraste AA.
- **Privacidade:** telefone e e-mail não aparecem no site nem no PDF público do currículo.
- **Stack:** logos do [simple-icons](https://simpleicons.org) (CC0). Power BI, DAX e Power Query usam sigla porque não há logo livre.

## Deploy na Vercel

1. Suba o repositório para o GitHub.
2. Na Vercel: **Add New → Project**, importe o repositório. As configurações já estão no `vercel.json` (Vite, saída em `dist/`, rotas da SPA, cache dos assets e cabeçalhos de segurança).
3. Cadastre `VITE_CONTACT_EMAIL` e `VITE_SITE_URL` e faça o deploy.
4. Se o domínio final for diferente do padrão, atualize `VITE_SITE_URL` e faça um novo deploy.

## Resultado do Lighthouse (build local, 01/12/2026)

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| Início (celular) | 100 | 100 | 100 | 100 |
| Início (desktop) | 95 | 100 | 100 | 100 |
| BSBora (celular) | 100 | 100 | 100 | 100 |
| BSBora (desktop) | 100 | 100 | 100 | 100 |
