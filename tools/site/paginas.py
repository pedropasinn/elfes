"""Gera index, curso, historia-filosofia, religioes e videos em public/."""
import sys
from html import escape
from pathlib import Path

from comum import (CANAL, DOMINIO, PESSOA, PDF, PLAY, PLAY40, LER, YT, head, jsonld, nav, fim)
from dados import (PHGI, HF, GR, REFLEXOES, TRAVESSIA, D, PLAYLIST_PHGI, PLAYLIST_HF,
                   PLAYLIST_GR, PLAYLIST_REF, CONS, BOEI)

PUB = Path(sys.argv[1])

SETA = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>'


def curso_ld(nome, descricao, caminho, extra=None):
    ld = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        'name': nome,
        'description': descricao,
        'url': DOMINIO + '/' + caminho,
        'inLanguage': 'pt-BR',
        'isAccessibleForFree': True,
        'provider': {'@type': 'Person', 'name': 'Henrique Elfes', '@id': PESSOA['@id']},
        'instructor': [{'@type': 'Person', 'name': 'Henrique Elfes', '@id': PESSOA['@id']}],
        'hasCourseInstance': {'@type': 'CourseInstance', 'courseMode': 'online',
                              'courseWorkload': 'PT1H'},
    }
    if extra:
        ld.update(extra)
    return jsonld(ld)


def link_video(vid, rotulo, titulo, grupo, cls='lesson-link'):
    return (f'<a href="https://youtu.be/{vid}" class="{cls}" data-video="{vid}" '
            f'data-titulo="{escape(titulo, quote=True)}" data-grupo="{escape(grupo, quote=True)}" '
            f'target="_blank" rel="noopener">{PLAY} {rotulo}</a>')


