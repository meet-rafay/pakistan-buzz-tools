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
