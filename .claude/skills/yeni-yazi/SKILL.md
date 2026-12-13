---
name: yeni-yazi
description: Publish a new blog post on nisanalici.com from text Nisan pastes or a file she gives (Word, Google Docs export, Markdown, PDF), with an optional cover image. Use when Nisan wants to add, upload or publish a blog post ("yeni yazı", "blog yazısı yükle").
---

# New blog post

Talk to Nisan in Turkish, briefly. She writes her posts in English; keep her words exactly as written.
Do not rewrite, shorten, "improve" or Americanise her text (the site uses British English). You may only
fix obvious typos, and you must list every fix you made.

## 1. Get the material
- `git pull --rebase` first.
- Ask for the post if she has not given it: she can paste the text, or drag the file into the terminal
  (that pastes its path). Ask for a cover photo too (optional; drag it in the same way).
- Word / .docx / .rtf / .pages-exported files: convert with macOS's built-in
  `textutil -convert html -stdout "<file>"` and turn the HTML into Markdown yourself, keeping
  headings, bold, italics, lists, quotes and links. PDF: read it directly.
- Images inside a Word file: unzip the .docx and take them from `word/media/`.

## 2. Write the file
`content/blog/<slug>.md`, where the slug is the title in lowercase English words joined by hyphens,
short (max ~6 words), no Turkish characters. Front-matter, exactly this shape:

```
---
title: The title as she wrote it
date: YYYY-MM-DD          (today unless she says otherwise)
excerpt: One sentence, max ~25 words, for the blog list. Draft it from her intro and show it to her.
category: PhD life | Research | Writing | Careers | Academic life abroad   (pick the closest; ask if unsure)
cover: /img/blog/<slug>-cover.jpg
coverAlt: Short, plain description of the photo
---
```

Body rules:
- Do not repeat the title as a heading in the body. Section headings use `###`.
- Images in the body: `![short description](/img/blog/<slug>-<n>.jpg)`.
- Links to booking go to `/book`; email is `nisanalicicoaching@gmail.com`.
- No "first published on Substack" notes and no Substack links.

## 3. Images
Copy into `public/img/blog/` as JPG, max 1800 px on the long side, aim under ~600 KB:
`sips -s format jpeg -s formatOptions 80 -Z 1800 "<source>" --out public/img/blog/<name>.jpg`
No cover given: ask her once; if she has none, use `/img/writing.jpg` and tell her.

## 4. Show, then publish
1. Show her: title, URL (`https://nisanalici.com/blog/<slug>`), category, excerpt, word count, image list,
   and any typo fixes. Ask "Yayınlayayım mı?" and wait for a yes.
2. `npm install` if `node_modules` is missing, then `npm run build`. Must pass.
3. `git add content/blog public/img/blog && git commit -m "Blog: <title>"`,
   `git pull --rebase`, `git push`.
4. Wait ~60 s, then `curl -s https://nisanalici.com/blog/<slug>` and check the title is in the HTML
   (repeat every 20 s, up to ~4 min). Then give her the link. If it never shows up, say so honestly
   and suggest she sends the commit message to Volkan.

## Editing or removing an existing post
Same flow: change or delete `content/blog/<slug>.md` (and its images if unused elsewhere), confirm with
her first, build, push, check live. Changing the file name changes the URL: avoid it after publishing.
