# Irtiqaa / ارتقاء

Multilingual self-development platform built with **Next.js 14 App Router**, TypeScript, Tailwind CSS, and JSON-based content. Ships with **22 topics × 3 languages = 66 articles**, RTL/LTR support, a language switcher, audio narration, SEO metadata, and an automated publishing workflow.

## What is included

- **Languages:** Arabic (`/ar`), French (`/fr`), English (`/en`) with RTL/LTR handling.
- **Sections:** curiosity, relationships, discipline, self-awareness — linked from the navbar, home page, and footer.
- **Article UX:** reading progress, browser-based text-to-speech with voice/rate controls, native share sheet, copy link, X/Facebook/LinkedIn sharing, related articles.
- **Accessibility:** skip link, visible focus states, ARIA labels/menus, keyboard-friendly controls, `prefers-reduced-motion` support.
- **Security:** security headers (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame/form restrictions), `poweredByHeader: false`, and HTML sanitization with `sanitize-html` before rendering article Markdown as HTML.
- **Performance:** static generation for all locale, section, and article routes; self-hosted fonts via `next/font`; AVIF/WebP image optimization with `sharp`; image preconnect; long-lived image cache.
- **SEO / AdSense readiness:** sitemap, robots, canonical + `hreflang` + OpenGraph/Twitter metadata, `ads.txt`, About/Privacy/Terms pages, cookie notice.
- **Automation:** GitHub Actions workflow to generate and commit new articles daily.

## Project structure

```text
irtiqaa-platform/
├── .env.example
├── .github/workflows/auto-publish.yml
├── content/articles/{ar,fr,en}/*.json     # 66 published articles
├── public/ads.txt
├── scripts/generate-articles.js           # 22-topic bank + generator
├── src/
│   ├── app/
│   │   ├── [lang]/                       # ar | fr | en
│   │   │   ├── article/[slug]/page.tsx
│   │   │   ├── section/[id]/page.tsx
│   │   │   ├── about/privacy/terms
│   │   │   ├── not-found.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── page.tsx                      # redirect to /ar
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/                       # Navbar, Footer, ReadingTools, ShareTools, BackToTop, ...
│   └── lib/                              # i18n, articles, sanitize, site
├── next.config.mjs
└── package.json
```

## Run locally

Node.js 20+ is recommended.

```bash
npm install
cp .env.example .env.local   # Windows: Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000` (redirects to `/ar`).

Useful checks:

```bash
npm run typecheck
npm run build
npm start
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin used in sitemap, robots, canonical/OG URLs. Falls back to `VERCEL_URL`, then `https://irtiqaa.com`. |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | Optional | `ca-pub-...` ID. When empty, the AdSense script is not loaded. |

For local development, copy `.env.example` to `.env.local`.  
On Vercel, add the same keys under **Project → Settings → Environment Variables**, then redeploy.

Before AdSense review, replace the placeholder in `public/ads.txt`:

```txt
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

with your real publisher ID.

## Generate articles

```bash
npm run generate:articles
```

Optional variables:

- `ARTICLES_PER_RUN` — number of new topics per run (default `3`)
- `TARGET_TOTAL` — minimum articles per language (default `22`)
- `SKIP_AI=1` — use the reliable built-in generator instead of the free Pollinations API

Example (PowerShell):

```powershell
$env:SKIP_AI="1"; $env:TARGET_TOTAL="22"; npm run generate:articles
```

## GitHub upload

1. Create a new **empty** repository on GitHub (do not add a README/license during creation).
2. Run these commands from the project folder:

```powershell
cd "C:\Users\hp\OneDrive\Documents\Default Project\irtiqaa-platform"
git init
git add .
git commit -m "Initial release: secure, fast multilingual Irtiqaa platform"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

If the folder is already a git repository, skip `git init` and `git remote add`.

## Vercel deployment

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Framework preset: **Next.js** (auto-detected). Build command: `npm run build`.
3. Add the environment variables listed above.
4. Deploy. Subsequent pushes to `main` deploy automatically.

## Notes

- Text-to-speech uses the browser Speech Synthesis API. Voice quality and Arabic pronunciation depend on the voices installed on the visitor's device. The reader includes a voice picker, speed control, sentence chunking, and a tip for installing Arabic voices.
- Article HTML is sanitized on the server; only a small semantic whitelist is rendered.
- Remote article covers come from Unsplash/Picsum and are allow-listed in `next.config.mjs`.
