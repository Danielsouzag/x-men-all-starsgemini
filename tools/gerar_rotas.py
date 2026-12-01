"""Calcula as rotas pelas ruas, da base até cada chamado, como um GPS.

Usa a mesma grade de ruas do tools/gerar_mapa.py. Atravessar o rio só é
permitido em linha com uma rua (pontes e túneis) e custa mais caro, então a
rota prefere a terra firme e a Ponte do Brooklyn.

Grava "rota" (pontos na tela de 1600x900, da base ao chamado) em cada
chamado de data/chamados-ep2.json. Rode depois tools/montar_dados.py.
"""
import heapq
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / 'tools'))
import gerar_mapa  # noqa: E402

PALCO = 2 / 3   # imagem do mapa 2400x1350 -> palco 1600x900


def main():
    m = gerar_mapa.nova_york(1)
    cx, cy, rw, rh = m.recorte
    x0, y0 = cx - rw / 2, cy - rh / 2

    def palco(i, j):
        x, y = m.tela(i, j)
        return ((x - x0) * PALCO, (y - y0) * PALCO)

    # confere com os pontos marcados no mapa publicado
    pts = json.load(open(RAIZ / 'assets/mapas/nova-york.json', encoding='utf-8'))['pontos']
    for nome, (px, py) in list(m.pontos.items())[:3]:
        a = ((px - x0) * PALCO, (py - y0) * PALCO)
        b = (pts[nome][0] * PALCO, pts[nome][1] * PALCO)
        assert abs(a[0] - b[0]) < 3 and abs(a[1] - b[1]) < 3, (nome, a, b)

    cel, OI, OJ = m.cel, m.OI, m.OJ
    pontes = set(m.pontes)

    def linha_de_rua(i, j):
        return (j - OJ) % 4 == 0 or (i - OI) % 7 == 0

    def custo(i, j):
        t = cel.get((i, j))
        if (i, j) in pontes or t == 'rua':
            return 1
        if t == 'agua' and linha_de_rua(i, j):
            return 6
        return None

    ruas = [c for c, t in cel.items() if t == 'rua']

    def mais_perto(x, y):
        return min(ruas, key=lambda c: (palco(*c)[0] - x) ** 2 + (palco(*c)[1] - y) ** 2)

    def caminho(a, b):
        dist, de, fila = {a: 0}, {}, [(0, a)]
        while fila:
            d, c = heapq.heappop(fila)
            if c == b:
                break
            if d > dist[c]:
                continue
            for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                n = (c[0] + di, c[1] + dj)
                k = custo(*n)
                if k is None:
                    continue
                # curvas custam um pouco: rotas mais retas, como avenidas
                vira = 0.3 if c in de and (c[0] - de[c][0], c[1] - de[c][1]) != (di, dj) else 0
                nd = d + k + vira
                if nd < dist.get(n, 1e9):
                    dist[n], de[n] = nd, c
                    heapq.heappush(fila, (nd, n))
        seq = [b]
        while seq[-1] != a:
            seq.append(de[seq[-1]])
        seq.reverse()
        # só os cantos
        cantos = [seq[0]]
        for p, q, r in zip(seq, seq[1:], seq[2:]):
            if (q[0] - p[0], q[1] - p[1]) != (r[0] - q[0], r[1] - q[1]):
                cantos.append(q)
        cantos.append(seq[-1])
        return cantos

    p = RAIZ / 'data/chamados-ep2.json'
    ep = json.load(open(p, encoding='utf-8'))
    inicio = mais_perto(*ep['base'])
    for c in ep['chamados']:
        fim = mais_perto(*c['pos'])
        rota = [ep['base']] + [[round(v, 1) for v in palco(*k)] for k in caminho(inicio, fim)] + [c['pos']]
        c['rota'] = rota
        comp = sum(((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5 for (x1, y1), (x2, y2) in zip(rota, rota[1:]))
        print(f"{c['id']:24s} {len(rota):3d} pontos  {comp:6.0f} px")
    json.dump(ep, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
