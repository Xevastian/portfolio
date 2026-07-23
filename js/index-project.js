(function () {
  'use strict';

  const carousel = document.querySelector('.project-carousel');
  if (!carousel) return;

  const container = carousel.querySelector('.project-container');
  const prevBtn = carousel.querySelector('.project-scroll-btn--prev');
  const nextBtn = carousel.querySelector('.project-scroll-btn--next');
  const cards = () => [...container.querySelectorAll('.project-card')];

  function getActiveIndex() {
    const items = cards();
    if (!items.length) return 0;

    const viewportCenter = container.scrollLeft + container.clientWidth / 2;
    let activeIndex = 0;
    let closestDistance = Infinity;

    items.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - viewportCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        activeIndex = index;
      }
    });

    return activeIndex;
  }

  function scrollToIndex(index) {
    const items = cards();
    const target = items[Math.max(0, Math.min(index, items.length - 1))];
    if (!target) return;

    target.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest'
    });
  }

  function updateButtons() {
    const items = cards();
    if (!items.length) return;

    const maxScroll = container.scrollWidth - container.clientWidth;
    const atStart = container.scrollLeft <= 1;
    const atEnd = container.scrollLeft >= maxScroll - 1;

    prevBtn.disabled = atStart;
    prevBtn.setAttribute('aria-hidden', String(atStart));
    nextBtn.disabled = atEnd;
    nextBtn.setAttribute('aria-hidden', String(atEnd));
  }

  prevBtn.addEventListener('click', () => {
    scrollToIndex(getActiveIndex() - 1);
  });

  nextBtn.addEventListener('click', () => {
    scrollToIndex(getActiveIndex() + 1);
  });

  container.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);

  updateButtons();
})();
