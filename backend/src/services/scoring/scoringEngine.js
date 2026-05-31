const { getAdjustedWeights, SCORING_CONSTANTS } = require('../../config/scoringConfig');
const { calculateBudgetScore } = require('./calculators/budgetCalculator');
const { calculateSafetyScore } = require('./calculators/safetyCalculator');
const { calculateMileageScore } = require('./calculators/mileageCalculator');
const { calculateTransmissionScore } = require('./calculators/transmissionCalculator');
const { calculateBodyTypeScore } = require('./calculators/bodyTypeCalculator');

function getMaxMileage(candidates) {
  return candidates.reduce((max, variant) => {
    const mileage = Number(variant.mileage);
    if (!Number.isNaN(mileage) && mileage > max) {
      return mileage;
    }
    return max;
  }, 0);
}

function buildBreakdownEntry(key, score, weight) {
  const weighted = Math.round((score * weight) / 100 * 10) / 10;
  return { score: Math.round(score * 10) / 10, weight, weighted };
}

function scoreVariant(variant, preferences, weights, maxMileage) {
  const budgetScore = calculateBudgetScore(variant.price, preferences.budget);
  const safetyScore = calculateSafetyScore(variant.safetyRatting);
  const mileageScore = calculateMileageScore(variant.mileage, maxMileage);
  const transmissionScore = calculateTransmissionScore(
    variant.Transmisson,
    preferences.transmissionPreference
  );
  const bodyTypeScore = calculateBodyTypeScore(
    variant.model?.segement,
    preferences.bodyTypePreference
  );

  const breakdown = {
    budget: buildBreakdownEntry('budget', budgetScore, weights.budget),
    safety: buildBreakdownEntry('safety', safetyScore, weights.safety),
    mileage: buildBreakdownEntry('mileage', mileageScore, weights.mileage),
    transmission: buildBreakdownEntry('transmission', transmissionScore, weights.transmission),
    bodyType: buildBreakdownEntry('bodyType', bodyTypeScore, weights.bodyType),
  };

  const finalScore = Math.round(
    Object.values(breakdown).reduce((sum, item) => sum + item.weighted, 0) * 10
  ) / 10;

  return {
    variantId: variant.Id,
    variantName: variant.variantName,
    make: variant.model?.make?.name ?? null,
    model: variant.model?.name ?? null,
    bodyType: variant.model?.segement ?? null,
    price: Number(variant.price),
    fuelType: variant.fuleType,
    transmission: variant.Transmisson,
    mileage: variant.mileage !== null ? Number(variant.mileage) : null,
    safetyRating: variant.safetyRatting !== null ? Number(variant.safetyRatting) : null,
    seatingCapacity: variant.seatingCapicity,
    finalScore,
    breakdown,
  };
}

function scoreAll(candidates, preferences) {
  if (!candidates.length) {
    return [];
  }

  const weights = getAdjustedWeights(preferences.safetyPriority, preferences.mileagePriority);
  const maxMileage = getMaxMileage(candidates);

  return candidates
    .map((variant) => scoreVariant(variant, preferences, weights, maxMileage))
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, SCORING_CONSTANTS.topRecommendationsCount);
}

module.exports = { scoreAll, getAdjustedWeights };
