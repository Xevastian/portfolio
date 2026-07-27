const heroImage = document.querySelector('.hero-image');
if (heroImage) {
  const heroImg = heroImage.querySelector('img');
  const defaultSrc = heroImg.src;
  const hoverSrc = heroImg.dataset.hoverSrc;

  const preload = new Image();
  preload.src = hoverSrc;

  heroImg.addEventListener('animationend', () => {
    heroImg.style.animation = 'none';
    heroImg.style.opacity = '1';
  }, { once: true });

  let hoverTimeout;

  heroImage.addEventListener('mouseenter', () => {
    clearTimeout(hoverTimeout);
    heroImg.style.opacity = '0';
    hoverTimeout = setTimeout(() => {
      heroImg.src = hoverSrc;
      heroImg.style.opacity = '1';
    }, 150);
  });

  heroImage.addEventListener('mouseleave', () => {
    clearTimeout(hoverTimeout);
    heroImg.style.opacity = '0';
    hoverTimeout = setTimeout(() => {
      heroImg.src = defaultSrc;
      heroImg.style.opacity = '1';
    }, 150);
  });
}