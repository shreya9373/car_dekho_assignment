require('../config/env');

const sequelize = require('../config/sequelize');
const { ensureDatabase } = require('../config/ensureDatabase');
const { seedDatabase } = require('../seed/seedDatabase');
require('../models');

async function run() {
  try {
    await ensureDatabase();
    await sequelize.authenticate();
    await sequelize.sync();
    process.env.SEED_DB = 'true';
    await seedDatabase();
    console.log('Seed completed.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
}

run();