# ---------------------------------------------------------------- INDEX
def index():
    desc = ('Aulas e acervo de Henrique Elfes (1958–2026), editor, tradutor e professor de filosofia. '
            'Vídeos, slides, biografia, bibliografia e homenagens.')
    ld = jsonld({'@context': 'https://schema.org', '@graph': [
        PESSOA,
        {'@type': 'WebSite', 'name': 'Prof. Henrique Elfes', 'url': DOMINIO + '/', 'inLanguage': 'pt-BR',
         'about': {'@id': PESSOA['@id']}},
    ]})
    extra = ('<link rel="preload" as="image" href="imagens/henrique-480.webp" type="image/webp" fetchpriority="high">\n  ' + ld)
    cards_ref = []
    for vid, tit in REFLEXOES:
        cards_ref.append(f'''        <a class="video-card" href="https://youtu.be/{vid}" data-video="{vid}" data-titulo="{escape(tit, quote=True)}" data-grupo="Reflexões" target="_blank" rel="noopener">
          <span class="video-thumb">
            <img src="https://i.ytimg.com/vi/{vid}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy" decoding="async">
            <span class="video-play">{PLAY40}</span>
          </span>
          <span class="video-card-title">{tit}</span>
          <span class="video-card-module">Reflexões · assistir</span>
        </a>''')
    trav = '\n'.join(f'              <li>{t}</li>' for t in TRAVESSIA)
    html = f'''{head('Henrique Elfes (1958–2026) | Aulas e acervo', desc, '', extra, og_titulo='Henrique Elfes (1958–2026)')}

<body>

  {nav('inicio')}

  <main id="conteudo">
  <!-- MEMORIAL -->
  <header class="hero memorial-hero" id="hero">
    <div class="container memorial-grid">
      <div class="memorial-retrato">
        <picture>
          <source type="image/webp" srcset="imagens/henrique-480.webp 480w, imagens/henrique-720.webp 720w" sizes="(max-width: 767px) 220px, 360px">
          <img src="imagens/henrique-480.webp" alt="Retrato de Henrique Elfes, de óculos e camisa xadrez, sobre fundo escuro" width="480" height="480" fetchpriority="high" decoding="async">
        </picture>
      </div>
      <div class="memorial-texto">
        <p class="hero-tag">In memoriam</p>
        <h1 class="hero-title memorial-nome">Henrique Elfes <span class="memorial-datas">1958–2026</span></h1>
        <p class="hero-subtitle memorial-frase">Editor, tradutor e professor de filosofia. Trabalhou por mais de três décadas na Editora Quadrante, foi cofundador da revista <i>Dicta &amp; Contradicta</i> e, nos últimos anos, gravou as aulas reunidas neste site. Morreu em 21 de setembro de 2026.</p>
        <div class="memorial-portas">
          <a href="#cursos" class="btn btn-primary">Assistir às aulas</a>
          <a href="acervo.html" class="btn btn-outline">Acervo</a>
          <a href="contribuir.html" class="btn btn-outline">Enviar lembranças e materiais</a>
        </div>
      </div>
    </div>
  </header>

  <!-- SOBRE -->
  <section class="section section-about" id="sobre" aria-labelledby="sobreTitulo">
    <div class="container sobre-curto">
      <p class="section-tag">Sobre o professor</p>
      <h2 class="section-title" id="sobreTitulo">Vida e obra</h2>
      <p class="about-text">Henrique Elfes formou-se em Letras pela PUC-PR. Foi editor e tradutor da Editora Quadrante por mais de três décadas e interveio em mais de vinte livros da casa, como tradutor, revisor, prefaciador e anotador. Fez parte do grupo fundador do Instituto de Formação e Educação (IFE) e foi cofundador e editor-chefe da revista <i>Dicta &amp; Contradicta</i>. Deu cursos de filosofia em cerca de vinte instituições e no seu canal no YouTube.</p>
      <a href="sobre.html" class="link-seta">Biografia, bibliografia e homenagens {SETA}</a>
    </div>
  </section>

  <!-- AULAS -->
  <section class="section section-courses" id="cursos" aria-labelledby="cursosTitulo">
    <div class="container">
      <p class="section-tag center">Aulas gravadas</p>
      <h2 class="section-title center" id="cursosTitulo">Aulas e cursos</h2>
      <p class="section-desc center">As aulas que ele gravou continuam abertas a todos.</p>

      <div class="courses-grid">
        <a href="curso.html" class="course-card">
          <div class="course-icon"><img src="imagens/historia-112.webp" alt="" width="56" height="55" class="course-icon-img" loading="lazy"></div>
          <h3 class="course-title">Pequena História das Grandes Ideias</h3>
          <p class="course-description">Série gravada entre 2024 e 2026, do Sagrado ao Ser, da Alma à Sociedade: ideias pré-filosóficas, metafísica e antropologia filosófica.</p>
          <p class="course-meta">3 módulos · 17 aulas · slides em PDF</p>
          <span class="course-cta">Ver as aulas &rarr;</span>
        </a>

        <a href="historia-filosofia.html" class="course-card">
          <div class="course-icon"><img src="imagens/hf-112.webp" alt="" width="55" height="56" class="course-icon-img" loading="lazy"></div>
          <h3 class="course-title">História da Filosofia</h3>
          <p class="course-description">Curso dado no Centro de Estudos Universitários do Sumaré, em São Paulo, de 2013 a 2015. Quatro das aulas são de Marcelo Consentino e Marcus Boeira.</p>
          <p class="course-meta">36 aulas · 1 aula avulsa</p>
          <span class="course-cta">Ver as aulas &rarr;</span>
        </a>

        <a href="religioes.html" class="course-card">
          <div class="course-icon" aria-hidden="true">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
          </div>
          <h3 class="course-title">As Grandes Religiões</h3>
          <p class="course-description">Do panteísmo à revolução monoteísta, ao cristianismo e ao islamismo. Aulas publicadas no canal em 2016.</p>
          <p class="course-meta">5 aulas</p>
          <span class="course-cta">Ver as aulas &rarr;</span>
        </a>

        <div class="course-card course-card-nota">
          <div class="course-icon course-icon-travessia"><img src="imagens/travessia-200.webp" alt="" width="64" height="64" loading="lazy"></div>
          <h3 class="course-title">Travessia – reflexões a partir da arte</h3>
          <p class="course-description">Curso gravado em 2025, com oito aulas sobre arte e literatura:</p>
          <ol class="travessia-lista">
{trav}
          </ol>
          <a class="course-cta course-cta-discreto" href="https://professorhenriqueelfes.com/" target="_blank" rel="noopener">Site do curso &rarr;</a>
        </div>
      </div>
    </div>
  </section>

  <!-- REFLEXÕES -->
  <section class="section section-videos" id="videos" aria-labelledby="videosTitulo">
    <div class="videos-bg" style="background-image: url('imagens/temple-600.webp')"></div>
    <div class="videos-overlay"></div>
    <div class="container videos-conteudo">
      <p class="section-tag center section-tag-escuro">YouTube</p>
      <h2 class="section-title center section-title-escuro" id="videosTitulo">Reflexões em vídeo</h2>
      <p class="section-desc center section-desc-escuro">Vídeos curtos do canal do professor. Clique para assistir aqui mesmo.</p>
      <div class="video-grid">
{chr(10).join(cards_ref)}
      </div>
      <div class="centro-botao">
        <a href="videos.html" class="btn btn-primary">Todos os vídeos &rarr;</a>
      </div>
    </div>
  </section>

  <!-- ACERVO E MEMÓRIA -->
  <section class="section section-community" id="memoria" aria-labelledby="memoriaTitulo">
    <div class="container">
      <p class="section-tag center">Acervo e memória</p>
      <h2 class="section-title center" id="memoriaTitulo">Preservar a obra</h2>
      <p class="section-desc center">Este site reúne o registro público do que ele traduziu, editou, escreveu e ensinou, e recebe o que alunos, colegas e amigos guardaram.</p>
      <div class="community-grid">
        <a href="acervo.html" class="community-card">
          <h3 class="community-card-title">Linha do tempo e catálogo</h3>
          <p class="community-card-desc">Livros traduzidos e editados, ensaios, cursos, palestras e gravações, cada um com a fonte e o grau de confiança.</p>
          <span class="community-card-cta">Abrir o acervo &rarr;</span>
        </a>
        <a href="sobre.html#textos" class="community-card">
          <h3 class="community-card-title">Textos dele</h3>
          <p class="community-card-desc">Ensaios na <i>Dicta &amp; Contradicta</i> e no Medium, traduções e prefácios que podem ser lidos na internet.</p>
          <span class="community-card-cta">Ler os textos &rarr;</span>
        </a>
        <a href="contribuir.html" class="community-card">
          <h3 class="community-card-title">Enviar lembranças e materiais</h3>
          <p class="community-card-desc">Gravações, apostilas, anotações, fotos ou um relato: tudo ajuda a completar o acervo.</p>
          <span class="community-card-cta">Enviar materiais &rarr;</span>
        </a>
      </div>
    </div>
  </section>
  </main>

{fim(com_modal=True)}'''
    (PUB / 'index.html').write_text(html)


