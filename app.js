// Sticky header shrink-on-scroll (exact liver.ca behavior at >= 10px)
const onScrollHeader = () => {
  document.body.classList.toggle('is-header-scrolled', window.scrollY >= 10);
};
window.addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

// Fullscreen Navy Mega-Nav Drawer
const menuTrigger = document.getElementById('menuTrigger');
const megaNav = document.getElementById('megaNav');

const closeMenu = () => {
  menuTrigger.classList.remove('is-open');
  menuTrigger.setAttribute('aria-expanded', 'false');
  megaNav.classList.remove('is-open');
  megaNav.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

menuTrigger.addEventListener('click', () => {
  if (megaNav.classList.contains('is-open')) {
    closeMenu();
  } else {
    menuTrigger.classList.add('is-open');
    menuTrigger.setAttribute('aria-expanded', 'true');
    megaNav.classList.add('is-open');
    megaNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
});

megaNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Cycling Brand Tile Color in Hero Collage (blue <-> purple, like liver.ca)
const cyclingTile = document.getElementById('cyclingTile');
if (cyclingTile) {
  setInterval(() => {
    cyclingTile.classList.toggle('is-purple');
  }, 3600);
}

// Directional Scroll Reveals + Scroll-Drawn Lime SVG Curves
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const lineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-drawn');
        lineObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll('#lineSection2, #lineSection4').forEach((svg) => lineObserver.observe(svg));

// Consultation Form Handler
const consultForm = document.getElementById('consultForm');
const formStatus = document.getElementById('formStatus');
if (consultForm) {
  consultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = consultForm.elements.firstName.value.trim();
    const email = consultForm.elements.email.value.trim();
    if (!first || !email) {
      formStatus.textContent = 'Please enter your first name and email address.';
      return;
    }
    formStatus.textContent = `Thank you, ${first}. Your consultation request has been received.`;
    consultForm.reset();
  });
}

// Working Accessibility Toggles (matching liver.ca footer)
const toggleContrast = document.getElementById('toggleContrast');
const toggleFontSize = document.getElementById('toggleFontSize');

if (toggleContrast) {
  toggleContrast.addEventListener('click', () => {
    const active = document.body.classList.toggle('is-high-contrast');
    toggleContrast.setAttribute('aria-pressed', String(active));
  });
}

if (toggleFontSize) {
  toggleFontSize.addEventListener('click', () => {
    const active = document.documentElement.classList.toggle('is-large-text');
    toggleFontSize.setAttribute('aria-pressed', String(active));
  });
}
