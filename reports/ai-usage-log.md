# VELORA — Yapay Zekâ Kullanım Kaydı

**Sürüm:** 0.2
**Amaç:** Projede kullanılan yapay zekâ araçlarının, promptların ve çıktıların şeffaf, izlenebilir kaydını tutmak.

> Bu kayıt dürüstlük ilkesine göre tutulur: **yalnızca gerçekten yapılan kullanım** yazılır. Üretilmemiş görsel, video veya ses kaydı eklenmez.

## 1. Özet Durum

| Çıktı türü | Üretildi mi? |
|---|---|
| Görsel — ürün ve kampanya görselleri (5 dosya) | ✅ Üretildi (kullanıcı bildirimi: ChatGPT Image Generation) — dosyalar mevcut, bkz. [media-inventory.md](media-inventory.md) |
| Görsel — logo dosyaları | ✅ 2 PNG (`assets/logo/`); logoyu üreten araç **bildirilmedi**; vektör dosya yok |
| Görsel — blog kapağı, Pinterest 2:3, ritüel köşesi | ❌ Hazırlanmadı / üretilmedi |
| Video (4 klip + nihai reklam filmi) | ✅ Üretildi (kullanıcı bildirimi: Higgsfield AI / Grok Imagine 1.5 Lite; montaj CapCut Online) — dosyalar mevcut |
| Ses / seslendirme | ✅ Üretildi (kullanıcı bildirimi: ElevenLabs v4, Higgsfield üzerinden, ses profili Liza) — dosya mevcut, **dinlenerek doğrulanmadı** |
| Blog yazısı | ✅ Metin taslağı yazıldı (insan incelemesi bekliyor) |
| Sosyal medya metni (Gün 1–3, Gün 6 Pinterest, Gün 7 perde arkası) | ✅ Metin taslakları yazıldı (insan incelemesi bekliyor) |
| Strateji / araştırma / dokümantasyon metni | ✅ Evet (yapay zekâ destekli taslak) |
| Ön yüz uygulaması (kaynak kod) | ✅ Yazıldı; medya entegre edildi; test sonuçları [final-project-report.md](final-project-report.md) içinde |

> **Önemli ayrımlar:**
> 1. "Prompt hazırlığı" ile "medya üretimi" farklıdır. Medya dosyaları artık mevcuttur; ancak **gerçekte kullanılan üretim promptları projede kayıtlı değildir** (Bölüm 4).
> 2. "Üretildi", **"yayımlandı" demek değildir.** Hiçbir içerik sosyal medyada veya başka bir kanalda yayımlanmamıştır.
> 3. Medya üretim bilgileri (araç, model, ses ayarları) **kullanıcı tarafından bildirilmiştir;** dosya meta verileriyle doğrulanmamıştır.

## 2. Kullanım Kayıtları

### Kayıt 001 — Temel kurulum belgeleri

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-001 |
| Tarih | 13.12.2026 |
| Faz | Faz 0 — Temel Kurulum |
| Araç / model | Grok Build içinde çalışan yapay zekâ kodlama asistanı *(model sürüm detayı oturum ortamından kullanıcı tarafından doğrulanmalıdır)* |
| Kullanım amacı | Başlangıç belgelerinin taslaklarını oluşturmak |
| Girdi | Kullanıcının proje yönergesi (marka kararları, kısıtlar, klasör yapısı) |
| Çıktı | 12 Markdown belgesi: README, PROJECT_PLAN, brand-brief, color-palette, product-collection, target-audience, customer-personas, brand-positioning, competitor-research-plan, prompt-library, ai-usage-log, responsible-ai-checklist |
| Üretilen medya | Yok |
| İnsan müdahalesi | Yönerge ve marka kararları kullanıcıya aittir; **içerik kullanıcı tarafından gözden geçirilmelidir** |
| Doğrulama durumu | Taslak. Araştırma bulgusu içermez; varsayımlar etiketlenmiştir |
| Riskler | Taslak metinlerde yanlışlık olabilir; stratejik varsayımlar araştırmayla doğrulanmalıdır |
| Telif / özgünlük | Mevcut markaların görsel kimliği veya metinleri kopyalanmamıştır |

