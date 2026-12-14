# İçerik Eşlemesi — Belge → JSON

**Kural:** Markdown ve CSV belgeleri **tek doğruluk kaynağıdır.** `src/data/*.json` dosyaları bu belgelerden türetilmiş bir kopyadır. Bir belge değiştiğinde ilgili JSON elle güncellenmelidir; JSON, belgenin anlamını sessizce değiştirmemelidir.

> **Doğrulama durumu:** Aktarım, kaynak belgeler okunarak elle yapılmıştır. Otomatik bir karşılaştırma aracı çalıştırılmamıştır. `tsc --noEmit` ve `npm run build` 14.12.2026'da başarılıdır; içerik sapması için elle çapraz kontrol önerilir.

## Eşleme tablosu

| JSON dosyası | Kaynak belge(ler) | Kullanıldığı sayfa |
|---|---|---|
| `src/data/brand.json` | `brand-identity/brand-brief.md`, `color-palette.md`, `visual-guidelines.md`, `strategy/brand-voice-guide.md` | Marka Kimliği, Ana Sayfa |
| `src/data/products.json` | `brand-identity/product-collection.md`, `visual-guidelines.md` (Bölüm 5) | Ürün Koleksiyonu |
| `src/data/strategy.json` | `strategy/brand-positioning.md`, `swot-analysis.md`, `content-pillars.md`, `channel-strategy.md`, `customer-personas.md`; `research/competitor-analysis.md`, `source-register.md`, `market-opportunities.md`; `strategy/brand-strategy-summary.md` (özet ve Why–Who–What–How), `strategy/brand-voice-one-pager.md` (tek sayfalık ses rehberi) | Marka Stratejisi |
| `src/data/content.json` | `content/blog/minimal-skincare-routine.md`, `content/social-media/01-brand-launch.md`, `02-dew-essence.md`, `03-daily-ritual.md`, `06-pinterest-sade-sabah.md`, `07-perde-arkasi-yapay-zeka-sureci.md` | İçerik Atölyesi, Prompt Laboratuvarı (P-001…P-004, P-012, P-013) |
| `src/data/calendar.json` | `calendar/7-day-content-calendar.md`, `.csv` | Yayın Takvimi |
| `src/data/prompts.json` | `prompts/prompt-library.md`, `visual-production-prompts.md`, `video-production-prompt.md`, `voiceover-prompt.md` | Prompt Laboratuvarı |
| `src/data/quality.json` | `quality-control/responsible-ai-checklist.md`; Marka Uyum İndeksi puanlama modeli (onaylı tasarım kararı) | Kalite ve Etik |
| `src/data/story.json` | `PROJECT_PLAN.md`, `reports/ai-usage-log.md`, `README.md` | Proje Hikâyesi |
| `src/data/media-manifest.json` | `reports/media-inventory.md` ve gerçek dosyalar (`assets/`, `frontend/public/media/`) | Kampanya Galerisi, Ürün Koleksiyonu (ürün görselleri) |

## Bilinçli dönüşümler (anlamı değiştirmeyen)

