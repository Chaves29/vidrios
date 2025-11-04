// Menú móvil
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // Cerrar menú al hacer clic en un enlace
  navList.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && navList.classList.contains('show')) {
      navList.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Mejoras menores: evitar salto duro al usar anclas
const links = document.querySelectorAll('a[href^="#"]');
links.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach((el) => revealObserver.observe(el));

// Sticky header: add scrolled class
const header = document.querySelector('.site-header');
const onScrollHeader = () => {
  if (!header) return;
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 12);
};
window.addEventListener('scroll', onScrollHeader);
onScrollHeader();

// Parallax hero (pronunciado)
const heroPhoto = document.querySelector('.hero-photo');
const heroOverlay = document.querySelector('.hero-overlay');
const maxShift = 60; // máximo desplazamiento en px (capa foto)
const speed = 0.18; // factor de movimiento (capa foto)
const overlayMax = 40; // máximo desplazamiento de overlay
const overlaySpeed = 0.10; // overlay se mueve más lento
const onScrollParallax = () => {
  if (heroPhoto) {
    const y = window.scrollY;
    const translate = Math.max(-maxShift, Math.min(maxShift, y * speed));
    heroPhoto.style.transform = `translateY(${translate}px)`;
  }
  if (heroOverlay) {
    const y = window.scrollY;
    const translateO = Math.max(-overlayMax, Math.min(overlayMax, y * overlaySpeed));
    heroOverlay.style.transform = `translateY(${translateO}px)`;
  }
};
window.addEventListener('scroll', onScrollParallax, { passive: true });
onScrollParallax();

// Lightbox para galería
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const galleryPhotos = document.querySelectorAll('.gallery-photo');

galleryPhotos.forEach((el) => {
  el.style.cursor = 'zoom-in';
  el.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    // Extraer url del background-image
    const style = getComputedStyle(el).backgroundImage;
    // Puede venir como: url("path"), linear-gradient(...), etc. buscamos la primera url(
    const match = style.match(/url\(("|')?(.*?)("|')?\)/);
    const url = match ? match[2] : null;
    if (url) {
      lightboxImage.src = url;
      lightbox.classList.add('show');
    }
  });
});

const closeLightbox = () => lightbox && lightbox.classList.remove('show');
lightboxClose && lightboxClose.addEventListener('click', closeLightbox);
lightbox && lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });