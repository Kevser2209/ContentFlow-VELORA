# ContentFlow-VELORA

> **Güzellik, sadelikte saklı.**

## ⚠️ Önemli Not: Kurgusal ve Eğitsel Proje

**VELORA gerçek bir marka değildir.** Bu proje tamamen **kurgusal ve eğitim amaçlı** bir çalışmadır. Projede yer alan ürünler (Dew Essence, Soft Ritual, Pure Balance, Daily Veil) birer **ürün konseptidir**; satışa sunulmaz, üretilmez ve gerçek bir formülasyona sahip değildir.

Bu projede **uydurulmamıştır** ve **uydurulmayacaktır**:
- Klinik sonuçlar, bilimsel çalışma iddiaları
- Sertifikalar ve onaylar
- İçerik (ingredient) formülasyonları
- SPF değerleri veya koruma oranları
- Müşteri yorumları ve referanslar
- Tıbbi veya tedavi edici iddialar
- Rakip markalara ait pazar payı, fiyat, etkileşim oranı gibi veriler

## 1. Proje Hakkında

**ContentFlow-VELORA**, kurgusal bir premium cilt bakımı markası olan VELORA için **yapay zekâ destekli, profesyonel bir marka içerik üretim sistemi** oluşturmayı amaçlar.

| Alan | Bilgi |
|---|---|
| Proje adı | ContentFlow-VELORA |
| Marka adı | VELORA |
| Sektör | Premium cilt bakımı ve kozmetik |
| Konumlandırma | Sakin Lüks Cilt Bakımı (Quiet Luxury Skincare) |
| Proje dili | Türkçe (promptlar İngilizce) |
| Marka kimliği | Uluslararası, premium, minimalist |
| Birincil slogan | Güzellik, sadelikte saklı. |
| Proje türü | Bağımsız eğitim projesi |

## 2. Dil Kuralları

- Tüm proje belgeleri, raporlar, araştırma analizleri, stratejiler, takvimler, blog yazıları ve sosyal medya metinleri **Türkçedir.**
- Tüm yapay zekâ promptları (RTF, CO-STAR, görsel, video, ses) **İngilizcedir.**
- Müşteriye dönük tüm içerik, kampanya başlığı, altyazı, CTA ve seslendirme metni **Türkçedir.**
- VELORA ve ürün adları (Dew Essence, Soft Ritual, Pure Balance, Daily Veil) **orijinal haliyle** korunur.
- Dosya ve klasör adları teknik tutarlılık için İngilizcedir.

## 3. Marka Kimliği (Özet)

**Kişilik:** Zarif · Minimalist · Modern · Sakin · Güvenilir · Premium
**Ses tonu:** Sakin · Zarif · Net · Sıcak · Minimalist · Dürüst · Asla agresif veya abartılı
**Değerler:** Sadelik · Şeffaflık · Özen · Kalite

**Renk Paleti:**

| Renk | Hex |
|---|---|
| Ivory | `#F5F0E8` |
| Sand | `#D8C8B5` |
| Sage | `#8C9680` |
| Olive | `#454D3D` |
| Charcoal | `#252823` |

**Ürün Konseptleri:**
- **Dew Essence** — Nemlendirici yüz serumu konsepti
- **Soft Ritual** — Günlük nemlendirici konsepti
- **Pure Balance** — Yüz temizleyici konsepti
- **Daily Veil** — Güneş koruma ürünü konsepti

**İçerik sütunları (önerilen planlama payları):** Sadeliğin Sanatı (%30) · Günlük Ritüeliniz (%30) · VELORA'yı Keşfedin (%25) · Güzelliğin Perde Arkası (%15)

## 4. Klasör ve Belge Yapısı

