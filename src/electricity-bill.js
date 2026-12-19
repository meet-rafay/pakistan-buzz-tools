/**
 * Residential electricity bill estimate — NEPRA uniform tariff 2026.
 *
 * Mirrors the live tool at https://pakistanbuzz.pk/electricity-bill-calculator/
 * (checked 19 Dec 2026; S.R.O. 279(I)/2026, February 2026, all DISCOs):
 * - Unprotected and lifeline consumers pay the single slab rate matching
 *   total consumption (no slab benefit).
 * - Protected consumers (<=200 units/month for 6 straight months) get one
 *   previous slab's benefit: first 100 units at Rs 10.54, rest at Rs 13.01.
 * - Fixed charge Rs/kW of sanctioned load by slab (lifeline exempt,
 *   minimum charge instead: Rs 75 single-phase / Rs 150 three-phase).
 * - GST 18% on energy + FCA + fixed charges; PTV fee Rs 35.
 * Estimate only — DISCO bills may add arrears/adjustments/surcharges.
 * Worked example from the live page: 250 units unprotected, 2 kW, no FCA
 * → energy 8,275 + fixed 700 + GST 1,615.50 + PTV 35 = Rs 10,625.50.
 */
import { requireNonNegative, requirePositive, round2 } from './validate.js';

// [maxUnits, ratePerUnit, fixedChargePerKw]
export const UNPROTECTED_SLABS_2026 = [
  [100, 22.44, 275], [200, 28.91, 300], [300, 33.1, 350], [400, 36.46, 400],
  [500, 38.95, 500], [600, 40.22, 675], [700, 41.85, 675], [Infinity, 47.2, 675],
];
export const PROTECTED_SLABS_2026 = [[100, 10.54, 200], [200, 13.01, 300]];
export const LIFELINE_SLABS_2026 = [[50, 3.95, 0], [100, 7.74, 0]];

function slabFor(slabs, units) {
  return slabs.find(([max]) => units <= max);
}

/**
 * @param {object} input
 * @param {number} input.units Units consumed (kWh) in the month.
 * @param {'unprotected'|'protected'|'lifeline'} [input.category]
 * @param {number} [input.sanctionedLoadKw] For the fixed charge.
 * @param {number} [input.fcaPerUnit] Fuel cost adjustment, Rs/unit (may be negative).
 * @param {number} [input.gstPercent] Default 18.
 * @param {number} [input.ptvFee] Default Rs 35.
 * @param {number} [input.lifelineMinimumCharge] Default Rs 75 (single-phase).
 */
export function estimateElectricityBill({
  units, category = 'unprotected', sanctionedLoadKw = 1, fcaPerUnit = 0,
  gstPercent = 18, ptvFee = 35, lifelineMinimumCharge = 75,
} = {}) {
  requireNonNegative(units, 'units');
  requirePositive(sanctionedLoadKw, 'sanctionedLoadKw');
  if (typeof fcaPerUnit !== 'number' || !Number.isFinite(fcaPerUnit)) {
    throw new TypeError('fcaPerUnit must be a finite number');
  }
  requireNonNegative(gstPercent, 'gstPercent');
  requireNonNegative(ptvFee, 'ptvFee');

  let energyCharges;
  let fixedCharges;
  if (category === 'protected') {
    if (units > 200) throw new TypeError('Protected category applies up to 200 units');
    const first = Math.min(units, 100);
    energyCharges = first * PROTECTED_SLABS_2026[0][1]
      + Math.max(0, units - 100) * PROTECTED_SLABS_2026[1][1];
    fixedCharges = slabFor(PROTECTED_SLABS_2026, Math.max(units, 1))[2] * sanctionedLoadKw;
  } else if (category === 'lifeline') {
    if (units > 100) throw new TypeError('Lifeline category applies up to 100 units');
    energyCharges = units * slabFor(LIFELINE_SLABS_2026, Math.max(units, 1))[1];
    fixedCharges = lifelineMinimumCharge;
  } else if (category === 'unprotected') {
    const [, rate, fixedPerKw] = slabFor(UNPROTECTED_SLABS_2026, Math.max(units, 1));
    energyCharges = units * rate;
    fixedCharges = units === 0 ? 0 : fixedPerKw * sanctionedLoadKw;
  } else {
    throw new TypeError("category must be 'unprotected', 'protected' or 'lifeline'");
  }

  const fca = units * fcaPerUnit;
  const subtotal = energyCharges + fca + fixedCharges;
  const gst = subtotal * (gstPercent / 100);
  return {
    units,
    category,
    energyCharges: round2(energyCharges),
    fca: round2(fca),
    fixedCharges: round2(fixedCharges),
    gst: round2(gst),
    ptvFee,
    totalBill: round2(subtotal + gst + ptvFee),
  };
}
