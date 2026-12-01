// X-Men All Stars — som do protótipo: música, efeitos, vozes de quem liga e falas dos heróis
(function () {
  'use strict';

  var BASE = window.BASE || '../';
  // arquivos embutidos (versão publicada) ou caminho normal (repositório)
  window.ARQ = function (p) {
    return (window.EMBUTIDOS && window.EMBUTIDOS[p]) || (window.IMAGENS && window.IMAGENS[p]) || BASE + p;
  };

  var ctx = null, mestre, musGain, sfxGain, ruido, tocando = false;
  var cfg = { musica: true, efeitos: true, vozes: true };
  try { var g = JSON.parse(localStorage.getItem('xmas-som') || 'null'); if (g) cfg = Object.assign(cfg, g); } catch (e) { }
  function salvar() { try { localStorage.setItem('xmas-som', JSON.stringify(cfg)); } catch (e) { } }

  function iniciar() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    ctx = new AC();
    mestre = ctx.createGain(); mestre.gain.value = 0.9; mestre.connect(ctx.destination);
    musGain = ctx.createGain(); musGain.gain.value = cfg.musica ? 0.16 : 0; musGain.connect(mestre);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.5; sfxGain.connect(mestre);
    ruido = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    var d = ruido.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function osc(tipo, freq, t, dur, vol, destino, filtro) {
    var o = ctx.createOscillator(), gg = ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(freq, t);
    gg.gain.setValueAtTime(0.0001, t);
    gg.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    gg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    var no = o;
    if (filtro) { var f = ctx.createBiquadFilter(); f.type = filtro[0]; f.frequency.value = filtro[1]; o.connect(f); no = f; }
    no.connect(gg); gg.connect(destino);
    o.start(t); o.stop(t + dur + 0.05);
    return o;
  }

  function chiar(t, dur, vol, tipo, freq, destino) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gg = ctx.createGain();
    s.buffer = ruido; f.type = tipo; f.frequency.value = freq;
    gg.gain.setValueAtTime(vol, t); gg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(gg); gg.connect(destino);
    s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }

  // ---------- música: loop de 8 compassos em ré menor, clima de sala de controle ----------
  var BPM = 96, SEMI = 60 / BPM / 4;
  var ACORDES = [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]]; // Rém, Si♭, Fá, Dó
  var ARPEJO = [0, 1, 2, 1, 0, 2, 1, 2];
  var passo16 = 0, proximo = 0;

  function tocarPasso(p, t) {
    var compasso = Math.floor(p / 16), s = p % 16;
    var ac = ACORDES[Math.floor(compasso / 2) % 4];
    if (p % 32 === 0) {
      ac.forEach(function (n) {
        [-6, 6].forEach(function (cents) {
          var o = ctx.createOscillator(), f = ctx.createBiquadFilter(), gg = ctx.createGain(), dur = 32 * SEMI;
          o.type = 'sawtooth'; o.frequency.value = mtof(n); o.detune.value = cents;
          f.type = 'lowpass'; f.frequency.value = 750;
          gg.gain.setValueAtTime(0.0001, t); gg.gain.linearRampToValueAtTime(0.035, t + 1.2);
          gg.gain.setValueAtTime(0.035, t + dur - 0.6); gg.gain.linearRampToValueAtTime(0.0001, t + dur);
          o.connect(f); f.connect(gg); gg.connect(musGain); o.start(t); o.stop(t + dur + 0.1);
        });
      });
    }
    if ([0, 3, 6, 8, 11, 14].indexOf(s) >= 0) osc('square', mtof(ac[0] - 12), t, 0.2, 0.09, musGain, ['lowpass', 420]);
    if (s % 2 === 0 && compasso % 8 >= 2) osc('triangle', mtof(ac[ARPEJO[(s / 2) % 8]] + 12), t, 0.14, 0.045, musGain);
    if (s === 0 || s === 8) {
      var k = ctx.createOscillator(), kg = ctx.createGain();
      k.frequency.setValueAtTime(130, t); k.frequency.exponentialRampToValueAtTime(40, t + 0.22);
      kg.gain.setValueAtTime(0.5, t); kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      k.connect(kg); kg.connect(musGain); k.start(t); k.stop(t + 0.3);
    }
    if (s % 4 === 2) chiar(t, 0.04, 0.06, 'highpass', 7000, musGain);
    if ((s === 4 || s === 12) && compasso % 2 === 1) chiar(t, 0.14, 0.1, 'bandpass', 1800, musGain);
  }

  setInterval(function () {
    if (!ctx || !tocando) return;
    if (proximo < ctx.currentTime) proximo = ctx.currentTime + 0.05;
    while (proximo < ctx.currentTime + 0.25) {
      tocarPasso(passo16, proximo);
      proximo += SEMI; passo16 = (passo16 + 1) % 128;
    }
  }, 60);

  function volumeMusica(v, rampa) {
    if (!ctx) return;
    musGain.gain.cancelScheduledValues(ctx.currentTime);
    musGain.gain.setTargetAtTime(cfg.musica ? v : 0, ctx.currentTime, rampa || 0.3);
  }
  var abaixada = 0;
  function abaixar(sim) {
    abaixada = Math.max(0, abaixada + (sim ? 1 : -1));
    volumeMusica(abaixada ? 0.06 : 0.16);
  }

  // ---------- efeitos ----------
  var EFEITOS = {
    chamado: function (t) {
      chiar(t, 0.05, 0.15, 'bandpass', 2500, sfxGain);
      osc('sine', 880, t + 0.04, 0.12, 0.25, sfxGain);
      osc('sine', 1320, t + 0.17, 0.16, 0.25, sfxGain);
    },
    especial: function (t) {
      for (var i = 0; i < 4; i++) osc('square', i % 2 ? 988 : 659, t + i * 0.13, 0.12, 0.12, sfxGain, ['lowpass', 2500]);
      var o = ctx.createOscillator(), gg = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(440, t + 0.6);
      gg.gain.setValueAtTime(0.0001, t); gg.gain.linearRampToValueAtTime(0.08, t + 0.3); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      o.connect(gg); gg.connect(sfxGain); o.start(t); o.stop(t + 0.75);
      osc('triangle', 1760, t + 0.6, 0.5, 0.12, sfxGain);
    },
    despacho: function (t) {
      var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gg = ctx.createGain();
      s.buffer = ruido; f.type = 'bandpass'; f.Q.value = 2;
      f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.4);
      gg.gain.setValueAtTime(0.0001, t); gg.gain.linearRampToValueAtTime(0.25, t + 0.15); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      s.connect(f); f.connect(gg); gg.connect(sfxGain); s.start(t); s.stop(t + 0.5);
      osc('triangle', 523, t, 0.1, 0.18, sfxGain); osc('triangle', 784, t + 0.09, 0.18, 0.18, sfxGain);
    },
    chegou: function (t) { osc('triangle', 784, t, 0.08, 0.12, sfxGain); osc('triangle', 1046, t + 0.07, 0.12, 0.12, sfxGain); },
    clique: function (t) { osc('sine', 1400, t, 0.04, 0.12, sfxGain); },
    tique: function (t) { osc('square', 2200, t, 0.018, 0.06, sfxGain, ['highpass', 1500]); },
    sucesso: function (t) { [60, 64, 67, 72].forEach(function (n, i) { osc('triangle', mtof(n + 12), t + i * 0.09, 0.3, 0.22, sfxGain); }); },
    falha: function (t) {
      var o = ctx.createOscillator(), gg = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(330, t); o.frequency.exponentialRampToValueAtTime(90, t + 0.6);
      gg.gain.setValueAtTime(0.15, t); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1200;
      o.connect(f); f.connect(gg); gg.connect(sfxGain); o.start(t); o.stop(t + 0.7);
      osc('sine', 60, t, 0.4, 0.4, sfxGain);
    },
    nivel: function (t) { [72, 76, 79, 84, 88].forEach(function (n, i) { osc('sine', mtof(n), t + i * 0.06, 0.25, 0.14, sfxGain); }); },
    resultado: function (t) { osc('sine', 660, t, 0.1, 0.2, sfxGain); osc('sine', 990, t + 0.1, 0.1, 0.2, sfxGain); osc('sine', 660, t + 0.2, 0.14, 0.2, sfxGain); }
  };
  function sfx(nome) {
    if (!ctx || !cfg.efeitos || !EFEITOS[nome]) return;
    EFEITOS[nome](ctx.currentTime + 0.01);
  }

  // ---------- chiado de telefone durante a ligação ----------
  var chiado = null;
  function telefone(ligar) {
    if (!ctx) return;
    if (ligar && !chiado && cfg.efeitos) {
      var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gg = ctx.createGain();
      s.buffer = ruido; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.8;
      gg.gain.value = 0.0001; gg.gain.setTargetAtTime(0.035, ctx.currentTime, 0.1);
      s.connect(f); f.connect(gg); gg.connect(sfxGain); s.start();
      chiado = { s: s, g: gg };
    } else if (!ligar && chiado) {
      var c = chiado; chiado = null;
      c.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      setTimeout(function () { try { c.s.stop(); } catch (e) { } }, 400);
    }
  }

  // ---------- voz de quem liga (voz do sistema em português) ----------
  var vozes = [];
  function carregarVozes() {
    if (!window.speechSynthesis) return;
    vozes = speechSynthesis.getVoices().filter(function (v) { return /^pt/i.test(v.lang); });
  }
  if (window.speechSynthesis) { carregarVozes(); speechSynthesis.onvoiceschanged = carregarVozes; }
  var FEM = /francisca|maria|thalita|luciana|fernanda|vit[oó]ria|camila|leticia|let[ií]cia|female|feminina|helena|joana|raquel|yara|brenda|elza|giovanna|leila|manuela|nicole|amanda/i;
  var MASC = /antonio|ant[oô]nio|daniel|duarte|male|masculin|fabio|f[aá]bio|julio|j[uú]lio|donato|humberto|nicolau|valerio|val[eé]rio|cristiano|macerio/i;
  function escolherVoz(sexo) {
    var br = vozes.filter(function (v) { return /pt-BR|pt_BR/i.test(v.lang); });
    var lista = br.length ? br : vozes;
    var achou = lista.filter(function (v) { return (sexo === 'f' ? FEM : MASC).test(v.name); });
    return achou[0] || lista[0] || null;
  }
  var falando = 0, musicaBaixaPorFala = false;
  function soltarFala() {
    telefone(false);
    if (musicaBaixaPorFala) { musicaBaixaPorFala = false; abaixar(false); }
  }
  function falar(texto, sexo, ligacao, aoFim) {
    calar();
    if (!cfg.vozes || !window.speechSynthesis || !texto) { if (aoFim) aoFim(); return; }
    var u = new SpeechSynthesisUtterance(texto.replace(/[*_]/g, ''));
    var v = escolherVoz(sexo);
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'pt-BR';
    // se não houver voz do sexo certo, muda o tom da que existe
    var vozTrocada = v && !(sexo === 'f' ? FEM : MASC).test(v.name);
    u.pitch = sexo === 'f' ? (vozTrocada ? 1.35 : 1.1) : (vozTrocada ? 0.7 : 0.9);
    u.rate = 1.08;
    var meu = ++falando;
    if (ligacao) telefone(true);
    abaixar(true); musicaBaixaPorFala = true;
    var fim = function () { if (meu !== falando) return; soltarFala(); if (aoFim) aoFim(); };
    u.onend = fim; u.onerror = fim;
    speechSynthesis.speak(u);
  }
  function calar() {
    falando++;
    if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
    soltarFala();
  }

  // ---------- falas dos heróis (áudios do Daniel) ----------
  var ultimaFala = {}, audioHeroi = null;
  function heroi(id, uso) {
    if (!cfg.vozes) return;
    var V = (window.DADOS && window.DADOS.vozes || {})[id];
    if (!V) return;
    var lista = (uso && V[uso] && V[uso].length) ? V[uso] : (V.geral || []);
    if (!lista.length) return;
    var p;
    do { p = lista[Math.floor(Math.random() * lista.length)]; } while (lista.length > 1 && p === ultimaFala[id]);
    ultimaFala[id] = p;
    if (audioHeroi) { try { audioHeroi.pause(); } catch (e) { } }
    var a = new Audio(window.ARQ(p));
    a.volume = 0.95;
    audioHeroi = a;
    abaixar(true);
    var solto = false, soltar = function () { if (!solto) { solto = true; abaixar(false); } };
    a.onended = soltar; a.onerror = soltar; a.onpause = soltar;
    try { var pr = a.play(); if (pr && pr.catch) pr.catch(soltar); } catch (e) { soltar(); }
  }

  function musica(ligar) {
    if (!ctx) return;
    tocando = ligar;
    if (ligar) proximo = ctx.currentTime + 0.1;
  }

  function alternar(chave) {
    cfg[chave] = !cfg[chave]; salvar();
    if (chave === 'musica') volumeMusica(abaixada ? 0.06 : 0.16);
    if (chave === 'vozes' && !cfg.vozes) { calar(); if (audioHeroi) audioHeroi.pause(); }
    return cfg[chave];
  }

  window.SOM = { iniciar: iniciar, musica: musica, sfx: sfx, falar: falar, calar: calar, heroi: heroi, alternar: alternar, cfg: cfg };
})();
