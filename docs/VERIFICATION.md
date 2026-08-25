# Pre-production verification checklist — Chhayas Collection And Boutique

The demo must not be published until every item below is confirmed with the owner.
Each maps to a field in `lib/site.ts`.

| # | Item | Where it lives | Current state |
| - | ---- | -------------- | ------------- |
| 1 | Instagram / social profile URL | `business.social` | Placeholder: *Social Profile — Verify Link* |
| 2 | Opening hours | `business.hours` | `null` — site says "not yet published" |
| 3 | Actual product categories | `collections[]` | Demo categories (New, Ethnic, Occasion, Festive, Party, Designer) |
| 4 | Product catalogue | `products[]` | "Style Ref. 01–08" demo entries |
| 5 | Prices | `products[].price` | `null` — UI shows "Price on request" |
| 6 | Inventory / stock | `products[].availability` | Always "Availability on enquiry" — never asserted |
| 7 | Delivery | — | Not mentioned anywhere on the site |
| 8 | Tailoring / customization | — | Not mentioned anywhere on the site |
| 9 | Appointment availability | — | Not mentioned anywhere on the site |
| 10 | Customer testimonials | `Trust` section | Only the verified 5.0 ★ / 7 reviews figure; no fabricated quotes or names |

## Verified facts in use (do not change without instruction)

- Name: Chhayas Collection And Boutique
- Address: Shop No. 2, 752-A, Ashoka Garden Road, Ashoka Garden, Bhopal, MP 462023
- Phone / WhatsApp: +91 97534 65551 (`whatsappNumber: '919753465551'`)
- Local listing: 5.0 rating, 7 reviews
- Map pin: Google resolves the registered address (confirmed via embedded map during build)

## How to confirm an item

1. Get written confirmation from the owner (screenshot / message).
2. Edit the matching field in `lib/site.ts`.
3. Replace photography in `public/img/` with the boutique's own images
   (keep filenames, or update the `image`/`src` fields accordingly).
4. Run `npm run build` and visually check with `npm run start`.
