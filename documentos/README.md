# Pendências do portfólio

O site está pronto e publicado no GitHub. Esta lista reúne o que falta e depende de você: dados que só você tem e passos que exigem as suas contas. Todos os itens também estão marcados como `TODO` no código.

Atualizado em 01/12/2026.

## 1. Deploy na Vercel

O `vercel.json` já está configurado. Falta:

1. Entrar em [vercel.com](https://vercel.com) com a conta do GitHub, clicar em **Add New → Project** e importar o repositório `IsabelaA99/Portif-lio`.
2. Em **Settings → Environment Variables**, cadastrar:
   - `VITE_CONTACT_EMAIL` = `isabelaa.franca1@gmail.com` (e-mail que recebe o formulário de contato).
   - `VITE_SITE_URL` = o endereço final do site (ver item 2).
3. Clicar em **Deploy**.

Sem `VITE_CONTACT_EMAIL`, o botão do formulário fica desativado. O e-mail não aparece escrito no site, mas fica no código publicado e pode ser encontrado por quem inspecionar o código.

## 2. Confirmar o endereço do site

- **Onde:** `vite.config.js`
- **Hoje:** `https://isabela-potokhotski.vercel.app`
- **O que fazer:** depois do primeiro deploy, confira o endereço que a Vercel criou. Se for outro, atualize `VITE_SITE_URL` na Vercel e faça um novo deploy. Esse endereço aparece na prévia do link quando ele é compartilhado (LinkedIn, WhatsApp) e no `sitemap.xml`.

## 3. Conteúdo dos projetos

Todos os itens abaixo ficam em `src/data/projects.js`.

| Projeto | O que falta | Como resolver |
| --- | --- | --- |
| BSBora | Prints ou GIF da demo. O repositório é privado, então hoje o site mostra só uma capa gerada. | Salve as imagens em `public/projects/` (por exemplo, `bsbora.jpg`, formato 16:9) e preencha `cover: '/projects/bsbora.jpg'`. Não mostre código do repositório privado. |
| BSBora | Número de testes. O site diz "dezenas de testes"; o texto original falava em 78 testes em 4 suítes. | No repositório do BSBora, rode `git log --author="Isabela" --oneline` e `pytest --collect-only -q` nos arquivos de teste que você escreveu. Se confirmar 78, troque o texto em `results`. |
| Apura | Link do repositório do chatbot de WhatsApp (`apura-whatsapp`). | Se o repositório for público, adicione-o em `links.extra`. Se for privado, deixe como está. |
| Rosa IA | Link da landing page publicada. | Se ela estiver no ar (Vercel), preencha `demo` com o endereço. |

## 4. Certificados

- **Onde:** `src/data/certificates.js`
- **O que falta:** links de verificação. Se algum certificado tiver página pública de validação, adicione `url: 'https://...'` ao item correspondente.

## 5. Quando mudar o currículo

O PDF público (`public/curriculo.pdf`) é gerado a partir de `resume/curriculo.html`, que tem o mesmo conteúdo do seu currículo, só sem telefone e e-mail. Se atualizar o currículo:

1. Edite `resume/curriculo.html`.
2. Rode `npm run resume`.
3. Faça commit e push. A Vercel publica de novo sozinha.

## 6. Como adicionar um projeto novo

O passo a passo está no `README.md` da raiz, na seção "Como adicionar um projeto". Em resumo: um objeto novo em `src/data/projects.js` e, se quiser, uma imagem em `public/projects/`.
