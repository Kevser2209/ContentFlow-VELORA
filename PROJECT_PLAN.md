# VELORA — Proje Planı ve Görev Takibi

**Durum tarihi:** 14 Aralık 2026 (ilk sürüm 13 Aralık 2026)
**Mevcut durum:** Faz 0–4 yazılı çalışmaları tamamlandı. Faz 5 medyası kullanıcı tarafından üretildi (5 görsel, 4 klip, 1 nihai film, 1 seslendirme) ve ön yüze entegre edildi. Ön yüz derlendi (tip denetimi ve build başarılı). Final raporu yazıldı. **Hiçbir içerik yayımlanmadı;** insan incelemesi ve araç lisans kontrolleri bekliyor. Resmî gereksinim durumu: [reports/compliance-audit.md](reports/compliance-audit.md).

> Bu belge yalnızca **gerçekten tamamlanmış** görevleri `[x]` olarak işaretler. Taslak, kısmi veya yalnızca planlanmış çalışmalar tamamlanmış sayılmaz. Prompt hazırlığı, medya üretimi **değildir.**

## 1. Proje Hedefi

Kurgusal premium cilt bakımı markası VELORA için marka araştırması, görsel kimlik, hedef kitle stratejisi, içerik planlama, metin yazımı, yapay zekâ görselleri, tanıtım videosu, seslendirme, prompt mühendisliği ve sorumlu yapay zekâ dokümantasyonunu kapsayan profesyonel bir içerik üretim sistemi kurmak.

## 2. Kısıtlar

- Proje kurgusal ve eğitseldir; ürünler yalnızca konsepttir ve satışta değildir.
- Klinik sonuç, sertifika, formülasyon, SPF değeri, müşteri yorumu ve tıbbi iddia uydurulmaz.
- Rakip markaların görsel kimliği kopyalanmaz.
- Araştırma bulgusu, istatistik, fiyat ve kaynak URL'si uydurulmaz.
- Üretilmemiş medya "üretildi" olarak sunulmaz; yer tutucu medya dosyası oluşturulmaz.
- **VELORA Creative Studio** ön yüzü onaylandı (Editorial Luxury). Kaynak dosyalar `frontend/` içinde yazıldı; tip denetimi ve build 14.12.2026'da başarılı çalıştı. Yayına alma yapılmaz.
- Git commit/push ve GitHub yüklemesi yapılmaz; sunum dosyası bu aşamada oluşturulmaz.
- Üretilmiş içerik **yayımlanmış** olarak sunulmaz.
- Dil: belgeler ve müşteri içeriği Türkçe; promptlar İngilizce.

## 3. Faz Yol Haritası

| Faz | Başlık | Çıktılar | Durum |
|---|---|---|---|
| 0 | Temel kurulum | Klasör yapısı, 12 başlangıç belgesi | ✅ Tamamlandı |
| 1 | Rakip araştırması | Kaynak kaydı, rakip analizi, fırsat hipotezleri | 🟡 Yazılı çıktılar tamam; kaynaklar ChatGPT tarafından iddia düzeyinde incelendi (14.12.2026, kullanıcı bildirimi); yerel asistan doğrudan incelemedi |
| 2 | Marka stratejisi ve ses | Ses tonu, içerik sütunları, kanal, SWOT, görsel yönergeler | ✅ Yazılı çıktılar tamam |
| 3 | İçerik üretimi (yazılı) | Takvim, blog yazısı, 5 sosyal medya içeriği (Gün 1, 2, 3, 6, 7) | ✅ Taslaklar tamam; insan incelemesi bekliyor |
| 4 | Üretim hazırlığı | Logo/ambalaj/görsel/video/ses promptları ve brief | ✅ Hazırlık tamam (planlama taslakları olarak korunur) |
| 5 | Medya üretimi | 5 görsel, 4 klip, nihai film, seslendirme | 🟠 Üretildi (kullanıcı tarafından; araçlar kullanıcı bildirimi). Vektör logo, blog kapağı, Pinterest 2:3, ritüel köşesi görseli, Daily Veil videosu ve gerçek promptlar yok |
| 6 | Kalite ve etik | Etik/telif incelemesi, prompt çalıştırma kayıtları | 🟠 Kısmi: asistan gözlemleri kayıtlı; araç lisansları, dinleme/izleme ve insan incelemesi bekliyor (tescil ve tersine arama isteğe bağlıdır, yapılmadı) |
| 7 | Teslim | Final raporu, sunum | 🟠 Final raporu yazıldı ([reports/final-project-report.md](reports/final-project-report.md)); sunum **hazırlanmadı**; yayın yapılmadı |
| F | VELORA Creative Studio (ön yüz) | Tasarım spesifikasyonu, özellik planı, uygulama | ✅ Yazıldı, `tsc --noEmit` ve `npm run build` başarılı, medya entegre. 🟠 Otomatik test yok; gerçek cihaz/erişilebilirlik testi yapılmadı |

