# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Memorial and archive site for Prof. Henrique Elfes (1958–2026), philosophy professor, who died on 21/09/2026. It hosts his free courses (Pequena História das Grandes Ideias: 17 static lesson pages; História da Filosofia and As Grandes Religiões via the dynamic `aula.html`), a biography/in memoriam page (`sobre.html`), the documentary archive with an exploratory timeline (`acervo.html`, data generated from the research inventory) and a page to send materials by e-mail (`contribuir.html`). All content is in Brazilian Portuguese, with accents. Speak of him in the past tense.

Editorial policy: never rewrite what he said or what his slides say — errors that come from him get an `<aside class="nota-editor">` with the correction and the source; errors introduced by the site's own writing are corrected. Lessons 4, 5 and 7 of História da Filosofia are by Marcelo Consentino and lesson 8 by Marcus Boeira.

## Development

```bash
npm run dev        # starts Express server on localhost:3000
```

No build step, no tests, no linter. The site is plain HTML/CSS/JS served statically by Express, deployed to Vercel.

## Architecture

- **Frontend**: Static files in `public/` — HTML pages, `css/style.css`, `js/script.js`. No framework, no bundler.
- **Backend**: the Q&A form was closed after his death. `api/_duvidas-core.js` is the single handler used by `api/duvidas.js` (Vercel, `/tmp`, ephemeral) and `server.js` (local, `db/`). POST returns 410; admin reading requires the `ADMIN_PASSWORD` env var (no fallback) sent as `Authorization: Bearer`.
- **Headers/cache**: `vercel.json` sets security headers (CSP with `'unsafe-inline'` because of inline scripts) and long immutable cache for images — when an image changes, change its file name.
- **Generators**: `tools/gerar_acervo.py` (acervo data from `pesquisa/corpus/consolidado/inventario-mestre.csv`), `tools/otimizar_imagens.py` (lesson images → WebP 800/1600, rewrites tags), `tools/site/*.py` (scripts that generated index/curso/historia-filosofia/religioes/videos/sobre; run `python3 tools/site/paginas.py public` from `tools/site/`).
- **Standards**: `docs/auditoria-2026-09/PADROES.md` (single nav/footer, metadata, lesson-page components). Audit reports in `docs/auditoria-2026-09/`.
- **`pesquisa/`** (documentary research, transcriptions, ~4 GB) is git-ignored and must never be committed: the repo is public.
- **Transcription tool**: `tools/transcrever.py` — standalone Python script that downloads audio from a YouTube playlist via `yt-dlp` and transcribes with OpenAI Whisper. Outputs to `Cursos/HF/transcricoes/`.
- **Course content**: `Cursos/` — organized by course: PHGI, HF, GR, TRV.

## API Endpoints

- `POST /api/duvidas` — 410 (form closed)
- `GET /api/duvidas` with `Authorization: Bearer <ADMIN_PASSWORD>` — list (503 if the env var is unset); `&format=csv` exports CSV with formula neutralization

## Content Data

`Cursos/PHGI/modulos.md` contains all YouTube video links and Google Drive PDF links for the 3 course modules. This is the source of truth for lesson URLs used across the site.
