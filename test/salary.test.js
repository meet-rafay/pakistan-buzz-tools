import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateTakeHome } from '../src/salary.js';

test('Rs 150,000 gross → Rs 6,000 tax, Rs 144,000 take-home', () => {
  const result = calculateTakeHome({ monthlyGross: 150_000 });
  assert.equal(result.monthlyTax, 6_000);
  assert.equal(result.monthlyTakeHome, 144_000);
});

test('other deductions reduce take-home', () => {
  const result = calculateTakeHome({ monthlyGross: 150_000, otherMonthlyDeductions: 4_000 });
  assert.equal(result.monthlyTakeHome, 140_000);
});

test('Rs 50,000/month is tax-free', () => {
  const result = calculateTakeHome({ monthlyGross: 50_000 });
  assert.equal(result.monthlyTax, 0);
  assert.equal(result.monthlyTakeHome, 50_000);
});
