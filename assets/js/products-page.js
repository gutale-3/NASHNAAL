/* Products page: renders the catalog with category filtering + text search.
   Product images aren't part of the source bundle, so each card uses a
   category-accented gradient tile with the category emoji as a fallback. */
import { PRODUCTS, CATEGORIES } from './products.js';

const CATEGORY_META = {
  'CCTV-Turbo HD': { icon: '🎥', cls: 'thumb-cctv-turbo' },
  'CCTV-IP': { icon: '📡', cls: 'thumb-cctv-ip' },
  'Access Control': { icon: '🔐', cls: 'thumb-access' },
  'Video Intercom': { icon: '📞', cls: 'thumb-intercom' },
  'PA': { icon: '📢', cls: 'thumb-pa' },
};

const grid = document.getElementById('product-grid');
const countEl = document.getElementById('result-count');
const searchEl = document.getElementById('search');
const filterWrap = document.getElementById('cat-filters');

let activeCat = 'all';
let query = '';
// Flipped to true only if the product photos are actually present (probed once
// below), so we don't fire 128 404s when the folder is empty.
let photosAvailable = false;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmtKES = (n) => 'KES ' + Number(n).toLocaleString('en-KE');

function buildFilters() {
  const cats = ['all', ...CATEGORIES];
  filterWrap.innerHTML = cats.map((c) => {
    const label = c === 'all' ? 'All' : c;
    return `<button class="cat-btn${c === activeCat ? ' active' : ''}" data-cat="${esc(c)}">${esc(label)}</button>`;
  }).join('');
  filterWrap.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      filterWrap.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
      render();
      // Reflect the choice in the URL without reloading.
      const url = new URL(window.location);
      if (activeCat === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', activeCat);
      history.replaceState(null, '', url);
    });
  });
}

function cardHTML(p) {
  const meta = CATEGORY_META[p.category] || { icon: '🔹', cls: 'thumb-cctv-ip' };
  const waText = encodeURIComponent(`Hi NE, I'm interested in the ${p.name} (${p.model}). Is it in stock?`);
  const wa = `https://wa.me/254798131085?text=${waText}`;
  // Real product photo lives at assets/img/products/NNN.png (drop the design
  // project's deploy/images/*.png in there). If the file is absent the <img>
  // hides itself on error and the category emoji tile shows instead.
  const imgFile = (p.image || '').split('/').pop();
  const photo = (photosAvailable && imgFile)
    ? `<img src="assets/img/products/${imgFile}" alt="${esc(p.name)}" loading="lazy" onerror="this.remove()">`
    : '';
  return (
    `<article class="product-card">` +
      `<div class="product-thumb ${meta.cls}"><span aria-hidden="true">${meta.icon}</span>` +
        photo +
        `<span class="cat-tag">${esc(p.category)}</span></div>` +
      `<div class="product-body">` +
        `<div class="pname">${esc(p.name)}</div>` +
        `<div class="pmodel">${esc(p.model)}</div>` +
        `<div class="pfeatures">${esc(p.features || '')}</div>` +
        `<div class="pprice"><span class="cur">KES</span><span class="now">${Number(p.price).toLocaleString('en-KE')}</span>` +
          (p.retail && p.retail !== p.price ? `<span class="rrp">RRP ${Number(p.retail).toLocaleString('en-KE')}</span>` : '') +
        `</div>` +
        `<a class="enquire" href="${wa}" target="_blank" rel="noopener" aria-label="Enquire about ${esc(p.name)} on WhatsApp">` +
          `Enquire on WhatsApp</a>` +
      `</div>` +
    `</article>`
  );
}

function render() {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    if (activeCat !== 'all' && p.category !== activeCat) return false;
    if (!q) return true;
    return (p.name + ' ' + p.model + ' ' + (p.features || '') + ' ' + p.category).toLowerCase().includes(q);
  });
  countEl.textContent = `${list.length} product${list.length === 1 ? '' : 's'}` +
    (activeCat !== 'all' ? ` in ${activeCat}` : '') + (q ? ` matching “${query.trim()}”` : '');
  if (!list.length) {
    grid.innerHTML = '';
    grid.insertAdjacentHTML('beforebegin', '');
    grid.innerHTML = `<p class="empty-state" style="grid-column:1/-1">No products match your search. Try a different term or category.</p>`;
    return;
  }
  grid.innerHTML = list.map(cardHTML).join('');
}

// Honor ?cat= from the URL (e.g. links from the Home marquee).
const params = new URLSearchParams(window.location.search);
const catParam = params.get('cat');
if (catParam && CATEGORIES.includes(catParam)) activeCat = catParam;

buildFilters();
render();

if (searchEl) {
  searchEl.addEventListener('input', () => { query = searchEl.value; render(); });
}

// Probe a single product photo; if present, enable photos and re-render. This
// makes the real images (dropped into assets/img/products/) appear automatically
// with no code change, while an empty folder stays at one 404 instead of 128.
(function detectPhotos() {
  const probe = new Image();
  probe.onload = () => { photosAvailable = true; render(); };
  probe.onerror = () => {};
  probe.src = 'assets/img/products/001.png';
})();
