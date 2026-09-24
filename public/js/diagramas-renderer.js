/* ============================================
   Diagram Renderer — Prof. Henrique Elfes
   Monta a página aula.html a partir de AULAS_DATA
   (js/aulas-data.js): topo, vídeo, diagramas e
   navegação entre aulas.
   ============================================ */

const DiagramRenderer = (function () {

  // ── SVG Icons ──────────────────────────────────────────────

  const SVG_X = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  const SVG_CHECK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>';
  const SVG_ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  const SVG_INFO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  const SVG_CONVERGE = '<svg width="24" height="40" viewBox="0 0 24 40" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 0 L12 20 L20 0" stroke-dasharray="4 3" opacity="0.3"/><path d="M12 20 L12 40"/><path d="M8 34 L12 40 L16 34"/></svg>';

  // ── Renderer: Concentric Circles ──────────────────────────
  // Os tamanhos dos anéis (size) são relativos ao maior: a esfera ocupa
  // até esse tamanho em px e encolhe com a tela (CSS: .cosmo-sphere).

  function concentricCircles(data) {
    var maxSize = 0;
    for (var k = 0; k < data.rings.length; k++) {
      if (data.rings[k].size > maxSize) maxSize = data.rings[k].size;
    }

    var ringsHtml = '';
    for (var i = 0; i < data.rings.length; i++) {
      var r = data.rings[i];
      var isCenter = i === data.rings.length - 1;
      var ringClass = isCenter ? 'cosmo-ring cosmo-ring--center' : 'cosmo-ring';
      var pct = (r.size / maxSize * 100).toFixed(2) + '%';

      var style = 'width:' + pct + ';height:' + pct + ';' +
        'background:' + r.bg + ';' +
        'border-color:' + r.borderColor + ';' +
        'z-index:' + (r.zIndex || 1) + ';';

      if (r.borderStyle) {
        style += 'border-style:' + r.borderStyle + ';';
      }
      if (r.glow) {
        style += 'box-shadow:' + r.glow + ';';
      }

      var labelClass = 'cosmo-ring-label';
      if (r.labelPosition === 'top') labelClass += ' cosmo-ring-label--top';
      else if (r.labelPosition === 'bottom') labelClass += ' cosmo-ring-label--bottom';
      var labelStyle = r.labelColor ? ' style="color:' + r.labelColor + ';"' : '';

      ringsHtml += '<div class="' + ringClass + '" style="' + style + '">' +
        '<span class="' + labelClass + '"' + labelStyle + '>' + r.label + '</span>' +
        '</div>';
    }

    var legendHtml = '';
    for (var j = 0; j < data.legend.length; j++) {
      var l = data.legend[j];
      var dotStyle = 'background:' + l.color + ';';
      if (l.shadow) {
        dotStyle += 'box-shadow:' + l.shadow + ';';
      }
      legendHtml += '<li class="cosmo-legend-item">' +
        '<div class="cosmo-legend-dot" style="' + dotStyle + '" aria-hidden="true"></div>' +
        '<div>' +
          '<div class="cosmo-legend-title">' + l.title + '</div>' +
          '<div class="cosmo-legend-desc">' + l.desc + '</div>' +
        '</div>' +
      '</li>';
    }

    return '<div class="cosmo-container reveal">' +
      '<div class="cosmo-sphere" style="max-width:' + maxSize + 'px;" aria-hidden="true">' + ringsHtml + '</div>' +
      '<ul class="cosmo-legend">' + legendHtml + '</ul>' +
    '</div>';
  }

  // ── Renderer: Card Grid ───────────────────────────────────

  function cardGrid(data) {
    var html = '<div class="condition-grid reveal">';
    for (var i = 0; i < data.cards.length; i++) {
      var c = data.cards[i];
      var cardStyle = c.accentColor ? '--accent:' + c.accentColor + ';' : '';
      var iconBgStyle = c.iconBg ? 'background:' + c.iconBg + ';' : '';

      html += '<div class="condition-card" style="' + cardStyle + '">' +
        '<div aria-hidden="true" style="position:absolute;top:0;left:0;right:0;height:3px;background:' + (c.accentColor || 'transparent') + ';"></div>' +
        '<div class="condition-icon" style="' + iconBgStyle + '" aria-hidden="true">' + c.icon + '</div>' +
        '<h3>' + c.title + '</h3>' +
        '<p>' + c.text + '</p>';

      if (c.quote) {
        html += '<div class="condition-quote"><p>' + c.quote + '</p></div>';
      }

      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  // ── Renderer: Cycle Diagram ───────────────────────────────

  function cycleDiagram(data) {
    var nodesHtml = '';
    for (var i = 0; i < data.nodes.length; i++) {
      var n = data.nodes[i];
      var posStyle = '';
      switch (n.position) {
        case 'top':
          posStyle = 'top:-10px;left:50%;transform:translateX(-50%);';
          break;
        case 'right':
          posStyle = 'top:50%;right:-10px;transform:translateY(-50%);';
          break;
        case 'bottom':
          posStyle = 'bottom:-10px;left:50%;transform:translateX(-50%);';
          break;
        case 'left':
          posStyle = 'top:50%;left:-10px;transform:translateY(-50%);';
          break;
      }
      var nodeStyle = posStyle +
        'background:' + n.bg + ';' +
        'color:' + n.color + ';' +
        'border:2px solid ' + n.borderColor + ';';

      nodesHtml += '<div class="cycle-node" style="' + nodeStyle + '">' +
        '<span class="cycle-node-icon" aria-hidden="true">' + n.icon + '</span>' +
        '<span>' + n.label + '</span>' +
      '</div>';
    }

    var tagsHtml = '';
    for (var j = 0; j < data.tags.length; j++) {
      tagsHtml += '<span class="cycle-name-tag">' + data.tags[j] + '</span>';
    }

    return '<div class="cycle-visual reveal">' +
      '<div class="cycle-diagram" role="img" aria-label="Ciclo: ' + labelsOf(data.nodes) + '">' +
        '<div class="cycle-orbit"></div>' +
        '<div class="cycle-path"></div>' +
        '<div class="cycle-center">' +
          '<span class="cycle-center-title">' + data.centerTitle + '</span>' +
          '<span class="cycle-center-sub">' + data.centerSub + '</span>' +
        '</div>' +
        nodesHtml +
      '</div>' +
      '<div class="cycle-names">' +
        '<h3 class="cycle-names-title">' + data.namesTitle + '</h3>' +
        (data.namesIntro ? '<p class="cycle-names-intro">' + data.namesIntro + '</p>' : '') +
        '<div>' + tagsHtml + '</div>' +
        '<div class="cycle-summary">' + data.summary + '</div>' +
      '</div>' +
    '</div>';
  }

  // ── Renderer: Comparison Panel ────────────────────────────

  function comparisonPanel(data) {
    function renderPanel(panel, iconClass, svgIcon) {
      var themeClass = panel.theme === 'dark' ? 'block-panel block-panel-dark' : 'block-panel block-panel-light';
      var items = '';
      for (var i = 0; i < panel.items.length; i++) {
        var itemText = typeof panel.items[i] === 'string' ? panel.items[i] : panel.items[i].html || '';
        items += '<li>' +
          '<span class="block-list-icon ' + iconClass + '" aria-hidden="true">' + svgIcon + '</span>' +
          '<span>' + itemText + '</span>' +
        '</li>';
      }
      return '<div class="' + themeClass + '">' +
        '<h3>' + panel.title + '</h3>' +
        '<ul class="block-list">' + items + '</ul>' +
      '</div>';
    }

    return '<div class="block-grid reveal">' +
      renderPanel(data.left, 'icon-block', SVG_X) +
      '<div class="block-vs" aria-hidden="true"><div class="block-vs-circle">×</div></div>' +
      renderPanel(data.right, 'icon-check', SVG_CHECK) +
    '</div>';
  }

  // ── Renderer: Timeline ────────────────────────────────────

  function timeline(data) {
    var html = '<div class="timeline reveal">';
    for (var i = 0; i < data.items.length; i++) {
      var t = data.items[i];
      var tagStyle = t.tagColor ? ' style="color:' + t.tagColor + ';"' : '';
      html += '<div class="timeline-item">' +
        '<div class="timeline-content">' +
          '<div class="timeline-tag"' + tagStyle + '>' + t.tag + '</div>' +
          '<h4>' + t.title + '</h4>' +
          '<p>' + t.text + '</p>' +
        '</div>' +
        '<div class="timeline-dot" aria-hidden="true"></div>' +
      '</div>';
    }
    html += '</div>';
    return html;
  }

  // ── Renderer: Comparison Table ────────────────────────────

  function comparisonTable(data) {
    var headerHtml = '<tr>';
    for (var c = 0; c < data.columns.length; c++) {
      headerHtml += '<th scope="col">' + data.columns[c] + '</th>';
    }
    headerHtml += '</tr>';

    var bodyHtml = '';
    for (var r = 0; r < data.rows.length; r++) {
      bodyHtml += '<tr>';
      for (var d = 0; d < data.rows[r].length; d++) {
        bodyHtml += d === 0 ? '<th scope="row">' + data.rows[r][d] + '</th>' :
          '<td data-coluna="' + escapeHtml(data.columns[d] || '') + '">' + data.rows[r][d] + '</td>';
      }
      bodyHtml += '</tr>';
    }

    var html = '<div class="compare-table-wrap reveal"><table class="compare-table">' +
      '<thead>' + headerHtml + '</thead>' +
      '<tbody>' + bodyHtml + '</tbody>' +
    '</table></div>';

    if (data.subDiagram && data.subDiagram.type === 'causeCards') {
      html += causeCards(data.subDiagram);
    }

    return html;
  }

  // ── Renderer: Cause Cards ─────────────────────────────────

  function causeCards(data) {
    var html = data.intro ? '<p class="causes-intro reveal">' + data.intro + '</p>' : '';
    html += '<div class="causes-grid reveal">';
    for (var i = 0; i < data.cards.length; i++) {
      var c = data.cards[i];
      html += '<div class="cause-card">' +
        '<div class="cause-number" aria-hidden="true">' + c.number + '</div>' +
        '<div class="cause-name">' + c.name + '</div>' +
        '<div class="cause-question">' + c.question + '</div>' +
        (c.desc ? '<div class="cause-desc">' + c.desc + '</div>' : '') +
        (c.owner ? '<span class="cause-owner ' + c.ownerClass + '">' + c.owner + '</span>' : '') +
      '</div>';
    }
    html += '</div>';
    return html;
  }

  // ── Renderer: Flow Steps ──────────────────────────────────

  function flowSteps(data) {
    var html = '<div class="reason-flow reveal">';
    for (var i = 0; i < data.steps.length; i++) {
      var s = data.steps[i];
      var isLast = i === data.steps.length - 1;
      html += '<div class="reason-step">' +
        '<div class="reason-step-num" aria-hidden="true">' + s.num + '</div>' +
        '<h4>' + s.title + '</h4>' +
        '<div class="reason-step-latin">' + (s.sub || s.latin || '') + '</div>' +
        '<p>' + s.text + '</p>' +
        '<div class="reason-step-example">' + s.example + '</div>';
      if (!isLast) {
        html += '<div class="reason-arrow" aria-hidden="true">' + SVG_ARROW + '</div>';
      }
      html += '</div>';
    }
    html += '</div>';

    if (data.note) {
      var noteText = typeof data.note === 'string' ? data.note : data.note.html || '';
      html += '<div class="reason-note reveal">' +
        '<div class="reason-note-icon" aria-hidden="true">' + SVG_INFO + '</div>' +
        '<div class="reason-note-text">' + noteText + '</div>' +
      '</div>';
    }

    return html;
  }

  // ── Renderer: Convergence ─────────────────────────────────

  function convergence(data) {
    var itemsHtml = '<div class="purpose-top">';
    for (var i = 0; i < data.items.length; i++) {
      var item = data.items[i];
      var style = 'border-color:' + item.borderColor + ';background:' + item.bgColor + ';';
      itemsHtml += '<div class="purpose-desire" style="' + style + '">' +
        '<div class="purpose-desire-icon" aria-hidden="true">' + item.icon + '</div>' +
        '<h4>' + item.title + '</h4>' +
        '<p>' + item.text + '</p>' +
      '</div>';
    }
    itemsHtml += '</div>';

    var convergeHtml = '<div class="purpose-converge" aria-hidden="true">' +
      SVG_CONVERGE +
      '<span class="purpose-converge-label">' + data.convergeLabel + '</span>' +
    '</div>';

    var triadHtml = '';
    if (data.result.triad && data.result.triad.length) {
      triadHtml = '<div class="purpose-triad">';
      for (var j = 0; j < data.result.triad.length; j++) {
        triadHtml += '<span class="purpose-triad-item">' + data.result.triad[j] + '</span>';
      }
      triadHtml += '</div>';
    }

    var resultHtml = '<div class="purpose-result">' +
      '<div class="purpose-result-content">' +
        '<span class="purpose-result-tag">' + data.result.tag + '</span>' +
        '<h3>' + data.result.title + '</h3>' +
        '<p>' + data.result.text + '</p>' +
        triadHtml +
      '</div>' +
    '</div>';

    return '<div class="purpose-visual reveal">' +
      itemsHtml + convergeHtml + resultHtml +
    '</div>';
  }

  // ── Utilidades ────────────────────────────────────────────

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function labelsOf(nodes) {
    var out = [];
    for (var i = 0; i < nodes.length; i++) out.push(nodes[i].label);
    return escapeHtml(out.join(', '));
  }

  function semMovimento() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function setMeta(selector, attr, value) {
    var el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement(selector.indexOf('link') === 0 ? 'link' : 'meta');
      var m = selector.match(/\[(\w+)="([^"]+)"\]/);
      if (m) el.setAttribute(m[1], m[2]);
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  }

  // ── Render Section Wrapper ────────────────────────────────

  function renderSection(diagram, index) {
    var num = String(index + 1).padStart(2, '0');
    var renderers = {
      concentricCircles: concentricCircles,
      cardGrid: cardGrid,
      cycleDiagram: cycleDiagram,
      comparisonPanel: comparisonPanel,
      timeline: timeline,
      comparisonTable: comparisonTable,
      causeCards: causeCards,
      flowSteps: flowSteps,
      convergence: convergence
    };

    var renderFn = renderers[diagram.type];
    var content = renderFn ? renderFn(diagram) : '';
    var nota = diagram.notaEditor ?
      '<aside class="nota-editor reveal">' + diagram.notaEditor + '</aside>' : '';

    return '<section class="diagram-section" id="bloco' + (index + 1) + '" aria-labelledby="bloco' + (index + 1) + '-titulo">' +
      '<div class="container">' +
        '<div class="diagram-header reveal">' +
          '<div class="diagram-number" aria-hidden="true">' + num + '</div>' +
          '<h2 class="diagram-title" id="bloco' + (index + 1) + '-titulo">' + diagram.title + '</h2>' +
          '<p class="diagram-subtitle">' + diagram.subtitle + '</p>' +
        '</div>' +
        content +
        nota +
      '</div>' +
    '</section>';
  }

  // ── Observer Setup ────────────────────────────────────────

  function attachObservers() {
    // Revelar ao rolar (desligado para quem pede movimento reduzido).
    // Tudo o que já passou do pé da tela é revelado, mesmo numa rolagem
    // rápida ou num salto de âncora: nada fica invisível para trás.
    var pendentes = Array.prototype.slice.call(document.querySelectorAll('.reveal:not(.visible)'));
    if (pendentes.length) {
      if (semMovimento()) {
        pendentes.forEach(function (el) { el.classList.add('visible'); });
      } else {
        var agendado = false;
        var revelar = function () {
          agendado = false;
          var limite = window.innerHeight * 0.92;
          pendentes = pendentes.filter(function (el) {
            if (el.getBoundingClientRect().top < limite) {
              el.classList.add('visible');
              return false;
            }
            return true;
          });
          if (!pendentes.length) {
            window.removeEventListener('scroll', agendar);
            window.removeEventListener('resize', agendar);
          }
        };
        var agendar = function () {
          if (!agendado) { agendado = true; window.requestAnimationFrame(revelar); }
        };
        window.addEventListener('scroll', agendar, { passive: true });
        window.addEventListener('resize', agendar);
        revelar();
      }
    }

    // Item ativo da navegação entre diagramas
    var navItems = document.querySelectorAll('.diagram-nav-item');
    var sections = [];
    navItems.forEach(function (item) {
      var href = item.getAttribute('href');
      if (href && href.charAt(0) === '#') {
        var section = document.getElementById(href.substring(1));
        if (section) {
          sections.push({ el: section, nav: item });
        }
      }
    });

    if (sections.length && 'IntersectionObserver' in window) {
      var navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navItems.forEach(function (ni) {
              ni.classList.remove('active');
              ni.removeAttribute('aria-current');
            });
            for (var i = 0; i < sections.length; i++) {
              if (sections[i].el === entry.target) {
                sections[i].nav.classList.add('active');
                sections[i].nav.setAttribute('aria-current', 'true');
                break;
              }
            }
          }
        });
      }, { rootMargin: '-40% 0px -55% 0px' });

      sections.forEach(function (s) {
        navObserver.observe(s.el);
      });
    }

    // Um bloco que recebe foco pelo link da navegação fica visível na hora
    navItems.forEach(function (item) {
      item.addEventListener('click', function () {
        var alvo = document.getElementById(item.getAttribute('href').substring(1));
        if (alvo) {
          alvo.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
        }
      });
    });
  }

  // ── Vídeo: miniatura que vira player só no clique ─────────

  function montarVideo(container, videoId, rotuloAula) {
    if (!container || !videoId) return;
    var rotulo = 'Assistir: ' + rotuloAula;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'yt-lite';
    btn.setAttribute('aria-label', rotulo);
    btn.style.backgroundImage = "url('https://i.ytimg.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg')";
    btn.innerHTML = '<span>▶ Assistir à aula</span>';
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?rel=0&autoplay=1';
      f.title = rotuloAula;
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.setAttribute('allowfullscreen', '');
      btn.replaceWith(f);
      f.focus();
    });
    container.innerHTML = '';
    container.appendChild(btn);
  }

  // ── Anterior / próxima ────────────────────────────────────

  function linkAula(curso, aula, tipo) {
    var seta = tipo === 'prev' ? '←' : '→';
    var legenda = tipo === 'prev' ? seta + ' Aula anterior' : 'Próxima aula ' + seta;
    return '<a class="aula-nav-link aula-nav-link--' + tipo + '" href="aula.html?curso=' + encodeURIComponent(curso) + '&amp;n=' + aula.n + '"' +
      (tipo === 'prev' ? ' rel="prev"' : ' rel="next"') + '>' +
      '<small>' + legenda + '</small>' +
      '<span>' + escapeHtml(aula.rotulo + ': ' + aula.titulo) + '</span>' +
    '</a>';
  }

  function renderPager(curso, course, n) {
    var pager = document.getElementById('aulaPager');
    if (!pager) return;
    var aulas = course.aulas;
    var html = '';
    html += n > 1 ? linkAula(curso, aulas[n - 2], 'prev') : '<span class="aula-nav-link aula-nav-vazio" aria-hidden="true"></span>';
    html += '<a class="aula-nav-link aula-nav-link--curso" href="' + course.pagina + '"><small>Curso</small><span>Todas as aulas</span></a>';
    html += n < aulas.length ? linkAula(curso, aulas[n], 'next') : '<span class="aula-nav-link aula-nav-vazio" aria-hidden="true"></span>';
    pager.innerHTML = html;
  }

  // ── Aula não encontrada ───────────────────────────────────

  function naoEncontrada() {
    document.title = 'Aula não encontrada — Prof. Henrique Elfes';
    var titleEl = document.getElementById('aulaTitle');
    if (titleEl) titleEl.textContent = 'Aula não encontrada';
    var descEl = document.getElementById('aulaDesc');
    if (descEl) {
      descEl.innerHTML = 'O endereço não corresponde a nenhuma aula. Veja a lista em ' +
        '<a href="historia-filosofia.html">História da Filosofia</a> ou em ' +
        '<a href="religioes.html">As Grandes Religiões</a>.';
    }
    var tagEl = document.getElementById('aulaTag');
    if (tagEl) tagEl.hidden = true;
    var video = document.getElementById('videoSection');
    if (video) video.hidden = true;
  }

  // ── Init ──────────────────────────────────────────────────

  function init() {
    var params = new URLSearchParams(window.location.search);
    var curso = params.get('curso') || 'historia-filosofia';
    var n = parseInt(params.get('n'), 10);

    if (!window.AULAS_DATA || !AULAS_DATA[curso]) {
      naoEncontrada();
      return;
    }

    var course = AULAS_DATA[curso];

    // Pequena História: as aulas têm páginas próprias (o <head> já redireciona)
    if (course.pastas) {
      var destino = (n >= 1 && n <= course.pastas.length) ? '/aulas/' + course.pastas[n - 1] + '/' : '/' + course.pagina;
      window.location.replace(destino);
      return;
    }

    if (!n || n < 1 || n > course.aulas.length) {
      naoEncontrada();
      return;
    }

    var aula = course.aulas[n - 1];
    var rotuloCompleto = aula.rotulo + ': ' + aula.titulo;

    // Voltar ao curso
    var backLink = document.getElementById('aulaBack');
    if (backLink) backLink.href = course.pagina;
    var backText = document.getElementById('aulaBackText');
    if (backText) backText.textContent = course.nome;

    // Metadados
    var descricao = aula.desc + ' ' + course.nome + ', aula de ' + aula.professor + '.';
    document.title = rotuloCompleto + ' — ' + course.nome + ' — Prof. Henrique Elfes';
    setMeta('meta[name="description"]', 'content', descricao);
    setMeta('meta[property="og:title"]', 'content', rotuloCompleto + ' — ' + course.nome);
    setMeta('meta[property="og:description"]', 'content', descricao);
    setMeta('link[rel="canonical"]', 'href',
      'https://prof-henrique-elfes.vercel.app/aula.html?curso=' + curso + '&n=' + n);

    // Topo
    var tagEl = document.getElementById('aulaTag');
    var titleEl = document.getElementById('aulaTitle');
    var descEl = document.getElementById('aulaDesc');
    var profEl = document.getElementById('aulaProfessor');
    var metaEl = document.getElementById('aulaMeta');

    if (tagEl) tagEl.textContent = course.nome + ' · ' + aula.rotulo;
    if (titleEl) titleEl.textContent = aula.titulo;
    if (descEl) descEl.textContent = aula.desc || '';
    if (profEl) {
      var outro = aula.professor !== 'Henrique Elfes';
      profEl.innerHTML = 'Aula de <strong>' + escapeHtml(aula.professor) + '</strong>' +
        (outro ? ' <span class="aula-professor-obs">(não é do Prof. Henrique Elfes)</span>' : '') +
        (aula.notaAutoria ? '<span class="aula-professor-nota">' + escapeHtml(aula.notaAutoria) + '</span>' : '');
      if (outro) profEl.classList.add('aula-professor--convidado');
      profEl.hidden = false;
    }
    if (metaEl) {
      var partes = [];
      if (aula.publicado) partes.push('Publicada no YouTube em ' + aula.publicado);
      if (aula.duracao) partes.push('duração ' + aula.duracao);
      if (partes.length) {
        metaEl.textContent = partes.join(' · ') + '.' + (course.contexto && !aula.avulsa ? ' ' + course.contexto : '');
        metaEl.hidden = false;
      }
    }

    // Vídeo
    montarVideo(document.getElementById('aulaVideo'), aula.video, rotuloCompleto);
    var fonteEl = document.getElementById('aulaVideoFonte');
    if (fonteEl && aula.video) {
      fonteEl.innerHTML = 'No canal: <a href="https://www.youtube.com/watch?v=' + encodeURIComponent(aula.video) +
        '" target="_blank" rel="noopener">“' + escapeHtml(aula.tituloCanal || aula.titulo) + '”</a>';
      fonteEl.hidden = false;
    }

    var diagramNav = document.getElementById('diagramNav');
    var diagramNavInner = document.getElementById('diagramNavInner');
    var diagramsContainer = document.getElementById('diagramsContainer');
    var semMaterial = document.getElementById('semMaterial');
    var aviso = document.getElementById('diagramasAviso');
    var avisoTexto = document.getElementById('diagramasAvisoTexto');

    if (aula.diagrams && aula.diagrams.length > 0) {
      if (diagramNav) diagramNav.hidden = false;
      if (semMaterial) semMaterial.hidden = true;
      if (aviso && avisoTexto && course.diagramasAviso) {
        avisoTexto.textContent = course.diagramasAviso;
        aviso.hidden = false;
      }

      if (diagramNavInner) {
        var navHtml = '';
        for (var i = 0; i < aula.diagrams.length; i++) {
          var d = aula.diagrams[i];
          var activeClass = i === 0 ? ' active' : '';
          navHtml += '<a href="#bloco' + (i + 1) + '" class="diagram-nav-item' + activeClass + '">' + d.navLabel + '</a>';
        }
        diagramNavInner.innerHTML = navHtml;
      }

      if (diagramsContainer) {
        var sectionsHtml = '';
        for (var j = 0; j < aula.diagrams.length; j++) {
          sectionsHtml += renderSection(aula.diagrams[j], j);
        }
        diagramsContainer.innerHTML = sectionsHtml;
      }

      attachObservers();
    } else {
      if (diagramNav) diagramNav.hidden = true;
      if (semMaterial) semMaterial.hidden = false;
    }

    renderPager(curso, course, n);
  }

  // ── Public API ────────────────────────────────────────────

  return {
    init: init,
    renderSection: renderSection,
    concentricCircles: concentricCircles,
    cardGrid: cardGrid,
    cycleDiagram: cycleDiagram,
    comparisonPanel: comparisonPanel,
    timeline: timeline,
    comparisonTable: comparisonTable,
    causeCards: causeCards,
    flowSteps: flowSteps,
    convergence: convergence,
    attachObservers: attachObservers
  };

})();
