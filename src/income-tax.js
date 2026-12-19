/**
 * Pakistan salary income tax — FBR slabs, Tax Year 2025-26 (Finance Act 2025).
 *
 * Mirrors the live tool at https://pakistanbuzz.pk/income-tax-calculator-pakistan/
 * (checked 19 Dec 2026). Slab table as published there:
 *   Up to Rs 600,000            0%
 *   600,001 – 1,200,000         1% of amount exceeding 600,000
 *   1,200,001 – 2,200,000       Rs 6,000 + 11% above 1,200,000
 *   2,200,001 – 3,200,000       Rs 116,000 + 23% above 2,200,000
 *   3,200,001 – 4,100,000       Rs 346,000 + 30% above 3,200,000
 *   Above 4,100,000             Rs 616,000 + 35% above 4,100,000
 * The 9% surcharge on salaried individuals was withdrawn by Finance Act 2025.
 * Estimate only — actual liability varies with allowances and deductions.
 */
import { requireNonNegative, round2 } from './validate.js';

export const SALARY_TAX_SLABS_2025_26 = [
  { upTo: 600_000, baseTax: 0, rate: 0 },
  { upTo: 1_200_000, baseTax: 0, rate: 0.01 },
  { upTo: 2_200_000, baseTax: 6_000, rate: 0.11 },
  { upTo: 3_200_000, baseTax: 116_000, rate: 0.23 },
  { upTo: 4_100_000, baseTax: 346_000, rate: 0.3 },
  { upTo: Infinity, baseTax: 616_000, rate: 0.35 },
];

/**
 * Annual salary income tax.
 * @param {number} annualTaxableIncome Rupees per year.
 * @param {Array} [slabs] Override slabs (same shape) for other tax years.
 * @returns {{annualIncome:number, annualTax:number, monthlyTax:number,
 *            effectiveRatePercent:number, slabIndex:number}}
 */
export function calculateIncomeTax(annualTaxableIncome, slabs = SALARY_TAX_SLABS_2025_26) {
  requireNonNegative(annualTaxableIncome, 'annualTaxableIncome');
  let lowerBound = 0;
  for (let i = 0; i < slabs.length; i++) {
    const slab = slabs[i];
    if (annualTaxableIncome <= slab.upTo) {
      const annualTax = slab.baseTax + slab.rate * (annualTaxableIncome - lowerBound);
      return {
        annualIncome: annualTaxableIncome,
        annualTax: round2(annualTax),
        monthlyTax: round2(annualTax / 12),
        effectiveRatePercent: annualTaxableIncome === 0 ? 0 : round2((annualTax / annualTaxableIncome) * 100),
        slabIndex: i,
      };
    }
    lowerBound = slab.upTo;
  }
  throw new Error('Slabs must end with an Infinity slab');
}

/** Convenience: tax on a monthly salary (annualised, then divided by 12). */
export function monthlySalaryTax(monthlySalary) {
  requireNonNegative(monthlySalary, 'monthlySalary');
  const result = calculateIncomeTax(monthlySalary * 12);
  return { monthlySalary, ...result, monthlyTakeHome: round2(monthlySalary - result.monthlyTax) };
}
