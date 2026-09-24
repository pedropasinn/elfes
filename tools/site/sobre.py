"""Gera public/sobre.html a partir do anexo H e do inventário-mestre (só confiança A/B)."""
import csv
import sys
from html import escape
from pathlib import Path

from comum import CANAL, DOMINIO, PESSOA, head, jsonld, nav, fim

PUB = Path(sys.argv[1])
CSV = Path(sys.argv[2])
ROWS = {r['ID']: r for r in csv.DictReader(CSV.open())}


def url(i):
    u = ROWS[i]['URL'].split(';')[0].strip().split(' ')[0]
    assert u.startswith('http'), (i, u)
    return u


# ---- notas da biografia (numeradas na ordem de uso)
NOTAS = []


def n(texto, link):
    NOTAS.append((texto, link))
    k = len(NOTAS)
    return f'<sup class="nota-ref"><a href="#nota{k}" id="ref{k}" aria-label="Nota {k}">{k}</a></sup>'


bio = []
bio.append(f'''<p>Henrique Elfes nasceu em 1958.{n('Martim Vasques da Cunha, “Elogio do Jeitinho”, nota necrológica (22/09/2026), que dá as datas 1958–2026; a lista do IFE de 2008 lhe dá 50 anos. O ano é confirmado por duas fontes secundárias.', url('HOM-002'))} Estudou no Colégio Marista de Curitiba, onde, na adolescência, frequentou com José Monir Nasser os estudos conduzidos pelo Irmão Virgílio Balestro.{n('Entrevista de José Monir Nasser à ACIL (2012).', url('DOC-017'))} Formou-se em Letras pela PUC-PR;{n('IFE, “Quem faz o IFE” (2008), no Internet Archive.', url('DOC-001'))} em notas biográficas que ele mesmo forneceu, declarava também a graduação em Engenharia Agronômica pela UFPR.{n('Minibiografia da Faculdade Mar Atlântico.', url('DOC-010'))}</p>''')
bio.append(f'''<p>Sua vida profissional esteve ligada à Editora Quadrante, em São Paulo, onde trabalhou como editor e tradutor (segundo ele próprio, desde 1980{n('Participação no Congresso de Literatura Católica (2018), vídeo.', url('VID-149'))}) por mais de três décadas.{n('Nota de falecimento da Editora Quadrante (setembro de 2026).', url('HOM-011'))} A intervenção datada mais antiga é a tradução de <i>Jesus Cristo</i>, de Karl Adam, em 1986. Traduziu autores como Viktor Frankl, cuja <i>Sede de sentido</i> (1989) publicou com introdução, tradução e notas, Georges Chevrot, G. K. Chesterton, Michel Zink, Bártolo Longo e Tomás Melendo. Parte importante do trabalho foi menos visível: revisou traduções alheias, como a de <i>Mero cristianismo</i>, de C. S. Lewis, para a qual escreveu prefácio e notas (1997), selecionou textos e escreveu estudos, como os dois que acompanham <i>A última ao cadafalso</i>, de Gertrud von Le Fort. Ao todo, 21 livros da Quadrante trazem intervenção sua documentada, de 1986 a 2021 (<a href="#livros">ver a lista</a>).</p>''')
bio.append(f'''<p>Em 2007 integrou o grupo fundador do Instituto de Formação e Educação (IFE),{n('IFE, “História e objetivos do IFE” (2008), no Internet Archive.', url('DOC-003'))} do qual foi depois Coordenador-Geral.{n('IFE, “Quem somos”.', url('DOC-004'))} Em 2008 foi cofundador e editor-chefe da revista <i>Dicta &amp; Contradicta</i>, publicada pelo IFE e, a partir de 2011, com a Civilização Brasileira, até 2013.{n('<i>Dicta &amp; Contradicta</i>, editorial do nº 3.', url('EDI-014'))} Na revista publicou quatro ensaios, entre eles “Elogio do jeitinho” (2009) e “Especulações sobre alegoria e símbolo” (2011), e cinco traduções (<a href="#dicta">ver a lista</a>).</p>''')
bio.append(f'''<p>A atividade docente documentada começa em 2002.{n('Opus Dei, “Pode um jovem ser santo?” (2002), que registra a conferência.', url('PAL-001'))} No Centro de Estudos Universitários do Sumaré deu, entre 2013 e 2015, um curso de História da Filosofia em 36 aulas, gravado e publicado no YouTube.{n('Sumaré, página do curso de História da Filosofia (2013), no Internet Archive.', url('CUR-003'))} Mais tarde ensinou no Centro Cultural do Castelo, em Campinas,{n('Centro Cultural do Castelo, apresentação do curso “Cristo e eu” (2023).', url('AUT-029'))} na Academia Atlântico,{n('Academia Atlântico (2021), no Internet Archive.', url('CUR-020'))} na Faculdade Mar Atlântico, onde coordenou uma pós-graduação em Antropologia Filosófica,{n('Faculdade Mar Atlântico, pós-graduação em Antropologia Filosófica (2024), no Internet Archive.', url('CUR-026'))} no Instituto Methodos{n('Instituto Methodos, página do professor.', url('DOC-012'))} e em outras instituições. Escreveu ensaios no Medium entre 2018 e 2020 (<a href="#medium">ver a lista</a>). Nos últimos anos gravou a série <a href="curso.html">Pequena História das Grandes Ideias</a> (2024–2026) e lançou o curso <i>Travessia – reflexões a partir da arte</i> (2025).{n('Site do curso Travessia.', url('CUR-034'))}</p>''')
bio.append(f'''<p>Morreu em 21 de setembro de 2026, às 15h20.{n('Martim Vasques da Cunha, nota necrológica (22/09/2026).', url('HOM-002'))} Segundo o comunicado da família, “faleceu serenamente e recebeu os últimos sacramentos”.{n('Comunicado da família na conta @henrique.elfes (21/09/2026).', url('HOM-001'))}</p>''')

