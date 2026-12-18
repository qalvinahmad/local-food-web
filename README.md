# Jajan.cfd — Local Food of Semarang

> 🇮🇩 Situs katalog jajanan khas Semarang dalam bentuk slider layar penuh, lengkap dengan detail harga, jam buka, lokasi, dan tautan WhatsApp.

Jajan.cfd is a lightweight static website that showcases 20 local dishes and snacks from Semarang, Indonesia (Lumpia, Bandeng Presto, Wingko Babat, Soto Bangkong, and more). Each dish is presented as a full-screen slide with a background photo, a cut-out food image and a short description. A "Selengkapnya" (details) button opens a modal with price range, opening hours, speciality, address, a Google Maps link and a WhatsApp contact link. It is built with plain HTML, CSS and vanilla JavaScript — no framework and no build step.

**Live demo:** https://local-food-web-topaz.vercel.app/

## Features

- Full-screen image slider with 20 dishes, infinite loop and 5-second autoplay
- Prev / Next buttons and keyboard navigation (← / →)
- Clickable progress indicators generated from the number of slides, plus a horizontal timer bar
- Autoplay pauses while the pointer is over the slider
- 3-second branded preloader
- Detail modal per dish (price, opening hours, speciality, address, Google Maps and WhatsApp links); closes with the × button, a click outside, or `Esc`
- Shortcut links to GoFood, GrabFood and ShopeeFood
- Responsive layout via CSS media queries (breakpoints from 990px down to 360px, plus rules for short screens such as 320×568 and 1024×600)
- Optimised images: AVIF with WebP fallback via `<picture>`, responsive `srcset` for the food photos, explicit `width`/`height`, `fetchpriority="high"` for the first slide and lazy loading for the rest (the neighbouring slides are pre-fetched)
- No third-party requests at runtime: Poppins is self-hosted and the four icons are inline SVG
- Food images that fail to load are hidden instead of showing a broken-image icon
- Accessible controls: real `<button>` elements with labels for Prev/Next, 24×24 px slide indicators and the modal close button, visible keyboard focus; the modal is announced as a dialog, moves focus to its close button, keeps Tab inside and returns focus when closed
- SEO / sharing: meta description, Open Graph + Twitter card tags (1200×630 image), canonical URL, `robots.txt`, `sitemap.xml`, web app manifest with PNG/maskable icons, and a styled `404.html`

> Note: the shop details in `assets/js/modalData.js` (addresses, phone numbers, prices) are sample data.

## Tech Stack

