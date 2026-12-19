import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateZakat } from '../src/zakat.js';

test('live tool worked example → zakat Rs 25,500', () => {
  const result = calculateZakat({
    goldTola: 2, goldRatePerTola: 435_000,
    cash: 200_000, debts: 50_000, silverRatePerTola: 5_200,
  });
  assert.equal(result.netWealth, 1_020_000);
  assert.equal(result.nisab, 273_000);
  assert.equal(result.zakatDue, true);
  assert.equal(result.zakat, 25_500);
});

test('below nisab → no zakat', () => {
  const result = calculateZakat({ cash: 100_000, silverRatePerTola: 5_200 });
  assert.equal(result.zakatDue, false);
  assert.equal(result.zakat, 0);
});

test('debts are deducted and net wealth never goes negative', () => {
  const result = calculateZakat({ cash: 50_000, debts: 80_000, silverRatePerTola: 5_200 });
  assert.equal(result.netWealth, 0);
  assert.equal(result.zakat, 0);
});

test('requires a rate so nisab can be computed', () => {
  assert.throws(() => calculateZakat({ cash: 500_000 }), TypeError);
  assert.throws(() => calculateZakat({ goldTola: 1, silverRatePerTola: 5_200 }), TypeError);
});