```
ContentFlow-VELORA/
├── README.md
├── PROJECT_PLAN.md
├── .gitignore
├── delivery/          (teslim paketi: 5 PDF, 1 XLSX, 1 CSV; bkz. Bölüm 9)
├── brand-identity/
│   ├── brand-brief.md
│   ├── color-palette.md
│   ├── product-collection.md
│   ├── visual-guidelines.md
│   └── design-revision-log.md
├── strategy/
│   ├── target-audience.md
│   ├── customer-personas.md
│   ├── brand-positioning.md
│   ├── brand-voice-guide.md
│   ├── brand-voice-one-pager.md
│   ├── brand-strategy-summary.md
│   ├── content-pillars.md
│   ├── channel-strategy.md
│   ├── swot-analysis.md
│   ├── campaign-creative-brief.md
│   ├── frontend-design-specification.md
│   └── frontend-feature-plan.md
├── research/
│   ├── competitor-research-plan.md
│   ├── competitor-analysis.md
│   ├── source-register.md
│   └── market-opportunities.md
├── prompts/
│   ├── prompt-library.md
│   ├── visual-production-prompts.md
│   ├── video-production-prompt.md
│   └── voiceover-prompt.md
├── content/
│   ├── blog/
│   │   └── minimal-skincare-routine.md
│   └── social-media/
│       ├── 01-brand-launch.md
│       ├── 02-dew-essence.md
│       ├── 03-daily-ritual.md
│       ├── 06-pinterest-sade-sabah.md
│       └── 07-perde-arkasi-yapay-zeka-sureci.md
├── calendar/
│   ├── 7-day-content-calendar.md
│   └── 7-day-content-calendar.csv
├── frontend/          (VELORA Creative Studio — React + Vite + TypeScript; bkz. Bölüm 7)
│   ├── README.md
│   ├── CONTENT_MAPPING.md
│   ├── package.json
│   ├── public/media/  (images/, video/, audio/, logo/ — assets/ kopyaları; 13 dosya)
│   └── src/           (sayfalar, bileşenler, JSON içerik verisi)
├── assets/
│   ├── logo/          (2 PNG: zeminli ve şeffaf zeminli logo)
│   ├── images/        (5 PNG: 4 ürün + koleksiyon kampanyası)
│   ├── video/         (5 MP4: 4 klip + nihai reklam filmi)
│   └── audio/         (1 MP3: Türkçe seslendirme)
├── quality-control/
│   └── responsible-ai-checklist.md
├── reports/
│   ├── ai-usage-log.md
│   ├── media-inventory.md
│   └── final-project-report.md
├── screenshots/
└── presentation/
```

## 5. Belge Dizini

### Marka Kimliği
| Belge | Amaç |
|---|---|
| [brand-identity/brand-brief.md](brand-identity/brand-brief.md) | Marka özeti ve yaratıcı yön |
| [brand-identity/color-palette.md](brand-identity/color-palette.md) | Renk paleti ve kullanım kuralları |
| [brand-identity/product-collection.md](brand-identity/product-collection.md) | Ürün konseptleri |
| [brand-identity/visual-guidelines.md](brand-identity/visual-guidelines.md) | Görsel yönergeler, logo ve ambalaj yönü |
| [brand-identity/design-revision-log.md](brand-identity/design-revision-log.md) | Önerilen nihai kimlik, ilk kararlardan farklar ve onay bekleyen kararlar |

### Strateji
| Belge | Amaç |
|---|---|
| [strategy/target-audience.md](strategy/target-audience.md) | Hedef kitle varsayımları |
| [strategy/customer-personas.md](strategy/customer-personas.md) | Üç müşteri personası |
| [strategy/brand-positioning.md](strategy/brand-positioning.md) | Konumlandırma çerçevesi |
| [strategy/brand-voice-guide.md](strategy/brand-voice-guide.md) | Ses tonu rehberi (tam) |
| [strategy/brand-voice-one-pager.md](strategy/brand-voice-one-pager.md) | Tek sayfalık ses rehberi (tam rehberden derlenmiş taslak) |
| [strategy/brand-strategy-summary.md](strategy/brand-strategy-summary.md) | 1–2 sayfalık marka strateji belgesi; Why–Who–What–How çerçevesi (mevcut belgelerden derlenmiş taslak) |
| [reports/compliance-audit.md](reports/compliance-audit.md) | Resmî ContentFlow gereksinimlerine göre uyum denetimi |
| [strategy/content-pillars.md](strategy/content-pillars.md) | İçerik sütunları |
| [strategy/channel-strategy.md](strategy/channel-strategy.md) | Kanal stratejisi |
| [strategy/swot-analysis.md](strategy/swot-analysis.md) | SWOT analizi |
| [strategy/campaign-creative-brief.md](strategy/campaign-creative-brief.md) | Kampanya yaratıcı brief'i |
| [strategy/frontend-design-specification.md](strategy/frontend-design-specification.md) | Ön yüz tasarım spesifikasyonu (Editorial Luxury) |
| [strategy/frontend-feature-plan.md](strategy/frontend-feature-plan.md) | Ön yüz özellik planı |

