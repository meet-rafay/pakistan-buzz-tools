# Pakistan Buzz Tools

Open-source calculator formulas for Pakistan — the calculation logic behind the free tools on [pakistanbuzz.pk](https://pakistanbuzz.pk/tools/), released under the MIT license so Pakistani developers, students and small businesses can reuse verified local formulas instead of rebuilding them from scratch.

Most free calculators online use foreign tax rules or outdated slabs. These modules encode Pakistani rules: FBR salary tax slabs, Hanafi zakat nisab, the PMDC MDCAT aggregate formula, NEPRA electricity tariff slabs, and tola-based gold pricing.

## Tools in this repo

| Module | What it calculates | Live tool |
| --- | --- | --- |
| `src/income-tax.js` | Salary income tax, FBR 2025-26 slabs (Finance Act 2025) | [Income Tax Calculator](https://pakistanbuzz.pk/income-tax-calculator-pakistan/) |
| `src/zakat.js` | Zakat at 2.5% with Hanafi nisab (lower of 7.5 tola gold / 52.5 tola silver) | [Zakat Calculator](https://pakistanbuzz.pk/zakat-calculator/) |
| `src/salary.js` | Monthly take-home pay after tax and deductions | [Salary Calculator](https://pakistanbuzz.pk/salary-calculator-pakistan/) |
| `src/loan-emi.js` | Loan EMI, total payable and total interest | [EMI Calculator](https://pakistanbuzz.pk/personal-loan-emi-calculator-pakistan/) |
| `src/compound-interest.js` | Compound growth with optional monthly contributions | [Compound Interest Calculator](https://pakistanbuzz.pk/compound-interest-calculator-pakistan/) |
| `src/mdcat-aggregate.js` | MDCAT aggregate (PMDC 10/40/50) and NUMS aggregate (50/50) | [MDCAT Aggregate Calculator](https://pakistanbuzz.pk/mdcat-aggregate-calculator/) |
| `src/gpa.js` | GPA / CGPA, credit-hour weighted, configurable grade scale | [All tools](https://pakistanbuzz.pk/tools/) |
| `src/gold.js` | Gold value by tola/gram and karat, with making charges | [Gold Rate Calculator](https://pakistanbuzz.pk/gold-rate-calculator-pakistan/) |
| `src/electricity-bill.js` | Residential bill estimate, NEPRA 2026 slabs, protected/lifeline, FCA, GST, PTV fee | [Electricity Bill Calculator](https://pakistanbuzz.pk/electricity-bill-calculator/) |
| `src/brick.js` | Bricks needed for a wall, configurable brick size and wastage | [Brick Calculator](https://pakistanbuzz.pk/brick-calculator-pakistan/) |

More of the 53 live tools will be added over time — see [CONTRIBUTING.md](CONTRIBUTING.md) if you want to add one.

## Usage

No dependencies. Node 18+ (ES modules), or copy any single file from `src/` into your own project — each module is standalone apart from the tiny shared `src/validate.js` helper.

```js
import { calculateIncomeTax, calculateZakat, calculateMdcatAggregate } from 'pakistan-buzz-tools';

// Rs 150,000/month salary → Rs 72,000/year tax (FBR 2025-26 slabs)
calculateIncomeTax(1_800_000);
// { annualTax: 72000, monthlyTax: 6000, effectiveRatePercent: 4, ... }

// Zakat with today's rates passed in (never hard-coded)
calculateZakat({ goldTola: 2, goldRatePerTola: 435000, cash: 200000, debts: 50000, silverRatePerTola: 5200 });
// { netWealth: 1020000, nisab: 273000, zakatDue: true, zakat: 25500 }

// PMDC aggregate: 10% Matric + 40% FSc + 50% MDCAT
calculateMdcatAggregate({
  matric: { obtained: 1050, total: 1100 },
  fsc: { obtained: 1000, total: 1100 },
  mdcat: { obtained: 150, total: 180 },
});
// { aggregatePercent: 87.5758, ... }
```

## Accuracy notes

- Tax slabs, tariff slabs and formulas cite their source and year in each file header. When FBR or NEPRA revises them, the slab tables are the only thing that changes.
- Market rates (gold, silver, FCA) are always inputs. This repo contains no price data and no API keys.
- Results are estimates for guidance — actual tax liability, DISCO bills and admission merit are decided by FBR, your DISCO and the admitting university.

## Tests

```bash
npm test   # node --test, no dependencies to install
```

## Contributing

Issues and pull requests are welcome — new tools, slab updates when the Finance Act changes, Urdu documentation, and tests. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 Pakistan Buzz / Rafay Waqar. Use it in your own site or app; keep the copyright notice.

The Pakistan Buzz name and logo are not covered by this license and remain the property of Pakistan Buzz. These calculators are for information only and are not tax, legal, or financial advice — always verify figures against the official source (FBR, PTA, NEPRA, PMDC, or your university) before acting on them.
