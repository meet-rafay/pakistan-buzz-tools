/**
 * Salary take-home pay: gross minus FBR salary income tax and any
 * other monthly deductions (EOBI, provident fund, loan instalment…).
 *
 * Tax uses the 2025-26 slabs in ./income-tax.js, mirroring
 * https://pakistanbuzz.pk/income-tax-calculator-pakistan/ (checked 19 Dec 2026).
 * The live salary tool page could not be fetched on that date, so this
 * module deliberately contains no separate slab table of its own.
 */
import { requireNonNegative, round2 } from './validate.js';
import { calculateIncomeTax } from './income-tax.js';

/**
 * @param {object} input
 * @param {number} input.monthlyGross Gross monthly salary, Rs.
 * @param {number} [input.otherMonthlyDeductions] Non-tax deductions, Rs/month.
 */
export function calculateTakeHome({ monthlyGross, otherMonthlyDeductions = 0 } = {}) {
  requireNonNegative(monthlyGross, 'monthlyGross');
  requireNonNegative(otherMonthlyDeductions, 'otherMonthlyDeductions');
  const tax = calculateIncomeTax(monthlyGross * 12);
  const monthlyTax = tax.monthlyTax;
  return {
    monthlyGross,
    annualGross: monthlyGross * 12,
    monthlyTax,
    annualTax: tax.annualTax,
    effectiveTaxRatePercent: tax.effectiveRatePercent,
    otherMonthlyDeductions,
    monthlyTakeHome: round2(monthlyGross - monthlyTax - otherMonthlyDeductions),
  };
}
