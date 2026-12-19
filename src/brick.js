/**
 * Bricks needed for a wall — volume method:
 *   bricks = wall volume / volume of one brick incl. mortar joint.
 *
 * Brick sizes vary by kiln and region, so dimensions are CONFIGURABLE
 * parameters. Defaults are the common Pakistani standard brick
 * 9 × 4.5 × 3 inches with a 0.5 inch mortar joint — measure your
 * local brick and pass its size for an accurate count.
 * Live tool: https://pakistanbuzz.pk/brick-calculator-pakistan/
 * (page could not be fetched 19 Dec 2026; volume method is standard).
 */
import { requireNonNegative, requirePositive } from './validate.js';

/**
 * @param {object} input
 * @param {number} input.wallLengthFt Wall length, feet.
 * @param {number} input.wallHeightFt Wall height, feet.
 * @param {number} [input.wallThicknessIn] Default 9 (one-brick wall);
 *        use 4.5 for a half-brick wall.
 * @param {{lengthIn:number,widthIn:number,heightIn:number}} [input.brick]
 * @param {number} [input.mortarJointIn] Default 0.5.
 * @param {number} [input.wastagePercent] Extra for breakage, default 5.
 */
export function calculateBricks({
  wallLengthFt, wallHeightFt, wallThicknessIn = 9,
  brick = { lengthIn: 9, widthIn: 4.5, heightIn: 3 },
  mortarJointIn = 0.5, wastagePercent = 5,
} = {}) {
  requirePositive(wallLengthFt, 'wallLengthFt');
  requirePositive(wallHeightFt, 'wallHeightFt');
  requirePositive(wallThicknessIn, 'wallThicknessIn');
  requirePositive(brick.lengthIn, 'brick.lengthIn');
  requirePositive(brick.widthIn, 'brick.widthIn');
  requirePositive(brick.heightIn, 'brick.heightIn');
  requireNonNegative(mortarJointIn, 'mortarJointIn');
  requireNonNegative(wastagePercent, 'wastagePercent');

  const wallVolumeIn3 = wallLengthFt * 12 * wallHeightFt * 12 * wallThicknessIn;
  const brickWithMortarIn3 = (brick.lengthIn + mortarJointIn)
    * (brick.widthIn + mortarJointIn) * (brick.heightIn + mortarJointIn);
  const exact = wallVolumeIn3 / brickWithMortarIn3;
  return {
    bricksExact: Math.round(exact * 100) / 100,
    bricksNeeded: Math.ceil(exact),
    bricksWithWastage: Math.ceil(exact * (1 + wastagePercent / 100)),
  };
}
