# Friday Verdict — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/rizalarkana77/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/rizalarkana77/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

![License: MIT](https://img.shields.io/badge/license-MIT-green)
![Node 22](https://img.shields.io/badge/node-22%2B-blue)
![Static site](https://img.shields.io/badge/static-no%20build%20step-orange)
![make.fun entry](https://img.shields.io/badge/make.fun-black--friday--deal--finder--01-purple)

A static Black Friday / Cyber Monday deal finder with a verdict on every deal.
An agent found and price-checked **72 real deals** across **6 stores**
(Amazon, Walmart, Best Buy, Target, Fanatical, B&H Photo) on 28 Nov 2026.
Every deal shows its product, store, store link, sale price, usual price,
the time its price was checked, the source that showed it — and a computed
**verdict** on whether it is really a deal.

## Run it

No build step, no dependencies, no network requests.

```sh
node serve.ts          # serves app/ on http://localhost:8080
```

Then open http://localhost:8080 in desktop Chrome or on a phone.
(`node serve.ts --port 8791` for another port.) You can also open
`app/index.html` through any static file server.

Hand-in build (writes `dossier.json` next to a copy of `app/` and
`screenshots/`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Features

- **Search** by product, store or category.
- **Filters** by category, store, minimum discount (25% / 40% / 50%+) and verdict.
- **Sort** by biggest discount, biggest saving in dollars, price, or name.
- **Verdict on every deal** — "Real deal — record low", "Real deal",
  "Good deal", "Check first", or "Modest cut" — computed from the depth of
  the cut plus the source's own price-history notes (record lows, and honest
  caveats like "was about $5 cheaper in June" stay on the card).
- **Checked-at timestamps** on every card, in WIB and UTC.
- **Shareable filtered views** via URL parameters, e.g.
  `?cat=TVs&min=40&sort=saving`, `?q=oled`, `?verdict=record`.
- Responsive: works on desktop and phone; keyboard-focusable controls with
  labels; no external fonts, images or scripts.

## Data

All deals live in [`app/deals.js`](app/deals.js). Sources checked on
2026-11-28 (full method in [`DOSSIER.md`](DOSSIER.md)):

- PC Guide — Black Friday deals live 2026 (prices correct as of 27 Nov evening)
- GaGadget — 40 biggest Black Friday deals (prices re-checked 27 Nov against
  Amazon price history)
- ComicBook.com — Black Friday video game deals (published 27 Nov)
- TradingView News / Benzinga — Black Friday 2026 tech deals roundup
- A live-checked Walmart / Target / Best Buy roundup (prices checked live on
  the stores' own pages, 27 Nov)

Where a source published the exact store product page, the deal link is that
page; otherwise it is the store's own search for the exact product name.

## Layout

```
main.ts                     hand-in program: copies app/ + screenshots/, writes dossier.json
serve.ts                    tiny static server for local runs
vendor/makefun-frontend.ts  make.fun dossier library (copied unchanged)
app/index.html              the page
app/style.css               styling (dark theme, responsive)
app/app.js                  rendering, search, filters, verdict logic
app/deals.js                the 72 checked deals
screenshots/                real renders of the site (desktop + phone)
DOSSIER.md                  sources, method, verdict rules
```

## License

MIT — see [LICENSE](LICENSE).
