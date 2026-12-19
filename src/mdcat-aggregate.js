/**
 * MDCAT merit aggregate — PMDC formula: 10% Matric + 40% FSc + 50% MDCAT.
 * NUMS mode: 50% FSc + 50% NUMS entry test.
 *
 * Mirrors the live tool at https://pakistanbuzz.pk/mdcat-aggregate-calculator/
 * (checked 19 Dec 2026; PMDC Admission Regulations 2025, MDCAT out of 180).
 * Worked example from the live page: 1050/1100 Matric, 1000/1100 FSc,
 * 150/180 MDCAT → 9.5455 + 36.3636 + 41.6667 = 87.5758%.
 */
import { requireNonNegative, requirePositive } from './validate.js';

function component(obtained, total, weight, name) {
  requireNonNegative(obtained, `${name} obtained`);
  requirePositive(total, `${name} total`);
  if (obtained > total) throw new TypeError(`${name} obtained cannot exceed total`);
  return (obtained / total) * weight;
}

function round4(value) {
  return Math.round((value + Number.EPSILON) * 10000) / 10000;
}

/**
 * @param {object} input Marks as {obtained, total} pairs.
 * @param {{obtained:number,total:number}} input.matric
 * @param {{obtained:number,total:number}} input.fsc
 * @param {{obtained:number,total:number}} input.mdcat Total defaults to 180 if omitted.
 */
export function calculateMdcatAggregate({ matric, fsc, mdcat } = {}) {
  const matricPart = component(matric?.obtained, matric?.total, 10, 'matric');
  const fscPart = component(fsc?.obtained, fsc?.total, 40, 'fsc');
  const mdcatPart = component(mdcat?.obtained, mdcat?.total ?? 180, 50, 'mdcat');
  return {
    matricPart: round4(matricPart),
    fscPart: round4(fscPart),
    mdcatPart: round4(mdcatPart),
    aggregatePercent: round4(matricPart + fscPart + mdcatPart),
  };
}

/** NUMS aggregate: 50% FSc + 50% NUMS entry test (per live tool, checked 19 Dec 2026). */
export function calculateNumsAggregate({ fsc, numsTest } = {}) {
  const fscPart = component(fsc?.obtained, fsc?.total, 50, 'fsc');
  const testPart = component(numsTest?.obtained, numsTest?.total, 50, 'numsTest');
  return {
    fscPart: round4(fscPart),
    testPart: round4(testPart),
    aggregatePercent: round4(fscPart + testPart),
  };
}