notas_html = '\n'.join(
    f'          <li id="nota{k}">{t} <a href="{escape(l, quote=True)}" target="_blank" rel="noopener">Fonte</a> <a href="#ref{k}" class="nota-volta" aria-label="Voltar ao texto">↩</a></li>'
    for k, (t, l) in enumerate(NOTAS, 1))

# ---- in memoriam
HOMENAGENS = [
    ('Família (conta @henrique.elfes)', 'Comunicado de falecimento', '21/09/2026', 'https://www.instagram.com/p/Ddj8IusBBE3/'),
    ('Editora Quadrante', 'Nota de falecimento', 'setembro de 2026', 'https://www.facebook.com/editoraquadrante/posts/soubemos-hoje-com-imensa-tristeza-no-cora%C3%A7%C3%A3o-do-falecimento-do-professor-henriqu/1563145299190702/'),
    ('Faculdade Mar Atlântico e Academia Atlântico', 'Comunicado', '21/09/2026', 'https://www.instagram.com/p/DdkIF89pd9A/'),
    ('COR Academia', 'Nota de pesar', '21/09/2026', 'https://www.instagram.com/p/DdkOfozCWqc/'),
    ('Brasil Paralelo', 'Nota de falecimento', '21/09/2026', 'https://www.instagram.com/brasilparalelo/p/Ddk1EenjX4E/'),
    ('Martim Vasques da Cunha', '“Elogio do Jeitinho”: nota necrológica e republicação do ensaio', '22/09/2026', 'https://martimvasques.substack.com/p/elogio-do-jeitinho'),
    ('Victor Sales Pinheiro', 'Nota', '21/09/2026', 'https://www.instagram.com/p/DdkT_NeNbEG/'),
    ('Libencio Pinheiro', 'Nota', '21/09/2026', 'https://www.instagram.com/p/Ddj8_olJtco/'),
    ('Instituto Hugo de São Vítor', 'Publicação integral da palestra “Como assim ‘mero’ cristianismo?”', '22/09/2026', 'https://www.youtube.com/watch?v=tl984Tr4DFA'),
]
hom_html = '\n'.join(
    f'            <tr><td>{q}</td><td><a href="{escape(l, quote=True)}" target="_blank" rel="noopener">{o}</a></td><td class="nowrap">{d}</td></tr>'
    for q, o, d, l in HOMENAGENS)

