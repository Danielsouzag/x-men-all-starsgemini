"""Gera os mapas isométricos de despacho, um por episódio.

Uso:
    python gerar_mapa.py nova-york SAIDA.png [--escala 2]

Desenha a cidade em perspectiva isométrica (prédios com luz e sombra,
ruas, rios, parques e pontos de referência) e grava também SAIDA.json
com a posição em pixels de cada ponto de referência, para o jogo
posicionar os chamados.
"""
import argparse
import json
import math
import random

from PIL import Image, ImageDraw, ImageFilter

# Paleta do Cérebro
FUNDO = (8, 18, 44)
AGUA = (10, 26, 60)
ONDA = (26, 50, 100)
CHAO = (44, 76, 140)
RUA = (26, 48, 98)
PARQUE = (34, 104, 108)
ARVORE = (58, 146, 140)
ARVORE_SOMBRA = (26, 78, 84)
TOPO = (226, 234, 252)
ESQ = (168, 184, 226)
DIR = (118, 136, 192)
JANELA = (200, 214, 246)
DESTAQUE_TOPO = (255, 178, 92)
DESTAQUE_ESQ = (232, 132, 52)
DESTAQUE_DIR = (196, 98, 34)

TW, TH, HZ = 28, 14, 5  # largura e altura do losango; pixels por andar