## 4. Proje Takip Kontrol Listesi

### 4.1 Ana Teslimatlar

**Araştırma ve strateji**
- [ ] **Marka araştırması** — Başlangıç marka özeti ve ChatGPT ile resmî kaynaklarda incelenmiş rakip gözlemleri var; bağımsız doğrulanmış araştırma ve hedef kitle araştırması yok. *(🟠 Kısmi)*
- [ ] **Rakip analizi** — Resmî kaynak gözlemlerine dayalı yazılı analiz hazır; 16 iddiadan 13'ü doğrulandı, 1'i düzeltmeyle doğrulandı, 1'i kısmen desteklendi, 1'i doğrulanamadı (ChatGPT, kullanıcı bildirimi; yerel asistan doğrudan incelemedi). Görsel/ton/sosyal medya incelemesi bekliyor. *(🟠 Kısmi)*
- [x] **İçerik sütunları** — [content-pillars.md](strategy/content-pillars.md) yazıldı (paylar önerilen planlama değeridir).
- [x] **Marka ses tonu rehberi** — [brand-voice-guide.md](strategy/brand-voice-guide.md) yazıldı; tek sayfalık sürüm: [brand-voice-one-pager.md](strategy/brand-voice-one-pager.md) (onay bekliyor).
- [x] **Marka strateji belgesi (1–2 sayfa) ve Why–Who–What–How** — [brand-strategy-summary.md](strategy/brand-strategy-summary.md); mevcut belgelerden derlenmiş taslak, onay bekliyor.
- [x] **Kanal stratejisi** — [channel-strategy.md](strategy/channel-strategy.md) yazıldı (varsayım temelli).
- [x] **SWOT analizi** — [swot-analysis.md](strategy/swot-analysis.md) yazıldı.
- [x] **Kampanya yaratıcı brief'i** — [campaign-creative-brief.md](strategy/campaign-creative-brief.md) yazıldı.

**Marka kimliği**
- [x] **Marka kimliği (yazılı yönergeler)** — Renk paleti, görsel yönergeler, tipografi/logo/ambalaj yönü yazıldı.
- [x] **Logo (raster)** — `assets/logo/velora-logo-brand.png` ve `velora-logo-transparent.png` (1536×1024, RGBA) mevcut; yapraklı V, daire yayı, VELORA, SKINCARE. Önerilen nihai kimlik, kullanıcı onayı bekliyor ([design-revision-log.md](brand-identity/design-revision-log.md)). *Vektör dosya, koruma alanı ve varyantlar yok; logoyu üreten araç bildirilmedi; tescil/özgünlük ön incelemesi isteğe bağlıdır ve yapılmadı.* İlk karar ve P-005 tarihçe olarak korunur.
- [x] **Ürün ambalajı (görsel)** — Dört ürünün ambalajı yapay zekâ görsellerinde üretildi; kapak renkleri ilk karardan farklı (tasarım revizyonu, onay bekliyor). *Bağımsız ambalaj tasarım dosyası yok.*

