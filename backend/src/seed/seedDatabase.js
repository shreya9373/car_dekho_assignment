const { Make, Model, Variant } = require('../models');

const SEED_DATA = [
  {
    make: 'Hyundai',
    model: 'Creta',
    segement: 'SUV',
    variants: [
      { variantName: 'E', price: 1099000, fuleType: 'Petrol', Transmisson: 'Manual', mileage: 17.4, safetyRatting: 4.0, seatingCapicity: 5 },
      { variantName: 'SX Opt Turbo', price: 1499000, fuleType: 'Petrol', Transmisson: 'Automatic', mileage: 16.8, safetyRatting: 4.5, seatingCapicity: 5 },
      { variantName: 'SX Diesel', price: 1549000, fuleType: 'Diesel', Transmisson: 'Automatic', mileage: 21.4, safetyRatting: 4.5, seatingCapicity: 5 },
    ],
  },
  {
    make: 'Maruti',
    model: 'Swift',
    segement: 'Hatchback',
    variants: [
      { variantName: 'LXI', price: 649000, fuleType: 'Petrol', Transmisson: 'Manual', mileage: 24.8, safetyRatting: 3.0, seatingCapicity: 5 },
      { variantName: 'ZXI Plus AMT', price: 899000, fuleType: 'Petrol', Transmisson: 'AMT', mileage: 25.8, safetyRatting: 3.5, seatingCapicity: 5 },
      { variantName: 'ZXI CNG', price: 849000, fuleType: 'CNG', Transmisson: 'Manual', mileage: 32.9, safetyRatting: 3.0, seatingCapicity: 5 },
    ],
  },
  {
    make: 'Tata',
    model: 'Nexon',
    segement: 'SUV',
    variants: [
      { variantName: 'Smart', price: 799000, fuleType: 'Petrol', Transmisson: 'Manual', mileage: 17.6, safetyRatting: 4.5, seatingCapicity: 5 },
      { variantName: 'Fearless Plus S', price: 1199000, fuleType: 'Diesel', Transmisson: 'Automatic', mileage: 24.0, safetyRatting: 4.5, seatingCapicity: 5 },
      { variantName: 'Empowered Plus LR', price: 1499000, fuleType: 'Electric', Transmisson: 'Automatic', mileage: 437, safetyRatting: 5.0, seatingCapicity: 5 },
    ],
  },
  {
    make: 'Honda',
    model: 'City',
    segement: 'Sedan',
    variants: [
      { variantName: 'SV', price: 1199000, fuleType: 'Petrol', Transmisson: 'Manual', mileage: 17.8, safetyRatting: 4.0, seatingCapicity: 5 },
      { variantName: 'VX CVT', price: 1399000, fuleType: 'Petrol', Transmisson: 'CVT', mileage: 18.4, safetyRatting: 4.5, seatingCapicity: 5 },
      { variantName: 'ZX Hybrid', price: 1899000, fuleType: 'Hybrid', Transmisson: 'CVT', mileage: 27.1, safetyRatting: 4.5, seatingCapicity: 5 },
    ],
  },
  {
    make: 'Toyota',
    model: 'Innova Crysta',
    segement: 'MUV',
    variants: [
      { variantName: 'GX', price: 1899000, fuleType: 'Diesel', Transmisson: 'Manual', mileage: 14.1, safetyRatting: 4.0, seatingCapicity: 7 },
      { variantName: 'VX', price: 2299000, fuleType: 'Diesel', Transmisson: 'Automatic', mileage: 13.9, safetyRatting: 4.5, seatingCapicity: 7 },
    ],
  },
  {
    make: 'Mahindra',
    model: 'XUV700',
    segement: 'SUV',
    variants: [
      { variantName: 'MX', price: 1399000, fuleType: 'Petrol', Transmisson: 'Manual', mileage: 15.0, safetyRatting: 4.5, seatingCapicity: 7 },
      { variantName: 'AX7 Luxury', price: 1999000, fuleType: 'Diesel', Transmisson: 'Automatic', mileage: 17.0, safetyRatting: 5.0, seatingCapicity: 7 },
    ],
  },
];

async function seedDatabase() {
  const existingMakes = await Make.count();
  if (existingMakes > 0) {
    console.log('Database already has data, skipping seed.');
    return;
  }

  for (const entry of SEED_DATA) {
    const [make] = await Make.findOrCreate({ where: { name: entry.make } });

    const model = await Model.create({
      makeId: make.Id,
      name: entry.model,
      segement: entry.segement,
    });

    for (const variant of entry.variants) {
      await Variant.create({
        modelId: model.Id,
        ...variant,
      });
    }
  }

  console.log('Sample car data seeded successfully.');
}

module.exports = { seedDatabase };