# ---- livros (anexo H, 3a; só A/B)
LIVROS = [
    ('1986', 'Karl Adam', 'Jesus Cristo', 'Quadrante', 'Tradução', 'TRA-001'),
    ('1986 ou 1989*', 'G. K. Chesterton', 'Os paradoxos do cristianismo', 'Quadrante', 'Tradução', 'TRA-004'),
    ('c. 1987*', 'Georges Chevrot', 'As pequenas virtudes do lar', 'Quadrante', 'Tradução', 'TRA-002'),
    ('1989', 'Viktor E. Frankl', 'Sede de sentido', 'Quadrante', 'Introdução, tradução e notas', 'TRA-003'),
    ('1990', 'Romano Guardini', 'As idades da vida', 'Quadrante', 'Revisão (tradução de João Câmara Neiva)', 'EDI-001'),
    ('1992', 'Georges Chevrot', 'O Evangelho no lar', 'Quadrante', 'Revisão e adaptação (tradução de R. V. da Silva Martins)', 'EDI-002'),
    ('1992', 'Leo J. Trese', 'A sabedoria do cristão', 'Quadrante', 'Revisão (tradução de R. V. da Silva Martins)', 'EDI-003'),
    ('1992', 'John D. Nugent', 'Nervos, preocupações e depressão', 'Quadrante', 'Tradução', 'TRA-005'),
    ('1993', 'Felix Arrarás', 'João Crisóstomo: vida e martírio', 'Quadrante', 'Tradução, adaptação e notas', 'TRA-006'),
    ('1994', 'André-Mutien Léonard', 'Cristo e o nosso corpo', 'Quadrante', 'Tradução', 'TRA-007'),
    ('1997', 'C. S. Lewis', 'Mero cristianismo', 'Quadrante', 'Revisão da tradução, prefácio e notas', 'EDI-004'),
    ('1997', 'Santo Agostinho (apres. Rafael Ruiz)', 'Onde está o meu Deus? Entrevista com Santo Agostinho', 'Quadrante', '<span class="co">Cotradução</span> e seleção com Rafael Ruiz (função exata a conferir)', 'TRA-014'),
    ('1998', 'Gertrud von Le Fort', 'A última ao cadafalso', 'Quadrante', 'Dois estudos', 'EDI-005'),
    ('1999', 'Antonio Orozco Delclós', 'Os três sóis', 'Quadrante', '<span class="co">Cotradução</span> com Emérico da Gama', 'TRA-008'),
    ('2001', 'Michel Zink', 'O jogral de Nossa Senhora: contos cristãos da Idade Média', 'Quadrante', 'Tradução e prefácio', 'TRA-009'),
    ('2002', 'Georges Chevrot', 'A vitória da Páscoa', 'Quadrante', 'Tradução', 'TRA-010'),
    ('2003', 'Bártolo Longo', 'O Rosário de Nossa Senhora', 'Quadrante', 'Tradução', 'TRA-011'),
    ('2005', 'Pablo Blanco Sarto', 'Joseph Ratzinger: uma biografia', 'Quadrante', 'Seleção de textos (tradução de Emérico da Gama)', 'EDI-006'),
    ('2005', 'O. Henry e outros', 'Contos de Natal', 'Quadrante', 'Tradução do conto “O presente dos Magos”', 'TRA-015'),
    ('2006', 'Tomás Melendo', 'O que significa amar?', 'Quadrante', 'Tradução', 'TRA-012'),
    ('2020', 'G. K. Chesterton (trad. Elton Mesquita)', 'A esfera e a cruz', 'Sociedade Chesterton Brasil', 'Prefácio, comentários e posfácio', 'EDI-008'),
    ('2020', 'Alípio Maia e Castro', 'Violência e paz interior: a força da mansidão', 'A Outra Via', 'Prefácio', 'EDI-009'),
    ('2020/2021', 'Dietrich e Alice von Hildebrand', 'A arte de viver: a família na Igreja e na Trindade', 'Quadrante', '<span class="co">Cotradução</span> com Artur Padovan', 'TRA-016'),
]
liv_html = '\n'.join(
    f'            <tr><td class="nowrap">{a}</td><td>{au}, <a href="{escape(url(i), quote=True)}" target="_blank" rel="noopener"><i>{t}</i></a></td><td>{e}</td><td>{p}</td></tr>'
    for a, au, t, e, p, i in LIVROS)

