import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { renderMarkdown } from "@/lib/blog";

// The text of this page lives in /content/privacy.md.

export const metadata: Metadata = {
  title: "Privacy notice — Dr Nisan Alıcı",
  description: "How Nisan Alıcı Coaching collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const md = fs.readFileSync(path.join(process.cwd(), "content", "privacy.md"), "utf8");

  return (
    <>
      <Nav />
      <main id="main" className="pt-[clamp(120px,12vw,160px)] pb-[clamp(80px,10vw,140px)]">
        <article className="wrap wrap-narrow">
          <h1 className="serif text-[clamp(34px,4.6vw,52px)] font-[420] leading-[1.08] tracking-[-0.015em]">
            Privacy notice
          </h1>
          <div className="prose-nisan mt-10" dangerouslySetInnerHTML={{ __html: renderMarkdown(md) }} />
        </article>
      </main>
      <Footer />
    </>
  );
}
