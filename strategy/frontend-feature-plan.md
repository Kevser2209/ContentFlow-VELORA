# VELORA Creative Studio — Ön Yüz Özellik Planı

**Sürüm:** 1.0
**Tarih:** 13.12.2026
**Statü:** Planlama belgesi. **Uygulama başlamamıştır;** bağımlılık kurulmamış, kod yazılmamıştır.

Tasarım yönü: [frontend-design-specification.md](frontend-design-specification.md) (Editorial Luxury).

## 1. Temel İlkeler

1. **İçerik kaynağı mevcut proje belgeleridir.** Arayüz yeni içerik, araştırma bulgusu veya değerlendirme üretmez.
2. **Eksik olan eksik görünür.** Üretilmemiş medya, yapılmamış prompt deneyi, doldurulmamış kalite puanı boş durum olarak gösterilir.
3. **Belgelerdeki durum etiketleri korunur** (🟢 Doğrulandı, 🟠 Aktarıldı, 🧪 Hipotez, ⏳ Bekliyor).
4. **Kullanıcı verisi yerel kalır.** LocalStorage yalnızca kullanıcının arayüzde girdiği durum ve notlar içindir.
5. Web sitesi yayını, sunucu, hesap sistemi, canlı yapay zekâ çağrısı ve harici API **kapsam dışıdır.**

## 2. Modül Özeti

| # | Modül | İçerik kaynağı | Etkileşim | LocalStorage |
|---|---|---|---|---|
| 1 | Marka Kimliği ve Etkileşimli Palet | brand-brief, color-palette, visual-guidelines | Renge tıkla → hex, rol, kullanım; hex kopyala | Hayır |
| 2 | Ürün Koleksiyonu | product-collection, visual-guidelines §5 | Ürün sayfaları arasında gezinme | Hayır |
| 3 | Araştırma ve Personalar | competitor-analysis, source-register, market-opportunities, customer-personas | Marka/persona seçimi; durum etiketine göre süzme | Hayır |
| 4 | İçerik Kütüphanesi | blog yazısı, 3 sosyal gönderi | Okuma görünümü; alt metin, hashtag, prompt görüntüleme | Okundu/not (opsiyonel) |
| 5 | Etkileşimli 7 Günlük Yayın Takvimi | calendar CSV/MD | Gün seçimi; **yayın durumunu kullanıcı değiştirir** | **Evet** |
| 6 | Kampanya Galerisi (görsel/video/ses) | `assets/` klasörü + üretim promptları | Gerçek dosya varsa oynat/göster; yoksa dürüst boş durum | Hayır |
| 7 | Prompt Laboratuvarı | prompt-library, üretim promptları | Sürüm karşılaştırma (fark görünümü); **kullanıcı deney ekler** | **Evet** |
| 8 | Marka Tutarlılığı Puanlama | Aşağıda tanımlı ölçütler | Kullanıcı puan girer; formül şeffaf | **Evet** |
| 9 | Sorumlu Yapay Zekâ ve Kalite Kontrol | responsible-ai-checklist | Maddeleri işaretleme | **Evet** |
| 10 | Proje Geçmişi ve Yapay Zekâ Kullanımı | PROJECT_PLAN, ai-usage-log | Zaman çizelgesi, kayıt görüntüleme | Hayır |

## 3. Modül Ayrıntıları

### 3.1 Marka Kimliği ve Etkileşimli Palet
- Marka künyesi, kişilik, değerler, slogan, Sakin Lüks konumlandırması.
- Palet: beş renk dikey şerit; tıklayınca hex, rol, önerilen kullanım oranı (belgede "öneri" olarak) ve yasak kombinasyonlar.
- **Kontrast tablosu** belgede "test bekliyor" olduğu için arayüzde de ⏳ olarak gösterilir; hesaplanmış değer uydurulmaz.
- Ses tonu: onaylı/yasaklı sözcük ve önce–sonra örnekleri (brand-voice-guide kaynaklı).

