const { SCORING_CONSTANTS } = require('../../../config/scoringConfig');

function calculateMileageScore(mileage, maxMileageInCandidates) {
  const { nullMileageDefaultScore } = SCORING_CONSTANTS;

  if (mileage === null || mileage === undefined) {
    return nullMileageDefaultScore;
  }

  const numericMileage = Number(mileage);
  if (Number.isNaN(numericMileage) || numericMileage <= 0) {
    return nullMileageDefaultScore;
  }

  if (!maxMileageInCandidates || maxMileageInCandidates <= 0) {
    return 0;
  }

  return Math.min(100, (numericMileage / maxMileageInCandidates) * 100);
}

module.exports = { calculateMileageScore };
