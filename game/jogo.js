// X-Men All Stars — protótipo da tela de despacho
(function () {
  'use strict';

  var D = window.DADOS, arq = window.ARQ;
  var SOM = window.SOM || { iniciar: function () { }, musica: function () { }, sfx: function () { }, falar: function () { }, calar: function () { }, heroi: function () { }, alternar: function () { return true; }, cfg: {} };
  var EP = D.episodio;
  var ATR = ['combate', 'vigor', 'mobilidade', 'carisma', 'intelecto'];
  var ATR_NOME = ['Combate', 'Vigor', 'Mobilidade', 'Carisma', 'Intelecto'];
  var DURACAO = EP.plantao.duracaoSegundos;         // 10 minutos reais
  var MIN_POR_SEG = 480 / DURACAO;                  // 18h às 2h = 480 minutos de jogo
  var T_MISSAO = 20, T_DESCANSO = 30;
  var XP_SUCESSO = 40, XP_FALHA = 10;
  var NIVEIS = [100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700];
  var AF = D.afinidades;

  var $ = function (s) { return document.querySelector(s); };
  var palco = $('#palco');

  // ---------- estado ----------
  var herois = {}, ordem = [];
  D.herois.concat(D.convidados).forEach(function (h) {
    herois[h.id] = {
      id: h.id, nome: h.nome, atr: ATR.map(function (a) { return h.atributos[a]; }),
      icone: arq('assets/icons/' + h.icone),
      corpo: arq('assets/full/' + h.icone.replace('img_icon_', 'img_')),
      poder: h.poder || null, poderMaximo: h.poderMaximo, convidado: !D.herois.some(function (x) { return x.id === h.id; }),
      xp: 0, nivel: 1, pontos: 0, status: 'livre', timer: 0, timerTotal: 0, chamado: null,
      ferido: false, fora: false, de: null, para: null
    };
  });
  EP.equipeInicial.forEach(function (id) { ordem.push(id); });

  // afinidades: os nomes do arquivo ("jean", "emma") viram os ids dos heróis ("jean-grey", "emma-frost")
  function idDe(n) { return herois[n] ? n : Object.keys(herois).filter(function (k) { return k.indexOf(n) === 0; })[0]; }
  var afinidade = {};
  function chavePar(a, b) { return a < b ? a + '|' + b : b + '|' + a; }
  AF.pares.forEach(function (p) {
    var a = idDe(p.a), b = idDe(p.b);
    if (a && b) afinidade[chavePar(a, b)] = p.inicio;
  });

  var chamados = EP.chamados.map(function (c) {
    return Object.assign({}, c, { estado: 'futuro', restante: 0, fase: null, prog: 0, ritmo: 0, equipe: [], info: null });
  });
  function especial(c) { return c.tipo === 'chefe' || !!c.recruta || !!c.especial; }

  var S = {
    t: 0, vel: 1, reputacao: 4, sucessos: 0, falhas: 0, perdidos: 0,
    janela: { tipo: 'intro' }, selecao: [], fim: false
  };

  // ---------- utilidades ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function relogio(t) {
    var m = Math.floor(18 * 60 + t * MIN_POR_SEG) % (24 * 60);
    return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  }
  function seg(x) { x = Math.max(0, Math.ceil(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); }
  function pct(x) { return Math.round(x * 100) + '%'; }
  function atrDe(h) { return h.atr.map(function (v) { return Math.max(0, v - (h.ferido ? 1 : 0)); }); }
  function somaEquipe(ids) {
    var s = [0, 0, 0, 0, 0];
    ids.forEach(function (id) { atrDe(herois[id]).forEach(function (v, i) { s[i] += v; }); });
    return s;
  }
  function paresDe(ids) {
    var out = [];
    for (var i = 0; i < ids.length; i++) for (var j = i + 1; j < ids.length; j++) {
      var k = chavePar(ids[i], ids[j]);
      if (afinidade[k]) out.push({ a: ids[i], b: ids[j], nivel: afinidade[k], bonus: afinidade[k] * AF.porNivel });
    }
    return out;
  }
  // área do pentágono com os valores em cada ponta
  function area(v) { var a = 0; for (var i = 0; i < 5; i++) a += v[i] * v[(i + 1) % 5]; return a; }
  // chance = quanto da área do gráfico exigido a equipe preenche, mais ou menos as afinidades
  function chanceDe(c, ids) {
    var t = somaEquipe(ids);
    var cobre = c.exige.map(function (r, i) { return Math.min(t[i], r); });
    var cobertura = area(c.exige) ? area(cobre) / area(c.exige) : 0, pares = paresDe(ids);
    var total = cobertura + pares.reduce(function (a, p) { return a + p.bonus; }, 0);
    return { cobertura: cobertura, pares: pares, total: Math.max(0.05, Math.min(1, total)), soma: t };
  }
  // rota pelas ruas (gerada por tools/gerar_rotas.py); sem rota, linha reta
  var ABAIXO = 54; // os heróis ficam logo abaixo do marcador do chamado
  function rotaDe(c) {
    var r = c.rota && c.rota.length > 1 ? c.rota.slice(0, -1) : [EP.base];
    return r.concat([[c.pos[0], c.pos[1] + ABAIXO]]);
  }
  function comprimento(r) { var t = 0; for (var i = 1; i < r.length; i++) t += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); return t; }
  // ponto a uma fração f do caminho; devolve também o resto da rota a partir dele
  function pontoNaRota(r, f) {
    var alvo = Math.max(0, Math.min(1, f)) * comprimento(r), andou = 0;
    for (var i = 1; i < r.length; i++) {
      var d = Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]);
      if (andou + d >= alvo || i === r.length - 1) {
        var k = d ? Math.min(1, (alvo - andou) / d) : 1;
        var p = [r[i - 1][0] + (r[i][0] - r[i - 1][0]) * k, r[i - 1][1] + (r[i][1] - r[i - 1][1]) * k];
        return { p: p, resto: [p].concat(r.slice(i)) };
      }
      andou += d;
    }
    return { p: r[r.length - 1], resto: [r[r.length - 1]] };
  }
  function faixaViagem(c, ids) {
    var t = ids.map(function (id) { return viagemDe(c, [id]); }), a = Math.min.apply(null, t), b = Math.max.apply(null, t);
    return Math.ceil(a) === Math.ceil(b) ? seg(a) : seg(a) + '–' + seg(b);
  }
  function viagemDe(c, ids) {
    var dist = Math.min(1, comprimento(rotaDe(c)) / 1100);
    var mob = ids.reduce(function (a, id) { return a + atrDe(herois[id])[2]; }, 0) / Math.max(1, ids.length);
    return Math.max(4, (6 + 26 * dist) * (1.3 - 0.1 * mob));
  }
  function pentagono(vals, max, cx, cy, r) {
    return vals.map(function (v, i) {
      var a = (-90 + i * 72) * Math.PI / 180, k = r * Math.min(v, max) / max;
      return (cx + k * Math.cos(a)).toFixed(1) + ',' + (cy + k * Math.sin(a)).toFixed(1);
    }).join(' ');
  }
  function aviso(texto, classe, img) {
    var el = document.createElement('div');
    el.className = 'aviso ' + (classe || '');
    el.innerHTML = (img ? '<img src="' + img + '" alt="">' : '') + '<span>' + texto + '</span>';
    $('#avisos').prepend(el);
    setTimeout(function () { el.remove(); }, 5000);
  }
  function nivelDe(xp) { var n = 1; NIVEIS.forEach(function (t) { if (xp >= t) n++; }); return n; }
  function nomes(ids) {
    var n = ids.map(function (id) { return herois[id].nome; });
    return n.length > 1 ? n.slice(0, -1).join(', ') + ' e ' + n[n.length - 1] : n[0];
  }

  // ---------- simulação ----------
  function passo(dt) {
    if (S.janela || S.fim) return;
    dt *= S.vel;
    if (!dt) return;
    S.t += dt;

    chamados.forEach(function (c) {
      if (c.estado === 'futuro' && S.t >= c.aparece && S.t < DURACAO) {
        c.estado = 'aberto'; c.restante = c.expira;
        SOM.sfx(especial(c) ? 'especial' : 'chamado');
        aviso((especial(c) ? 'Chamado especial: ' : 'Novo chamado: ') + '<b>' + esc(c.titulo) + '</b>', especial(c) ? 'ouro' : '');
      } else if (c.estado === 'aberto') {
        c.restante -= dt;
        if (c.restante <= 0) perder(c, 'Ninguém atendeu: ');
      } else if (c.estado === 'andamento') {
        // a missão só anda com quem já chegou; com metade da equipe, anda na metade da velocidade
        var chegaram = c.equipe.filter(function (id) { return herois[id].status === 'missao'; }).length;
        c.ritmo = chegaram / c.equipe.length;
        if (chegaram) { c.fase = 'missao'; c.prog += dt * c.ritmo; }
        if (c.prog >= T_MISSAO) {
          // a missão acabou: os heróis esperam o Professor ver o resultado
          c.estado = 'resultado'; c.info = chanceDe(c, c.equipe);
          c.equipe.forEach(function (id) { herois[id].status = 'aguardando'; });
          SOM.sfx('resultado');
          aviso('Resultado pronto: <b>' + esc(c.titulo) + '</b>', 'bom', herois[c.equipe[0]].icone);
        } else if (chegaram) {
          c.equipe.forEach(function (id) { var h = herois[id]; if (h.status === 'missao') h.timer = (T_MISSAO - c.prog) / c.ritmo; });
        }
      }
    });

    ordem.forEach(function (id) {
      var h = herois[id];
      if (h.status === 'missao') return;
      if (h.status === 'ida') {
        h.timer -= dt;
        if (h.timer <= 0) { h.status = 'missao'; h.timer = 0; SOM.sfx('chegou'); }
        return;
      }
      if (h.status !== 'volta' && h.status !== 'descanso') return;
      h.timer -= dt;
      if (h.timer <= 0) {
        if (h.status === 'volta') {
          if (h.fora) { h.status = 'fora'; h.timer = 0; }
          else { h.status = 'descanso'; h.timer = h.timerTotal = T_DESCANSO; }
        } else h.status = 'livre';
      }
    });

    if (S.t >= DURACAO) {
      chamados.forEach(function (c) { if (c.estado === 'aberto') perder(c, 'O plantão acabou: '); else if (c.estado === 'futuro') c.estado = 'fora'; });
      var ativo = chamados.some(function (c) { return c.estado === 'andamento' || c.estado === 'resultado'; });
      if (!ativo) { S.fim = true; S.janela = { tipo: 'fim' }; SOM.musica(false); }
    }
  }

  function perder(c, motivo) {
    c.estado = 'perdido'; S.perdidos++;
    S.reputacao = Math.max(0, S.reputacao - 1);
    aviso(motivo + '<b>' + esc(c.titulo) + '</b>', 'ruim');
  }

  function despachar(c) {
    var ids = S.selecao.slice();
    c.estado = 'andamento'; c.equipe = ids;
    c.fase = 'ida'; c.prog = 0; c.ritmo = 0;
    ids.forEach(function (id, i) { var h = herois[id]; h.status = 'ida'; h.timer = h.timerTotal = viagemDe(c, [id]); h.chamado = c.id; h.rota = rotaDe(c); h.ordemNaFila = i; h.off = (i - (ids.length - 1) / 2) * 30; });
    S.selecao = []; S.janela = null;
    SOM.calar(); SOM.sfx('despacho');
  }

  // sorteio do resultado; a roleta só mostra o que já foi decidido
  function sortear(c) {
    var r = Math.random(), ok = r < c.info.total;
    var res = { r: r, ok: ok, xp: [], subiu: [], ferido: null, fora: null, afin: [] };
    if (ok) { S.sucessos++; if (c.tipo === 'chefe') S.reputacao = Math.min(5, S.reputacao + 1); }
    else {
      S.falhas++;
      var id = c.equipe[Math.floor(Math.random() * c.equipe.length)], h = herois[id];
      if (h.ferido) { h.fora = true; res.fora = id; } else { h.ferido = true; res.ferido = id; }
    }
    c.equipe.forEach(function (id) {
      var h = herois[id];
      if (h.convidado) return;
      var antes = h.nivel, ganho = ok ? XP_SUCESSO : XP_FALHA;
      h.xp += ganho; h.nivel = nivelDe(h.xp); h.pontos += h.nivel - antes;
      res.xp.push(id);
      if (h.nivel > antes) res.subiu.push(id);
    });
    res.ganho = ok ? XP_SUCESSO : XP_FALHA;
    c.info.pares.forEach(function (p) {
      var k = chavePar(p.a, p.b), antes = afinidade[k];
      afinidade[k] = Math.max(AF.escala[0], Math.min(AF.escala[1], antes + (ok ? 0.5 : -0.5)));
      if (afinidade[k] !== antes) res.afin.push({ a: p.a, b: p.b, subiu: afinidade[k] > antes });
    });
    c.res = res;
    return res;
  }

  function concluir(c) {
    var res = c.res;
    c.estado = 'concluido'; c.sucesso = res.ok;
    var volta = viagemDe(c, c.equipe);
    c.equipe.forEach(function (id) {
      var h = herois[id];
      h.status = 'volta'; h.timer = h.timerTotal = volta; h.chamado = null; h.rota = rotaDe(c).slice().reverse();
    });
    res.subiu.forEach(function (id) { aviso('<b>' + esc(herois[id].nome) + '</b> subiu para o nível ' + herois[id].nivel + '!', 'ouro', herois[id].icone); });
    if (res.subiu.length) SOM.sfx('nivel');
    S.janela = null;
    if (res.ok && c.recruta) {
      var novo = herois[c.recruta];
      if (ordem.indexOf(novo.id) < 0) ordem.push(novo.id);
      novo.entrou = true;
      S.janela = { tipo: 'historia', titulo: novo.convidado ? novo.nome + ' entrou como convidado!' : novo.nome + ' entrou na equipe!', texto: c.aposMissao, img: novo.corpo, imgReserva: novo.icone, voz: novo.id };
    } else if (!res.ok && c.recruta && ordem.indexOf(c.recruta) < 0) {
      // quem seria recrutado chega mesmo assim, só que sem a cena de vitória
      var n2 = herois[c.recruta]; ordem.push(n2.id); n2.entrou = true;
      S.janela = { tipo: 'historia', titulo: n2.nome + ' entrou mesmo assim', texto: 'A missão não saiu como planejado, mas ' + n2.nome + ' viu a equipe tentando e resolveu ajudar.', img: n2.corpo, imgReserva: n2.icone, voz: n2.id };
    }
  }

  // ---------- desenho: topo ----------
  function desenharTopo() {
    $('#relogio').textContent = relogio(S.t);
    $('#progresso').style.width = Math.min(100, S.t / DURACAO * 100) + '%';
    var rep = '';
    for (var i = 0; i < 5; i++) rep += '<div class="' + (i < S.reputacao ? 'on' : '') + '"></div>';
    $('#reputacao').innerHTML = rep;
  }

  // ---------- desenho: base, marcadores e heróis no mapa ----------
  function desenharBase() {
    var el = document.createElement('div');
    el.className = 'base';
    el.style.left = EP.base[0] + 'px'; el.style.top = EP.base[1] + 'px';
    el.innerHTML = '<span class="pino"><svg width="26" height="26" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="none" stroke="#7FD4FF" stroke-width="2.5"/><path d="M9 9 L25 25 M25 9 L9 25" stroke="#F2C14E" stroke-width="3.5" stroke-linecap="round"/></svg></span><span class="nome-base">' + esc(EP.baseNome || 'Base') + '</span>';
    $('#marcadores').appendChild(el);
  }

  var elMarcas = {};
  function desenharMarcas() {
    var vivos = {};
    chamados.forEach(function (c) {
      if (c.estado !== 'aberto' && c.estado !== 'andamento' && c.estado !== 'resultado') return;
      vivos[c.id] = true;
      var el = elMarcas[c.id];
      if (!el) {
        el = document.createElement('button');
        el.className = 'marca nova' + (especial(c) ? ' especial' : '');
        el.style.left = c.pos[0] + 'px'; el.style.top = c.pos[1] + 'px';
        el.innerHTML = '<span class="anel"></span><span class="miolo">!</span><span class="etiqueta"></span><span class="previa' + (c.pos[0] > 1150 ? ' esquerda' : '') + (c.pos[1] > 560 ? ' acima' : '') + '"></span>';
        el.addEventListener('click', function () { if (c.estado === 'resultado') abrirResultado(c); else abrirChamado(c); });
        $('#marcadores').appendChild(el); elMarcas[c.id] = el;
      }
      var anel = el.querySelector('.anel'), miolo = el.querySelector('.miolo'), et = el.querySelector('.etiqueta');
      desenharPrevia(c, el.querySelector('.previa'));
      el.classList.toggle('pronto', c.estado === 'resultado');
      if (c.estado === 'aberto') {
        var f = Math.max(0, c.restante / c.expira), cor = c.restante < 12 ? '#FF4D4D' : (especial(c) ? '#F2C14E' : '#FF9F43');
        anel.style.background = 'conic-gradient(' + cor + ' 0 ' + (f * 100) + '%, rgba(255,255,255,.15) ' + (f * 100) + '% 100%)';
        el.classList.toggle('expirando', c.restante < 12);
        el.classList.remove('despachado');
        if (miolo.textContent !== '!') miolo.textContent = '!';
        et.textContent = c.titulo + ' · ' + seg(c.restante);
        el.setAttribute('aria-label', c.titulo + ', ' + seg(c.restante));
      } else if (c.estado === 'andamento') {
        var g = Math.min(1, c.prog / T_MISSAO);
        anel.style.background = 'conic-gradient(#7FD4FF 0 ' + (g * 100) + '%, rgba(255,255,255,.15) ' + (g * 100) + '% 100%)';
        var faltam = c.equipe.filter(function (id) { return herois[id].status === 'ida'; });
        el.classList.add('despachado'); el.classList.remove('expirando');
        if (!miolo.querySelector('img')) miolo.innerHTML = '<img src="' + herois[c.equipe[0]].icone + '" alt="">';
        var primeiro = Math.min.apply(null, c.equipe.map(function (id) { return herois[id].status === 'ida' ? herois[id].timer : 0; }));
        et.textContent = c.fase === 'ida' ? 'A caminho · ' + seg(primeiro)
          : 'Em missão · ' + seg((T_MISSAO - c.prog) / Math.max(0.01, c.ritmo)) + (faltam.length ? ' · esperando ' + nomes(faltam) : '');
        el.setAttribute('aria-label', c.titulo + ', ' + et.textContent);
      } else {
        anel.style.background = '#3DD68C';
        el.classList.remove('despachado');
        if (miolo.textContent !== '?') miolo.textContent = '?';
        et.textContent = 'Ver resultado · ' + c.titulo;
        el.setAttribute('aria-label', 'Ver resultado de ' + c.titulo);
      }
    });
    Object.keys(elMarcas).forEach(function (id) { if (!vivos[id]) { elMarcas[id].remove(); delete elMarcas[id]; } });
  }

  // prévia ao passar o mouse: título, vagas, quem ligou e o tempo
  function desenharPrevia(c, el) {
    var chave = c.estado + '|' + c.equipe.join(',');
    if (el.dataset.chave !== chave) {
      el.dataset.chave = chave;
      var vagas = '';
      for (var i = 0; i < c.espacos; i++) {
        var id = c.estado === 'aberto' ? null : c.equipe[i];
        vagas += '<span class="pv-vaga">' + (id ? '<img src="' + herois[id].icone + '" alt="' + esc(herois[id].nome) + '">' : '') + '</span>';
      }
      var quem = c.retrato ? arq(c.retrato) : arq(c.silhueta);
      el.innerHTML = '<span class="pv-titulo" style="background:' + (especial(c) ? '#C99412' : (COR_TIPO[c.tipo] || '#1D5C86')) + '">' + esc(c.titulo) + '</span>' +
        '<span class="pv-corpo"><span class="pv-vagas">' + vagas + '</span><span class="pv-cena"><img src="' + quem + '" alt=""></span></span>' +
        '<span class="pv-rodape"><span class="pv-quem">' + esc(c.quem) + '</span><span class="pv-tempo mono"></span></span>';
    }
    var t = el.querySelector('.pv-tempo');
    t.textContent = c.estado === 'aberto' ? 'resta ' + seg(c.restante) : c.estado === 'resultado' ? 'resultado pronto' : c.fase === 'ida' ? 'a caminho' : 'em missão · ' + Math.round(c.prog / T_MISSAO * 100) + '%';
  }

  // fichas dos heróis andando pelas ruas, com a linha do caminho que falta (como um GPS)
  var elFichas = {};
  function linha(pts) { return pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function desenharFichas() {
    var vistos = {}, rotas = '';
    ordem.forEach(function (id) {
      var h = herois[id], el = elFichas[id], x, y;
      var viajando = (h.status === 'ida' || h.status === 'volta') && h.rota;
      var la = h.status === 'missao' || h.status === 'aguardando';
      if (!viajando && !la) return;
      var c = la ? chamados.filter(function (k) { return k.id === h.chamado; })[0] : null;
      if (la && !c) return;
      if (!el) {
        el = document.createElement('div'); el.className = 'ficha-mapa';
        el.innerHTML = '<img src="' + h.icone + '" alt="">';
        $('#fichas').appendChild(el); elFichas[id] = el;
      }
      vistos[id] = true;
      if (viajando) {
        var f = 1 - h.timer / Math.max(0.01, h.timerTotal);
        // a equipe anda em fila: quem vem atrás está um pouco para trás na rota
        var fila = (h.ordemNaFila || 0) * 22 / Math.max(1, comprimento(h.rota));
        var pr = pontoNaRota(h.rota, f - fila);
        x = pr.p[0] + (pr.resto.length === 1 ? (h.off || 0) : 0); y = pr.p[1];
        if (!h.ordemNaFila) rotas += '<polyline class="gps ' + h.status + '" points="' + linha(pr.resto) + '"/>' +
          '<circle class="gps-fim ' + h.status + '" cx="' + h.rota[h.rota.length - 1][0] + '" cy="' + h.rota[h.rota.length - 1][1] + '" r="7"/>';
      } else {
        x = c.pos[0] + (h.off || 0); y = c.pos[1] + ABAIXO;
      }
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      el.classList.toggle('volta', h.status === 'volta');
      el.classList.toggle('na-missao', !!la);
    });
    $('#rotas').innerHTML = rotas;
    Object.keys(elFichas).forEach(function (id) { if (!vistos[id]) { elFichas[id].remove(); delete elFichas[id]; } });
  }

  // ---------- desenho: cartas ----------
  var FAIXAS = {
    ida: ['A CAMINHO', '#9B7BFF', '#140C33'], missao: ['EM MISSÃO', '#3FB8E8', '#06223A'],
    aguardando: ['RESULTADO', '#3DD68C', '#04210F'],
    volta: ['VOLTANDO À BASE', '#FF9F43', '#2A1405'], descanso: ['DESCANSANDO', '#4A5788', '#DDE6FF'],
    fora: ['FORA DE COMBATE', '#3A3F55', '#C9CEE0']
  };
  var elCartas = {};
  function desenharCartas() {
    ordem.forEach(function (id) {
      var h = herois[id], el = elCartas[id];
      if (!el) {
        el = document.createElement('button');
        el.className = 'carta' + (h.convidado ? ' convidado' : '') + (h.entrou ? ' nova-entrada' : '');
        el.innerHTML = '<span class="faixa" hidden></span><span class="tempo mono" hidden></span>' +
          '<img class="retrato" src="' + h.icone + '" alt="">' +
          '<span class="ferida" hidden title="Ferido: −1 em todos os atributos">−1</span>' +
          '<span class="nivel"><svg width="30" height="30" viewBox="0 0 34 34" aria-hidden="true"><polygon points="17,2 32,13 26,31 8,31 2,13" fill="#0A1028" stroke="#9B7BFF" stroke-width="2"/><polygon class="xp" fill="#9B7BFF" points=""/></svg><b class="mono">' + h.nivel + '</b></span>' +
          '<span class="estrela" hidden><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z" fill="#2A1E02"/></svg></span>' +
          '<span class="nome">' + esc(h.nome) + '</span>';
        el.addEventListener('click', function () { clicarCarta(id); });
        $('#cartas').appendChild(el); elCartas[id] = el;
      }
      var fx = h.status !== 'livre' ? FAIXAS[h.status] : (h.convidado ? ['CONVIDADO', '#F2C14E', '#2A1E02'] : null);
      var faixa = el.querySelector('.faixa'), tempo = el.querySelector('.tempo');
      faixa.hidden = !fx;
      if (fx) { faixa.textContent = fx[0]; faixa.style.background = fx[1]; faixa.style.color = fx[2]; }
      var comTempo = h.status === 'ida' || h.status === 'missao' || h.status === 'volta' || h.status === 'descanso';
      tempo.hidden = !comTempo;
      if (comTempo) tempo.textContent = seg(h.timer);
      el.querySelector('.ferida').hidden = !h.ferido || h.fora;
      el.classList.toggle('ocupada', h.status !== 'livre');
      el.classList.toggle('fora', h.status === 'fora');
      el.classList.toggle('escolhida', S.selecao.indexOf(id) >= 0);
      el.querySelector('.estrela').hidden = !h.pontos;
      el.querySelector('.nivel b').textContent = h.nivel;
      var base = h.nivel > 1 ? NIVEIS[h.nivel - 2] : 0, prox = NIVEIS[h.nivel - 1] || base + 1;
      var f = h.convidado ? 1 : Math.max(0.12, Math.min(1, (h.xp - base) / (prox - base)));
      el.querySelector('.xp').setAttribute('points', [[17, 2], [32, 13], [26, 31], [8, 31], [2, 13]].map(function (p) {
        return (17 + (p[0] - 17) * f).toFixed(1) + ',' + (18 + (p[1] - 18) * f).toFixed(1);
      }).join(' '));
      el.setAttribute('aria-label', h.nome + (fx ? ', ' + fx[0].toLowerCase() : ', disponível') + (h.ferido && !h.fora ? ', ferido' : ''));
    });
  }

  function clicarCarta(id) {
    var h = herois[id], j = S.janela;
    if (j && j.tipo === 'chamado') {
      var c = j.c, i = S.selecao.indexOf(id);
      if (i >= 0) S.selecao.splice(i, 1);
      else if (h.status === 'livre' && S.selecao.length < c.espacos) { S.selecao.push(id); SOM.heroi(id, 'despacho'); }
      else if (h.status === 'fora') aviso(esc(h.nome) + ' está fora de combate até o fim do plantão.', 'ruim', h.icone);
      else if (h.status !== 'livre') aviso(esc(h.nome) + ' não está disponível agora.', 'ruim', h.icone);
      else aviso('Este chamado só tem ' + c.espacos + ' vaga' + (c.espacos > 1 ? 's' : '') + '.', 'ruim');
      SOM.sfx('clique');
      desenharJanela(); desenharCartas();
    } else if (!j) {
      SOM.sfx('clique');
      S.janela = { tipo: 'ficha', id: id }; desenharJanela();
    }
  }

  function abrirChamado(c) {
    if (S.janela || c.estado !== 'aberto') return;
    S.selecao = []; S.janela = { tipo: 'chamado', c: c, pag: 0 }; desenharJanela(); desenharCartas();
    falarChamado(c, 0);
  }
  function falarChamado(c, pag) {
    var texto = pag ? c.falaExtra : c.fala;
    SOM.falar(texto, c.voz || 'm', !c.retrato);
  }

  function abrirResultado(c) {
    if (S.janela || c.estado !== 'resultado') return;
    S.janela = { tipo: 'resultado', c: c, girado: false };
    desenharJanela();
  }

  // ---------- desenho: janelas ----------
  var ICONES = [
    '<path d="M6 10V7a2 2 0 0 1 4 0v3M10 9V6a2 2 0 0 1 4 0v4M14 9V7a2 2 0 0 1 4 0v6a6 6 0 0 1-6 6h-1a5 5 0 0 1-5-5v-3a2 2 0 0 1 2-2z" fill="none" stroke="#DDE6FF" stroke-width="2"/>',
    '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" fill="none" stroke="#DDE6FF" stroke-width="2"/>',
    '<circle cx="15" cy="4" r="2" fill="#DDE6FF"/><path d="M7 21l3-6 3 2v4M6 12l3-3 4 1 3 3 3-1M10 15l2-5" fill="none" stroke="#DDE6FF" stroke-width="2" stroke-linecap="round"/>',
    '<path d="M4 5h16v11H9l-5 4z" fill="none" stroke="#DDE6FF" stroke-width="2" stroke-linejoin="round"/>',
    '<path d="M12 4v16M12 4a4 4 0 0 0-7 3 4 4 0 0 0 0 6 4 4 0 0 0 7 4M12 4a4 4 0 0 1 7 3 4 4 0 0 1 0 6 4 4 0 0 1-7 4" fill="none" stroke="#DDE6FF" stroke-width="2"/>'
  ];
  var POS_ICONE = [[138, -6], [276, 94], [224, 256], [52, 256], [0, 94]];
  var COR_TIPO = { ameaca: '#B8402E', crime: '#8A3FBF', desastre: '#C9661E', resgate: '#1D5C86', social: '#2E7D5B', chefe: '#6A35C9' };

  // revelar = false: só mostra a equipe (o exigido fica escondido até o resultado)
  function pentagonoHTML(c, ids, revelar) {
    var t = somaEquipe(ids), max = Math.max(6, Math.max.apply(null, revelar ? c.exige : [0]), Math.max.apply(null, t));
    var svg = '<svg width="320" height="300" viewBox="0 0 320 300" role="img" aria-label="' + (revelar ? 'Exigido contra a equipe' : 'Atributos da equipe') + '">' +
      '<polygon points="' + pentagono([1, 1, 1, 1, 1], 1, 160, 162, 120) + '" fill="#060B20" stroke="#2A3A78" stroke-width="2"/>' +
      '<polygon points="' + pentagono([2, 2, 2, 2, 2], 3, 160, 162, 120) + '" fill="none" stroke="#1B2856"/>' +
      '<polygon points="' + pentagono([1, 1, 1, 1, 1], 3, 160, 162, 120) + '" fill="none" stroke="#1B2856"/>' +
      (ids.length ? '<polygon points="' + pentagono(t, max, 160, 162, 120) + '" fill="rgba(127,212,255,.55)" stroke="#7FD4FF" stroke-width="2"/>' : '') +
      (revelar ? '<polygon points="' + pentagono(c.exige, max, 160, 162, 120) + '" fill="none" stroke="#FF9F43" stroke-width="3" stroke-dasharray="6 4"/>' : '') + '</svg>';
    var icones = ICONES.map(function (p, i) {
      var falta = revelar && t[i] < c.exige[i];
      var dica = ATR_NOME[i] + ': equipe ' + t[i] + (revelar ? ', exigido ' + c.exige[i] : '');
      return '<span class="icone-atr' + (falta ? ' falta' : '') + '" title="' + dica + '" style="left:' + POS_ICONE[i][0] + 'px;top:' + POS_ICONE[i][1] + 'px"><svg width="22" height="22" viewBox="0 0 24 24" role="img" aria-label="' + dica + '">' + p + '</svg>' +
        (ids.length ? '<b class="mono">' + t[i] + (revelar ? '/' + c.exige[i] : '') + '</b>' : '') + '</span>';
    }).join('');
    return '<div style="position:relative;width:320px;height:300px">' + svg + icones + '</div>';
  }

  function cenaHTML(c) {
    var quem = c.retrato ? '<img src="' + arq(c.retrato) + '" alt="" style="position:absolute;left:24px;bottom:0;width:140px;height:140px;object-fit:cover;border-radius:4px 4px 0 0">'
      : '<img src="' + arq(c.silhueta) + '" alt="" style="position:absolute;left:10px;bottom:0;width:170px;height:170px">';
    return '<div class="cena">' + quem + '<div class="onda" aria-hidden="true">' + Array.from({ length: 18 }, function (_, k) { return '<i style="animation-delay:' + (k * 0.07).toFixed(2) + 's"></i>'; }).join('') + '</div></div>';
  }

  function rodaHTML(chance) {
    var p = (chance * 100).toFixed(1);
    return '<div class="roleta"><div class="ponteiro" aria-hidden="true"></div>' +
      '<div class="roda" id="roda" style="background:conic-gradient(#2FBF7A 0 ' + p + '%, #C93A3A ' + p + '% 100%)"><div class="riscos"></div></div>' +
      '<div class="miolo-roda"><span class="mono rotulo">CHANCE</span><strong>' + pct(chance) + '</strong></div></div>';
  }

  function detalhesHTML(c) {
    var i = c.info, linhas = '<div class="linha"><span>Gráfico exigido coberto pela equipe</span><b>' + pct(i.cobertura) + '</b></div>';
    i.pares.forEach(function (p) {
      linhas += '<div class="linha ' + (p.bonus > 0 ? 'bom' : 'ruim') + '"><span>' + (p.bonus > 0 ? 'Afinidade' : 'Atrito') + ': ' + esc(herois[p.a].nome) + ' e ' + esc(herois[p.b].nome) + '</span><b>' + (p.bonus > 0 ? '+' : '−') + pct(Math.abs(p.bonus)) + '</b></div>';
    });
    c.equipe.forEach(function (id) { if (herois[id].ferido && !(c.res && (c.res.ferido === id || c.res.fora === id))) linhas += '<div class="linha ruim"><span>' + esc(herois[id].nome) + ' foi ferido (−1 em tudo)</span><b>já contado</b></div>'; });
    linhas += '<div class="linha total"><span>Chance final</span><b>' + pct(i.total) + '</b></div>';
    return linhas;
  }

  function consequenciasHTML(c) {
    var r = c.res, out = '';
    if (r.xp.length) out += '<p>+' + r.ganho + ' XP para ' + esc(nomes(r.xp)) + '.</p>';
    r.subiu.forEach(function (id) { out += '<p class="ouro">' + esc(herois[id].nome) + ' subiu para o nível ' + herois[id].nivel + ' e ganhou um ponto de evolução.</p>'; });
    if (r.ferido) out += '<p class="ruim">' + esc(herois[r.ferido].nome) + ' se feriu: −1 em todos os atributos até o fim do plantão. Se falhar de novo, fica fora de combate.</p>';
    if (r.fora) out += '<p class="ruim">' + esc(herois[r.fora].nome) + ' já estava ferido e agora está fora de combate pelo resto do plantão.</p>';
    r.afin.forEach(function (a) { out += '<p class="' + (a.subiu ? 'bom' : 'ruim') + '">' + esc(herois[a.a].nome) + ' e ' + esc(herois[a.b].nome) + (a.subiu ? ' estão mais entrosados.' : ' saíram brigados.') + '</p>'; });
    return out;
  }

  var giro = null;
  function girar(c, instantaneo) {
    var j = S.janela;
    if (!j || j.tipo !== 'resultado' || j.girado) return;
    j.girado = true;
    var res = sortear(c);
    var alvo = 360 * 5 - res.r * 360;
    var roda = $('#roda'), btn = $('#girar');
    if (btn) btn.disabled = true;
    var terminar = function () {
      giro = null;
      if (roda) roda.style.transform = 'rotate(' + alvo + 'deg)';
      j.pronto = true;
      SOM.sfx(res.ok ? 'sucesso' : 'falha');
      var quem = res.ferido || res.fora || c.equipe[Math.floor(Math.random() * c.equipe.length)];
      setTimeout(function () { SOM.heroi(quem, res.ok ? 'sucesso' : 'falha'); }, 500);
      desenharJanela();
    };
    if (instantaneo || !roda) { terminar(); return; }
    var t0 = performance.now(), dur = 3600, ultimoRisco = 0;
    giro = function (agora) {
      var k = Math.min(1, (agora - t0) / dur), e = 1 - Math.pow(1 - k, 4), ang = alvo * e;
      roda.style.transform = 'rotate(' + ang + 'deg)';
      var risco = Math.floor(ang / 18);
      if (risco !== ultimoRisco) { ultimoRisco = risco; SOM.sfx('tique'); }
      if (k >= 1) terminar();
    };
  }

  function desenharJanela() {
    var j = S.janela, cam = $('#camada');
    palco.classList.toggle('escalando', !!j && j.tipo === 'chamado');
    if (!j) { cam.innerHTML = ''; return; }
    if (j.tipo === 'intro') {
      cam.innerHTML = '<div class="escurecer"></div><div class="centro intro"><span class="mono rotulo">EPISÓDIO 2 · NOVA YORK · 18:00</span><h2>' + esc(EP.baseNome || 'Base') + '</h2>' +
        '<p>' + esc(EP.baseTexto || '') + '</p>' +
        '<p>Clique num chamado no mapa, leia as pistas e escolha os heróis nas cartas. Você só vê o que o chamado exigia depois da missão, na roleta do resultado. Heróis feridos perdem 1 ponto em tudo; uma segunda falha os tira do plantão.</p>' +
        '<button class="grande" id="comecar">COMEÇAR PLANTÃO</button></div>';
      $('#comecar').onclick = function () {
        SOM.iniciar(); SOM.musica(true); SOM.heroi('xavier', 'inicio');
        S.janela = null; desenharJanela();
      };
    } else if (j.tipo === 'chamado') {
      var c = j.c, falas = [c.fala, c.falaExtra];
      var vagas = '';
      for (var i = 0; i < c.espacos; i++) {
        var id = S.selecao[i];
        vagas += '<button class="vaga' + (id ? ' cheia' : '') + '" data-tirar="' + (id || '') + '" aria-label="' + (id ? 'Tirar ' + esc(herois[id].nome) : 'Vaga livre') + '">' + (id ? '<img src="' + herois[id].icone + '" alt="">' : '') + '</button>';
      }
      var pares = paresDe(S.selecao);
      cam.innerHTML = '<div class="escurecer"></div>' +
        '<p class="legenda">' + esc(c.quem) + ': ' + esc(falas[j.pag]) + '</p>' +
        '<section class="painel" style="left:90px;top:200px;width:430px;height:440px">' +
        '<div class="cab">' + esc(c.categoria) + (especial(c) ? ' <span class="selo">ESPECIAL</span>' : '') + '</div>' + cenaHTML(c) +
        '<div class="quem"><b>' + esc(c.quem.toUpperCase()) + '</b><span class="mono">/ ' + esc(c.handle) + '</span></div>' +
        '<div class="fala"><button id="ant" aria-label="Fala anterior">‹</button><p>"' + esc(falas[j.pag]) + '"</p><button id="prox" aria-label="Próxima fala">›</button></div></section>' +
        '<section class="painel" style="left:560px;top:110px;width:480px;height:570px">' +
        '<div class="titulo" style="background:' + (COR_TIPO[c.tipo] || '#1D5C86') + '">' + esc(c.titulo) + '!</div>' +
        '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px">' + pentagonoHTML(c, S.selecao, false) +
        '<div class="vagas">' + vagas + '<div class="chance"><span class="mono rotulo">CHEGADA</span><strong>' + (S.selecao.length ? faixaViagem(c, S.selecao) : '—') + '</strong></div></div>' +
        '<span class="mono rotulo">' + (pares.length ? pares.map(function (p) { return (p.bonus > 0 ? '♥ ' : '✕ ') + herois[p.a].nome.toUpperCase() + ' + ' + herois[p.b].nome.toUpperCase(); }).join(' · ') : 'CLIQUE NAS CARTAS PARA ESCALAR · ' + c.espacos + ' VAGA' + (c.espacos > 1 ? 'S' : '')) + '</span></div>' +
        '<div class="botoes"><button id="fechar">FECHAR</button><button class="primario" id="despachar"' + (S.selecao.length ? '' : ' disabled') + '>DESPACHAR</button></div></section>' +
        '<section class="painel requisitos" style="left:1080px;top:200px;width:430px;height:440px"><div class="cab">PISTAS</div>' +
        '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px;padding:0 26px">' +
        c.requisitos.map(function (r) { return '<p><span style="color:#5A6FB5">›</span> ' + r + '</p>'; }).join('') +
        '<p class="mono rotulo">ESPERANDO HÁ ' + seg(c.expira - c.restante) + ' · RESTAM ' + seg(c.restante) + '</p></div></section>';
      $('#ant').onclick = function () { if (j.pag !== 0) { j.pag = 0; desenharJanela(); falarChamado(c, 0); } };
      $('#prox').onclick = function () { if (j.pag !== 1) { j.pag = 1; desenharJanela(); falarChamado(c, 1); } };
      $('#fechar').onclick = function () { SOM.calar(); S.selecao = []; S.janela = null; desenharJanela(); desenharCartas(); };
      $('#despachar').onclick = function () { despachar(c); desenharJanela(); desenharCartas(); desenharMarcas(); };
      cam.querySelectorAll('[data-tirar]').forEach(function (b) {
        b.onclick = function () { var id = b.getAttribute('data-tirar'); if (id) clicarCarta(id); };
      });
    } else if (j.tipo === 'resultado') {
      var c2 = j.c, r = c2.res;
      var veredito = j.pronto ? '<div class="veredito ' + (r.ok ? 'bom' : 'ruim') + '">' + (r.ok ? 'SUCESSO!' : 'FALHOU') + '</div>' : '';
      cam.innerHTML = '<div class="escurecer"></div>' +
        '<section class="painel resultado">' +
        '<div class="titulo" style="background:' + (COR_TIPO[c2.tipo] || '#1D5C86') + '">' + esc(c2.titulo) + ' · resultado</div>' +
        '<div class="res-corpo">' +
        '<div class="res-col"><span class="mono rotulo">EQUIPE × EXIGIDO</span>' + pentagonoHTML(c2, c2.equipe, true) +
        '<div class="equipe-res">' + c2.equipe.map(function (id) { return '<img src="' + herois[id].icone + '" alt="' + esc(herois[id].nome) + '" title="' + esc(herois[id].nome) + '">'; }).join('') + '</div></div>' +
        '<div class="res-col">' + rodaHTML(c2.info.total) + veredito + '</div>' +
        '<div class="res-col detalhes">' + detalhesHTML(c2) + (j.pronto ? '<div class="consequencias">' + consequenciasHTML(c2) + '</div>' : '') + '</div>' +
        '</div>' +
        '<div class="botoes">' + (j.pronto ? '<button class="primario" id="continuar">CONTINUAR</button>' : '<button class="primario" id="girar">GIRAR A ROLETA</button>') + '</div></section>';
      if (j.pronto) {
        $('#roda').style.transform = 'rotate(' + (360 * 5 - r.r * 360) + 'deg)';
        $('#continuar').onclick = function () { concluir(c2); desenharJanela(); desenharCartas(); desenharMarcas(); if (S.janela && S.janela.voz) SOM.heroi(S.janela.voz, 'entrada'); };
      } else {
        $('#girar').onclick = function () { girar(c2); };
      }
    } else if (j.tipo === 'ficha') {
      var h = herois[j.id], efetivo = atrDe(h);
      var linhas = h.atr.map(function (v, i) {
        var bs = ''; for (var k = 0; k < 10; k++) bs += '<div class="' + (k < efetivo[i] ? 'on' : k < v ? 'perdido' : '') + '"></div>';
        return '<div class="atr-linha"><span class="n">' + ATR_NOME[i] + '</span><div class="bs">' + bs + '</div><span class="mono" style="width:44px;text-align:right">' + (h.ferido ? efetivo[i] + '<small style="color:#FF6B6B">/' + v + '</small>' : v) + '</span>' +
          (h.pontos && v < 10 ? '<button data-mais="' + i + '" aria-label="Adicionar ponto em ' + ATR_NOME[i] + '" style="width:40px;height:38px;border-radius:4px;background:#14204A;border:1px solid #F2C14E;color:#F2C14E;font-size:20px;font-weight:700">+</button>' : '') + '</div>';
      }).join('');
      var prox = NIVEIS[h.nivel - 1];
      var amigos = Object.keys(afinidade).filter(function (k) { return k.split('|').indexOf(h.id) >= 0 && ordem.indexOf(k.split('|').filter(function (x) { return x !== h.id; })[0]) >= 0; }).map(function (k) {
        var outro = k.split('|').filter(function (x) { return x !== h.id; })[0], n = afinidade[k];
        return '<span class="' + (n > 0 ? 'bom' : 'ruim') + '">' + (n > 0 ? '♥ ' : '✕ ') + esc(herois[outro].nome) + ' ' + (n > 0 ? '+' : '−') + pct(Math.abs(n * AF.porNivel)) + '</span>';
      }).join('');
      cam.innerHTML = '<div class="escurecer"></div><section class="painel ficha"><button class="fechar-x" id="fx" aria-label="Fechar ficha">×</button>' +
        '<div class="foto"><img src="' + h.corpo + '" alt="' + esc(h.nome) + '" onerror="this.onerror=null;this.src=\'' + h.icone + '\'"></div>' +
        '<div class="info"><div style="display:flex;justify-content:space-between;align-items:flex-end;padding-right:50px"><h2 style="margin:0;font-size:44px">' + esc(h.nome.toUpperCase()) + '</h2>' +
        (h.convidado ? '<span style="color:#F2C14E;font-size:20px;font-weight:700">CONVIDADO</span>' :
          '<div style="text-align:right"><div style="font-size:24px;font-weight:700">Nível ' + h.nivel + '</div><div class="mono rotulo">' + h.xp + ' / ' + prox + ' XP</div></div>') + '</div>' +
        (h.fora ? '<div class="alerta">Fora de combate até o fim do plantão.</div>' : h.ferido ? '<div class="alerta">Ferido: −1 em todos os atributos até o fim do plantão. Mais uma falha e fica fora de combate.</div>' : '') +
        (h.pontos ? '<div style="padding:8px 12px;background:#2A1E02;border:1px solid #F2C14E;border-radius:4px;color:#F2C14E;font-size:17px;font-weight:600">' + h.pontos + ' ponto(s) de evolução para distribuir</div>' : '') +
        '<div>' + linhas + '</div>' +
        (amigos ? '<div class="amigos"><span class="mono rotulo">AFINIDADES</span>' + amigos + '</div>' : '') +
        '<div style="display:flex;gap:14px">' +
        (h.poder ? '<div class="caixa"><span class="mono rotulo">PODER</span><div style="font-size:20px;font-weight:700">' + esc(h.poder.nome) + '</div><span style="font-size:15px;color:#C9D4F5">' + esc(h.poder.efeito) + '</span></div>' : '') +
        '<div class="caixa"><span class="mono rotulo">PODER MÁXIMO</span><div style="font-size:20px;font-weight:700">' + esc(h.poderMaximo.nome) + '</div><span style="font-size:15px;color:#C9D4F5">' + esc(h.poderMaximo.efeito) + '</span></div></div></div></section>';
      $('#fx').onclick = function () { S.janela = null; desenharJanela(); };
      cam.querySelectorAll('[data-mais]').forEach(function (b) {
        b.onclick = function () { var i = +b.getAttribute('data-mais'); if (h.pontos > 0 && h.atr[i] < 10) { h.atr[i]++; h.pontos--; SOM.sfx('clique'); desenharJanela(); desenharCartas(); } };
      });
    } else if (j.tipo === 'historia') {
      cam.innerHTML = '<div class="escurecer"></div><div class="centro"><img src="' + j.img + '" alt="" onerror="this.onerror=null;this.src=\'' + j.imgReserva + '\'" style="height:260px;max-width:100%;object-fit:contain">' +
        '<h2>' + esc(j.titulo) + '</h2><p>' + esc(j.texto) + '</p><button class="grande" id="ok">CONTINUAR</button></div>';
      $('#ok').onclick = function () { S.janela = null; desenharJanela(); };
    } else if (j.tipo === 'fim') {
      var total = S.sucessos + S.falhas + S.perdidos;
      var pts = total ? S.sucessos / total : 0;
      var nota = pts >= 0.9 ? 'S' : pts >= 0.7 ? 'A' : pts >= 0.55 ? 'B' : pts >= 0.4 ? 'C' : 'D';
      cam.innerHTML = '<div class="escurecer"></div><div class="centro"><span class="mono rotulo">FIM DO PLANTÃO · 02:00</span><div class="nota">' + nota + '</div>' +
        '<div class="resumo"><span><b>' + S.sucessos + '</b>sucessos</span><span><b>' + S.falhas + '</b>falhas</span><span><b>' + S.perdidos + '</b>perdidos</span></div>' +
        '<p>Os demônios recuaram por esta noite. Mas a fenda de Chinatown continua aberta, e alguém vai precisar fechá-la.</p>' +
        '<button class="grande" id="denovo">JOGAR DE NOVO</button></div>';
      $('#denovo').onclick = function () { location.reload(); };
    }
  }

  // ---------- controles ----------
  document.querySelectorAll('.vel button').forEach(function (b) {
    b.onclick = function () {
      S.vel = +b.getAttribute('data-vel');
      document.querySelectorAll('.vel button').forEach(function (x) { x.classList.toggle('on', x === b); });
    };
  });
  document.querySelectorAll('[data-som]').forEach(function (b) {
    var chave = b.getAttribute('data-som');
    b.classList.toggle('off', SOM.cfg[chave] === false);
    b.onclick = function () { SOM.iniciar(); b.classList.toggle('off', !SOM.alternar(chave)); };
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && S.janela && (S.janela.tipo === 'chamado' || S.janela.tipo === 'ficha')) {
      SOM.calar(); S.selecao = []; S.janela = null; desenharJanela(); desenharCartas();
    }
  });
  function ajustar() {
    var k = Math.min(innerWidth / 1600, innerHeight / 900);
    palco.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
  }
  addEventListener('resize', ajustar);

  // ---------- início ----------
  $('#mapa').src = arq(D.mapa.imagem);
  desenharBase();
  ajustar(); desenharTopo(); desenharCartas(); desenharJanela();
  var ultimo = performance.now(), acum = 0;
  function quadro(agora) {
    var dt = Math.min(0.25, (agora - ultimo) / 1000); ultimo = agora;
    var tinhaJanela = !!S.janela;
    passo(dt);
    if (giro) giro(agora);
    desenharFichas();
    acum += dt;
    if (acum > 0.2) { acum = 0; desenharTopo(); desenharMarcas(); desenharCartas(); }
    if (!tinhaJanela && S.janela) desenharJanela();
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);

  window.__jogo = {
    S: S, herois: herois, chamados: chamados, ordem: ordem, afinidade: afinidade, passo: passo,
    abrirChamado: abrirChamado, abrirResultado: abrirResultado, clicarCarta: clicarCarta,
    girar: function (c) { girar(c, true); },
    desenhar: function () { desenharTopo(); desenharMarcas(); desenharFichas(); desenharCartas(); desenharJanela(); }
  };
})();
