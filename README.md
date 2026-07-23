# rafaeltavares-techlead

Site pessoal de Rafael Tavares — blog, eventos, sobre e link para o [currículo](https://rafastavares.github.io/resume-cv). Feito com [Astro](https://astro.build) + Tailwind CSS, conteúdo em Markdown, PT-BR e EN.

## Requisitos

- Node.js 22+ (veja `.nvmrc` — rode `nvm use` se tiver o nvm instalado)

## Comandos

| Comando           | Ação                                         |
| :----------------- | :-------------------------------------------- |
| `npm install`       | Instala as dependências                       |
| `npm run dev`       | Sobe o servidor local em `localhost:4321`     |
| `npm run build`     | Gera o site estático em `./dist/`             |
| `npm run preview`   | Preview local do build de produção            |

## Estrutura de conteúdo

- `src/content/blog/` — posts do blog, um arquivo por post/idioma: `<slug>.pt.md` e `<slug>.en.md`. Ambos compartilham o mesmo `translationKey` no frontmatter.
- `src/content/talks/` — palestras, mesmo esquema pt/en.
- `src/content/events/participations.yaml` — lista de participações/organizações em eventos (um array de entradas, pt + en).

## Como publicar um novo post

1. Crie `src/content/blog/meu-post.pt.md` com o frontmatter:
   ```yaml
   ---
   title: "Título do post"
   description: "Resumo curto"
   pubDate: 2026-07-23
   lang: pt
   translationKey: meu-post
   tags: ["tag1", "tag2"]
   ---
   ```
2. (Opcional) Crie a versão em inglês `meu-post.en.md` com `lang: en` e o mesmo `translationKey`.
3. Commit e push — o deploy na Vercel acontece automaticamente.

## Páginas

- `/` e `/en` — home
- `/blog` e `/en/blog` — lista e posts individuais
- `/eventos` e `/en/events` — palestras e participações
- `/sobre` e `/en/about` — bio e contatos
- `/curriculo` e `/en/resume` — link para o currículo completo
