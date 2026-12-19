# JC.Net — Portfólio de Júlio César

Site pessoal em **HTML, CSS e JavaScript puro**, otimizado para hospedagem na **Vercel** com funções serverless leves (zero etapa de build e fácil de atualizar).

## Estrutura do projeto

- `index.html` — Estrutura semântica, SEO e Open Graph.
- `styles.css` — Tema escuro/azul responsivo, animações suaves e estilo de impressão para currículo em PDF.
- `data.js` — **Arquivo principal para edição**: textos, idade, período da faculdade, habilidades, trajetória, projetos, tecnologias e contatos.
- `script.js` — Renderização dinâmica a partir de `data.js`, filtros de projetos, feed do GitHub e envio do formulário.
- `api/contact.js` — Serverless Function da Vercel para envio real de e-mail via [Resend](https://resend.com).
- `api/github.js` — Serverless Function da Vercel que lista seus repositórios públicos recentes com cache na CDN.
- `imagens/` — Imagens otimizadas (`eu.jpg`, `og-cover.png`, `favicon.svg`) e ícones vetoriais. O fundo do site e dos cards é feito em CSS puro (grid geométrico).
- `vercel.json` — Headers de segurança, URLs limpas e políticas de cache.

## Como atualizar o site (sem mexer em layout)

1. Abra `data.js`.
2. Edite qualquer informação (ex.: período da faculdade, novos projetos, links de repositórios, contatos).
3. Faça commit e push para a branch `main` no GitHub — a Vercel publica a atualização automaticamente.

### Adicionar currículo em PDF
Coloque o arquivo em `arquivos/curriculo.pdf` e preencha em `data.js`:
```js
resumePdfUrl: "arquivos/curriculo.pdf",
```
Enquanto estiver vazio `""`, o botão **Currículo** abre a impressão formatada em PDF da própria página.

### Ativar envio real de e-mail no formulário
1. Crie uma conta gratuita no [Resend](https://resend.com) e gere uma API key.
2. No painel do projeto na Vercel, vá em **Settings → Environment Variables** e adicione:
   - `RESEND_API_KEY` — sua chave do Resend
   - `CONTACT_TO_EMAIL` — `juliobezerra.work@gmail.com` (opcional, já é o padrão)
   - `CONTACT_FROM_EMAIL` — remetente verificado (opcional, padrão `JC.Net <onboarding@resend.dev>`)
3. Faça um redeploy na Vercel.

Enquanto `RESEND_API_KEY` não estiver configurada, o formulário continua útil exibindo atalhos pré-preenchidos para WhatsApp e app de e-mail.