### Kayıt 002 — Rakip kaynak araştırması (kullanıcı tarafından aktarıldı)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-002 |
| Tarih | 13.12.2026 |
| Faz | Faz 1 — Rakip araştırması |
| Araç | **ChatGPT** *(kullanıcı tarafından kullanıldı; bu projedeki asistan tarafından çalıştırılmadı)* |
| Kullanım amacı | Aesop, The Ordinary, Caudalie ve LANEIGE için resmî (marka sahibi) kaynakların bulunması ve gözlemlerin çıkarılması |
| Girdi (prompt) | **Bu projede mevcut değil** — kullanıcının ChatGPT'ye verdiği prompt ve yanıtın tam metni kayda geçirilmemiştir |
| Çıktı | 8 kaynak (S01–S08) ve gözlem listesi; kullanıcı tarafından bu projeye aktarıldı |
| Doğrulama durumu | 🟠 13.12.2026'daki ilk aktarım **bu projedeki asistan tarafından bağımsız olarak doğrulanmadı;** sayfalar doğrudan ziyaret edilmedi. 14.12.2026'daki resmî kaynak incelemesi için bkz. Kayıt 016 |
| Sınırlar | Kaynaklar marka sahibine aittir; ürün etkinliğinin bağımsız doğrulaması değildir |
| Aksiyon | Kayıt 016 ile iddia düzeyinde incelendi ([source-register.md](../research/source-register.md)); isteğe bağlı insan teyidi bekliyor |

### Kayıt 003 — Faz 1 ve Faz 2 yazılı belgeleri

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-003 |
| Tarih | 13.12.2026 |
| Faz | Faz 1 (rakip analizi) ve Faz 2 (marka stratejisi ve ses) |
| Araç / model | Grok Build içindeki yapay zekâ asistanı *(model sürüm detayı kullanıcı tarafından doğrulanmalı)* |
| Kullanım amacı | Aktarılmış kaynak gözlemlerini yapılandırmak; strateji belgelerinin taslağını yazmak |
| Girdi (prompt) | Kullanıcının Faz 1–2 yönergesi (kaynak listesi, doğrulanmış gözlemler, konumlandırma "Sakin Lüks", ses tonu özellikleri, içerik sütunu payları, kısıtlar). Ayrı bir araçta çalıştırılan prompt yoktur; yönerge doğrudan oturumda uygulanmıştır |
| Çıktı | `research/source-register.md`, `research/competitor-analysis.md`, `research/market-opportunities.md`, `strategy/brand-voice-guide.md`, `strategy/content-pillars.md`, `strategy/channel-strategy.md`, `strategy/swot-analysis.md`, `brand-identity/visual-guidelines.md` |
| Üretilen medya | Yok |
| Doğrulama durumu | Gözlemler yalnızca kullanıcı tarafından aktarılanlarla sınırlıydı (13.12.2026 sürümü; 14.12.2026 güncellemesi için bkz. Kayıt 016); yorumlar 💭/🧪 etiketli; doğrulanmamış rakip zayıflığı, sayısal veri, fiyat veya kaynak URL'si uydurulmadı |
| Riskler | Yorumların kanıt sanılması; aktarılmış kaynaklara aşırı güven |
| Telif / özgünlük | Rakip görselleri veya metinleri kopyalanmadı |

### Kayıt 004 — Faz 3 yazılı içerik

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-004 |
| Tarih | 13.12.2026 |
| Faz | Faz 3 — İçerik üretimi (yazılı) |
| Araç / model | Grok Build içindeki yapay zekâ asistanı *(model sürüm detayı kullanıcı tarafından doğrulanmalı)* |
| Kullanım amacı | Takvim, SEO blog yazısı ve 3 sosyal medya gönderisi metinleri |
| Girdi (prompt) | P-001, P-002, P-003 (RTF) ve P-004 (CO-STAR) — tam metinler ilgili içerik dosyalarında. **Bu promptlar ayrı bir araçta çalıştırılmamıştır;** asistan, promptlardaki yönergeye uyarak metinleri oturumda doğrudan yazmıştır |
| Çıktı | `calendar/7-day-content-calendar.md/.csv`, `content/blog/minimal-skincare-routine.md`, `content/social-media/01-brand-launch.md`, `02-dew-essence.md`, `03-daily-ritual.md` |
| Üretilen medya | Yok |
| İnsan müdahalesi | ⏳ Bekliyor — içerikler insan incelemesinden geçmemiştir |
| Doğrulama durumu | Öz değerlendirme yapıldı (iddia, içerik, SPF, yorum, rakip adı kontrolü); kelime sayısı ve SEO meta uzunluğu **araçla doğrulanmadı** |
| Riskler | Dilbilgisi/ton hataları; kanal etkinliği varsayımları |
| Yayın | Yayınlanmadı |