### 3.2 Ürün Koleksiyonu
- Dew Essence, Soft Ritual, Pure Balance, Daily Veil: kategori, rol, vurgu rengi, ambalaj tanımı.
- "İçerik/formül: tanımlanmadı", "SPF: belirtilmeyecek" gibi sınırlar belgelerdeki gibi gösterilir.
- Ürün görseli **yoksa** tipografik boş durum; yer tutucu ürün resmi yok.

### 3.3 Araştırma ve Personalar
- Rakipler: Aesop, The Ordinary, Caudalie, LANEIGE. Her biri için doğrulanmış gözlem / yorum / olası sınırlar / fırsatlar ayrı bloklar.
- Kaynak kaydı: S01–S08, durum etiketi ve yerel asistanın doğrudan incelemediği ve ChatGPT incelemesinin 14.12.2026 tarihli olduğu bilgisi görünür.
- Pazar fırsatları: F1–F7, hepsi 🧪.
- Personalar: Elif, Deniz, Selin; üçü de "kurgusal / varsayım" etiketiyle.
- Süzme: durum etiketine göre.

### 3.4 İçerik Kütüphanesi
- Blog yazısı: meta veriler, yazı, CO-STAR prompt, SEO kontrol listesi durumu.
- Üç sosyal gönderi: RTF prompt (İngilizce), caption, CTA, hashtag, görsel yönü, alt metin, inceleme durumu.
- Yazı ve gönderilerin durumu belgedeki gibi: "taslak, insan incelemesi bekliyor, yayınlanmadı".

### 3.5 Etkileşimli 7 Günlük Yayın Takvimi
- 7 günlük zaman şeridi; gün ayrıntısı: sütun, persona, platform, format, konu, amaç, CTA, görsel, KPI türü, durum.
- **Yayın durumu**, kullanıcı tarafından değiştirilebilir (ör. Planlandı → Taslak hazır → İncelemede → Onaylandı → Yayınlandı). Bu bir **yerel planlama işaretidir;** gerçek yayın anlamına gelmez.
- Başlangıç durumları belgelerle aynıdır; KPI'lar için sayısal hedef gösterilmez.
- Sütun dağılımı özeti (2/2/2/1) ve platform dağılımı.
- CSV dışa aktarma (yerel durumla).

### 3.6 Kampanya Galerisi
- Başlangıç durumu: **boş** (`assets/` altında dosya yok).
- Üç sekme/bölüm: Görseller (logo, ambalaj, 3 kampanya görseli), Video, Ses.
- Her bölümde: "Henüz üretilmedi" durumu + ilgili üretim promptuna bağlantı. *(Güncelleme 14.12.2026: medya üretildiği için galeri gerçek dosyaları gösterir; yalnızca eksik kalemler "Açık kalemler" olarak listelenir.)*
- Dosya eklendiğinde gösterim: görsel büyük, video kontrollü oynatma (otomatik oynatma yok), ses oynatıcı + Türkçe metin dökümü; yanında araç, tarih ve prompt ID.
- **Sahte medya, yer tutucu görsel veya örnek dosya eklenmez.**

### 3.7 Prompt Laboratuvarı
- Prompt kayıt defteri (P-001 … P-011) ve durumu: "metin üretildi" / "hazırlandı — çalıştırılmadı".
- Promptlar **İngilizce olarak** olduğu gibi görüntülenir.
- **Sürüm karşılaştırması:** Kullanıcı bir prompta yeni sürüm ekler (v1, v2…); iki sürüm yan yana metin farkıyla karşılaştırılır; sürüm notu ve (varsa) çıktı bağlantısı eklenebilir.
- **Başlangıçta hiçbir deney, sürüm karşılaştırması veya sonuç yoktur;** yalnızca belgelerdeki mevcut prompt metinleri "v1" olarak görüntülenir. Deneyler yalnızca kullanıcı tarafından eklenir.
- Gerçek yapay zekâ çağrısı yapılmaz; laboratuvar bir **kayıt ve karşılaştırma aracıdır.**

### 3.8 Şeffaf Ölçüt Tabanlı Marka Tutarlılığı Puanlama

> Puanlar **yalnızca kullanıcı tarafından girilir.** Arayüz otomatik puan üretmez ve başlangıçta hiçbir değerlendirme yoktur.

