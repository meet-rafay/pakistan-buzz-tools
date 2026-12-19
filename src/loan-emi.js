/**
 * Loan EMI (equated monthly instalment) — standard amortisation formula:
 *   EMI = P × r × (1+r)^n / ((1+r)^n − 1),  r = monthly rate, n = months.
 * Universally-known formula; no bank-specific rates are hard-coded.
 * Live tool: https://pakistanbuzz.pk/personal-loan-emi-calculator-pakistan/
 * (page could not be fetched 19 Dec 2026; formula is the standard one).
 */
import { requireNonNegative, requirePositive, round2 } from './validate.js';

/**
 * @param {number} principal Loan amount, Rs.
 * @param {number} annualRatePercent Nominal annual interest rate, e.g. 18 for 18%.
 * @param {number} months Tenure in months (positive integer).
 */
export function calculateEmi(principal, annualRatePercent, months) {
  requirePositive(principal, 'principal');
  requireNonNegative(annualRatePercent, 'annualRatePercent');
  if (!Number.isInteger(months) || months <= 0) {
    throw new TypeError('months must be a positive integer');
  }
  const r = annualRatePercent / 100 / 12;
  const emi = r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const totalPayable = emi * months;
  return {
    principal,
    annualRatePercent,
    months,
    monthlyEmi: round2(emi),
    totalPayable: round2(totalPayable),
    totalInterest: round2(totalPayable - principal),
  };
}
