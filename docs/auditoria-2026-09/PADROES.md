# Padrões para os ajustes da auditoria (branch `ajustes-auditoria`)

Use a origem HTTPS definida em `tools/site/comum.py` para URLs públicas. Na troca de domínio, siga [o guia de migração](../../MIGRACAO-CLOUDFLARE.md). Todo texto em pt-BR, com acentos.
Datas: Henrique Elfes (1958–2026), morto em 21/09/2026. Sempre no passado quando se fala da vida dele.

## Menu único das páginas de site (substitui as seis versões atuais)

A estrutura segue a de `videos.html`. Troque só o conteúdo do `<ul class="nav-links">` e marque o item atual com `class="active"`:

```html
<ul class="nav-links" id="navLinks">
  <li><a href="index.html">Início</a></li>
  <li><a href="sobre.html">Sobre</a></li>
  <li><a href="index.html#cursos">Aulas</a></li>
  <li><a href="videos.html">Vídeos</a></li>
  <li><a href="acervo.html">Acervo</a></li>
  <li><a href="contribuir.html" class="btn btn-nav">Enviar materiais</a></li>
</ul>
```

A página Dúvidas sai do menu principal: o formulário foi suspenso.

## Rodapé único

```html
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo"><span class="logo-text">Prof. Henrique Elfes</span></div>
        <p class="footer-tagline">1958–2026 · Filosofia, arte e as grandes ideias</p>
      </div>
      <div class="footer-links">
        <h4 class="footer-heading">Aulas</h4>
        <a href="curso.html">Pequena História das Grandes Ideias</a>
        <a href="historia-filosofia.html">História da Filosofia</a>
        <a href="religioes.html">As Grandes Religiões</a>
      </div>
      <div class="footer-links">
        <h4 class="footer-heading">Acervo</h4>
        <a href="sobre.html">Sobre o professor</a>
        <a href="acervo.html">Linha do tempo e catálogo</a>
        <a href="contribuir.html">Enviar materiais</a>
        <a href="https://www.youtube.com/channel/UCkEqmUvgwUVwv98TrLrwAaA" target="_blank" rel="noopener">Canal no YouTube</a>
      </div>
    </div>
    <div class="footer-bottom"><p>Site mantido em memória do Prof. Henrique Elfes (1958–2026).</p></div>
  </div>
</footer>
```

## Metadados em toda página pública

Coloque no `<head>`, adaptando o título, a descrição e a URL:

```html
<meta name="description" content="…150–160 caracteres…">
<link rel="canonical" href="https://DOMINIO-DO-MEMORIAL/<caminho>">
<meta property="og:type" content="website">            <!-- article nas aulas -->
<meta property="og:site_name" content="Prof. Henrique Elfes">
<meta property="og:title" content="…">
<meta property="og:description" content="…">
<meta property="og:url" content="https://DOMINIO-DO-MEMORIAL/<caminho>">
<meta property="og:image" content="https://DOMINIO-DO-MEMORIAL/imagens/og-henrique-elfes.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
```

O `og:image` padrão (`public/imagens/og-henrique-elfes.jpg`, 1200×630) é criado pelo agente do site. Nas aulas da Pequena História, pode usar a imagem de capa da própria aula, desde que esteja no formato WebP de 1600 px ou em JPEG de 1200×630.

## Páginas de aula da Pequena História (`public/aulas/<aula>/index.html`)

Os recursos compartilhados já estão em `css/aula-editorial.css` e `js/aula-editorial.js`. Não edite esses dois arquivos.

1. **Barra de navegação:** logo depois de `<body>`, antes do `<header class="hero">`:
```html
<nav class="aula-topbar" aria-label="Navegação do site">
  <div class="aula-topbar-inner">
    <div class="aula-trilha"><a href="/index.html">Prof. Henrique Elfes</a><span aria-hidden="true">›</span><a href="/curso.html">Pequena História das Grandes Ideias</a><span aria-hidden="true">›</span><span>Módulo N · Aula X</span></div>
    <div class="aula-links"><a href="/curso.html">Todas as aulas</a><a href="/acervo.html">Acervo</a></div>
  </div>
</nav>
```
2. **Paginação:** logo antes do lightbox ou do rodapé, depois do último conteúdo. Use `pager-vazio` quando não houver anterior ou próxima:
```html
<nav class="aula-pager" aria-label="Aulas">
  <a class="pager-prev" href="/aulas/<anterior>/"><small>← Aula anterior</small>Título</a>
  <a class="pager-curso" href="/curso.html"><small>Curso</small>Todas as aulas</a>
  <a class="pager-next" href="/aulas/<proxima>/"><small>Próxima aula →</small>Título</a>
</nav>
```
   A ordem das 17 aulas segue as pastas: `m1-aula1…m1-aula6`, `m2-aula1…m2-aula6`, `m3-aula1…m3-aula5`. A última do módulo 1 leva à primeira do módulo 2, e assim por diante.
3. **Vídeo:** troque o `<iframe>` de dentro de `.video-wrapper` por
   `<button class="yt-lite" data-id="VIDEO_ID" aria-label="Assistir: Aula X — Título"><span>▶ Assistir à aula</span></button>`.
4. **Nota do editor:** `<aside class="nota-editor">texto da correção, com a fonte</aside>`. Serve para erros que vêm do slide ou da fala dele. Não se reescreve o que o professor disse.
5. **Imagens:** depois de corrigir as faixas (seção abaixo), rode `python3 tools/otimizar_imagens.py public/aulas/<aula>` na raiz do repositório.
