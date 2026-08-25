# CHHAYAS — THE STYLE EDIT

A premium, fashion-editorial demo website for **Chhayas Collection And Boutique**,
Ashoka Garden, Bhopal. Built as a digital fashion showroom + WhatsApp-first enquiry
platform.

**Stack:** Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion
**Design language:** Cormorant Garamond (display) + Manrope (body), palette of deep
plum / dark chocolate / ivory / warm beige / dusty rose / muted champagne.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve production build
npm run typecheck  # tsc --noEmit
```

## Architecture

| Path | Purpose |
| --- | --- |
| `lib/site.ts` | **The single editable source of truth** — business info, WhatsApp templates, collections, lookbook, products, copy, verification checklist. |
| `app/layout.tsx` | SEO metadata, Open Graph, LocalBusiness JSON-LD, fonts. |
| `components/` | `Navbar`, `FullscreenMenu`, `Hero`, `CollectionShowcase`, `FeaturedLook`, `NewLooksRail`, `Lookbook`, `ProductGrid` (+ quick view), `EnquiryForm`, `About`, `Trust`, `SocialSection`, `LocationSection`, `FinalCTA`, `Footer`, `WhatsAppCTA`, `Preloader`, motion primitives. |
| `public/img/` | Photography. Swap files in place (same filename) to publish the boutique's real campaign imagery. |

## Editing guide (no component code needed)

Everything below lives in `lib/site.ts`:

- **Collections** — `collections[]` (title, oversized display word, blurb, image, alt).
- **Lookbook** — `looks[]` (`src`, caption, `orientation` + `span` drive the magazine layout).
- **Products** — `products[]`. `price` must stay `null` until the boutique confirms
  pricing; `availability` must never assert stock ("Availability on enquiry").
- **Filters** — `productFilters[]`.
- **Social** — `business.social`. Set `url` + `verified: true` only once the real
  profile is confirmed; until then the site shows *Social Profile — Verify Link*
  and never invents a handle.
- **Hours** — `business.hours` is `null`; the site intentionally says hours are not
  published instead of guessing.
- **Copy** — `copy` object for hero, featured, about and CTA statements.

## Verification status (demo → production)

Verified and shipped: name, address, phone/WhatsApp, 5.0 rating / 7 reviews,
map pin (Google resolves the registered address), message templates.

**Must be verified before production** (see `docs/VERIFICATION.md`): social profile,
opening hours, real categories, catalogue, prices, inventory, delivery, tailoring,
appointments, testimonials.

## Performance & accessibility

AVIF/WebP via `next/image` (hero: 130 KB JPEG → 43 KB AVIF @828w), lazy loading,
responsive `sizes`, viewport-only animation (`whileInView` + IntersectionObserver),
`prefers-reduced-motion` honoured everywhere, skip link, labelled dialogs/viewers,
keyboard support (Esc/arrows) in menu, lookbook viewer and quick view.