### Araştırma
| Belge | Amaç |
|---|---|
| [research/competitor-research-plan.md](research/competitor-research-plan.md) | Araştırma çerçevesi |
| [research/competitor-analysis.md](research/competitor-analysis.md) | Rakip analizi (resmî kaynaklar ChatGPT tarafından iddia düzeyinde incelendi, 14.12.2026) |
| [research/source-register.md](research/source-register.md) | Kaynak kaydı |
| [research/market-opportunities.md](research/market-opportunities.md) | Fırsat hipotezleri |

### İçerik ve Takvim
| Belge | Amaç |
|---|---|
| [calendar/7-day-content-calendar.md](calendar/7-day-content-calendar.md) | 7 günlük içerik takvimi |
| [calendar/7-day-content-calendar.csv](calendar/7-day-content-calendar.csv) | Takvimin CSV sürümü |
| [content/blog/minimal-skincare-routine.md](content/blog/minimal-skincare-routine.md) | SEO blog yazısı |
| [content/social-media/01-brand-launch.md](content/social-media/01-brand-launch.md) | Gönderi 1: marka tanıtımı |
| [content/social-media/02-dew-essence.md](content/social-media/02-dew-essence.md) | Gönderi 2: Dew Essence |
| [content/social-media/03-daily-ritual.md](content/social-media/03-daily-ritual.md) | Gönderi 3: Günlük Ritüeliniz |
| [content/social-media/06-pinterest-sade-sabah.md](content/social-media/06-pinterest-sade-sabah.md) | Gün 6: Pinterest pini (metin) |
| [content/social-media/07-perde-arkasi-yapay-zeka-sureci.md](content/social-media/07-perde-arkasi-yapay-zeka-sureci.md) | Gün 7: Perde arkası, yapay zekâ süreci (metin) |

### Prompt ve Üretim Hazırlığı
| Belge | Amaç |
|---|---|
| [prompts/prompt-library.md](prompts/prompt-library.md) | Prompt kütüphanesi ve kayıt defteri |
| [prompts/visual-production-prompts.md](prompts/visual-production-prompts.md) | Logo, ambalaj ve görsel promptları |
| [prompts/video-production-prompt.md](prompts/video-production-prompt.md) | Video promptu |
| [prompts/voiceover-prompt.md](prompts/voiceover-prompt.md) | Seslendirme promptu ve metni |

### Kalite ve Raporlama
| Belge | Amaç |
|---|---|
| [PROJECT_PLAN.md](PROJECT_PLAN.md) | Fazlar ve görev takibi |
| [reports/ai-usage-log.md](reports/ai-usage-log.md) | Yapay zekâ kullanım kaydı |
| [reports/media-inventory.md](reports/media-inventory.md) | Gerçek medya envanteri (yol, boyut, çözünürlük, süre) |
| [reports/final-project-report.md](reports/final-project-report.md) | Final proje raporu (17 bölüm) |
| [quality-control/responsible-ai-checklist.md](quality-control/responsible-ai-checklist.md) | Sorumlu yapay zekâ kontrol listesi |
| [delivery/](delivery/) | Teslim paketi (PDF, XLSX, CSV; bkz. Bölüm 9) |

## 6. Çalışma İlkeleri

