# black-friday-deal-finder-01

**Lowball** is a static Black Friday and Cyber Monday deal finder: 32 deals at 9 stores, each with its store link, sale price, usual price, discount, the time its price was checked and where it was read. Each deal also gets an honest verdict (NEW LOW, STRONG PRICE, ROUTINE SALE or INFLATED) backed by dated earlier prices. You can search, filter by category, store, discount and verdict, and sort by best verdict, biggest discount, most dollars saved or lowest price. It works on desktop and phone with no network requests. The evidence trail for every price is in [deals-checked.md](deals-checked.md).

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/baltikano9/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/baltikano9/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and writes `dossier.json` with the vendored make.fun library. To browse the site locally, serve `app/` with any static server, for example `node serve.ts`, then open http://localhost:8080.

## What's inside

| File | Job |
|---|---|
| `app/index.html` | Page shell: masthead, search, filters, results grid, detail view |
| `app/data.js` | The 32 deals with prices, store links, check times, sources, verdicts and price trails |
| `app/filters.js` | Finder state in the URL hash, and pure filter, sort and count functions |
| `app/render.js` | HTML for deal cards, the deal detail page and empty states |
| `app/main.js` | Routing (`#/?…` and `#/deal/<id>`), wiring the controls, drawing the views |
| `app/style.css` | Lowball's look, desktop and phone layouts |
| `deals-checked.md` | Check log: what was fetched, when, and what it showed |
| `shots.json` | The screenshots to take and their URLs |

Prices were checked on 28 Nov 2026 (JST) and can change quickly during Black Friday, so confirm at the store before you buy.

<sub>Entered on [make.fun](https://make.fun/?ref=ftn0yn4s&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