DICTA = [
    ('1', '2008', '“Filosofia numa hora dessas?”', 'Ensaio (excerto online)', 'http://www.dicta.com.br/edicoes/edicao-1/filosofia-numa-hora-dessas/'),
    ('1', '2008', 'Samuel Johnson, “O primeiro discurso”', 'Tradução', 'http://www.dicta.com.br/edicoes/edicao-1/o-primeiro-discurso/'),
    ('2', '2008', 'Hermann Harry Schmitz, “Meu inimigo mortal”', 'Tradução do alemão, com notas', 'http://www.dicta.com.br/edicoes/edicao-2/meu-inimigo-mortal/'),
    ('3', '2009', '“Elogio do jeitinho”', 'Ensaio', 'http://www.dicta.com.br/edicao-3/elogio-do-jeitinho/'),
    ('3', '2009', 'Stephen Vincent Benét, “A história do tamanduá”', 'Tradução', 'http://www.dicta.com.br/edicao-3/a-historia-do-tamandua/'),
    ('3', '2009', 'Gregorio Marañón, “Ressentimento e delação”', 'Tradução', 'http://www.dicta.com.br/edicao-3/ressentimento-e-delacao/'),
    ('3', '2009', 'Saki, “Os brinquedos da paz”', 'Tradução', 'http://www.dicta.com.br/edicao-3/os-brinquedos-da-paz/'),
    ('5', '2010', '“A volta de Dom Quixote (com perfil de Sancho Pança): G. K. Chesterton”', 'Ensaio (excerto online)', 'http://www.dicta.com.br/no-5/a-volta-de-dom-quixote/'),
    ('8', '2011', '“Especulações sobre alegoria e símbolo”', 'Ensaio (índice do número)', 'http://www.dicta.com.br/dictacontradicta-8-indice/'),
]
dicta_html = '\n'.join(
    f'            <tr><td>{num}</td><td>{a}</td><td><a href="{l}" target="_blank" rel="noopener">{t}</a></td><td>{tp}</td></tr>'
    for num, a, t, tp, l in DICTA)

WB = 'https://web.archive.org/web/2021/'
MEDIUM = [
    ('20/04/2018', '“Dizem-me…”', 'https://helfes58.medium.com/dizem-me-8a1f18ea89c1', True),
    ('30/04/2018', '“É significativo…”', 'https://helfes58.medium.com/%C3%A9-significativo-335cc675d057', False),
    ('05/05/2018', '“Ordem da natureza e ordem da graça”', 'https://helfes58.medium.com/ordem-da-natureza-e-ordem-da-gra%C3%A7a-4aba33ac3493', True),
    ('11/05/2018', '“Objetividade e subjetividade, ou Um reacionário na fila do Rio Pequeno (cont.)”', 'https://helfes58.medium.com/objetividade-e-subjetividade-ou-69cefa2ec178', True),
    ('18/05/2018', '“Ideologia e queijo suíço”', 'https://helfes58.medium.com/ideologia-e-queijo-su%C3%AD%C3%A7o-616a77b8f5dd', False),
    ('27/05/2018', '“A melancolia no jardim da vida”', 'https://helfes58.medium.com/a-melancolia-no-jardim-da-vida-49c776b5fbe9', False),
    ('05/06/2018', '“Resposta ao meu estimado Ícaro de Carvalho”', 'https://helfes58.medium.com/resposta-ao-meu-estimado-%C3%ADcaro-de-carvalho-58b0078d539e', False),
    ('11/06/2018', '“O medo da liberdade”', 'https://helfes58.medium.com/o-medo-da-liberdade-e285882e8f2f', False),
    ('23/06/2018', '“O medo da liberdade II”', 'https://helfes58.medium.com/o-medo-da-liberdade-ii-662490c3f413', False),
    ('03/05/2020', '“Em busca de sentido”', 'https://helfes58.medium.com/em-busca-de-sentido-ad6343255d8c', False),
    ('11/01/2021', '“Alegoria e símbolo na literatura ocidental” (versão revista de “Especulações sobre alegoria e símbolo”)', 'https://helfes58.medium.com/alegoria-e-s%C3%ADmbolo-na-literatura-ocidental-221bb4633cbb', False),
    ('30/06/2020', '“A volta de D. Quixote” (2ª edição revista)', 'https://helfes58.medium.com/a-volta-de-d-quixote-75fc42c2fac2', False),
]


