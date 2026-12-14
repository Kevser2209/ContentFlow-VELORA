# VELORA Creative Studio

Eğitim amaçlı kurgusal marka **VELORA** için editoryal bir içerik stüdyosu. Tasarım yönü yalnızca **Editorial Luxury**'dir: asimetrik 12 sütunlu yerleşim, iri serif başlıklar, ince çizgiler, numaralı bölümler, sakin hareket.

> **Durum (14.12.2026):** `npx tsc --noEmit` ve `npm run build` **başarılı** çalıştı. Üretim derlemesi `vite preview` ile sunuldu; 11 medya dosyası erişilebilir. Yerleşik tarayıcıda 13 sayfa 390 px ve 1440 px'te yatay taşma yönünden, galeri görselleri/videoları yüklenme yönünden kontrol edildi. **Otomatik test paketi yoktur; gerçek cihaz, Safari/Firefox ve ekran okuyucu testi yapılmamıştır.**

## Gereksinimler

- Node.js 20.11.1 veya üzeri (bu sürümle uyumlu paket sürümleri seçilmiştir)
- npm 10

## Komutlar

```bash
cd frontend
npm install          # bağımlılıkları kurar
npm run dev          # http://localhost:5173
npm run typecheck    # TypeScript denetimi
npm run build        # tsc --noEmit && vite build  → dist/
npm run preview      # derlenmiş sürümü http://localhost:4173 adresinde açar
```

## Teknoloji

React 18 · Vite 6 · TypeScript 5.6 · Tailwind CSS 3.4 · React Router 6 · Framer Motion 11 · Lucide React. Arka uç yok; ücretli yapay zekâ servisi yok; otomatik yayın yok.

## Sayfalar

| Yol | Modül |
|---|---|
| `/` | Ana Sayfa (kapak) |
| `/marka-kimligi` | Marka Kimliği (hikâye, palet, tipografi, ses, görsel yönergeler) |
| `/urun-koleksiyonu` | Ürün Koleksiyonu |
| `/marka-stratejisi` | Marka Stratejisi |
| `/icerik-atolyesi` · `/icerik-atolyesi/:slug` | İçerik Atölyesi (blog + 5 sosyal medya içeriği) |
| `/yayin-takvimi` | Yayın Takvimi |
| `/kampanya-galerisi` | Kampanya Galerisi (nihai film, seslendirme, 4 klip, 5 görsel, envanter) |
| `/prompt-laboratuvari` | Prompt Laboratuvarı |
| `/kalite-ve-etik` | Kalite ve Etik (kontrol listesi, Marka Uyum İndeksi, yerel veri yedeği) |
| `/proje-hikayesi` | Proje Hikâyesi |

> Üretim ortamında bir statik sunucu kullanılacaksa tüm yolların `index.html`'e yönlendirilmesi (SPA fallback) gerekir. `npm run dev` ve `npm run preview` bunu kendiliğinden yapar.

## Yerel veri (LocalStorage)

| Anahtar | İçerik |
|---|---|
| `velora.calendar.status` | Takvim durum işaretleri (yalnızca varsayılandan farklı olanlar) |
| `velora.checklist` | Sorumlu yapay zekâ kontrol listesi işaretleri |
| `velora.scores` | Marka Uyum İndeksi puanları, notları, kırmızı çizgi işaretleri |
| `velora.promptlab` | Kullanıcının yazdığı prompt sürümleri |

- Okurken JSON ayrıştırma ve doğrulama yapılır; bozuk veya beklenmeyen kayıtlar yok sayılır.
- Varsayılanlar yalnızca kullanıcı değişiklik yaptığında yazılır.
- `Kalite ve Etik` sayfasındaki “Yerel veriler” bölümünden yedek indirilebilir, içe aktarılabilir ve tüm veri silinebilir.
- Depolama kullanılamıyorsa (gizli mod vb.) uygulama çalışmaya devam eder; değişiklikler kalıcı olmaz.

## Marka Uyum İndeksi

- Dokuz kriter, ağırlıkları: Görsel kimlik uyumu 15 · Marka sesi 15 · Hedef kitle uyumu 10 · İçerik kalitesi 10 · Yaratıcılık ve özgünlük 10 · Kampanya tutarlılığı 10 · Etik ve telif 15 · Bilgi doğruluğu 10 · Erişilebilirlik 5 (toplam 100).
- Her kriter bir insan tarafından 0–4 puanlanır. **Toplam = Σ (puan / 4 × ağırlık).** Tüm kriterler puanlanmadan toplam gösterilmez.
- Etik ve telif ya da Bilgi doğruluğu puanı ≤ 1 olursa veya bir “kırmızı çizgi” elle işaretlenirse, toplamdan bağımsız olarak “İnceleme gerektiriyor” bayrağı gösterilir.
- Hedefler: blog yazısı, 5 sosyal medya içeriği, görseller, videolar, seslendirme ve tüm proje. Medya yalnızca tamamı incelendikten sonra puanlanmalıdır.
- Bu indeks bir yapay zekâ tahmini değil, insan rubriğidir; yayın onayı veya kalite eşiği belirlemez.
- Sonuçlar JSON olarak dışa aktarılabilir.

