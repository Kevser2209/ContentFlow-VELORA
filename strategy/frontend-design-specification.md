# VELORA Creative Studio — Ön Yüz Tasarım Spesifikasyonu

**Sürüm:** 1.0
**Tarih:** 13.12.2026
**Statü:** Onaylı tasarım yönü. **Henüz uygulanmamıştır;** kod, bağımlılık veya arayüz dosyası yoktur.

> VELORA eğitim amaçlı kurgusal bir markadır. Arayüz, mevcut proje belgelerini **olduğu gibi** sunar; eksik medyayı, araştırma bulgusunu, prompt deneyini veya kalite değerlendirmesini **uydurmaz.**

## 1. Onaylı Tasarım Konsepti

**Yalnızca "Editorial Luxury".** Arayüz, lüks bir cilt bakımı dergisi ve dijital marka kitabı gibi hissettirmelidir.

**Kesinlikle karıştırılmayacak konseptler:** Cinematic Experience, Creative Atelier, Bento Grid, geleneksel SaaS kontrol paneli.

### Tasarım İlkeleri
| İlke | Uygulama |
|---|---|
| Asimetrik editoryal yerleşim | Metin ve görsel blokları ızgara üzerinde kasıtlı olarak kaydırılmış; simetrik kart dizileri yok |
| Büyük zarif serif tipografi | Sayfa başlıkları ve bölüm numaraları iri ve ince serif |
| Cömert boşluk | Boşluk bir tasarım öğesi; yoğun bilgi bile sayfa sayfa, nefesli sunulur |
| İnce dekoratif çizgiler | 1 px ayraçlar, bölüm numaraları, kenar notları |
| Yatay gezinme | Üstte yatay menü; kenar çubuğu yok |
| Büyük editoryal ürün fotoğrafı | Görseller **üretildiğinde** geniş ve tam sayfa gösterilir (bkz. Bölüm 9) |
| İnce geçişler ve animasyonlar | Yumuşak belirme, çizgi çizilmesi; abartılı hareket yok |
| Rafine tipografik hiyerarşi | Az sayıda, net seviye (Bölüm 3) |

### Kaçınılacaklar
Geleneksel kenar çubuğu paneli · yinelenen yuvarlak kartlar · bento ızgara · neon renkler · aşırı gradyan · glassmorphism · jenerik "yapay zekâ SaaS" estetiği.

## 2. Renk Sistemi

Mevcut palet **değiştirilmez** ([color-palette.md](../brand-identity/color-palette.md)).

| Token | Hex | Arayüzde rolü |
|---|---|---|
| `--ivory` | `#F5F0E8` | Ana sayfa zemini |
| `--sand` | `#D8C8B5` | İkincil bölüm zemini, ince çizgi tonu |
| `--sage` | `#8C9680` | Vurgu çizgisi, durum etiketi (büyük/ikincil kullanım) |
| `--olive` | `#454D3D` | Başlıklar, bağlantı, koyu bölüm zemini |
| `--charcoal` | `#252823` | Gövde metni, çizgiler |

**Kurallar:** Düz renkler; gradyan yok veya yalnızca çok hafif zemin geçişi. Küçük metinde Sage/Sand üzerinde yazı yok. **Kontrast oranları henüz test edilmemiştir (⏳);** uygulama sırasında araçla ölçülüp kaydedilecektir, tahmini değer yazılmayacaktır.

## 3. Tipografi

| Rol | Aile | Not |
|---|---|---|
| Başlık / görüntü | **Cormorant Garamond** | İnce ve hafif ağırlıklar, iri boyut |
| Gövde / arayüz | **Manrope** | Okunabilirlik, etiketler, tablolar |

> **Lisans doğrulaması bekliyor (⏳).** İki aile için kullanım koşulları doğrudan kaynaklarından teyit edilecek; barındırma yöntemi (yerel dosya veya harici servis) bu teyitle birlikte seçilecek.
>
> **Uyum notu:** [visual-guidelines.md](../brand-identity/visual-guidelines.md) gövde fontu adayları olarak Jost ve Inter'i listeler. Bu onaylı yön, arayüz için Manrope'u önerir. Mevcut marka belgesi **değiştirilmemiştir;** marka materyallerinde Manrope'un da kullanılıp kullanılmayacağı proje sahibinin kararına bırakılmıştır.

