import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Dr Nisan Alıcı — Academic coaching for international researchers",
  description:
    "I help international graduate students and early-career academics navigate unfamiliar academic systems with confidence, so they can do meaningful work without feeling overwhelmed or alone.",
  openGraph: {
    title: "Dr Nisan Alıcı — Academic coaching",
    description:
      "Your work matters. You don't have to figure it out alone. Coaching for international graduate students and early-career academics.",
    images: ["/img/coast.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f2e7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
