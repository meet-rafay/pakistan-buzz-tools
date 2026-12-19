import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateGoldValue, tolaToGrams, gramsToTola } from '../src/gold.js';

test('tola/gram conversion: 1 tola = 11.6638 g', () => {
  assert.equal(tolaToGrams(1), 11.6638);
  assert.equal(Math.round(gramsToTola(11.6638) * 10000) / 10000, 1);
});

test('live tool worked example: 2 tola 22K with 15% making charges', () => {
  const result = calculateGoldValue({
    weight: 2, karat: 22, ratePerTola24k: 420_536, makingChargesPercent: 15,
  });
  assert.equal(result.goldValue, 770_982.67);
  assert.equal(result.makingCharges, 115_647.4);
  assert.equal(result.totalPayable, 886_630.07);
});

test('gram input and 24K purity', () => {
  const result = calculateGoldValue({ weight: 11.6638, unit: 'gram', ratePerTola24k: 420_536 });
  assert.equal(result.goldValue, 420_536);
  assert.equal(result.totalPayable, 420_536);
});

test('karat above 24 throws', () => {
  assert.throws(() => calculateGoldValue({ weight: 1, karat: 25, ratePerTola24k: 420_536 }), TypeError);
});