**Önerilen ölçütler (kaynak belgelerden türetilmiştir; kullanımdan önce proje sahibi onayı gerekir):**

| # | Ölçüt | Dayanak belge |
|---|---|---|
| 1 | Palet uyumu | color-palette |
| 2 | Ses tonu uyumu | brand-voice-guide |
| 3 | İddia güvenliği (klinik/tıbbi/SPF/içerik/yorum yok) | responsible-ai-checklist, brand-voice-guide |
| 4 | Özgünlük (rakip imza unsurlarından uzaklık) | visual-guidelines |
| 5 | Ambalaj ve ürün tutarlılığı | visual-guidelines §5 |
| 6 | Tipografi ve yerleşim uyumu | visual-guidelines |
| 7 | Slogan ve marka adı doğruluğu | brand-brief |
| 8 | Bildirimler (kurgusal marka, yapay zekâ kullanımı) | responsible-ai-checklist |
| 9 | Türkçe dil kalitesi | brand-voice-guide |

**Yöntem (öneri):**
- Her ölçüt 0–4 (0: uyumsuz, 4: tam uyumlu); her seviyenin kısa tanımı arayüzde görünür.
- Ağırlıklar varsayılan olarak **eşit;** kullanıcı değiştirebilir ve değişiklik görünür.
- Toplam = ağırlıklı ortalama, **formül ekranda gösterilir.**
- Bir ölçüt "uygulanamaz" işaretlenebilir; formül bunu dışarıda bırakır.
- **Eksik puan varsa toplam hesaplanmaz,** "değerlendirme tamamlanmadı" gösterilir.
- Her puanın yanında gerekçe notu alanı.
- Puanlanabilir varlıklar yalnızca **mevcut** çıktılardır (ör. metin içerikleri). Üretilmemiş görsel/video/ses puanlanamaz.

### 3.9 Sorumlu Yapay Zekâ ve Kalite Kontrol
- [responsible-ai-checklist.md](../quality-control/responsible-ai-checklist.md) bölümleri ve maddeleri.
- Başlangıç durumu belgedeki gibi (işaretli maddeler yalnızca belgede işaretli olanlar).
- Kullanıcı maddeleri işaretler; değişiklik yerel olarak saklanır ve tarih/not eklenebilir.
- "İnsan incelemesi" sütunları, kullanıcı işaretlemedikçe ⏳ kalır.
- Çıktı bazlı kontrol tablosu aynı biçimde.

### 3.10 Proje Geçmişi ve Yapay Zekâ Kullanımı
- Faz çizelgesi (Faz 0–7 ve ön yüz fazı) ve durumları PROJECT_PLAN'dan.
- Yapay zekâ kullanım kayıtları AI-001 … AI-005, araç envanteri ve hata/sapma kaydı.
- "Prompt hazırlığı" ile "medya üretimi" ayrımı görsel olarak net.

## 4. Veri Katmanı ve LocalStorage

### 4.1 İçerik Verisi
Markdown/CSV içeriği doğrudan okunabilir mi, yoksa yapılandırılmış veri dosyasına mı dönüştürülecek, **uygulama aşamasında kararlaştırılacaktır** (bkz. Bölüm 6). Hangi yöntem seçilirse seçilsin, kaynak belgeler **tek gerçek kaynak** kalır ve içerik elle çoğaltılıp değiştirilmez.

### 4.2 Önerilen LocalStorage Anahtarları
| Anahtar | İçerik | Başlangıç |
|---|---|---|
| `velora.calendar.status` | Gün başına yayın durumu | Belgedeki durumlar |
| `velora.checklist` | Kontrol listesi işaretleri, tarih, not | Belgedeki durumlar |
| `velora.scores` | Ölçüt puanları, ağırlıklar, gerekçeler | **Boş** |
| `velora.promptlab` | Kullanıcının eklediği sürümler ve notlar | **Boş** |
| `velora.notes` | Serbest notlar (opsiyonel) | Boş |
| `velora.meta` | Şema sürümü, son güncelleme | — |