**İçerik**
- [x] **7 günlük içerik takvimi** — MD ve CSV oluşturuldu (yayınlanmadı; yalnızca planlama).
- [x] **SEO blog yazısı** — [minimal-skincare-routine.md](content/blog/minimal-skincare-routine.md) taslağı yazıldı; gövde 739 kelime (betikle sayıldı). *İnsan incelemesi ve SEO aracı doğrulaması bekliyor.*
- [x] **RTF promptlarıyla sosyal medya içerikleri** — Gün 1, 2, 3 (Instagram), Gün 6 (Pinterest pini, [06](content/social-media/06-pinterest-sade-sabah.md)) ve Gün 7 (perde arkası, [07](content/social-media/07-perde-arkasi-yapay-zeka-sureci.md)) metinleri yazıldı. *Asistan tarafından oturumda yazıldı (ayrı araçta çalıştırılmadı); insan incelemesi bekliyor. Pin görseli (2:3) ve Gün 7 slaytları hazırlanmadı.*

**Medya (üretildi; yayımlanmadı) — envanter: [reports/media-inventory.md](reports/media-inventory.md)**
- [x] **Yapay zekâ kampanya görselleri** — 5 PNG (4 ürün + koleksiyon kampanyası). İlk plandaki 3. görsel (ritüel köşesi) **üretilmedi.** Araç: ChatGPT Image Generation *(kullanıcı bildirimi)*.
- [ ] **15–20 saniyelik tanıtım videosu** *(🟠 Kısmi: dosya var, süre 20,199 sn ile üst sınırı yaklaşık 0,2 sn aşıyor; karar proje sahibinde)* — `VELORA_Promotional_Video.mp4` (20,199 sn, 720×976) ve 4 klip (5,04 sn). Daily Veil için klip **yok** (bilinçli). Araçlar: Higgsfield AI, Grok Imagine 1.5 Lite, CapCut Online *(kullanıcı bildirimi)*. *Yalnızca ilk kareler ve meta veri incelendi.*
- [x] **Yapay zekâ ile Türkçe seslendirme** — `velora-voiceover-tr.mp3` (14,2 sn). Araç: ElevenLabs v4, Higgsfield üzerinden *(kullanıcı bildirimi)*. *Dinlenmedi; metin/telaffuz doğrulanmadı.*

**Kalite ve teslim**
- [ ] **Etik ve telif incelemesi** — Kontrol listesi hazır; yazılı içerikler için öz değerlendirme var; **medya ve insan incelemesi bekliyor.**
- [ ] **Prompt dokümantasyonu** — Planlanan promptlar ve kayıt defteri hazır; medya için **gerçekte kullanılan promptlar kayıtlı değil** (kullanıcıdan istenecek). *(🟠 Kısmi)*
- [x] **Final proje raporu** — [reports/final-project-report.md](reports/final-project-report.md) yazıldı (17 bölüm). İnsan incelemesi bekliyor.
- [ ] **Sunum hazırlığı** — Hazırlanmadı; resmî teslimat listesinde yer almaz (isteğe bağlı).

### 4.2 Faz 0 — Temel Kurulum
- [x] Çalışma dizini kullanıcı tarafından doğrulandı
- [x] Klasör yapısı kullanıcı tarafından oluşturuldu
- [x] 12 başlangıç belgesi oluşturuldu

### 4.3 Faz 1 — Rakip Araştırması
- [x] [source-register.md](research/source-register.md) oluşturuldu
- [x] [competitor-analysis.md](research/competitor-analysis.md) oluşturuldu
- [x] [market-opportunities.md](research/market-opportunities.md) oluşturuldu
- [x] S01–S08 kaynaklarının ChatGPT tarafından iddia düzeyinde incelenmesi (14.12.2026, kullanıcı bildirimi)
- [ ] S01–S08 kaynaklarının isteğe bağlı insan teyidi
- [ ] Resmî sosyal medya hesaplarının nitel incelenmesi
- [ ] Rakip görsel kimlik ve ton incelemesi
- [ ] Hipotezlerin 🧪 → 🟢/🔴 güncellenmesi

### 4.4 Faz 2 — Marka Stratejisi
- [x] brand-voice-guide.md · [x] content-pillars.md · [x] channel-strategy.md · [x] swot-analysis.md · [x] visual-guidelines.md
- [ ] Yazı tipi lisansı doğrulaması
- [ ] Renk kontrast (WCAG) testi

