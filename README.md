# VAULT — Sajid & Majid Goldsmith

Static marketing + catalogue site built with Next.js (App Router, TypeScript), exported
to plain HTML/CSS/JS. No server, no database, no build-time API calls.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # emits ./out — this is the deployable site
npm start        # serves ./out locally to check the real export
```

`npm run build` writes a complete static site to `out/`. Upload that folder to Netlify,
Vercel, Cloudflare Pages, GitHub Pages, or any shared host — nothing else is required.

## Pages

| Route | File |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/shop` | `src/app/shop/page.tsx` |
| `/shop/<slug>` | `src/app/shop/[slug]/page.tsx` (one page per ring) |
| `/about` | `src/app/about/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |
| `/size-guide` | `src/app/size-guide/page.tsx` |
| 404 | `src/app/not-found.tsx` |

---

## The design

The direction is **a jeweller's bench under one lamp**. Three decisions carry it:

**Ground.** Blued black (`--anvil`), not neutral black — the colour sterling actually
sits in. The light sections are a cold paper (`--paper`), never cream. The only warm
thing on the site is `--straw`, the first colour real silver turns as it tarnishes, and
it is used sparingly: eyebrow ticks, the active size, focus rings.

**Type.** One variable family at two widths. Archivo pushed wide (`wdth 118`) is the
display face; the same family pulled narrow (`wdth 78`) is the hallmark/data face for
labels, prices, and specs — the way a stepped band uses one piece of stock at two
profiles. Jost carries running text.

**Motion.** Everything animated is one idea: *light raking across a cut surface*. The
headline gradient sweep, the specular bar crossing a piece as it enters the beam, the
lamp that follows the pointer over the hero and over each card, the button fills that
wipe upward — all the same gesture. Nothing else moves.

### The tray

`src/components/Tray.tsx` is the signature element. The home-page section pins, the row
of rings slides sideways with scroll, and whichever piece is standing in the beam lifts,
brightens, and gives up its weight and price. A gauge under the tray marks each piece's
bench weight and travels with you.

Two things to know if you touch it:

- Travel is measured from `firstChild.offsetLeft` to `lastChild.offsetLeft`, **not**
  `scrollWidth` — a flex row's `scrollWidth` silently drops its end padding, which
  leaves every piece short of the beam.
- The rail's side padding uses `50%`, not `50vw`. `50vw` counts the scrollbar and puts
  every piece a few pixels off centre.

Below 900px, and whenever `prefers-reduced-motion` is set, none of it runs: the rail
becomes an ordinary snap carousel and the page scrolls normally.

### Reveals, and why they can't hide anything permanently

`src/components/Bench.tsx` is the only scroll listener and the only observer on the
site. It gives `[data-reveal]` elements a `data-in` attribute as they enter view, tracks
`--page` for the measurement rail, and sets `data-scrolled` for the nav.

Content that has to *wait* for JavaScript can be content that never arrives, so:

- The stylesheet only hides reveal targets under `[data-js]`, which an inline script in
  `layout.tsx` stamps on `<html>` while the document is still parsing. No script, no
  hiding — the page renders complete.
- That same script starts a 2-second timer. If `Bench` has not reported in by then (a JS
  error, a chunk that never loads), the flag comes off and everything shows.
- Above-the-fold content uses `[data-enter]` instead: plain CSS animations with no
  observer involved, so the hero never waits on hydration.

Add `data-reveal="up"`, `"fade"`, or `"wipe"` to any element to opt it in, and
`style={{ "--d": "120ms" }}` to stagger it.

---

## Where to edit things

**Brand name, phone number, email, Instagram, opening hours** — `src/lib/site.ts`.
Everything reads from this one file, including the WhatsApp links.

> The WhatsApp number is currently the placeholder `923000000000`. Replace
> `contact.whatsapp` (digits only, country code, no `+`) and `contact.whatsappDisplay`
> before going live, or every WhatsApp link will fail.

**Products** — `src/lib/products.ts`. Each entry needs a `slug`, `name`, `price`,
`images`, `alt`, `categories`, a `spec` block (`cut`, `finish`, `stone`, `grams`), and
the three accordion strings. Adding an object here creates its shop card, its tray
position, and its own static page automatically; no routing changes needed.

The `spec` block is not decoration — it fills the bench card on the product page, the
line under each catalogue card, and the gauge under the tray. Keep the numbers true.

**Design system** — `src/app/globals.css`, section 1:

| Token | Value | What it is |
| --- | --- | --- |
| `--anvil` | `#101318` | Page ground, blued black |
| `--bench` | `#171b22` | Raised panels, the ticker, the tray's end card |
| `--sterling` | `#dfe4ea` | Primary text on dark — the metal |
| `--patina` | `#858f9e` | Secondary text on dark |
| `--paper` | `#e6e8ec` | Light section ground, cold |
| `--ink` / `--ink-soft` | `#101318` / `#4a5260` | Text on paper |
| `--straw` | `#cfa64e` | The one accent |

`--edge` aligns full-bleed sections (the hero, the splits, the tray) to the same
vertical as the logo. It subtracts `--sbw`, the scrollbar width, which `Bench` measures —
without that, `100vw` and the centred wrap disagree by about seven pixels.

**Photography** — `public/images/`.

> **These are placeholders.** Every photograph is currently a stock image from Unsplash,
> used to build and check the design. Replace the files with the studio's own shots
> before launch, keeping the same filenames and roughly the same crops (product shots
> read as 4:5, editorial shots as landscape). Nothing in the code needs to change.

## The bag

`src/lib/bag.tsx` is a small client-side cart kept in `localStorage`. There is no
payment processing — "Confirm on WhatsApp" opens a chat pre-filled with the order lines,
sizes, and total. Same for the contact form: it composes a WhatsApp or email message
rather than posting anywhere.

If you later want real online payment, that requires a backend and this site would need
to stop being a static export.

## Quality floor

- **No JavaScript, reduced motion, or under 900px** — the tray drops to a swipeable
  catalogue strip, reveals never hide anything, and the mobile nav falls back to inline
  links instead of a sheet that cannot open. Verified by forcing each path.
- **Keyboard** — visible focus throughout; tabbing into the tray scrolls the page to the
  piece rather than leaving focus off-screen. Escape closes the bag and the lightbox.
- **Contrast** — every text token checked against its ground at 4.5:1 or better.

Breakpoints are at 1320px (the rail appears), 1080px, 900px, and 560px. They were
authored and reviewed but **not** opened on a real handset in this pass — worth ten
minutes in device emulation before launch, particularly the tray strip and the nav
sheet.
