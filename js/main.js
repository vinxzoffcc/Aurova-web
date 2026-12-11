// Aurova landing page — interaksi
(function(){
  // 1. Isi link & teks dari js/config.js
  var C = window.AUROVA_CONFIG || {};
  [].forEach.call(document.querySelectorAll('[data-link]'), function(a){
    var url = C.links && C.links[a.getAttribute('data-link')];
    if(url) a.setAttribute('href', url);
  });
  [].forEach.call(document.querySelectorAll('[data-text]'), function(el){
    var v = C[el.getAttribute('data-text')];
    if(v) el.textContent = v;
  });

  // reveal on scroll
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el)});
  } else { els.forEach(function(el){el.classList.add('in')}); }

  // carousel
  var t=document.getElementById('track');
  function step(d){ t.scrollBy({left:d*Math.min(t.clientWidth*.8,520),behavior:'smooth'}); }
  document.getElementById('prev').onclick=function(){step(-1)};
  document.getElementById('next').onclick=function(){step(1)};
})();
