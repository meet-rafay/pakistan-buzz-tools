import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimateElectricityBill } from '../src/electricity-bill.js';

test('live tool worked example: 250 units unprotected, 2 kW → Rs 10,625.50', () => {
  const result = estimateElectricityBill({ units: 250, sanctionedLoadKw: 2 });
  assert.equal(result.energyCharges, 8_275);
  assert.equal(result.fixedCharges, 700);
  assert.equal(result.gst, 1_615.5);
  assert.equal(result.totalBill, 10_625.5);
});

test('protected consumer gets previous-slab benefit at 199 units', () => {
  const result = estimateElectricityBill({ units: 199, category: 'protected', sanctionedLoadKw: 1 });
  assert.equal(result.energyCharges, 2_341.99);
  assert.equal(result.totalBill, 3_152.55);
});

test('lifeline consumer pays minimum charge instead of fixed charge', () => {
  const result = estimateElectricityBill({ units: 40, category: 'lifeline' });
  assert.equal(result.energyCharges, 158);
  assert.equal(result.fixedCharges, 75);
  assert.equal(result.totalBill, 309.94);
});

test('protected above 200 units throws', () => {
  assert.throws(() => estimateElectricityBill({ units: 201, category: 'protected' }), TypeError);
});