# ---------------------------------------------------------------- CURSO (PHGI)
def curso():
    desc = ('Pequena História das Grandes Ideias: 17 aulas de Henrique Elfes (1958–2026) em três módulos, '
            'com vídeo, página ilustrada e slides em PDF de cada aula.')
    ld = curso_ld('Pequena História das Grandes Ideias',
                  'Série de 17 aulas de Henrique Elfes em três módulos: ideias pré-filosóficas, metafísica e antropologia filosófica.',
                  'curso.html')
    mods = []
    for i, (num, nome, aulas) in enumerate(PHGI, 1):
        cards = []
        for j, (slug, tit, sub, vid, drive) in enumerate(aulas, 1):
            cards.append(f'''            <article class="lesson-card">
              <div class="lesson-number" aria-hidden="true">{j:02d}</div>
              <div class="lesson-body">
                <h4 class="lesson-title"><a href="aulas/{slug}/">{tit}</a></h4>
                <p class="lesson-desc">{sub}</p>
                <div class="lesson-links">
                  <a href="aulas/{slug}/" class="lesson-link">{LER} Ler a aula</a>
                  {link_video(vid, 'Assistir', f'{num}, aula {j} — {tit}', f'{num} · {nome}')}
                  <a href="{D.format(drive)}" class="lesson-link" target="_blank" rel="noopener">{PDF} Slides (PDF)</a>
                </div>
              </div>
            </article>''')
        mods.append(f'''      <section class="module module-aberto" id="modulo{i}" aria-labelledby="modulo{i}titulo">
        <div class="module-header module-header-static">
          <div class="module-info">
            <span class="module-number">{num}</span>
            <h3 class="module-title" id="modulo{i}titulo">{nome}</h3>
            <span class="module-count">{len(aulas)} aulas</span>
          </div>
        </div>
        <div class="module-content open">
          <div class="lessons-grid">
{chr(10).join(cards)}
          </div>
        </div>
      </section>''')
    html = f'''{head('Pequena História das Grandes Ideias | Prof. Henrique Elfes', desc, 'curso.html', ld)}
<body>

  {nav('aulas')}

  <main id="conteudo">
  <header class="hero hero-curso" id="hero">
    <div class="container hero-content">
      <img src="imagens/historia-112.webp" alt="Coruja de Atenas, símbolo do curso" class="hero-logo" width="112" height="110">
      <p class="hero-tag">Curso em vídeo · 2024–2026</p>
      <h1 class="hero-title">Pequena História<br>das <em>Grandes Ideias</em></h1>
      <p class="hero-subtitle">Dezessete aulas de Henrique Elfes sobre as ideias que moldaram a tradição ocidental: do Sagrado ao Ser, da Alma à Sociedade.</p>
      <div class="hero-cta">
        <a href="#modulos" class="btn btn-primary">Ver as aulas</a>
        <a href="{PLAYLIST_PHGI}" target="_blank" rel="noopener" class="btn btn-outline">{YT} Playlist no YouTube</a>
      </div>
      <div class="hero-stats">
        <div class="stat"><span class="stat-number">3</span><span class="stat-label">Módulos</span></div>
        <div class="stat-divider"></div>
        <div class="stat"><span class="stat-number">17</span><span class="stat-label">Aulas</span></div>
        <div class="stat-divider"></div>
        <div class="stat"><span class="stat-number">17</span><span class="stat-label">Slides em PDF</span></div>
      </div>
    </div>
  </header>

  <section class="section section-about" id="sobre" aria-labelledby="sobreTitulo">
    <div class="container">
      <div class="about-grid">
        <div class="about-image-wrapper">
          <img src="imagens/henrique-480.webp" alt="Retrato de Henrique Elfes" class="about-photo" width="480" height="480" loading="lazy" decoding="async">
        </div>
        <div class="about-content">
          <p class="section-tag">Sobre o professor</p>
          <h2 class="section-title" id="sobreTitulo">Henrique Elfes <span class="titulo-datas">1958–2026</span></h2>
          <p class="about-text">Foi editor e tradutor da Editora Quadrante por mais de três décadas e deu cursos de filosofia em cerca de vinte instituições. Entre 2024 e 2026 gravou a <strong>Pequena História das Grandes Ideias</strong>, em três módulos: ideias pré-filosóficas, metafísica e antropologia filosófica.</p>
          <p class="about-text">Cada aula tem o vídeo, uma página com o conteúdo ilustrado dos slides e o PDF dos slides que ele usou.</p>
          <a href="sobre.html" class="link-seta">Vida e obra do professor {SETA}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-modules" id="modulos" aria-labelledby="modulosTitulo">
    <div class="container">
      <p class="section-tag center">Conteúdo do curso</p>
      <h2 class="section-title center" id="modulosTitulo">Módulos e aulas</h2>
      <p class="section-desc center">Três módulos, dezessete aulas. Em cada uma: ler a página ilustrada, assistir ao vídeo ou baixar os slides.</p>

{chr(10).join(mods)}
    </div>
  </section>
  </main>

{fim(com_modal=True)}'''
    (PUB / 'curso.html').write_text(html)


