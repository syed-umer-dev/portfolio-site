# Syed Umer: portfolio site

**Live: https://syed-umer.netlify.app**

My portfolio as a full-stack web developer, laid out like a newspaper front page. Every project on it links to a live site, with what I built, the stack, how it's put together and the commit dates.

![Portfolio front page](assets/og-image.jpg)

## What's in it

- **Front page index.** Point at a project and a large screenshot of the live site swaps in. On phones the picture comes first.
- **Live check.** On load, the browser asks each project's live URL for a response and marks it "Live, answered your browser just now". If a site can't be reached, the label falls back to plain text.
- **Project stories.** Each story covers what the project is, what I built, a "How it's built" sheet (front end, server, data, hosting, tests) and links. CasaLore includes a short screen recording of the live site.
- **Bookshelf.** Every build as a book spine. On hover a spine opens like a book to a phone screenshot (a CSS 3D hinge using transform and opacity only).
- **Machine-readable.** It has `schema.org` JSON-LD, Open Graph tags, `llms.txt`, `robots.txt` and a sitemap, plus a one-page résumé PDF built from `RESUME.md`.

## Stack

Plain HTML, CSS and vanilla JavaScript, with no framework and no build step. Self-hosted variable fonts (Libre Franklin, Source Serif 4). Hosted on Netlify, with security headers set in `_headers`.

Motion respects `prefers-reduced-motion`. Scroll reveals are switched off on narrow screens so phones get the content straight away.

## Run locally

```bash
python -m http.server 4321
# open http://localhost:4321
```

Rebuild the résumé PDF after editing `RESUME.md` (needs Python's `markdown` package and Google Chrome):

```bash
python scripts/resume_pdf.py
```

## How I built it

I build with AI coding tools and say so openly. I chose the direction and content, checked every fact against my own repositories, reviewed the code, and tested it at phone, tablet and laptop widths before deploying.

## Contact

micky4you2@gmail.com · [LinkedIn](https://www.linkedin.com/in/syed-umer-dev/)