### 4.5 Faz 3 — Yazılı İçerik
- [x] 7 günlük takvim (MD + CSV)
- [x] SEO blog yazısı (taslak)
- [x] Gönderi 1, 2, 3 (taslak)
- [x] Gün 6 (Pinterest) ve Gün 7 (Perde Arkası) metinlerinin yazılması (görsel/slayt hazırlığı yok)
- [ ] İnsan incelemesi ve düzeltmeler

### 4.6 Faz 4 — Üretim Hazırlığı
- [x] visual-production-prompts.md (logo, ambalaj, 3 görsel)
- [x] video-production-prompt.md
- [x] voiceover-prompt.md
- [x] campaign-creative-brief.md
- [x] Araçlar kullanıcı tarafından seçildi (kullanıcı bildirimi; bkz. Faz 5)
- [ ] Araçların lisans/kullanım koşulu kontrolü
- [ ] Gerçek üretim promptlarının kayda geçirilmesi

### 4.7 Faz F — VELORA Creative Studio (Onaylı Ön Yüz Uzantısı)

**Onaylı tasarım yönü:** Yalnızca **Editorial Luxury** — asimetrik editoryal yerleşim, iri serif tipografi, cömert boşluk, ince çizgiler, yatay gezinme, ince hareket. Cinematic Experience, Creative Atelier, bento ızgara ve geleneksel SaaS panelleri ile **karıştırılmaz.** Mevcut palet korunur. Önerilen yazı tipleri: Cormorant Garamond ve Manrope (**lisans doğrulaması bekliyor**).

- [x] Tasarım spesifikasyonu yazıldı — [frontend-design-specification.md](strategy/frontend-design-specification.md)
- [x] Özellik planı yazıldı — [frontend-feature-plan.md](strategy/frontend-feature-plan.md)
- [x] Teknik yaklaşım onaylandı (React 18, Vite 6, TypeScript, Tailwind 3.4, React Router 6, Framer Motion 11, Lucide; JSON veri; LocalStorage)
- [x] Arayüz kaynak dosyaları yazıldı — `frontend/` (10 modül, JSON içerik verisi, [CONTENT_MAPPING.md](frontend/CONTENT_MAPPING.md)). *Dosya araçlarıyla yazıldı.*
- [x] `npm install` (kullanıcı), `npx tsc --noEmit` ve `npm run build` — 14.12.2026'da **başarılı** çalıştırıldı
- [x] Medya erişim kontrolü: 11 dosya `vite preview` ile HTTP 200/206 döndü, boyutlar manifestoyla aynı
- [x] Yerleşik tarayıcıda kısmi kontrol: 13 sayfa 390 px ve 1440 px'te yatay taşma yok; galeri görselleri yüklendi; 4/5 video ve ses oynatıldı; lightbox açılıp kapandı
- [ ] Tarayıcıda tam işlev testi (kopyalama, LocalStorage, puanlama, yedek içe/dışa aktarma) — yapılmadı; otomatik test paketi yok
- [ ] Yazı tipi lisans doğrulaması ve Türkçe karakter testi (yazı tipleri paketlenmedi; `src/fonts.ts` isteğe bağlı)
- [ ] Üç aygıtta test, klavye/ekran okuyucu testi ve bağımsız kontrast ölçümü
- [x] Gerçek medya dosyalarının `frontend/public/media/` altına eklenmesi ve manifestonun güncellenmesi
- [x] Gün 6 ve Gün 7 metinlerinin eklenmesi (görsel/slayt hazırlanmadı; arayüz bunu belirtir)

**Kapsam:** marka kimliği ve etkileşimli palet · ürün koleksiyonu · araştırma ve personalar · blog/sosyal içerik kütüphanesi · etkileşimli 7 günlük takvim · kampanya galerisi · prompt laboratuvarı (sürüm karşılaştırma) · şeffaf ölçüt tabanlı marka tutarlılığı puanlaması · sorumlu yapay zekâ kontrol listesi · proje geçmişi ve yapay zekâ kullanımı · uygun yerlerde LocalStorage.

