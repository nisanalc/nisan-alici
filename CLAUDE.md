@AGENTS.md

# nisanalici.com: notes for Claude

This is Dr Nisan Alıcı's academic-coaching site (Next.js, English, en-GB). Nisan mostly uses this repo
herself to publish blog posts and make small text changes. She is not a developer: talk to her in
Turkish, in plain words, never assume she knows git or code, and never show her long command output.

## How publishing works
- Repo: github.com/nisanalc/nisan-alici, branch `main`. A push to `main` deploys automatically on
  Netlify in 1-2 minutes. If the Netlify build fails, the old version stays live (nothing breaks).
- Volkan (her web developer) also pushes to this repo. Always `git pull --rebase` before you start
  and again before pushing.
- Live site: https://nisanalici.com (blog: /blog, a post: /blog/<file-name>).

## Blog
- New post: use the `/yeni-yazi` skill.
- Posts are Markdown files in `content/blog/<slug>.md`; the file name is the URL. Front-matter and
  rules are in `src/lib/blog.ts` and in the skill.
- Images go in `public/img/blog/`.
- The site blog is for academic posts only (academic life abroad, PhD, research, careers).
  Personal writing lives on her Substack. Nisan decided (Dec 2026) to link it only once, in the intro
  sentence at the top of /blog (`src/app/blog/page.tsx`). Do not add Substack links anywhere else, and no
  "first published on Substack" notes in posts.

## Booking
- Free discovery calls: use the `/rezervasyon` skill. Nisan may set or change `GOOGLE_BOOKING_URL`
  in `src/lib/site.ts` herself; nothing else on the booking page.

## What Nisan may change on her own
- Blog posts and their images: yes, freely.
- Small text fixes elsewhere (a sentence, a typo, a date): yes, keep the existing wording style and
  never change layout, colours, fonts, animations or components. Text lives in `src/components/*.tsx`
  and `src/lib/site.ts`.
- Anything about design, layout, new sections, the booking page itself, forms, DNS or Netlify settings: do not do
  it. Tell her kindly that this is one for Volkan, and write a short note she can send him.

## Before every push
1. `npm install` if `node_modules` is missing, then `npm run build`. If it fails, fix only what you
   changed; if you cannot, do not push and tell her to send the message to Volkan.
2. Commit with a short English message, `git pull --rebase`, `git push`.
3. Wait about a minute, then check the live page with curl (look for the post title in the HTML;
   a missing page still returns HTTP 200, so the status code alone proves nothing). Give her the link.
