/**
 * Zakat calculator — 2.5% of net zakatable wealth above nisab.
 *
 * Mirrors the live tool at https://pakistanbuzz.pk/zakat-calculator/
 * (checked 19 Dec 2026), Hanafi fiqh: nisab is the LOWER of
 * 7.5 tola gold (87.48 g) and 52.5 tola silver (612.36 g).
 * Rates are inputs, never hard-coded — pass today's sarafa rates.
 * Zakat is due on wealth held for one lunar year; that condition is
 * the caller's responsibility, this function only does the maths.
 */
import { requireNonNegative, requirePositive, round2 } from './validate.js';

export const ZAKAT_RATE = 0.025;
export const NISAB_GOLD_TOLA = 7.5;
export const NISAB_SILVER_TOLA = 52.5;

/**
 * @param {object} input
 * @param {number} [input.goldTola] Gold owned, in tola.
 * @param {number} [input.goldRatePerTola] Rs per tola (required if goldTola > 0).
 * @param {number} [input.silverTola] Silver owned, in tola.
 * @param {number} [input.silverRatePerTola] Rs per tola (required if silverTola > 0,
 *        and to compute the silver nisab).
 * @param {number} [input.cash] Cash in hand / bank, Rs.
 * @param {number} [input.investments] Shares / mutual funds at market value, Rs.
 * @param {number} [input.businessGoods] Trade goods at wholesale value, Rs.
 * @param {number} [input.moneyLent] Loans given that you expect back, Rs.
 * @param {number} [input.debts] Debts you owe, deducted first, Rs.
 */
export function calculateZakat(input = {}) {
  const {
    goldTola = 0, goldRatePerTola = 0,
    silverTola = 0, silverRatePerTola = 0,
    cash = 0, investments = 0, businessGoods = 0, moneyLent = 0, debts = 0,
  } = input;
  for (const [name, value] of Object.entries({
    goldTola, goldRatePerTola, silverTola, silverRatePerTola,
    cash, investments, businessGoods, moneyLent, debts,
  })) requireNonNegative(value, name);
  if (goldTola > 0) requirePositive(goldRatePerTola, 'goldRatePerTola');
  if (silverTola > 0) requirePositive(silverRatePerTola, 'silverRatePerTola');
  if (goldRatePerTola === 0 && silverRatePerTola === 0) {
    throw new TypeError('Provide goldRatePerTola and/or silverRatePerTola so nisab can be computed');
  }

  const totalAssets = goldTola * goldRatePerTola + silverTola * silverRatePerTola
    + cash + investments + businessGoods + moneyLent;
  const netWealth = Math.max(0, totalAssets - debts);

  const nisabCandidates = [];
  if (goldRatePerTola > 0) nisabCandidates.push(NISAB_GOLD_TOLA * goldRatePerTola);
  if (silverRatePerTola > 0) nisabCandidates.push(NISAB_SILVER_TOLA * silverRatePerTola);
  const nisab = Math.min(...nisabCandidates);

  const zakatDue = netWealth >= nisab;
  return {
    totalAssets: round2(totalAssets),
    netWealth: round2(netWealth),
    nisab: round2(nisab),
    zakatDue,
    zakat: zakatDue ? round2(netWealth * ZAKAT_RATE) : 0,
  };
}
