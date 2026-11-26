# Hearth Ledger — Household Budget Planner

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/oxrhein/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/oxrhein/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

An original, offline household budget site for the fictional Alvarez family
of four — built for the [make.fun "Make the best household budget site" bounty](https://make.fun/c/best-household-budget-site-20261126-1457).

## What it is

A working budget planner that runs entirely from its own static files, on a
desktop and on a phone, with no network request. Every figure is sample data
you can edit — add an expense, move a slider, fund a goal, and the whole
month updates.

**Six sections, each reached from the top nav:**

- **Dashboard** — the month at a glance: income, spending, savings and what is
  left, a donut chart of where the money went, a six-month spending trend,
  biggest categories, bills still to pay, and a quick add-expense form.
- **Planner** — the monthly plan with editable income and category budgets,
  a live 50/30/20 split with a plain-words verdict, and one-click
  "Apply the 50/30/20 split".
- **Expenses** — all 32 November expenses with category filters, search,
  per-category spending vs plan, add and delete.
- **Goals** — four savings goals (emergency fund, summer vacation, next family
  car, college fund) with progress bars, months-to-go estimates and
  one-click contributions.
- **Bills** — ten recurring bills in due-date order with paid toggles, totals
  and a next-due callout, plus an add-a-bill form.
- **Guide** — the 50/30/20 rule in plain words, six budgeting habits, and an
  honest six-month income/spending/savings table.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library.

## Files

| File | Job |
| --- | --- |
| `app/index.html` | Page shell, header nav, footer |
| `app/style.css` | The whole design system |
| `app/data.js` | The Alvarez household's sample data |
| `app/charts.js` | SVG donut / bar charts and money formatting |
| `app/views.js` | The six pages and their controls |
| `app/main.js` | Router, state, localStorage persistence |
| `main.ts` | The hand-in program |
| `serve.ts` | Local static server for testing |

## License

MIT — see [LICENSE](LICENSE).
