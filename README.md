# ReThread Vintage

A one-of-one vintage / thrift clothing marketplace. Static HTML/CSS/JS, ready for GitHub Pages (no build step, no framework, no external requests beyond the bundled photographs).

## Pages

`index` · `shop` (the rail) · `product?id=` · `sellers` · `seller?id=` · `sell` (consignment) · `drops` (Friday Drop) · `alterations` · `checkout` · `login` · `signup` · `forgot` · `dashboard` · `about` · `contact` · `faq`

Each page is a small HTML shell (`data-page` attribute) rendered by `app.js` with `style.css` — the same house architecture as the other projects in this collection.

## What's inside

- **30 one-of-one pieces** across denim & workwear, dresses, outerwear, knitwear, tees & sweatshirts, skirts & trousers and accessories, from **8 independent vintage sellers**. Every piece carries era/decade + year, condition grade (A+/A/B/C) with honest flaws, label size + modern fit estimate, flat measurements, fabric, colour, price vs. new-equivalent comparison, provenance story and dating clues (label / zipper / stitching).
- **Shop** with search and filters (category, era, grade, size, colour, max price, seller) plus five sort orders; wishlist hearts; compare up to 3 pieces side by side.
- **One-of-one logic:** adding a piece to the bag holds it for 20 minutes with a live countdown; held pieces are marked everywhere; checkout marks pieces SOLD, removes them from the rail permanently (persisted), and adds them to the "Just sold" section.
- **Offers:** make an offer on any piece; the seller accepts (≥85% of asking, piece held at offer price), counters (midpoint, acceptable from the dashboard), or declines — all stored.
- **Sellers:** follow rails, message sellers (replies stored in dashboard), seller pages with reviews and their live pieces.
- **Sell / consign:** payout estimator (category × label tier × grade × age) and a listing form that publishes straight onto the rail and into the dashboard, with delisting.
- **Alterations:** 8-service price menu, booking with computed ready date and reference, tracked in the dashboard.
- **Friday Drop:** live countdown to the next Friday 7pm, preview rail, notify-me signup.
- **Style quiz:** 4 questions → era verdict with recommended pieces.
- **Checkout:** promo codes (`RETHREAD10`, `FIRSTTHREAD`, `RAILFRIEND`), shipping options, card-format validation (never stored), ThreadPoints earning (1 pt/$1, 500 pts = $10 credit, redeemable in dashboard).
- **Accounts:** signup / login / forgot-password with reset code / logout. Passwords are stored only as salted iterated hashes in `localStorage`, never in plain text and never sent anywhere.
- **Dashboard tabs:** orders, wishlist, offers, messages, following, my listings/consignments, alterations, ThreadPoints, profile/settings.
- Dark/light theme toggle (persisted), toast notifications, form validation throughout, fully phone-responsive.

All state persists in the browser under the `rethread_v1` localStorage key.

## Images

34 photographs from Pexels (free licence), downloaded and resized locally — see `images/SOURCES.md` for file-by-file subjects and photo-page URLs. No hotlinks.

## Design

Warm thrift-editorial: cream, rust/terracotta, olive and ink; Georgia serif display with a clean sans; swing-tag price labels, era tiles (60s–00s), stitched/dashed detailing. Original CSS, system font stacks only.
