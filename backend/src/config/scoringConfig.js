const PRIORITY_MULTIPLIERS = {
  High: 1.5,
  Medium: 1.0,
  Low: 0.5,
};

const BASE_WEIGHTS = {
  budget: 30,
  safety: 25,
  mileage: 20,
  transmission: 10,
  bodyType: 15,
};

const SCORING_CONSTANTS = {
  maxSafetyRating: 5,
  budgetSweetSpotRatio: 0.85,
  budgetSweetSpotBaseScore: 70,
  budgetMaxScore: 100,
  nullSafetyDefaultScore: 0,
  nullMileageDefaultScore: 0,
  topRecommendationsCount: 5,
};

const VALID_PRIORITIES = ['High', 'Medium', 'Low'];
const VALID_FUEL_TYPES = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'];
const VALID_TRANSMISSIONS = ['Manual', 'Automatic', 'AMT', 'CVT', 'DCT'];
const VALID_BODY_TYPES = ['Sedan', 'SUV', 'Hatchback', 'MUV', 'Coupe', 'Convertible', 'Pickup'];

function getAdjustedWeights(safetyPriority, mileagePriority) {
  const safetyMultiplier = PRIORITY_MULTIPLIERS[safetyPriority] ?? 1.0;
  const mileageMultiplier = PRIORITY_MULTIPLIERS[mileagePriority] ?? 1.0;

  const rawWeights = {
    budget: BASE_WEIGHTS.budget,
    safety: BASE_WEIGHTS.safety * safetyMultiplier,
    mileage: BASE_WEIGHTS.mileage * mileageMultiplier,
    transmission: BASE_WEIGHTS.transmission,
    bodyType: BASE_WEIGHTS.bodyType,
  };

  const total = Object.values(rawWeights).reduce((sum, weight) => sum + weight, 0);

  return Object.fromEntries(
    Object.entries(rawWeights).map(([key, weight]) => [
      key,
      Math.round((weight / total) * 1000) / 10,
    ])
  );
}

module.exports = {
  PRIORITY_MULTIPLIERS,
  BASE_WEIGHTS,
  SCORING_CONSTANTS,
  VALID_PRIORITIES,
  VALID_FUEL_TYPES,
  VALID_TRANSMISSIONS,
  VALID_BODY_TYPES,
  getAdjustedWeights,
};