### Kayıt 005 — Faz 4 üretim hazırlığı

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-005 |
| Tarih | 13.12.2026 |
| Faz | Faz 4 — Yaratıcı üretim hazırlığı |
| Araç / model | Grok Build içindeki yapay zekâ asistanı *(model sürüm detayı kullanıcı tarafından doğrulanmalı)* |
| Kullanım amacı | Logo, ambalaj, görseller, video ve seslendirme için brief ve prompt yazımı |
| Hazırlanan promptlar | P-005 … P-011 (tam metinler `prompts/` klasöründe) |
| Çıktı | `strategy/campaign-creative-brief.md`, `prompts/visual-production-prompts.md`, `prompts/video-production-prompt.md`, `prompts/voiceover-prompt.md` |
| **Medya üretimi** | **Bu kayıt anında (13.12.2026) yapılmadı** — hiçbir medya dosyası yoktu. *Güncelleme 14.12.2026: medya sonradan kullanıcı tarafından üretildi; bkz. AI-007…AI-010, AI-013.* Bu satır tarihçe olarak korunur |
| Araç seçimi | ⏳ Yapılmadı (lisans ve kullanım koşulları kontrol edilmedi) |
| Riskler | Araç çıktılarında metin hatası, ambalaj tutarsızlığı, ses telaffuz hatası |

### Kayıt 006 — Faz F ön yüz uygulaması (VELORA Creative Studio)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-006 |
| Tarih | 13.12.2026 |
| Faz | Faz F — VELORA Creative Studio |
| Araç / model | Grok Build içindeki yapay zekâ asistanı *(model sürüm detayı kullanıcı tarafından doğrulanmalı)* |
| Kullanım amacı | Mevcut proje belgelerini gösteren ön yüz uygulamasının (React + Vite + TypeScript) kaynak dosyalarını yazmak |
| Girdi | Kullanıcının uygulama yönergesi; mevcut Markdown/CSV belgeleri içerik kaynağıdır |
| Çıktı | `frontend/` klasörü: yapılandırma dosyaları, JSON içerik verisi, bileşenler, 10 modül sayfası, `CONTENT_MAPPING.md`, `README.md` |
| Üretilen medya | Yok |
| Doğrulama durumu | Yazım anında kod derlenmedi (terminal kullanılmadı). **Güncelleme (14.12.2026):** `npm install` kullanıcı tarafından yapıldı; `tsc --noEmit` ve `npm run build` başarılı; yerleşik tarayıcıda kısmi kontrol yapıldı (ayrıntı: [final-project-report.md](final-project-report.md) Bölüm 12). Otomatik test paketi yoktur. İçerik JSON'ları kaynak belgeler okunarak yazıldı; otomatik satır satır karşılaştırma yapılmadı, elle çapraz kontrol önerilir |
| Riskler | Derleme/tip hataları; JSON ile belge arasında kopyalama sapmaları; test edilmemiş etkileşimler ve erişilebilirlik |
| Telif / özgünlük | Harici görsel, stok fotoğraf veya yazı tipi dosyası eklenmedi; yazı tipi lisansı doğrulanmadı |

