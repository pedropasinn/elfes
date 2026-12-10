# CLAUDE.md

## Projeto

Memorial e acervo do professor de filosofia Henrique Elfes (1958–2026), falecido em 21/09/2026. O site reúne cursos gratuitos, a biografia (`sobre.html`), uma linha do tempo baseada no inventário documental (`acervo.html`) e o envio de materiais por e-mail (`contribuir.html`). Pequena História das Grandes Ideias tem 17 páginas de aula estáticas. História da Filosofia e As Grandes Religiões usam `aula.html`.

Escreva em português do Brasil, com acentos. Fale da vida do professor no passado. Preserve suas falas e slides. Para corrigir um erro do autor, acrescente um `<aside class="nota-editor">` com a correção e a fonte. Corrija diretamente os erros da redação do site. As aulas 4, 5 e 7 de História da Filosofia são de Marcelo Consentino e a aula 8 é de Marcus Boeira.

## Desenvolvimento

Use Node.js 22.19 ou superior e instale as dependências com `npm ci`.

| Comando | Uso |
| --- | --- |
| `npm run dev:worker` | Testar o Worker, os assets, os cabeçalhos e a API no Wrangler local |
| `npm run dev` | Servir o site com Express na porta 3000, ajustável com `PORT` |

## Arquitetura

- O frontend é HTML, CSS e JavaScript em `public/`, sem etapa de compilação. O Worker serve esse diretório conforme `wrangler.jsonc`. `public/_redirects` resolve a página inicial e os diretórios das aulas.
- `public/_headers` define a CSP, a política de referência e o cache. A CSP permite scripts inline usados pelas páginas. Renomeie imagens ao trocar seu conteúdo, pois o cache delas é imutável. O Worker reutiliza o primeiro bloco global desse arquivo nas respostas da API.
- `worker.mjs` e `server.js` chamam `api/_duvidas-core.js`. O formulário está encerrado. `POST /api/duvidas` retorna 410. `GET` e `HEAD` exigem `Authorization: Bearer <senha>`. Sem `ADMIN_PASSWORD`, a leitura retorna 503. Use `GET /api/duvidas?format=csv` para exportar o CSV com neutralização de fórmulas.
- O Express lê `db/duvidas.json`. O Worker pode ler uma cópia de arquivo no binding KV opcional `DUVIDAS_ARQUIVO`. Guarde dados pessoais e segredos fora de `public/` e do Git.
- Consulte [MIGRACAO-CLOUDFLARE.md](MIGRACAO-CLOUDFLARE.md) para testar, configurar segredos, preparar os metadados e publicar no domínio escolhido.

## Conteúdo e ferramentas

- `Cursos/` organiza os cursos PHGI, HF, GR e TRV. Em `Cursos/PHGI/modulos.md` estão as URLs de referência para os vídeos do YouTube e os PDFs do Google Drive dos três módulos.
- `tools/gerar_acervo.py` gera dados do acervo a partir de `pesquisa/corpus/consolidado/inventario-mestre.csv`. A pasta local `pesquisa/` contém pesquisa e transcrições (cerca de 4 GB) e deve ficar fora do Git.
- `tools/otimizar_imagens.py` gera WebP de 800 e 1600 pixels para as aulas e atualiza as tags. Os geradores em `tools/site/` produzem as páginas de início, cursos, vídeos e biografia. Exemplo a partir da raiz: `python3 tools/site/paginas.py public`.
- `tools/transcrever.py` baixa áudio de playlists com `yt-dlp`, transcreve com Whisper e salva em `Cursos/HF/transcricoes/`.
- [Padrões editoriais](docs/auditoria-2026-09/PADROES.md) descreve menu, rodapé, metadados e componentes das aulas. Os relatórios da auditoria ficam em `docs/auditoria-2026-09/`.
