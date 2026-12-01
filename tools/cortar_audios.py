"""Corta um áudio longo de falas em trechos separados, usando as pausas.

Uso:
    python cortar_audios.py ARQUIVO.m4a PASTA_SAIDA [--pausa 0.6] [--ruido -35]

Gera PASTA_SAIDA/fala_001.mp3, fala_002.mp3... e PASTA_SAIDA/trechos.csv
com o início, o fim e a duração de cada trecho. Precisa do ffmpeg.
"""
import argparse
import csv
import re
import subprocess
from pathlib import Path

MARGEM = 0.12      # segundos de folga antes e depois de cada fala
MINIMO = 0.25      # trechos menores que isso são descartados (estalos, ruído)


def duracao(arquivo):
    saida = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(arquivo)],
        capture_output=True, text=True, check=True).stdout
    return float(saida.strip())


def pausas(arquivo, pausa, ruido):
    log = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(arquivo),
         "-af", f"silencedetect=noise={ruido}dB:d={pausa}", "-f", "null", "-"],
        capture_output=True, text=True).stderr
    inicios = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
    fins = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    return list(zip(inicios, fins + [None] * (len(inicios) - len(fins))))


def trechos(total, lista_pausas):
    resultado, cursor = [], 0.0
    for ini, fim in lista_pausas:
        if ini - cursor >= MINIMO:
            resultado.append((max(0.0, cursor - MARGEM), min(total, ini + MARGEM)))
        cursor = fim if fim is not None else total
    if total - cursor >= MINIMO:
        resultado.append((max(0.0, cursor - MARGEM), total))
    return resultado


def tempo(segundos):
    m, s = divmod(segundos, 60)
    return f"{int(m):02d}:{s:05.2f}"


def main():
    p = argparse.ArgumentParser()
    p.add_argument("arquivo")
    p.add_argument("saida")
    p.add_argument("--pausa", type=float, default=0.6)
    p.add_argument("--ruido", type=float, default=-35)
    args = p.parse_args()

    origem, saida = Path(args.arquivo), Path(args.saida)
    saida.mkdir(parents=True, exist_ok=True)
    total = duracao(origem)
    lista = trechos(total, pausas(origem, args.pausa, args.ruido))

    with open(saida / "trechos.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["numero", "arquivo", "inicio", "fim", "duracao_s", "uso (preencha)"])
        for i, (ini, fim) in enumerate(lista, 1):
            nome = f"fala_{i:03d}.mp3"
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-ss", f"{ini:.3f}", "-to", f"{fim:.3f}",
                 "-i", str(origem), "-ac", "1", "-b:a", "96k", str(saida / nome)],
                check=True)
            w.writerow([i, nome, tempo(ini), tempo(fim), f"{fim - ini:.2f}".replace(".", ","), ""])
    print(f"{origem.name}: {len(lista)} trechos em {saida}")


if __name__ == "__main__":
    main()
