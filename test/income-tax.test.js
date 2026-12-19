import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateIncomeTax, monthlySalaryTax } from '../src/income-tax.js';

test('income up to Rs 600,000 is exempt', () => {
  assert.equal(calculateIncomeTax(600_000).annualTax, 0);
  assert.equal(calculateIncomeTax(0).annualTax, 0);
});

test('live tool worked example: Rs 150,000/month → Rs 72,000/year', () => {
  const result = calculateIncomeTax(1_800_000);
  assert.equal(result.annualTax, 72_000);
  assert.equal(result.monthlyTax, 6_000);
  assert.equal(result.effectiveRatePercent, 4);
});

test('top slab: Rs 5,000,000 → 616,000 + 35% of 900,000', () => {
  assert.equal(calculateIncomeTax(5_000_000).annualTax, 931_000);
});

test('monthlySalaryTax annualises and returns take-home', () => {
  assert.equal(monthlySalaryTax(150_000).monthlyTakeHome, 144_000);
  assert.equal(monthlySalaryTax(50_000).monthlyTax, 0);
});

test('rejects negative income', () => {
  assert.throws(() => calculateIncomeTax(-1), TypeError);
});
