import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateGpa, calculateCgpa } from '../src/gpa.js';

test('credit-hour weighted GPA from letter grades', () => {
  const result = calculateGpa([
    { creditHours: 3, grade: 'A' },
    { creditHours: 3, grade: 'B' },
  ]);
  assert.equal(result.gpa, 3.5);
  assert.equal(result.totalCreditHours, 6);
});

test('numeric grade points and custom scale', () => {
  assert.equal(calculateGpa([{ creditHours: 4, gradePoint: 3.7 }]).gpa, 3.7);
  const custom = calculateGpa([{ creditHours: 3, grade: 'A' }], { A: 4.0 });
  assert.equal(custom.gpa, 4);
});

test('CGPA weights semesters by credit hours', () => {
  const result = calculateCgpa([
    { gpa: 3.5, creditHours: 15 },
    { gpa: 3.0, creditHours: 15 },
  ]);
  assert.equal(result.cgpa, 3.25);
});

test('unknown grade throws', () => {
  assert.throws(() => calculateGpa([{ creditHours: 3, grade: 'Z' }]), TypeError);
});

test('zero grade points still count towards the credit hours', () => {
  const result = calculateGpa([
    { creditHours: 3, grade: 'A' },
    { creditHours: 1, gradePoint: 0 },
  ]);
  assert.deepEqual(result, { gpa: 3, totalCreditHours: 4, totalQualityPoints: 12 });
});

test('a zero-GPA semester keeps its weight in the CGPA', () => {
  const result = calculateCgpa([
    { gpa: 0, creditHours: 6 },
    { gpa: 3.5, creditHours: 15 },
  ]);
  assert.deepEqual(result, { cgpa: 2.5, totalCreditHours: 21 });
});

test('credit hours must be positive for both courses and semesters', () => {
  for (const creditHours of [0, -1]) {
    assert.throws(() => calculateGpa([{ creditHours, grade: 'B' }]), TypeError);
    assert.throws(() => calculateCgpa([{ creditHours, gpa: 3 }]), TypeError);
  }
});

test('negative grade points and semester GPAs are rejected', () => {
  assert.throws(() => calculateGpa([{ creditHours: 3, gradePoint: -1 }]), TypeError);
  assert.throws(() => calculateCgpa([{ creditHours: 15, gpa: -1 }]), TypeError);
});
