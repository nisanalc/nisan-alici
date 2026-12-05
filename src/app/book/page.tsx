import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookingRequest from "@/components/BookingRequest";
import { EMAIL, GOOGLE_BOOKING_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a free discovery call — Dr Nisan Alıcı",
  description:
    "A relaxed, free 30-minute online call to talk through where you are and what you need most right now.",
  alternates: { canonical: "/book" },
};

const facts = [
  { k: "30 minutes", v: "Enough time to unpack what feels difficult" },
  { k: "Online", v: "A video call, wherever you are" },
  { k: "Free", v: "No pressure and no commitment" },
];

function googleSrc() {
  if (!GOOGLE_BOOKING_URL) return "";
  // Google appointment pages render without Google's header when gv=true.
  const u = new URL(GOOGLE_BOOKING_URL);
  if (u.hostname.endsWith("calendar.google.com")) u.searchParams.set("gv", "true");
  return u.toString();
}

export default function BookPage() {
  const src = googleSrc();

  return (
    <>
      <Nav />
      <main id="main" className="relative isolate overflow-clip pt-[clamp(130px,14vw,180px)] pb-[clamp(96px,12vw,160px)]">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-amber/35 blur-[120px]" />
          <div className="absolute -right-40 top-[35%] h-[480px] w-[480px] rounded-full bg-green-2/30 blur-[120px]" />
          <div className="absolute bottom-0 left-[35%] h-[360px] w-[360px] rounded-full bg-orange/20 blur-[120px]" />
        </div>

        <div className="wrap wrap-mid">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow text-red">Free discovery call</p>
                <h1 className="serif mt-6 text-[clamp(40px,5vw,72px)] font-[350] leading-[1.0] tracking-[-0.025em]">
                  Let&rsquo;s talk about <span className="serif-i text-red">where you are.</span>
                </h1>
                <p className="mt-6 max-w-[440px] text-[18px] leading-[1.7] text-ink/75">
                  Tell me what feels difficult right now, and we&rsquo;ll work out together what you need most. Pick a
                  time that suits you and you&rsquo;ll get a confirmation with the link to join.
                </p>

                <ul className="mt-10 grid gap-3">
                  {facts.map((f) => (
                    <li key={f.k} className="glass flex items-baseline gap-4 rounded-[18px] px-5 py-4">
                      <span className="serif min-w-[120px] whitespace-nowrap text-[22px] leading-none text-green">{f.k}</span>
                      <span className="text-[15px] text-ink/70">{f.v}</span>
                    </li>
                  ))}
                </ul>

                {EMAIL && (
                  <p className="mt-8 text-[15px] text-ink/70">
                    Can&rsquo;t find a time that works? Email me at{" "}
                    <a href={`mailto:${EMAIL}`} className="u-link text-ink">
                      {EMAIL}
                    </a>
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="glass overflow-hidden rounded-[28px] p-2 md:p-3">
                {src ? (
                  <iframe
                    src={src}
                    title="Book a free discovery call"
                    loading="lazy"
                    className="block h-[760px] w-full rounded-[22px] bg-white"
                  />
                ) : (
                  <BookingRequest email={EMAIL} />
                )}
              </div>
              {src && (
                <p className="mt-4 text-center text-[13px] text-muted">
                  Trouble loading the calendar?{" "}
                  <a href={GOOGLE_BOOKING_URL} target="_blank" rel="noopener" className="u-link text-ink">
                    Open the booking page in a new tab
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
