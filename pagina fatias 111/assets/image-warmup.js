(() => {
  'use strict';
  const root = document.getElementById('root');
  const heroSelector = '.hero-product-mockup img';
  const cardSelector = '#oferta .rp-cover img';
  const tune = (image, width, sizes, originalWidth) => {
    const src = image.getAttribute('src');
    if (!src?.endsWith('.webp')) return;
    image.sizes = sizes;
    image.srcset = src.replace(/\.webp$/, '-' + width + '.webp') + ' ' + width + 'w, ' + src + ' ' + originalWidth + 'w';
    image.decoding = 'async';
  };
  function setup() {
    const hero = root.querySelector(heroSelector);
    const cards = [...root.querySelectorAll(cardSelector)];
    const portrait = root.querySelector('#quien-ensina-section img');
    if (!hero || cards.length !== 2 || !portrait) return false;
    cards.forEach(img => tune(img, 500, '248px', 1080));
    tune(portrait, 460, '320px', 624);
    const warm = () => {
      const gallery = [...root.querySelectorAll('img[src*="/proof-"]')];
      // Finish visible gallery frames before warming the photos further down.
      gallery.forEach(img => { img.loading = 'eager'; });
      setTimeout(() => {
        [portrait, ...cards].forEach(img => {
          img.fetchPriority = 'low';
          img.loading = 'eager';
        });
      }, 220);
    };
    const afterHero = () => requestAnimationFrame(() => requestAnimationFrame(warm));
    if (hero.complete) afterHero();
    else {
      hero.addEventListener('load', afterHero, { once: true });
      hero.addEventListener('error', afterHero, { once: true });
      // No stalled request should indefinitely hold the rest of the page.
      setTimeout(() => { if (!hero.complete) afterHero(); }, 1500);
    }
    return true;
  }
  if (!setup()) {
    const observer = new MutationObserver(() => { if (setup()) observer.disconnect(); });
    observer.observe(root, { subtree: true, childList: true });
  }
})();
