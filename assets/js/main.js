'use strict';
(function () {
  var WHATSAPP = '';
  var MAPS_URL = '';
  var SUBJECTS = ['Agendamento de atendimento', 'Informações gerais', 'Outro assunto'];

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

  var lbImg = $('lb-img');
  $$('.g').forEach(function (f) {
    f.addEventListener('click', function () {
      var img = f.querySelector('img');
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.alt;
      openModal('lightbox');
    });
  });

  var clean = function (s, max) {
    return String(s).replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F​-\u200F\u202A-\u202E\u2066-\u2069<>]/g, '').trim().slice(0, max);
  };

  var form = $('form'), sent = $('sent');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = {
      nome: clean(form.nome.value, 80),
      tel: clean(form.tel.value, 20),
      assunto: SUBJECTS.indexOf(form.assunto.value) > -1 ? form.assunto.value : '',
      msg: clean(form.msg.value, 1000),
      consent: form.consent.checked
    };
    var err = {};
    if (v.nome.length < 3) err.nome = 'Informe seu nome.';
    if (!/^[\d\s()+-]+$/.test(v.tel) || v.tel.replace(/\D/g, '').length < 10) err.tel = 'Informe um telefone válido com DDD.';
    if (!v.assunto) err.assunto = 'Selecione um assunto.';
    if (v.msg.length < 10) err.msg = 'Escreva uma mensagem com ao menos 10 caracteres.';
    if (!v.consent) err.consent = 'É necessário concordar com a Política de Privacidade.';
    $$('#form .err').forEach(function (d) { d.textContent = err[d.getAttribute('data-for')] || ''; });
    if (Object.keys(err).length) return;

    sent.textContent = '';
    sent.style.display = 'block';
    if (!/^\d{12,13}$/.test(WHATSAPP)) {
      sent.textContent = 'Canal de WhatsApp indisponível no momento. Utilize os demais canais oficiais do escritório.';
      return;
    }
    var text = ['*Solicitação de atendimento (site)*', '', 'Nome: ' + v.nome, 'Telefone: ' + v.tel, 'Assunto: ' + v.assunto, '', 'Mensagem: ' + v.msg].join('\n');
    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
    var link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'abra por aqui';
    sent.append('Sua mensagem foi preparada no WhatsApp do escritório. Toque em enviar no aplicativo para concluir. Se não abriu automaticamente, ', link, '.');
    window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
