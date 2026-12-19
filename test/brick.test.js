import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateBricks } from '../src/brick.js';

test('10 × 10 ft one-brick wall with standard 9×4.5×3 brick', () => {
  const result = calculateBricks({ wallLengthFt: 10, wallHeightFt: 10 });
  assert.equal(result.bricksNeeded, 780);
  assert.equal(result.bricksWithWastage, 819);
});

test('half-brick wall needs roughly half', () => {
  const full = calculateBricks({ wallLengthFt: 10, wallHeightFt: 10 });
  const half = calculateBricks({ wallLengthFt: 10, wallHeightFt: 10, wallThicknessIn: 4.5 });
  assert.ok(half.bricksNeeded < full.bricksNeeded);
  assert.equal(half.bricksNeeded, 390);
});

test('zero wastage option', () => {
  const result = calculateBricks({ wallLengthFt: 10, wallHeightFt: 10, wastagePercent: 0 });
  assert.equal(result.bricksWithWastage, result.bricksNeeded);
});
