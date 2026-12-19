import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi } from '../src/loan-emi.js';

test('Rs 1,000,000 at 12% for 12 months', () => {
  const result = calculateEmi(1_000_000, 12, 12);
  assert.equal(result.monthlyEmi, 88_848.79);
  assert.equal(result.totalInterest, 66_185.46);
});

test('zero interest splits principal evenly', () => {
  const result = calculateEmi(120_000, 0, 12);
  assert.equal(result.monthlyEmi, 10_000);
  assert.equal(result.totalInterest, 0);
});

test('rejects invalid tenure', () => {
  assert.throws(() => calculateEmi(100_000, 10, 0), TypeError);
  assert.throws(() => calculateEmi(100_000, 10, 12.5), TypeError);
});