1. **Doğrulanmış bilgi ile varsayımın ayrımı:** Varsayımlar 🧪/🟡, rakip iddiaları iddia düzeyinde 🟢 doğrulandı / 🟢✏️ düzeltmeyle doğrulandı / 🟡 kısmen desteklendi / ⚠️ doğrulanmadı olarak etiketlenir.
2. **Uydurma yok:** İstatistik, fiyat, kaynak URL'si veya araştırma bulgusu uydurulmaz.
3. **Özgünlük:** Mevcut markaların görsel kimliği kopyalanmaz.
4. **Şeffaflık:** Yapay zekâ ile üretilen her içerik `reports/ai-usage-log.md` içinde kayıt altına alınır.
5. **Dürüst durum raporlama:** Prompt hazırlığı, medya üretimi ve yayın birbirinden ayrı tutulur. Üretilmemiş medya üretilmiş gibi, **üretilmiş içerik de yayımlanmış gibi gösterilmez.** Üretim araçları kullanıcı bildirimidir; dosya meta verileriyle doğrulanmamıştır.

## 7. VELORA Creative Studio (Ön Yüz — Derlendi; Tip Denetimi ve Build Başarılı)

Projeye, mevcut belgeleri sergileyen etkileşimli bir ön yüz eklenmiştir: **VELORA Creative Studio** (`frontend/` klasörü).

### Kurulum ve çalıştırma

Node 20.11.1 ile uyumlu sürümler seçilmiştir (React 18, Vite 6, TypeScript 5.6, Tailwind CSS 3.4, React Router 6, Framer Motion 11, Lucide React).

```bash
cd frontend
npm install
npm run dev        # geliştirme sunucusu: http://localhost:5173
npm run typecheck  # tip denetimi
npm run build      # üretim derlemesi (tsc + vite build)
npm run preview    # derlenmiş sürümü önizleme: http://localhost:4173
```

> **Test durumu (14.12.2026):** `npx tsc --noEmit` ve `npm run build` **başarıyla çalıştı.** Üretim derlemesi `vite preview` ile sunuldu; 13 medya dosyası HTTP ile erişilebilir ve boyutları manifestoyla uyumlu. Yerleşik tarayıcıda 16 rota 390 px ve 1440 px genişlikte yatay taşma açısından, galeri görselleri ve videoları yüklenme açısından kontrol edildi. **Otomatik test paketi (birim/uçtan uca) yoktur; çalıştırılmadı.** Gerçek mobil cihaz, Safari/Firefox, klavye/ekran okuyucu ve bağımsız erişilebilirlik testi yapılmamıştır. Ayrıntı: [reports/final-project-report.md](reports/final-project-report.md) Bölüm 12.

### Uygulanan modüller

Ana Sayfa · Marka Kimliği · Ürün Koleksiyonu · Marka Stratejisi (strateji özeti, Why–Who–What–How ve tek sayfalık ses rehberi dahil) · İçerik Atölyesi (blog + 5 sosyal medya içeriği) · Yayın Takvimi · Kampanya Galerisi · Prompt Laboratuvarı · Kalite ve Etik (kontrol listesi + Marka Uyum İndeksi) · Proje Hikâyesi.

- İçerik, mevcut Markdown/CSV belgelerinden JSON'a aktarılmıştır; eşleme için bkz. [frontend/CONTENT_MAPPING.md](frontend/CONTENT_MAPPING.md).
- **LocalStorage** yalnızca şunlar için kullanılır: takvim durum işaretleri, kontrol listesi, Marka Uyum İndeksi puanları, prompt sürümleri. Yedek dışa/içe aktarma ve silme `Kalite ve Etik` sayfasındadır.
- **Marka Uyum İndeksi:** insan tarafından 0–4 puanlanan dokuz kriter; toplam = Σ(puan/4 × ağırlık); tüm kriterler puanlanmadan toplam gösterilmez; etik/doğruluk puanı ≤ 1 veya kırmızı çizgi işareti varsa değerlendirme ayrıca bayraklanır. Yapay zekâ tahmini değildir.
- Prompt Laboratuvarı boş başlar; çalıştırma geçmişi uydurulmaz.

