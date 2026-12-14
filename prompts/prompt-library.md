# VELORA — Prompt Kütüphanesi

**Sürüm:** 2.0
**Güncelleme:** 14.12.2026
**Statü:** Şablonlar ve kayıt defteri. **Metin promptları oturumda kullanılmıştır. Medya dosyaları (görsel, video, ses) kullanıcı tarafından üretilmiştir; ancak medya için gerçekte kullanılan promptlar projede kayıtlı değildir.** Aşağıdaki P-005…P-011 metinleri **planlama taslaklarıdır** ve geçmiş kayıt olarak korunmuştur.

> **Dil kuralı:** Tüm promptlar **İngilizcedir.** Belgeler ve müşteriye dönük çıktılar Türkçedir.
>
> **Dürüstlük kuralı:** "Hazırlandı" ile "çalıştırıldı" ayrı durumlardır. Bir dosyanın mevcut olması, hangi promptla üretildiğinin bilindiği anlamına gelmez; bilinmeyen prompt uydurulmaz. "Üretildi", "yayımlandı" demek değildir.

## 1. Kayıt Defteri

| ID | Tür | Amaç | Konum | Durum | Çalıştırma biçimi |
|---|---|---|---|---|---|
| P-001 | RTF | Gönderi 1: marka tanıtımı | [01-brand-launch.md](../content/social-media/01-brand-launch.md) | ✅ Metin üretildi | Asistan oturumda doğrudan yazdı; ayrı araçta çalıştırılmadı |
| P-002 | RTF | Gönderi 2: Dew Essence | [02-dew-essence.md](../content/social-media/02-dew-essence.md) | ✅ Metin üretildi | Aynı |
| P-003 | RTF | Gönderi 3: Günlük Ritüeliniz | [03-daily-ritual.md](../content/social-media/03-daily-ritual.md) | ✅ Metin üretildi | Aynı |
| P-004 | CO-STAR | SEO blog yazısı | [minimal-skincare-routine.md](../content/blog/minimal-skincare-routine.md) | ✅ Metin üretildi | Aynı |
| P-005 | Görsel | Logo keşfi (a, b, c) | [visual-production-prompts.md](visual-production-prompts.md) | 📝 Planlama taslağı; keşif olarak çalıştırıldığına dair kayıt yok. Logo, ürün görsellerinin içinde üretilmiştir (farklı yönde) | Kayıt yok |
| P-006 | Görsel | Ambalaj sistemi (a–e) | [visual-production-prompts.md](visual-production-prompts.md) | ✅ Dört ürün görseli mevcut (`assets/images/`); ⏳ gerçek prompt kayıtlı değil | Kullanıcı bildirimi: ChatGPT Image Generation |
| P-007 | Görsel | Kampanya görseli 1 | [visual-production-prompts.md](visual-production-prompts.md) | ✅ Koleksiyon kampanya görseli mevcut; ⏳ gerçek prompt kayıtlı değil | Kullanıcı bildirimi: ChatGPT Image Generation |
| P-008 | Görsel | Kampanya görseli 2 | [visual-production-prompts.md](visual-production-prompts.md) | ✅ Dew Essence görseli mevcut (yakın çekim yerine ürün sahnesi); ⏳ gerçek prompt kayıtlı değil | Kullanıcı bildirimi: ChatGPT Image Generation |
| P-009 | Görsel | Kampanya görseli 3 | [visual-production-prompts.md](visual-production-prompts.md) | ❌ Ritüel köşesi görseli **üretilmedi**; alternatif seçimi onay bekliyor | — |
| P-010 | Video | 15–20 sn tanıtım videosu | [video-production-prompt.md](video-production-prompt.md) | ✅ Dört klip ve ~20 sn nihai film mevcut; planlanan 5 planlı yapıdan farklı; ⏳ gerçek prompt kayıtlı değil | Kullanıcı bildirimi: Higgsfield AI / Grok Imagine 1.5 Lite; montaj CapCut Online |
| P-011 | Ses | Türkçe seslendirme | [voiceover-prompt.md](voiceover-prompt.md) | ✅ MP3 mevcut (14,2 sn); ⏳ dinlenerek doğrulanmadı; gerçek girdi metni kayıtlı değil | Kullanıcı bildirimi: ElevenLabs v4 (Higgsfield üzerinden), profil Liza, Stability %50, Similarity %75 |
| P-012 | RTF | Gün 6: Pinterest pini | [06-pinterest-sade-sabah.md](../content/social-media/06-pinterest-sade-sabah.md) | ✅ Metin üretildi | Asistan oturumda doğrudan yazdı; ayrı araçta çalıştırılmadı |
| P-013 | RTF | Gün 7: yapay zekâ üretim süreci (perde arkası) | [07-perde-arkasi-yapay-zeka-sureci.md](../content/social-media/07-perde-arkasi-yapay-zeka-sureci.md) | ✅ Metin üretildi | Aynı |

**Durum etiketleri:** ✅ Çıktı mevcut · 📝 Planlama taslağı · ❌ Üretilmedi · ⏳ Doğrulama/kayıt bekliyor

> **Kullanıcıdan istenecek:** Görsel, video ve ses için gerçekte kullanılan promptlar. Bunlar sağlanana kadar yukarıdaki P-005…P-011 metinleri yalnızca ilk plandır; üretilen çıktıların bu metinlerle üretildiği **iddia edilmez.**

## 2. Genel Prompt Kuralları

