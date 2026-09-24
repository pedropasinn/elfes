/* ============================================================
   acervo.js — linha do tempo exploratória (estilo Histography)
   e catálogo do acervo. Dados: js/acervo-data.js (ACERVO).
   ============================================================ */

(function () {
  'use strict';

  var D0 = 1956, D1 = 2027;            // domínio total da visão geral
  var MIN_SPAN = 1;                     // menor janela: 1 ano
  var GRUPOS = [
    { id: 'escrita', nome: 'Escrita e edição', cor: 'var(--g-escrita)' },
    { id: 'docencia', nome: 'Cursos e palestras', cor: 'var(--g-docencia)' },
    { id: 'audiovisual', nome: 'Gravações', cor: 'var(--g-audiovisual)' },
    { id: 'vida', nome: 'Vida e documentos', cor: 'var(--g-vida)' }
  ];
  var ORDEM_GRUPO = { escrita: 0, docencia: 1, audiovisual: 2, vida: 3 };
  var COR = {};
  GRUPOS.forEach(function (g) { COR[g.id] = g.cor; });
  var CATS = {
    AUT: 'Autoria', TRA: 'Tradução', EDI: 'Edição e revisão', CUR: 'Curso', AUL: 'Aula',
    PAL: 'Palestra', VID: 'Vídeo', AUD: 'Áudio', ENT: 'Entrevista', DOC: 'Documento', HOM: 'Homenagem'
  };
  var CONF = { A: 'A · fonte primária', B: 'B · várias fontes', C: 'C · pista' };
  var MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  var itens = ACERVO.itens;
  var porId = {};
  itens.forEach(function (it, i) {
    it.i = i;
    it.tempo = it.a == null ? null : it.a + (it.m ? (it.m - 1 + (it.d ? (it.d - 1) / 31 : 0.5)) / 12 : 0.5);
    it.busca = normalizar([it.t, it.papel, it.inst, it.obs, it.ano, CATS[it.cat]].join(' '));
    porId[it.id] = it;
  });

  var estado = {
    de: 1978, ate: 2027,
    grupos: { escrita: true, docencia: true, audiovisual: true, vida: true },
    busca: '', categoria: '', confianca: '', disponivel: false,
    pagina: 1
  };

  var $ = function (id) { return document.getElementById(id); };
  var palco = $('tlStage'), tooltip = $('tlTooltip');

  function normalizar(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dataTexto(it) {
    if (it.a == null) return 'sem data';
    if (it.d && it.m) return it.d + ' ' + MESES[it.m - 1] + ' ' + it.a;
    if (it.m) return MESES[it.m - 1] + ' ' + it.a;
    return String(it.a);
  }
  function disponivelOnline(it) {
    return /^(sim|rss|pdf|wayback|em catálogo|listagem|excerto)/i.test(it.disp || '') && !!it.url;
  }

  /* ---------- filtros ---------- */
  function passaFiltros(it) {
    if (!estado.grupos[it.g]) return false;
    if (estado.categoria && it.cat !== estado.categoria) return false;
    if (estado.confianca && it.conf !== estado.confianca) return false;
    if (estado.disponivel && !disponivelOnline(it)) return false;
    return true;
  }
  function casaBusca(it) {
    if (!estado.busca) return true;
    return estado.busca.split(/\s+/).every(function (p) { return it.busca.indexOf(p) >= 0; });
  }

  /* ---------- montagem inicial ---------- */
  var pontos = itens.map(function (it) {
    if (it.tempo == null) return null;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tl-dot';
    b.tabIndex = -1;
    b.dataset.id = it.id;
    b.dataset.conf = it.conf;
    b.style.setProperty('--c', COR[it.g]);
    b.setAttribute('aria-label', it.t + ', ' + dataTexto(it));
    palco.appendChild(b);
    return b;
  });

  var marcos = ACERVO.marcos.map(function (m) {
    var el = document.createElement('div');
    el.className = 'tl-marco';
    el.innerHTML = '<span>' + esc(m.titulo) + '</span>';
    el.title = m.nota;
    m.tempo = m.ano + (m.mes ? (m.mes - 1 + (m.dia ? (m.dia - 1) / 31 : 0.5)) / 12 : 0.5);
    palco.appendChild(el);
    return { m: m, el: el };
  });

  var eras = ACERVO.eras.map(function (e) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tl-era';
    b.textContent = e.nome;
    b.title = e.nome + ' (' + e.de + '–' + e.ate + ')';
    b.addEventListener('click', function () { irPara(e.de, e.ate + 1); });
    $('tlEras').appendChild(b);
    return { e: e, el: b };
  });

  // estatísticas
  (function () {
    var n = function (g) { return itens.filter(function (it) { return it.g === g; }).length; };
    var anos = itens.filter(function (it) { return it.a; }).map(function (it) { return it.a; });
    var st = [
      [itens.length, 'registros'],
      [n('escrita'), 'escrita e edição'],
      [n('docencia'), 'cursos e palestras'],
      [n('audiovisual'), 'gravações'],
      [Math.min.apply(null, anos) + '–' + Math.max.apply(null, anos), 'período documentado']
    ];
    $('tlStats').innerHTML = st.map(function (s) {
      return '<div><dt>' + s[1] + '</dt><dd>' + s[0] + '</dd></div>';
    }).join('');
    var semData = itens.length - pontos.filter(Boolean).length;
    $('tlSemData').textContent = semData + ' registros sem data aparecem só no catálogo.';
  })();

  // legenda
  $('tlLegend').innerHTML = GRUPOS.map(function (g) {
    var qt = itens.filter(function (it) { return it.g === g.id; }).length;
    return '<button type="button" class="tl-chip" aria-pressed="true" data-g="' + g.id + '" style="--c:' + g.cor + '">' +
      '<i></i>' + g.nome + ' <b>' + qt + '</b></button>';
  }).join('');
  $('tlLegend').addEventListener('click', function (ev) {
    var b = ev.target.closest('.tl-chip');
    if (!b) return;
    var g = b.dataset.g;
    estado.grupos[g] = !estado.grupos[g];
    b.setAttribute('aria-pressed', estado.grupos[g]);
    tudo();
  });

  // visão geral: barras por ano
  (function () {
    var cont = {};
    itens.forEach(function (it) { if (it.a) cont[it.a] = (cont[it.a] || 0) + 1; });
    var max = Math.max.apply(null, Object.keys(cont).map(function (k) { return cont[k]; }));
    var w = 100 / (D1 - D0);
    var html = '';
    for (var a = D0; a < D1; a++) {
      if (!cont[a]) continue;
      html += '<span style="left:' + ((a - D0) * w + w * 0.15) + '%;width:' + (w * 0.7) + '%;height:' +
        Math.max(6, (cont[a] / max) * 100) + '%"></span>';
    }
    $('tlOverviewBars').innerHTML = html;
  })();

  /* ---------- layout da linha do tempo ---------- */
  function unidade(span) {
    if (span > 16) return 1;
    if (span > 5) return 0.25;
    return 1 / 12;
  }

  var quadroPendente = false;
  function agendar() {
    if (quadroPendente) return;
    quadroPendente = true;
    requestAnimationFrame(function () { quadroPendente = false; desenhar(); });
  }

  function desenhar() {
    var W = palco.clientWidth, H = palco.clientHeight - 34;
    var de = estado.de, ate = estado.ate, span = ate - de;
    var u = unidade(span);
    var nCol = span / u, colW = W / nCol;
    var escala = function (t) { return ((t - de) / span) * W; };

    // colunas
    var colunas = {};
    itens.forEach(function (it) {
      if (it.tempo == null || !passaFiltros(it)) return;
      var semMes = u < 1 && !it.m;
      var inicio = semMes ? it.a : Math.floor(it.tempo / u + 1e-9) * u;
      var chave = inicio.toFixed(4) + (semMes ? 's' : '');
      (colunas[chave] = colunas[chave] || { inicio: inicio, semMes: semMes, lista: [] }).lista.push(it);
    });
    var maior = 1;
    Object.keys(colunas).forEach(function (k) {
      var c = colunas[k];
      if (c.inicio + u < de || c.inicio > ate) return;
      c.lista.sort(function (a, b) { return ORDEM_GRUPO[a.g] - ORDEM_GRUPO[b.g] || a.tempo - b.tempo; });
      maior = Math.max(maior, c.lista.length);
    });

    // grade por coluna: o maior ponto (até 12px) que faça a coluna mais cheia caber na altura
    var s, gap, porLinha, passo;
    for (s = 12; s >= 2; s -= 0.5) {
      gap = Math.max(1, Math.min(3, s * 0.3));
      passo = s + gap;
      porLinha = Math.max(1, Math.floor((colW * 0.86 + gap) / passo));
      if (Math.ceil(maior / porLinha) * passo <= H) break;
    }

    var posicao = {};
    Object.keys(colunas).forEach(function (k) {
      var c = colunas[k];
      var n = c.lista.length, largura = Math.min(n, porLinha) * passo - gap;
      var x0 = c.semMes ? escala(c.inicio) - largura - s * 0.4 : escala(c.inicio) + colW / 2 - largura / 2;
      c.lista.forEach(function (it, i) {
        var col = i % porLinha, lin = Math.floor(i / porLinha);
        posicao[it.id] = { x: x0 + col * passo, y: -(lin * passo) - 2, semMes: c.semMes };
      });
    });

    pontos.forEach(function (el, i) {
      if (!el) return;
      var it = itens[i], p = posicao[it.id];
      el.style.setProperty('--s', s + 'px');
      if (!p) {
        el.classList.add('fora');
        return;
      }
      var fora = p.x < -s || p.x > W;
      el.classList.toggle('fora', fora);
      el.classList.toggle('sem-mes', p.semMes);
      el.classList.toggle('apagado', !casaBusca(it));
      el.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)';
    });

    var ultimoX = -1e9, nivel = 0;
    marcos.forEach(function (mk) {
      var x = escala(mk.m.tempo);
      mk.el.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
      mk.el.classList.toggle('fora', x < 0 || x > W);
      nivel = x - ultimoX < 190 ? nivel + 1 : 0;   // rótulos próximos descem em degraus
      mk.el.style.setProperty('--nivel', nivel);
      mk.el.classList.toggle('a-esquerda', x > W - 200);
      if (x >= 0 && x <= W) ultimoX = x;
    });

    eras.forEach(function (er) {
      var l = Math.max(0, escala(er.e.de)), r = Math.min(W, escala(er.e.ate + 1));
      er.el.style.left = l + 'px';
      er.el.style.width = Math.max(0, r - l - 2) + 'px';
      er.el.style.visibility = r - l > 18 ? 'visible' : 'hidden';
    });

    desenharEixo(W, escala, span);
    desenharPincel();
    var rotulo = span >= D1 - D0 - 0.01 ? 'Toda a trajetória' : faixaTexto(de, ate);
    var visiveis = Object.keys(posicao).filter(function (id) {
      var t = porId[id].tempo; return t >= de && t < ate;
    }).length;
    $('tlRangeLabel').innerHTML = esc(rotulo) + '<small>' + visiveis + ' registros · ' +
      (u === 1 ? 'um ponto por registro, empilhados por ano' : u === 0.25 ? 'empilhados por trimestre' : 'empilhados por mês') +
      '</small>';
  }

  function faixaTexto(de, ate) {
    var f = function (t) {
      var a = Math.floor(t), m = Math.round((t - a) * 12);
      if (m === 12) { a++; m = 0; }
      return m ? MESES[m] + ' ' + a : String(a);
    };
    var fim = ate - 1e-6, af = Math.floor(fim), mf = Math.floor((fim - af) * 12);
    var b = (ate - Math.floor(ate) < 1e-6) ? String(Math.floor(ate) - 1) : MESES[mf] + ' ' + af;
    return f(de) + ' — ' + b;
  }

  function desenharEixo(W, escala, span) {
    var passo = span > 45 ? 10 : span > 20 ? 5 : span > 8 ? 2 : span > 2.5 ? 1 : 1 / 12;
    var html = '';
    var t0 = Math.ceil(estado.de / passo - 1e-9) * passo;
    for (var t = t0; t <= estado.ate + 1e-9; t += passo) {
      var x = escala(t);
      if (x < 12 || x > W - 12) continue;
      var a = Math.floor(t + 1e-9), m = Math.round((t - a) * 12);
      var txt = passo < 1 ? (m === 0 ? String(a) : MESES[m]) : String(a);
      var maiorT = passo < 1 ? m === 0 : a % (passo * 2) === 0 || passo >= 5;
      html += '<span class="tl-tick' + (maiorT ? ' maior' : '') + '" style="left:' + x + 'px">' + txt + '</span>';
    }
    $('tlAxis').innerHTML = html;
  }

  /* ---------- pincel (visão geral) ---------- */
  var pincel = $('tlBrush'), visao = $('tlOverview');
  function desenharPincel() {
    var w = D1 - D0;
    pincel.style.left = ((estado.de - D0) / w * 100) + '%';
    pincel.style.width = ((estado.ate - estado.de) / w * 100) + '%';
    pincel.setAttribute('aria-valuetext', faixaTexto(estado.de, estado.ate));
  }

  function irPara(de, ate) {
    var span = Math.max(MIN_SPAN, ate - de);
    if (span > D1 - D0) span = D1 - D0;
    de = Math.min(Math.max(D0, de), D1 - span);
    estado.de = de;
    estado.ate = de + span;
    estado.pagina = 1;
    agendar();
    catalogoAgendado();
  }

  (function () {
    var arr = null;
    visao.addEventListener('pointerdown', function (ev) {
      var r = visao.getBoundingClientRect();
      var t = D0 + (ev.clientX - r.left) / r.width * (D1 - D0);
      var h = ev.target.dataset && ev.target.dataset.h;
      if (!h && ev.target !== pincel) {
        // clique fora do pincel: centraliza a janela ali
        var sp = estado.ate - estado.de;
        irPara(t - sp / 2, t + sp / 2);
      }
      arr = { h: h || 'corpo', x: ev.clientX, de: estado.de, ate: estado.ate, largura: r.width };
      palco.classList.add('vivo');
      visao.setPointerCapture(ev.pointerId);
    });
    visao.addEventListener('pointermove', function (ev) {
      if (!arr) return;
      var dt = (ev.clientX - arr.x) / arr.largura * (D1 - D0);
      if (arr.h === 'l') irPara(Math.min(arr.de + dt, arr.ate - MIN_SPAN), arr.ate);
      else if (arr.h === 'r') irPara(arr.de, Math.max(arr.ate + dt, arr.de + MIN_SPAN));
      else irPara(arr.de + dt, arr.ate + dt);
    });
    var soltar = function () { arr = null; palco.classList.remove('vivo'); };
    visao.addEventListener('pointerup', soltar);
    visao.addEventListener('pointercancel', soltar);

    pincel.addEventListener('keydown', function (ev) {
      var sp = estado.ate - estado.de, d = Math.max(1, sp / 10);
      if (ev.key === 'ArrowLeft' && !ev.shiftKey) irPara(estado.de - d, estado.ate - d);
      else if (ev.key === 'ArrowRight' && !ev.shiftKey) irPara(estado.de + d, estado.ate + d);
      else if (ev.key === 'ArrowUp' || (ev.shiftKey && ev.key === 'ArrowRight')) irPara(estado.de + sp * 0.15, estado.ate - sp * 0.15);
      else if (ev.key === 'ArrowDown' || (ev.shiftKey && ev.key === 'ArrowLeft')) irPara(estado.de - sp * 0.2, estado.ate + sp * 0.2);
      else return;
      ev.preventDefault();
    });
  })();

  /* ---------- zoom e arraste no palco ---------- */
  palco.addEventListener('wheel', function (ev) {
    if (!ev.ctrlKey && Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) {
      var dx = ev.deltaX / palco.clientWidth * (estado.ate - estado.de);
      irPara(estado.de + dx, estado.ate + dx);
      ev.preventDefault();
      return;
    }
    if (!ev.ctrlKey && !ev.metaKey && !ev.altKey && Math.abs(ev.deltaY) < 1) return;
    var r = palco.getBoundingClientRect();
    var f = (ev.clientX - r.left) / r.width;
    var sp = estado.ate - estado.de;
    var novo = Math.min(D1 - D0, Math.max(MIN_SPAN, sp * Math.exp(ev.deltaY * 0.0022)));
    var t = estado.de + f * sp;
    irPara(t - f * novo, t + (1 - f) * novo);
    ev.preventDefault();
  }, { passive: false });

  (function () {
    var arr = null;
    palco.addEventListener('pointerdown', function (ev) {
      if (ev.pointerType === 'touch') return; // no toque, a página rola; o pincel faz o zoom
      arr = { x: ev.clientX, de: estado.de, ate: estado.ate, moveu: false, alvo: ev.target };
    });
    window.addEventListener('pointermove', function (ev) {
      if (!arr) return;
      var dx = ev.clientX - arr.x;
      if (Math.abs(dx) > 4) {
        arr.moveu = true;
        palco.classList.add('arrastando', 'vivo');
        var dt = -dx / palco.clientWidth * (arr.ate - arr.de);
        irPara(arr.de + dt, arr.ate + dt);
      }
    });
    window.addEventListener('pointerup', function () {
      if (arr && arr.moveu) {
        palco.classList.remove('arrastando', 'vivo');
        var bloquear = function (e) { e.stopPropagation(); palco.removeEventListener('click', bloquear, true); };
        palco.addEventListener('click', bloquear, true);
        setTimeout(function () { palco.removeEventListener('click', bloquear, true); }, 0);
      }
      arr = null;
    });
  })();

  palco.addEventListener('click', function (ev) {
    var b = ev.target.closest('.tl-dot');
    if (b) abrir(b.dataset.id);
  });
  palco.addEventListener('dblclick', function (ev) {
    var r = palco.getBoundingClientRect();
    var sp = estado.ate - estado.de, t = estado.de + (ev.clientX - r.left) / r.width * sp;
    irPara(t - sp / 4, t + sp / 4);
  });

  // tooltip
  palco.addEventListener('pointerover', function (ev) {
    var b = ev.target.closest('.tl-dot');
    if (!b) return;
    var it = porId[b.dataset.id];
    tooltip.innerHTML = '<small>' + esc(CATS[it.cat]) + ' · ' + esc(dataTexto(it)) + '</small>' + esc(it.t);
    tooltip.hidden = false;
    var fr = palco.parentNode.getBoundingClientRect(), br = b.getBoundingClientRect();
    var x = br.left - fr.left + br.width / 2, y = br.top - fr.top;
    tooltip.style.left = Math.min(Math.max(0, x - 150), fr.width - 300) + 'px';
    tooltip.style.top = Math.max(0, y - tooltip.offsetHeight - 10) + 'px';
  });
  palco.addEventListener('pointerout', function (ev) {
    if (ev.target.closest('.tl-dot')) tooltip.hidden = true;
  });

  $('tlReset').addEventListener('click', function () { irPara(D0, D1); });

  /* ---------- busca ---------- */
  var tBusca;
  $('tlBusca').addEventListener('input', function (ev) {
    clearTimeout(tBusca);
    tBusca = setTimeout(function () {
      estado.busca = normalizar(ev.target.value.trim());
      estado.pagina = 1;
      agendar();
      catalogo();
    }, 150);
  });

  /* ---------- catálogo ---------- */
  var selCat = $('fCategoria');
  selCat.innerHTML = '<option value="">Todas as categorias</option>' + Object.keys(CATS).map(function (c) {
    var n = itens.filter(function (it) { return it.cat === c; }).length;
    return n ? '<option value="' + c + '">' + CATS[c] + ' (' + n + ')</option>' : '';
  }).join('');
  selCat.addEventListener('change', function () { estado.categoria = this.value; estado.pagina = 1; tudo(); });
  $('fConfianca').addEventListener('change', function () { estado.confianca = this.value; estado.pagina = 1; tudo(); });
  $('fDisponivel').addEventListener('change', function () { estado.disponivel = this.checked; estado.pagina = 1; tudo(); });
  $('catMais').addEventListener('click', function () { estado.pagina++; catalogo(); });

  var POR_PAGINA = 80;
  var tCat;
  function catalogoAgendado() { clearTimeout(tCat); tCat = setTimeout(catalogo, 120); }

  function janelaCompleta() { return estado.de <= D0 + 0.01 && estado.ate >= D1 - 0.01; }

  function listaFiltrada() {
    var completa = janelaCompleta();
    return itens.filter(function (it) {
      if (!passaFiltros(it) || !casaBusca(it)) return false;
      if (completa) return true;
      return it.tempo != null && it.tempo >= estado.de && it.tempo < estado.ate;
    });
  }

  function catalogo() {
    var lista = listaFiltrada();
    var mostra = lista.slice(0, estado.pagina * POR_PAGINA);
    var html = '', anoAtual;
    mostra.forEach(function (it) {
      var ano = it.a == null ? 'Sem data' : it.a;
      if (ano !== anoAtual) { html += '<li class="cat-ano">' + ano + '</li>'; anoAtual = ano; }
      html += '<li class="cat-item"><button type="button" data-id="' + esc(it.id) + '">' +
        '<span class="cat-data">' + esc(it.a == null ? '' : dataTexto(it)) + '</span>' +
        '<span class="cat-titulo">' + esc(it.t) + '<small>' + esc([it.papel, it.inst].filter(Boolean).join(' · ')) + '</small></span>' +
        '<span class="cat-tags"><span class="tag" style="--c:' + COR[it.g] + '">' + esc(CATS[it.cat]) + '</span>' +
        '<span class="tag conf" title="' + esc(CONF[it.conf]) + '">' + esc(it.conf) + '</span></span>' +
        '</button></li>';
    });
    $('catLista').innerHTML = html || '<li class="cat-vazio">Nenhum registro com esses filtros.</li>';
    $('catMais').hidden = mostra.length >= lista.length;
    var resumo = lista.length + ' registros';
    if (!janelaCompleta()) resumo += ' entre ' + faixaTexto(estado.de, estado.ate) + ' <button type="button" id="catLimpar">ver todos os anos</button>';
    $('catResumo').innerHTML = resumo;
    var limpar = $('catLimpar');
    if (limpar) limpar.addEventListener('click', function () { irPara(D0, D1); });
  }

  $('catLista').addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-id]');
    if (b) abrir(b.dataset.id);
  });

  function tudo() { agendar(); catalogo(); }

  /* ---------- painel de detalhe ---------- */
  var gaveta = $('rgDrawer'), fundo = $('rgBackdrop'), aberto = null, focoAnterior = null;

  function abrir(id) {
    var it = porId[id];
    if (!it) return;
    if (!aberto) focoAnterior = document.activeElement;
    aberto = it;
    pontos.forEach(function (el) { if (el) el.classList.toggle('aceso', el.dataset.id === id); });
    var campos = [
      ['Papel de Henrique Elfes', it.papel],
      ['Instituição / editora', it.inst],
      ['Data registrada', it.ano],
      ['Disponibilidade', it.disp],
      ['Confiança', CONF[it.conf]],
      ['Observações', it.obs]
    ].filter(function (c) { return c[1] && c[1].replace(/[\s.;,—-]/g, '').length > 1; });
    var link = /^https?:\/\//.test(it.url) ? it.url : '';
    var thumb = it.yt ? '<a class="rg-thumb" href="https://www.youtube.com/watch?v=' + esc(it.yt) + '" target="_blank" rel="noopener">' +
      '<img src="https://i.ytimg.com/vi/' + esc(it.yt) + '/hqdefault.jpg" alt="" loading="lazy"></a>' : '';
    $('rgConteudo').innerHTML =
      '<span class="tag" style="--c:' + COR[it.g] + '">' + esc(CATS[it.cat]) + '</span>' +
      '<span class="tag conf">' + esc(it.conf) + '</span>' +
      '<h2 id="rgTitulo">' + esc(it.t) + '</h2>' +
      '<p class="rg-data">' + esc(dataTexto(it)) + '</p>' + thumb +
      '<dl class="rg-campos">' + campos.map(function (c) {
        return '<div><dt>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd></div>';
      }).join('') + '</dl>' +
      (link ? '<a class="rg-link" href="' + esc(link) + '" target="_blank" rel="noopener">Abrir a fonte ↗</a>' : '') +
      '<div class="rg-vizinhos"><button type="button" data-viz="-1">← anterior</button><button type="button" data-viz="1">próximo →</button></div>';
    fundo.hidden = false;
    gaveta.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () { gaveta.classList.add('aberto'); });
    $('rgFechar').focus();
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  }

  function fechar() {
    if (!aberto) return;
    aberto = null;
    gaveta.classList.remove('aberto');
    gaveta.setAttribute('aria-hidden', 'true');
    fundo.hidden = true;
    pontos.forEach(function (el) { if (el) el.classList.remove('aceso'); });
    if (history.replaceState) history.replaceState(null, '', location.pathname);
    if (focoAnterior && focoAnterior.focus) focoAnterior.focus();
  }

  $('rgFechar').addEventListener('click', fechar);
  fundo.addEventListener('click', fechar);
  document.addEventListener('keydown', function (ev) {
    if (!aberto) return;
    if (ev.key === 'Escape') fechar();
    if (ev.key === 'Tab') {   // mantém o foco dentro do painel enquanto ele está aberto
      var foc = gaveta.querySelectorAll('button, a[href]');
      if (!foc.length) return;
      var primeiro = foc[0], ultimo = foc[foc.length - 1];
      if (ev.shiftKey && document.activeElement === primeiro) { ultimo.focus(); ev.preventDefault(); }
      else if (!ev.shiftKey && document.activeElement === ultimo) { primeiro.focus(); ev.preventDefault(); }
      else if (!gaveta.contains(document.activeElement)) { primeiro.focus(); ev.preventDefault(); }
    }
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') vizinho(ev.key === 'ArrowRight' ? 1 : -1);
  });
  gaveta.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-viz]');
    if (b) vizinho(+b.dataset.viz);
  });
  function vizinho(dir) {
    var lista = itens.filter(function (it) { return passaFiltros(it) && casaBusca(it); });
    var k = lista.indexOf(aberto);
    var prox = lista[k + dir];
    if (!prox) return;
    if (prox.tempo != null && (prox.tempo < estado.de || prox.tempo >= estado.ate)) {
      var sp = estado.ate - estado.de;
      irPara(prox.tempo - sp / 2, prox.tempo + sp / 2);
    }
    abrir(prox.id);
  }

  /* ---------- início ---------- */
  window.addEventListener('resize', agendar);
  desenhar();
  catalogo();
  if (location.hash && porId[location.hash.slice(1)]) abrir(location.hash.slice(1));
})();
