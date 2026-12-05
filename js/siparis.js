// Sipariş sayfası: sepet (tarayıcıda saklanır) + WhatsApp / e-posta ile gönderim
(function () {
  var form = document.getElementById('siparis-formu');
  if (!form || !window.ARTISIS_URUNLER) return;

  var TEL = '905526514641';
  var EPOSTA = 'artisisi@gmail.com';
  var ANAHTAR = 'artisis-sepet';
  var urunler = {};
  window.ARTISIS_URUNLER.forEach(function (u) { urunler[u.slug] = u; });

  var sec = document.getElementById('urun-sec');
  var adet = document.getElementById('adet');
  var not = document.getElementById('urun-not');
  var liste = document.getElementById('sepet');
  var bosMesaj = document.getElementById('sepet-bos');
  var hata = document.getElementById('form-hata');

  function oku() {
    try { return JSON.parse(localStorage.getItem(ANAHTAR)) || []; } catch (e) { return []; }
  }
  var sepet = oku().filter(function (s) { return urunler[s.slug]; });
  function kaydet() {
    try { localStorage.setItem(ANAHTAR, JSON.stringify(sepet)); } catch (e) { /* gizli mod vb. */ }
  }
  function tl(n) { return n.toLocaleString('tr-TR') + ' TL'; }

  function ekle(slug, miktar, aciklama) {
    miktar = Math.max(1, Math.min(20, parseInt(miktar, 10) || 1));
    aciklama = (aciklama || '').trim();
    var var_ = sepet.filter(function (s) { return s.slug === slug && s.not === aciklama; })[0];
    if (var_) var_.adet = Math.min(20, var_.adet + miktar);
    else sepet.push({ slug: slug, adet: miktar, not: aciklama });
    kaydet(); ciz();
  }

  function ciz() {
    liste.innerHTML = '';
    var toplam = 0;
    sepet.forEach(function (s, i) {
      var u = urunler[s.slug];
      toplam += u.fiyat * s.adet;
      var li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML =
        '<img src="' + u.gorsel + '" alt="" width="64" height="64">' +
        '<div class="cart-info"><a href="urunler/' + u.slug + '.html"></a><span class="cart-meta"></span></div>' +
        '<div class="cart-qty">' +
          '<button type="button" data-islem="azalt" data-i="' + i + '" aria-label="Adedi azalt">−</button>' +
          '<span>' + s.adet + '</span>' +
          '<button type="button" data-islem="arttir" data-i="' + i + '" aria-label="Adedi artır">+</button>' +
        '</div>' +
        '<span class="cart-price">' + tl(u.fiyat * s.adet) + '</span>' +
        '<button type="button" class="cart-remove" data-islem="sil" data-i="' + i + '" aria-label="Sepetten çıkar">×</button>';
      li.querySelector('.cart-info a').textContent = u.ad;
      li.querySelector('.cart-meta').textContent = u.malzeme + ' · ' + u.tur + (s.not ? ' · ' + s.not : '');
      liste.appendChild(li);
    });
    bosMesaj.hidden = sepet.length > 0;
    document.getElementById('ara-toplam').textContent = tl(toplam);
    document.getElementById('toplam').textContent = tl(toplam);
    return toplam;
  }

  liste.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-islem]');
    if (!b) return;
    var i = +b.dataset.i, islem = b.dataset.islem;
    if (islem === 'sil') sepet.splice(i, 1);
    if (islem === 'arttir') sepet[i].adet = Math.min(20, sepet[i].adet + 1);
    if (islem === 'azalt') { sepet[i].adet--; if (sepet[i].adet < 1) sepet.splice(i, 1); }
    kaydet(); ciz();
  });

  document.getElementById('sepete-ekle').addEventListener('click', function () {
    ekle(sec.value, adet.value, not.value);
    adet.value = 1; not.value = '';
    hata.hidden = true;
  });

  // Ürün veya burç sayfasından gelindiyse (?urun=...&urun=...) ürünleri sepete ekle
  var gelenler = new URLSearchParams(location.search).getAll('urun').filter(function (g) { return urunler[g]; });
  gelenler.forEach(function (gelen) {
    sec.value = gelen;
    if (!sepet.some(function (s) { return s.slug === gelen; })) ekle(gelen, 1, '');
  });
  if (gelenler.length && history.replaceState) history.replaceState(null, '', location.pathname);
  ciz();

  var kanal = 'whatsapp';
  form.querySelectorAll('button[type="submit"]').forEach(function (b) {
    b.addEventListener('click', function () { kanal = b.dataset.kanal; });
  });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    hata.hidden = true;
    if (!sepet.length) {
      hata.textContent = 'Sepetin boş. Lütfen en az bir ürün ekle.';
      hata.hidden = false; sec.focus(); return;
    }
    // Ürün seçimi alanları zorunlu değil; sadece müşteri bilgilerini kontrol et
    if (!form.checkValidity()) {
      hata.textContent = 'Lütfen * ile işaretli alanları eksiksiz doldur.';
      hata.hidden = false;
      form.reportValidity();
      return;
    }
    var f = form.elements;
    if (f.telefon.value.replace(/\D/g, '').length < 10) {
      hata.textContent = 'Lütfen geçerli bir telefon numarası yaz (en az 10 rakam).';
      hata.hidden = false; f.telefon.focus(); return;
    }
    var no = 'AI-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + Math.floor(1000 + Math.random() * 9000);
    var toplam = 0;
    var satirlar = sepet.map(function (s) {
      var u = urunler[s.slug];
      toplam += u.fiyat * s.adet;
      return '• ' + u.ad + ' x' + s.adet + ' = ' + tl(u.fiyat * s.adet) + (s.not ? ' (' + s.not + ')' : '');
    });
    var metin = [
      'Merhaba ArtIsis, sipariş vermek istiyorum.',
      'Sipariş no: ' + no,
      '',
      'Ürünler:',
      satirlar.join('\n'),
      'Ara toplam: ' + tl(toplam) + ' (kargo hariç)',
      '',
      'Ad Soyad: ' + f.ad.value.trim(),
      'Telefon: ' + f.telefon.value.trim(),
      f.eposta.value.trim() ? 'E-posta: ' + f.eposta.value.trim() : '',
      'Adres: ' + f.adres.value.trim() + ', ' + f.ilce.value.trim() + ' / ' + f.il.value.trim(),
      'Ödeme: ' + f.odeme.value,
      f.not.value.trim() ? 'Not: ' + f.not.value.trim() : ''
    ].filter(function (x, i, a) { return x !== '' || (a[i - 1] !== ''); }).join('\n');

    var url = kanal === 'eposta'
      ? 'mailto:' + EPOSTA + '?subject=' + encodeURIComponent('Sipariş ' + no) + '&body=' + encodeURIComponent(metin)
      : 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(metin);
    if (kanal === 'eposta') location.href = url; else window.open(url, '_blank', 'noopener');

    document.getElementById('siparis-no').textContent = no;
    document.querySelector('.order-layout').hidden = true;
    var ok = document.getElementById('basarili');
    ok.hidden = false; ok.focus();
    sepet = []; kaydet();
  });
})();
