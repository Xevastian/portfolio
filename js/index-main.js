const heroImage = document.querySelector('.hero-image');
const heroImg = heroImage.querySelector('img');
const defaultSrc = heroImg.src;
const hoverSrc = heroImg.dataset.hoverSrc;

heroImage.addEventListener('mouseenter', () => {
    heroImg.src = hoverSrc;
});

heroImage.addEventListener('mouseleave', () => {
    heroImg.src = defaultSrc;
});