// Header background on scroll
const header = document.getElementById('siteHeader');
const toggleHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
toggleHeader();
window.addEventListener('scroll', toggleHeader, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Split hero/reveal-line text into wrapped spans so it can slide up on reveal
document.querySelectorAll('.reveal-line').forEach((el) => {
  const inner = document.createElement('span');
  inner.className = 'line-inner';
  inner.innerHTML = el.innerHTML;
  el.innerHTML = '';
  el.appendChild(inner);
});

// Scroll reveal animation (also triggers hero lines on load)
const revealEls = document.querySelectorAll('.reveal, .reveal-line');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => observer.observe(el));

// Hero lines animate immediately on load rather than waiting for scroll
requestAnimationFrame(() => {
  document.querySelectorAll('.hero .reveal-line').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 180 + i * 110);
  });
});

// Subtle parallax on the hero image
const heroMedia = document.getElementById('heroMedia');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (heroMedia && !prefersReducedMotion) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroMedia.style.transform = `translateY(${y * 0.15}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// "Open now" indicator, derived from the stated hours: 8:00 AM - 12:00 AM daily
function isOpenNow() {
  const hour = new Date().getHours();
  return hour >= 8; // open 8am through midnight (hour 0 is after close)
}

function applyOpenState() {
  const open = isOpenNow();
  const badgeText = document.getElementById('openBadgeText');
  const statusEl = document.getElementById('mapStatus');
  const statusText = document.getElementById('mapStatusText');

  if (badgeText) badgeText.textContent = open ? 'Open Now · Until 12 AM' : '8 AM – 12 AM Daily';
  if (statusEl && statusText) {
    statusEl.classList.toggle('closed', !open);
    statusText.textContent = open ? 'Open Now' : 'Opens at 8 AM';
  }
}
applyOpenState();
