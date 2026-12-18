# Jajan.cfd — Local Food of Semarang

> 🇮🇩 Situs katalog jajanan khas Semarang dalam bentuk slider layar penuh, lengkap dengan detail harga, jam buka, lokasi, dan tautan WhatsApp.

Jajan.cfd is a lightweight static website that showcases 20 local dishes and snacks from Semarang, Indonesia (Lumpia, Bandeng Presto, Wingko Babat, Soto Bangkong, and more). Each dish is presented as a full-screen slide with a background photo, a cut-out food image and a short description. A "Selengkapnya" (details) button opens a modal with price range, opening hours, speciality, address, a Google Maps link and a WhatsApp contact link. It is built with plain HTML, CSS and vanilla JavaScript — no framework and no build step.

**Live demo:** https://local-food-web-topaz.vercel.app/

<p align="center">
  <img src="docs/showcase/promo.gif" alt="Jajan.cfd walkthrough: preloader, dish slides, detail modal" width="800">
</p>

| | | |
| --- | --- | --- |
| ![Slide: Lumpia Pak Ngadi](docs/showcase/preview-1.png) | ![Slide: Soto Bangkong](docs/showcase/preview-2.png) | ![Detail modal: Lumpia Pak Ngadi](docs/showcase/preview-3.png) |
| ![Slide: Bandeng Presto](docs/showcase/preview-4.png) | ![Detail modal: Soto Bangkong](docs/showcase/preview-5.png) | ![Slide: Nasi Goreng Babat](docs/showcase/preview-6.png) |

Captured from the real site (production files served locally, Chromium, 1440×900). Full-resolution images and the promo video (MP4) are in the [Google Drive showcase folder](https://drive.google.com/drive/folders/1bsLxc-HVerT1XY9ANS6LtP35PO16RgbD).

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

## Screenshots

**Desktop (1440×900)**

| | |
| --- | --- |
| <img src="docs/showcase/screenshots/01-desktop-preloader.png" alt="Preloader"><br>Preloader | <img src="docs/showcase/screenshots/02-desktop-slide-lumpia.png" alt="Slide — Lumpia Pak Ngadi"><br>Slide — Lumpia Pak Ngadi |
| <img src="docs/showcase/screenshots/03-desktop-slide-soto.png" alt="Slide — Soto Bangkong"><br>Slide — Soto Bangkong | <img src="docs/showcase/screenshots/04-desktop-slide-bandeng.png" alt="Slide — Bandeng Presto"><br>Slide — Bandeng Presto |
| <img src="docs/showcase/screenshots/05-desktop-slide-wingko.png" alt="Slide — Wingko Babat"><br>Slide — Wingko Babat | <img src="docs/showcase/screenshots/06-desktop-slide-nasi-goreng-babat.png" alt="Slide — Nasi Goreng Babat"><br>Slide — Nasi Goreng Babat |
| <img src="docs/showcase/screenshots/07-desktop-slide-tahu-susu.png" alt="Slide — Tahu Susu"><br>Slide — Tahu Susu | <img src="docs/showcase/screenshots/08-desktop-detail-lumpia.png" alt="Detail modal — Lumpia Pak Ngadi"><br>Detail modal — Lumpia Pak Ngadi |
| <img src="docs/showcase/screenshots/09-desktop-detail-soto.png" alt="Detail modal — Soto Bangkong"><br>Detail modal — Soto Bangkong | <img src="docs/showcase/screenshots/10-desktop-404.png" alt="404 page"><br>404 page |

**Mobile (390×844)**

| | | |
| --- | --- | --- |
| <img src="docs/showcase/screenshots/11-mobile-slide-lumpia.png" alt="Slide — Lumpia" width="240"><br>Slide — Lumpia | <img src="docs/showcase/screenshots/12-mobile-slide-soto.png" alt="Slide — Soto" width="240"><br>Slide — Soto | <img src="docs/showcase/screenshots/13-mobile-slide-bandeng.png" alt="Slide — Bandeng" width="240"><br>Slide — Bandeng |
| <img src="docs/showcase/screenshots/14-mobile-detail-lumpia.png" alt="Detail — Lumpia" width="240"><br>Detail — Lumpia | <img src="docs/showcase/screenshots/15-mobile-detail-soto.png" alt="Detail — Soto" width="240"><br>Detail — Soto | <img src="docs/showcase/screenshots/16-mobile-404.png" alt="404 page" width="240"><br>404 page |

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
├── docs/showcase/        # README promo GIF, previews and screenshots (excluded from deploys by .vercelignore)
├── .htmlvalidate.json    # html-validate config (recommended preset, no rules disabled)
├── package.json          # npm scripts (serve-based dev server, lint)
├── vercel.json           # Vercel static build config, security and cache headers
├── .vercelignore         # keeps docs/ and node_modules/ out of deployments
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

Results measured on 2026-12-18 against the site served locally (the earlier runs with the `vercel.json` headers applied; the final idle Lighthouse run with plain `npx serve`):

| Check | Before (6a8aca9) | After |
| --- | --- | --- |
| html-validate (recommended, no rules disabled) | 20 errors (59 on `main` 3331b05) | 0 errors, 0 warnings |
| Lighthouse desktop — Perf / A11y / Best Practices / SEO (median of 3) | 95 / 96 / 96 / 100 | 100 / 100 / 100 / 100 |
| Lighthouse mobile — Perf / A11y / Best Practices / SEO (median of 3) | 75 / 96 / 96 / 100 | 100 / 100 / 100 / 100 |
| Mobile LCP (median) | 16.5 s | 1.3 s |
| Total page weight on first load | 10,910 KiB | 155 KiB |
| Third-party requests | 3 (Google Fonts, cdnjs) | 0 |
| Console errors / CSP violations (Chromium) | 1 error here (icon CDN blocked by the test sandbox) / no CSP | 0 / 0 |

Lighthouse 13 (`npx lighthouse`, headless Chromium). The mobile Performance score depends on the CPU of the machine running the audit: on a busy shared build host individual mobile runs ranged from 79 to 99 (median 93); the "After" figures are a final sequential run on the same host while idle (load average < 1), where all three mobile and all three desktop runs scored 100 in every category. With real 4x CPU throttling in Chromium the page has no long task after navigation.

Also verified in Chromium: all 20 slides render with their images, Prev/Next wrap around, ←/→ keys, indicator buttons, the modal (focus moves in, Tab is trapped, Esc / × / click outside close it and focus returns) and the WhatsApp/Maps links for every dish; no horizontal overflow at 320, 375, 768 and 1280 px, and no overlap between the slide text and the corner controls from 320×568 up to 1440×900. Screenshots of every slide at 375 and 1280 px before and after the image/icon/font refactor differ by less than 5/255 on average per pixel (image re-encoding); the intended visual changes are the 24 px slide indicators, the delivery icons moving to the top bar on phones and darker Maps/WhatsApp buttons (WCAG AA contrast).

## License

Released under the [MIT License](LICENSE) © 2026 Alvin Ahmad (qalvinahmad).
