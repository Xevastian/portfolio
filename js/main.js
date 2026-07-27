(function () {
  'use strict';

  const THEME_KEY = 'portfolio-theme';
  const html = document.documentElement;

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);

    const moonBtn = document.querySelector('.theme-toggle');
    if (moonBtn) {
      moonBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      moonBtn.setAttribute('title', theme === 'dark' ? 'Light mode' : 'Dark mode');
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    setTheme(saved || preferred);

    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  function initNav() {
    const navLinks = document.querySelectorAll('.header-nav a[data-section]');
    const sections = [...navLinks]
      .map((link) => document.getElementById(link.dataset.section))
      .filter(Boolean);

    if (!sections.length) return;

    function setActiveLink(id) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    navLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = document.getElementById(link.dataset.section);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', `#${link.dataset.section}`);
      });
    });

    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveLink(hash);
      }, 100);
    }
  }

  function initLogo() {
    document.querySelector('.header-logo')?.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      history.replaceState(null, '', window.location.pathname);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNav();
    initLogo();
  });
})();