### Kalan işler ve sınırlamalar

- **Medya entegrasyonu:** Kampanya Galerisi 5 görseli, 2 logo dosyasını, 4 oynatılabilir klibi, öne çıkan nihai filmi ve Türkçe seslendirme ses oynatıcısını gösterir (kaynak: `frontend/src/data/media-manifest.json`; dosyalar `frontend/public/media/`). Görseller kırpılmaz, gerçek en-boy oranıyla gösterilir. Vektör logo, blog kapağı, Pinterest 2:3 görseli, ritüel köşesi görseli, Daily Veil videosu ve Gün 7 slaytları yoktur; galeri bunları "Açık kalemler" olarak listeler. Ayrıntı: [frontend/README.md](frontend/README.md).
- **Yazı tipleri paketlenmemiştir:** Cormorant Garamond ve Manrope lisansları doğrulanamadı; arayüz Georgia / sistem sans-serif yedekleriyle çalışır. Lisans doğrulandıktan sonra `frontend/src/fonts.ts` içindeki satırların yorumu kaldırılabilir. Manrope önerisi, marka belgesindeki gövde fontu adaylarından (Jost, Inter) farklıdır; karar proje sahibindedir.
- **Kontrast:** Marka Kimliği sayfası WCAG oranlarını canlı hesaplar; bağımsız bir kontrast aracıyla doğrulama bekliyor.
- Üç aygıtta elle test, klavye/ekran okuyucu testi ve bağımsız erişilebilirlik denetimi yapılmamıştır.
- Hiçbir yere yayın yapılmamış, GitHub'a yükleme yapılmamıştır; sunum dosyası oluşturulmamıştır.

- **Onaylı tasarım yönü:** Yalnızca **Editorial Luxury** — lüks bir cilt bakımı dergisi ve dijital marka kitabı hissi. Asimetrik yerleşim, iri serif tipografi, cömert boşluk, ince çizgiler, yatay gezinme, ince hareket; mevcut VELORA paleti korunur.
- **Kaçınılanlar:** kenar çubuklu paneller, bento ızgara, yinelenen yuvarlak kartlar, neon, aşırı gradyan, glassmorphism, jenerik SaaS estetiği.
- **Önerilen yazı tipleri:** Cormorant Garamond ve Manrope (**lisans doğrulaması bekliyor**).
- **Dil:** Arayüz ve belgeler Türkçe; promptlar İngilizce.
- **Kapsam:** marka ve palet, ürünler, araştırma ve personalar, içerik kütüphanesi, etkileşimli takvim, kampanya galerisi, prompt laboratuvarı, ölçüt tabanlı marka tutarlılığı puanlaması, sorumlu yapay zekâ kontrol listesi, proje geçmişi; uygun yerlerde LocalStorage.
- **İlke:** İçerik kaynağı mevcut belgelerdir; eksik medya, araştırma, prompt deneyi ve kalite değerlendirmesi uydurulmaz.

| Belge | Amaç |
|---|---|
| [strategy/frontend-design-specification.md](strategy/frontend-design-specification.md) | Tasarım spesifikasyonu |
| [strategy/frontend-feature-plan.md](strategy/frontend-feature-plan.md) | Özellik planı |

**Durum:** Ön yüz yazılmış, bağımlılıklar kurulmuş, tip denetimi ve üretim derlemesi başarılıdır; medya dosyaları entegre edilmiştir. Yayına alma yapılmamıştır.

## 8. Mevcut Durum

**Tamamlanan fazlar:** Faz 0 (temel kurulum) · Faz 1 (rakip araştırması — resmî kaynaklar ChatGPT tarafından iddia düzeyinde incelendi, sınırlı) · Faz 2 (marka stratejisi ve ses) · Faz 3 (yazılı içerik — 5 sosyal medya içeriği ve blog) · Faz 4 (üretim hazırlığı) · Faz 5 (medya üretimi — kullanıcı tarafından; 5 görsel, 4 klip, 1 nihai film, 1 seslendirme) · Ön yüz entegrasyonu · Final raporu