- HTML5, CSS3, vanilla JavaScript (ES6)
- [Poppins](https://fonts.google.com/specimen/Poppins) self-hosted from [`@fontsource/poppins`](https://fontsource.org/fonts/poppins) 5.3.1 (latin subset, weights 400/500/600/700, `font-display: swap`, regular weight preloaded; SIL OFL 1.1, see `assets/fonts/OFL.txt`)
- 4 icons from [Remix Icon](https://remixicon.com/) 4.2.0 (Apache-2.0) inlined as SVG
- [`html-validate`](https://html-validate.org/) for HTML linting
- [`serve`](https://www.npmjs.com/package/serve) for local static hosting
- Deployed on [Vercel](https://vercel.com/) as a static site

## Getting Started

Requirements: Node.js (tested with Node 22) and npm.

```bash
git clone https://github.com/qalvinahmad/local-food-web.git
cd local-food-web
npm install
npm run dev        # serves the site at http://localhost:3000
```

`npm start` does the same thing. Because the site is fully static you can also just open `index.html` in a browser.

`npm run build` / `npm run vercel-build` are no-op placeholders (they only print a message) — there is nothing to compile.

## Project Structure

```
local-food-web/
├── index.html            # Page markup: preloader, 20 slides, nav, detail modal
├── assets/
│   ├── css/style.css     # All styles, animations and responsive rules
│   ├── js/main.js        # Slider, autoplay, keyboard nav, progress bars, modal, preloader
│   ├── js/modalData.js   # Per-dish details shown in the modal (keyed by slide title)
│   ├── images/           # bg-N.{avif,webp} backgrounds, animal-N-<width>.{avif,webp} food cut-outs, og-image.jpg
│   ├── icons/            # favicons, PWA icons, GoFood / GrabFood / ShopeeFood icons (WebP)
│   └── fonts/            # Poppins woff2 files + OFL license
├── 404.html              # Not-found page (same look as the slider)
├── robots.txt, sitemap.xml, manifest.webmanifest
├── .htmlvalidate.json    # html-validate config (recommended preset, no rules disabled)
├── package.json          # npm scripts (serve-based dev server, lint)
├── vercel.json           # Vercel static build config, security and cache headers
└── LICENSE               # MIT license
```

To add a dish, copy a `.slide` block in `index.html`, add its images as AVIF + WebP (backgrounds at their native size, food cut-outs at 400px and up to 800px wide), keep `loading="lazy"` on every slide except the first, and add an entry with the same title to `modalData` in `assets/js/modalData.js`.

## Deployment

The project is deployed on Vercel using `vercel.json`, which publishes every file with the `@vercel/static` builder — no build output directory is needed. Pushing to the production branch of the connected repository triggers a new deployment.

`vercel.json` also sets:

- Security headers on every response: a strict `Content-Security-Policy` (only same-origin scripts, styles, images and fonts; `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`. Because of the CSP, do not add inline `<script>`/`style=""` or third-party assets without updating the policy.
- Cache headers: fonts 1 year (`immutable`), images and icons 30 days, CSS/JS revalidated on every request. If you replace an image, give it a new file name so returning visitors see it.

## Quality checks

```bash
npm install
npm run lint       # html-validate (recommended preset) on index.html and 404.html
```

Results measured on 2026-12-18 against the site served locally with the `vercel.json` headers applied:

| Check | Before (7828c92) | After |
| --- | --- | --- |
| html-validate (recommended, no rules disabled) | 20 errors | 0 errors, 0 warnings |
| Lighthouse desktop — Perf / A11y / Best Practices / SEO (median of 3) | 95 / 96 / 96 / 100 | 100 / 100 / 100 / 100 |
| Lighthouse mobile — Perf / A11y / Best Practices / SEO (median of 3) | 75 / 96 / 96 / 100 | 93 / 100 / 100 / 100 |
| Mobile LCP (median) | 16.5 s | 1.5 s |
| Total page weight on first load | 10,910 KiB | 155 KiB |
| Third-party requests | 3 (Google Fonts, cdnjs) | 0 |
| Console errors / CSP violations (Chromium) | 1 error here (icon CDN blocked by the test sandbox) / no CSP | 0 / 0 |

Lighthouse 13 (`npx lighthouse`, headless Chromium). The mobile Performance score depends heavily on the CPU of the machine running the audit: the runs above were taken on a shared 4-core build host and individual mobile runs ranged from 79 to 99 as the host load changed (desktop was 100 in every run). With real 4x CPU throttling in Chromium the page has no long task after navigation.

Also verified in Chromium: all 20 slides render with their images, Prev/Next wrap around, ←/→ keys, indicator buttons, the modal (focus moves in, Tab is trapped, Esc / × / click outside close it and focus returns) and the WhatsApp/Maps links for every dish; no horizontal overflow at 320, 375, 768 and 1280 px, and no overlap between the slide text and the corner controls from 320×568 up to 1440×900. Screenshots of every slide at 375 and 1280 px before and after the image/icon/font refactor differ by less than 5/255 on average per pixel (image re-encoding); the intended visual changes are the 24 px slide indicators, the delivery icons moving to the top bar on phones and darker Maps/WhatsApp buttons (WCAG AA contrast).

## License

Released under the [MIT License](LICENSE) © 2026 Alvin Ahmad (qalvinahmad).
