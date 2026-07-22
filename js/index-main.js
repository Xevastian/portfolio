const heroImage = document.querySelector('.hero-image');
const heroImg = heroImage.querySelector('img');
const defaultSrc = heroImg.src;
const hoverSrc = heroImg.dataset.hoverSrc;

// Preload the hover image so there's no flash/delay on first hover
const preload = new Image();
preload.src = hoverSrc;

// The entrance animation holds opacity:1 via "forwards", which overrides
// any inline opacity we set later. Clear it once it finishes so opacity
// transitions work normally afterward.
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