def med(d, t, l, arq):
    if arq:
        return (f'            <li><span class="data">{d}</span> <a href="{WB}{l}" target="_blank" rel="noopener">{t}</a> '
                f'<span class="obs">(hoje só no Internet Archive)</span></li>')
    return f'            <li><span class="data">{d}</span> <a href="{l}" target="_blank" rel="noopener">{t}</a></li>'


medium_html = '\n'.join(med(*x) for x in MEDIUM)

OUTROS = [
    ('c. 2002–2003', 'Josef Pieper, “Viver do silêncio”', '<i>Videtur</i> nº 18', 'Tradução', 'http://www.hottopos.com/videtur18/pieper.htm'),
    ('1989', 'Introdução a <i>Sede de sentido</i>, de Viktor Frankl', 'amostra oficial da Quadrante', 'Autor', 'https://pdf.quadrante.com.br/11132/sede-de-sentido-1o-capitulo.pdf'),
    ('2007', '“Construir e conservar a identidade cristã” (palestra no CEU)', 'site da Quadrante, no Internet Archive', 'Autor', 'https://web.archive.org/web/20071211095456/http://www.quadrante.com.br/Pages/especiais020507.asp?id=316&categoria=Sociedade'),
    ('2013', '“Analogia”, programa <i>Estado da Arte</i>, de Marcelo Consentino', 'oestadodaarte.com.br', 'Convidado', 'https://oestadodaarte.com.br/analogia/'),
    ('2018', '“Como assim ‘mero’ cristianismo?” (texto da palestra no Congresso de Literatura Católica)', 'literaturacatolica.com.br', 'Autor', 'https://literaturacatolica.com.br/2018/12/06/como-assim-mero-cristianismo-2/'),
    ('2019', '“O martírio das carmelitas de Compiègne” (um dos estudos de <i>A última ao cadafalso</i>)', 'padrepauloricardo.org', 'Autor', 'https://padrepauloricardo.org/blog/o-martirio-das-carmelitas-de-compiegne'),
    ('2023', 'Apresentação do curso “Cristo e eu”', 'Centro Cultural do Castelo', 'Autor', 'https://centrocastelo.org.br/novo-curso-do-henrique-elfes/'),
    ('2026', 'Ementa e bibliografia de “Os Arquitetos da recristianização”', 'Centro Cultural do Castelo', 'Autor', 'https://centrocastelo.org.br/um-novo-curso-do-prof-henrique-elfes-em-2026/'),
    ('2026', '“Por que a inteligência virou defeito no Brasil?”, <i>Conversa Paralela</i> (19/05/2026), a última entrevista pública localizada', 'Brasil Paralelo, YouTube', 'Entrevistado', 'https://www.youtube.com/watch?v=f8nqjgXhBl0'),
]
outros_html = '\n'.join(
    f'            <tr><td class="nowrap">{a}</td><td><a href="{escape(l, quote=True)}" target="_blank" rel="noopener">{t}</a></td><td>{o}</td><td>{p}</td></tr>'
    for a, t, o, p, l in OUTROS)

REPUB = [
    ('“Elogio do jeitinho”, no IFE (2014)', 'http://ife.org.br/elogio-jeitinho-henrique-elfes/'),
    ('“Elogio do jeitinho”, no <i>Presto</i>, de Martim Vasques da Cunha (2026)', 'https://martimvasques.substack.com/p/elogio-do-jeitinho'),
    ('Gregorio Marañón, “Ressentimento e delação”, no IFE (2014)', 'http://ife.org.br/ressentimento-e-delacao-gregorio-maranon/'),
    ('G. K. Chesterton, “Uma idéia simples”, na Sociedade Chesterton Brasil (2014)', 'https://sociedadechestertonbrasil.org/uma-ideia-simples/'),
    ('“A volta de D. Quixote”, na Sociedade Chesterton Brasil (2021)', 'https://sociedadechestertonbrasil.org/a-volta-de-d-quixote/'),
    ('Tomás Melendo, “Querer o bem para o outro”, no blog da Quadrante', 'https://blog.quadrante.com.br/querer-o-bem-para-o-outro-por-tomas-melendo-granados/'),
]
repub_html = '\n'.join(f'            <li><a href="{l}" target="_blank" rel="noopener">{t}</a></li>' for t, l in REPUB)

