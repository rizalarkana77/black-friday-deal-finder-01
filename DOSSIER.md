# Friday Verdict — Dossier

Entry for make.fun competition `black-friday-deal-finder-01`
("Build the best real Black Friday deal finder", $250, deadline
2026-11-29T00:42:00Z). Free entry (entryFeesUsd 0.00, verified against
`GET https://make.fun/api/competitions` on 2026-11-28).

## What was built

A static deal-finder site in `app/` (index.html + style.css + app.js +
deals.js), no build step and no network requests, plus `main.ts` (Node 22)
which hands it in by copying `app/` and `screenshots/` to the output
directory and writing `dossier.json` with the vendored make.fun library.
`vendor/makefun-frontend.ts` is the kit file, copied unchanged.

## How the deals were found and checked

On 2026-11-28 the agent read five live deals sources and kept only deals
where the source showed the product, the store, a sale price and a usual
price:

1. **PC Guide** — "Black Friday deals LIVE 2026" (page crawled
   2026-11-28T01:02Z; "Prices correct as of November 27th, 2026").
   Tech: TVs, monitors, laptops, PC parts, phones. Store: Amazon.
2. **GaGadget** — "40 Best Black Friday Deals of 2026" (crawled
   2026-11-28T01:03Z; "All prices were re-checked on November 27 … against
   Amazon's price history"). TVs, robot vacuums, smart home, audio, gaming,
   e-readers, power. Store: Amazon. This source also states per-deal
   price-history facts ("matches the lowest Amazon price on record",
   "was about $5 cheaper in June") — those are kept verbatim as each deal's
   `note` / `recordLow` / `caveat` fields.
3. **ComicBook.com** — "Best Black Friday Video Game Deals 2026"
   (published 2026-11-27T20:40Z). Console games at Amazon; PC games at
   Fanatical (the page's PC section is Fanatical publisher sales).
4. **TradingView News / Benzinga** — "Black Friday 2026 Tech Deals"
   roundup. Best Buy, Walmart, Target and B&H Photo deals with
   "down $X / down from $Y" prices.
5. **Live-checked roundup** — a roundup whose description states every
   price was "checked LIVE on the store's own page on Friday, November 27,
   2026", with direct Walmart product URLs (`walmart.com/ip/…`), which are
   used verbatim as those deals' store links.

Result: **72 deals, 6 stores, 13 categories**, average cut 44%, total
listed savings $21,554. Every deal's `checkedAt` is `2026-11-28T01:05:00Z`
— the moment the agent verified it against the source above — and the site
renders it in WIB and UTC.

### Store links

- Where a source published the exact store product page, the link is that
  page (e.g. the Walmart `/ip/` URLs and one Amazon `/dp/` URL captured
  from PC Guide's outbound link).
- Otherwise the link is the store's own search for the exact product name
  (Amazon `/s?k=`, Walmart `/search?q=`, Best Buy `searchpage.jsp?st=`,
  Target `/s?searchTerm=`, Fanatical `/en/search?search=`, B&H
  `/c/search?Ntt=`). No product page, price or link was invented: every
  product, store and price pair above was shown by one of the five sources
  when checked.

## The verdict ("is it really a deal?")

Computed in `app/app.js` (`verdictOf`) from three inputs only:

1. **Depth of cut** — `(usual − sale) / usual`.
2. **`recordLow`** — the source said the price is at/matching the lowest on
   record.
3. **`caveat`** — the source said the item was cheaper before, or that its
   usual/list price is rarely the street price.

Rules, in order:

| Verdict | Condition |
| --- | --- |
| Check first | `caveat` is set (note on the card explains why) |
| Real deal — record low | `recordLow` and cut ≥ 30% |
| Real deal | cut ≥ 40%, no caveat |
| Good deal | cut ≥ 25% |
| Modest cut | cut < 25% |

24 of the 72 deals earn "Real deal — record low"; 6 carry a "Check first"
caveat taken from their source (Echo Spot, Fire TV Stick 4K Plus,
Logitech G502 HERO, iRobot Roomba 105, LG UltraGear 32GX850A,
Kindle Paperwhite, LG 65" B6 OLED).

## Screenshots

Real renders of the site's own code, taken with headless Chromium against
`node serve.ts`:

1. `screenshots/1-home.png` — desktop home, biggest discounts first.
2. `screenshots/2-tvs-filtered.png` — category TVs + 40% minimum, sorted
   by biggest saving.
3. `screenshots/3-search-oled.png` — search "oled".
4. `screenshots/4-phone-record-lows.png` — phone viewport (390×844),
   verdict filter "Real deal — record low".

## Design notes

Original name, text and visuals ("Friday Verdict", checkmark mark drawn as
inline SVG, dark theme with amber accents, system fonts). No other site's
brand, text or images are used; product photos are deliberately omitted so
the site makes zero network requests.
