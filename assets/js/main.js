// VLG — minimal nav interactivity
(function () {
  'use strict';

  const toggle = document.querySelector('.menu-toggle');
  const list = document.querySelector('.nav-list');

  if (toggle && list) {
    toggle.addEventListener('click', () => {
      const open = list.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // Mobile: tap a parent menu item to expand its submenu instead of navigating.
  document.querySelectorAll('.has-dropdown > a').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        a.parentElement.classList.toggle('is-open');
      }
    });
  });
})();

// VLG — motion layer (added 03-12-2026): scroll reveals + header shadow.
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.site-header');

  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (reduce || !('IntersectionObserver' in window)) return;

  // Single blocks that fade up on their own
  var singles = '.section-head, .estate-band, .cta-section .container, .slogan-strip .container, .doc-frame, .faq, .section > .container > p';
  // Grids whose children fade up one after another
  var groups = '.feature-grid, .steps, .props-grid, .strategy-grid, .who-list, .partner-grid, .footer-top';

  var targets = [];
  document.querySelectorAll(singles).forEach(function (el) { targets.push(el); });
  document.querySelectorAll(groups).forEach(function (grid) {
    Array.prototype.forEach.call(grid.children, function (child, i) {
      child.style.setProperty('--reveal-delay', (i * 120) + 'ms');
      targets.push(child);
    });
  });
  if (!targets.length) return;

  document.documentElement.classList.add('js-motion');
  targets.forEach(function (el) { el.classList.add('reveal'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(function (el) { io.observe(el); });
})();
