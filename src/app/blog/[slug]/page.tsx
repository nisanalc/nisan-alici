import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ShareButtons from "@/components/ShareButtons";
import { CALENDLY, SITE_URL, SOCIAL } from "@/lib/site";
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
    .slice(0, 3);
  const substack = SOCIAL.substack && SOCIAL.substack !== "#" ? SOCIAL.substack : "";

  return (
    <>
      <Nav />
      <main id="main" className="pt-[clamp(120px,12vw,160px)] pb-[clamp(80px,10vw,140px)]">
        <article className="wrap wrap-narrow">
          <Link href="/blog" className="u-link text-[14px] text-muted hover:text-ink">
            ← All posts
          </Link>

          {/* title block */}
          <h1 className="serif mt-8 text-[clamp(34px,4.6vw,52px)] font-[420] leading-[1.08] tracking-[-0.015em]">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-4 text-[clamp(18px,1.8vw,22px)] leading-[1.45] text-ink/60">{post.excerpt}</p>
          )}

          {/* byline */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-ink/12 py-4">
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-full bg-paper-2">
                <Image src="/img/writing.jpg" alt="" fill sizes="44px" className="object-cover object-[50%_25%]" />
              </span>
              <div className="leading-tight">
                <p className="text-[15px] font-medium text-ink">Dr Nisan Alıcı</p>
                <p className="mt-0.5 text-[13px] text-muted">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
                </p>
              </div>
            </div>
            <ShareButtons url={url} title={post.title} size="sm" />
          </div>

          {/* cover */}
          <figure className="mt-10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[14px]">
              <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(min-width:800px) 728px, 100vw" className="object-cover" />
            </div>
          </figure>

          {/* body */}
          <div className="prose-nisan mt-10" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />

          {/* share again */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-y border-ink/12 py-5">
            <p className="serif text-[20px]">Share this post</p>
            <ShareButtons url={url} title={post.title} size="sm" />
          </div>

          {/* subscribe / talk */}
          <div className="mt-12 rounded-[20px] border border-ink/10 bg-paper-2/70 p-8 text-center md:p-10">
            <div className="relative mx-auto h-14 w-14 overflow-hidden rounded-full ring-4 ring-paper">
              <Image src="/img/writing.jpg" alt="" fill sizes="56px" className="object-cover object-[50%_25%]" />
            </div>
            <p className="serif mt-5 text-[clamp(24px,2.6vw,30px)] leading-[1.15]">
              Honest, practical posts about academic life abroad.
            </p>
            <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-[1.6] text-ink/65">
              New posts arrive in your inbox. And if you&rsquo;d like to talk through your own situation, a discovery
              call is free.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {substack && (
                <a href={substack} target="_blank" rel="noopener" className="btn btn-red">
                  Subscribe on Substack
                </a>
              )}
              <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn-ghost">
                Book a free call <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </article>

        {more.length > 0 && (
          <section className="wrap wrap-narrow mt-20">
            <p className="eyebrow border-b border-ink/15 pb-3 text-ink">Keep reading</p>
            <ul>
              {more.map((p) => (
                <li key={p.slug} className="border-b border-ink/10">
                  <Link href={`/blog/${p.slug}`} className="group flex items-start gap-6 py-6">
                    <div className="min-w-0 flex-1">
                      <h3 className="serif text-[21px] font-[400] leading-[1.2] transition-colors group-hover:text-green">
                        {p.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[15px] leading-[1.6] text-ink/65">{p.excerpt}</p>
                      <p className="mt-3 text-[12px] uppercase tracking-[0.12em] text-muted">{formatDate(p.date)}</p>
                    </div>
                    <div className="relative h-[80px] w-[108px] shrink-0 overflow-hidden rounded-[10px]">
                      <Image src={p.cover} alt={p.coverAlt} fill sizes="108px" className="object-cover" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
