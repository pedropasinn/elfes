"""Gera public/js/acervo-data.js a partir do inventário mestre da pesquisa documental.

Uso: python3 tools/gerar_acervo.py
Entrada: pesquisa/corpus/consolidado/inventario-mestre.csv (548 registros, 22/09/2026)

Para a versão pública: descarta os registros D (atribuição incorreta), apaga e-mails e
telefones e remove as referências internas (IDs das equipes, "conferido", caminhos locais).
"""
import csv, json, re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ENTRADA = RAIZ / 'pesquisa/corpus/consolidado/inventario-mestre.csv'
SAIDA = RAIZ / 'public/js/acervo-data.js'

GRUPOS = {
    'AUT': 'escrita', 'TRA': 'escrita', 'EDI': 'escrita',
    'CUR': 'docencia', 'AUL': 'docencia', 'PAL': 'docencia',
    'VID': 'audiovisual', 'AUD': 'audiovisual', 'ENT': 'audiovisual',
    'DOC': 'vida', 'HOM': 'vida',
}

# Eras da vida pública, tiradas da cronologia do CORPUS.md
ERAS = [
    {'nome': 'Formação', 'de': 1958, 'ate': 1979},
    {'nome': 'Quadrante', 'de': 1980, 'ate': 2006},
    {'nome': 'IFE e Dicta', 'de': 2007, 'ate': 2012},
    {'nome': 'Sumaré', 'de': 2013, 'ate': 2018},
    {'nome': 'Castelo e cursos online', 'de': 2019, 'ate': 2023},
    {'nome': 'Últimos anos', 'de': 2024, 'ate': 2026},
]

# Marcos biográficos que não são itens do inventário
MARCOS = [
    {'ano': 1958, 'titulo': 'Nascimento', 'nota': '"Henrique Elfes (1958–2026)", M. Vasques da Cunha; "50 anos" em 03/2008 (IFE).'},
    {'ano': 1980, 'titulo': 'Entrada na Editora Quadrante', 'nota': '"Desde 1980", segundo ele próprio em 2018; "38 anos" em 2019.'},
    {'ano': 2007, 'mes': 10, 'titulo': 'Fundação formal do IFE', 'nota': 'Henrique integra o grupo fundador.'},
    {'ano': 2008, 'mes': 6, 'dia': 10, 'titulo': 'Lançamento da Dicta&Contradicta nº 1', 'nota': 'Cofundador e editor-chefe.'},
    {'ano': 2026, 'mes': 9, 'dia': 21, 'titulo': 'Falecimento', 'nota': '21/09/2026, às 15h20.'},
]

RE_ANO = re.compile(r'(19[5-9]\d|20[0-2]\d)')
RE_DATA = re.compile(r'\b(\d{1,2})/(\d{1,2})/((?:19|20)\d\d)\b')
RE_MESANO = re.compile(r'\b(\d{1,2})/((?:19|20)\d\d)\b')
RE_ISO = re.compile(r'\b((?:19|20)\d\d)-(\d\d)-(\d\d)\b')
RE_VERIF = re.compile(r'(visualiza\w*|verificad\w*|conferid\w*|acesso|acessad\w*|coleta)\s+(em\s+)?\d{1,2}/\d{1,2}/\d{4}', re.I)
RE_YT = re.compile(r'(?:youtu\.be/|[?&]v=|/embed/|/shorts/)([\w-]{11})')


def data_de(r):
    """Ano do campo Ano; dia e mês quando aparecem com esse ano em Ano, Título ou Observações."""
    m = RE_ANO.search(r['Ano'])
    if not m:
        return None
    ano = int(m.group(1))
    for campo in ('Ano', 'Título', 'Observações'):
        texto = RE_VERIF.sub('', r[campo])
        for a, mes, d in RE_ISO.findall(texto):
            if int(a) == ano and 1 <= int(mes) <= 12:
                return ano, int(mes), int(d)
        for d, mes, a in RE_DATA.findall(texto):
            if int(a) == ano and 1 <= int(mes) <= 12:
                return ano, int(mes), int(d)
        for mes, a in RE_MESANO.findall(texto):
            if int(a) == ano and 1 <= int(mes) <= 12:
                return ano, int(mes), 0
    return ano, 0, 0


def limpar(t):
    t = re.sub(r'[\w.+-]+@[\w-]+\.[\w.]+', '[e-mail omitido]', t)
    t = re.sub(r'\(\d{2}\)\s?\d{4,5}-\d{4}', '[telefone omitido]', t)
    t = re.sub(r'\(?\bref\.[^)]*\)?', '', t)
    t = re.sub(r'`[^`]*`', '', t)
    t = re.sub(r'\b(claude|codex)[:/][\w,;\- ]+', '', t, flags=re.I)
    t = re.sub(r'\s{2,}', ' ', t).strip(' ;,')
    return t


def primeira_url(u):
    for parte in re.split(r'\s*[;|]\s*|\s+', u):
        if parte.startswith('http'):
            return parte
    return ''


def main():
    itens = []
    for r in csv.DictReader(open(ENTRADA, encoding='utf-8')):
        conf = r['Confiança'].strip()[:1]
        if conf == 'D':
            continue
        dt = data_de(r)
        itens.append({
            'id': r['ID'],
            'a': dt[0] if dt else None,
            'm': dt[1] if dt else 0,
            'd': dt[2] if dt else 0,
            'ano': r['Ano'],
            'cat': r['Categoria'],
            'g': GRUPOS.get(r['Categoria'], 'vida'),
            't': limpar(r['Título']),
            'papel': limpar(r['Papel de Henrique Elfes']),
            'inst': limpar(r['Instituição/Editora']),
            'url': primeira_url(r['URL']),
            'yt': (RE_YT.search(r['URL']) or [None, ''])[1],
            'disp': limpar(r['Disponível?']),
            'conf': conf,
            'obs': limpar(r['Observações'])[:420],
        })
    itens.sort(key=lambda i: (i['a'] or 9999, i['m'], i['d'], i['id']))
    dados = {'gerado': '2026-09-22', 'eras': ERAS, 'marcos': MARCOS, 'itens': itens}
    SAIDA.write_text('/* Gerado por tools/gerar_acervo.py — não editar à mão. */\n'
                     'var ACERVO = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n',
                     encoding='utf-8')
    datados = sum(1 for i in itens if i['a'])
    print(f'{len(itens)} itens ({datados} com data) → {SAIDA.relative_to(RAIZ)}')


if __name__ == '__main__':
    main()
