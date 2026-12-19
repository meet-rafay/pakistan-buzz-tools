import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateCompoundInterest } from '../src/compound-interest.js';

test('Rs 100,000 at 12% compounded monthly for 1 year', () => {
  const result = calculateCompoundInterest({ principal: 100_000, annualRatePercent: 12, years: 1 });
  assert.equal(result.futureValue, 112_682.5);
  assert.equal(result.interestEarned, 12_682.5);
});

test('monthly contributions at 0% simply add up', () => {
  const result = calculateCompoundInterest({
    principal: 0, annualRatePercent: 0, years: 1, monthlyContribution: 10_000,
  });
  assert.equal(result.futureValue, 120_000);
  assert.equal(result.interestEarned, 0);
});

test('yearly compounding', () => {
  const result = calculateCompoundInterest({
    principal: 100_000, annualRatePercent: 10, years: 2, compoundsPerYear: 1,
  });
  assert.equal(result.futureValue, 121_000);
});
