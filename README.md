# Nashnaal Electronics (NE) — Website

Static marketing site for **Nashnaal Electronics (NE)**, an authorized Hikvision
distributor and retailer in Nairobi, Kenya (CCTV, access control, video intercom,
public-address systems).

Rebuilt from a single compiled design-tool export into a clean, maintainable,
hostable static site with real SEO, mobile responsiveness, accessibility, and an
immersive scroll experience.

## Pages
| File | Purpose |
|------|---------|
| `index.html` | Home — hero, category marquee, featured spotlights, innovations, trust, services teaser, testimonials, about teaser, offers, CTA |
| `products.html` | Full 128-item Hikvision catalog with category filter (`?cat=`), text search, and per-product WhatsApp enquiry links |
| `services.html` | Installation, maintenance, consultation, bulk supply + process steps |
| `about.html` | Company story, animated stats, category breakdown, trust badges |
| `contact.html` | Phone / WhatsApp / email / hours + an enquiry form that composes a WhatsApp message |
| `world.html` | **NE World** — an immersive scroll-scrubbed tour built on the [scroll-world](https://github.com/oso95/scroll-world) engine (stills mode) |

## Structure
```
assets/
  css/styles.css        shared design system (tokens, components, responsive)
  js/site.js            shared: mobile nav, scroll reveal, progress bar
  js/home.js            home: live clock, category marquee, stat counters, hero parallax
  js/products-page.js   catalog filter + search + render
  js/products.js        product data (128 items) + CATEGORIES  [reused from source bundle]
  js/reveal-fx.js       original reveal helpers [kept for provenance]
  js/scrub-engine.js    scroll-world engine, vendored (stills mode)
  fonts/inter-*.woff2   self-hosted Inter
  img/*                 logo + hero + spotlight/innovation imagery
```

## Local preview
```
python3 -m http.server 8099
# open http://localhost:8099/index.html
```
No build step — plain HTML/CSS/JS.

## Notes
- **Brand mark:** the visible brand is **NE Electronics** — a clean `assets/img/logo.svg`
  wordmark (camera-lens badge + "NE / ELECTRONICS"), replacing the old raster logo that
  read "National". The full legal name "Nashnaal Electronics" is kept only in SEO metadata
  (`index.html` `meta[name=author]` and the JSON-LD `alternateName`) so search still
  associates it.
- **Product images:** cards show the real photo at `assets/img/products/NNN.png` when
  present, and fall back to a category-accented gradient tile with a category emoji when
  not. The page probes `001.png` once and enables photos automatically. The authoritative
  photos live in the Claude Design project's `deploy/images/` — see
  `assets/img/products/README.md` for how to drop them in (they can't be bulk-copied
  through the Design MCP, which reads one file at a time into context).
- **scroll-world runs in stills mode.** Its flagship scroll-scrubbed *video* flight
  requires the Higgsfield CLI + ffmpeg + credits to generate assets; those weren't
  available at build time. `world.html` uses the real engine with cross-dissolving
  scene stills and is video-upgradeable later by adding `clip`/`clipMobile` URLs per
  section (see comments in `world.html` / upstream `pipeline.md`).
- The two spotlight JPEGs are ~1 MB each; consider recompressing when image tooling
  is available.
