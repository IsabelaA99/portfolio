# Portfólio da Isabela

## Link de produção: não pode mudar
O link **https://isabela-potokhotski.vercel.app** já foi enviado a recrutadores. Nada pode quebrar ou trocar esse endereço.

- **Cada push na `main` publica direto nesse link** (Vercel, projeto `isabela-potokhotski`). Push na `main` é deploy em produção.
- **Nunca sugerir renomear nem apagar o projeto na Vercel.** O link depende do nome do projeto.
- **Não mudar o `VITE_SITE_URL`** (painel da Vercel e `.env.example`) **nem o valor padrão dele no `vite.config.js`**, a não ser que a Isabela peça. A única exceção prevista é ela comprar um domínio próprio. Esse valor gera o canonical, o Open Graph, o `sitemap.xml` e o `robots.txt` no build.
- **Não indicar links com hash nem de preview** (`isabela-potokhotski-<hash>-...vercel.app`) para enviar a alguém. Eles mudam a cada deploy.
- **Não mudar o `vercel.json`** (rewrites e build) sem explicar o impacto. O rewrite faz `/projetos/<slug>` funcionar quando a página é recarregada.

## Como trabalhar
- **Fases novas são feitas numa branch** (ex.: `fase-8`) e testadas pela URL de preview que a Vercel gera. O merge na `main` só acontece quando a fase estiver pronta e com o ok da Isabela.
- **Antes de qualquer push na `main`,** rodar `npm run lint`, `npm test` e `npm run build`, e todos precisam passar.
- **Nunca fazer commit ou push sem autorização** da Isabela. Ela gosta de trabalhar uma etapa por vez, com explicação em português.
- **Se uma versão com problema for para o ar,** orientar o Instant Rollback na aba Deployments da Vercel.
- **Domínio próprio no futuro:** adicionar em Settings → Domains sem remover o `.vercel.app`. Depois, atualizar o `VITE_SITE_URL` e fazer um redeploy.
