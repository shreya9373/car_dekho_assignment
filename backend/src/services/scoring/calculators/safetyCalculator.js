const { SCORING_CONSTANTS } = require('../../../config/scoringConfig');

function calculateSafetyScore(safetyRating) {
  const { maxSafetyRating, nullSafetyDefaultScore } = SCORING_CONSTANTS;

  if (safetyRating === null || safetyRating === undefined) {
    return nullSafetyDefaultScore;
  }

  const numericRating = Number(safetyRating);
  if (Number.isNaN(numericRating) || numericRating <= 0) {
    return nullSafetyDefaultScore;
  }

  return Math.min(100, (numericRating / maxSafetyRating) * 100);
}

module.exports = { calculateSafetyScore };
