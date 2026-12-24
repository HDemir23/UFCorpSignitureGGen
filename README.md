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
- `src/assets.js` yerel dosyaları [paylaşılan Drive klasöründeki](https://drive.google.com/drive/folders/1swiUzo6lcZXxks8ZhCi0u97rCHyTGvLe?usp=sharing) dosya kimlikleriyle eşleştirir. `src/urls.js` bu kimlikleri ve kullanıcının girdiği Drive dosya bağlantılarını doğrudan görsel adresine çevirir.
- `index.html`, `src/studio.js`, `src/studio.css` ve `src/icons.js` düzenleyicinin arayüzünü oluşturur.
- `scripts/team.js` bağımsız ekip dosyasına fontları ve görselleri gömer. Kişisel modülü boş bir modülle değiştirir. Vite geliştirme sunucusu bu dosyayı indirme sırasında üretir.
- `tests/signatures.test.js` Node'un yerleşik test aracını kullanır.

## Gmail ve ekip kullanımı

Hazır logolar, GIF’ler, iletişim ikonları ve arka planlar için bağlantı girmen gerekmez. Stüdyoda **Kısa sürüm** kapalıyken **İmzayı kopyala** düğmesine bas. [Gmail ayarlarında](https://mail.google.com/mail/u/0/#settings/general) **Genel → İmza** alanına yapıştır ve sayfanın altında **Değişiklikleri kaydet** düğmesine bas. Daha önce kaydettiğin imzayı güncellemek için eski içeriği yeni kopyayla değiştir.

Stüdyo hazır görselleri yerel dosyalardan gösterir. Kopyalanan imza ve indirilen imza HTML’i görselleri internetten yükler. Profildeki özel bağlantılar önceliklidir. Hazır görsele dönmek için ilgili bağlantı alanını temizle.

[16 yeni imzayı galeride aç](output/road-editions.html) veya [Sprinter paketini indir](output/United-Fleet-Sprinter-Art.zip). ZIP’i açtıktan sonra `United-Fleet.html` dosyasında imzaları önizleyebilirsin. `Posters` klasöründe dört yüksek çözünürlüklü arka plan, `Motion` klasöründe altı GIF ve sabit kareleri var.

**Sanat** filtresi [dört Sprinter arka planını](output/playwright/sprinter-series.png) ve [altı hareketli kartpostalı](output/playwright/moving-postcards.png) gösterir. **Yeni** filtresinde bu on tasarımın yanı sıra [Convoy, Folio, Relay, Airmail, Frequency ve Manifest](output/playwright/fleet-collection.png) ile önceki koleksiyonlar bulunur. Yeni profiller Apex ile açılır.

**Blacktop, Red Rock, Cloud Nine ve Afterburn** şablonlarında **Tasarım → Arka plan görseli** bölümünden JPG’yi indirebilir veya kendi görselinin bağlantısını girebilirsin. **İlk görseli kullan** önceki çizimi açar. Her iki sürümün de hazır bağlantısı vardır. Posta uygulaması arka planı kaldırırsa **PNG olarak indir** ile imzanın sabit görselini alabilirsin. PNG’de bağlantılar ve animasyonlar çalışmaz.

**Nightwave, High Noon, Ukiyo, Pop Express, Pacific Club ve Northbound** kendi hareketli şeritleriyle açılır. **GIF** sekmesinde şeridi değiştirebilir, kaldırabilir veya **Şablonun çizimine dön** ile geri getirebilirsin. Her kartın seçimi ayrı tutulur.

**Tasarım** sekmesinde her şablon için ayrı bir vurgu ve arka plan rengi seçebilirsin. Yazı, köşe, logo, iletişim satırları ve bağlantı düğmesi tercihleri profilin tüm şablonlarına uygulanır.

**Tasarım → İletişim ikonları** bölümünden tek tıkla ofis, direkt hat, e-posta ve adres ikonlarını birlikte değiştir. Klasik, Daire, Kare, Harfler, Renkli ve Emoji setleri harici görsel kullanmaz. Simgelerin görünümü cihazın yazı tiplerine göre değişebilir.

**GIF → Tır / Sprinter** seçimi dokuz şerit ve dokuz çerçeveli logonun araç türünü değiştirir. Sanat şablonlarında GIF’ler Sprinter ile başlar. Bu seçim diğer şablonlardan ayrı kaydedilir. Özel görseller ve orijinal şirket logosu değişmez.

**GIF → Orijinal logo** bölümündeki 18 animasyon şirketin tır amblemini kullanır. Tır ve Sprinter seçimi yalnızca şeridi değiştirir. **Sabit logo** düğmesiyle animasyonu kapatabilirsin. Her iki pakette de imza için 100 × 100 ve orijinal boyutta 680 × 658 piksel GIF’ler bulunur.

- [İlk seriyi önizle](output/United-Fleet-Original.gif) veya [ilk paketi indir](output/United-Fleet-Original.zip). Gece sürüşü, Altın iz ve Şehir ışıkları dahil dokuz seçenek var.
- [İkinci seriyi önizle](output/United-Fleet-Original-02.gif) veya [ikinci paketi indir](output/United-Fleet-Original-02.zip). Gün doğumu, Yağmur, Körfez köprüsü, Krom kanatlar, Yıldız geçidi, Havai fişek, Canlı rota, Balon vadisi ve Çöl yolu bu pakette.

**GIF → Çerçeveli** bölümündeki yeni logoları [yan yana önizleyebilir](output/United-Fleet-Logos.gif) veya [GIF ve PNG paketini indirebilirsin](output/United-Fleet-Logos.zip). Altın defne, Otoyol, Kutup ışıkları, Pusula, Damalı bayrak ve Şehir silüeti için hem Tır hem Sprinter sürümü var. Pakette her logo için 100 × 100 piksel hareketli GIF ve 600 × 600 piksel şeffaf arka planlı PNG bulunur.

Noel Postası ve Yeni Yıl şablonlarında **Tasarım** sekmesinden kutlama metnini düzenleyebilir veya silerek gizleyebilirsin. Şablonun kendi logosuna dönmek için **Şablona göre** seçeneğini kullan.

**Kendi GIF’ini kullanmak için** doğrudan HTTPS adresini veya Google Drive dosya bağlantısını **GIF bağlantısı** ya da **Logo GIF bağlantısı** alanına yapıştır. Drive'da dosyanın paylaşım ayarını **Bağlantıya sahip herkes → Görüntüleyici** yap. Uygulama dosya bağlantısını görsel adresine çevirir. Her animasyonun bağlantısı ayrı kaydedilir. Alanı temizleyerek hazır adrese dönebilirsin. Dosyayı silmek veya erişimi kısıtlamak, gönderilmiş imzalardaki görselin yüklenmesini engelleyebilir.

Drive’da bir görseli yeni bir dosyayla değiştirirsen `src/assets.js` içindeki dosya kimliğini güncelle. Görselin bağlantısını oturum açmadan kontrol et. Ardından `npm run build` ile uygulamayı ve ekip dosyasını yeniden oluştur. Eski imzalardaki bağlantılar güncellenene kadar önceki dosyaları erişime açık tut.

[Gmail imzaları için 10.000 karakter sınırı](https://support.google.com/mail/answer/8395?hl=tr) görselleri de kapsar. [Google görsel boyutları için en fazla 1.000 × 100 piksel belirtiyor](https://support.google.com/mail/answer/11468381?hl=tr). Sayaç kopyalanacak HTML uzunluğunu ölçer. Yapıştırırken eklenen biçimlendirme sonucu değiştirebilir. Gmail’e aktarırken GIF gömülü HTML dosyasından kopyalamak yerine stüdyodaki kopyalama düğmesini kullan. İmza uzun gelirse **Kısa sürüm** ile resimleri ve tabloları kaldırıp iletişim bağlantılarını koruyabilirsin.

**İmzayı kopyala** düğmesi veya önizlemedeki imzanın tamamını seçip ⌘C / Ctrl+C yapmak panoya aynı HTML ve düz metni yazar. Böylece önizlemenin yerel görsel yolları ve zemin rengi Gmail’e taşınmaz. Biçim kaybolursa yanındaki menüden imzayı seçip elle kopyala. Gmail'in genel ayarlarında imza alanına normal yapıştırma komutuyla ekle. Gerçek bir e-postada görselleri ve bağlantıları kontrol et.

Ekip arkadaşlarına yalnızca `dist/United-Fleet-Studio.html` gönderebilirsin. Bu dosya tek başına açılır. Ana uygulamanın derlemesi kişisel başlangıç profilini içerir. Kullanıcıların tarayıcıda oluşturduğu profiller derlemeye aktarılmaz.

Inter yazı tipinin lisansı `public/Inter-LICENSE.txt` içindedir.
