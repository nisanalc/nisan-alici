import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { formatDate, getPosts } from "@/lib/blog";

// Homepage section: the latest (up to 3) blog posts. Updates by itself when a new post is added.
export default function FromTheBlog() {
  const posts = getPosts().slice(0, 3);
  if (posts.length === 0) return null;

  const cols = posts.length === 1 ? "md:grid-cols-1 md:max-w-[560px]" : posts.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="blog" className="relative border-t border-ink/10 py-[clamp(96px,13vw,190px)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-8 text-red">From the blog</p>
            <h2 className="serif text-[clamp(38px,4.6vw,68px)] font-[350] leading-[1.02] tracking-[-0.02em]">
              Notes on academic life <span className="serif-i text-red">abroad</span>
            </h2>
          </div>
          <Link href="/blog" className="btn btn-ghost">
            All posts <span className="arrow">→</span>
          </Link>
        </div>

        <ul className={`mt-14 grid gap-10 ${cols}`}>
          {posts.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.08}>
                <Link href={`/blog/${p.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] shadow-[0_30px_70px_-40px_rgba(25,81,163,.55)]">
                    <Image
                      src={p.cover}
                      alt={p.coverAlt}
                      fill
                      sizes="(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="eyebrow mt-6 text-red">{p.category}</p>
                  <h3 className="serif mt-3 text-[24px] font-[400] leading-[1.2] transition-colors group-hover:text-green">
                    {p.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-[16px] leading-[1.6] text-ink/70">{p.excerpt}</p>
                  <p className="mt-4 text-[12px] uppercase tracking-[0.12em] text-muted">
                    {formatDate(p.date)} · {p.readingMinutes} min read
                  </p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
