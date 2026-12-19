/**
 * GPA / CGPA — credit-hour weighted average of grade points.
 *
 * Grade-point scales differ between Pakistani universities, so the
 * letter-grade scale below is a CONFIGURABLE default (common 4.0 scale),
 * not a claim about any specific university. Pass your university's
 * scale, or pass numeric grade points directly.
 */
import { requireNonNegative, requirePositive, round2 } from './validate.js';

export const DEFAULT_GRADE_SCALE = {
  A: 4.0, 'A-': 3.7, 'B+': 3.3, B: 3.0, 'B-': 2.7,
  'C+': 2.3, C: 2.0, 'C-': 1.7, 'D+': 1.3, D: 1.0, F: 0,
};

/**
 * @param {Array<{creditHours:number, grade?:string, gradePoint?:number}>} courses
 * @param {object} [gradeScale] Letter → grade point mapping.
 * @returns {{gpa:number, totalCreditHours:number, totalQualityPoints:number}}
 */
export function calculateGpa(courses, gradeScale = DEFAULT_GRADE_SCALE) {
  if (!Array.isArray(courses) || courses.length === 0) {
    throw new TypeError('courses must be a non-empty array');
  }
  let qualityPoints = 0;
  let creditHours = 0;
  for (const course of courses) {
    requirePositive(course.creditHours, 'creditHours');
    let point;
    if (typeof course.gradePoint === 'number') {
      point = requireNonNegative(course.gradePoint, 'gradePoint');
    } else if (typeof course.grade === 'string' && course.grade.toUpperCase() in gradeScale) {
      point = gradeScale[course.grade.toUpperCase()];
    } else {
      throw new TypeError(`Unknown grade: ${course.grade}`);
    }
    qualityPoints += point * course.creditHours;
    creditHours += course.creditHours;
  }
  return {
    gpa: round2(qualityPoints / creditHours),
    totalCreditHours: creditHours,
    totalQualityPoints: round2(qualityPoints),
  };
}

/**
 * CGPA from semester results, weighted by credit hours.
 * @param {Array<{gpa:number, creditHours:number}>} semesters
 */
export function calculateCgpa(semesters) {
  if (!Array.isArray(semesters) || semesters.length === 0) {
    throw new TypeError('semesters must be a non-empty array');
  }
  let weighted = 0;
  let hours = 0;
  for (const s of semesters) {
    requireNonNegative(s.gpa, 'gpa');
    requirePositive(s.creditHours, 'creditHours');
    weighted += s.gpa * s.creditHours;
    hours += s.creditHours;
  }
  return { cgpa: round2(weighted / hours), totalCreditHours: hours };
}
