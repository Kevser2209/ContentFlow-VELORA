# VELORA — Medya Envanteri

**Tarih:** 14.12.2026
**Yöntem:** Dosya yolları, boyutlar (`ls -l`), formatlar (`file`) ve çözünürlük/süre değerleri (macOS Spotlight meta verisi) gerçek dosyalardan okunmuştur. Görseller açılıp incelenmiş; videoların yalnızca ilk karelerine (küçük resim) bakılmıştır. Ses dosyası dinlenmemiştir.

> Dosyalar `assets/` altında kaynak olarak durur; web arayüzü için **aynı dosyaların kopyaları** `frontend/public/media/` altındadır (bayt düzeyinde karşılaştırılarak doğrulanmıştır). Hiçbir dosya silinmemiş, yeniden adlandırılmamış, yeniden üretilmemiş veya değiştirilmemiştir.

## 1. Görseller

| # | Dosya (`assets/images/`) | Arayüz kopyası (`frontend/public/media/images/`) | Boyut | Format | Çözünürlük | Oran | İçerik |
|---|---|---|---|---|---|---|---|
| 1 | `dew-essence.png` | `dew-essence.png` | 2.046.318 B (~1,95 MB) | PNG (RGB, 8 bit) | 1086×1448 | 3:4 | Dew Essence damlalıklı şişe |
| 2 | `soft-ritual.png` | `soft-ritual.png` | 2.085.706 B (~1,99 MB) | PNG | 1086×1448 | 3:4 | Soft Ritual kavanoz |
| 3 | `pure-balance.png` | `pure-balance.png` | 2.107.827 B (~2,01 MB) | PNG | 1086×1448 | 3:4 | Pure Balance pompalı şişe |
| 4 | `daily-veil.png` | `daily-veil.png` | 2.079.066 B (~1,98 MB) | PNG | 1086×1448 | 3:4 | Daily Veil tüp |
| 5 | `Velora Sade Güzellik Koleksiyonu.png` | `velora-collection-campaign.png` *(kopya, güvenli ad)* | 2.235.513 B (~2,13 MB) | PNG | 1199×1312 | ~1:1,09 | Dört ürün + logo + slogan, koleksiyon kampanyası |

### 1.1 Logo dosyaları (`assets/logo/`)

Bu dosyalar 14.12.2026'da kullanıcı tarafından eklenmiştir (oturum sırasında fark edildi); arayüz kopyaları `frontend/public/media/logo/` altındadır (`cmp` ile baytça aynı).

| # | Dosya | Boyut | Format | Çözünürlük | Alfa kanalı (betikle ölçüldü) | İçerik |
|---|---|---|---|---|---|---|
| 1 | `velora-logo-brand.png` | 1.943.286 B (~1,85 MB) | PNG, RGBA | 1536×1024 (3:2) | 205–251; tam saydam piksel yok | Açık krem, yaprak gölgeli zeminde yapraklı V, daire yayı, VELORA, SKINCARE |
| 2 | `velora-logo-transparent.png` | 1.225.279 B (~1,17 MB) | PNG, RGBA | 1536×1024 (3:2) | 0–254; piksellerin ~%83,6'sı tam saydam | Aynı logo, şeffaf zeminde, zeytin yeşili |

Logoyu üreten araç **bildirilmemiştir.** Vektör (SVG) kaynak, koruma alanı, minimum boyut ve tek renkli/ters varyantlar yoktur. Tescil ve özgünlük incelemesi yapılmamıştır.

## 2. Videolar