### Kayıt 007 — Ürün ve kampanya görselleri (kullanıcı tarafından üretildi)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-007 |
| Tarih | Dosya tarihleri 13.12.2026 23:38 (4 ürün görseli) ve 14.12.2026 00:52 (koleksiyon görseli) |
| Faz | Faz 5 — Medya üretimi |
| Araç | **ChatGPT Image Generation** *(kullanıcı bildirimi; dosya meta verisiyle doğrulanmadı)* |
| Kullanım amacı | Dört ürün görseli ve bir koleksiyon kampanya görseli |
| Prompt ID | Planlanan: P-006b–e (ürünler), P-007 (koleksiyon). **Gerçekte kullanılan promptlar kayıtlı değil** |
| Girdi (prompt) | ⏳ **Kullanıcıdan istenecek:** her görsel için kullanılan gerçek prompt ve ChatGPT'ye verilen yönergeler |
| Çıktı / dosyalar | `assets/images/dew-essence.png`, `soft-ritual.png`, `pure-balance.png`, `daily-veil.png`, `Velora Sade Güzellik Koleksiyonu.png` (ayrıntı: [media-inventory.md](media-inventory.md)) |
| İnsan müdahalesi | Seçim kullanıcı tarafından yapılmıştır *(bildirim değildir; düzenleme yapılıp yapılmadığı bilinmiyor)* |
| Doğrulama | Asistan görselleri açıp inceledi: VELORA yazımı ve ürün adları doğru okunuyor; yüz/kişi yok. **Tersine görsel arama, benzerlik ve marka tescil incelemesi yapılmadı;** insan incelemesi bekliyor |
| Sapmalar | Logo, kapak renkleri, bitkisel öğeler, ambalajdaki metin ve görsel seti ilk kararlardan ayrışır; bkz. [design-revision-log.md](../brand-identity/design-revision-log.md) |
| Telif / lisans | ⏳ Aracın kullanım koşulları ve çıktı hakları **kontrol edilmedi** |

### Kayıt 008 — Ürün ve koleksiyon videoları (kullanıcı tarafından üretildi)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-008 |
| Tarih | Dosya tarihleri 14.12.2026 00:31–00:46 (01–03) ve 11:33 (04) |
| Faz | Faz 5 — Medya üretimi |
| Platform / model | **Higgsfield AI** platformu üzerinde **Grok Imagine 1.5 Lite** *(kullanıcı bildirimi; doğrulanmadı)* |
| Prompt ID | Planlanan: P-010 (ve plan bazlı alt promptlar). **Gerçekte kullanılan promptlar kayıtlı değil** |
| Girdi | ⏳ **Kullanıcıdan istenecek:** her klip için prompt, girdi görseli (varsa), süre/oran ayarları |
| Çıktı / dosyalar | `assets/video/01_Dew_Essence.mp4`, `02_Soft_Ritual.mp4`, `03_Pure_Balance.mp4`, `04_VELORA_Collection.mp4` (hepsi 5,042 sn; çözünürlükler [media-inventory.md](media-inventory.md) içinde) |
| Doğrulama | İlk kareler incelendi (marka ve ürün adı doğru görünüyor); tüm kareler izlenmedi |
| Notlar | **Daily Veil için ayrı klip yoktur; yeni video üretilmeyecek.** Oranlar planlanan 9:16'dan farklı |
| Telif / lisans | ⏳ Platform ve model kullanım koşulları **kontrol edilmedi** |

### Kayıt 009 — Türkçe yapay zekâ seslendirmesi (kullanıcı tarafından üretildi)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-009 |
| Tarih | Dosya tarihi 14.12.2026 01:10 |
| Faz | Faz 5 — Medya üretimi |
| Araç | **ElevenLabs v4**, **Higgsfield** üzerinden *(kullanıcı bildirimi; doğrulanmadı)* |
| Ses profili / ayarlar | Ses profili: **Liza** · Stability: **%50** · Similarity: **%75** · Çıktı biçimi: **MP3** *(kullanıcı bildirimi)* |
| Prompt ID | P-011 (planlanan metin ve yönerge). Seslendirmeye gerçekte girilen metin kayıtlı değil |
| Çıktı / dosya | `assets/audio/velora-voiceover-tr.mp3` — 227.413 B, MP3 128 kbps / 44,1 kHz mono, 14,211 sn |
| Doğrulama | Dosya meta verisi okundu. **Ses dinlenmedi:** metnin birebir okunması, "VELORA" telaffuzu ve Türkçe vurgu doğrulanmadı |
| Süre | 14,2 sn; planlanan 15–19 sn aralığının hafif altında |
| Etik | "Liza" profilinin hazır/kütüphane sesi olduğu ve gerçek bir kişinin sesi taklit etmediği **kullanıcı tarafından doğrulanmalıdır;** ses klonlama kullanıldığına dair bir bilgi yoktur. Kullanım koşulları kontrol edilmedi |