**Temel kural:** İçerik kaynağı mevcut belgelerdir. Eksik medya, araştırma bulgusu, prompt deneyi veya tamamlanmış kalite değerlendirmesi arayüzde de uydurulmaz. Arayüz dili Türkçe; promptlar İngilizce.

## 5. Faz Ayrıntıları ve Kabul Ölçütleri

### Faz 5 — Medya Üretimi
> **Güncelleme (14.12.2026):** Medya kullanıcı tarafından üretildi; gerçek durum için [media-inventory.md](reports/media-inventory.md) ve [design-revision-log.md](brand-identity/design-revision-log.md) belgelerine bakın. Aşağıdaki liste **ilk planlanan** kabul ölçütleridir ve tarihçe olarak korunur; karşılanmayanlar (lisans kaydı, müzik lisansı, vektörel logo) açıktır.

- Önce araç seçimi ve lisans koşullarının kayda geçirilmesi.
- Logo: keşif çıktıları vektörel araçta elle düzenlenir; özgünlük incelemesi yapılır.
- Ambalaj: dört ürün tutarlı sistemde; etiket metni tasarım aracında eklenir.
- 3 kampanya görseli: palet, ambalaj ve özgünlük kontrolü.
- Video 15–20 sn; Türkçe altyazı; seslendirme ve müzik lisansı doğrulanır.
- Tüm üretimler [AI kullanım kaydına](reports/ai-usage-log.md) işlenir; gerçek üretim yapılmadan medya dosyası eklenmez.

### Faz 6 — Kalite ve Etik
- [Sorumlu yapay zekâ kontrol listesi](quality-control/responsible-ai-checklist.md) tüm çıktılar için insan tarafından doldurulur.

### Faz 7 — Teslim
- Final raporu, sunum (Türkçe), ekran görüntüleri (`screenshots/`).

## 6. Riskler

| Risk | Etki | Önlem |
|---|---|---|
| Dolaylı doğrulanmış rakip bilgilerine aşırı güven | Orta | İsteğe bağlı insan teyidi; marka beyanı ile bağımsız doğrulamanın ayrılması |
| Kozmetik iddialarında aşırı vaat | Yüksek | Ses tonu rehberi yasak listesi; insan incelemesi |
| Mevcut markalara benzerlik | Orta | Özgünlük kontrol listesi; kehribar cam/üzüm gibi imza öğelerden kaçınma |
| Yapay zekâ görsellerinde metin/tutarlılık hatası | Orta | Metin sonradan eklenir; seçimde tutarlılık kontrolü |
| Araç lisans/kullanım koşulu belirsizliği | Orta | Araç seçiminde koşulların kayda geçirilmesi |
| Kurgusal markanın gerçek sanılması | Orta | Her içerikte kurgusal marka bildirimi |

## 7. Bilinen Engeller ve Sınırlar

- İlk oturumlarda terminal komutları başlatılamadı (`Aborted`); belgeler dosya araçlarıyla yazıldı. Sonraki aşamada terminal çalıştı ve testler yapıldı.
- Rakip kaynakları (S01–S08) **kullanıcıya göre ChatGPT tarafından 14.12.2026'da iddia düzeyinde incelendi**; bu projedeki asistan sayfaları doğrudan ziyaret etmedi.
- Üretim araçları kullanıcı bildirimidir; dosya meta verileriyle doğrulanmamıştır. Gerçek üretim promptları kayıtlı değildir.
- Videolar yalnızca ilk karelerinden incelendi; seslendirme dinlenmedi.
- Ön yüz derlendi; otomatik test paketi yoktur. Yazı tipi lisansı kararı bekliyor; yazı tipleri paketlenmedi. Manrope önerisi, [visual-guidelines.md](brand-identity/visual-guidelines.md) içindeki gövde fontu adaylarından (Jost, Inter) farklıdır; marka belgesi değiştirilmemiştir, uzlaştırma proje sahibinin kararındadır.
- Anahtar kelime arama hacmi, hedef kitle ve kanal verileri toplanmadı.
- Blog kelime sayısı ve meta uzunlukları betikle sayıldı; bir SEO aracıyla doğrulanmadı.