| # | Dosya (`assets/video/`) | Boyut | Format | Çözünürlük | Süre | Not |
|---|---|---|---|---|---|---|
| 1 | `01_Dew_Essence.mp4` | 2.515.130 B (~2,40 MB) | MP4, H.264 + AAC | 816×1104 | 5,042 sn | Dew Essence klibi |
| 2 | `02_Soft_Ritual.mp4` | 3.147.653 B (~3,00 MB) | MP4, H.264 + AAC | 816×1104 | 5,042 sn | Soft Ritual klibi |
| 3 | `03_Pure_Balance.mp4` | 2.680.239 B (~2,56 MB) | MP4, H.264 + AAC | 816×1104 | 5,042 sn | Pure Balance klibi |
| 4 | `04_VELORA_Collection.mp4` | 3.347.243 B (~3,19 MB) | MP4, H.264 + AAC | 912×992 | 5,042 sn | Koleksiyon klibi |
| 5 | `VELORA_Promotional_Video.mp4` | 5.036.701 B (~4,80 MB) | MP4, H.264 + AAC | 720×976 | 20,199 sn | Nihai reklam filmi. **Resmî 15–20 sn aralığının üst sınırını yaklaşık 0,2 sn aşar** |

Notlar:

- Hiçbir videoda Daily Veil'e ayrılmış klip yoktur ve **yeni Daily Veil videosu üretilmemiştir.**
- Tanıtım filminin süresi, dört klibin toplamına (4 × 5,042 = 20,168 sn) yakındır; filmin yalnızca bu dört klibin montajı olduğu **doğrulanmamıştır.**
- Oranlar yaklaşık 3:4'tür (9:16 değil). Reels için ayrıca yeniden dışa aktarım gerekebilir.
- İlk kareler incelenmiştir; tüm kareler izlenmemiştir. Tanıtım filminde altyazı, kurgusal marka notu veya seslendirmenin gömülü olup olmadığı **doğrulanmamıştır.**

## 3. Ses

| # | Dosya (`assets/audio/`) | Boyut | Format | Süre | Not |
|---|---|---|---|---|---|
| 1 | `velora-voiceover-tr.mp3` | 227.413 B (~222 KB) | MP3 (MPEG-1 Layer III), 128 kbps, 44,1 kHz, mono | 14,211 sn | Türkçe yapay zekâ seslendirmesi; dosya **dinlenmemiştir** |

Gösterilen metin, planlanan seslendirme metnidir ([prompts/voiceover-prompt.md](../prompts/voiceover-prompt.md)); kayıtta gerçekten okunan metin doğrulanmamıştır.

## 4. Kullanıcı Tarafından Bildirilen Üretim Bilgileri

Aşağıdakiler **kullanıcı beyanıdır;** dosya meta verileriyle doğrulanmamıştır. Ayrıntı ve karar kayıtları: [ai-usage-log.md](ai-usage-log.md).

| Çıktı | Bildirilen araç / ayar |
|---|---|
| Görseller | ChatGPT Image Generation |
| Video üretim platformu | Higgsfield AI |
| Video modeli | Grok Imagine 1.5 Lite |
| Seslendirme | ElevenLabs v4 (Higgsfield üzerinden) |
| Ses profili | Liza |
| Stability | %50 |
| Similarity | %75 |
| Ses formatı | MP3 |
| Video montajı | CapCut Online |

Dosya meta verisi gözlemi (doğrulama değildir): MP3 dosyasının etiketinde yazılım adı olarak `Lavf63.1.102` görünür (FFmpeg kütüphanesinin bir sürümü); bu, dosyanın bir FFmpeg tabanlı işlemden geçmiş olabileceğini düşündürür, ancak kullanılan aracı kanıtlamaz.

## 5. Dosyası Olmayan Kalemler

| Kalem | Durum |
|---|---|
| Vektör (SVG) logo, koruma alanı, tek renkli/ters varyantlar | **Yok** (yalnızca 2 raster PNG var; bkz. Bölüm 1.1) |
| Blog kapak görseli | **Hazırlanmadı** |
| Pinterest 2:3 pin görseli | **Hazırlanmadı** |
| Ritüel köşesi görseli (ilk plandaki 3. kampanya görseli) | **Üretilmedi** |
| Daily Veil videosu | **Üretilmedi** (yeni üretim istenmedi) |
| Gün 7 tipografik slaytları | **Tasarlanmadı** |
| Gerçek üretim promptları | **Projede kayıtlı değil** |
| Müzik / ses tasarımı kaydı | Kayıt yok; filmde müzik olup olmadığı bilinmiyor |
