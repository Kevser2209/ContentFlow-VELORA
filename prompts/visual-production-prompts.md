# VELORA — Görsel Üretim Promptları

**Sürüm:** 1.0
**Statü (güncel, 14.12.2026):** İlk hazırlık belgesi, **planlama taslağı olarak korunmuştur.** Ürün ve koleksiyon görselleri kullanıcı tarafından (ChatGPT Image Generation, kullanıcı bildirimi) üretilmiştir; **gerçekte kullanılan promptlar kayıtlı değildir.** Aşağıdaki metinlerin üretimde kullanıldığı iddia edilmez. Üretilen sonuç ile plan farkları: [../brand-identity/design-revision-log.md](../brand-identity/design-revision-log.md). Dosyalar: [../reports/media-inventory.md](../reports/media-inventory.md).

> Bu belgedeki promptlar **üretime hazır taslaklardır.** Çalıştırıldıklarında sonuçlar [AI kullanım kaydına](../reports/ai-usage-log.md) ve [prompt kütüphanesine](prompt-library.md) işlenir. Üretim yapılana kadar durum "Hazırlandı — çalıştırılmadı"dır. *(Güncelleme 14.12.2026: görseller kullanıcı tarafından üretilmiştir; gerçekte kullanılan promptlar kayıtlı değildir. Bu belgedeki metinler ilk plan olarak korunur; bkz. Bölüm 11.)*
>
> **Dil kuralı:** Promptlar İngilizcedir. Görsellerde yer alacak müşteri odaklı metinler (slogan, altyazı vb.) Türkçedir ve **tasarım aracında sonradan eklenir.**

## 1. Hedef Araç

Kullanıcı bildirimi: **ChatGPT Image Generation** (doğrulanmadı; kullanım koşulları kontrol edilmedi ⏳). Aşağıdakiler kayda geçirilmelidir: araç adı/sürümü, lisans ve kullanım koşulları, desteklenen oranlar, negatif prompt desteği.

## 2. Ortak Stil Bloğu (Tüm Görsellere Eklenir)

```
STYLE BLOCK:
Quiet luxury, minimalist premium skincare editorial photography. Soft natural window light, gentle long shadows, generous negative space, calm and serene mood, matte textures. Color palette strictly limited to: warm ivory #F5F0E8 (dominant background), sand #D8C8B5 (secondary surfaces), sage #8C9680 (accent), olive #454D3D and charcoal #252823 (deep tones and shadows). Surfaces: matte limestone, linen, matte ceramic. Clean, uncluttered composition with one clear focal point. Premium, international, warm (not clinical).
```

## 3. Ortak Negatif Blok (Tüm Görsellere Eklenir)

```
NEGATIVE BLOCK:
amber glass, apothecary style bottles, brown glass, clinical laboratory look, pharmacy look, glossy plastic, metallic foil, chrome, gradients, neon or saturated colors, harsh flash, clutter, busy background, grapes, vines, vineyard, botanical illustrations, human face, recognizable person, celebrity, hands applying product on skin, before-and-after, retouched skin, existing brand logos, readable text, fake labels, watermarks, distorted text, extra objects, warped bottles
```

## 4. Ambalaj Tanımı (Ortak Referans)

| Ürün | Prompt tanımı |
|---|---|
| Dew Essence | `compact dropper bottle, frosted matte warm-ivory glass body, matte sage (#8C9680) cap and thin sage band, no readable text` |
| Soft Ritual | `wide low jar, frosted matte warm-ivory body, matte sand (#D8C8B5) lid and thin sand band, no readable text` |
| Pure Balance | `tall slim pump bottle, frosted matte warm-ivory body, matte olive (#454D3D) pump and thin olive band, no readable text` |
| Daily Veil | `slim squeezable tube standing on its cap, matte ivory body, charcoal (#252823) cap and thin charcoal band, no readable text` |

Kanonik tanım: [../brand-identity/visual-guidelines.md](../brand-identity/visual-guidelines.md) Bölüm 5.

---

## 5. P-005 — Özgün VELORA Logosu (Keşif)

> **Önemli:** Yapay zekâ görsel araçları metni sıklıkla hatalı üretir. Çıktılar **yalnızca yön keşfi içindir.** Nihai logo, vektörel tasarım aracında elle çizilmeli/düzenlenmeli ve "VELORA" yazımı doğrulanmalıdır. Nihai logo yayından önce özgünlük açısından incelenmelidir.

### Tasarım Brief'i
| Alan | Karar |
|---|---|
| Ana işaret | Kelime işareti: VELORA |
| Karakter | İnce, yüksek kontrastlı serif; büyük harf; geniş harf aralığı |
| Ayırt edici detay | Harflerin altından ve biraz ötesinden geçen çok ince yatay çizgi ("perde"/veil çağrışımı) |
| Opsiyonel monogram | Farklı uzunlukta iki ince çizgiden oluşan soyut "V" |
| Renkler | Charcoal / Olive logo; Ivory zemin |
| Yasak | Efekt, gölge, gradyan, 3B; bilinen markalara benzer harf çözümleri |

