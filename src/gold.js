/**
 * Gold value — tola/gram conversion, karat purity, making charges.
 *
 * Mirrors the live tool at https://pakistanbuzz.pk/gold-rate-calculator-pakistan/
 * (checked 19 Dec 2026): 1 tola = 11.6638 grams; karat value scales by
 * karat/24 (22K = 22/24, 21K = 21/24, 18K = 18/24); making charges
 * (banwai) are a percentage of the pure gold value. The daily sarafa
 * rate is an input — no rate is hard-coded here.
 */
import { requireNonNegative, requirePositive, round2 } from './validate.js';

export const GRAMS_PER_TOLA = 11.6638;

export function tolaToGrams(tola) {
  return requireNonNegative(tola, 'tola') * GRAMS_PER_TOLA;
}

export function gramsToTola(grams) {
  return requireNonNegative(grams, 'grams') / GRAMS_PER_TOLA;
}

/**
 * @param {object} input
 * @param {number} input.weight Weight of the piece.
 * @param {'tola'|'gram'} [input.unit] Unit of weight (default 'tola').
 * @param {number} [input.karat] Purity, 1–24 (default 24).
 * @param {number} input.ratePerTola24k Today's 24K rate, Rs per tola.
 * @param {number} [input.makingChargesPercent] Banwai, % of gold value.
 */
export function calculateGoldValue({
  weight, unit = 'tola', karat = 24, ratePerTola24k, makingChargesPercent = 0,
} = {}) {
  requirePositive(weight, 'weight');
  requirePositive(ratePerTola24k, 'ratePerTola24k');
  requireNonNegative(makingChargesPercent, 'makingChargesPercent');
  if (typeof karat !== 'number' || karat <= 0 || karat > 24) {
    throw new TypeError('karat must be between 1 and 24');
  }
  if (unit !== 'tola' && unit !== 'gram') throw new TypeError("unit must be 'tola' or 'gram'");

  const weightTola = unit === 'tola' ? weight : gramsToTola(weight);
  const goldValue = weightTola * ratePerTola24k * (karat / 24);
  const makingCharges = goldValue * (makingChargesPercent / 100);
  return {
    weightTola: Math.round(weightTola * 10000) / 10000,
    weightGrams: round2(tolaToGrams(weightTola)),
    ratePerGram24k: round2(ratePerTola24k / GRAMS_PER_TOLA),
    goldValue: round2(goldValue),
    makingCharges: round2(makingCharges),
    totalPayable: round2(goldValue + makingCharges),
  };
}
