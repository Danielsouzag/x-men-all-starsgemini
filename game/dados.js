// Gerado por tools/montar_dados.py. Não edite à mão.
window.DADOS = {
 "herois": [
  {
   "id": "emma",
   "nome": "Emma Frost",
   "funcaoRivals": "Vanguarda",
   "atributos": {
    "combate": 3,
    "vigor": 4,
    "mobilidade": 1,
    "carisma": 4,
    "intelecto": 3
   },
   "poder": {
    "nome": "Diamante ou mente",
    "tipo": "parceria",
    "efeito": "Ao escalar, escolhe: diamante (+2 Vigor, não se fere) ou telepata (+2 Intelecto e Carisma)",
    "custo": "A outra forma perde 2 nos mesmos atributos; desconfiança da equipe no começo"
   },
   "poderMaximo": {
    "nome": "Domínio mental",
    "efeito": "Sucesso garantido contra inimigos humanos; na forma de diamante, ninguém da equipe se fere"
   },
   "episodioEntrada": 5,
   "icone": "img_icon_emma-frost.png"
  },
  {
   "id": "magneto",
   "nome": "Magneto",
   "funcaoRivals": "Vanguarda",
   "atributos": {
    "combate": 5,
    "vigor": 3,
    "mobilidade": 3,
    "carisma": 1,
    "intelecto": 4
   },
   "poder": {
    "nome": "Mestre do magnetismo",
    "tipo": "situacional",
    "efeito": "+3 contra Sentinelas e máquinas",
    "custo": "Pode recusar ordens do Xavier (mais provável com afinidade baixa); -1 Carisma com civis"
   },
   "poderMaximo": {
    "nome": "Campo magnético",
    "efeito": "Congela os timers de todos os chamados do mapa por 30 segundos"
   },
   "episodioEntrada": 6,
   "icone": "img_icon_magneto.png"
  },
  {
   "id": "vampira",
   "nome": "Vampira",
   "funcaoRivals": "Vanguarda",
   "atributos": {
    "combate": 4,
    "vigor": 5,
    "mobilidade": 3,
    "carisma": 2,
    "intelecto": 1
   },
   "poder": {
    "nome": "Absorção",
    "tipo": "parceria",
    "efeito": "Copia o maior atributo do parceiro de missão",
    "custo": "Sozinha, -1 em tudo; o parceiro perde 1 no atributo copiado"
   },
   "poderMaximo": {
    "nome": "Absorção total",
    "efeito": "Copia todos os atributos do herói mais forte em campo"
   },
   "episodioEntrada": 1,
   "icone": "img_icon_rogue.png"
  },
  {
   "id": "ciclope",
   "nome": "Ciclope",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 4,
    "vigor": 3,
    "mobilidade": 1,
    "carisma": 3,
    "intelecto": 4
   },
   "poder": {
    "nome": "Líder de campo",
    "tipo": "parceria",
    "efeito": "+1 em todos os atributos da equipe",
    "custo": "Some se o Wolverine estiver junto; sozinho é mediano"
   },
   "poderMaximo": {
    "nome": "Comando tático",
    "efeito": "+1 em todos os atributos de todas as equipes em campo até terminarem as missões atuais"
   },
   "episodioEntrada": 4,
   "icone": "img_icon_cyclops.png",
   "rota": "jean-ou-ciclope"
  },
  {
   "id": "jean",
   "nome": "Jean Grey",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 2,
    "vigor": 2,
    "mobilidade": 3,
    "carisma": 3,
    "intelecto": 5
   },
   "poder": {
    "nome": "Jean ou Fênix",
    "tipo": "alternancia",
    "efeito": "Troca de forma a cada missão. Fênix: sucesso dá +10% na próxima missão e cura os feridos da base",
    "custo": "Fênix: falha tem 1 chance em 3 de descontrole, senão volta ferida com -2 em tudo (Ciclope junto reduz o risco)"
   },
   "poderMaximo": {
    "nome": "Elo telepático",
    "efeito": "Neste turno, todas as afinidades contam em dobro"
   },
   "episodioEntrada": 4,
   "icone": "img_icon_the-return-of-jean-grey.png",
   "rota": "jean-ou-ciclope",
   "formas": {
    "jean": {
     "atributos": {
      "combate": 2,
      "vigor": 2,
      "mobilidade": 3,
      "carisma": 3,
      "intelecto": 5
     },
     "icone": "img_icon_the-return-of-jean-grey.png",
     "poderMaximo": {
      "nome": "Elo telepático",
      "efeito": "Neste turno, todas as afinidades contam em dobro"
     }
    },
    "fenix": {
     "atributos": {
      "combate": 5,
      "vigor": 4,
      "mobilidade": 3,
      "carisma": 1,
      "intelecto": 2
     },
     "icone": "img_icon_phoenix.png",
     "poderMaximo": {
      "nome": "Ascensão da Fênix",
      "efeito": "Sucesso garantido, e o descontrole fica impossível até o fim do turno"
     }
    },
    "descontrole": {
     "icone": "img_icon_dark-phoenix.png",
     "cena": "fenix-negra-asas"
    }
   }
  },
  {
   "id": "magia",
   "nome": "Magia",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 4,
    "vigor": 2,
    "mobilidade": 5,
    "carisma": 1,
    "intelecto": 3
   },
   "poder": {
    "nome": "Discos do Limbo",
    "tipo": "utilidade",
    "efeito": "Viagem instantânea de ida e volta para a equipe inteira",
    "custo": "Cada uso enche a corrupção do Limbo; no 3º, ela descansa um turno"
   },
   "poderMaximo": {
    "nome": "Portal do Limbo",
    "efeito": "Fecha uma fenda na hora e traz de volta para a base todos os heróis em trânsito"
   },
   "episodioEntrada": 3,
   "icone": "img_icon_magik.png"
  },
  {
   "id": "psylocke",
   "nome": "Psylocke",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 4,
    "vigor": 2,
    "mobilidade": 4,
    "carisma": 2,
    "intelecto": 3
   },
   "poder": {
    "nome": "Ninja psíquica",
    "tipo": "utilidade",
    "efeito": "Ninguém da equipe dela sai ferido de uma missão",
    "custo": "Precisa de descanso extra depois de proteger alguém"
   },
   "poderMaximo": {
    "nome": "Dança das lâminas",
    "efeito": "Acerta automaticamente todos os eventos de escolha das missões em andamento"
   },
   "episodioEntrada": 4,
   "icone": "img_icon_retro-x-uniform.png"
  },
  {
   "id": "tempestade",
   "nome": "Tempestade",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 3,
    "vigor": 3,
    "mobilidade": 4,
    "carisma": 3,
    "intelecto": 3
   },
   "poder": {
    "nome": "Senhora do clima",
    "tipo": "situacional",
    "efeito": "+2 em incêndios, enchentes e desastres; ignora penalidades de clima",
    "custo": "-1 em Combate em lugares fechados (claustrofobia)"
   },
   "poderMaximo": {
    "nome": "Fúria da natureza",
    "efeito": "+20% em todas as missões em andamento no mapa"
   },
   "episodioEntrada": 2,
   "icone": "img_icon_storm.png"
  },
  {
   "id": "wolverine",
   "nome": "Wolverine",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 5,
    "vigor": 5,
    "mobilidade": 2,
    "carisma": 1,
    "intelecto": 2
   },
   "poder": {
    "nome": "Fúria berserker",
    "tipo": "crescimento",
    "efeito": "Cada falha dá +1 em Combate até o fim do episódio; descansa na metade do tempo",
    "custo": "Às vezes ignora a ordem e vai para o chamado que ele quer"
   },
   "poderMaximo": {
    "nome": "Berserker total",
    "efeito": "Combate 10 e não se fere nessa missão; depois, descanso longo"
   },
   "episodioEntrada": 4,
   "icone": "img_icon_wolverine.png"
  },
  {
   "id": "namor",
   "nome": "Namor",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 5,
    "vigor": 4,
    "mobilidade": 2,
    "carisma": 2,
    "intelecto": 2
   },
   "poder": {
    "nome": "Rei dos mares",
    "tipo": "situacional",
    "efeito": "+2 em todos os atributos perto da água",
    "custo": "Em terra, -1 em tudo e pode recusar a missão"
   },
   "poderMaximo": {
    "nome": "Imperius Rex",
    "efeito": "Perto da água, sucesso garantido; em terra, Combate 10 nessa missão"
   },
   "episodioEntrada": 3,
   "icone": "img_icon_namor.png"
  },
  {
   "id": "feiticeira",
   "nome": "Feiticeira Escarlate",
   "funcaoRivals": "Duelista",
   "atributos": {
    "combate": 4,
    "vigor": 1,
    "mobilidade": 2,
    "carisma": 3,
    "intelecto": 5
   },
   "poder": {
    "nome": "Magia do caos",
    "tipo": "risco",
    "efeito": "Uma vez por turno, transforma uma falha em sucesso",
    "custo": "Sorteia um efeito colateral: alguém se fere, civis em pânico ou um chamado novo surge"
   },
   "poderMaximo": {
    "nome": "Realidade alterada",
    "efeito": "Apaga um chamado como se nunca tivesse existido, mas depois surge outro, mais difícil"
   },
   "episodioEntrada": 6,
   "icone": "img_icon_scarlet-witch.png"
  },
  {
   "id": "deadpool",
   "nome": "Deadpool",
   "funcaoRivals": "Várias",
   "atributos": {
    "combate": 4,
    "vigor": 5,
    "mobilidade": 3,
    "carisma": 2,
    "intelecto": 1
   },
   "poder": {
    "nome": "Quarta parede",
    "tipo": "risco",
    "efeito": "Uma vez por turno, refaz um evento de escolha; nunca se fere",
    "custo": "1 vez em 4, ele foge do roteiro e escolhe sozinho"
   },
   "poderMaximo": {
    "nome": "Pega a câmera",
    "efeito": "Refaz do zero uma missão que falhou neste turno"
   },
   "episodioEntrada": 2,
   "icone": "img_icon_deadpool.png"
  },
  {
   "id": "gambit",
   "nome": "Gambit",
   "funcaoRivals": "Estrategista",
   "atributos": {
    "combate": 3,
    "vigor": 2,
    "mobilidade": 3,
    "carisma": 4,
    "intelecto": 3
   },
   "poder": {
    "nome": "Tudo ou nada",
    "tipo": "risco",
    "efeito": "Ativado, a chance de sucesso vira 50%, sejam quais forem os atributos",
    "custo": "Ótimo em missões impossíveis, péssimo em missões fáceis"
   },
   "poderMaximo": {
    "nome": "Royal flush",
    "efeito": "A missão vira sucesso garantido; depois ele descansa o dobro do tempo"
   },
   "episodioEntrada": 2,
   "icone": "img_icon_gambit.png"
  },
  {
   "id": "jubileu",
   "nome": "Jubileu",
   "funcaoRivals": "Estrategista",
   "atributos": {
    "combate": 2,
    "vigor": 2,
    "mobilidade": 3,
    "carisma": 5,
    "intelecto": 3
   },
   "poder": {
    "nome": "Aprendiz rápida",
    "tipo": "crescimento",
    "efeito": "+1 num atributo a cada missão bem-sucedida",
    "custo": "Começa fraca e falha muito no início"
   },
   "poderMaximo": {
    "nome": "Show de fogos",
    "efeito": "Todos os heróis da missão ganham +2 em Carisma e Mobilidade"
   },
   "episodioEntrada": 1,
   "icone": "img_icon_jubilee.png"
  },
  {
   "id": "noturno",
   "nome": "Noturno",
   "funcaoRivals": "Estrategista",
   "atributos": {
    "combate": 2,
    "vigor": 2,
    "mobilidade": 5,
    "carisma": 3,
    "intelecto": 3
   },
   "poder": {
    "nome": "Bamf",
    "tipo": "utilidade",
    "efeito": "Pode sair de uma missão no meio e chegar instantâneo em outra",
    "custo": "A missão que ele deixou perde os atributos dele"
   },
   "poderMaximo": {
    "nome": "Bamf de resgate",
    "efeito": "Chega instantâneo a um chamado prestes a expirar e congela o timer dele"
   },
   "episodioEntrada": 1,
   "icone": "img_icon_nightcrawler.png"
  }
 ],
 "convidados": [
  {
   "id": "homem-aranha",
   "nome": "Homem-Aranha",
   "atributos": {
    "combate": 3,
    "vigor": 3,
    "mobilidade": 4,
    "carisma": 3,
    "intelecto": 4
   },
   "poderMaximo": {
    "nome": "Sentido aranha",
    "efeito": "Mostra os próximos 3 chamados antes de eles aparecerem"
   },
   "episodios": [
    2,
    8
   ],
   "icone": "img_icon_spider-man-brand-new-day.png",
   "iconeCivil": "img_icon_peter-parker-the-photographer.png",
   "barraCheiaAoEntrar": true,
   "ganhaXP": false
  },
  {
   "id": "tocha-humana",
   "nome": "Tocha Humana",
   "atributos": {
    "combate": 4,
    "vigor": 3,
    "mobilidade": 5,
    "carisma": 3,
    "intelecto": 2
   },
   "poderMaximo": {
    "nome": "Supernova",
    "efeito": "Sucesso garantido numa missão, mas ele gasta todo o fogo e vai embora logo depois"
   },
   "episodios": [
    3,
    8
   ],
   "icone": "img_icon_sunny-sizzler.png",
   "barraCheiaAoEntrar": true,
   "ganhaXP": false
  }
 ],
 "afinidades": {
  "escala": [
   -3,
   3
  ],
  "porNivel": 0.05,
  "pares": [
   {
    "a": "ciclope",
    "b": "jean",
    "inicio": 2
   },
   {
    "a": "gambit",
    "b": "vampira",
    "inicio": 2
   },
   {
    "a": "noturno",
    "b": "vampira",
    "inicio": 2
   },
   {
    "a": "wolverine",
    "b": "noturno",
    "inicio": 2
   },
   {
    "a": "namor",
    "b": "emma",
    "inicio": 2
   },
   {
    "a": "wolverine",
    "b": "jubileu",
    "inicio": 1
   },
   {
    "a": "tempestade",
    "b": "gambit",
    "inicio": 1
   },
   {
    "a": "vampira",
    "b": "magneto",
    "inicio": 1
   },
   {
    "a": "feiticeira",
    "b": "magneto",
    "inicio": 1
   },
   {
    "a": "namor",
    "b": "ciclope",
    "inicio": 1
   },
   {
    "a": "jean",
    "b": "wolverine",
    "inicio": 1
   },
   {
    "a": "jean",
    "b": "vampira",
    "inicio": -1
   },
   {
    "a": "deadpool",
    "b": "wolverine",
    "inicio": -1
   },
   {
    "a": "ciclope",
    "b": "wolverine",
    "inicio": -2
   },
   {
    "a": "jean",
    "b": "emma",
    "inicio": -2
   },
   {
    "a": "homem-aranha",
    "b": "wolverine",
    "inicio": 2
   },
   {
    "a": "homem-aranha",
    "b": "deadpool",
    "inicio": 1
   },
   {
    "a": "homem-aranha",
    "b": "noturno",
    "inicio": 1
   },
   {
    "a": "homem-aranha",
    "b": "tocha-humana",
    "inicio": 2
   },
   {
    "a": "tocha-humana",
    "b": "jubileu",
    "inicio": 1
   },
   {
    "a": "tocha-humana",
    "b": "tempestade",
    "inicio": -1
   },
   {
    "a": "tocha-humana",
    "b": "namor",
    "inicio": -1
   }
  ],
  "regrasEspeciais": [
   "Emma Frost começa com -1 com qualquer X-Man ao entrar",
   "Jean + Wolverine perdem o bônus se o Ciclope estiver na mesma missão"
  ]
 },
 "episodio": {
  "episodio": 2,
  "local": "Nova York",
  "mapa": "nova-york",
  "plantao": {
   "inicio": "18:00",
   "fim": "02:00",
   "duracaoSegundos": 600
  },
  "equipeInicial": [
   "jubileu",
   "noturno",
   "vampira"
  ],
  "base": [
   1180,
   640
  ],
  "chamados": [
   {
    "id": "diabinho-metro",
    "titulo": "Diabinho no metrô",
    "tipo": "ameaca",
    "quem": "Maquinista",
    "handle": "@LINHAQ",
    "categoria": "AMEAÇA",
    "fala": "Tem um bicho pequeno, vermelho e com chifre roendo os cabos da linha Q!",
    "falaExtra": "O trem parou no túnel e o pessoal está começando a ficar nervoso.",
    "requisitos": [
     "<b>Tirar</b> o demônio dos cabos",
     "<b>Religar</b> a linha sem fritar ninguém"
    ],
    "exige": [
     3,
     2,
     2,
     1,
     2
    ],
    "espacos": 1,
    "pos": [
     875,
     526
    ],
    "aparece": 5,
    "expira": 50,
    "silhueta": "assets/silhuetas/motorista.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1145.3,
      652.0
     ],
     [
      884.0,
      521.3
     ],
     [
      874.7,
      526.0
     ],
     [
      875,
      526
     ]
    ]
   },
   {
    "id": "assalto-hells-kitchen",
    "titulo": "Assalto em Hell's Kitchen",
    "tipo": "crime",
    "quem": "Policial",
    "handle": "@NYPD_HK",
    "categoria": "CRIME",
    "fala": "Três caras levaram tudo de uma joalheria enquanto todo mundo olhava os bichos com chifre!",
    "falaExtra": "Foram para o norte num carro preto. A gente não alcança, mandem alguém rápido!",
    "requisitos": [
     "<b>Alcançar</b> o carro de fuga",
     "<b>Recuperar</b> as joias"
    ],
    "exige": [
     3,
     2,
     3,
     2,
     1
    ],
    "espacos": 1,
    "pos": [
     819,
     386
    ],
    "aparece": 25,
    "expira": 50,
    "silhueta": "assets/silhuetas/policial.png",
    "voz": "f",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1220.0,
      614.7
     ],
     [
      828.0,
      418.7
     ],
     [
      865.3,
      400.0
     ],
     [
      818.7,
      376.7
     ],
     [
      819,
      386
     ]
    ]
   },
   {
    "id": "incendio-harlem",
    "titulo": "Incêndio no Harlem",
    "tipo": "desastre",
    "quem": "Bombeiro",
    "handle": "@FDNY_HARLEM",
    "categoria": "DESASTRE",
    "fala": "Uns demônios de fogo entraram num prédio residencial e o terceiro andar já está tomado.",
    "falaExtra": "A mangueira não alcança tão alto. Só se chovesse em cima desse prédio!",
    "requisitos": [
     "<b>Tirar</b> os moradores do prédio",
     "<b>Conter</b> o fogo antes que se espalhe"
    ],
    "exige": [
     2,
     4,
     3,
     2,
     1
    ],
    "espacos": 2,
    "pos": [
     445,
     293
    ],
    "aparece": 50,
    "expira": 55,
    "silhueta": "assets/silhuetas/bombeiro.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1108.0,
      670.7
     ],
     [
      389.3,
      311.3
     ],
     [
      426.7,
      292.7
     ],
     [
      445.3,
      302.0
     ],
     [
      445,
      293
     ]
    ]
   },
   {
    "id": "metro-times-square",
    "titulo": "Civis presos no metrô",
    "tipo": "resgate",
    "quem": "Segurança",
    "handle": "@METRONY",
    "categoria": "RESGATE",
    "fala": "Tem uns bichos com chifre na plataforma e trinta pessoas presas num vagão!",
    "falaExtra": "Os túneis estão bloqueados dos dois lados, ninguém consegue entrar a pé.",
    "requisitos": [
     "<b>Alcançar</b> o vagão preso no meio do túnel",
     "<b>Acalmar</b> as trinta pessoas em pânico"
    ],
    "exige": [
     1,
     2,
     5,
     3,
     1
    ],
    "espacos": 2,
    "pos": [
     728,
     464
    ],
    "aparece": 80,
    "expira": 55,
    "silhueta": "assets/silhuetas/seguranca.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1145.3,
      652.0
     ],
     [
      753.3,
      456.0
     ],
     [
      725.3,
      470.0
     ],
     [
      728,
      464
     ]
    ]
   },
   {
    "id": "fotografo",
    "titulo": "Fotógrafo encurralado",
    "tipo": "resgate",
    "quem": "Fotógrafo",
    "handle": "@CLARIMDIARIO",
    "categoria": "RESGATE",
    "fala": "Oi, é... eu fui tirar umas fotos dos demônios e agora estou meio cercado num beco de Midtown.",
    "falaExtra": "Não é nada demais! Mas se puderem mandar alguém, eu agradeço. E rápido, de preferência.",
    "requisitos": [
     "<b>Proteger</b> o fotógrafo",
     "<b>Espantar</b> os demônios do beco"
    ],
    "exige": [
     3,
     2,
     3,
     2,
     2
    ],
    "espacos": 2,
    "pos": [
     905,
     300
    ],
    "aparece": 110,
    "expira": 50,
    "recruta": "homem-aranha",
    "aposMissao": "O fotógrafo agradeceu e sumiu quando a equipe se virou. Segundos depois, alguém de vermelho e azul apareceu balançando entre os prédios.",
    "silhueta": "assets/silhuetas/fotografo.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1220.0,
      614.7
     ],
     [
      762.7,
      386.0
     ],
     [
      893.3,
      320.7
     ],
     [
      905,
      300
     ]
    ]
   },
   {
    "id": "cassino",
    "titulo": "Cassino clandestino",
    "tipo": "social",
    "quem": "Informante",
    "handle": "@DESCONHECIDO",
    "categoria": "SOCIAL",
    "fala": "Sei de onde vêm os demônios, chérie. Venham até Chinatown e eu conto. Talvez.",
    "falaExtra": "Tragam alguém que saiba conversar. Ou que saiba perder no pôquer.",
    "requisitos": [
     "<b>Convencer</b> o informante a falar",
     "<b>Descobrir</b> a origem das fendas"
    ],
    "exige": [
     1,
     1,
     2,
     5,
     4
    ],
    "espacos": 1,
    "pos": [
     1033,
     577
    ],
    "aparece": 150,
    "expira": 55,
    "recruta": "gambit",
    "aposMissao": "O informante era o Gambit. Ele embaralhou as cartas, sorriu e disse que a equipe precisava de alguém com sorte.",
    "silhueta": "assets/silhuetas/dono-de-bar.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1182.7,
      633.3
     ],
     [
      1052.0,
      568.0
     ],
     [
      1033.3,
      577.3
     ],
     [
      1033,
      577
     ]
    ]
   },
   {
    "id": "tempestade-eletrica",
    "titulo": "Tempestade elétrica",
    "tipo": "desastre",
    "quem": "Meteorologista",
    "handle": "@NYWEATHER",
    "categoria": "DESASTRE",
    "fala": "Tem uma tempestade elétrica parada só em cima do Central Park. Isso não existe!",
    "falaExtra": "E tem alguém no meio dela. Voando.",
    "requisitos": [
     "<b>Chegar</b> ao centro da tempestade",
     "<b>Descobrir</b> quem está lá dentro"
    ],
    "exige": [
     1,
     3,
     3,
     1,
     3
    ],
    "espacos": 2,
    "pos": [
     599,
     356
    ],
    "aparece": 190,
    "expira": 55,
    "recruta": "tempestade",
    "aposMissao": "Era a Tempestade, segurando sozinha um bando de demônios voadores. Ela desceu das nuvens e voltou com a equipe.",
    "silhueta": "assets/silhuetas/pedestre.png",
    "voz": "f",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1220.0,
      614.7
     ],
     [
      622.7,
      316.0
     ],
     [
      599,
      356
     ]
    ]
   },
   {
    "id": "chimichangas",
    "titulo": "Homem de vermelho",
    "tipo": "ameaca",
    "quem": "Vendedor de cachorro-quente",
    "handle": "@HOTDOGDOJOE",
    "categoria": "AMEAÇA",
    "fala": "Tem um cara de máscara vermelha brigando com uns bichos com chifre. Ele disse que só para se alguém trouxer chimichangas.",
    "falaExtra": "Eu não sei se isso é com vocês ou com a polícia.",
    "requisitos": [
     "<b>Ajudar</b> o mascarado contra os demônios",
     "<b>Arrumar</b> umas chimichangas"
    ],
    "exige": [
     4,
     3,
     2,
     1,
     1
    ],
    "espacos": 1,
    "pos": [
     324,
     461
    ],
    "aparece": 230,
    "expira": 50,
    "recruta": "deadpool",
    "aposMissao": "O mascarado era o Deadpool. Ele comeu as chimichangas, olhou direto para a tela e disse que agora fazia parte da equipe.",
    "silhueta": "assets/silhuetas/seguranca.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1108.0,
      670.7
     ],
     [
      1042.7,
      638.0
     ],
     [
      1005.3,
      656.7
     ],
     [
      1052.0,
      680.0
     ],
     [
      977.3,
      717.3
     ],
     [
      930.7,
      694.0
     ],
     [
      893.3,
      712.7
     ],
     [
      370.7,
      451.3
     ],
     [
      333.3,
      470.0
     ],
     [
      324.0,
      465.3
     ],
     [
      324,
      461
     ]
    ]
   },
   {
    "id": "protesto",
    "titulo": "Protesto no Central Park",
    "tipo": "social",
    "quem": "Manifestante",
    "handle": "@MUTANTESNY",
    "categoria": "SOCIAL",
    "fala": "Um grupo antimutante cercou a gente no Central Park. Estão culpando os mutantes pelos demônios!",
    "falaExtra": "Se mandarem alguém para brigar, vai piorar. Mandem alguém para conversar.",
    "requisitos": [
     "<b>Acalmar</b> a multidão",
     "<b>Proteger</b> os mutantes que estão no parque"
    ],
    "exige": [
     1,
     1,
     1,
     6,
     3
    ],
    "espacos": 2,
    "pos": [
     650,
     318
    ],
    "aparece": 270,
    "expira": 55,
    "silhueta": "assets/silhuetas/manifestante.png",
    "voz": "f",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1220.0,
      614.7
     ],
     [
      632.0,
      320.7
     ],
     [
      650.7,
      311.3
     ],
     [
      650,
      318
     ]
    ]
   },
   {
    "id": "crianca-mutante",
    "titulo": "Criança mutante",
    "tipo": "resgate",
    "quem": "Mãe preocupada",
    "handle": "@MAEDOLUCAS",
    "categoria": "RESGATE",
    "fala": "Meu filho começou a soltar faíscas pelas mãos e não consegue parar!",
    "falaExtra": "Ele está com medo de machucar alguém. Por favor, venham rápido.",
    "requisitos": [
     "<b>Acalmar</b> o menino",
     "<b>Ensinar</b> ele a controlar o poder"
    ],
    "exige": [
     0,
     2,
     2,
     4,
     3
    ],
    "espacos": 1,
    "pos": [
     380,
     525
    ],
    "aparece": 310,
    "expira": 55,
    "silhueta": "assets/silhuetas/mae.png",
    "voz": "f",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1108.0,
      670.7
     ],
     [
      1042.7,
      638.0
     ],
     [
      1005.3,
      656.7
     ],
     [
      1052.0,
      680.0
     ],
     [
      977.3,
      717.3
     ],
     [
      930.7,
      694.0
     ],
     [
      893.3,
      712.7
     ],
     [
      501.3,
      516.7
     ],
     [
      426.7,
      554.0
     ],
     [
      380.0,
      530.7
     ],
     [
      380,
      525
     ]
    ]
   },
   {
    "id": "onibus",
    "titulo": "Ônibus sem freio",
    "tipo": "resgate",
    "quem": "Motorista",
    "handle": "@MTA_BUS",
    "categoria": "RESGATE",
    "fala": "Estou descendo a Broadway sem freio, com um ônibus cheio de crianças, e tem demônio atrás!",
    "falaExtra": "Ninguém alcança a gente entre esses prédios. Só se alguém amarrasse o ônibus lá de cima!",
    "requisitos": [
     "<b>Parar</b> o ônibus",
     "<b>Afastar</b> os demônios"
    ],
    "exige": [
     2,
     5,
     3,
     1,
     1
    ],
    "espacos": 2,
    "pos": [
     960,
     470
    ],
    "aparece": 350,
    "expira": 50,
    "silhueta": "assets/silhuetas/motorista.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1220.0,
      614.7
     ],
     [
      958.7,
      484.0
     ],
     [
      968.0,
      479.3
     ],
     [
      960,
      470
     ]
    ]
   },
   {
    "id": "hospital",
    "titulo": "Hospital sem energia",
    "tipo": "resgate",
    "quem": "Enfermeira",
    "handle": "@HKGENERAL",
    "categoria": "RESGATE",
    "fala": "A energia caiu e tem demônios nos corredores. Os aparelhos da UTI estão na bateria.",
    "falaExtra": "Precisamos de alguém que saiba religar o gerador. E rápido.",
    "requisitos": [
     "<b>Religar</b> o gerador",
     "<b>Proteger</b> os pacientes"
    ],
    "exige": [
     2,
     2,
     2,
     2,
     5
    ],
    "espacos": 2,
    "pos": [
     775,
     425
    ],
    "aparece": 390,
    "expira": 55,
    "silhueta": "assets/silhuetas/enfermeira.png",
    "voz": "f",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1182.7,
      633.3
     ],
     [
      772.0,
      428.0
     ],
     [
      775,
      425
     ]
    ]
   },
   {
    "id": "fenda-chinatown",
    "titulo": "Fenda em Chinatown",
    "tipo": "ameaca",
    "quem": "Comerciante",
    "handle": "@CANALST",
    "categoria": "AMEAÇA",
    "fala": "Abriu um buraco brilhante no meio da rua e não para de sair bicho de dentro!",
    "falaExtra": "Já fechei a loja. A rua inteira está correndo.",
    "requisitos": [
     "<b>Conter</b> os demônios na rua",
     "<b>Isolar</b> a fenda até alguém saber fechá-la"
    ],
    "exige": [
     4,
     3,
     2,
     1,
     3
    ],
    "espacos": 3,
    "pos": [
     1000,
     615
    ],
    "aparece": 430,
    "expira": 55,
    "silhueta": "assets/silhuetas/pedestre.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1108.0,
      670.7
     ],
     [
      996.0,
      614.7
     ],
     [
      1000,
      615
     ]
    ]
   },
   {
    "id": "demonio-gigante",
    "titulo": "Demônio gigante",
    "tipo": "ameaca",
    "quem": "Turista",
    "handle": "@IHEARTNY",
    "categoria": "AMEAÇA",
    "fala": "Tem um demônio do tamanho de um prédio na Times Square! Eu estou filmando tudo!",
    "falaExtra": "Ele acabou de comer um outdoor.",
    "requisitos": [
     "<b>Derrubar</b> o demônio",
     "<b>Tirar</b> os curiosos da praça"
    ],
    "exige": [
     6,
     5,
     2,
     1,
     2
    ],
    "espacos": 3,
    "pos": [
     760,
     395
    ],
    "aparece": 470,
    "expira": 55,
    "silhueta": "assets/silhuetas/pedestre.png",
    "voz": "f",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1182.7,
      633.3
     ],
     [
      725.3,
      404.7
     ],
     [
      753.3,
      390.7
     ],
     [
      760,
      395
     ]
    ]
   },
   {
    "id": "demonio-alfa",
    "titulo": "Demônio-alfa",
    "tipo": "chefe",
    "quem": "Professor Xavier",
    "handle": "@CEREBRO",
    "categoria": "CHEFE",
    "fala": "O Cérebro detectou uma assinatura enorme no Central Park. É o que está puxando os outros.",
    "falaExtra": "Mandem os melhores. Todos os que puderem.",
    "requisitos": [
     "<b>Enfrentar</b> o demônio-alfa",
     "<b>Impedir</b> que a fenda cresça"
    ],
    "exige": [
     6,
     6,
     4,
     2,
     4
    ],
    "espacos": 4,
    "pos": [
     575,
     370
    ],
    "aparece": 520,
    "expira": 70,
    "retrato": "assets/icons/img_icon_xavier.png",
    "voz": "m",
    "rota": [
     [
      1180,
      640
     ],
     [
      1173.3,
      638.0
     ],
     [
      1108.0,
      670.7
     ],
     [
      557.3,
      395.3
     ],
     [
      575,
      370
     ]
    ]
   }
  ],
  "baseNome": "Estação City Hall",
  "baseTexto": "A estação de metrô City Hall está fechada desde 1945, mas os túneis dela ainda se ligam aos túneis dos Morlocks. Callisto deixou o Professor montar ali uma base em troca de uma coisa: os demônios estão subindo pelo metrô, e quem mora lá embaixo é o primeiro a sofrer. Os heróis saem da estação para cada chamado e voltam para ela para descansar."
 },
 "vozes": {
  "jubileu": {
   "despacho": [
    "assets/audio/jubileu/fala_052.mp3",
    "assets/audio/jubileu/fala_081.mp3",
    "assets/audio/jubileu/fala_252.mp3",
    "assets/audio/jubileu/fala_305.mp3",
    "assets/audio/jubileu/fala_311.mp3",
    "assets/audio/jubileu/fala_350.mp3",
    "assets/audio/jubileu/fala_371.mp3"
   ],
   "chegada": [],
   "sucesso": [
    "assets/audio/jubileu/fala_069.mp3",
    "assets/audio/jubileu/fala_126.mp3",
    "assets/audio/jubileu/fala_194.mp3",
    "assets/audio/jubileu/fala_266.mp3",
    "assets/audio/jubileu/fala_289.mp3",
    "assets/audio/jubileu/fala_341.mp3",
    "assets/audio/jubileu/fala_438.mp3"
   ],
   "falha": [
    "assets/audio/jubileu/fala_142.mp3",
    "assets/audio/jubileu/fala_173.mp3",
    "assets/audio/jubileu/fala_359.mp3",
    "assets/audio/jubileu/fala_494.mp3"
   ],
   "entrada": [],
   "inicio": [],
   "geral": []
  },
  "noturno": {
   "despacho": [
    "assets/audio/noturno/fala_067.mp3",
    "assets/audio/noturno/fala_302.mp3",
    "assets/audio/noturno/fala_313.mp3",
    "assets/audio/noturno/fala_366.mp3",
    "assets/audio/noturno/fala_460.mp3",
    "assets/audio/noturno/fala_505.mp3"
   ],
   "chegada": [],
   "sucesso": [
    "assets/audio/noturno/fala_112.mp3",
    "assets/audio/noturno/fala_288.mp3",
    "assets/audio/noturno/fala_299.mp3",
    "assets/audio/noturno/fala_306.mp3",
    "assets/audio/noturno/fala_316.mp3"
   ],
   "falha": [
    "assets/audio/noturno/fala_019.mp3",
    "assets/audio/noturno/fala_042.mp3",
    "assets/audio/noturno/fala_391.mp3",
    "assets/audio/noturno/fala_478.mp3",
    "assets/audio/noturno/fala_494.mp3"
   ],
   "entrada": [],
   "inicio": [],
   "geral": []
  },
  "vampira": {
   "despacho": [
    "assets/audio/vampira/fala_048.mp3",
    "assets/audio/vampira/fala_070.mp3",
    "assets/audio/vampira/fala_133.mp3",
    "assets/audio/vampira/fala_263.mp3",
    "assets/audio/vampira/fala_356.mp3",
    "assets/audio/vampira/fala_433.mp3"
   ],
   "chegada": [],
   "sucesso": [
    "assets/audio/vampira/fala_021.mp3",
    "assets/audio/vampira/fala_127.mp3",
    "assets/audio/vampira/fala_237.mp3",
    "assets/audio/vampira/fala_277.mp3",
    "assets/audio/vampira/fala_360.mp3",
    "assets/audio/vampira/fala_374.mp3"
   ],
   "falha": [
    "assets/audio/vampira/fala_057.mp3",
    "assets/audio/vampira/fala_116.mp3",
    "assets/audio/vampira/fala_245.mp3",
    "assets/audio/vampira/fala_337.mp3",
    "assets/audio/vampira/fala_419.mp3"
   ],
   "entrada": [],
   "inicio": [],
   "geral": []
  },
  "homem-aranha": {
   "despacho": [
    "assets/audio/homem-aranha/fala_027.mp3",
    "assets/audio/homem-aranha/fala_110.mp3",
    "assets/audio/homem-aranha/fala_138.mp3",
    "assets/audio/homem-aranha/fala_232.mp3",
    "assets/audio/homem-aranha/fala_261.mp3",
    "assets/audio/homem-aranha/fala_346.mp3"
   ],
   "chegada": [],
   "sucesso": [
    "assets/audio/homem-aranha/fala_091.mp3",
    "assets/audio/homem-aranha/fala_157.mp3",
    "assets/audio/homem-aranha/fala_206.mp3",
    "assets/audio/homem-aranha/fala_284.mp3",
    "assets/audio/homem-aranha/fala_327.mp3"
   ],
   "falha": [
    "assets/audio/homem-aranha/fala_001.mp3",
    "assets/audio/homem-aranha/fala_052.mp3",
    "assets/audio/homem-aranha/fala_055.mp3",
    "assets/audio/homem-aranha/fala_274.mp3",
    "assets/audio/homem-aranha/fala_301.mp3"
   ],
   "entrada": [
    "assets/audio/homem-aranha/fala_071.mp3"
   ],
   "inicio": [],
   "geral": []
  },
  "gambit": {
   "despacho": [
    "assets/audio/gambit/fala_097.mp3",
    "assets/audio/gambit/fala_099.mp3",
    "assets/audio/gambit/fala_145.mp3",
    "assets/audio/gambit/fala_162.mp3",
    "assets/audio/gambit/fala_188.mp3",
    "assets/audio/gambit/fala_248.mp3"
   ],
   "chegada": [],
   "sucesso": [
    "assets/audio/gambit/fala_026.mp3",
    "assets/audio/gambit/fala_103.mp3",
    "assets/audio/gambit/fala_158.mp3",
    "assets/audio/gambit/fala_202.mp3",
    "assets/audio/gambit/fala_218.mp3",
    "assets/audio/gambit/fala_228.mp3"
   ],
   "falha": [
    "assets/audio/gambit/fala_034.mp3",
    "assets/audio/gambit/fala_116.mp3",
    "assets/audio/gambit/fala_124.mp3",
    "assets/audio/gambit/fala_131.mp3",
    "assets/audio/gambit/fala_314.mp3",
    "assets/audio/gambit/fala_316.mp3"
   ],
   "entrada": [
    "assets/audio/gambit/fala_003.mp3"
   ],
   "inicio": [],
   "geral": []
  },
  "tempestade": {
   "despacho": [
    "assets/audio/tempestade/fala_036.mp3",
    "assets/audio/tempestade/fala_040.mp3",
    "assets/audio/tempestade/fala_141.mp3",
    "assets/audio/tempestade/fala_220.mp3",
    "assets/audio/tempestade/fala_224.mp3",
    "assets/audio/tempestade/fala_230.mp3"
   ],
   "chegada": [],
   "sucesso": [
    "assets/audio/tempestade/fala_108.mp3",
    "assets/audio/tempestade/fala_170.mp3",
    "assets/audio/tempestade/fala_193.mp3",
    "assets/audio/tempestade/fala_241.mp3",
    "assets/audio/tempestade/fala_260.mp3"
   ],
   "falha": [
    "assets/audio/tempestade/fala_166.mp3",
    "assets/audio/tempestade/fala_179.mp3",
    "assets/audio/tempestade/fala_188.mp3",
    "assets/audio/tempestade/fala_279.mp3"
   ],
   "entrada": [
    "assets/audio/tempestade/fala_114.mp3"
   ],
   "inicio": [],
   "geral": []
  },
  "deadpool": {
   "despacho": [
    "assets/audio/deadpool/fala_163.mp3",
    "assets/audio/deadpool/fala_184.mp3",
    "assets/audio/deadpool/fala_188.mp3",
    "assets/audio/deadpool/fala_325.mp3",
    "assets/audio/deadpool/fala_450.mp3",
    "assets/audio/deadpool/fala_530.mp3"
   ],
   "chegada": [],
   "sucesso": [
    "assets/audio/deadpool/fala_179.mp3",
    "assets/audio/deadpool/fala_250.mp3",
    "assets/audio/deadpool/fala_350.mp3",
    "assets/audio/deadpool/fala_376.mp3",
    "assets/audio/deadpool/fala_457.mp3",
    "assets/audio/deadpool/fala_524.mp3"
   ],
   "falha": [
    "assets/audio/deadpool/fala_219.mp3",
    "assets/audio/deadpool/fala_420.mp3",
    "assets/audio/deadpool/fala_580.mp3",
    "assets/audio/deadpool/fala_607.mp3"
   ],
   "entrada": [
    "assets/audio/deadpool/fala_315.mp3"
   ],
   "inicio": [],
   "geral": []
  },
  "xavier": {
   "despacho": [],
   "chegada": [],
   "sucesso": [],
   "falha": [],
   "entrada": [],
   "inicio": [
    "assets/audio/xavier/fala_011.mp3",
    "assets/audio/xavier/fala_045.mp3"
   ],
   "geral": []
  }
 },
 "mapa": {
  "imagem": "assets/mapas/nova-york.png",
  "largura": 2400,
  "altura": 1350
 }
};