### Hiyerarşi (Öneri — Uygulamada Ayarlanabilir)
| Seviye | Kullanım | Karakter |
|---|---|---|
| Display | Sayfa açılış başlığı | Cormorant Garamond, çok iri, ince, sıkı satır aralığı |
| H2 | Bölüm başlığı | Cormorant Garamond, iri |
| H3 | Alt başlık | Cormorant Garamond, orta |
| Gövde | Paragraf | Manrope, rahat satır aralığı, 60–75 karakter satır genişliği |
| Etiket | Üst başlık (eyebrow), durum, tablo başlığı | Manrope, küçük, büyük harf, geniş harf aralığı |
| Dipnot | Kaynak, durum notu | Manrope, küçük |

**Test gereksinimi:** Türkçe karakterler (ç, ğ, ı, İ, ö, ş, ü) iki fontta da doğru görüntülenmeli; özellikle büyük `İ` ve noktasız `ı`.

## 4. Yerleşim Sistemi

| Alan | Karar |
|---|---|
| Izgara | 12 sütun masaüstünde; metin ve görsel blokları **farklı sütun aralıklarında** başlar (ör. başlık 1–7, kenar notu 9–12) |
| Boşluk | Bölümler arası geniş dikey boşluk; içerik sıkıştırılmaz |
| Maksimum metin genişliği | Okunabilir satır uzunluğu korunur |
| Çizgiler | 1 px Charcoal (düşük opaklık) veya Sand; bölüm ayracı, bölüm numarası yanında kısa çizgi |
| Bölüm numaralandırma | "01 — Marka Kimliği" biçimi, ince çizgiyle |
| Alt bilgi | Kurgusal marka bildirimi ve yapay zekâ kullanımı notu her sayfada |

**Yasak yerleşimler:** Eşit boyutlu kart kafesi, bento düzeni, sol/sağ sabit kenar çubuğu, yoğun metrik panoları.

## 5. Gezinme

- **Üstte yatay menü:** VELORA kelime işareti solda; bölüm bağlantıları yatay.
- Aktif bölüm: alt çizgi (ince) ve renk değişimi.
- **Tablet:** Menü sıkışır; etiketler kısalır.
- **Mobil:** Yatay kaydırılabilir menü şeridi **veya** tam ekran, editoryal bir menü katmanı (kenar çubuğu değil). Seçim, uygulamada kullanılabilirlik testiyle kesinleşir.
- Bölüm içi gezinme: bölüm numarası ve çapa bağlantıları.
- Klavye ile erişilebilir; odak göstergesi belirgin ve palete uyumlu.

## 6. Sayfa / Bölüm Düzenleri (Editoryal Betimleme)

| Bölüm | Editoryal düzen fikri |
|---|---|
| Açılış | İri serif başlık ("Güzellik, sadelikte saklı."), ince çizgi, kısa tanıtım, kaydırma ipucu; asimetrik boşluk |
| Marka Kimliği | Büyük konumlandırma alıntısı; renk paleti **dikey, geniş şeritler** hâlinde (kart değil); renk tıklanınca hex/rol bilgisi |
| Ürün Koleksiyonu | Dört ürün, sırayla değişen asimetrik yerleşim; her biri dergi "sayfası" gibi; ürün görseli yoksa tipografik boş durum |
| Araştırma ve Personalar | Rakip analizi dergi makalesi düzeninde; kaynak durum etiketleri; personalar yan yana değil, **sıralı portre sayfaları** |
| İçerik Kütüphanesi | Blog ve sosyal gönderiler "dizin" (içindekiler) görünümüyle; okuma görünümünde geniş marjin |
| Yayın Takvimi | Yatay zaman şeridi (7 gün) ve altında gün ayrıntısı; kart kafesi değil |
| Kampanya Galerisi | Tek büyük görsel/video odaklı **sıralı sayfa** düzeni; içerik yoksa editoryal boş durum |
| Prompt Laboratuvarı | İki sütunlu karşılaştırma (sürüm A / sürüm B) metin farkı; sade tablo ve ince çizgiler |
| Marka Tutarlılığı | Ölçütler listesi ve şeffaf formül gösterimi; sade tablo |
| Sorumlu Yapay Zekâ | Kontrol listesi, bölüm bölüm; ince onay kutuları |
| Proje Geçmişi | Dikey zaman çizelgesi; ince çizgi ve tarih etiketleri |

Ayrıntılı işlev tanımları: [frontend-feature-plan.md](frontend-feature-plan.md).

