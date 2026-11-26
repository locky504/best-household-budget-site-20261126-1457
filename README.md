# Hearth & Ledger — Household Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/locky504/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/locky504/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site for the fictional Alvarez family (Maya, Daniel, Sofia, Leo and Biscuit the dog), built from scratch for the make.fun “best household budget site” bounty. It runs entirely in the browser from static files — no account, no network requests, no tracking — on desktop and on a phone.

## What it does

- **Dashboard** — November at a glance: income, spending, money left over and the savings rate, a spending-by-category donut, the biggest categories, the latest transactions, and a quick-add form.
- **Transactions** — the full November ledger with category filter and text search, add and delete; every total on the site updates at once. A “Reset demo data” button restores the original figures.
- **Budgets** — one monthly limit per category with live progress bars, over-budget and almost-full warnings; edit any limit and save.
- **Reports** — pick October or November to compare income against spending, see the biggest single expenses, and a per-category table with budget standing.
- **Goals** — three savings goals (emergency fund, family vacation, a replacement car) with progress bars; add funds to a goal or start a new one.

All figures are computed live from the transaction list in `app/data.js`, and edits persist in the browser's localStorage.

## Run it

Serve `app/` with any static server, or run the hand-in program (Node 22, standard library only):

```sh
node serve.ts
# open http://localhost:8080
```

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Files

- `app/` — the site: `index.html`, `style.css`, `main.js` (router), `views.js` (pages), `store.js` (state + maths), `charts.js` (inline SVG charts), `data.js` (seed records)
- `main.ts` — hand-in program
- `serve.ts` — tiny local static server
- `screenshots/` — real renders of the site (desktop dashboard, transactions, phone budgets, reports)
- `vendor/makefun-frontend.ts` — the kit's library, unchanged

---

Entered on [make.fun](https://make.fun/?ref=dvanqqs1&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards
