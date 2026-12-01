"""Junta os dados do jogo num único arquivo JavaScript que o protótipo carrega.

Uso:
    python tools/montar_dados.py

Lê data/herois.json, data/chamados-ep2.json e assets/mapas/nova-york.json
e grava game/dados.js. Assim o jogo abre direto do arquivo, sem servidor.
"""
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent


def main():
    herois = json.loads((RAIZ / "data/herois.json").read_text(encoding="utf-8"))
    ep2 = json.loads((RAIZ / "data/chamados-ep2.json").read_text(encoding="utf-8"))
    mapa = json.loads((RAIZ / "assets/mapas/nova-york.json").read_text(encoding="utf-8"))
    vozes_arq = RAIZ / "data/vozes-ep2.json"
    vozes = json.loads(vozes_arq.read_text(encoding="utf-8")) if vozes_arq.exists() else {}
    dados = {
        "herois": herois["herois"],
        "convidados": herois["convidados"],
        "afinidades": herois["afinidades"],
        "episodio": ep2,
        "vozes": vozes,
        "mapa": {"imagem": "assets/mapas/nova-york.png", "largura": mapa["largura"], "altura": mapa["altura"]},
    }
    saida = RAIZ / "game/dados.js"
    saida.write_text("// Gerado por tools/montar_dados.py. Não edite à mão.\nwindow.DADOS = "
                     + json.dumps(dados, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print("gravado", saida.relative_to(RAIZ), f"({len(dados['herois'])} heróis, {len(ep2['chamados'])} chamados)")


if __name__ == "__main__":
    main()
