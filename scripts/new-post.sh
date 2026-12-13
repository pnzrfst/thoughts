#!/usr/bin/env bash
# Cria um post (ou nota) no formato do projeto: src/posts/AAAA-MM-DD-slug.md
#
# uso:
#   npm run new -- "Meu título"                 → post com a data de hoje
#   npm run new -- "Meu título" -d 2027-10-03   → post com data específica
#   npm run new -- "Uma ideia rápida" --note    → nota em src/notes/
#   ./scripts/new-post.sh "Meu título"          → mesmo efeito, sem npm
set -euo pipefail

usage() {
  sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'
  exit "${1:-0}"
}

title=""
date="$(date +%F)"
kind="post"

while [[ $# -gt 0 ]]; do
  case "$1" in
    -d | --date) date="${2:?faltou a data depois de $1}"; shift 2 ;;
    -n | --note) kind="note"; shift ;;
    -h | --help) usage 0 ;;
    -*) echo "opção desconhecida: $1" >&2; usage 1 ;;
    *) title="${title:+$title }$1"; shift ;;
  esac
done

[[ -n "$title" ]] || { echo "erro: informe um título." >&2; usage 1; }

if ! [[ "$date" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]] || ! date -d "$date" +%F >/dev/null 2>&1; then
  echo "erro: data inválida '$date' (use AAAA-MM-DD)." >&2
  exit 1
fi

# "Olá, Mundo! Ação" → "ola-mundo-acao"
slug="$(printf '%s' "$title" \
  | iconv -f UTF-8 -t ASCII//TRANSLIT 2>/dev/null \
  | tr '[:upper:]' '[:lower:]' \
  | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g')"
[[ -n "$slug" ]] || { echo "erro: não consegui gerar um slug a partir de '$title'." >&2; exit 1; }

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [[ "$kind" == "note" ]]; then dir="$root/src/notes"; else dir="$root/src/posts"; fi
mkdir -p "$dir"

# a URL ignora a data, então o slug precisa ser único na pasta inteira
if existing="$(find "$dir" -name "[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]-$slug.md" -print -quit)" && [[ -n "$existing" ]]; then
  echo "erro: já existe um arquivo com o slug '$slug': ${existing#"$root"/}" >&2
  exit 1
fi

file="$dir/$date-$slug.md"
safe_title="${title//\"/\\\"}"

if [[ "$kind" == "note" ]]; then
  cat >"$file" <<MD
---
title: "$safe_title"
pubDate: $date
draft: true
---

MD
else
  cat >"$file" <<MD
---
title: "$safe_title"
description: ""
pubDate: $date
category: ""
tags: []
draft: true
---

Escreva aqui.
MD
fi

echo "criado: ${file#"$root"/}"
[[ "$kind" == "post" ]] && echo "url:    /blog/$slug/"
echo "dica:   remova 'draft: true' quando for publicar (rascunhos só aparecem no npm run dev)."
