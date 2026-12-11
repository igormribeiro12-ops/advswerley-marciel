'use strict';
(function () {
  var mc = [document.modelContext, navigator.modelContext].filter(function (c, i, a) {
    return c && typeof c.registerTool === 'function' && a.indexOf(c) === i;
  });
  if (!mc.length) return;

  var site = 'https://werleymarcieladvocacia.com';
  var phone = '5594992573901';
  var office = {
    name: 'Werley Maciel Advocacia & Assessoria',
    type: 'Escritório de advocacia (LegalService)',
    lawyer: 'Dr. Werley Maciel',
    oab: 'OAB/PA 21.915',
    phone: '+55 94 99257-3901',
    whatsapp: 'https://wa.me/' + phone,
    email: 'wmadvocaciaassessoria@gmail.com',
    instagram: 'https://www.instagram.com/werleymaciel.advocacia/',
    address: 'Av. Carajás, nº 196, Qd. 28, Lt. 08, Vale dos Sonhos, Canaã dos Carajás/PA, CEP 68350-373, Brasil',
    map: 'https://maps.app.goo.gl/GFBWAK5RQNuDRz9u6',
    hours: 'Segunda a sexta, 08:00–12:00 e 14:00–18:00 (horário de Brasília, UTC−3)',
    parking: 'Estacionamento próprio',
    pages: { about: site + '/sobre', contact: site + '/contato', terms: site + '/termos', privacy: site + '/privacidade' },
    notice: 'Conteúdo informativo. Não constitui consulta jurídica; o envio de mensagem não estabelece relação cliente-advogado.'
  };
  var areas = [
    ['Direito Civil', 'Contratos, indenizações por danos materiais e morais, cobranças e execuções, relações de consumo, mediação e acordos.'],
    ['Direito Trabalhista', 'Verbas rescisórias, FGTS, vínculo empregatício, horas extras, acidente de trabalho, assédio moral, audiências e acordos.'],
    ['Direito de Família e Sucessões', 'Divórcio, guarda e convivência, pensão alimentícia, união estável, inventário, testamentos e planejamento sucessório.'],
    ['Direito Criminal', 'Inquéritos e depoimentos, audiências de custódia, liberdade provisória e habeas corpus, defesa em ações penais, recursos e execução penal.'],
    ['Direito Previdenciário', 'Aposentadorias, auxílio-doença, aposentadoria por invalidez, pensão por morte, BPC/LOAS, salário-maternidade e revisões do INSS.'],
    ['Direito Empresarial', 'Contratos empresariais, abertura e alteração de empresas, questões societárias, recuperação de créditos e consultoria preventiva.'],
    ['Direito Imobiliário', 'Compra e venda, análise documental de imóveis, locação e despejo, regularização e registro, usucapião e distratos.']
  ];
  var fold = function (t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var out = function (data) { return { content: [{ type: 'text', text: JSON.stringify(data) }] }; };
  var ro = { readOnlyHint: true };

  var tools = [{
    name: 'get_office_info',
    description: 'Get contact details, address, opening hours and responsible lawyer of Werley Maciel Advocacia, a law firm in Canaã dos Carajás, Pará, Brazil.',
    inputSchema: { type: 'object', properties: {} },
    annotations: ro,
    execute: function () { return out(office); }
  }, {
    name: 'list_practice_areas',
    description: 'List the legal practice areas of Werley Maciel Advocacia (civil, labor, family and inheritance, criminal, social security, business, real estate). Optionally filter by a keyword in Portuguese or English area name.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Optional keyword to filter areas, e.g. "trabalhista" or "família".' } } },
    annotations: ro,
    execute: function (input) {
      var q = fold(input && input.query);
      var list = areas.filter(function (a) { return !q || fold(a[0] + ' ' + a[1]).indexOf(q) !== -1; })
        .map(function (a) { return { area: a[0], summary: a[1] }; });
      return out({ areas: list, details: site + '/#atuacao', notice: office.notice });
    }
  }, {
    name: 'get_whatsapp_contact_link',
    description: 'Build a WhatsApp link (wa.me) to contact the Werley Maciel Advocacia office, with an optional pre-filled message. It only returns the link; it does not send anything.',
    inputSchema: { type: 'object', properties: { message: { type: 'string', maxLength: 500, description: 'Optional message in Portuguese to pre-fill in WhatsApp.' } } },
    annotations: ro,
    execute: function (input) {
      var msg = String((input && input.message) || 'Olá, gostaria de falar com o escritório de advocacia.').slice(0, 500);
      return out({ url: 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg), hours: office.hours, notice: office.notice });
    }
  }];

  mc.forEach(function (c) {
    tools.forEach(function (t) { try { c.registerTool(t); } catch (e) {} });
  });
})();
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  var ano = $('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  var header = document.querySelector('header');
  var sub = document.body.classList.contains('sub');
  var onScroll = function () { header.classList.toggle('solid', sub || window.scrollY > 40); };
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
