<p align="center"><img src="assets/icon.png" width="96" alt="Jajan.cfd icon" /></p>

# Jajan.cfd

Static showcase website for 20 local dishes and snacks from Semarang (Lumpia, Soto Bangkong, Bandeng Presto, Wingko Babat and more), presented as a full-screen image slider. Each dish opens a detail modal with price range, opening hours, speciality, address, Google Maps and WhatsApp links. Built with plain HTML, CSS and vanilla JavaScript — no framework, no build step, no third-party requests.

**[Live demo](https://local-food-web-topaz.vercel.app/)**

## Preview

| | | |
|---|---|---|
| <img src="assets/previews/preview-1.png" alt="Jajan.cfd preview 1" /> | <img src="assets/previews/preview-2.png" alt="Jajan.cfd preview 2" /> | <img src="assets/previews/preview-3.png" alt="Jajan.cfd preview 3" /> |
| <img src="assets/previews/preview-4.png" alt="Jajan.cfd preview 4" /> | <img src="assets/previews/preview-5.png" alt="Jajan.cfd preview 5" /> | <img src="assets/previews/preview-6.png" alt="Jajan.cfd preview 6" /> |

[Watch the promo video](https://drive.google.com/file/d/1acfwDRPiWdzj6DyYpsSc93epoIDyl0hu/view)

## Features

- Full-screen slider of 20 Semarang dishes with infinite loop, 5-second autoplay, Prev/Next buttons, arrow-key navigation and clickable progress indicators
- Detail modal per dish: price range, opening hours, speciality, address, Google Maps and WhatsApp links (accessible dialog with focus trap and Esc to close)
- Shortcut links to GoFood, GrabFood and ShopeeFood
- Responsive layout from 320 px phones to wide desktops, AVIF/WebP images with lazy loading and a self-hosted Poppins font
- Strict CSP and security headers on Vercel, plus 404 page, robots.txt, sitemap and web app manifest

## Tech stack

JavaScript · CSS · Vercel

## How it works

1. The page is plain HTML, CSS and JavaScript, with no build step and no server.
2. The slideshow at the top moves on by itself every five seconds, and the buttons restart that timer.
3. Price, opening hours, address and order links for each dish are kept in one file, `assets/js/modalData.js`.
4. Choosing a dish opens a window filled from that file, with links to the map and to food delivery services.

To add a dish, add an entry to `modalData.js` and a card in `index.html`.

## Documentation

- [Documentation](docs/README.md): features, platforms and how to try it
- [Changelog](CHANGELOG.md): what changed and when

## License

The code is available under the [MIT License](LICENSE).

The license does not cover third-party files in this repository: the food photos, the fonts, and the GoFood, GrabFood and ShopeeFood logos, which belong to their owners.
