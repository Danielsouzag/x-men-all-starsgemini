"""Escolhe as falas dos heróis que o protótipo toca durante o plantão.

Lê assets/audio/<heroi>/trechos.csv. Se a coluna "uso (preencha)" tiver
valores, usa esses (despacho, chegada, sucesso, falha, geral; pode ter mais
de um separado por vírgula). Herói sem nenhuma fala marcada não fala no jogo:
falas sorteadas sem contexto soavam fora de lugar.

Gera data/vozes-ep2.json com os caminhos. Rode depois tools/montar_dados.py.
"""
import csv
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
USOS = ['despacho', 'chegada', 'sucesso', 'falha', 'entrada', 'inicio', 'geral']


def escolher(heroi):
    pasta = RAIZ / 'assets' / 'audio' / heroi
    linhas = list(csv.DictReader(open(pasta / 'trechos.csv', encoding='utf-8-sig'), delimiter=';'))
    saida = {u: [] for u in USOS}
    marcadas = [l for l in linhas if (l.get('uso (preencha)') or '').strip()]
    if marcadas:
        for l in marcadas:
            for u in l['uso (preencha)'].lower().replace(';', ',').split(','):
                u = u.strip()
                if u in saida:
                    saida[u].append(f'assets/audio/{heroi}/{l["arquivo"]}')
        return saida
    return saida


def main():
    ep = json.load(open(RAIZ / 'data' / 'chamados-ep2.json', encoding='utf-8'))
    ids = list(ep['equipeInicial']) + [c['recruta'] for c in ep['chamados'] if c.get('recruta')] + ['xavier']
    vozes = {h: escolher(h) for h in ids}
    (RAIZ / 'data' / 'vozes-ep2.json').write_text(json.dumps(vozes, ensure_ascii=False, indent=1), encoding='utf-8')
    print({h: sum(len(v) for v in u.values()) for h, u in vozes.items()})


if __name__ == '__main__':
    main()
