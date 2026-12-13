# escrevendo posts

Guia rápido do markdown deste blog. Tudo aqui foi testado no projeto.

## 1. criar o arquivo

```bash
npm run new -- "Título do post"                # data de hoje
npm run new -- "Título do post" -d 2027-10-03  # data específica
```

Gera `src/posts/AAAA-MM-DD-titulo-do-post.md` → URL `/blog/titulo-do-post/`.

## 2. frontmatter

```yaml
---
title: "Título do post"          # escreva normal; a interface põe em minúsculas
description: "Uma frase."        # aparece sob o título e nas listagens
pubDate: 2026-12-12
category: "tecnologia"           # uma só; cria a página /categoria/tecnologia/ e o link na sidebar
tags: [astro, rust]              # opcional; aparecem no fim do post
featured: true                   # opcional; vira o "destaque" da home
draft: true                      # apague esta linha para publicar
---
```

- **Não repita a `description` no primeiro parágrafo.** Ela já aparece logo abaixo do título.
- Use sempre o mesmo nome de categoria, porque `tecnologia` e `Tecnologia` viram duas categorias.

## 3. estrutura

```md
Primeiro parágrafo, direto no assunto (sem título antes).

## Seção

Texto.

### Subseção

Texto.
```

- **Comece em `##`.** O `#` é o título do post, que já vem do frontmatter.
- Não pule níveis (`##` direto para `####`).
- **Com 3 ou mais seções**, o sumário "neste texto" aparece sozinho no topo.
- Todo título ganha uma âncora: `## Minha Seção` vira o link `#minha-seção`.

## 4. parágrafos e quebras

- Separe parágrafos com **uma linha em branco**. Quebrar a linha uma vez só não cria parágrafo novo.
- Para quebrar a linha **dentro** do parágrafo, termine a linha com `\`.
- Para um respiro maior entre blocos, use `---` (linha divisória).

## 5. ênfase

| markdown | resultado |
|---|---|
| `**negrito**` | peso maior |
| `*ênfase*` | tom muted (cinza), **sem itálico**, conforme o DESIGN.md |
| `~~tachado~~` | riscado |
| `` `código` `` | código inline |
| `<kbd>Ctrl</kbd> + <kbd>C</kbd>` | teclas |

## 6. listas

```md
- item
- item com sublista
  - subitem (2 espaços de recuo)

1. passo um
2. passo dois

- [x] feito
- [ ] pendente
```

Deixe uma linha em branco antes e depois de cada lista.

## 7. blocos de código

````md
```ts title="src/app.ts" {2} ins={3} del={4} "valor"
const a = 1;
const destacada = 2;   // {2}  → linha destacada
const nova = 3;        // ins  → linha adicionada (verde)
const velha = 4;       // del  → linha removida (vermelho)
console.log("valor");  // "valor" → texto marcado
```
````

| opção | efeito |
|---|---|
| `ts`, `js`, `py`, `rust`… | linguagem (cores) |
| `title="arquivo.ts"` | aba com o nome do arquivo |
| `{2}` / `{1,4-6}` | destaca linhas |
| `ins={3}` / `del={4}` | linhas adicionadas/removidas |
| `"texto"` | marca um trecho |
| `sh`, `bash`, `zsh` | moldura de terminal automática |
| `frame="none"` | sem moldura |
| `wrap` | quebra linhas longas em vez de rolar |
| `diff` | `+`/`-` no começo das linhas viram verde/vermelho |

- Para mostrar um bloco que contém ` ``` `, abra e feche com 4 crases.
- O tempo de leitura ignora os blocos de código.

## 8. citações, tabelas e notas

```md
> Citação: aparece com uma barra lateral e em tom muted.

| coluna | outra |
|:-------|------:|
| esquerda | direita |

Uma afirmação com fonte.[^1]

[^1]: A nota aparece no fim do post, na seção "notas".
```

## 9. links

```md
[texto](https://site.com)              externo
[outro post](/blog/slug-do-post/)       interno
[seção](#nome-da-seção)                 âncora no mesmo post
<https://site.com>                      link cru
```

## 10. imagens

```md
![descrição da imagem](../assets/posts/foto.png)
```

- Coloque as imagens em `src/assets/posts/`. O Astro otimiza essas imagens no build.
- **Sempre escreva a descrição** (texto alternativo).
- Com legenda, use HTML e deixe a imagem em `public/images/` (essa não é otimizada):

```html
<figure>
  <img src="/images/diagrama.png" alt="diagrama do fluxo" />
  <figcaption>fluxo de dados entre os serviços</figcaption>
</figure>
```

## 11. conteúdo recolhível e vídeos

```html
<details>
<summary>ver a saída completa</summary>

Markdown funciona aqui dentro, desde que haja **linha em branco** depois do summary.

</details>
```

```html
<iframe src="https://www.youtube-nocookie.com/embed/ID_DO_VIDEO" title="título do vídeo" allowfullscreen></iframe>
```

O vídeo ocupa a largura da coluna em 16:9.

## 12. antes de publicar

- [ ] `description` preenchida e não repetida no texto
- [ ] `category` com o nome de sempre
- [ ] títulos começando em `##`
- [ ] imagens com descrição
- [ ] linha `draft: true` removida
- [ ] conferido no `npm run dev`
