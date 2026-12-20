// Info APK dari server Aurova: versi, ukuran, jumlah unduhan, dan SHA-256.
(function(){
  var C = window.AUROVA_CONFIG || {};
  var base = C.apiBase || 'https://api.aurova.web.id';

  function set(key, value){
    [].forEach.call(document.querySelectorAll('[data-apk="' + key + '"]'), function(el){
      el.textContent = value;
    });
  }
  function mb(bytes){
    return (bytes / 1000000).toFixed(1).replace('.', ',') + ' MB';
  }
  function tanggal(iso){
    try {
      return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
    } catch(e) { return '—'; }
  }

  fetch(base + '/v1/apk/info', { cache: 'no-store' })
    .then(function(r){ if(!r.ok) throw new Error('status ' + r.status); return r.json(); })
    .then(function(d){
      set('version', d.version);
      set('size', mb(d.size));
      set('downloads', d.downloads.toLocaleString('id-ID'));
      set('sha', d.sha256);
      set('date', tanggal(d.at));
      set('min', 'Android ' + d.min_android + '.0 ke atas');
    })
    .catch(function(){ /* tetap tampil tanda — kalau server belum siap */ });
})();
