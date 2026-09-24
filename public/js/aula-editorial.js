/* ===== AULA EDITORIAL — SHARED JS ===== */

// Scroll reveal (sem animação para quem pede movimento reduzido)
const reveals = document.querySelectorAll('.reveal');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (semMovimento || !('IntersectionObserver' in window)) {
  reveals.forEach(el => el.classList.add('visible'));
} else {
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  reveals.forEach(el => revealObs.observe(el));
}

// Vídeo do YouTube só carrega no clique (<button class="yt-lite" data-id="…">)
document.querySelectorAll('.yt-lite').forEach(btn => {
  const id = btn.dataset.id;
  if (!btn.style.backgroundImage) btn.style.backgroundImage = `url('https://i.ytimg.com/vi/${id}/hqdefault.jpg')`;
  btn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`;
    f.title = btn.getAttribute('aria-label') || 'Vídeo da aula';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    btn.replaceWith(f);
    f.focus();
  });
});

// Sticky nav active state
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const navObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-35% 0px -60% 0px' });
sections.forEach(s => navObs.observe(s));

// Smooth scroll nav
navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(item.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
if (lightbox && lightboxImg) {
  let ultimoFoco = null;
  const abrir = (img) => {
    ultimoFoco = img;
    lightboxImg.src = img.dataset.full || img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    const fechar = document.getElementById('lightboxClose');
    if (fechar) fechar.focus();
  };
  document.querySelectorAll('.zoomable').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Ampliar imagem: ' + img.alt);
    img.addEventListener('click', () => abrir(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(img); }
    });
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.id === 'lightboxClose') {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      if (ultimoFoco) ultimoFoco.focus();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      if (ultimoFoco) ultimoFoco.focus();
    }
  });
}