# ---------------------------------------------------------------- HISTÓRIA DA FILOSOFIA
def historia():
    desc = ('História da Filosofia: curso dado no Centro de Estudos Universitários do Sumaré (2013–2015) por '
            'Henrique Elfes, com aulas de Marcelo Consentino e Marcus Boeira.')
    ld = curso_ld('História da Filosofia',
                  'Curso de História da Filosofia do Centro de Estudos Universitários do Sumaré (São Paulo), 2013–2015.',
                  'historia-filosofia.html',
                  {'instructor': [{'@type': 'Person', 'name': 'Henrique Elfes', '@id': PESSOA['@id']},
                                  {'@type': 'Person', 'name': CONS},
                                  {'@type': 'Person', 'name': BOEI}],
                   'provider': {'@type': 'Organization', 'name': 'Centro de Estudos Universitários do Sumaré'}})
    mods = []
    for i, (nome, aulas) in enumerate(HF, 1):
        cards = []
        for num, n, tit, sub, vid, prof, nota in aulas:
            prof_html = (f'<p class="lesson-credito lesson-credito-outro">Aula de {prof}</p>' if prof
                         else '')
            nota_html = f'<p class="lesson-nota">{nota}</p>' if nota else ''
            sub_html = f'<p class="lesson-desc">{sub}</p>' if sub else ''
            esquema = (f'<a href="aula.html?curso=historia-filosofia&amp;n={n}" class="lesson-link">{LER} Ver esquemas</a>'
                       if n == 1 else '')
            rot = f'Aula {num}' if num != '·' else 'Aula avulsa'
            cards.append(f'''            <article class="lesson-card">
              <div class="lesson-number" aria-hidden="true">{num.zfill(2) if num.isdigit() else num}</div>
              <div class="lesson-body">
                <h4 class="lesson-title"><span class="sr-only">{rot}: </span>{tit}</h4>
                {sub_html}{prof_html}{nota_html}
                <div class="lesson-links">
                  {link_video(vid, 'Assistir', f'{rot} — {tit}', 'História da Filosofia')}
                  {esquema}
                </div>
              </div>
            </article>''')
        mods.append(f'''      <section class="module module-aberto" id="bloco{i}" aria-labelledby="bloco{i}titulo">
        <div class="module-header module-header-static">
          <div class="module-info">
            <h3 class="module-title" id="bloco{i}titulo">{nome}</h3>
            <span class="module-count">{len(aulas)} {'vídeo' if len(aulas) == 1 else 'vídeos'}</span>
          </div>
        </div>
        <div class="module-content open">
          <div class="lessons-grid">
{chr(10).join(cards)}
          </div>
        </div>
      </section>''')
    html = f'''{head('História da Filosofia | Prof. Henrique Elfes', desc, 'historia-filosofia.html', ld)}
<body>

  {nav('aulas')}

  <main id="conteudo">
  <header class="hero hero-curso" id="hero">
    <div class="container hero-content">
      <img src="imagens/hf-112.webp" alt="Moeda grega com abelha, símbolo do curso" class="hero-logo" width="110" height="112">
      <p class="hero-tag">Curso em vídeo · 2013–2015</p>
      <h1 class="hero-title">História da<br><em>Filosofia</em></h1>
      <p class="hero-subtitle">Curso dado no Centro de Estudos Universitários do Sumaré, em São Paulo, de 2013 a 2015, dos pré-socráticos ao personalismo do século XX.</p>
      <div class="hero-cta">
        <a href="#aulas" class="btn btn-primary">Ver as aulas</a>
        <a href="{PLAYLIST_HF}" target="_blank" rel="noopener" class="btn btn-outline">{YT} Playlist no YouTube</a>
      </div>
      <div class="hero-stats">
        <div class="stat"><span class="stat-number">36</span><span class="stat-label">Aulas</span></div>
        <div class="stat-divider"></div>
        <div class="stat"><span class="stat-number">3</span><span class="stat-label">Professores</span></div>
      </div>
    </div>
  </header>

  <section class="section section-modules" id="aulas" aria-labelledby="aulasTitulo">
    <div class="container">
      <p class="section-tag center">Conteúdo do curso</p>
      <h2 class="section-title center" id="aulasTitulo">Aulas</h2>
      <div class="creditos-curso">
        <p>As aulas são de <strong>Henrique Elfes</strong>, exceto as aulas 4, 5 e 7 (Platão), de <strong>Marcelo Consentino</strong>, e a aula 8 (Ética aristotélica), de <strong>Marcus Boeira</strong>.</p>
        <p>O curso tinha 36 aulas, em três módulos: filosofia antiga; patrística e medieval; moderna e contemporânea. A aula 32, sobre Nietzsche, está dividida em dois vídeos. A lista abaixo segue esses três períodos; a fronteira exata entre os módulos não foi documentada. No fim, uma aula avulsa de 2017.</p>
      </div>

{chr(10).join(mods)}
    </div>
  </section>
  </main>

{fim(com_modal=True)}'''
    (PUB / 'historia-filosofia.html').write_text(html)