## Medya ekleme

`public/media/` altında 13 gerçek dosya vardır (5 görsel, 5 video, 1 ses, 2 logo; `assets/` altındaki orijinallerin baytça aynı kopyaları). Galeri bunları `src/data/media-manifest.json` üzerinden gösterir: öne çıkan nihai film, ses oynatıcı, 4 klip, 5 görsel (lightbox), gerçek dosya envanteri ve açık kalemler. Görseller `width/height` ile gerçek en-boy oranında gösterilir; kırpılmaz. Yeni dosya eklemek için:

1. Dosyayı `assets/` altındaki ilgili klasöre koyun; erişilebilir kopyayı `public/media/images/`, `public/media/video/` veya `public/media/audio/` altına kopyalayın.
2. `src/data/media-manifest.json` içine yeni kayıt ekleyin; `sizeBytes`, `format`, `width`, `height`, `durationSec` değerlerini gerçek dosyadan okuyun.
3. `alt` metnini gerçek görsele bakarak yazın; video/ses için içeriği izleyip dinleyin ve `checked` alanına doğrulamanın kapsamını dürüstçe yazın.
4. `tool` alanına kullanılan aracı yazın (kullanıcı bildirimi ise öyle belirtin); `reports/ai-usage-log.md` dosyasına kayıt ekleyin.

Üretim araçları kullanıcı bildirimidir; dosya meta verileriyle doğrulanmamıştır. Videolarda yalnızca ilk kare incelenmiş, ses dinlenmemiştir.

Stok fotoğraf, harici görsel bağlantısı veya yer tutucu görsel kullanılmaz.

## Yazı tipleri

Cormorant Garamond ve Manrope **paketlenmemiştir** (lisans doğrulaması tamamlanmadı). Tailwind yapılandırması, bu adlar sistemde yoksa Georgia / sistem sans-serif yedeklerine düşer. Lisansı doğruladıktan sonra:

```bash
npm install @fontsource/cormorant-garamond @fontsource/manrope
```

ve `src/fonts.ts` içindeki import satırlarının yorumunu kaldırın. Türkçe karakterleri (ç, ğ, ı, İ, ö, ş, ü) ekranda gözle test edin. Not: marka belgesi gövde fontu adayları olarak Jost ve Inter'i listeler; Manrope arayüz için önerilen yöndür, karar proje sahibindedir.

## Erişilebilirlik ve hareket

- “İçeriğe geç” bağlantısı, görünür odak halkası, klavye ile tam gezinme.
- Tam ekran menü ve görsel büyütme penceresi: `Esc` ile kapanır, odak içeride tutulur, kapanınca geri döner.
- Hareketi azaltma tercihi (`prefers-reduced-motion`) hem Framer Motion (`MotionConfig reducedMotion="user"`) hem CSS düzeyinde dikkate alınır.
- Renk kontrastı kuralları: Sage yalnızca çizgi/dekor için veya koyu zeminde; Sand/Sage zeminlerde metin Charcoal. Oranlar Marka Kimliği sayfasında canlı hesaplanır (bağımsız araçla doğrulama bekliyor).
- Ekran okuyucu ve çok aygıtlı gerçek test yapılmamıştır. Medya oynatıcılar yerel `controls` kullanır; videolar için altyazı dosyası yoktur.

## Tasarım kararları (belirtilmesi gerekenler)

- Yatay masaüstü gezinme **1280 px (`xl`) ve üzerinde** gösterilir; 9 menü öğesi daha dar ekranlarda sığmadığı için bunun altında tam ekran editoryal menü kullanılır.
- “İçeriğe geç” bağlantısı düz hash bağlantısıdır; sayfa değişiminde odak `main` alanına taşınır.

## Bilinen sınırlar

- Otomatik test paketi yok; tarayıcı kontrolü yalnızca yerleşik tarayıcıda yapıldı.
- Yazı tipleri paketlenmedi.
- Vektör logo, blog kapağı, Pinterest 2:3 görseli, ritüel köşesi görseli, Daily Veil videosu ve Gün 7 slaytları yok (galeri bunları açıkça listeler).
- Videolar yalnızca ilk karelerinden, ses dosyası yalnızca meta verisinden incelendi.
- Üretim ve ses bilgileri kullanıcı bildirimidir.
- Üretilmiş içerik yayımlanmamıştır.
- Rakip gözlemleri kullanıcıya göre ChatGPT tarafından 14.12.2026'da resmî kaynaklarda iddia düzeyinde incelendi (marka beyanı); yerel asistan sayfaları doğrudan ziyaret etmedi. Tam görsel, ton, sosyal medya ve tüketici araştırması yapılmadı.

İçerik eşlemesi için bkz. [CONTENT_MAPPING.md](CONTENT_MAPPING.md).
