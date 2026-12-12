// Aurova landing page — interaksi
(function(){
  var C = window.AUROVA_CONFIG || {};
  [].forEach.call(document.querySelectorAll('[data-link]'), function(a){
    var url = C.links && C.links[a.getAttribute('data-link')];
    if(url) a.setAttribute('href', url);
  });
  [].forEach.call(document.querySelectorAll('[data-text]'), function(el){
    var v = C[el.getAttribute('data-text')];
    if(v) el.textContent = v;
  });

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  var els = [].slice.call(document.querySelectorAll('.card,.step-list li,.room,.dl,details,.b-list li'));
  els.forEach(function(e){ e.classList.add('rv'); });
  if('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.1});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }

  // galeri: tombol + drag
  var t = document.getElementById('track');
  function step(d){ t.scrollBy({left:d*Math.min(t.clientWidth*.7,560),behavior:reduce?'auto':'smooth'}); }
  document.getElementById('prev').onclick = function(){ step(-1); };
  document.getElementById('next').onclick = function(){ step(1); };
  t.addEventListener('keydown', function(e){
    if(e.key==='ArrowRight'){ step(1); e.preventDefault(); }
    if(e.key==='ArrowLeft'){ step(-1); e.preventDefault(); }
  });
  var down=false, sx=0, sl=0;
  t.addEventListener('pointerdown', function(e){ if(e.pointerType!=='mouse') return; down=true; sx=e.clientX; sl=t.scrollLeft; });
  window.addEventListener('pointermove', function(e){ if(!down) return; t.classList.add('drag'); t.scrollLeft = sl-(e.clientX-sx); });
  window.addEventListener('pointerup', function(){ down=false; t.classList.remove('drag'); });

  // Dynamic Island hidup
  var isl = document.getElementById('island');
  var T = document.getElementById('islTitle'), S = document.getElementById('islSub'), L = document.getElementById('islLyric');
  var seq = [
    {s:0,t:'Aurova',u:'siap dengerin?'},
    {s:1,t:'Lagi diputar',u:'Aurova · Liquid Glass'},
    {s:2,t:'Lagi diputar',u:'Aurova · Liquid Glass',l:'♪ lirik jalan sendiri, kata demi kata'},
    {s:2,t:'Lagi diputar',u:'Aurova · Liquid Glass',l:'♪ tetap kelihatan di atas aplikasi lain'},
    {s:3,t:'Dengar Bersama',u:'4 orang masuk lewat QR'}
  ], i = 0;
  function show(n){
    var o = seq[n];
    isl.setAttribute('data-state', o.s);
    T.textContent = o.t; S.textContent = o.u; L.textContent = o.l || '';
  }
  if(reduce){ show(2); }
  else { show(0); setInterval(function(){ i=(i+1)%seq.length; show(i); }, 2800); }
})();