### Kayıt 010 — Video montajı (kullanıcı tarafından yapıldı)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-010 |
| Tarih | Dosya tarihi 14.12.2026 11:28 |
| Araç | **CapCut Online** *(kullanıcı bildirimi; doğrulanmadı)* — yapay zekâ üretim aracı değil, montaj aracıdır |
| Çıktı / dosya | `assets/video/VELORA_Promotional_Video.mp4` — 5.036.701 B, H.264 + AAC, 720×976, 20,199 sn |
| Doğrulama | Yalnızca ilk kare incelendi (Soft Ritual görseli). Gömülü ses, altyazı, müzik, kurgusal marka notu ve kare içeriği **doğrulanmadı** |
| Notlar | Süre 15–20 sn hedefinin 0,2 sn üstünde; oran 9:16 değil |
| Telif / lisans | Müzik veya şablon kullanıldıysa lisansı **bilinmiyor**; CapCut kullanım koşulları kontrol edilmedi |

### Kayıt 011 — Gün 6, Gün 7 içerikleri ve blog geliştirmesi

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-011 |
| Tarih | 14.12.2026 |
| Araç / model | Grok Build içindeki yapay zekâ asistanı *(model sürüm detayı kullanıcı tarafından doğrulanmalı)* |
| Kullanım amacı | Gün 6 Pinterest pin metni; Gün 7 yapay zekâ üretim süreci perde arkası içeriği; blog yazısına bir bölüm eklenmesi ve SEO kontrolü |
| Prompt ID | P-012 (Gün 6), P-013 (Gün 7); blog için P-004 (aynı CO-STAR, bir bölüm eklendi) |
| Çalıştırma biçimi | Promptlar ayrı bir araçta çalıştırılmadı; metinler oturumda doğrudan yazıldı |
| Çıktı | `content/social-media/06-pinterest-sade-sabah.md`, `07-perde-arkasi-yapay-zeka-sureci.md`; `content/blog/minimal-skincare-routine.md` güncellendi |
| Doğrulama | Kelime ve karakter sayıları betikle sayıldı (blog gövdesi 739 kelime, başlık 59, meta 123 karakter). SERP/SEO aracıyla doğrulama ve insan incelemesi bekliyor |
| Uydurma kontrolü | Gün 7 metni yalnızca kullanıcı tarafından bildirilen süreç bilgisine dayanır; ek süreç ayrıntısı, süre veya kalite iddiası eklenmedi |
| Yayın | Yayınlanmadı |

### Kayıt 012 — Dokümantasyon güncellemesi ve ön yüz medya entegrasyonu

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-012 |
| Tarih | 14.12.2026 |
| Araç / model | Grok Build içindeki yapay zekâ asistanı *(model sürüm detayı kullanıcı tarafından doğrulanmalı)* |
| Kullanım amacı | Belgelerin gerçek proje durumuyla uyumlu hale getirilmesi; medya envanteri, tasarım revizyon kaydı, final rapor; 11 medya dosyasının ön yüze entegrasyonu |
| Çıktı | `reports/media-inventory.md`, `brand-identity/design-revision-log.md`, `reports/final-project-report.md`; güncellenen belgeler ve `frontend/` dosyaları |
| Doğrulama | Teknik test sonuçları [final-project-report.md](final-project-report.md) Bölüm 12'de ve Bölüm 15'te |
| Notlar | Mevcut medya dosyaları silinmedi, yeniden üretilmedi veya değiştirilmedi; `frontend/public/media/` altına yalnızca **kopyalar** eklendi |

### Bilinen Ortam Notu

| Alan | Bilgi |
|---|---|
| Not | Önceki iki oturumda terminal komutları başlatılamadı (`Aborted`). Bu nedenle klasörler kullanıcı tarafından elle oluşturuldu, belgeler dosya yazma araçlarıyla oluşturuldu. |
| Etki | İçerik üretimini etkilemedi; yalnızca çalışma yöntemi değişti. |


