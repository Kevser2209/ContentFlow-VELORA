# Gönderi 1 — VELORA Marka Tanıtımı

**Statü:** Metin taslağı hazır · Görsel mevcut (`assets/images/Velora Sade Güzellik Koleksiyonu.png`) · İnsan incelemesi bekliyor · Yayınlanmadı
**Sütun:** VELORA'yı Keşfedin · **Takvim:** Gün 1 ([takvim](../../calendar/7-day-content-calendar.md))
**Prompt ID:** P-001

## 1. Künye

| Alan | Bilgi |
|---|---|
| Hedef persona | Selin (birincil), Elif (ikincil) — *stratejik varsayım* |
| Platform | Instagram |
| Format | Feed gönderisi, 4:5 tek görsel |
| Amaç | Marka farkındalığı |
| Kanca | Güzellik, sadelikte saklı. |

## 2. RTF Promptu (Gerçek Prompt — İngilizce)

> **Kayıt durumu:** Bu prompt, metnin hazırlanma yönergesidir. Metin, **Grok Build içindeki yapay zekâ asistanı tarafından doğrudan oturumda yazılmıştır**; prompt ayrı bir araçta çalıştırılmamıştır.

```
ROLE:
You are a senior social media copywriter specialising in premium, minimalist skincare brands. You write in natural, polished Turkish. Your voice is calm, elegant, clear, warm, minimalist and honest. You never sound aggressive, urgent or exaggerated.

TASK:
Write an Instagram feed post introducing VELORA, a fictional educational skincare brand positioned as "Quiet Luxury Skincare" (Sakin Lüks).
- Brand slogan (Turkish, primary): "Güzellik, sadelikte saklı."
- Brand values: simplicity, transparency, care, quality.
- Collection (fictional concepts only): Dew Essence (hydrating facial serum concept), Soft Ritual (daily moisturizer concept), Pure Balance (facial cleanser concept), Daily Veil (sun protection product concept).
- Target persona: Selin, a 38-year-old creative professional who values aesthetics and ritual (strategic assumption).
- Goal: brand awareness through a calm, honest introduction.
- Content pillar: Discover VELORA (Turkish name: "VELORA'yı Keşfedin").
Constraints: Do not make clinical, medical or efficacy claims. Do not mention ingredients, formulations, SPF values, certifications, prices, discounts or customer reviews. Do not say the products are available for purchase. Do not mention or imitate any other brand. Use the formal "siz". No exclamation marks. Make clear that VELORA is an educational fictional brand and that the products are concepts.

FORMAT:
- Language: Turkish
- Length: maximum 90 words for the caption
- Structure: a one-line hook, two or three short paragraphs, a calm non-sales call to action, then a one-line fictional-brand disclosure
- At most one emoji (zero preferred)
- 4 to 5 relevant hashtags
- Also provide: visual direction and a Turkish alt text draft
```

## 3. Nihai Metin (Türkçe)

**Kanca (görselde veya ilk satırda):**
Güzellik, sadelikte saklı.

**Açıklama (caption):**

> Güzellik, sadelikte saklı.
>
> VELORA, cilt bakımını sakin bir ritüele dönüştürme fikrinden doğdu. Az ama özenle düşünülmüş dört konsept; gününüze yavaşlık ve netlik katmak için.
>
> Sade bir başlangıç. Sakin bir an. Sizin ritminizde.
>
> Sakin ritüeller için takipte kalın.
>
> *VELORA, eğitim amaçlı kurgusal bir markadır; ürünler yalnızca konsepttir.*

*(Yaklaşık 60 kelime — yayın öncesi sayım doğrulanmalıdır.)*

| Alan | İçerik |
|---|---|
| **CTA** | Sakin ritüeller için takipte kalın. |
| **Hashtag'ler** | #VELORA #SakinLüks #SadeRitüel #MinimalistCiltBakımı #KurgusalMarka |

## 4. Görsel Yönü

| Alan | Yön |
|---|---|
| Önerilen görsel | Kampanya görseli 1 — dört ürün konseptinin koleksiyon sahnesi. **Mevcut dosya:** `assets/images/Velora Sade Güzellik Koleksiyonu.png` (1199×1312; ChatGPT Image Generation ile üretildiği kullanıcı tarafından bildirilmiştir). Görselde slogan ve "VELORA SKINCARE" yazısı görsel içinde yer alır; bu, ilk prompttaki "metin sonradan eklenir" kuralından bir sapmadır ([tasarım revizyonu](../../brand-identity/design-revision-log.md)). |
| Kompozisyon | Açık taş yüzey üzerinde dört ambalaj konsepti; geniş negatif alan; yumuşak pencere ışığı |
| Renk | Ivory zemin, Sand yüzey, Sage ve Olive detaylar, Charcoal gölge tonları |
| Oran | 4:5 |
| Kaçınılacaklar | Kehribar cam, okunabilir sahte etiket metni, gerçek kişi, rakip marka çağrışımı |
| Metin yerleşimi | Slogan, tasarım aracında Ivory alana ince serif ile eklenir (yapay zekâ metin üretmez) |

Görsel üretim promptu: [../../prompts/visual-production-prompts.md](../../prompts/visual-production-prompts.md) (P-007).

## 5. Alt Metin Taslağı (Görsel Üretildikten Sonra Doğrulanacak)

> "Açık taş bir yüzey üzerinde, yumuşak pencere ışığında sıralanmış dört sade, mat kozmetik ambalaj konsepti; geniş boşluklu, sakin bir kompozisyon."

## 6. Sorumlu Yapay Zekâ İncelemesi

| Kontrol | Öz değerlendirme | İnsan incelemesi |
|---|---|---|
| Klinik/tıbbi/etkinlik iddiası yok | ✅ | ⏳ |
| İçerik/formül/SPF/sertifika/yorum yok | ✅ | ⏳ |
| Satın alma yönlendirmesi/fiyat yok | ✅ | ⏳ |
| Rakip adı/imza unsuru yok | ✅ | ⏳ |
| Ses tonu rehberine uyum (ünlem yok, "siz") | ✅ | ⏳ |
| Slogan doğru: "Güzellik, sadelikte saklı." | ✅ | ⏳ |
| Yapay zekâ kullanımı kayda geçti (AI-004) | ✅ | — |
| Alt metin hazır; mevcut görsele göre güncel alt metin `frontend/src/data/media-manifest.json` içinde | ⏳ | ⏳ |

## 7. Bildirimler

- **Kurgusal marka bildirimi:** "VELORA, eğitim amaçlı kurgusal bir markadır; ürünler yalnızca konsepttir." (caption içinde)
- **Yapay zekâ bildirimi (yayın notu önerisi):** "Bu içerik yapay zekâ desteğiyle hazırlanmıştır."
