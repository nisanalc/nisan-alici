export const SITE_URL = "https://nisanalici.com";

// ---- Booking -------------------------------------------------------------
// Every "Book a free call" button on the site goes to /book.
// To switch from Calendly to Google Calendar, paste the appointment schedule's
// booking page link here (Google Calendar → the schedule → Share → "Booking page link",
// e.g. https://calendar.app.google/xxxx or https://calendar.google.com/calendar/appointments/schedules/xxxx).
// While empty, /book shows a short "request a call" form instead (Netlify Forms).
// Now a Cal.com booking link (Dec 2026); any embeddable booking page URL works here.
export const GOOGLE_BOOKING_URL = "https://cal.com/nisan-alici/free-discovery-call";

export const BOOK_PATH = "/book";

// Contact email shown in the footer. Leave empty to hide it.
export const EMAIL = "nisanalicicoaching@gmail.com";

// Form submissions: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree endpoint
// such as https://formspree.io/f/xxxxxx) in .env.local / hosting env.
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

// Profile links shown in the footer. Replace the "#" with the real URLs.
export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/nisanal%C4%B1c%C4%B1/",
};

export const NAV_LINKS = [
  { href: "/#story", label: "My story" },
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "How we work" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];
