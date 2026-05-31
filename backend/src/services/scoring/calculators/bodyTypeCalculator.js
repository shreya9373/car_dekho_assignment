function normalize(value) {
  return (value || '').toString().trim().toLowerCase();
}

function calculateBodyTypeScore(modelSegment, userPreference) {
  const segment = normalize(modelSegment);
  const preference = normalize(userPreference);

  if (!preference) return 100;
  if (!segment) return 0;

  if (segment === preference) return 100;

  if (segment.includes(preference) || preference.includes(segment)) {
    return 75;
  }

  return 0;
}

module.exports = { calculateBodyTypeScore };
