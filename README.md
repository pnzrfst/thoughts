# daily luiz

Blog pessoal em [Astro](https://astro.build): posts em markdown, design "ink on paper" (ver `DESIGN.md`).

## comandos

| comando                                  | o que faz                                              |
| ---------------------------------------- | ------------------------------------------------------ |
| `npm run dev`                            | servidor local em `localhost:4321` (mostra rascunhos)  |
| `npm run build`                          | gera o site estático em `dist/`                        |
| `npm run preview`                        | serve o `dist/` localmente                             |
| `npm run new -- "Título do post"`        | cria `src/posts/AAAA-MM-DD-titulo-do-post.md`          |
| `npm run new -- "Título" -d 2027-10-03`  | mesmo, com data específica                             |
| `npm run new -- "Ideia rápida" --note`   | cria uma nota em `src/notes/`                          |
| `npm run rebuild`                        | build do zero, ignorando o cache (use após mudar a config do markdown/código) |

## estrutura

```
src/
  posts/        posts: AAAA-MM-DD-slug.md → /blog/slug/
  notes/        notas curtas, listadas inteiras em /notes/
  components/   Header, SiteIntro, Sidebar, PostList, PostMeta, SocialLinks
  layouts/      BaseLayout (sidebar + conteúdo), PostLayout
  pages/        index, blog/[...slug], notes, archive, about
  lib/posts.ts  consultas e tempo de leitura
  styles/       global.css
  icons/        SVGs próprios (use <Icon name="nome-do-arquivo" />)
  consts.ts     nome do blog, navegação, links sociais
  content.config.ts  schema do frontmatter
scripts/new-post.sh
```

## frontmatter de um post

```yaml
---
title: "Título"
description: "Resumo de uma linha."
pubDate: 2027-10-03
category: "astro"        # opcional
tags: [astro, markdown]  # opcional
draft: true              # rascunho: só aparece no npm run dev
slug: "outra-url"        # opcional: sobrescreve a URL
---
```

A ordem dos posts vem do `pubDate`; o prefixo de data no nome do arquivo só organiza a pasta.
Arquivos que começam com `_` são ignorados.

## ícones

Os links sociais ficam em `src/consts.ts` e usam o [Simple Icons](https://simpleicons.org)
(`simple-icons:x`, `simple-icons:github`, `simple-icons:youtube`, …).