## 7. Hareket ve Geçişler

- Yumuşak, kısa belirme (opaklık ve çok hafif dikey kayma).
- İnce çizgilerin soldan sağa "çizilmesi".
- Bölüm geçişlerinde sakin kaydırma.
- Hover: renk veya alt çizgi değişimi; ölçek/zıplama yok.
- **`prefers-reduced-motion` desteklenir:** tercih edildiğinde animasyonlar kapatılır.
- Video/ses otomatik oynatılmaz.

## 8. Duyarlı (Responsive) Tasarım

| Aygıt | Yaklaşım |
|---|---|
| Masaüstü | Tam asimetrik ızgara, geniş boşluk, yatay menü |
| Tablet | Sütun sayısı azalır; asimetri korunur ama basitleşir; yatay menü sıkışır |
| Mobil | Tek sütun akışı; başlık ölçekleri küçülür fakat serif karakter korunur; görseller tam genişlik; dokunma hedefleri yeterli büyüklükte |

Kesme noktaları uygulamada belirlenir (⏳). Her bölüm üç aygıtta da elle kontrol edilecektir.

## 9. Görsel ve Medya İlkeleri (Kritik)

> **Henüz hiçbir kampanya görseli, video veya ses üretilmemiştir.** Arayüz medya **uydurmaz.**
>
> *Güncelleme 14.12.2026: Bu cümle spesifikasyonun yazıldığı andaki durumdur ve tarihçe olarak korunur. Medya sonradan kullanıcı tarafından üretilmiş ve arayüze entegre edilmiştir (bkz. [media-inventory.md](../reports/media-inventory.md)). Arayüz yine yalnızca gerçek dosyaları gösterir.*

- **Medya yokken:** Yer tutucu görsel, stok fotoğraf veya sahte ürün resmi **kullanılmaz.** Bunun yerine editoryal bir **tipografik boş durum** gösterilir: ince çerçeve çizgisi, bölüm adı ve "Henüz üretilmedi — üretim promptu hazır" gibi dürüst bir not.
- **Medya geldiğinde:** `assets/` altındaki gerçek dosyalar büyük ve tam genişlikte gösterilir; yanında araç, tarih ve prompt kaydı bağlantısı yer alır.
- Her görselde Türkçe alt metin; videoda Türkçe altyazı; sesde metin dökümü.
- Kurgusal marka bildirimi ve yapay zekâ üretimi notu medya yanında görünür.

## 10. Dil ve İçerik Kuralları

- Tüm arayüz metinleri ve proje belgeleri **Türkçe.** Promptlar **İngilizce** kalır ve olduğu gibi gösterilir.
- VELORA ve ürün adları (Dew Essence, Soft Ritual, Pure Balance, Daily Veil) orijinal haliyle.
- Slogan: "Güzellik, sadelikte saklı."
- İçerik kaynağı **mevcut proje belgeleridir;** arayüzde yeni araştırma, istatistik, yorum veya değerlendirme üretilmez.
- Durum etiketleri belgelerle aynı dilde: 🟢 Doğrulandı · 🟠 Aktarıldı · 🧪 Hipotez · ⏳ Bekliyor (simgelerin arayüzde nasıl gösterileceği tipografik olarak yeniden tasarlanır).

## 11. Erişilebilirlik

- Metin–zemin kontrastı ölçülür ve kaydedilir (⏳).
- Anlamsal HTML, doğru başlık sırası, klavye gezinmesi, görünür odak.
- Alt metin, altyazı, `prefers-reduced-motion`.
- Renk tek başına durum bilgisi taşımaz (metin etiketi de bulunur).

## 12. Tasarım Kabul Ölçütleri

- [ ] Yalnızca Editorial Luxury; diğer konseptlerden öğe yok
- [ ] Kenar çubuğu, bento, yinelenen yuvarlak kart, glassmorphism, neon, aşırı gradyan yok
- [ ] Palet birebir korunmuş
- [ ] Cormorant Garamond ve Manrope lisansı doğrulanmış; Türkçe karakterler test edilmiş
- [ ] Yatay gezinme üç aygıtta çalışıyor
- [ ] Medya yokken yer tutucu görsel kullanılmamış; dürüst boş durum var
- [ ] Reduced motion destekleniyor
- [ ] Kontrast ölçümü kaydedilmiş
- [ ] Tüm metinler Türkçe; promptlar İngilizce
