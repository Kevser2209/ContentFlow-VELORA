# VELORA — Türkçe Yapay Zekâ Seslendirme Promptu

**Sürüm:** 1.0
**Prompt ID:** P-011
**Statü (güncel, 14.12.2026):** İlk hazırlık belgesi, **planlama taslağı olarak korunmuştur.** Seslendirme MP3 dosyası mevcuttur (kullanıcı bildirimi: ElevenLabs v4, Higgsfield üzerinden). Ses **dinlenerek doğrulanmamıştır;** ses aracına girilen gerçek metin kayıtlı değildir.

> **Dil kuralı:** Ses üretim promptu İngilizcedir. **Seslendirme metni Türkçedir** (müşteriye dönük içerik).

## 1. Seslendirme Özeti

| Alan | Karar |
|---|---|
| Dil | Türkçe |
| Süre | 15–20 sn (video ile uyumlu, hedef ~18–19 sn) |
| Ses karakteri | Sakin, sıcak, zarif; güven veren; abartısız |
| Tempo | Yavaş ve ölçülü; cümleler arası belirgin duraklama |
| Ses kimliği | Genel (jenerik) yapay zekâ sesi; **gerçek bir kişinin sesi taklit edilmez, ses klonlama yapılmaz** |
| Kullanım | Reels tanıtım videosu ([video-production-prompt.md](video-production-prompt.md)) |

## 2. Seslendirme Metni (Türkçe)

> Sabah ışığı, sessiz bir an.
> *(duraklama)*
> Günün başında kendinize ayırdığınız küçük bir ritüel.
> *(duraklama)*
> Az adım, özenli bir dokunuş.
> Sadelik, bazen en zarif ifadedir.
> *(duraklama)*
> VELORA.
> Güzellik, sadelikte saklı.

**Kelime sayısı:** 26 · **Tahmini süre:** Yavaş tempoda ve duraklamalarla ~15–19 sn *(tahmindir; ses üretilince ölçülecek ⏳)*

### Zamanlama Önerisi (Videoya Göre)

| Video süresi | Metin |
|---|---|
| 0–4 sn | Sabah ışığı, sessiz bir an. |
| 4–9 sn | Günün başında kendinize ayırdığınız küçük bir ritüel. |
| 9–13 sn | Az adım, özenli bir dokunuş. |
| 13–16 sn | Sadelik, bazen en zarif ifadedir. |
| 16–19 sn | VELORA. Güzellik, sadelikte saklı. |

> Kurgusal marka bildirimi sese eklenmez; videoda küçük yazı olarak yer alır ("Eğitim amaçlı kurgusal marka.").

## 3. Ses Üretim Promptu (İngilizce)

```
VOICE DIRECTION:
Create a Turkish-language voiceover for a premium, minimalist skincare brand film. The voice should be calm, warm, elegant and trustworthy, with a quiet confidence. Natural, human-sounding delivery, slightly low-to-mid pitch, soft and clear articulation. Slow, unhurried pace with deliberate pauses between lines. No hype, no sales energy, no smiling-at-the-camera advertising tone. Gentle, intimate, like speaking to one person in a quiet room.

LANGUAGE:
Turkish (Türkiye), natural standard Istanbul pronunciation.

SCRIPT (read exactly as written, do not add or change words):
"Sabah ışığı, sessiz bir an. [pause 0.8s] Günün başında kendinize ayırdığınız küçük bir ritüel. [pause 0.8s] Az adım, özenli bir dokunuş. Sadelik, bazen en zarif ifadedir. [pause 1.0s] VELORA. [pause 0.6s] Güzellik, sadelikte saklı."

PRONUNCIATION NOTES:
- "VELORA" is pronounced "ve-LO-ra" (three syllables, stress on the second syllable, soft open vowels). Say it slowly and clearly.
- Ensure correct Turkish letters and vowel harmony; do not add an English accent.
- Slight downward intonation at the end of "Güzellik, sadelikte saklı."

PACING:
Total spoken duration should be around 15 to 19 seconds including pauses.

AVOID:
Exaggerated emotion, shouting, whispering to the point of being unclear, robotic cadence, upbeat commercial tone, background music baked into the voice file, imitation of any real person, celebrity or existing brand voice.

OUTPUT:
Single clean voice track, no music, no effects. Lossless or high-quality format (for example WAV or high-bitrate audio) if supported by the tool.
```

## 4. Ses Tasarımı Notları (Video Montajı İçin)

| Öğe | Yön |
|---|---|
| Müzik | Çok sade, düşük seviyeli ambiyans veya hafif piyano; **lisansı doğrulanmış** veya yapay zekâ ile telifsiz üretilmiş (araç koşulları kayda geçirilir ⏳) |
| Ambiyans | Hafif oda tonu, yumuşak hava sesi |
| Mix | Ses önde; müzik sesin altında (ör. sesin belirgin biçimde altında — nihai seviye montajda dinleyerek ayarlanır) |
| Son | Slogandan sonra ~0,5 sn sessizlik |

## 5. Kalite ve Etik Kontrol Listesi

- [ ] Metin birebir okunmuş (sözcük atlama/ekleme yok)
- [ ] "VELORA" telaffuzu kabul edilebilir
- [ ] Türkçe vurgu/doğal tonlama
- [ ] Süre video ile uyumlu (15–20 sn)
- [ ] Gerçek kişi sesi taklidi yok; ses klonlama kullanılmadı
- [ ] Araç ses lisansı/kullanım koşulu kontrol edildi
- [ ] Seslendirmenin yapay zekâ ile üretildiği belirtilecek
- [ ] AI kullanım kaydı güncellendi

## 6. Alternatif Üretim Yöntemi

Telaffuz sorunları yaşanırsa "VELORA" için fonetik yazım denenebilir (ör. *Velora* yerine araç destekliyorsa fonetik ipucu). Fonetik yazım yalnızca **ses aracına girilen girdidir**; altyazı ve metin her zaman "VELORA" olarak yazılır.

## 7. Kayıt Şablonu

| Alan | Değer |
|---|---|
| Prompt ID | P-011 |
| Araç / ses modeli / sürüm | Kullanıcı bildirimi: ElevenLabs v4, Higgsfield üzerinden |
| Tarih | Dosya tarihi 14.12.2026 01:10 |
| Parametreler (hız, ton, stil) | Kullanıcı bildirimi: ses profili Liza · Stability %50 · Similarity %75 · MP3 (hız/stil bilinmiyor) |
| Üretilen dosya | `assets/audio/velora-voiceover-tr.mp3` |
| Ölçülen süre | 14,211 sn (dosya meta verisi) — hedef 15–19 sn aralığının hafif altında |
| Seçim / gerekçe | ⏳ |
| Lisans notu | ⏳ |

## 8. Üretim Durumu (14.12.2026)

- **Dosya:** `assets/audio/velora-voiceover-tr.mp3` — 227.413 B, MP3 128 kbps, 44,1 kHz, mono, 14,211 sn.
- **Doğrulanmayanlar (kullanıcı veya insan incelemesi gerekir):** metnin birebir okunup okunmadığı, "VELORA" telaffuzu, Türkçe vurgu ve tonlama, ses kalitesi, "Liza" profilinin hazır bir ses olup olmadığı (gerçek kişi sesi taklidi ve klonlama olmadığı), aracın ses kullanım koşulları.
- Bölüm 5'teki kontrol listesi **dinleme yapılana kadar işaretlenmemiştir.**
- Süre, planlanan 15–19 sn'den kısadır; film süresiyle uyum için montaj kararı kullanıcıya aittir.

