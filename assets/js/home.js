/* Home page dynamic behavior. ES module — reads the product catalog to build
   the category marquee, the About stat counters, and drives the hero parallax +
   live clock. Reveal / nav / progress-bar are handled by site.js. */
import { PRODUCTS, CATEGORIES } from './products.js';

const CATEGORY_ICONS = {
  'CCTV-Turbo HD': '🎥',
  'CCTV-IP': '📡',
  'Access Control': '🔐',
  'Video Intercom': '📞',
  'PA': '📢',
};

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Live clock in the hero LIVE pill ------------------------------------ */
function initClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;
  const fmt = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  el.textContent = fmt();
  setInterval(() => { el.textContent = fmt(); }, 1000);
}

/* ---- Category marquee + About category grid ------------------------------ */
function buildCategories() {
  const counts = {};
  CATEGORIES.forEach((c) => { counts[c] = PRODUCTS.filter((p) => p.category === c).length; });

  const chips = CATEGORIES.map((c) => ({
    label: c,
    count: counts[c] || 0,
    href: `products.html?cat=${encodeURIComponent(c)}`,
    icon: CATEGORY_ICONS[c] || '🔹',
  }));

  // Marquee: duplicate the chip list so the -50% translate loops seamlessly.
  const track = document.getElementById('marquee-track');
  if (track) {
    const html = chips.map((c) => (
      `<a class="chip" href="${c.href}"><span aria-hidden="true">${c.icon}</span>${c.label}<span class="count">${c.count}</span></a>`
    )).join('');
    track.innerHTML = html + html;
  }

  // About page-teaser category cards.
  const grid = document.getElementById('about-cats');
  if (grid) {
    grid.innerHTML = chips.map((c) => (
      `<a class="cat-card reveal" href="${c.href}"><div class="ic" aria-hidden="true">${c.icon}</div>` +
      `<div class="t">${c.label}</div><div class="c">${c.count} products</div></a>`
    )).join('');
  }

  return { productCount: PRODUCTS.length, categoryCount: CATEGORIES.length };
}

/* ---- Animated stat counters (fire when scrolled into view) --------------- */
function animateValue(el, to, duration) {
  if (reduce) { el.textContent = to + (el.dataset.suffix || ''); return; }
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(to * eased) + (el.dataset.suffix || '');
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initCounters(stats) {
  const wrap = document.getElementById('about-stats');
  if (!wrap) return;
  const targets = wrap.querySelectorAll('[data-count]');
  const fire = () => targets.forEach((t) => {
    const key = t.dataset.count;
    const to = key === 'products' ? stats.productCount : stats.categoryCount;
    animateValue(t, to, 1200);
  });
  if (!('IntersectionObserver' in window)) { fire(); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { fire(); io.disconnect(); } });
  }, { threshold: 0.4 });
  io.observe(wrap);
}

/* ---- Hero parallax + subtle zoom on scroll ------------------------------- */
function initHeroParallax() {
  if (reduce) return;
  const img = document.getElementById('hero-img');
  const c1 = document.querySelector('.hero .parallax-circle.c1');
  const c2 = document.querySelector('.hero .parallax-circle.c2');
  let ticking = false;
  function update() {
    const sc = window.scrollY || 0;
    if (img) {
      const zoom = 1 + Math.min(sc, 500) / 500 * 0.09;
      img.style.transform = `scale(${zoom.toFixed(3)})`;
    }
    if (c1) c1.style.transform = `translateY(${(sc * 0.12).toFixed(1)}px)`;
    if (c2) c2.style.transform = `translateY(${(sc * -0.08).toFixed(1)}px)`;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

const stats = buildCategories();
initClock();
initCounters(stats);
initHeroParallax();
