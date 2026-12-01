# X-Men All Stars

Fan game pessoal, sem fins lucrativos, com a gameplay de despacho de *Dispatch* e os X-Men no lugar do elenco original. O jogador é o Professor Xavier, despachando a equipe pela tela do Cérebro.

> **Repositório privado.** O projeto usa personagens da Marvel e imagens e áudios do Marvel Rivals, que pertencem a Marvel/Disney e NetEase. Não deixe este repositório público e não distribua o jogo.

## Documento de visão

Todo o design (premissa, história, elenco, atributos, poderes, afinidades, regras e checklist) está no documento de visão:
https://claude.ai/artifact/6tC7GjCf8zJScm5ykBgSQe

## Estrutura

```
x-men-all-stars/
├── game/                 Protótipo web (HTML + JavaScript), jogável no navegador
├── data/                 Dados do jogo: heróis, chamados, afinidades (JSON)
├── assets/
│   ├── icons/            Ícones das cartas (versões leves, prontas para o jogo)
│   ├── full/             Imagens de corpo inteiro e retratos
│   ├── super-movies/     Cenas do poder máximo
│   └── audio/            Falas cortadas, uma pasta por herói
├── tools/                Scripts de apoio (cortar áudios, otimizar imagens)
└── docs/                 Notas e decisões
```

## Arquivos grandes

Todos os originais ficam guardados aqui: imagens em `assets/icons` e `assets/full`, cenas em `assets/super-movies` e os vídeos de falas completos em `assets/audio/originais`. As falas cortadas ficam em `assets/audio/<herói>`, cada pasta com um `trechos.csv`. Nenhum arquivo passa de 100 MB, o limite do GitHub, então tudo fica no repositório normal, sem Git LFS.

## Como jogar o protótipo

Baixe o repositório (botão verde **Code → Download ZIP** no GitHub), extraia e abra `game/index.html` no navegador (Chrome ou Edge). Não precisa instalar nada.

Depois de mudar algo em `data/`, rode `python tools/montar_dados.py` para atualizar `game/dados.js`.

**Falas dos heróis:** o jogo toca falas curtas de `assets/audio/<herói>/`. Para escolher quais falas tocam em cada momento, preencha a coluna `uso (preencha)` do `trechos.csv` com `despacho`, `sucesso`, `falha` ou `geral` (pode pôr mais de um, separado por vírgula). Depois rode `python tools/montar_vozes.py` e `python tools/montar_dados.py`.

## Etapa atual

Protótipo do episódio 2, etapa 1 de 4: o ciclo básico de despacho (chamados com timer, escalar heróis, viagem, missão, resultado, descanso, XP, recrutamentos e nota do plantão). Próximas etapas: eventos de escolha e chamados especiais; poderes e afinidades; vozes, sons e poder máximo.

## Sobre esta cópia

Esta é uma cópia só com o código, os dados e as ferramentas, para revisão. As imagens dos heróis, os ícones, as telas de poder máximo e os áudios (da Marvel e do Marvel Rivals) não estão aqui, então o jogo abre sem essas imagens e sem as falas dos heróis. O mapa e as silhuetas de quem liga estão incluídos.
