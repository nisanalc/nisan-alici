import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { formatDate, getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Dr Nisan Alıcı",
  description: "Notes on research, writing and building an academic life across borders.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = getPosts();

  return (
    <>
      <Nav />
      <main id="main" className="relative isolate overflow-clip pt-[clamp(140px,16vw,200px)] pb-[clamp(96px,12vw,160px)]">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-amber/35 blur-[120px]" />
          <div className="absolute -left-40 top-[40%] h-[460px] w-[460px] rounded-full bg-green-2/30 blur-[120px]" />
        </div>

        <div className="wrap">
          <p className="eyebrow mb-6 text-red">Blog</p>
          <h1 className="serif max-w-[900px] text-[clamp(44px,6vw,92px)] font-[350] leading-[0.98] tracking-[-0.025em]">
            Notes from the <span className="serif-i text-red">academic road.</span>
          </h1>
          <p className="mt-6 max-w-[560px] text-[18px] leading-[1.7] text-ink/75">
            Thoughts on research, writing and building an academic life across borders.
          </p>

          {!featured && <p className="mt-16 text-muted">New posts are on their way.</p>}

          {featured && (
            <Reveal className="mt-16">
              <Link
                href={`/blog/${featured.slug}`}
                className="group grid overflow-hidden rounded-[28px] glass lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
                  <Image
                    src={featured.cover}
                    alt={featured.coverAlt}
                    fill
                    priority
                    sizes="(min-width:1024px) 60vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-paper/85 px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-ink backdrop-blur">
                    Latest
                  </span>
                </div>
                <div className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:col-span-5">
                  <div>
                    <p className="eyebrow text-red">{featured.category}</p>
                    <h2 className="serif mt-5 text-[clamp(32px,3.2vw,48px)] font-[350] leading-[1.05] tracking-tight">
                      {featured.title}
                    </h2>
                    <p className="mt-5 text-[17px] leading-[1.7] text-ink/75">{featured.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between text-[14px] text-muted">
                    <span>
                      {formatDate(featured.date)} · {featured.readingMinutes} min read
                    </span>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-green text-paper transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className={`mt-10 grid gap-8 md:grid-cols-2 ${rest.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <Link href={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-[24px] glass">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={p.cover}
                        alt={p.coverAlt}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="p-7">
                      <p className="eyebrow text-red">{p.category}</p>
                      <h3 className="serif mt-4 text-[26px] font-[350] leading-[1.15] tracking-tight">{p.title}</h3>
                      <p className="mt-3 line-clamp-2 text-[15px] leading-[1.65] text-ink/70">{p.excerpt}</p>
                      <p className="mt-6 text-[13px] text-muted">
                        {formatDate(p.date)} · {p.readingMinutes} min read
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
