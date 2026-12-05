import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Blog posts live in /content/blog as Markdown files.
 * Each file starts with a front-matter block:
 *
 * ---
 * title: Post title
 * date: 2026-12-01
 * excerpt: One or two sentences shown on the blog page
 * category: Writing
 * cover: /img/writing.jpg
 * coverAlt: Short description of the photo
 * ---
 *
 * The file name (without .md) becomes the URL: /blog/<file-name>
 */

const DIR = path.join(process.cwd(), "content", "blog");

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  cover: string;
  coverAlt: string;
  readingMinutes: number;
  body: string;
};

function parse(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  const body = match ? match[2] : raw;
  if (match) {
    for (const line of match[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
    }
  }
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title ?? file,
    date: meta.date ?? "",
    excerpt: meta.excerpt ?? "",
    category: meta.category ?? "",
    cover: meta.cover ?? "/img/books.jpg",
    coverAlt: meta.coverAlt ?? "",
    readingMinutes: Math.max(1, Math.round(words / 220)),
    body,
  };
}

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function renderMarkdown(md: string): string {
  return marked.parse(md, { async: false });
}

export function formatDate(d: string): string {
  if (!d) return "";
  return new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
