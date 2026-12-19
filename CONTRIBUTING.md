# Contributing to Pakistan Buzz Tools

Thanks for helping. This project open-sources the calculator formulas behind the free tools on [pakistanbuzz.pk](https://pakistanbuzz.pk/tools/). Contributions of all sizes are welcome: a new calculator, a slab update, a test, or Urdu documentation.

## Ground rules

1. **Formulas only.** No price/rate data, no API keys, no scraping code. Market rates (gold, silver, fuel adjustment) are always function inputs.
2. **Cite the rule.** Every module header states the source and year of its formula or slabs (e.g. "FBR Finance Act 2025", "NEPRA S.R.O. 279(I)/2026"). If you cannot verify a slab or rate from an official source, make it a configurable parameter instead of hard-coding a guess.
3. **Pure functions.** A module takes numbers and returns numbers/objects. No DOM, no fetch, no globals.
4. **Validate inputs.** Throw `TypeError` on negative, non-finite or impossible inputs (use the helpers in `src/validate.js`).
5. **Tests are required.** Every module needs a `test/<name>.test.js` with at least 2–3 cases, including an edge case (zero, below threshold, invalid input). Worked examples from official sources make the best test cases.

## Adding a new tool

1. Create `src/<tool-name>.js` with a header comment: what it calculates, the rule/source and year, and the live tool URL if one exists on pakistanbuzz.pk.
2. Export named functions; add them to `src/index.js`.
3. Create `test/<tool-name>.test.js` using `node:test` and `node:assert/strict`.
4. Add a row to the tools table in `README.md`.
5. Run `npm test` — everything must pass. There are no dependencies to install (Node 18+).

Good first issues are labelled [`good first issue`](https://github.com/meet-rafay/pakistan-buzz-tools/labels/good%20first%20issue): adding a remaining live tool, a new city/formula variant, Urdu README sections, or extra test cases.

## Updating tax or tariff slabs

When a new Finance Act or NEPRA notification changes slabs:

1. Update only the slab table constant in the module (e.g. `SALARY_TAX_SLABS_2025_26` in `src/income-tax.js`) and rename it for the new year. Keep the old table exported if it is still useful for past-year calculations.
2. Update the header comment with the new source and year.
3. Update the tests to the new worked examples, and link the official notification in your pull request description.

## Pull requests

- One tool or one fix per PR, with a clear title.
- Describe the source of any formula/slab you add or change.
- Make sure `npm test` passes.

## Questions

Open an issue. Urdu and English are both fine.
