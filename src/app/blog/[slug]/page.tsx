import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ShareButtons from "@/components/ShareButtons";
import { CALENDLY, SITE_URL } from "@/lib/site";
import { formatDate, getPost, getPosts, renderMarkdown } from "@/lib/blog";

// Every post is prerendered at build time, so a blocking navigation is fine.
export const instant = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Dr Nisan Alıcı`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      images: [post.cover],
    },
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const more = getPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <Nav />
      <main id="main" className="relative isolate overflow-clip pt-[clamp(130px,14vw,180px)]">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-amber/30 blur-[120px]" />
          <div className="absolute -right-40 top-[30%] h-[420px] w-[420px] rounded-full bg-green-2/25 blur-[120px]" />
        </div>

        <article>
          <header className="wrap max-w-[1040px]">
            <Link href="/blog" className="u-link text-[14px] text-muted hover:text-ink">
              ← All posts
            </Link>
            <p className="eyebrow mt-10 text-red">{post.category}</p>
            <h1 className="serif mt-5 text-[clamp(40px,5.4vw,80px)] font-[350] leading-[1.0] tracking-[-0.025em]">
              {post.title}
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-[14px] text-muted">
              <span className="flex items-center gap-3">
                <span className="relative h-10 w-10 overflow-hidden rounded-full bg-paper-2">
                  <Image src="/img/writing.jpg" alt="" fill sizes="40px" className="object-cover object-[50%_25%]" />
                </span>
                <span className="text-ink">Dr Nisan Alıcı</span>
              </span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingMinutes} min read</span>
            </div>
          </header>

          <figure className="wrap mt-12 max-w-[1240px]">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] shadow-[0_40px_90px_-50px_rgba(61,52,139,.6)]">
              <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(min-width:1280px) 1240px, 100vw" className="object-cover" />
            </div>
          </figure>

          <div className="wrap relative mt-16 grid max-w-[1040px] gap-10 lg:grid-cols-[64px_1fr]">
            <aside className="hidden lg:block" aria-label="Share this post">
              <div className="sticky top-32">
                <ShareButtons url={url} title={post.title} layout="column" />
              </div>
            </aside>
            <div
              className="prose-nisan max-w-[680px]"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
            />
          </div>

          <div className="wrap mt-16 max-w-[1040px] lg:pl-[104px]">
            <div className="glass flex max-w-[680px] flex-col gap-5 rounded-[24px] p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="serif text-[22px] leading-tight">Found this useful? Share it.</p>
              <ShareButtons url={url} title={post.title} />
            </div>
          </div>
        </article>

        <section className="wrap mt-24 max-w-[1040px]">
          <div className="rounded-[28px] bg-green p-10 text-paper md:p-14">
            <p className="serif max-w-[620px] text-[clamp(28px,3vw,42px)] font-[350] leading-[1.1]">
              Feeling stuck with your own work? <span className="serif-i text-sand">Let&rsquo;s talk it through.</span>
            </p>
            <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn-light mt-8">
              Book a free call <span className="arrow">→</span>
            </a>
          </div>
        </section>

        {more.length > 0 && (
          <section className="wrap mt-24 mb-[clamp(96px,12vw,160px)] max-w-[1040px]">
            <p className="eyebrow mb-8 text-red">Keep reading</p>
            <div className="grid gap-8 md:grid-cols-2">
              {more.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group block overflow-hidden rounded-[24px] glass">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.cover}
                      alt={p.coverAlt}
                      fill
                      sizes="(min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="serif text-[24px] font-[350] leading-[1.15] tracking-tight">{p.title}</h3>
                    <p className="mt-4 text-[13px] text-muted">
                      {formatDate(p.date)} · {p.readingMinutes} min read
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
