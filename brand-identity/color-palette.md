# VELORA — Renk Paleti

**Sürüm:** 0.1 (Başlangıç paleti)
**Statü:** Marka yönü kararı. **Not (14.12.2026):** Üretilen görsellerde zeytin yeşili tonu (Olive ile Sage arası, ürün kapakları) belirgindir; üretilen görsellerden ölçülmüş bir hex değeri yoktur ve palete eklenmemiştir. Ayrıntı: [design-revision-log.md](design-revision-log.md). Erişilebilirlik kontrastları aşağıda hesaplanmamış, **test bekliyor** olarak işaretlenmiştir.

## 1. Palet Özeti

| Ad | Hex | Rol | Karakter |
|---|---|---|---|
| **Ivory** | `#F5F0E8` | Ana arka plan | Sıcak, temiz, ferah |
| **Sand** | `#D8C8B5` | İkincil zemin / yüzey | Yumuşak, doğal, sıcak |
| **Sage** | `#8C9680` | Destekleyici vurgu | Sakin, doğa temalı, dengeli |
| **Olive** | `#454D3D` | Güçlü vurgu / başlık | Derin, güvenilir, premium |
| **Charcoal** | `#252823` | Ana metin / kontrast | Ciddi, net, zarif |

## 2. Rollere Göre Kullanım

### Ivory — `#F5F0E8`
- Web/baskı/sosyal medya görsellerinde **ana arka plan**.
- Bol negatif alan yaratır; markanın "nefes alan" hissinin temelidir.
- Kullanım oranı önerisi: **~50–60%**

### Sand — `#D8C8B5`
- Kartlar, ambalaj yüzeyleri, ikincil bölümler, ayraçlar.
- Ivory ile yumuşak geçiş sağlar.
- Önerilen oran: **~15–20%**

### Sage — `#8C9680`
- İkon, ince çizgi, etiket, vurgulu detay, ürün ailesi ayırt edici öğeleri.
- Büyük metin için kullanılabilir; küçük metin için kontrast **test edilmelidir**.
- Önerilen oran: **~10–15%**

### Olive — `#454D3D`
- Başlıklar, butonlar, logo varyantı, ambalaj tipografisi.
- Ivory üzerinde güçlü kontrast sunması beklenir (**test bekliyor**).
- Önerilen oran: **~5–10%**

### Charcoal — `#252823`
- Gövde metni, logo ana versiyonu, koyu zemin varyantları.
- Önerilen oran: **~5–10%**

> Oranlar **tasarım önerisidir**, kural değil; uygulama sırasında görsel dengeye göre ayarlanır.

## 3. Önerilen Kombinasyonlar

| Kullanım | Zemin | Metin / Öğe |
|---|---|---|
| Ana görsel / sosyal medya | Ivory | Charcoal metin, Olive başlık |
| Yumuşak kart | Sand | Charcoal metin |
| Vurgu bandı | Sage | Ivory metin *(kontrast test edilecek)* |
| Koyu / premium varyant | Olive veya Charcoal | Ivory metin |
| Minimal logo varyantı | Ivory | Olive veya Charcoal logo |

## 4. Kaçınılacak Kullanımlar

- Parlak, doygun veya neon renklerin palete eklenmesi.
- Sage ile Sand üzerinde küçük metin kullanımı (okunabilirlik riski).
- Gradyan, parlak metalik efektlerin aşırı kullanımı; minimalist kimliği bozar.
- Mevcut bir markanın imza renk kombinasyonunu birebir taklit eden düzenler.

## 5. Erişilebilirlik Notu

WCAG kontrast oranları **henüz hesaplanıp doğrulanmamıştır**. Aşağıdaki kombinasyonlar üretim öncesinde bir kontrast aracıyla test edilecektir (hâlâ bekliyor):

| Kombinasyon | Durum |
|---|---|
| Charcoal / Ivory | Test bekliyor |
| Olive / Ivory | Test bekliyor |
| Ivory / Olive | Test bekliyor |
| Ivory / Sage | Test bekliyor |
| Charcoal / Sand | Test bekliyor |

Sonuçlar elde edildiğinde bu tabloya **gerçek ölçülen değerler** eklenecektir; tahmini değer yazılmayacaktır.

## 6. Yapay Zekâ Görsel Üretimi İçin Renk Yönlendirmesi

Prompt'larda hex kodları ve renk adları birlikte kullanılabilir:

> "Soft ivory (#F5F0E8) background, sand (#D8C8B5) surfaces, sage (#8C9680) accents, olive (#454D3D) and charcoal (#252823) details, minimal, calm, natural light."

**Not:** Üretim araçları hex kodlarını birebir uygulamayabilir. Üretilen görsellerde gerçek renk uyumu **elle kontrol edilmeli** ve sonuç `reports/ai-usage-log.md` dosyasına işlenmelidir.

## 7. Renk ve Ürün İlişkisi (Taslak Fikir)

Her ürün için hafif ayırt edici vurgu önerisi (nihai değil):

| Ürün | Önerilen vurgu |
|---|---|
| Dew Essence | Sage |
| Soft Ritual | Sand |
| Pure Balance | Olive |
| Daily Veil | Ivory + Charcoal detay |

Bu eşleşmeler **yaratıcı varsayımdır**; ambalaj tasarımı aşamasında test edilir.
