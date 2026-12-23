# United Fleet Signature Studio

Gmail için HTML imza oluşturucu. Vite ve ES modülleriyle çalışır. Backend, veritabanı veya API anahtarı gerekmez. Node.js 20+ ve npm kullan.

## Lokal geliştirme

```sh
npm ci
npm run dev
```

Terminaldeki yerel adresi aç. Vite varsayılan olarak http://localhost:5173 adresini kullanır. Profil verileri tarayıcının localStorage alanında, her origin için ayrı tutulur. Varsayılanları değiştirdiğinde eski bir profil görünüyorsa ilk profilde sıfırlama düğmesini kullan.

## Komutlar

| Komut | İşlev |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır. |
| `npm test` | İmza düzenlerini, linkleri, HTML kaçışını ve ekip paketini test eder. |
| `npm run format` | Kaynakları Prettier ile biçimlendirir. |
| `npm run check` | Biçim kontrolü, test ve üretim derlemesini çalıştırır. |
| `npm run build` | Uygulamayı ve bağımsız ekip dosyasını dist/ altına yazar. |
| `npm run build:team` | Yalnızca dist/United-Fleet-Studio.html dosyasını üretir. |
| `npm run preview` | Derlenmiş uygulamayı yerelde sunar. |

## Nereden değiştirilir?

- `src/profile.js` şirket bilgilerini ve ortak tasarım tercihlerini tutar.
- `src/personal.js` Kelly Grant'in başlangıç profilini içerir. Kaynakları herkese açık bir repoya göndermeden önce kişisel alanları kaldırabilirsin. Başlangıç profilini boş bırakmak için `export const personal = {};` yeterli.
- `src/designs.js` şablon adlarını ve renklerini içerir. Kaydedilmiş profiller şablonları sıra numarasıyla bulur. Yeni şablonu sona ekle.
- `src/signatures.js` e-postaya giden tabloları ve satır içi stilleri üretir. İlk altı şablon mobilde ortak bir düzen kullanır. `src/collection.js` yeni şablonların masaüstü ve mobil düzenlerini, `src/appearance.js` renk ve yazı tercihlerini içerir.
- `src/assets.js` her görsel için yerel dosya ile herkese açık HTTPS adresini eşleştirir. Önizleme public/ altından yüklenir. Kopyalanan imzada harici görsellerin yüklenmesi için internet gerekir.
- `index.html`, `src/studio.js`, `src/studio.css` ve `src/icons.js` düzenleyicinin arayüzünü oluşturur.
- `scripts/team.js` bağımsız ekip dosyasına fontları ve görselleri gömer. Kişisel modülü boş bir modülle değiştirir. Vite geliştirme sunucusu bu dosyayı indirme sırasında üretir.
- `tests/signatures.test.js` Node'un yerleşik test aracını kullanır.

## Gmail ve ekip kullanımı

**Yeni** filtresi Noel Postası, Yeni Yıl, Apex, Waybill, Lakeshore, Signal ve Atlas şablonlarını gösterir. Yeni profiller Apex ile açılır. **Tasarım** sekmesinde her şablon için ayrı bir vurgu ve arka plan rengi seçebilirsin. Yazı, köşe, logo, iletişim satırları ve bağlantı düğmesi tercihleri profilin tüm şablonlarına uygulanır.

**Tasarım → İletişim ikonları** bölümünden tek tıkla ofis, direkt hat, e-posta ve adres ikonlarını birlikte değiştir. Klasik, Daire, Kare, Harfler, Renkli ve Emoji setleri harici görsel kullanmaz. Simgelerin görünümü cihazın yazı tiplerine göre değişebilir.

**GIF** sekmesindeki altı şerit ve üç hareketli logo, paylaşılan Google Drive dosyalarına bağlıdır. Şeridi imzanın üstüne veya altına yerleştirebilirsin. Önizleme, hazır animasyonları yerel dosyalardan gösterir. İmzayı kopyalayınca veya HTML olarak indirince görsellerin herkese açık adresleri kullanılır. Noel Postası ve Yeni Yıl şablonlarında **Tasarım** sekmesinden kutlama metnini düzenleyebilir veya silerek gizleyebilirsin. Şablonun kendi logosuna dönmek için **Şablona göre** seçeneğini kullan.

**Kendi GIF’ini kullanmak için** doğrudan HTTPS adresini veya Google Drive dosya bağlantısını **GIF bağlantısı** ya da **Logo GIF bağlantısı** alanına yapıştır. Drive'da dosyanın paylaşım ayarını **Bağlantıya sahip herkes → Görüntüleyici** yap. Uygulama dosya bağlantısını görsel adresine çevirir. Her animasyonun bağlantısı ayrı kaydedilir. Alanı temizleyerek hazır adrese dönebilirsin. Dosyayı silmek veya erişimi kısıtlamak, gönderilmiş imzalardaki görselin yüklenmesini engelleyebilir.

Ekibin hazır görsel bağlantıları `src/assets.js` içindeki her dosya çiftinin ikinci değeridir. Bu adresleri güncellediğinde uygulamayı yeniden derle. Bağlantısı olmayan yerel animasyonlar indirilen HTML dosyasına gömülür. Gmail'e kopyalarken bağlantısı olmayan şerit atlanır ve bağlantısı olmayan hareketli logo yerine sabit logo kullanılır.

[Gmail imzaları için 10.000 karakter sınırı](https://support.google.com/mail/answer/8395?hl=tr) görselleri de kapsar. [Google görsel boyutları için en fazla 1.000 × 100 piksel belirtiyor](https://support.google.com/mail/answer/11468381?hl=tr). Sayaç kopyalanacak HTML uzunluğunu ölçer. Yapıştırırken eklenen biçimlendirme sonucu değiştirebilir. Gmail’e aktarırken GIF gömülü HTML dosyasından kopyalamak yerine stüdyodaki kopyalama düğmesini kullan. İmza uzun gelirse **Kısa sürüm** ile resimleri ve tabloları kaldırıp iletişim bağlantılarını koruyabilirsin.

**İmzayı kopyala** düğmesi veya önizlemedeki imzanın tamamını seçip ⌘C / Ctrl+C yapmak panoya aynı HTML ve düz metni yazar. Böylece önizlemenin yerel görsel yolları ve zemin rengi Gmail’e taşınmaz. Biçim kaybolursa yanındaki menüden imzayı seçip elle kopyala. Gmail'in genel ayarlarında imza alanına normal yapıştırma komutuyla ekle. Gerçek bir e-postada görselleri ve bağlantıları kontrol et.

Ekip arkadaşlarına yalnızca `dist/United-Fleet-Studio.html` gönderebilirsin. Bu dosya tek başına açılır. Ana uygulamanın derlemesi kişisel başlangıç profilini içerir. Kullanıcıların tarayıcıda oluşturduğu profiller derlemeye aktarılmaz.

Inter yazı tipinin lisansı `public/Inter-LICENSE.txt` içindedir.
