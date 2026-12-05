# Rezervasyon kurulumu (Google Takvim + Meet)

Sitedeki tüm "Book a free call" butonları **nisanalici.com/book** sayfasına gider.
Google randevu linki eklenene kadar bu sayfada bir "Request a call" formu durur
(talepler Netlify → Forms → `booking-request` altında toplanır).
Link eklendiği anda form yerine Google'ın randevu takvimi görünür.

## 1. Nisan'ın Google Takvim'inde randevu planı oluşturma (~5 dk)

1. Nisan kendi hesabıyla https://calendar.google.com adresini açar.
2. Sol üstte **Oluştur (+ Create)** → **Randevu planı (Appointment schedule)**.
3. Ayarlar:
   - **Başlık:** Free discovery call
   - **Süre:** 30 dakika
   - **Genel müsaitlik:** görüşme yapabileceği gün ve saatler (Saat dilimi: London)
   - **Planlama aralığı:** örn. en fazla 60 gün ileri, en az 12 saat önceden
   - **Arabelleğe alınmış süre (Buffered time):** görüşmeler arası 15 dk (isteğe bağlı)
   - **Günlük maks. rezervasyon:** isteğe bağlı
   - **Takvimleri kontrol et:** dolu olduğu saatler otomatik kapansın diye kendi takvimi seçili olmalı
4. **Rezervasyon sayfası ayarları:**
   - **Konum / Video konferans:** **Google Meet video konferansı** (her randevuya otomatik Meet linki)
   - **Açıklama:** "A relaxed, free 30-minute call to talk through where you are and what you need most right now."
   - **Rezervasyon formu:** Ad, soyad ve e-posta zorunlu. İsteğe bağlı bir soru ekle: "What would you like to talk about?"
   - **Onay ve hatırlatma e-postaları:** açık (örn. 1 gün ve 1 saat önce)
5. **Kaydet**.

## 2. Linki almak

1. Takvimde oluşturulan randevu planına tıklayın → **Paylaş (Share)**.
2. **Rezervasyon sayfası bağlantısı (Booking page link)** kısmındaki linki kopyalayın.
   Örn. `https://calendar.app.google/xxxxxxxx` veya
   `https://calendar.google.com/calendar/appointments/schedules/xxxxxxxx`

## 3. Siteye eklemek

`src/lib/site.ts` dosyasında:

```ts
export const GOOGLE_BOOKING_URL = "BURAYA_LINK";
```

Kaydedip GitHub'a push edin (veya Claude'a "rezervasyon linkini şununla değiştir: …" deyin).
Netlify 1-2 dakikada yayına alır; /book sayfasında Google takvimi görünür.

> Not: `calendar.app.google/...` kısa linki sayfa içine gömülemezse, takvimdeki
> **Paylaş → Web sitesine yerleştir (Website embed) → Satır içi takvim** seçeneğindeki
> iframe kodundan `src="..."` linkini kullanın.
