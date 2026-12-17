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
- Responsive layout via CSS media queries (breakpoints from 990px down to 400px)
- Food images that fail to load are hidden instead of showing a broken-image icon
- Accessible controls: real `<button>` elements with labels for Prev/Next, slide indicators and the modal close button, visible keyboard focus, and the modal is announced as a dialog
- SEO / sharing: meta description, Open Graph + Twitter card tags, canonical URL and an SVG favicon

> Note: the shop details in `assets/js/modalData.js` (addresses, phone numbers, prices) are sample data.

## Tech Stack

- HTML5, CSS3, vanilla JavaScript (ES6)
- [Remix Icon](https://remixicon.com/) v4.2.0 (pinned, from cdnjs) and Google Fonts Poppins (weights 300–700, `display=swap`), both loaded with `<link>` tags in `index.html`. Icons are decorative (`aria-hidden`) and every icon sits next to a text label, so the UI still works if the icon CDN is unavailable. No Subresource Integrity hash is set for Remix Icon yet.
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
│   ├── images/           # bg-*.jpg backgrounds and animal-*.png food cut-outs
│   └── icons/            # favicon.svg and GoFood / GrabFood / ShopeeFood icons
├── package.json          # npm scripts (serve-based dev server)
├── vercel.json           # Vercel static build config
└── LICENSE               # MIT license
```

To add a dish, copy a `.slide` block in `index.html` and add an entry with the same title to `modalData` in `assets/js/modalData.js`.

## Deployment

The project is deployed on Vercel using `vercel.json`, which publishes every file with the `@vercel/static` builder — no build output directory is needed. Pushing to the production branch of the connected repository triggers a new deployment.

## Quality checks

```bash
npx html-validate index.html
```

The only remaining html-validate findings are `no-inline-style` for the per-slide `background-image` styles, which are kept inline on purpose so each slide stays self-contained. The layout has been checked at 375px and 1280px wide (no horizontal overflow; Prev/Next, keyboard arrows, indicators and the detail modal all work).

## License

Released under the [MIT License](LICENSE) © 2026 Alvin Ahmad (qalvinahmad).
