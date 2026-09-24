"""Peças comuns das páginas do site (menu, rodapé, cabeçalho, modal de vídeo)."""
import json
from html import escape

DOMINIO = 'https://prof-henrique-elfes.vercel.app'
OG_IMG = DOMINIO + '/imagens/og-henrique-elfes.jpg'
CANAL = 'https://www.youtube.com/channel/UCkEqmUvgwUVwv98TrLrwAaA'
INSTAGRAM = 'https://www.instagram.com/henrique.elfes/'

FONTES = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
          '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
          '  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800'
          '&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">')

ICONES = ('<link rel="icon" type="image/x-icon" href="favicon.ico">\n'
          '  <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">\n'
          '  <link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png">\n'
          '  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">\n'
          '  <meta name="theme-color" content="#0f0f1a">')

PESSOA = {
    '@type': 'Person',
    '@id': DOMINIO + '/sobre.html#henrique-elfes',
    'name': 'Henrique Elfes',
    'birthDate': '1958',
    'deathDate': '2026-09-21',
    'jobTitle': 'Editor, tradutor e professor de filosofia',
    'image': DOMINIO + '/imagens/henrique-720.webp',
    'url': DOMINIO + '/sobre.html',
    'sameAs': [CANAL, INSTAGRAM],
}


def meta(titulo, descricao, caminho, og_titulo=None):
    url = DOMINIO + '/' + caminho
    t = escape(og_titulo or titulo)
    d = escape(descricao)
    return f'''<meta name="description" content="{d}">
  <link rel="canonical" href="{url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Prof. Henrique Elfes">
  <meta property="og:title" content="{t}">
  <meta property="og:description" content="{d}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{OG_IMG}">
  <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Retrato de Henrique Elfes com o nome e as datas 1958–2026">
  <meta property="og:locale" content="pt_BR">
  <meta name="twitter:card" content="summary_large_image">'''


def jsonld(obj):
    return ('<script type="application/ld+json">\n'
            + json.dumps(obj, ensure_ascii=False, indent=2) + '\n  </script>')


def head(titulo, descricao, caminho, extra='', og_titulo=None):
    return f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{escape(titulo)}</title>
  {meta(titulo, descricao, caminho, og_titulo)}
  {FONTES}
  {ICONES}
  <link rel="stylesheet" href="css/style.css">
  {extra}
</head>'''


ITENS_MENU = [
    ('inicio', 'index.html', 'Início'),
    ('sobre', 'sobre.html', 'Sobre'),
    ('aulas', 'index.html#cursos', 'Aulas'),
    ('videos', 'videos.html', 'Vídeos'),
    ('acervo', 'acervo.html', 'Acervo'),
]

LOGO = ('<picture><source srcset="imagens/logo-96.webp" type="image/webp">'
        '<img src="imagens/logo-96.png" alt="" width="42" height="40" class="nav-logo-img"></picture>')


def nav(ativo, rolado=False):
    lis = []
    for chave, href, rotulo in ITENS_MENU:
        extra = ' class="active" aria-current="page"' if chave == ativo else ''
        lis.append(f'        <li><a href="{href}"{extra}>{rotulo}</a></li>')
    cls = 'btn btn-nav active' if ativo == 'contribuir' else 'btn btn-nav'
    cur = ' aria-current="page"' if ativo == 'contribuir' else ''
    lis.append(f'        <li><a href="contribuir.html" class="{cls}"{cur}>Enviar materiais</a></li>')
    return f'''<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>

  <nav class="navbar{' scrolled' if rolado else ''}" id="navbar" aria-label="Menu principal">
    <div class="container navbar-inner">
      <a href="index.html" class="nav-logo">
        {LOGO}
        <span class="logo-text">Prof. Henrique Elfes</span>
      </a>
      <button class="menu-toggle" id="menuToggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="navLinks">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">
{chr(10).join(lis)}
      </ul>
    </div>
  </nav>'''


RODAPE = f'''<footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo"><span class="logo-text">Prof. Henrique Elfes</span></div>
          <p class="footer-tagline">1958–2026 · Filosofia, arte e as grandes ideias</p>
        </div>
        <div class="footer-links">
          <h2 class="footer-heading">Aulas</h2>
          <a href="curso.html">Pequena História das Grandes Ideias</a>
          <a href="historia-filosofia.html">História da Filosofia</a>
          <a href="religioes.html">As Grandes Religiões</a>
        </div>
        <div class="footer-links">
          <h2 class="footer-heading">Acervo</h2>
          <a href="sobre.html">Sobre o professor</a>
          <a href="acervo.html">Linha do tempo e catálogo</a>
          <a href="contribuir.html">Enviar materiais</a>
          <a href="{CANAL}" target="_blank" rel="noopener">Canal no YouTube</a>
        </div>
      </div>
      <div class="footer-bottom"><p>Site mantido em memória do Prof. Henrique Elfes (1958–2026).</p></div>
    </div>
  </footer>'''

MODAL = '''<div class="peek-overlay" id="peekOverlay"></div>
  <aside class="peek-modal" id="peekModal" role="dialog" aria-modal="true" aria-labelledby="peekTitle" aria-hidden="true" inert>
    <div class="peek-header">
      <div class="peek-header-info">
        <span class="peek-module-badge" id="peekModuleBadge"></span>
        <h2 class="peek-title" id="peekTitle">Vídeo</h2>
      </div>
      <div class="peek-header-actions">
        <a href="https://www.youtube.com/" target="_blank" rel="noopener" class="peek-external-link" id="peekYoutubeLink" aria-label="Abrir no YouTube" title="Abrir no YouTube">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        <button type="button" class="peek-close" id="peekClose" aria-label="Fechar vídeo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="peek-body">
      <div class="peek-video-container" id="peekPlayer"></div>
    </div>
  </aside>'''

PLAY = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
PLAY40 = '<svg width="40" height="40" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'
PDF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'
LER = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>'
YT = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'


def fim(com_modal=False, scripts=('js/script.js',)):
    s = '\n'.join(f'  <script src="{x}"></script>' for x in scripts)
    return f'''  {RODAPE}

  {MODAL if com_modal else ''}
{s}
</body>
</html>
'''
