# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/wahyunp26-source/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/wahyunp26-source/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**HomeLedger** — a complete, working household budget site for one family (the Riveras) and one month (November 2026), built as plain static files that run offline in a desktop or phone browser. Six pages, each reached from the nav, every control functional, every figure computed live from the same ledger:

- **Dashboard** — income, spending, what's left and the savings rate; a six-month cash-flow chart; a spending donut; top categories vs budget; the next bills due; recent activity; goal progress rings.
- **Budget Planner** — eleven categories with editable monthly limits, live progress bars, over-budget warnings, and a 50/30/20 visualiser that compares the rule, the plan and the actuals.
- **Transactions** — the full November ledger (45 entries) with search, category and type filters, running totals, add and delete.
- **Bills & Subscriptions** — nine recurring bills with due dates, per-year costs and a mark-as-paid toggle that keeps the totals honest.
- **Savings Goals** — four goals with progress rings, monthly pace, “funded by” dates and add-a-contribution buttons.
- **Money Tools** — an emergency-fund planner, a “can we afford this?” calculator and a month-end spending-pace projection, all starting from the household's real numbers.

Everything is hand-written HTML, CSS and ES modules under `app/` — no framework, no build step, no network requests. The figures are consistent across pages because they are all derived from the one transaction ledger in `app/data.js`.

## Run it

Preview the site locally (Node 22):

```sh
node serve.ts
# then open http://localhost:8080
```

Build the hand-in output (copies `app/` and `screenshots/` and writes `dossier.json`, the summary the judge reads):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/` — the site itself: `index.html`, `style.css`, and one module per job (`data.js` seed figures, `state.js` derived totals and actions, `format.js`, `charts.js`, one `view-*.js` per page, `main.js` the router).
- `main.ts` — the hand-in program (Node 22, standard library only).
- `serve.ts` — a tiny local preview server.
- `screenshots/` — real renders of the running site, desktop and phone.
- `vendor/makefun-frontend.ts` — the make.fun kit's dossier library, vendored unchanged.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