**Üretilmiş medya (gerçek dosyalar, [reports/media-inventory.md](reports/media-inventory.md)):**

| Tür | Dosya sayısı | Konum |
|---|---|---|
| Görsel (PNG) | 5 (Dew Essence, Soft Ritual, Pure Balance, Daily Veil, koleksiyon kampanyası) | `assets/images/` |
| Video (MP4) | 5 (3 ürün klibi, 1 koleksiyon klibi, 1 nihai reklam filmi) | `assets/video/` |
| Ses (MP3) | 1 (Türkçe seslendirme, ~14,2 sn) | `assets/audio/` |
| Logo (PNG, RGBA, 1536×1024) | 2 (zeminli, şeffaf zeminli) | `assets/logo/` |

**Kullanıcı tarafından bildirilen araçlar (dosya meta verisiyle doğrulanmamıştır):** görseller — ChatGPT Image Generation; video platformu — Higgsfield AI; video modeli — Grok Imagine 1.5 Lite; seslendirme — ElevenLabs v4 (Higgsfield üzerinden; profil Liza, Stability %50, Similarity %75, MP3); montaj — CapCut Online. Gerçekte kullanılan promptlar projede kayıtlı değildir ve uydurulmamıştır.

**Önerilen nihai marka kimliği (logo dosyaları `assets/logo/` altında):** yapraklı V simgesi, daire yayı, VELORA yazısı ve SKINCARE alt yazısı; zeytin yeşili kapaklar ve botanik öğeler. İlk kararlardan farkları ve onay bekleyen kararlar: [brand-identity/design-revision-log.md](brand-identity/design-revision-log.md). İlk kararlar silinmemiştir.

**Hâlâ eksik veya doğrulanmamış:**

- ❌ Vektör logo dosyası (yalnızca 2 raster PNG var), blog kapak görseli, Pinterest 2:3 görseli, ritüel köşesi görseli, Gün 7 tipografik slaytları, **Daily Veil videosu** (bilinçli olarak üretilmedi).
- ⏳ **Zorunlu aşamayla ilgili:** araç lisansları ve kullanım koşulları, videoların tamamının izlenmesi ve seslendirmenin dinlenmesi, **insan incelemesi.** Nihai film 20,199 sn'dir (15–20 sn hedefinin yaklaşık 0,2 sn üstü); proje sahibinin bu süreyi kabul ettiği kullanıcı tarafından bildirilmiştir (ayrı onay kaydı yoktur) ve film değiştirilmemiştir.
- ➖ **İsteğe bağlı (zorunlu değil), yapılmadı:** marka adı/logo tescil ve benzerlik ön incelemesi, tersine görsel arama, bağımsız müşteri anketi, ileri otomasyon, otomatik yapay zekâ doğrulaması, performans raporlama.
- ⏳ Rakip kaynakları yerel asistan tarafından **doğrudan incelenmemiştir;** kullanıcıya göre ChatGPT 14.12.2026'da sekiz resmî sayfayı iddia düzeyinde inceledi (marka beyanı). LAN-01 doğrulanamadı; tam görsel, ton, sosyal medya ve tüketici araştırması yapılmadı.
- **Üretildi ≠ yayımlandı:** Hiçbir içerik yayımlanmamıştır. Git commit/push yapılmamış, sunum dosyası oluşturulmamıştır.

Resmî gereksinimlere göre durum (10 zorunlu kalemde 8 tam kanıt, 2 kısmi; insan onayı 0/10; kamuya yayın gerekmez ve yapılmadı): [reports/compliance-audit.md](reports/compliance-audit.md).

Ayrıntılı durum için bkz. [PROJECT_PLAN.md](PROJECT_PLAN.md) ve [reports/final-project-report.md](reports/final-project-report.md).

## 9. Teslim Paketi (`delivery/`)

Dosyalar mevcut proje verilerinden üretilmiştir; yeni araştırma, onay veya lisans iddiası eklenmemiştir. Tümü **taslaktır; insan onayı bekliyor.** Marka paletiyle (Ivory, Sand, Sage, Olive, Charcoal) hazırlanmıştır; yazı tipleri sistem yazı tipleridir (Georgia ve Avenir Next/Helvetica Neue), paketlenmemiştir.

