const variantRepository = require('../repositories/variantRepository');
const scoringEngine = require('./scoring/scoringEngine');
const { getAdjustedWeights } = require('../config/scoringConfig');

async function getRecommendations(preferences) {
  const candidates = await variantRepository.findRecommendationCandidates({
    budget: preferences.budget,
    fuelType: preferences.fuelType,
    familySize: preferences.familySize,
  });

  const recommendations = scoringEngine.scoreAll(candidates, preferences);
  const appliedWeights = getAdjustedWeights(
    preferences.safetyPriority,
    preferences.mileagePriority
  );

  return {
    count: recommendations.length,
    totalCandidates: candidates.length,
    criteria: {
      ...preferences,
      appliedWeights,
    },
    recommendations,
    message:
      recommendations.length === 0
        ? 'No vehicles matched your budget, fuel type, and family size requirements.'
        : undefined,
  };
}

module.exports = { getRecommendations };
