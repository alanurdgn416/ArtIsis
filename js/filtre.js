// Koleksiyon filtresi: malzeme (doğal taş / çelik) + ürün türü + fiyat sıralaması
(function () {
  var form = document.getElementById('filtre');
  if (!form) return;
  document.documentElement.classList.add('js');

  var grid = document.getElementById('urun-listesi');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var sonuc = document.getElementById('sonuc');
  var bos = document.getElementById('bos');
  var combos = document.querySelectorAll('.combo-list a');
  var MAT = { 'dogal-tas': 'Doğal Taş', 'celik': 'Çelik' };
  var TUR = { kolye: 'Kolyeler', kupe: 'Küpeler', yuzuk: 'Yüzükler', bileklik: 'Bileklikler' };

  function setRadio(name, value) {
    var r = form.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (r) r.checked = true;
  }
  function value(name) {
    var r = form.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : 'hepsi';
  }

  function uygula(urlGuncelle) {
    var m = value('malzeme'), t = value('tur'), s = form.sirala.value, n = 0;

    cards.forEach(function (c) {
      var ok = (m === 'hepsi' || c.dataset.malzeme === m) && (t === 'hepsi' || c.dataset.tur === t);
      c.hidden = !ok;
      if (ok) n++;
    });

    var sirali = cards.slice().sort(function (a, b) {
      if (s === 'artan') return a.dataset.fiyat - b.dataset.fiyat;
      if (s === 'azalan') return b.dataset.fiyat - a.dataset.fiyat;
      return a.dataset.sira - b.dataset.sira;
    });
    sirali.forEach(function (c) { grid.appendChild(c); });

    var baslik = (m !== 'hepsi' ? MAT[m] + ' ' : '') + (t !== 'hepsi' ? TUR[t] : (m !== 'hepsi' ? 'Takılar' : 'Tüm takılar'));
    sonuc.textContent = baslik + ': ' + n + ' ürün listeleniyor';
    bos.hidden = n !== 0;

    combos.forEach(function (a) {
      var aktif = a.dataset.malzeme === m && a.dataset.tur === t;
      a.classList.toggle('is-active', aktif);
      if (aktif) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });

    if (urlGuncelle && window.history.replaceState) {
      var q = [];
      if (m !== 'hepsi') q.push('malzeme=' + m);
      if (t !== 'hepsi') q.push('tur=' + t);
      if (s !== 'onerilen') q.push('sirala=' + s);
      history.replaceState(null, '', location.pathname + (q.length ? '?' + q.join('&') : '') + '#urunler');
    }
  }

  // Adres çubuğundaki ?malzeme=...&tur=... değerlerini uygula
  var params = new URLSearchParams(location.search);
  if (params.get('malzeme')) setRadio('malzeme', params.get('malzeme'));
  if (params.get('tur')) setRadio('tur', params.get('tur'));
  if (params.get('sirala')) form.sirala.value = params.get('sirala');
  uygula(false);
  if (params.get('malzeme') || params.get('tur')) {
    document.getElementById('urunler').scrollIntoView();
  }

  form.addEventListener('change', function () { uygula(true); });

  combos.forEach(function (a) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      setRadio('malzeme', a.dataset.malzeme);
      setRadio('tur', a.dataset.tur);
      uygula(true);
      document.getElementById('urunler').scrollIntoView({ behavior: 'smooth' });
    });
  });
})();
