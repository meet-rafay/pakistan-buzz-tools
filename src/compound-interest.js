/**
 * Compound interest — standard formula A = P(1 + r/n)^(nt), with an
 * optional fixed monthly contribution added at each month end.
 * Universally-known formula; no product-specific rates hard-coded.
 * Live tool: https://pakistanbuzz.pk/compound-interest-calculator-pakistan/
 * (page could not be fetched 19 Dec 2026; formula is the standard one).
 */
import { requireNonNegative, requirePositive, round2 } from './validate.js';

/**
 * @param {object} input
 * @param {number} input.principal Starting amount, Rs.
 * @param {number} input.annualRatePercent Nominal annual rate, e.g. 12 for 12%.
 * @param {number} input.years Duration in years (may be fractional).
 * @param {number} [input.compoundsPerYear] 1 yearly, 4 quarterly, 12 monthly.
 * @param {number} [input.monthlyContribution] Added at each month end, Rs.
 *        Contributions themselves compound monthly regardless of compoundsPerYear.
 */
export function calculateCompoundInterest({
  principal, annualRatePercent, years, compoundsPerYear = 12, monthlyContribution = 0,
} = {}) {
  requireNonNegative(principal, 'principal');
  requireNonNegative(annualRatePercent, 'annualRatePercent');
  requirePositive(years, 'years');
  requirePositive(compoundsPerYear, 'compoundsPerYear');
  requireNonNegative(monthlyContribution, 'monthlyContribution');

  const r = annualRatePercent / 100;
  const grownPrincipal = principal * (1 + r / compoundsPerYear) ** (compoundsPerYear * years);

  const months = Math.round(years * 12);
  const monthlyRate = r / 12;
  const grownContributions = monthlyContribution === 0 ? 0
    : monthlyRate === 0 ? monthlyContribution * months
      : monthlyContribution * (((1 + monthlyRate) ** months - 1) / monthlyRate);

  const totalContributed = principal + monthlyContribution * months;
  const futureValue = grownPrincipal + grownContributions;
  return {
    futureValue: round2(futureValue),
    totalContributed: round2(totalContributed),
    interestEarned: round2(futureValue - totalContributed),
  };
}