### 2.1 Marka Bağlamı Bloğu (Tüm Promptlara Eklenir)
```
BRAND CONTEXT:
Brand: VELORA, a fictional educational premium skincare brand.
Positioning: Quiet Luxury Skincare (Turkish: "Sakin Lüks").
Primary slogan (Turkish): "Güzellik, sadelikte saklı."
Personality: elegant, minimalist, modern, calm, trustworthy, premium.
Voice: calm, elegant, clear, warm, minimalist, honest; never aggressive or exaggerated.
Values: simplicity, transparency, care, quality.
Palette: Ivory #F5F0E8, Sand #D8C8B5, Sage #8C9680, Olive #454D3D, Charcoal #252823.
Product concepts (fictional, not for sale): Dew Essence (hydrating facial serum concept), Soft Ritual (daily moisturizer concept), Pure Balance (facial cleanser concept), Daily Veil (sun protection product concept).
Customer-facing language: Turkish.
```

### 2.2 Güvenlik Kısıtları Bloğu (Tüm Promptlara Eklenir)
```
CONSTRAINTS:
- Do NOT make clinical, medical, scientific or efficacy claims, and do not use percentages or "proven"/"tested" language.
- Do NOT claim certifications, approvals or dermatologist endorsements.
- Do NOT mention ingredients, formulations, concentrations or SPF/UV protection values.
- Do NOT invent customer reviews, testimonials, statistics, studies, sources, prices or search volumes.
- Do NOT say or imply the products are available for purchase; no discounts, urgency or sales language.
- Do NOT mention, imitate or reference any existing brand, logo or signature visual element.
- Do NOT depict or imitate real people, celebrities or real voices.
- Remember that VELORA and its products are fictional educational concepts.
```

## 3. Şablonlar

### 3.1 RTF Şablonu — Sosyal Medya Gönderisi

```
ROLE:
You are a senior social media copywriter specialising in premium, minimalist skincare brands. You write in natural, polished Turkish. Your voice is calm, elegant, clear, warm, minimalist and honest. You never sound aggressive, urgent or exaggerated.

TASK:
Write a [PLATFORM] [FORMAT] for the fictional educational brand VELORA about [TOPIC].
[BRAND CONTEXT block]
Target persona: [Elif / Deniz / Selin] (strategic assumption)
Content pillar: [Sadeliğin Sanatı / Günlük Ritüeliniz / VELORA'yı Keşfedin / Güzelliğin Perde Arkası]
Goal: [awareness / inspiration / information / engagement]
[CONSTRAINTS block]
Use the formal "siz". No exclamation marks. State that VELORA is an educational fictional brand.

FORMAT:
- Language: Turkish
- Length: maximum [N] words for the caption
- Structure: one-line hook, two or three short paragraphs, a calm non-sales call to action, one-line disclosure
- At most one emoji (zero preferred)
- [4-5] relevant hashtags
- Also provide: visual direction and Turkish alt text draft
```

### 3.2 CO-STAR Şablonu — Blog / Uzun Metin

```
# CONTEXT
[Project and brand background]

# OBJECTIVE
[What the text must achieve, title, length]

# STYLE
[Editorial style, structure, keyword placement rules]

# TONE
[Calm, elegant, warm, honest, minimalist; never aggressive]

# AUDIENCE
[Persona and assumptions, flagged as strategic assumptions]

# RESPONSE
[Exact output structure: meta data, headings, article, CTA, disclosure]

# CONSTRAINTS
[CONSTRAINTS block]
```

Gerçek örnek: [minimal-skincare-routine.md](../content/blog/minimal-skincare-routine.md) (P-004).

### 3.3 Görsel Şablonu

```
[STYLE BLOCK from visual-production-prompts.md]
Subject: [scene / product description]
Composition: [framing, negative space, aspect ratio]
Light: soft natural window light
Palette: ivory #F5F0E8, sand #D8C8B5, sage #8C9680, olive #454D3D, charcoal #252823
No readable text on packaging or in the scene.
NEGATIVE: [NEGATIVE BLOCK from visual-production-prompts.md]
```

Gerçek örnekler: [visual-production-prompts.md](visual-production-prompts.md).

### 3.4 Video Şablonu

```
STYLE: [calm, minimalist, slow cinematic movement]
FORMAT: [9:16, 15-20 seconds]
SHOT LIST: [timed shots]
CONSISTENCY: [packaging, light, color]
AVOID: [people, text, fast cuts, existing brands, clinical look]
```

Gerçek örnek: [video-production-prompt.md](video-production-prompt.md).

### 3.5 Seslendirme Şablonu

```
VOICE DIRECTION: [calm, warm, elegant]
LANGUAGE: Turkish (Türkiye)
SCRIPT: [exact Turkish text with pause markers]
PRONUNCIATION NOTES: [brand and product names]
PACING: [duration target]
AVOID: [hype, imitation of real people, baked-in music]
OUTPUT: [single clean voice track]
```

Gerçek örnek: [voiceover-prompt.md](voiceover-prompt.md).

## 4. Prompt Kayıt Şablonu (Çalıştırma Sonrası Doldurulur)

| Alan | Değer |
|---|---|
| Prompt ID | P-0XX |
| Tarih | |
| Amaç | |
| Araç / model / sürüm | |
| Prompt metni | (ilgili belgeye bağlantı) |
| Parametreler | |
| Çıktı özeti / dosya | |
| Değerlendirme (marka uyumu, doğruluk, özgünlük) | |
| Revizyon | |
| Seçildi mi? | |
| AI kullanım kaydı bağlantısı | |

## 5. Prompt İyileştirme Kontrol Listesi

- [ ] Marka bağlamı ve renkler eklendi mi?
- [ ] Güvenlik kısıtları eklendi mi?
- [ ] Prompt İngilizce mi?
- [ ] Rakip marka adı / gerçek kişi içermiyor mu?
- [ ] Format, uzunluk ve çıktı dili net mi?
- [ ] Çıktı gerçek verilerle doğrulandı mı?
- [ ] Çıktı AI kullanım kaydına işlendi mi?
