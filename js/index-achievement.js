/**
 * card-img.js
 * Smoothly transitions background-image cards between
 * "cover" and "contain" sizing on hover, using real pixel
 * values instead of CSS keywords (which can't be transitioned).
 */

(function () {
  'use strict';

  const CARD_IMG_SELECTOR = '.card-img';
  const RESIZE_DEBOUNCE_MS = 150;

  // Keep track of each card's image + computed sizes so we can
  // recalculate cleanly on resize without re-reading the DOM style.
  const registry = new Map();

  function extractUrlFromBackgroundImage(bgImageValue) {
    // Handles: url("..."), url('...'), url(...)
    const match = bgImageValue.match(/url\((['"]?)(.*?)\1\)/);
    return match ? match[2] : null;
  }

  function computeSizes(container, naturalWidth, naturalHeight) {
    const cw = container.clientWidth;
    const ch = container.clientHeight;

    const coverScale = Math.max(cw / naturalWidth, ch / naturalHeight);
    const containScale = Math.min(cw / naturalWidth, ch / naturalHeight);

    return {
      cover: `${naturalWidth * coverScale}px ${naturalHeight * coverScale}px`,
      contain: `${naturalWidth * containScale}px ${naturalHeight * containScale}px`
    };
  }

  function applyHoverListeners(el, sizes) {
    if (el.dataset.cardImgBound === 'true') return; // avoid double-binding
    el.dataset.cardImgBound = 'true';

    el.addEventListener('mouseenter', () => {
      el.style.backgroundSize = sizes.contain;
    });

    el.addEventListener('mouseleave', () => {
      el.style.backgroundSize = sizes.cover;
    });
  }

  function initCard(el) {
    const rawBg = el.style.backgroundImage || getComputedStyle(el).backgroundImage;
    const url = extractUrlFromBackgroundImage(rawBg);

    if (!url) return;

    const img = new Image();
    img.src = url;

    img.onload = () => {
      const sizes = computeSizes(el, img.naturalWidth, img.naturalHeight);

      el.style.backgroundSize = sizes.cover;

      registry.set(el, {
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        sizes
      });

      applyHoverListeners(el, sizes);
    };

    img.onerror = () => {
      console.warn('card-img.js: failed to load image for', el);
    };
  }

  function recalculateAll() {
    registry.forEach((data, el) => {
      const sizes = computeSizes(el, data.naturalWidth, data.naturalHeight);
      data.sizes = sizes;

      // Keep whichever state it's currently in (hovered or not)
      const isHovered = el.matches(':hover');
      el.style.backgroundSize = isHovered ? sizes.contain : sizes.cover;
    });
  }

  function debounce(fn, delay) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function initCardImg(selector) {
    selector = selector || CARD_IMG_SELECTOR;
    const cards = document.querySelectorAll(selector);
    cards.forEach(initCard);
  }

  // Public API — lets you re-init if cards are added dynamically later
  window.CardImg = {
    init: initCardImg,
    recalculate: recalculateAll
  };

  // Auto-init on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    initCardImg();
  });

  // Recalculate on resize (debounced)
  window.addEventListener('resize', debounce(recalculateAll, RESIZE_DEBOUNCE_MS));
})();