class Mapa:
    def __init__(self, largura, profundidade, escala, semente):
        self.L, self.P, self.k = largura, profundidade, escala
        self.rand = random.Random(semente)
        w = int((largura + profundidade) * TW / 2 * escala) + 200 * escala
        h = int((largura + profundidade) * TH / 2 * escala) + 520 * escala
        self.img = Image.new("RGB", (w, h), FUNDO)
        self.d = ImageDraw.Draw(self.img)
        self.ox = profundidade * TW / 2 * escala + 100 * escala
        self.oy = 420 * escala
        self.recorte = None
        self.objetos = []      # (ordem, função de desenho)
        self.pontos = {}

    def tela(self, i, j, z=0.0):
        k = self.k
        return (self.ox + (i - j) * TW / 2 * k, self.oy + (i + j) * TH / 2 * k - z * HZ * k)

    def losango(self, i, j, w, p, z=0.0):
        return [self.tela(i, j, z), self.tela(i + w, j, z), self.tela(i + w, j + p, z), self.tela(i, j + p, z)]

    # ---------- chão ----------
    def chao(self, celulas):
        for (i, j), tipo in celulas.items():
            cor = {"agua": AGUA, "chao": CHAO, "rua": RUA, "parque": PARQUE}[tipo]
            self.d.polygon(self.losango(i, j, 1, 1), fill=cor)
        for (i, j), tipo in celulas.items():
            if tipo == "agua" and self.rand.random() < 0.06:
                x, y = self.tela(i + 0.5, j + 0.5)
                self.d.line([(x - 6 * self.k, y), (x + 6 * self.k, y)], fill=ONDA, width=self.k)

    # ---------- objetos com profundidade ----------
    def predio(self, i, j, w, p, andares, destaque=False, janelas=True):
        def desenhar():
            t, e, r = (DESTAQUE_TOPO, DESTAQUE_ESQ, DESTAQUE_DIR) if destaque else (TOPO, ESQ, DIR)
            var = self.rand.randint(-10, 6)
            e = tuple(max(0, min(255, c + var)) for c in e)
            r = tuple(max(0, min(255, c + var)) for c in r)
            # face esquerda (ao longo de j, em i+w) e direita (ao longo de i, em j+p)
            fe = [self.tela(i + w, j, 0), self.tela(i + w, j + p, 0), self.tela(i + w, j + p, andares), self.tela(i + w, j, andares)]
            fd = [self.tela(i, j + p, 0), self.tela(i + w, j + p, 0), self.tela(i + w, j + p, andares), self.tela(i, j + p, andares)]
            self.d.polygon(fd, fill=e)
            self.d.polygon(fe, fill=r)
            if janelas and andares >= 4 and not destaque:
                cor_j = tuple(min(255, c + 18) for c in e)
                for a in range(2, int(andares), 2):
                    self.d.line([self.tela(i + 0.15, j + p, a), self.tela(i + w - 0.15, j + p, a)], fill=cor_j, width=self.k)
                cor_j2 = tuple(min(255, c + 14) for c in r)
                for a in range(2, int(andares), 2):
                    self.d.line([self.tela(i + w, j + 0.15, a), self.tela(i + w, j + p - 0.15, a)], fill=cor_j2, width=self.k)
            self.d.polygon(self.losango(i, j, w, p, andares), fill=t, outline=tuple(c - 30 for c in t))
        self.objetos.append((i + w + j + p, desenhar))

    def torre_escalonada(self, i, j, nome):
        # torre em degraus, inspirada nos arranha-céus art déco
        degraus = [(0, 3.0, 16), (0.4, 2.2, 28), (0.8, 1.4, 38), (1.15, 0.7, 46)]
        for n, (off, lado, alt) in enumerate(degraus):
            base = degraus[n - 1][2] if n else 0
            self._bloco_elevado(i + off, j + off, lado, lado, base, alt)
        x, y = self.tela(i + 1.5, j + 1.5, 54)
        self.objetos.append((i + j + 6.2, lambda: self.d.line([(x, y), (x, y + 6 * HZ * self.k)], fill=TOPO, width=2 * self.k)))
        self.pontos[nome] = self.tela(i + 1.5, j + 1.5, 54)

    def _bloco_elevado(self, i, j, w, p, z0, z1):
        def desenhar():
            fe = [self.tela(i + w, j, z0), self.tela(i + w, j + p, z0), self.tela(i + w, j + p, z1), self.tela(i + w, j, z1)]
            fd = [self.tela(i, j + p, z0), self.tela(i + w, j + p, z0), self.tela(i + w, j + p, z1), self.tela(i, j + p, z1)]
            self.d.polygon(fd, fill=ESQ)
            self.d.polygon(fe, fill=DIR)
            for a in range(int(z0) + 2, int(z1), 2):
                self.d.line([self.tela(i + 0.1, j + p, a), self.tela(i + w - 0.1, j + p, a)], fill=JANELA, width=self.k)
            self.d.polygon(self.losango(i, j, w, p, z1), fill=TOPO, outline=(190, 200, 230))
        self.objetos.append((i + w + j + p + z0 * 0.001, desenhar))

    def arvores(self, i0, j0, w, p, densidade=0.55):
        for a in range(int(w * 2)):
            for b in range(int(p * 2)):
                if self.rand.random() < densidade:
                    i, j = i0 + (a + self.rand.random()) / 2, j0 + (b + self.rand.random()) / 2
                    def desenhar(i=i, j=j):
                        x, y = self.tela(i, j, 0)
                        r = (3.2 + self.rand.random() * 1.6) * self.k
                        self.d.ellipse([x - r, y - r * 0.6, x + r, y + r * 0.6], fill=ARVORE_SOMBRA)
                        self.d.ellipse([x - r, y - r * 1.9, x + r, y - r * 0.1], fill=ARVORE)
                    self.objetos.append((i + j, desenhar))

    def ponte(self, i0, j0, i1, j1, nome):
        def desenhar():
            a, b = self.tela(i0, j0, 1.5), self.tela(i1, j1, 1.5)
            self.d.line([a, b], fill=DIR, width=12 * self.k)
            self.d.line([a, b], fill=TOPO, width=8 * self.k)
            for t in (0.25, 0.75):
                x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
                self.d.rectangle([x - 8 * self.k, y - 70 * self.k, x + 8 * self.k, y], fill=TOPO, outline=DIR, width=2 * self.k)
            tops = []
            for t in (0.25, 0.75):
                tops.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 70 * self.k))
            self.d.line([a, tops[0], tops[1], b], fill=TOPO, width=2 * self.k)
        self.objetos.append(((i0 + i1 + j0 + j1) / 2 + 2, desenhar))
        self.pontos[nome] = self.tela((i0 + i1) / 2, (j0 + j1) / 2, 2)

    def estadio(self, i, j, nome):
        def desenhar():
            cx, cy = self.tela(i + 3, j + 3, 0)
            rx, ry, h = 4.4 * TW / 2 * self.k, 4.4 * TH / 2 * self.k, 4 * HZ * self.k
            self.d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=DIR)
            self.d.rectangle([cx - rx, cy - h, cx + rx, cy], fill=ESQ)
            self.d.ellipse([cx - rx, cy - ry - h, cx + rx, cy + ry - h], fill=TOPO)
            self.d.ellipse([cx - rx * 0.6, cy - ry * 0.6 - h, cx + rx * 0.6, cy + ry * 0.6 - h], fill=PARQUE)
        self.objetos.append((i + j + 6, desenhar))
        self.pontos[nome] = self.tela(i + 3, j + 3, 4)

    def marcar(self, nome, i, j, z=0):
        self.pontos[nome] = self.tela(i, j, z)

    def finalizar(self, saida, recorte=None):
        for _, f in sorted(self.objetos, key=lambda o: o[0]):
            f()
        img = self.img
        if recorte:
            cx, cy, rw, rh = recorte
            caixa = (int(cx - rw / 2), int(cy - rh / 2), int(cx + rw / 2), int(cy + rh / 2))
            img = img.crop(caixa)
            self.pontos = {n: (x - caixa[0], y - caixa[1]) for n, (x, y) in self.pontos.items()}
        caixa = None if recorte else Image.eval(img.convert('L'), lambda v: 255 if v > 40 else 0).getbbox()
        if caixa:
            mg = 40 * self.k
            caixa = (max(0, caixa[0] - mg), max(0, caixa[1] - mg), min(img.width, caixa[2] + mg), min(img.height, caixa[3] + mg))
            img = img.crop(caixa)
            self.pontos = {n: (x - caixa[0], y - caixa[1]) for n, (x, y) in self.pontos.items()}
        # vinheta e textura de pontos, como num monitor antigo
        w, h = img.size
        vin = Image.new("L", (w, h), 0)
        dv = ImageDraw.Draw(vin)
        dv.ellipse([-w * 0.45, -h * 0.55, w * 1.45, h * 1.55], fill=255)
        vin = vin.filter(ImageFilter.GaussianBlur(200 * self.k))
        vin = Image.eval(vin, lambda v: 110 + v * 145 // 255)
        img = Image.composite(img, Image.new("RGB", (w, h), FUNDO), vin)
        pontos = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        dp = ImageDraw.Draw(pontos)
        passo = 6 * self.k
        for y in range(0, h, passo):
            for x in range((y // passo % 2) * passo // 2, w, passo):
                dp.point((x, y), fill=(120, 150, 230, 26))
        img = Image.alpha_composite(img.convert("RGBA"), pontos).convert("RGB")
        final = img.resize((w // self.k, h // self.k), Image.LANCZOS)
        final.save(saida, optimize=True)
        pts = {n: [round(x / self.k), round(y / self.k)] for n, (x, y) in self.pontos.items()}
        with open(saida.rsplit(".", 1)[0] + ".json", "w", encoding="utf-8") as f:
            json.dump({"largura": final.width, "altura": final.height, "pontos": pts}, f, ensure_ascii=False, indent=2)
        return final.size


def altura_zona(i, j, manh, rnd, OI=60, OJ=76):
    """Altura de um prédio conforme o bairro, para a cidade não ficar uniforme."""
    li, lj = i - OI, j - OJ
    def torre(prob, lo, hi):
        return rnd.uniform(lo, hi) if rnd.random() < prob else None
    if manh:                                     # Manhattan: como na versão anterior, mais alto no centro
        centro = max(0, 1 - abs(li - 46) / 22)
        alt = rnd.uniform(3, 7) + centro * rnd.uniform(2, 13)
        if li < 14:
            alt *= 0.7
        if 64 < li < 76:
            alt *= 0.6
        return alt
    if lj < 13:                                  # Nova Jersey: torres na orla
        orla = max(0, 1 - (12 - lj) / 10)
        if 25 <= li <= 85:
            return torre(0.35 * orla + 0.05, 12, 30) or rnd.uniform(2, 7)
        return torre(0.04, 6, 12) or rnd.uniform(1, 4)
    if 76 <= li <= 100 and 48 <= lj <= 62:       # centro do Brooklyn, perto da ponte
        return torre(0.3, 10, 24) or rnd.uniform(3, 8)
    if 51 <= lj <= 57 and 28 <= li <= 56:        # Long Island City, à beira do rio
        return torre(0.3, 10, 26) or rnd.uniform(3, 7)
    return torre(0.03, 5, 10) or rnd.uniform(0.8, 3.2)   # Queens e o resto: casas e prédios baixos


def nova_york(escala):
    OI, OJ = 60, 76          # deslocamento de Manhattan dentro do mundo
    L, P = 280, 200
    m = Mapa(L, P, escala, semente=2)
    cel = {}

    def em_manhattan(i, j):
        i, j = i - OI, j - OJ
        lo = 18 + (3 if i > 70 else 0) + max(0, (i - 80) * 0.4)
        hi = 44 - max(0, (i - 74) * 0.55)
        return 4 <= i <= 92 and lo <= j <= hi

    def tipo(i, j):
        li, lj = i - OI, j - OJ
        if em_manhattan(i, j):
            return "chao"
        if lj < 13 or lj > 50:
            return "chao"                      # Nova Jersey e Queens
        if li < 2:
            return "chao"                      # Bronx, ao norte
        if li > 96 and lj > 30:
            return "chao"                      # Brooklyn, ao sul
        if li > 98:
            return "agua"                      # baía
        return "agua"

    for i in range(L):
        for j in range(P):
            cel[(i, j)] = tipo(i, j)
    for i in range(OI + 76, L):
        for j in range(OJ + 48, P):
            cel[(i, j)] = "chao"
    for (i, j), t in list(cel.items()):
        if t == "chao" and ((j - OJ) % 4 == 0 or (i - OI) % 7 == 0):
            cel[(i, j)] = "rua"
    reservado = set()

    def reservar(i0, j0, w, p):
        for i in range(i0, i0 + w):
            for j in range(j0, j0 + p):
                reservado.add((i, j))

    parque = (OI + 14, OJ + 25, 20, 11)
    for i in range(parque[0], parque[0] + parque[2]):
        for j in range(parque[1], parque[1] + parque[3]):
            cel[(i, j)] = "parque"
    # parques menores fora da ilha
    for (pi, pj, pw, pp) in [(OI + 30, OJ + 4, 8, 6), (OI + 60, OJ + 56, 10, 7), (OI - 30, OJ + 60, 9, 6), (OI + 110, OJ + 70, 9, 7), (OI - 20, OJ - 6, 8, 6)]:
        for i in range(pi, pi + pw):
            for j in range(pj, pj + pp):
                if (i, j) in cel and cel[(i, j)] != "agua":
                    cel[(i, j)] = "parque"
        reservar(pi, pj, pw, pp)
    m.chao(cel)
    m.arvores(*parque)
    for (pi, pj, pw, pp) in [(OI + 30, OJ + 4, 8, 6), (OI + 60, OJ + 56, 10, 7), (OI - 30, OJ + 60, 9, 6), (OI + 110, OJ + 70, 9, 7), (OI - 20, OJ - 6, 8, 6)]:
        m.arvores(pi, pj, pw, pp, 0.4)
    m.marcar("Central Park", parque[0] + 9, parque[1] + 4.5)
    reservar(*parque)

    ts = (OI + 40, OJ + 31)
    reservar(ts[0], ts[1], 3, 3)
    m.predio(ts[0] + 0.1, ts[1] + 0.1, 2.8, 2.8, 15, destaque=True)
    m.marcar("Times Square", ts[0] + 1.5, ts[1] + 1.5, 15)
    reservar(OI + 47, OJ + 25, 4, 4)
    m.torre_escalonada(OI + 47, OJ + 25, "Midtown")
    m.estadio(OI + 18, OJ + 54, "Queens")
    reservar(OI + 18, OJ + 54, 7, 7)
    m.ponte(OI + 82, OJ + 40, OI + 82, OJ + 49, "Ponte do Brooklyn")

    for i0 in range(OI % 7, L, 7):
        for j0 in range(OJ % 4, P, 4):
            i, j = i0 + 1, j0 + 1
            bloco = [(i + a, j + b) for a in range(6) for b in range(3)]
            if any(cel.get(c) != "chao" or c in reservado for c in bloco):
                continue
            manh = em_manhattan(i, j)
            cortes = sorted(m.rand.sample([1.5, 2, 2.5, 3, 3.5, 4, 4.5], m.rand.randint(1, 3)))
            xs = [0] + cortes + [6]
            for a, b in zip(xs, xs[1:]):
                if m.rand.random() < (0.08 if manh else 0.18):
                    continue
                prof = 3 if m.rand.random() < 0.6 else m.rand.choice([1.5, 2])
                for jj, pp in ([(0, prof)] if prof == 3 else [(0, prof), (prof, 3 - prof)]):
                    alt = altura_zona(i + a, j + jj, manh, m.rand)
                    x0, y0, w, p = i + a + 0.12, j + jj + 0.12, b - a - 0.24, pp - 0.24
                    if not manh and alt > 16 and w > 1 and p > 1 and m.rand.random() < 0.55:
                        base = round(alt * m.rand.uniform(0.45, 0.65), 1)
                        m.predio(x0, y0, w, p, base)
                        enc = m.rand.uniform(0.18, 0.3)
                        m._bloco_elevado(x0 + w * enc, y0 + p * enc, w * (1 - 2 * enc), p * (1 - 2 * enc), base, round(alt, 1))
                    else:
                        m.predio(x0, y0, w, p, round(alt, 1))
    for nome, (li, lj) in {"Harlem": (8, 31), "Chinatown": (70, 30), "Quinta Avenida": (34, 26), "Hell's Kitchen": (38, 21),
                           "Broadway": (56, 33), "Nova Jersey": (40, 5), "Brooklyn": (88, 58), "Bronx": (-4, 32)}.items():
        m.marcar(nome, OI + li, OJ + lj)
    m.marcar("Metrô da Times Square", ts[0] + 1.5, ts[1] + 3.2)
    m.cel, m.OI, m.OJ = cel, OI, OJ                     # usado por tools/gerar_rotas.py
    m.pontes = [(OI + 82, OJ + j) for j in range(40, 50)]
    cx, cy = m.tela(OI + 46, OJ + 31)
    m.recorte = (cx, cy - 30 * escala, 2400 * escala, 1350 * escala)
    return m


MAPAS = {"nova-york": nova_york}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mapa", choices=sorted(MAPAS))
    ap.add_argument("saida")
    ap.add_argument("--escala", type=int, default=2)
    a = ap.parse_args()
    m = MAPAS[a.mapa](a.escala)
    print(a.mapa, m.finalizar(a.saida, m.recorte))


if __name__ == "__main__":
    main()
