"""Otimiza as imagens das páginas de aula (public/aulas/<aula>/).

Uso: python3 tools/otimizar_imagens.py public/aulas/<aula> [...]

Para cada imagem .jpg/.png citada no index.html (em <img src> ou background-image):
  - gera <nome>-800.webp e, se a original for mais larga, <nome>-1600.webp (qualidade 80);
  - reescreve o <img> com src 800, srcset 800/1600, sizes, width/height e data-full (1600);
  - troca o background-image pela versão 1600.
Depois apaga as .jpg/.png da pasta images/ (as citadas já convertidas e as que não eram usadas).
Idempotente: uma aula já convertida não tem mais .jpg citadas e é pulada.
"""
import re
import sys
from pathlib import Path

from PIL import Image

QUALIDADE = 80
RE_IMG = re.compile(r'<img\b[^>]*>', re.I)
RE_SRC = re.compile(r'\bsrc="(images/[^"]+\.(?:jpe?g|png))"', re.I)
RE_BG = re.compile(r"url\((['\"]?)(images/[^'\")]+\.(?:jpe?g|png))\1\)", re.I)


def converter(pasta: Path, rel: str) -> dict:
    orig = pasta / rel
    base = orig.with_suffix('')
    im = Image.open(orig)
    transparente = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if transparente else 'RGB')
    w, h = im.size
    saida = {}
    for alvo in (800, 1600):
        if alvo == 1600 and w <= 800:
            break
        largura = min(alvo, w)
        altura = round(h * largura / w)
        destino = Path(f'{base}-{alvo}.webp')
        im.resize((largura, altura), Image.LANCZOS).save(destino, 'WEBP', quality=QUALIDADE, method=6)
        saida[alvo] = (destino.name, largura, altura)
    return saida


def processar(pasta: Path) -> None:
    html_path = pasta / 'index.html'
    html = html_path.read_text(encoding='utf-8')
    citadas = sorted(set(RE_SRC.findall(html)) | {m[1] for m in RE_BG.findall(html)})
    if not citadas:
        print(f'{pasta.name}: nada a converter')
        return
    versoes = {}
    for rel in citadas:
        if not (pasta / rel).exists():
            print(f'  AVISO: {rel} citada mas inexistente')
            continue
        versoes[rel] = converter(pasta, rel)

    def trocar_img(m):
        tag = m.group(0)
        s = RE_SRC.search(tag)
        if not s or s.group(1) not in versoes:
            return tag
        v = versoes[s.group(1)]
        nome800, w, h = v[800]
        tag = tag.replace(s.group(0), f'src="images/{nome800}"')
        extras = f' width="{w}" height="{h}" decoding="async"'
        if 1600 in v:
            extras += (f' srcset="images/{nome800} 800w, images/{v[1600][0]} 1600w"'
                       f' sizes="(max-width: 900px) 100vw, 900px" data-full="images/{v[1600][0]}"')
        tag = re.sub(r'\s(width|height|srcset|sizes|data-full|decoding)="[^"]*"', '', tag)
        return tag[:-1].rstrip('/').rstrip() + extras + '>'

    html = RE_IMG.sub(trocar_img, html)

    def trocar_bg(m):
        rel = m.group(2)
        if rel not in versoes:
            return m.group(0)
        v = versoes[rel]
        nome = v.get(1600, v[800])[0]
        return f"url({m.group(1)}images/{nome}{m.group(1)})"

    html = RE_BG.sub(trocar_bg, html)
    html_path.write_text(html, encoding='utf-8')

    antes = sum(f.stat().st_size for f in (pasta / 'images').glob('*') if f.suffix.lower() in ('.jpg', '.jpeg', '.png'))
    for f in (pasta / 'images').glob('*'):
        if f.suffix.lower() in ('.jpg', '.jpeg', '.png'):
            f.unlink()
    depois = sum(f.stat().st_size for f in (pasta / 'images').glob('*.webp'))
    print(f'{pasta.name}: {len(versoes)} imagens; {antes/1e6:.1f} MB → {depois/1e6:.1f} MB')


if __name__ == '__main__':
    for arg in sys.argv[1:]:
        processar(Path(arg))