- **Emoji durum işaretleri → metin etiketleri.** 🟢 → Doğrulandı, 🟢✏️ → Düzeltmeyle doğrulandı, 🟡 (rakip iddiası) → Kısmen desteklendi, ⚠️ → Doğrulanmadı, 🟠 → Aktarıldı, 💭 → Yorum, 🧪 → Hipotez, 🟡 → Varsayım, ⏳ → Bekliyor. Anlam aynıdır; ekran okuyucu uyumu için metin kullanıldı.
- **Onay kutuları.** Belgedeki `[x]` / `[ ]` durumları `docChecked` alanına aktarıldı. Arayüzdeki işaretler yalnızca LocalStorage'da tutulur ve belgeyi değiştirmez.
- **Tipografik tırnaklar.** Metin içindeki düz tırnaklar (`"`) bazı yerlerde “ ” biçimine çevrilmiştir (ör. blog gövdesi, alt metinler). Sözcükler değişmemiştir. **İngilizce promptlarda tırnaklar olduğu gibi korunmuştur.**
- **Satır sonları.** Promptlar `lines` dizisi olarak saklanır; arayüz `\n` ile birleştirir. Boş satırlar `""` olarak korunur.
- **Yer tutucular.** Görsel promptlardaki `[STYLE BLOCK]` ve `[NEGATIVE BLOCK]` ifadeleri JSON'da aynen kalır. Arayüz, **kopyalama sırasında** bu ifadeleri `prompts.json` içindeki ortak blok metniyle değiştirir (belge de bu blokların tüm görsellere eklendiğini söyler).
- **Takvim durumu.** Belgedeki “Yayın durumu” metni `documentStatus` olarak aynen saklanır. Arayüzdeki seçilebilir durumlar (`Planlandı`, `Taslak hazır`, `İncelemede`, `Onaylandı`, `Yayına hazır`) **yerel planlama işaretleridir**; “Yayınlandı” seçeneği bilerek yoktur. Varsayılan: Gün 1–4 “Taslak hazır”, Gün 5–7 “Planlandı” (belgedeki duruma göre).
- **Karşılaştırma blokları.** Blog ve gönderilerin “Sorumlu yapay zekâ incelemesi” tabloları `review` alanında `self` (✅ → `true`, ⏳ → `null`) ve `human` (“Bekliyor”) olarak tutulur.
- **Prompt kimlikleri.** `P-001…P-004`, `P-012`, `P-013` içerik dosyalarından (`content.json`) alınır; `P-005…P-011` `prompts.json`'dan. `P-005`, `P-006` ve `P-010` alt kırılımları (`P-005a…c`, `P-006a…e`, `P-010-s1…s5`) belgedeki alt başlıklara karşılık gelir.

## Bu projede eklenen (belgede olmayan) öğeler

Bunlar kaynak belgeden gelmez; arayüz/tasarım kararıdır ve ilgili yerde belirtilir:

- **Marka Uyum İndeksi** kriter ağırlıkları ve 0–4 ölçeği onaylanan puanlama modelidir. Kriter açıklamaları (`explanation`, `lookFor`) bu modelin yorumudur; ilgili proje belgelerine `source` alanıyla bağlanır. Bayrak kuralı (etik/doğruluk ≤ 1 veya kırmızı çizgi işareti) bir tasarım kararıdır.
- **Durum etiketleri sözlüğü** (Strateji sayfası) belgelerdeki emoji lejandının metin karşılığıdır.
- **Ana Sayfa rakamları** (ürün/içerik/prompt/medya sayıları) JSON verisinden canlı sayılır; elle yazılmış değerler değildir.
- **Kontrast oranları** (Marka Kimliği) tarayıcıda WCAG 2.x formülüyle hesaplanır. Belgedeki “test bekliyor” notu korunmuş, bağımsız araçla çapraz doğrulama beklemede olarak belirtilmiştir.
- **Blog kelime sayısı** arayüzde canlı sayılır ve “araçla doğrulanmış SEO sayımı değildir” notuyla gösterilir (belgedeki değer betikle sayılmıştır: 739 kelime).

## Aktarılmayan / eksik olanlar

- Gün 6 pininin 2:3 görseli ve Gün 7 tipografik slaytları hazırlanmamıştır; metinleri vardır ve arayüz eksik görseli belirtir.
- Vektör logo dosyası, blog kapak görseli, ritüel köşesi görseli ve Daily Veil videosu yoktur; `media-manifest.json` içindeki `gaps` listesi bunları kayıt altına alır.
- Medya için gerçekte kullanılan promptlar projede kayıtlı değildir; `P-005…P-011` ilk plandaki taslaklardır ve arayüzde bu şekilde etiketlenir.
- Prompt çalıştırma geçmişi yoktur ve uydurulmamıştır; Prompt Laboratuvarı kullanıcı sürümleri boş başlar.

## Güncelleme prosedürü

1. Kaynak belgeyi (Markdown/CSV) güncelleyin.
2. Yukarıdaki tabloda ilgili JSON'u bulun ve aynı değişikliği yapın.
3. `npm run typecheck` ile tip uyumunu doğrulayın.
4. İlgili sayfayı tarayıcıda gözden geçirin.
