# ArtIsis Accessories

YBS215 Web Tasarımına Giriş dersi proje çalışması. Piri Reis Üniversitesi, Yönetim Bilişim Sistemleri.

Ekip: Ceren Özgür, Alanur Doğan, Hiranur Güçlü

## Sayfalar
- `index.html`: Ana Sayfa (öne çıkanlar, kategoriler, müşteri yorumları)
- `koleksiyon.html`: Koleksiyon. 81 ürün; **malzeme** (Doğal Taş / Çelik) ve **ürün türü** (Kolye / Küpe / Yüzük / Bileklik) filtresi, fiyat sıralaması
- `urunler/*.html`: Her ürün için detay sayfası (bilgiler, taş/malzeme açıklaması, yorumlar ve puanlar, benzer ürünler)
- `burclar.html`: Burcuna Özel: 12 burç için doğal taş kolye, küpe, yüzük ve bileklik önerileri (4'lü seti tek tıkla sepete ekleme)
- `siparis.html`: Sipariş ekranı (sepet, müşteri bilgileri, ödeme seçimi → WhatsApp veya e-posta ile gönderim)
- `hakkimizda.html`: Hakkımızda
- `iletisim.html`: İletişim (e-posta, telefon, WhatsApp, sipariş adımları)
- `404.html`: Bulunamayan sayfalar için

## İletişim
- E-posta: artisisi@gmail.com
- Telefon / WhatsApp: 0552 651 46 41

## Teknolojiler
HTML5, CSS3 (`style.css`), az miktarda JavaScript (`js/filtre.js`, `js/siparis.js`, ürün listesi `js/urunler.js`).
Sunucu gerekmez; GitHub Pages'te doğrudan çalışır.

## Görseller
- `gorseller/*.jpg`: kategori fotoğraflarından kırpılmış ürün fotoğrafları
- `gorseller/*.svg`: henüz fotoğrafı olmayan ürünler için çizim görseller. Gerçek ürün fotoğrafı çekildiğinde
  aynı ada sahip bir dosya koyup ilgili HTML'deki uzantıyı `.jpg` yapmanız yeterli.

## GitHub Pages'e yükleme
1. Bu klasördeki tüm dosyaları depo kök dizinine yükleyin (`.nojekyll` dahil).
2. GitHub → Settings → Pages → Source: "Deploy from a branch", Branch: `main`, klasör `/ (root)`.
3. Birkaç dakika sonra site `https://<kullanıcı-adı>.github.io/<depo-adı>/` adresinde yayında olur.
