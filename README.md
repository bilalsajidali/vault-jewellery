# VAULT — By Sajid & Majid Goldsmith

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

## Where to edit things

**Brand name, phone number, email, Instagram, opening hours** — `src/lib/site.ts`.
Everything on the site reads from this one file, including the WhatsApp links.

> The WhatsApp number is currently the placeholder `923000000000`. Replace
> `contact.whatsapp` (digits only, country code, no `+`) and `contact.whatsappDisplay`
> before going live, or every WhatsApp link will fail.

**Products** — `src/lib/products.ts`. Each entry needs a `slug`, `name`, `price`,
`images` (paths under `public/images/`), `alt`, `categories`, and the three accordion
strings. Adding an object here creates its shop card and its own static page
automatically; no routing changes needed.

**Design system** — `src/app/globals.css`. Section 1 holds the tokens:

| Token | Value | Name |
| --- | --- | --- |
| `--charcoal` | `#19191b` | Charcoal |
| `--graphite` | `#4b4b50` | Graphite |
| `--steel` | `#aeb3ba` | Brushed Steel |
| `--bone` | `#ece7dd` | Bone |
| `--oxblood` | `#5c2430` | Oxblood |

Type is Oswald (display, uppercase) + Jost (body), self-hosted at build time via
`next/font` — no Google Fonts request at runtime. Component classes (`.btn`,
`.eyebrow`, `.facet-divider`, `.p-card`, …) are ported verbatim from
`vault-website-blueprint.html` so the built site matches the blueprint.

**Photography** — `public/images/`. Extracted from the blueprint; replace the files
with the same names to swap them without touching code.

## The bag

`src/lib/bag.tsx` is a small client-side cart kept in `localStorage`. There is no
payment processing — "Confirm on WhatsApp" opens a chat pre-filled with the order
lines, sizes, and total. Same for the contact form: it composes a WhatsApp or email
message rather than posting anywhere.

If you later want real online payment, that requires a backend and this site would
need to stop being a static export.