### Kayıt 013 — Logo dosyaları (kullanıcı tarafından eklendi; araç bildirilmedi)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-013 |
| Tarih | 14.12.2026 (dosya sistemi tarihi) |
| Faz | Faz 5 — Medya üretimi |
| Araç / model | **Bildirilmedi.** Logonun hangi araçla üretildiği veya çizildiği bilinmiyor; kullanıcıdan istenecek. |
| Kullanım amacı | VELORA logosu (yapraklı V, daire yayı, VELORA, SKINCARE) |
| Girdi | Bilinmiyor (promptlar kayıtlı değil) |
| Çıktı | `assets/logo/velora-logo-brand.png` ve `velora-logo-transparent.png` (PNG RGBA, 1536×1024) |
| Üretilen medya | Evet — 2 PNG dosyası |
| Doğrulama durumu | Dosyalara bakıldı; alfa kanalı betikle ölçüldü. Vektör kaynak, özgünlük ve tescil incelemesi yapılmadı |
| Riskler | Rakip markalara benzerlik, tescil çakışması; araç ve kullanım hakları belirsiz |

### Kayıt 014 — Uyum denetimi ve strateji özetleri

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-014 |
| Tarih | 14.12.2026 |
| Faz | Uyum denetimi |
| Araç / model | Grok Build içindeki yapay zekâ asistanı |
| Kullanım amacı | Resmî ContentFlow gereksinimlerine göre denetim; 1–2 sayfalık marka strateji belgesi (Why–Who–What–How dahil) ve tek sayfalık ses rehberi; Proje Hikâyesi'nde zorunlu ve isteğe bağlı kalemlerin ayrılması |
| Girdi | Mevcut proje belgeleri, medya dosyalarının gerçek meta verileri, kullanıcı yönergesi; yeni araştırma verisi yok |
| Çıktı | `strategy/brand-strategy-summary.md`, `strategy/brand-voice-one-pager.md`, `reports/compliance-audit.md` ve güncellenen belgeler ile ön yüz dosyaları |
| Üretilen medya | Hayır; mevcut medya dosyaları değiştirilmedi |
| Doğrulama durumu | Dosya varlığı, boyut, süre ve bayt eşitliği komutla kontrol edildi; sonuçlar `compliance-audit.md` içinde |
| Riskler | İki yeni belge mevcut belgelerden derlenmiş taslaktır; insan onayı bekliyor; persona ve kanal payları varsayımdır |

### Kayıt 015 — Sunuma hazırlık: strateji sayfası ve metin gözden geçirmesi

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-015 |
| Tarih | 14.12.2026 |
| Faz | Sunuma hazırlık |
| Araç / model | Grok Build içindeki yapay zekâ asistanı |
| Kullanım amacı | Strateji özeti ve tek sayfalık ses rehberini Marka Stratejisi sayfasına eklemek; Türkçe metinlerin gözden geçirilmesi; üretim, insan onayı ve kamuya yayın ayrımının netleştirilmesi |
| Girdi | `strategy/brand-strategy-summary.md`, `strategy/brand-voice-one-pager.md`, mevcut arayüz verileri; yeni araştırma yok |
| Çıktı | `strategy.json`, `Strategy.tsx`, `Story.tsx` ve ilgili veri dosyalarında güncellemeler |
| Üretilen medya | Hayır; medya dosyalarına dokunulmadı |
| Doğrulama durumu | Tip denetimi ve üretim derlemesi çalıştırıldı; insan onayı alınmadı |
| Riskler | Yeni arayüz metinleri mevcut belgelerden özetlenmiştir; insan incelemesi bekliyor |

