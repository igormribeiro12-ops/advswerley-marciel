'use strict';

(function(){
  /* Configuração: preencher com os dados oficiais */
  var WHATSAPP = ""; // ex.: "5594999999999"
  var MAPS_URL = ""; // link do Google Maps enviado pelo cliente

  try{document.getElementById('ano').textContent=new Date().getFullYear();}catch(e){}
  if(/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)/.test(MAPS_URL)){['maplink','maplink2'].forEach(function(id){document.getElementById(id).href=MAPS_URL;});}

  var header=document.getElementById('top');
  function onScroll(){header.classList.toggle('solid',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');header.classList.add('solid');});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');});});

  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12}):null;
  document.querySelectorAll('.reveal').forEach(function(el,i){if(io){el.style.transitionDelay=((i%4)*90)+'ms';io.observe(el);}else el.classList.add('in');});

  function openModal(id){document.getElementById('m-'+id).classList.add('open');document.body.style.overflow='hidden';}
  function closeAll(){document.querySelectorAll('.modal.open').forEach(function(m){m.classList.remove('open');});document.body.style.overflow='';}
  document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();openModal(b.getAttribute('data-open'));});});
  document.querySelectorAll('.modal').forEach(function(m){m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('close'))closeAll();});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll();});
  document.querySelectorAll('.g').forEach(function(f){f.addEventListener('click',function(){var i=f.querySelector('img');var lb=document.getElementById('lb-img');lb.src=i.src;lb.alt=i.alt;openModal('lightbox');});});

  var form=document.getElementById('form');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    function clean(s,max){return String(s).replace(/[\u0000-\u0008\u000B-\u001F\u007F<>]/g,'').trim().slice(0,max);}
    var v={nome:clean(form.nome.value,80),tel:clean(form.tel.value,20),assunto:['Agendamento de atendimento','Informações gerais','Outro assunto'].indexOf(form.assunto.value)>-1?form.assunto.value:'',msg:clean(form.msg.value,1000),consent:document.getElementById('consent').checked};
    var err={};
    if(v.nome.length<3)err.nome='Informe seu nome.';
    if(v.tel.replace(/\D/g,'').length<10)err.tel='Informe um telefone válido com DDD.';
    if(!v.assunto)err.assunto='Selecione um assunto.';
    if(v.msg.length<10)err.msg='Escreva uma mensagem com ao menos 10 caracteres.';
    if(!v.consent)err.consent='É necessário concordar com a Política de Privacidade.';
    form.querySelectorAll('.err').forEach(function(d){d.textContent=err[d.getAttribute('data-for')]||'';});
    if(Object.keys(err).length)return;
    var text=['*Solicitação de atendimento (site)*','','Nome: '+v.nome,'Telefone: '+v.tel,'Assunto: '+v.assunto,'','Mensagem: '+v.msg].join('\n');
    var url='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(text);
    var link=document.getElementById('walink');link.href=url;
    document.getElementById('sent').style.display='block';
    if(!/^\d{12,13}$/.test(WHATSAPP)){document.getElementById('sent').textContent='Número de WhatsApp do escritório ainda não configurado.';return;}
    try{window.open(url,'_blank','noopener,noreferrer');}catch(x){}
  });
})();
