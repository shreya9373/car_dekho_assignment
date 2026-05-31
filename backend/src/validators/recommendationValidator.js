const {
  VALID_PRIORITIES,
  VALID_FUEL_TYPES,
  VALID_TRANSMISSIONS,
  VALID_BODY_TYPES,
} = require('../config/scoringConfig');

function validateRecommendationInput(body) {
  const errors = [];

  const budget = Number(body.budget);
  if (!body.budget || Number.isNaN(budget) || budget <= 0) {
    errors.push('budget is required and must be a positive number');
  }

  if (!body.fuelType || typeof body.fuelType !== 'string') {
    errors.push('fuelType is required');
  } else if (!VALID_FUEL_TYPES.some((type) => type.toLowerCase() === body.fuelType.trim().toLowerCase())) {
    errors.push(`fuelType must be one of: ${VALID_FUEL_TYPES.join(', ')}`);
  }

  const familySize = Number(body.familySize);
  if (!body.familySize || Number.isNaN(familySize) || familySize <= 0 || !Number.isInteger(familySize)) {
    errors.push('familySize is required and must be a positive integer');
  }

  if (!body.transmissionPreference || typeof body.transmissionPreference !== 'string') {
    errors.push('transmissionPreference is required');
  } else if (
    !VALID_TRANSMISSIONS.some(
      (type) => type.toLowerCase() === body.transmissionPreference.trim().toLowerCase()
    )
  ) {
    errors.push(`transmissionPreference must be one of: ${VALID_TRANSMISSIONS.join(', ')}`);
  }

  if (!body.bodyTypePreference || typeof body.bodyTypePreference !== 'string') {
    errors.push('bodyTypePreference is required');
  } else if (
    !VALID_BODY_TYPES.some(
      (type) => type.toLowerCase() === body.bodyTypePreference.trim().toLowerCase()
    )
  ) {
    errors.push(`bodyTypePreference must be one of: ${VALID_BODY_TYPES.join(', ')}`);
  }

  if (!body.safetyPriority || !VALID_PRIORITIES.includes(body.safetyPriority)) {
    errors.push(`safetyPriority must be one of: ${VALID_PRIORITIES.join(', ')}`);
  }

  if (!body.mileagePriority || !VALID_PRIORITIES.includes(body.mileagePriority)) {
    errors.push(`mileagePriority must be one of: ${VALID_PRIORITIES.join(', ')}`);
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    data: {
      budget,
      fuelType: body.fuelType.trim(),
      familySize,
      transmissionPreference: body.transmissionPreference.trim(),
      bodyTypePreference: body.bodyTypePreference.trim(),
      safetyPriority: body.safetyPriority,
      mileagePriority: body.mileagePriority,
    },
  };
}

module.exports = { validateRecommendationInput };