### P-005a — Kelime İşareti Keşfi
```
Minimalist luxury skincare brand wordmark logo concept, the word "VELORA" in elegant thin high-contrast serif capitals with wide letter spacing, a single extremely fine horizontal hairline passing beneath the letters and extending slightly beyond them like a veil, charcoal #252823 on warm ivory #F5F0E8 background, flat vector style, centered, generous empty space, no effects, no shadows, no gradients, no icons, crisp clean edges
```
**Negatif:** `3D, bevel, shadow, gradient, texture, ornate flourishes, script font, sans-serif bold, icon, leaf, grape, vine, drop symbol, existing brand logos, extra words, misspelled letters`
**Oran:** 3:2 · **Üretilecek varyasyon:** 4

### P-005b — Monogram Keşfi
```
Minimalist abstract monogram logo concept for a quiet luxury skincare brand, a letter "V" formed by two thin lines of slightly different lengths meeting at a point, asymmetrical and calm, olive #454D3D thin strokes on warm ivory #F5F0E8 background, flat vector style, perfectly centered, large empty space, no effects, no gradients, no text
```
**Negatif:** `3D, shadow, gradient, ornate, symmetrical heavy shape, leaf, drop, flower, existing brand logos, text, letters other than V`
**Oran:** 1:1 · **Üretilecek varyasyon:** 4

### P-005c — Birleşik Kullanım (Lockup) Yönü
```
Brand lockup concept presented on a warm ivory #F5F0E8 flat background: a small abstract thin-line V monogram centered above a wide-spaced thin serif wordmark, both in charcoal #252823, extremely minimal, flat vector presentation board, no mockups, no effects
```
**Negatif:** `mockup, shadow, gradient, 3D, ornate, tagline text, extra words, existing brand logos`
**Oran:** 3:2

**Seçim ölçütleri:** Özgünlük · Okunabilirlik (küçük boyutta) · Marka kişiliği uyumu · Harf hatası yok · Tek renkte çalışması.

---

## 6. P-006 — Dört Ürünlü Ambalaj Sistemi

> Ambalaj üzerinde **okunabilir metin istenmez.** Marka adı ve ürün adı sonradan tasarım aracında eklenir. SPF, içerik veya klinik ifade hiçbir aşamada yer almaz.

### P-006a — Koleksiyon (Dört Ürün Birlikte)
```
[STYLE BLOCK] Studio product lineup of four fictional skincare packaging concepts arranged in a calm row on a matte limestone surface, in a consistent packaging system with frosted matte warm-ivory bodies and thin colored bands: a compact dropper bottle with sage cap, a wide low jar with sand lid, a tall slim pump bottle with olive pump, and a slim squeezable tube standing on a charcoal cap. Even spacing, varied heights, soft side window light, subtle long shadows, no readable text on any package, front-facing eye-level view, 4:5
```
**Negatif:** `[NEGATIVE BLOCK]`

### P-006b — Dew Essence
```
[STYLE BLOCK] Single product still life of a compact dropper bottle with a frosted matte warm-ivory glass body, matte sage #8C9680 cap and a thin sage band, no readable text, standing on matte limestone, soft side light, ivory background, close three-quarter view, 4:5
```

### P-006c — Soft Ritual
```
[STYLE BLOCK] Single product still life of a wide low jar with a frosted matte warm-ivory body, matte sand #D8C8B5 lid and a thin sand band, no readable text, resting on a folded linen cloth on matte limestone, soft side light, 4:5
```

### P-006d — Pure Balance
```
[STYLE BLOCK] Single product still life of a tall slim pump bottle with a frosted matte warm-ivory body, matte olive #454D3D pump head and a thin olive band, no readable text, standing on matte limestone next to a small matte ceramic dish, soft side light, 4:5
```

### P-006e — Daily Veil
```
[STYLE BLOCK] Single product still life of a slim squeezable tube standing upright on its cap, matte ivory body, charcoal #252823 cap and a thin charcoal band, no readable text, no technical markings, on matte limestone, soft window light, 4:5
```

**Tutarlılık kontrolü:** Dört ürün aynı ışık, yüzey, malzeme ve oranda mı? Renk bandı doğru ürüne ait mi? Okunabilir metin üretilmemiş mi?

---

## 7. P-007 — Kampanya Görseli 1: Koleksiyon Sahnesi

**Kullanım:** Gönderi 1 ([01-brand-launch.md](../content/social-media/01-brand-launch.md)) · **Oran:** 4:5 · **Hedef persona:** Selin

