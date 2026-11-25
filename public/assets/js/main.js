'use strict';
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  $('ano').textContent = new Date().getFullYear();

  var header = document.querySelector('header');
  var onScroll = function () { header.classList.toggle('solid', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = header.querySelector('button'), menu = $('menu');
  var setMenu = function (open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (open) header.classList.add('solid');
  };
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  $$('main section:not(.hero) .wrap > :not(.principles):not(.areas), .principles > div, details').forEach(function (el, i) {
    if (!io || el.getBoundingClientRect().top < window.innerHeight) return el.classList.add('in');
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 90 + 'ms';
    io.observe(el);
  });

  $$('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () { $('m-' + b.getAttribute('data-open')).showModal(); });
  });
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      var r = d.getBoundingClientRect();
      if (e.target !== d ? e.target.tagName === 'BUTTON' : e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
  });

  $$('.car').forEach(function (fig) {
    var slides = fig.querySelectorAll('img'), caps = fig.querySelectorAll('figcaption span');
    var n = slides.length, cur = 0, timer = 0, dots = document.createElement('div');
    dots.className = 'car-dots';
    for (var k = 0; k < n; k++) {
      var b = document.createElement('button');
      b.setAttribute('aria-label', 'Mostrar foto ' + (k + 1) + ' de ' + n);
      b.appendChild(document.createElement('i'));
      dots.appendChild(b);
    }
    var mark = function (i, on) {
      [slides[i], caps[i], dots.children[i]].forEach(function (el) { el.classList.toggle('on', on); });
    };
    var go = function (i) {
      i = (i + n) % n;
      if (i === cur) return;
      var prev = cur;
      cur = i;
      clearTimeout(timer);
      Array.prototype.forEach.call(slides, function (s) { s.classList.remove('off'); });
      slides[prev].classList.add('off');
      mark(prev, false);
      mark(i, true);
      timer = setTimeout(function () { slides[prev].classList.remove('off'); }, 1300);
    };
    mark(0, true);
    fig.classList.add('js');
    fig.appendChild(dots);
    dots.addEventListener('animationend', function () { go(cur + 1); });
    dots.addEventListener('click', function (e) {
      e.stopPropagation();
      var btn = e.target.closest('button');
      if (btn) go(Array.prototype.indexOf.call(dots.children, btn));
    });
    fig.addEventListener('click', function () { go(cur + 1); });
    var x0 = null;
    fig.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    fig.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
  });
})();
