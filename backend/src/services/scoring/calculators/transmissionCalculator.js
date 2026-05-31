const PARTIAL_TRANSMISSION_GROUPS = [
  ['automatic', 'auto', 'cvt', 'dct', 'amt', 'torque converter'],
  ['manual', 'mt'],
];

function normalize(value) {
  return (value || '').toString().trim().toLowerCase();
}

function calculateTransmissionScore(variantTransmission, userPreference) {
  const variantValue = normalize(variantTransmission);
  const preference = normalize(userPreference);

  if (!preference) return 100;
  if (!variantValue) return 0;

  if (variantValue === preference) return 100;

  if (variantValue.includes(preference) || preference.includes(variantValue)) {
    return 85;
  }

  const matchedGroup = PARTIAL_TRANSMISSION_GROUPS.find(
    (group) => group.includes(variantValue) || group.some((item) => variantValue.includes(item))
  );

  if (matchedGroup && matchedGroup.some((item) => preference.includes(item) || item.includes(preference))) {
    return 70;
  }

  return 0;
}

module.exports = { calculateTransmissionScore };