# ---------------------------------------------------------------- RELIGIÕES
def religioes():
    desc = ('As Grandes Religiões: cinco aulas de Henrique Elfes (1958–2026), do panteísmo à revolução '
            'monoteísta, ao cristianismo e ao islamismo.')
    ld = curso_ld('As Grandes Religiões',
                  'Cinco aulas de Henrique Elfes sobre as grandes religiões: panteísmo, revolução monoteísta, cristianismo e islamismo.',
                  'religioes.html')
    cards = []
    for num, n, tit, sub, vid in GR:
        cards.append(f'''            <article class="lesson-card">
              <div class="lesson-number" aria-hidden="true">{num.zfill(2)}</div>
              <div class="lesson-body">
                <h4 class="lesson-title"><span class="sr-only">Aula {num}: </span>{tit}</h4>
                <div class="lesson-links">
                  {link_video(vid, 'Assistir', f'Aula {num} — {tit}', 'As Grandes Religiões')}
                </div>
              </div>
            </article>''')
    html = f'''{head('As Grandes Religiões | Prof. Henrique Elfes', desc, 'religioes.html', ld)}
<body>

  {nav('aulas')}

  <main id="conteudo">
  <header class="hero hero-curso" id="hero">
    <div class="container hero-content">
      <p class="hero-tag">Curso em vídeo</p>
      <h1 class="hero-title">As Grandes<br><em>Religiões</em></h1>
      <p class="hero-subtitle">Cinco aulas de Henrique Elfes, do panteísmo à revolução monoteísta, ao cristianismo e ao islamismo.</p>
      <div class="hero-cta">
        <a href="#aulas" class="btn btn-primary">Ver as aulas</a>
        <a href="{PLAYLIST_GR}" target="_blank" rel="noopener" class="btn btn-outline">{YT} Playlist no YouTube</a>
      </div>
    </div>
  </header>

  <section class="section section-modules" id="aulas" aria-labelledby="aulasTitulo">
    <div class="container">
      <p class="section-tag center">Conteúdo do curso</p>
      <h2 class="section-title center" id="aulasTitulo">Aulas</h2>
      <p class="section-desc center">Publicadas no canal do professor em janeiro de 2016. A instituição e a data da gravação não são conhecidas.</p>
      <section class="module module-aberto" aria-label="Aulas do curso">
        <div class="module-content open">
          <div class="lessons-grid">
{chr(10).join(cards)}
          </div>
        </div>
      </section>
    </div>
  </section>
  </main>

{fim(com_modal=True)}'''
    html = html.replace('<h4 class="lesson-title">', '<h3 class="lesson-title">').replace('</h4>', '</h3>')
    (PUB / 'religioes.html').write_text(html)


