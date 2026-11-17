'use strict';
(function () {
  var MAPS_URL = '';

  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  $('ano').textContent = new Date().getFullYear();

  if (/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)\//.test(MAPS_URL)) {
    $$('.js-map').forEach(function (a) { a.href = MAPS_URL; });
  }

  var header = $('top');
  var onScroll = function () { header.classList.toggle('solid', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('burger'), menu = $('menu');
  var setMenu = function (open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) header.classList.add('solid');
  };
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  $$('.reveal').forEach(function (el, i) {
    if (!io) return el.classList.add('in');
    el.style.transitionDelay = (i % 4) * 90 + 'ms';
    io.observe(el);
  });

  var lastFocus = null;
  var openModal = function (id) {
    var m = $('m-' + id);
    if (!m) return;
    lastFocus = document.activeElement;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
    m.querySelector('.close').focus();
  };
  var closeModals = function () {
    var open = $$('.modal.open');
    if (!open.length) return;
    open.forEach(function (m) { m.classList.remove('open'); });
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  $$('[data-open]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); openModal(b.getAttribute('data-open')); });
  });
  $$('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m || e.target.classList.contains('close')) closeModals(); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModals(); });

  var about = document.querySelector('.about-img');
  if (about) {
    var flip = function (on) { about.classList.toggle('alt', on); };
    if (window.matchMedia('(hover: hover)').matches) {
      about.addEventListener('mouseenter', function () { flip(true); });
      about.addEventListener('mouseleave', function () { flip(false); });
    } else {
      about.addEventListener('click', function () { flip(!about.classList.contains('alt')); });
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(function () { flip(!about.classList.contains('alt')); }, 4500);
      }
    }
  }

  var lbImg = $('lb-img');
  $$('.g').forEach(function (f) {
    f.addEventListener('click', function () {
      var img = f.querySelector('img');
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.alt;
      openModal('lightbox');
    });
  });
})();
