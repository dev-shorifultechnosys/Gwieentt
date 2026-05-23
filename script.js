document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const open = body.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      body.classList.remove('menu-open');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Fade in remote high-res images only after they load.
  // Local background placeholders remain visible first, so no black/blank screen happens.
  document.querySelectorAll('img').forEach((img) => {
    const remote = img.dataset.remote;
    if (remote) {
      const loader = new Image();
      loader.onload = () => {
        img.src = remote;
        img.classList.add('is-loaded');
      };
      loader.src = remote;
    }

    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('is-loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
    }
  });

  // Hero background crossfade. First image is active in the HTML from the first paint.
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  let heroIndex = 0;

  function showHeroSlide(nextIndex) {
    if (!heroSlides.length || nextIndex === heroIndex) return;

    const previous = heroSlides[heroIndex];
    const next = heroSlides[nextIndex];

    next.classList.add('is-active');
    previous.classList.remove('is-active');
    previous.classList.add('is-exiting');

    window.setTimeout(() => {
      previous.classList.remove('is-exiting');
    }, 2300);

    heroIndex = nextIndex;
  }

  if (heroSlides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      showHeroSlide((heroIndex + 1) % heroSlides.length);
    }, 7600);
  }

  // What this looks like: only the right two image boxes rotate.
  // Left large image remains fixed.
  function startRotator(selector, delay = 0) {
    const box = document.querySelector(selector);
    if (!box) return;
    const slides = Array.from(box.querySelectorAll('.rotator-slide'));
    let index = 0;
    if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setTimeout(() => {
      setInterval(() => {
        const previous = slides[index];
        index = (index + 1) % slides.length;
        const next = slides[index];

        next.classList.add('is-active');
        previous.classList.remove('is-active');
        previous.classList.add('is-exiting');

        window.setTimeout(() => {
          previous.classList.remove('is-exiting');
        }, 1900);
      }, 5800);
    }, delay);
  }

  startRotator('[data-rotator="top"]', 700);
  startRotator('[data-rotator="bottom"]', 2100);

  // Scroll reveal animation
  const items = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  items.forEach((item) => observer.observe(item));
});