# ---------------------------------------------------------------- VÍDEOS
def videos():
    desc = ('Videoteca de Henrique Elfes (1958–2026): as aulas da Pequena História das Grandes Ideias, '
            'da História da Filosofia, das Grandes Religiões e as reflexões do canal.')
    itens = []  # (grupo_id, badge, titulo, sub, vid, extras)
    for num, nome, aulas in PHGI:
        m = num.split()[-1]
        for j, (slug, tit, sub, vid, drive) in enumerate(aulas, 1):
            ex = (f'<a href="aulas/{slug}/" class="lesson-link">{LER} Ler a aula</a>'
                  f'<a href="{D.format(drive)}" class="lesson-link" target="_blank" rel="noopener">{PDF} Slides (PDF)</a>')
            itens.append(('phgi', f'M{m} · Aula {j}', tit, sub, vid, ex, 'Pequena História das Grandes Ideias'))
    for nome, aulas in HF:
        for num, n, tit, sub, vid, prof, nota in aulas:
            badge = f'HF · Aula {num}' if num != '·' else 'HF · Avulsa'
            s = f'Aula de {prof}' if prof else (sub if sub else '')
            itens.append(('hf', badge, tit, s, vid, '', 'História da Filosofia'))
    for num, n, tit, sub, vid in GR:
        itens.append(('gr', f'Religiões · Aula {num}', tit, '', vid, '', 'As Grandes Religiões'))
    for vid, tit in REFLEXOES:
        itens.append(('ref', 'Reflexões', tit, '', vid, '', 'Reflexões'))

    cont = {}
    for g, *_ in itens:
        cont[g] = cont.get(g, 0) + 1
    cards = []
    for g, badge, tit, sub, vid, ex, grupo in itens:
        sub_html = f'<p class="video-library-desc">{sub}</p>' if sub else ''
        ex_html = f'<div class="video-extras">{ex}</div>' if ex else ''
        cards.append(f'''        <article class="video-library-card" data-grupo-filtro="{g}">
          <a class="video-thumb" href="https://youtu.be/{vid}" data-video="{vid}" data-titulo="{escape(tit, quote=True)}" data-grupo="{escape(grupo, quote=True)}" target="_blank" rel="noopener" aria-label="Assistir: {escape(tit, quote=True)} ({badge})">
            <img src="https://i.ytimg.com/vi/{vid}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy" decoding="async">
            <span class="video-play">{PLAY40}</span>
            <span class="video-thumb-badge">{badge}</span>
          </a>
          <div class="video-library-body">
            <h3 class="video-library-title">{tit}</h3>
            {sub_html}{ex_html}
          </div>
        </article>''')
    filtros = [('all', 'Todos', len(itens)), ('phgi', 'Pequena História', cont['phgi']),
               ('hf', 'História da Filosofia', cont['hf']), ('gr', 'Grandes Religiões', cont['gr']),
               ('ref', 'Reflexões', cont['ref'])]
    fb = '\n'.join(
        f'        <button type="button" class="filter-btn{" active" if k == "all" else ""}" data-filter="{k}" aria-pressed="{"true" if k == "all" else "false"}">{r} <span class="filter-count">{c}</span></button>'
        for k, r, c in filtros)
    ld = jsonld({'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': 'Vídeos de Henrique Elfes',
                 'url': DOMINIO + '/videos.html', 'inLanguage': 'pt-BR', 'about': {'@id': PESSOA['@id']}})
    html = f'''{head('Vídeos | Prof. Henrique Elfes', desc, 'videos.html', ld)}
<body>

  {nav('videos', rolado=True)}

  <main id="conteudo">
  <header class="page-header">
    <div class="container">
      <p class="section-tag">Videoteca</p>
      <h1 class="section-title">Vídeos</h1>
      <p class="section-desc">As aulas gravadas pelo professor e as reflexões do canal no YouTube. Clique num vídeo para assistir aqui mesmo; nas aulas da Pequena História há também a página ilustrada e os slides.</p>
      <div class="video-filters" role="group" aria-label="Filtrar por curso">
{fb}
      </div>
    </div>
  </header>

  <section class="section section-videoteca" aria-labelledby="listaTitulo">
    <div class="container">
      <h2 class="sr-only" id="listaTitulo">Lista de vídeos</h2>
      <p class="sr-only" id="videoStatus" aria-live="polite"></p>
      <div class="video-library-grid" id="videoGrid">
{chr(10).join(cards)}
      </div>
      <p class="videoteca-nota">Playlists no YouTube: <a href="{PLAYLIST_PHGI}" target="_blank" rel="noopener">Pequena História</a> · <a href="{PLAYLIST_HF}" target="_blank" rel="noopener">História da Filosofia</a> · <a href="{PLAYLIST_GR}" target="_blank" rel="noopener">Grandes Religiões</a> · <a href="{PLAYLIST_REF}" target="_blank" rel="noopener">Reflexões</a> · <a href="{CANAL}" target="_blank" rel="noopener">canal completo</a>.</p>
    </div>
  </section>
  </main>

{fim(com_modal=True)}'''
    (PUB / 'videos.html').write_text(html)


index(); curso(); historia(); religioes(); videos()
print('ok')
