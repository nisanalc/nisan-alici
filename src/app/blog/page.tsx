import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { SOCIAL } from "@/lib/site";
import { formatDate, getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Dr Nisan Alıcı",
  description:
    "Honest, practical posts about academic life abroad, for international graduate students and early-career researchers.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = getPosts();

  return (
    <>
      <Nav />
      <main id="main" className="relative isolate overflow-clip pt-[clamp(130px,14vw,180px)] pb-[clamp(96px,12vw,160px)]">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-amber/30 blur-[120px]" />
          <div className="absolute -left-40 top-[45%] h-[420px] w-[420px] rounded-full bg-green-2/25 blur-[120px]" />
        </div>

        {/* publication header, Substack-style */}
        <header className="wrap wrap-narrow text-center">
          <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full ring-4 ring-paper shadow-[0_14px_40px_-18px_rgba(25,81,163,.6)]">
            <Image src="/img/writing.jpg" alt="Dr Nisan Alıcı" fill sizes="80px" className="object-cover object-[50%_25%]" priority />
          </div>
          <h1 className="serif mt-6 text-[clamp(38px,5vw,64px)] font-[380] leading-[1.02] tracking-[-0.02em]">
            Notes on Academic Life <span className="serif-i text-red">Abroad</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[520px] text-[17px] leading-[1.65] text-ink/70">
            Honest, practical posts about academic life abroad, for international graduate students and early-career
            researchers.
          </p>
          {SOCIAL.substack && SOCIAL.substack !== "#" && (
            <a href={SOCIAL.substack} target="_blank" rel="noopener" className="btn btn-red mt-7">
              Subscribe on Substack <span className="arrow">→</span>
            </a>
          )}
        </header>

        <div className="wrap wrap-mid mt-16">
          {!featured && <p className="text-center text-muted">New posts are on their way.</p>}

          {featured && (
            <Reveal>
              <Link href={`/blog/${featured.slug}`} className="group grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-12">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] shadow-[0_30px_70px_-40px_rgba(25,81,163,.55)]">
                  <Image
                    src={featured.cover}
                    alt={featured.coverAlt}
                    fill
                    priority
                    sizes="(min-width:768px) 560px, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div>
                  <p className="eyebrow text-red">{featured.category}</p>
                  <h2 className="serif mt-4 text-[clamp(28px,3vw,40px)] font-[400] leading-[1.1] tracking-tight transition-colors group-hover:text-green">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-[17px] leading-[1.6] text-ink/70">{featured.excerpt}</p>
                  <p className="mt-6 text-[13px] uppercase tracking-[0.12em] text-muted">
                    {formatDate(featured.date)} · Dr Nisan Alıcı
                  </p>
                </div>
              </Link>
            </Reveal>
          )}

          {rest.length > 0 && (
            <section className="mt-20">
              <div className="flex items-center justify-between border-b border-ink/15 pb-3">
                <p className="eyebrow text-ink">Latest</p>
              </div>
              <ul>
                {rest.map((p) => (
                  <li key={p.slug} className="border-b border-ink/10">
                    <Link href={`/blog/${p.slug}`} className="group flex items-start gap-6 py-7">
                      <div className="min-w-0 flex-1">
                        <h3 className="serif text-[22px] font-[400] leading-[1.2] transition-colors group-hover:text-green md:text-[24px]">
                          {p.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[15px] leading-[1.6] text-ink/65">{p.excerpt}</p>
                        <p className="mt-3 text-[12px] uppercase tracking-[0.12em] text-muted">
                          {formatDate(p.date)} · {p.readingMinutes} min read
                        </p>
                      </div>
                      <div className="relative h-[84px] w-[112px] shrink-0 overflow-hidden rounded-[10px] md:h-[100px] md:w-[150px]">
                        <Image src={p.cover} alt={p.coverAlt} fill sizes="150px" className="object-cover" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
