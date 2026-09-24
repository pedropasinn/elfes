"""Troca só menu, rodapé e metadados de acervo.html e contribuir.html."""
import re, sys
from pathlib import Path
from comum import meta, nav, RODAPE, ICONES, FONTES, jsonld, DOMINIO, PESSOA
PUB = Path(sys.argv[1])
CFG = {
  'acervo.html': ('acervo', 'Linha do tempo e catálogo da produção intelectual, editorial, tradutória e docente do Prof. Henrique Elfes (1958–2026), com fontes e grau de confiança.', 'Acervo | Prof. Henrique Elfes', 'Acervo de Henrique Elfes (1958–2026)'),
  'contribuir.html': ('contribuir', 'Tem gravações, apostilas, anotações, fotos ou textos do Prof. Henrique Elfes (1958–2026)? Envie para o acervo e ajude a preservar a obra dele.', 'Enviar materiais | Prof. Henrique Elfes', 'Enviar materiais para o acervo de Henrique Elfes'),
}
for f,(ativo,desc,tit,ogt) in CFG.items():
    p = PUB/f; s = p.read_text()
    s = re.sub(r'  <meta name="description"[^>]*>\n', '', s)
    s = re.sub(r'<link rel="preconnect".*?rel="stylesheet">', FONTES, s, count=1, flags=re.S)
    s = re.sub(r'  <link rel="icon" type="image/x-icon".*?apple-touch-icon.png">', '  ' + ICONES, s, count=1, flags=re.S)
    if 'og:title' not in s:
        s = s.replace('</title>\n', '</title>\n  ' + meta(tit, desc, f, ogt) + '\n', 1)
    s = re.sub(r'(<a class="skip-link".*?</a>\n\n  )?  <!-- NAVBAR -->\n  <nav class="navbar.*?</nav>', '  <!-- NAVBAR -->\n  ' + nav(ativo, rolado=True), s, count=1, flags=re.S)
    s = re.sub(r'<footer class="footer">.*?</footer>', RODAPE, s, count=1, flags=re.S)
    if f == 'acervo.html' and '<main' not in s:
        s = s.replace('  <!-- LINHA DO TEMPO -->', '  <main id="conteudo">\n  <!-- LINHA DO TEMPO -->', 1)
        s = s.replace('  ' + RODAPE, '  </main>\n\n  ' + RODAPE, 1)
    if f == 'contribuir.html':
        s = s.replace('<header class="page-header">', '<main id="conteudo">\n  <header class="page-header">', 1) if 'id="conteudo"' not in s else s
        s = s.replace('<main class="ct-main">', '<div class="ct-main">', 1).replace('  </main>\n', '  </div>\n', 1)
        if s.count('<main') == 1 and '</main>' not in s:
            s = s.replace('  ' + RODAPE, '  </main>\n\n  ' + RODAPE, 1)
    p.write_text(s); print(f, 'ok', s.count('<main'), s.count('</main>'))