| Dosya | İçerik |
|---|---|
| [delivery/VELORA_Marka_Stratejisi.pdf](delivery/VELORA_Marka_Stratejisi.pdf) | Marka strateji belgesi (2 sayfa) |
| [delivery/VELORA_Icerik_Takvimi.xlsx](delivery/VELORA_Icerik_Takvimi.xlsx) | 7 günlük içerik takvimi (takvim CSV'sindeki mevcut veriler) ve notlar |
| [delivery/VELORA_Marka_Ses_Rehberi.pdf](delivery/VELORA_Marka_Ses_Rehberi.pdf) | Tek sayfalık marka ses rehberi |
| [delivery/VELORA_Kalite_ve_Etik_Kontrolu.pdf](delivery/VELORA_Kalite_ve_Etik_Kontrolu.pdf) | Kalite ve etik kontrolü; çözülmemiş doğrulama sorunları dahil |
| [delivery/VELORA_AI_Kullanim_Raporu.pdf](delivery/VELORA_AI_Kullanim_Raporu.pdf) | Mevcut yapay zekâ kullanım kayıtları (AI-001 … AI-016) |
| [delivery/VELORA_Medya_Kanit_Envanteri.pdf](delivery/VELORA_Medya_Kanit_Envanteri.pdf) ve `.csv` | Blog, sosyal medya metinleri, görseller, tanıtım filmi ve seslendirme için dosya yolu, boyut, SHA-256, süre/çözünürlük |

Kaynak belgeler değiştiğinde bu dosyalar kendiliğinden güncellenmez.

## 10. GitHub Hazırlığı, Lisans ve Medya Yeniden Dağıtımı

> **Durum:** Git commit/push yapılmamıştır. Bu bölüm hazırlık notudur.

- **Gizli bilgi taraması (14.12.2026):** Kaynak ve belge dosyalarında (bağımlılıklar ve derleme çıktıları hariç) anahtar, parola, belirteç, e-posta adresi veya yerel kullanıcı yolu bulunmadı. `.env` dosyası yoktur. Bu otomatik bir güvenlik denetimi değil, desen taramasıdır.
- **`.gitignore`:** `node_modules/`, `dist/`, `.DS_Store`, `.env*`, günlükler ve editör klasörleri hariç tutulur. Medya dosyaları ve `delivery/` hariç **tutulmaz.**
- **Boyut:** `assets/` ≈ 30 MB ve `frontend/public/media/` (aynı dosyaların kopyaları) ≈ 29 MB; tek dosya en fazla ≈ 5 MB olduğundan GitHub dosya sınırlarının altındadır. Medya iki yerde durduğundan depo boyutu iki katına çıkar.
- **Lisans:** Depoda lisans dosyası **yoktur;** lisans seçimi proje sahibine aittir ve eklenmemiştir. Kod ve metinler için açık kaynak lisansı veriliyorsa, aşağıdaki medya için ayrı karar gerekir.
- **Medya yeniden dağıtımı — doğrulanmamış:** Görseller, videolar ve seslendirme yapay zekâ araçlarıyla üretilmiştir (araç bilgisi kullanıcı bildirimidir). Bu araçların kullanım koşulları ve çıktı hakları, ses profili "Liza"nın niteliği, montajdaki olası müzik/şablon ve logonun üretim aracı **doğrulanmamıştır.** Bu nedenle medya dosyaları için herkese açık yeniden dağıtım izni **doğrulanmış değildir;** deponun herkese açık yapılması bu kararın proje sahibi tarafından verilmesini gerektirir.
- **Kurgusal içerik:** VELORA gerçek bir marka değildir; "VELORA" adının tescil veya benzerlik incelemesi yapılmamıştır (isteğe bağlı kalem).
- **Üçüncü taraf adlar:** Rakip marka adları yalnızca kaynak gösterilen analiz için kullanılır; rakip görselleri projeye kopyalanmamıştır.