```
[STYLE BLOCK] Hero campaign image of four fictional skincare packaging concepts (a compact dropper bottle with sage cap, a wide low jar with sand lid, a tall slim pump bottle with olive pump, a slim tube on a charcoal cap) with frosted matte warm-ivory bodies, placed on a pale matte limestone slab near a window, morning light entering from the left casting soft long shadows, large empty ivory wall space in the upper half for later typography, no readable text on packages, calm serene composition, 4:5
```
**Negatif:** `[NEGATIVE BLOCK]`
**Not:** Slogan sonradan eklenir: "Güzellik, sadelikte saklı."

## 8. P-008 — Kampanya Görseli 2: Dew Essence Yakın Çekim

**Kullanım:** Gönderi 2 ([02-dew-essence.md](../content/social-media/02-dew-essence.md)) · **Oran:** 4:5 · **Hedef persona:** Deniz

```
[STYLE BLOCK] Macro-style close-up product still life of a compact dropper bottle with frosted matte warm-ivory glass and a matte sage #8C9680 cap, a single soft light reflection on the cap, shallow depth of field, standing on matte limestone with a faint linen texture behind, side window light creating a gentle gradient of shadow on the wall, minimal, no readable text, 4:5
```
**Negatif:** `[NEGATIVE BLOCK], liquid splashes, product on skin, glossy droplets dripping everywhere`
**Not:** Üründe sonuç/etki gösterimi yapılmaz.

## 9. P-009 — Kampanya Görseli 3: Ritüel Köşesi

**Kullanım:** Gönderi 3 ([03-daily-ritual.md](../content/social-media/03-daily-ritual.md)), blog kapağı, Pinterest · **Oranlar:** 4:5 ve 2:3 (iki ayrı üretim veya kırpım) · **Hedef persona:** Elif, Selin

```
[STYLE BLOCK] Quiet morning ritual corner at a window: a matte limestone ledge with a folded linen towel, a small matte ceramic dish, and two softly out-of-focus fictional skincare packaging concepts (a wide low jar with sand lid and a dropper bottle with sage cap) in the background, sheer curtain gently diffusing sunlight, soft shadows on a pale plaster wall, serene and uncluttered, no people, no screens, no readable text, 4:5 (also generate 2:3 vertical)
```
**Negatif:** `[NEGATIVE BLOCK], phone, laptop, TV`

---

## 10. Üretim Sonrası Kontrol Listesi

- [ ] Palet uyumu (renkler elle kontrol edildi)
- [ ] Ambalaj formları ve vurgu renkleri doğru
- [ ] Okunabilir/sahte metin yok
- [ ] Kehribar cam, eczane görünümü, bağ/üzüm ögesi yok
- [ ] Tanınabilir yüz/kişi yok
- [ ] Anatomik veya geometrik bozulma yok
- [ ] Mevcut marka benzerliği incelemesi yapıldı
- [ ] Alt metin gerçek görsele göre güncellendi
- [ ] Araç, sürüm, tarih, seed/parametre ve lisans notu AI kullanım kaydına işlendi
- [ ] Kurgusal marka ve yapay zekâ bildirimi eklendi

## 11. Üretim Durumu (14.12.2026)

| Prompt | Plan | Gerçek durum |
|---|---|---|
| P-005 Logo keşfi | Kelime işareti + soyut V | Ayrı keşif kaydı yok; logo yapraklı V + yay + VELORA + SKINCARE olarak ürün görsellerinin içinde ve bağımsız 2 PNG olarak (`assets/logo/`) mevcut; vektör dosya yok |
| P-006b Dew Essence | Sage kapak, okunabilir metin yok | `dew-essence.png`; zeytin yeşili kapak; etiket görselin içinde |
| P-006c Soft Ritual | Sand kapak | `soft-ritual.png`; zeytin yeşili kapak |
| P-006d Pure Balance | Olive pompa | `pure-balance.png`; zeytin yeşili pompa |
| P-006e Daily Veil | Charcoal kapak | `daily-veil.png`; zeytin yeşili kapak |
| P-006a / P-007 Koleksiyon | 4:5 koleksiyon sahnesi, metin sonradan | `Velora Sade Güzellik Koleksiyonu.png` (1199×1312); logo ve slogan görselin içinde |
| P-008 Dew Essence yakın çekim | Makro yakın çekim | Ürün sahnesi (`dew-essence.png`); makro değil |
| P-009 Ritüel köşesi | Pencere, keten, seramik tabak | **Üretilmedi** |

## 12. Kayıt Şablonu (Kullanıcı Bildirimiyle Kısmen Dolu)

| Alan | Değer |
|---|---|
| Prompt ID | |
| Araç / sürüm | Kullanıcı bildirimi: ChatGPT Image Generation (sürüm bilinmiyor) |
| Tarih | Dosya tarihleri: 13.12.2026 23:38 (4 ürün), 14.12.2026 00:52 (koleksiyon) |
| Parametreler (oran, seed, stil) | |
| Üretilen dosya | |
| İnsan seçimi / gerekçe | |
| Düzenleme (kırpma, metin ekleme) | |
| Kontrol sonuçları | |
