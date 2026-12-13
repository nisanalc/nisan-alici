---
name: rezervasyon
description: Set up or change Nisan's free discovery-call booking (Google Calendar appointment schedule with Google Meet) and connect it to nisanalici.com/book. Use when Nisan mentions rezervasyon, randevu, takvim, booking, discovery call link, or changing her available hours.
---

# Booking setup (Google Calendar appointment schedule → /book)

> **Current setup (Dec 2026):** Nisan uses **Cal.com** (event "Free discovery call",
> https://cal.com/nisan-alici/free-discovery-call), set as `GOOGLE_BOOKING_URL`. Hours, duration and
> calendar sync are changed in Cal.com (app.cal.com → Event Types / Availability), not on the site.
> Note: Cal.com's "Events" page is for one-off RSVP events; bookable calls live under "Event Types".
> The Google steps below apply only if she switches back.

Talk to Nisan in Turkish. You cannot click inside her Google account from the terminal: guide her one
step at a time, wait for her to say she has done each step, and help if her screen looks different
(Google's menus are sometimes in English, sometimes in Turkish: give both names).

## How the site side works
- Every "Book a free call" button goes to `/book` (`src/app/book/page.tsx`).
- `GOOGLE_BOOKING_URL` in `src/lib/site.ts` decides what `/book` shows: empty → a "request a call"
  form; set → Google's booking calendar embedded in the page.

## 1. Create the appointment schedule (in her browser)
1. Open https://calendar.google.com with the Google account she wants bookings in
   (her coaching account: nisanalicicoaching@gmail.com, unless she says otherwise).
2. **Oluştur / Create** (top left) → **Randevu planı / Appointment schedule**.
3. Settings, one by one:
   - Title: `Free discovery call`
   - Duration: 30 minutes
   - Time zone: **(GMT+00:00) London**
   - General availability: the days and hours she wants to offer (ask her).
   - Scheduling window: e.g. at most 60 days ahead, at least 12 hours' notice.
   - Optional: buffer 15 min between calls, max bookings per day.
   - "Check calendars for availability" / "Takvimlerde müsaitlik kontrolü": her own calendar ticked,
     so busy times close automatically.
4. Booking page:
   - Location / video conferencing: **Google Meet** (every booking gets a Meet link).
   - Description: "A relaxed, free 30-minute call to talk through where you are and what you need most right now." (she may change it)
   - Booking form: name and email required; add an optional question "What would you like to talk about?"
   - Confirmations and reminders: on.
5. **Kaydet / Save**.

## 2. Get the link
Click the schedule in the calendar → **Paylaş / Share** → copy the **booking page link**
(`https://calendar.app.google/...` or `https://calendar.google.com/calendar/appointments/schedules/...`).
Ask her to paste it here. Open it yourself with curl to check it is reachable (HTTP 200 after redirects).

## 3. Connect it to the site
1. `git pull --rebase`.
2. Set `export const GOOGLE_BOOKING_URL = "<link>";` in `src/lib/site.ts`. Change nothing else.
3. `npm install` if needed, `npm run build` (must pass).
4. `git add src/lib/site.ts && git commit -m "Booking: connect Google appointment schedule"`,
   `git pull --rebase`, `git push`.
5. After ~60 s check `curl -s https://nisanalici.com/book` contains `calendar.google.com` or the link's
   id (repeat every 20 s, up to ~4 min). Then ask her to open https://nisanalici.com/book and confirm she
   sees the calendar. Suggest she makes one test booking from a different email and then cancels it.

If the calendar does not show inside the page (only a link appears, or a grey box): in Google Calendar,
Share → **Web sitesine yerleştir / Website embed** → **Satır içi takvim / Inline calendar**, ask her to
paste that iframe code, take the `src="..."` URL from it and use that as `GOOGLE_BOOKING_URL` instead.

## Changing hours later
Available hours, duration, description and reminders are changed only in Google Calendar (open the
schedule → edit). The site does not need to change. Touch `GOOGLE_BOOKING_URL` only if she creates a
brand-new schedule.

## Other one-off things Nisan may ask about
- Contact-form emails: Netlify sends form messages to nisanalicicoaching@gmail.com once she clicks the
  verification email from Netlify (search her inbox for "Netlify" / "verify"). Guide her; you cannot do it.