### Kayıt 016 — Rakip kaynaklarının resmî sayfalarla gözden geçirilmesi (ChatGPT, kullanıcı tarafından yürütüldü)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-016 |
| Tarih | 14.12.2026 |
| Faz | Faz 1 — Rakip araştırmasının resmî kaynaklarla gözden geçirilmesi |
| Araç | **ChatGPT** *(kullanıcı tarafından kullanıldı; bu projedeki asistan tarafından çalıştırılmadı)*. Sonuçların belgelere işlenmesi: Grok Build içindeki yapay zekâ asistanı |
| Kullanım amacı | S01–S08 resmî sayfalarındaki 16 rakip iddiasının tek tek incelenmesi; sonuçların araştırma ve strateji belgelerine, ön yüz verisine ve raporlara işlenmesi |
| Girdi | Kullanıcının bildirdiği ChatGPT inceleme sonucu (sekiz URL'ye erişim, iddia düzeyinde durumlar, nitel ses yorumları). **Gerçek ChatGPT promptu ve yanıtın tam metni bu projede kayıtlı değildir ve uydurulmamıştır** |
| Çıktı | `research/source-register.md` v1.1, `competitor-analysis.md`, `market-opportunities.md`, `competitor-research-plan.md`, strateji belgeleri, `strategy.json` ve Strateji sayfası, bu kayıt |
| Üretilen medya | Hayır; medya dosyalarına dokunulmadı |
| Doğrulama durumu | Sonuçlar kullanıcı bildirimine dayanır; **yerel asistan kaynakları doğrudan ziyaret etmedi.** 16 iddia: 13 doğrulandı, 1 düzeltmeyle doğrulandı (AES-01), 1 kısmen desteklendi (CAU-04), 1 doğrulanamadı (LAN-01) |
| Sınırlar | İnceleme resmî web sitesi metni ve mevcut görsel açıklamalarına dayanır. Tam görsel denetim, tipografi analizi, sosyal medya sıklık analizi, bağımsız tüketici araştırması ve demografik doğrulama yapılmamıştır. Resmî kaynaklar marka beyanıdır; bağımsız bilimsel doğrulama değildir |
| Riskler | Marka beyanlarının bağımsız doğrulama sanılması; dolaylı doğrulamaya aşırı güven; nitel ses yorumlarının tüketici algısı sanılması |
| Telif / özgünlük | Rakip görselleri veya metinleri kopyalanmadı |
| Aksiyon | İsteğe bağlı insan teyidi; LAN-01 için ek kanıt; araç kullanım koşulları kontrolü (bekliyor) |

## 3. Kayıt Şablonu (Yeni Kullanım İçin)

| Alan | Bilgi |
|---|---|
| Kayıt ID | AI-00X |
| Tarih | |
| Faz / görev | |
| Araç / model / sürüm | |
| Kullanım amacı | |
| Prompt ID (prompt-library.md) | |
| Girdi özeti | |
| Çıktı özeti | |
| Üretilen dosya(lar) | |
| İnsan düzenlemesi (ne değiştirildi?) | |
| Doğrulama (olgu, telif, marka uyumu) | |
| Riskler / sınırlamalar | |
| Karar (kullanıldı / elendi / revize) | |

## 4. Yapay Zekâ Kullanım Durumu (Plan ve Gerçekleşen)

| Planlanan kullanım | Tür | Statü |
|---|---|---|
| Rakip araştırma notlarının düzenlenmesi | Metin | ✅ Yapıldı (AI-003); resmî kaynaklar ChatGPT tarafından iddia düzeyinde incelendi (AI-016, kullanıcı bildirimi) |
| Ses tonu rehberi taslağı | Metin | ✅ Yapıldı (AI-003) |
| SEO blog yazısı | Metin | ✅ Taslak yazıldı (AI-004) |
| 3 sosyal medya gönderisi (RTF) | Metin | ✅ Taslak yazıldı (AI-004) |
| Gün 6 (Pinterest) ve Gün 7 içerikleri | Metin | ✅ Taslak yazıldı (AI-011) |
| Logo keşfi (P-005) | Görsel | 📝 Prompt hazır — planlanan keşif çalıştırılmadı; logo ürün görsellerinin içinde ve ayrıca 2 PNG dosyası olarak mevcut (AI-007, AI-013); vektör dosya yok |
| Ambalaj sistemi (P-006) | Görsel | ✅ Dört ürün görseli üretildi (AI-007); ilk renk tanımından ayrışır |
| Kampanya görselleri (P-007–P-009) | Görsel | ✅ Koleksiyon görseli üretildi (AI-007); ⏳ ritüel köşesi görseli üretilmedi |
| Tanıtım videosu (P-010) | Video | ✅ Dört klip ve ~20 sn nihai film mevcut (AI-008, AI-010) |
| Türkçe seslendirme (P-011) | Ses | ✅ MP3 mevcut (AI-009); dinleme doğrulaması bekliyor |

### Gerçek üretim promptları — kullanıcıdan istenecek bilgiler

Aşağıdaki bilgiler **projede kayıtlı değildir ve uydurulmamıştır.** Kullanıcı sağlarsa ilgili kayıtlara işlenecektir:

1. Beş görselin her biri için ChatGPT'ye verilen gerçek prompt/yönergeler ve (varsa) yinelenen denemeler.
2. Dört klibin her biri için Higgsfield'a girilen prompt, kullanılan girdi görseli ve süre/oran ayarları.
3. ElevenLabs'e girilen gerçek seslendirme metni ve ses "Liza"nın kütüphane sesi olup olmadığı.
4. CapCut montajında kullanılan müzik, şablon, altyazı ve efektler ve bunların lisansı.
5. Kullanılan araçların (ChatGPT, Higgsfield, Grok Imagine, ElevenLabs, CapCut) kullanım koşulları ve çıktı hakları.
6. Üretim tarihleri ve elenen denemeler.

## 5. Şeffaflık İlkeleri

1. Yapay zekâ ile üretilen her içerik bu dosyada kayıt altına alınır.
2. Kamuya açık içeriklerde yapay zekâ ile üretildiği uygun biçimde belirtilir.
3. İnsan gözden geçirmesi geçmeyen içerik yayınlanmış/teslim edilmiş sayılmaz.
4. Araç koşulları ve lisans/kullanım hakları, üretimden önce kontrol edilir ve kayda eklenir.
5. Gerçek kişilerin yüzü veya benzerliği üretilmez.

## 6. Araç Envanteri

| Araç | Amaç | Lisans/kullanım koşulları kontrol edildi mi? | Statü |
|---|---|---|---|
| ChatGPT (kullanıcı tarafından, rakip kaynak araştırması ve resmî kaynak incelemesi) | Araştırma | Kontrol edilmedi / kapsam dışı | Kullanıldı (AI-002, AI-016) |
| Grok Build içindeki yapay zekâ asistanı | Metin, dokümantasyon ve ön yüz kodu | Proje içi kullanım | Kullanıldı (AI-001, 003, 004, 005, 006, 011, 012, 014, 015, 016) |
| ChatGPT Image Generation *(kullanıcı bildirimi)* | Görsel | ❌ Kontrol edilmedi | Kullanıldı (AI-007) |
| Higgsfield AI *(kullanıcı bildirimi)* | Video ve ses platformu | ❌ Kontrol edilmedi | Kullanıldı (AI-008, AI-009) |
| Grok Imagine 1.5 Lite *(kullanıcı bildirimi)* | Video modeli | ❌ Kontrol edilmedi | Kullanıldı (AI-008) |
| ElevenLabs v4, Higgsfield üzerinden *(kullanıcı bildirimi)* — profil Liza, Stability %50, Similarity %75, MP3 | Seslendirme | ❌ Kontrol edilmedi | Kullanıldı (AI-009) |
| CapCut Online *(kullanıcı bildirimi)* | Video montajı | ❌ Kontrol edilmedi | Kullanıldı (AI-010) |

## 7. Hata ve Sapma Kaydı

| Tarih | Sorun | Çözüm |
|---|---|---|
| 13.12.2026 | Terminal komutları başlatılamadı (`Aborted`) | Klasörler elle oluşturuldu; belgeler dosya araçlarıyla yazıldı; sonraki fazlarda da terminal kullanılmadı |
| 13.12.2026 | Rakip kaynakları bu projede doğrudan incelenemedi/ziyaret edilmedi | Gözlemler "🟠 Aktarıldı" olarak etiketlendi. 14.12.2026'da kullanıcı, ChatGPT'nin sekiz resmî kaynağı iddia düzeyinde incelediğini bildirdi (AI-016); yerel asistan doğrudan ziyaret etmedi |
| 14.12.2026 | Resmî kaynak incelemesinde üç iddia düzeltildi veya sınırlandırıldı | AES-01 düzeltildi; CAU-04'teki "Fransız lüksü" yorum olarak ayrıldı; LAN-01'deki "1990'lardan beri" ifadesi doğrulanamadığı için olgusal özetlerden çıkarıldı |
| 14.12.2026 | Medya dosyaları üretildiği hâlde dokümanlar "üretilmedi" diyordu | Dokümanlar gerçek duruma getirildi (AI-012); medya envanteri çıkarıldı |
| 14.12.2026 | Gerçek üretim promptları projede kayıtlı değil | Uydurulmadı; kullanıcıdan istenecek bilgiler listelendi (Bölüm 4) |
| 14.12.2026 | Üretilen görseller ve videolar ilk tasarım kararlarından ayrıştı (logo, kapak rengi, oran, metin) | [design-revision-log.md](../brand-identity/design-revision-log.md) içinde revizyon olarak kaydedildi; onay bekliyor |
