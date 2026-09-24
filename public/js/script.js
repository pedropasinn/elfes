// ============================================
// Prof. Henrique Elfes - Scripts
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const reduzMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Navbar: borda ao rolar ---
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const marcar = () => navbar.classList.toggle('scrolled', window.scrollY > 20 || navbar.dataset.fixo === '1');
    if (navbar.classList.contains('scrolled')) navbar.dataset.fixo = '1';
    window.addEventListener('scroll', marcar, { passive: true });
  }

  // --- Menu do celular ---
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  function definirMenu(aberto) {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.toggle('open', aberto);
    menuToggle.classList.toggle('open', aberto);
    menuToggle.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => definirMenu(!navLinks.classList.contains('open')));
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => definirMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        definirMenu(false);
        menuToggle.focus();
      }
    });
  }

  // --- Acordeão de módulos (se houver) ---
  document.querySelectorAll('button.module-header').forEach(header => {
    header.addEventListener('click', () => {
      const aberto = header.getAttribute('aria-expanded') === 'true';
      const content = header.nextElementSibling;
      header.setAttribute('aria-expanded', aberto ? 'false' : 'true');
      if (content) content.classList.toggle('open', !aberto);
    });
  });

  // --- Painel de vídeo: o YouTube só carrega no clique ---
  const peekOverlay = document.getElementById('peekOverlay');
  const peekModal = document.getElementById('peekModal');
  const peekClose = document.getElementById('peekClose');
  const peekTitle = document.getElementById('peekTitle');
  const peekBadge = document.getElementById('peekModuleBadge');
  const peekPlayer = document.getElementById('peekPlayer');
  const peekYoutubeLink = document.getElementById('peekYoutubeLink');
  let origemFoco = null;

  function abrirVideo(gatilho) {
    const id = gatilho.dataset.video;
    if (!peekModal || !peekPlayer || !/^[\w-]{11}$/.test(id)) return false;
    const titulo = gatilho.dataset.titulo || 'Vídeo';
    origemFoco = gatilho;
    peekTitle.textContent = titulo;
    peekBadge.textContent = gatilho.dataset.grupo || '';
    peekYoutubeLink.href = 'https://youtu.be/' + id;

    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&autoplay=1';
    iframe.title = 'Vídeo do YouTube: ' + titulo;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.setAttribute('frameborder', '0');
    peekPlayer.replaceChildren(iframe);

    peekModal.removeAttribute('inert');
    peekModal.setAttribute('aria-hidden', 'false');
    peekModal.classList.add('open');
    if (peekOverlay) peekOverlay.classList.add('open');
    document.body.classList.add('peek-open');
    if (peekClose) setTimeout(() => peekClose.focus(), 60);
    return true;
  }

  function fecharVideo() {
    if (!peekModal || !peekModal.classList.contains('open')) return;
    peekModal.classList.remove('open');
    peekModal.setAttribute('aria-hidden', 'true');
    peekModal.setAttribute('inert', '');
    if (peekOverlay) peekOverlay.classList.remove('open');
    document.body.classList.remove('peek-open');
    if (peekPlayer) peekPlayer.replaceChildren();
    if (origemFoco) origemFoco.focus();
    origemFoco = null;
  }

  document.querySelectorAll('a[data-video], button[data-video]').forEach(gatilho => {
    gatilho.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // deixa abrir em nova aba
      if (abrirVideo(gatilho)) e.preventDefault();
    });
  });

  if (peekClose) peekClose.addEventListener('click', fecharVideo);
  if (peekOverlay) peekOverlay.addEventListener('click', fecharVideo);
  document.addEventListener('keydown', (e) => {
    if (!peekModal || !peekModal.classList.contains('open')) return;
    if (e.key === 'Escape') fecharVideo();
    if (e.key === 'Tab') {
      // mantém o foco dentro do painel
      const focaveis = peekModal.querySelectorAll('a[href], button, iframe');
      if (!focaveis.length) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    }
  });

  // --- Filtros da videoteca ---
  const filtros = document.querySelectorAll('.filter-btn');
  const status = document.getElementById('videoStatus');
  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      filtros.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      const filtro = btn.dataset.filter;
      let n = 0;
      document.querySelectorAll('.video-library-card').forEach(card => {
        const mostra = filtro === 'all' || card.dataset.grupoFiltro === filtro;
        card.hidden = !mostra;
        if (mostra) n++;
      });
      if (status) status.textContent = n + (n === 1 ? ' vídeo' : ' vídeos');
    });
  });

  // --- Animação de entrada (só sem prefers-reduced-motion) ---
  if (!reduzMovimento && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.remove('pre-anim');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.community-card, .course-card').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; // já visível: não esconde
      el.classList.add('pre-anim');
      observer.observe(el);
    });
  }
});
