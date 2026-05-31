export const FUEL_TYPES = ['Petrol', 'Diesel', 'Hybrid', 'CNG', 'Electric'];

export const TRANSMISSIONS = ['Manual', 'Automatic', 'AMT', 'CVT', 'DCT'];

export const BODY_TYPES = ['Sedan', 'SUV', 'Hatchback', 'MUV', 'Coupe', 'Convertible', 'Pickup'];

export const PRIORITIES = [
  { label: 'High Priority', value: 'High' },
  { label: 'Medium Priority', value: 'Medium' },
  { label: 'Low Priority', value: 'Low' },
];

export const INITIAL_FORM = {
  budget: '',
  fuelType: 'Petrol',
  familySize: '',
  transmissionPreference: 'Automatic',
  bodyTypePreference: 'SUV',
  safetyPriority: 'Medium',
  mileagePriority: 'Medium',
};
