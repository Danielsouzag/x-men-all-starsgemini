"""Monta a versão publicável do protótipo em uma pasta (padrão: ../dist).

A página publicada só exibe imagens e sons embutidos no próprio código, então
este script comprime as imagens (WebP) e as falas usadas (MP3 mono) e grava
tudo em game/embutidos.js. Rode antes tools/montar_vozes.py e
tools/montar_dados.py.

Uso: python tools/publicar.py [pasta_de_saida]
"""
import base64
import glob
import io
import json
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ.parent / 'dist'


def imagem(p, lado, q=82):
    im = Image.open(RAIZ / p).convert('RGBA')
    im.thumbnail((lado, lado), Image.LANCZOS)
    b = io.BytesIO()
    (im.convert('RGB') if p.endswith('nova-york.png') else im).save(b, 'WEBP', quality=q)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()


def audio(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(RAIZ / p), '-ac', '1', '-ar', '32000', '-b:a', '48k', '-f', 'mp3', '-'],
                       capture_output=True, check=True)
    return 'data:audio/mpeg;base64,' + base64.b64encode(r.stdout).decode()


def main():
    emb = {'assets/mapas/nova-york.png': imagem('assets/mapas/nova-york.png', 1600, 85)}
    h = json.load(open(RAIZ / 'data/herois.json', encoding='utf-8'))
    for x in h['herois'] + h['convidados']:
        emb['assets/icons/' + x['icone']] = imagem('assets/icons/' + x['icone'], 256)
        corpo = 'assets/full/' + x['icone'].replace('img_icon_', 'img_')
        if (RAIZ / corpo).exists():
            emb[corpo] = imagem(corpo, 600)
    emb['assets/icons/img_icon_xavier.png'] = imagem('assets/icons/img_icon_xavier.png', 256)
    for f in sorted(glob.glob(str(RAIZ / 'assets/silhuetas/*.png'))):
        p = 'assets/silhuetas/' + Path(f).name
        emb[p] = imagem(p, 300, 90)
    vozes = json.load(open(RAIZ / 'data/vozes-ep2.json', encoding='utf-8'))
    for usos in vozes.values():
        for lista in usos.values():
            for p in lista:
                emb[p] = audio(p)

    if SAIDA.exists():
        shutil.rmtree(SAIDA)
    (SAIDA / 'game').mkdir(parents=True)
    for f in ['estilo.css', 'dados.js', 'som.js', 'jogo.js']:
        shutil.copy(RAIZ / 'game' / f, SAIDA / 'game' / f)
    (SAIDA / 'game/embutidos.js').write_text('window.EMBUTIDOS = ' + json.dumps(emb) + ';\n', encoding='utf-8')
    html = (RAIZ / 'game/index.html').read_text(encoding='utf-8')
    html = html.replace('href="estilo.css"', 'href="game/estilo.css"')
    html = html.replace("<script>window.BASE = window.BASE || '../';</script>", "<script>window.BASE = '';</script>")
    html = html.replace('<script src="dados.js"></script>', '<script src="game/dados.js"></script>\n<script src="game/embutidos.js"></script>')
    html = html.replace('src="som.js"', 'src="game/som.js"').replace('src="jogo.js"', 'src="game/jogo.js"')
    (SAIDA / 'index.html').write_text(html, encoding='utf-8')
    tam = (SAIDA / 'game/embutidos.js').stat().st_size / 1e6
    print(f'{len(emb)} arquivos embutidos, {tam:.1f} MB, em {SAIDA}')


if __name__ == '__main__':
    main()
