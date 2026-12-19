import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateMdcatAggregate, calculateNumsAggregate } from '../src/mdcat-aggregate.js';

test('live tool worked example → 87.5758%', () => {
  const result = calculateMdcatAggregate({
    matric: { obtained: 1050, total: 1100 },
    fsc: { obtained: 1000, total: 1100 },
    mdcat: { obtained: 150, total: 180 },
  });
  assert.equal(result.matricPart, 9.5455);
  assert.equal(result.fscPart, 36.3636);
  assert.equal(result.mdcatPart, 41.6667);
  assert.equal(result.aggregatePercent, 87.5758);
});

test('perfect marks → 100%', () => {
  const result = calculateMdcatAggregate({
    matric: { obtained: 1100, total: 1100 },
    fsc: { obtained: 1100, total: 1100 },
    mdcat: { obtained: 180 },
  });
  assert.equal(result.aggregatePercent, 100);
});

test('NUMS aggregate is 50% FSc + 50% test', () => {
  const result = calculateNumsAggregate({
    fsc: { obtained: 1000, total: 1100 },
    numsTest: { obtained: 90, total: 100 },
  });
  assert.equal(result.aggregatePercent, 90.4545);
});

test('obtained cannot exceed total', () => {
  assert.throws(() => calculateMdcatAggregate({
    matric: { obtained: 1200, total: 1100 },
    fsc: { obtained: 1000, total: 1100 },
    mdcat: { obtained: 150, total: 180 },
  }), TypeError);
});