### 4.3 Güvenlik ve Güvenilirlik
- Veri sürümü (`schemaVersion`) tutulur.
- **JSON dışa/içe aktarma** ile yedekleme sağlanır (LocalStorage tarayıcıya özeldir, cihazlar arası senkronize edilmez).
- "Tüm yerel verileri sıfırla" seçeneği onay ile sunulur.
- Kişisel veri toplanmaz; harici servise veri gönderilmez.
- Depolama kullanılamazsa arayüz çalışmaya devam eder ve bunu bildirir.

## 5. Kapsam Dışı

Sunucu/API, kimlik doğrulama, canlı yapay zekâ çağrısı, medya üretimi/yükleme sunucusu, yayına alma (deploy), analitik/izleme, çok kullanıcılı çalışma, e-ticaret/sepet/fiyat/satış işlevleri.

## 6. Açık Kararlar (Uygulamadan Önce)

| # | Karar | Seçenekler | Durum |
|---|---|---|---|
| 1 | Teknik yaklaşım | Bağımlılıksız statik (HTML/CSS/JS) veya çerçeve tabanlı; bağımlılık kurulumu **ayrı onay gerektirir** | ⏳ |
| 2 | İçerik veri akışı | Belgelerden yapılandırılmış veri dosyasına dönüştürme biçimi | ⏳ |
| 3 | Yazı tipi barındırma | Yerel dosya / harici servis; lisans doğrulaması sonrası | ⏳ |
| 4 | Manrope ve marka belgesi uyumu | visual-guidelines'taki Jost/Inter adaylarıyla uzlaştırma | ⏳ |
| 5 | Puanlama ölçütleri ve ağırlıkları | Önerilen 9 ölçüt onayı | ⏳ |
| 6 | Mobil menü biçimi | Yatay şerit veya tam ekran katman | ⏳ |
| 7 | Dosya konumu | Ön yüz dosyalarının proje içindeki klasörü | ⏳ |

## 7. Uygulama Aşamaları (Öneri)

| Aşama | İçerik | Durum |
|---|---|---|
| F0 | Tasarım spesifikasyonu ve özellik planı | ✅ Yazıldı |
| F1 | Açık kararların onayı, lisans doğrulaması | ⏳ |
| F2 | Tasarım sistemi (renk, tipografi, çizgi, hareket), açılış ve gezinme | ⏳ |
| F3 | Marka, ürün, araştırma, persona ve içerik modülleri (salt okunur) | ⏳ |
| F4 | Takvim, kontrol listesi, puanlama, prompt laboratuvarı (LocalStorage) | ⏳ |
| F5 | Galeri ve proje geçmişi | ⏳ |
| F6 | Üç aygıtta test, erişilebilirlik, kontrast ölçümü, Türkçe karakter testi | ⏳ |

## 8. Kabul Ölçütleri

- [ ] Tüm içerik mevcut belgelerden geliyor; uydurma içerik yok
- [ ] Medya, araştırma bulgusu, prompt deneyi ve kalite puanı uydurulmamış; boş durumlar dürüst
- [ ] Durum etiketleri belgelerle tutarlı
- [ ] Takvim, kontrol listesi, puanlama ve prompt laboratuvarı verisi yenilemeden sonra korunuyor
- [ ] Puanlama formülü ekranda görünüyor; eksik puanla toplam hesaplanmıyor
- [ ] JSON dışa/içe aktarma ve sıfırlama çalışıyor
- [ ] Arayüz Türkçe; promptlar İngilizce
- [ ] Editorial Luxury tasarım kabul ölçütleri sağlanıyor

## 9. Riskler

| Risk | Önlem |
|---|---|
| Boş durumların "bitmemiş ürün" gibi görünmesi | Editoryal ve dürüst boş durum tasarımı |
| LocalStorage verisinin kaybolması | JSON yedekleme, uyarı metni |
| Sahte tamamlanmışlık algısı (ör. kutu işaretleme) | "Yerel planlama işareti" açıklaması; yayın anlamına gelmez notu |
| Tasarım konseptlerinin karışması | Tasarım kabul ölçütleri ve yasak listesi |
| Font lisansı belirsizliği | Doğrulamadan önce kullanım yok |
| Belge–arayüz içerik sapması | Belgeler tek kaynak; içerik elle kopyalanmaz |
