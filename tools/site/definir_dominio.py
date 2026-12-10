"""Atualiza as URLs de publicação do memorial antes da troca de domínio."""
import argparse
import re
from pathlib import Path

from comum import DOMINIO

raiz = Path(__file__).resolve().parents[2]
public = raiz / "public"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("origem", help="origem HTTPS do domínio definitivo")
origem = parser.parse_args().origem.rstrip("/")
rotulo = r"[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?"
if not re.fullmatch(rf"https://{rotulo}(?:\.{rotulo})+", origem):
    parser.error("informe https:// seguido apenas do domínio em letras minúsculas")

arquivos = [
    *public.rglob("*.html"),
    public / "sitemap.xml",
    public / "robots.txt",
    public / "js/diagramas-renderer.js",
    raiz / "tools/site/comum.py",
]
for arquivo in arquivos:
    dados = arquivo.read_bytes()
    atualizados = dados.replace(DOMINIO.encode(), origem.encode())
    if dados != atualizados:
        arquivo.write_bytes(atualizados)
        print(arquivo.relative_to(raiz))
