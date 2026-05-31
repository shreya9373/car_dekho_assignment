const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function fetchRecommendations(formData) {
  const response = await fetch(`${API_BASE}/recommendations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      budget: Number(formData.budget),
      fuelType: formData.fuelType,
      familySize: Number(formData.familySize),
      transmissionPreference: formData.transmissionPreference,
      bodyTypePreference: formData.bodyTypePreference,
      safetyPriority: formData.safetyPriority,
      mileagePriority: formData.mileagePriority,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    const message = data.errors?.join(', ') || data.message || 'Failed to fetch recommendations';
    throw new Error(message);
  }

  return data;
}