desc = ('Vida e obra de Henrique Elfes (1958–2026): biografia, in memoriam, livros que traduziu e editou, '
        'ensaios e textos online, com as fontes.')
pessoa = dict(PESSOA)
pessoa['@context'] = 'https://schema.org'
pessoa['alumniOf'] = {'@type': 'CollegeOrUniversity', 'name': 'Pontifícia Universidade Católica do Paraná'}
pessoa['description'] = ('Editor e tradutor da Editora Quadrante, cofundador e editor-chefe da revista Dicta & Contradicta '
                         'e professor de filosofia.')
extra = ('<link rel="preload" as="image" href="imagens/henrique-480.webp" type="image/webp">\n  '
         + jsonld(pessoa))

html = f'''{head('Sobre Henrique Elfes (1958–2026) | Vida, obra e homenagens', desc, 'sobre.html', extra, og_titulo='Henrique Elfes (1958–2026): vida e obra')}
<body class="pagina-sobre">

  {nav('sobre', rolado=True)}

  <main id="conteudo">
  <header class="sobre-hero">
    <div class="container sobre-hero-grid">
      <img src="imagens/henrique-480.webp" alt="Retrato de Henrique Elfes" width="480" height="480" class="sobre-retrato" fetchpriority="high" decoding="async">
      <div>
        <p class="section-tag">Sobre o professor</p>
        <h1 class="section-title">Henrique Elfes <span class="titulo-datas">1958–2026</span></h1>
        <p class="sobre-lead">Editor, tradutor, ensaísta e professor de filosofia.</p>
        <nav class="sobre-indice" aria-label="Nesta página">
          <a href="#vida">Vida e obra</a>
          <a href="#memoriam">In memoriam</a>
          <a href="#livros">Livros</a>
          <a href="#textos">Textos</a>
          <a href="#este-site">Sobre este site</a>
        </nav>
      </div>
    </div>
  </header>

  <div class="container sobre-corpo">

    <section id="vida" class="sobre-secao" aria-labelledby="vidaTitulo">
      <h2 class="sobre-h2" id="vidaTitulo">Vida e obra</h2>
      <div class="prosa">
        {chr(10).join('        ' + p for p in bio).strip()}
      </div>
      <details class="notas">
        <summary>Fontes da biografia ({len(NOTAS)})</summary>
        <ol>
{notas_html}
        </ol>
      </details>
    </section>

    <section id="memoriam" class="sobre-secao" aria-labelledby="memoriamTitulo">
      <h2 class="sobre-h2" id="memoriamTitulo">In memoriam</h2>
      <div class="prosa">
        <p>Henrique Elfes morreu em 21 de setembro de 2026. Este site reúne as aulas que ele gravou e o levantamento público da sua obra como tradutor, editor, ensaísta e professor. Se você guarda gravações, apostilas ou textos dele, <a href="contribuir.html">envie para o acervo</a>.</p>
        <p>Notas e homenagens publicadas depois da morte:</p>
      </div>
      <div class="tabela-rolagem" tabindex="0" role="region" aria-label="Notas de falecimento e homenagens">
        <table class="tabela">
          <thead><tr><th scope="col">Quem</th><th scope="col">O quê</th><th scope="col">Data</th></tr></thead>
          <tbody>
{hom_html}
          </tbody>
        </table>
      </div>
    </section>

    <section id="livros" class="sobre-secao" aria-labelledby="livrosTitulo">
      <h2 class="sobre-h2" id="livrosTitulo">Livros que traduziu, revisou ou editou</h2>
      <div class="prosa">
        <p>Livros com intervenção documentada dele, pela data da primeira edição localizada: 21 da Editora Quadrante e 2 de outras editoras. O título leva à fonte (catálogo de biblioteca, amostra da editora ou página arquivada). As cotraduções estão marcadas.</p>
      </div>
      <div class="tabela-rolagem" tabindex="0" role="region" aria-label="Livros">
        <table class="tabela">
          <thead><tr><th scope="col">Ano</th><th scope="col">Autor e título</th><th scope="col">Editora</th><th scope="col">Papel</th></tr></thead>
          <tbody>
{liv_html}
          </tbody>
        </table>
      </div>
      <p class="tabela-nota">* O ano da 1ª edição de <i>Os paradoxos do cristianismo</i> aparece como 1986 ou 1989 nas fontes; a 1ª edição de <i>As pequenas virtudes do lar</i> é de c. 1987 (a 4ª é de 1990). Os créditos das reedições de 2016 a 2026 não foram conferidos um a um. Atribuições sem confirmação ficaram fora desta lista; estão no <a href="acervo.html">acervo</a>, marcadas com confiança C.</p>
    </section>

    <section id="textos" class="sobre-secao" aria-labelledby="textosTitulo">
      <h2 class="sobre-h2" id="textosTitulo">Textos</h2>

      <h3 class="sobre-h3" id="dicta">Na <i>Dicta &amp; Contradicta</i></h3>
      <div class="prosa"><p>Revista do IFE (a partir do nº 7, com a Civilização Brasileira), da qual foi cofundador e editor-chefe desde o nº 1. Foi também coorganizador do nº 8.</p></div>
      <div class="tabela-rolagem" tabindex="0" role="region" aria-label="Textos na Dicta &amp; Contradicta">
        <table class="tabela">
          <thead><tr><th scope="col">Nº</th><th scope="col">Ano</th><th scope="col">Texto</th><th scope="col">Tipo</th></tr></thead>
          <tbody>
{dicta_html}
          </tbody>
        </table>
      </div>

      <h3 class="sobre-h3" id="medium">Ensaios no Medium</h3>
      <div class="prosa"><p>Publicados no perfil <a href="https://helfes58.medium.com/" target="_blank" rel="noopener">helfes58</a> entre 2018 e 2021, incluindo duas versões revistas de ensaios da <i>Dicta</i>.</p></div>
      <ul class="lista-textos">
{medium_html}
      </ul>

      <h3 class="sobre-h3" id="outros">Outros textos, palestras e entrevistas</h3>
      <div class="tabela-rolagem" tabindex="0" role="region" aria-label="Outros textos">
        <table class="tabela">
          <thead><tr><th scope="col">Ano</th><th scope="col">Texto</th><th scope="col">Onde</th><th scope="col">Papel</th></tr></thead>
          <tbody>
{outros_html}
          </tbody>
        </table>
      </div>

      <h3 class="sobre-h3" id="republicacoes">Republicações</h3>
      <ul class="lista-textos">
{repub_html}
      </ul>
    </section>

    <section id="este-site" class="sobre-secao" aria-labelledby="siteTitulo">
      <h2 class="sobre-h2" id="siteTitulo">Sobre este site</h2>
      <div class="prosa">
        <p>O site foi criado para abrigar o curso <a href="curso.html">Pequena História das Grandes Ideias</a>. Depois da morte do professor, passou a ser mantido em memória dele: reúne as aulas que gravou, os slides que usou e o <a href="acervo.html">acervo</a>, uma linha do tempo com o catálogo público da sua obra.</p>
        <p>Cada registro do acervo traz a fonte e um grau de confiança: A (confirmado em fonte primária ou institucional), B (sustentado por várias fontes) e C (pista ainda não confirmada). Nesta página só entram registros A e B. O ano de nascimento, 1958, vem de duas fontes secundárias e será conferido com a família.</p>
        <p>Muito do que ele ensinou nunca foi publicado. Se você guarda gravações, apostilas, anotações, fotos ou textos, ou se encontrou um erro aqui, <a href="contribuir.html">escreva para o acervo</a>. As aulas também estão no <a href="{CANAL}" target="_blank" rel="noopener">canal do professor no YouTube</a>.</p>
      </div>
    </section>
  </div>
  </main>

{fim()}'''
(PUB / 'sobre.html').write_text(html)
print('ok sobre', len(NOTAS), 'notas')
