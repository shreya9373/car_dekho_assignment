require('./config/env');

const app = require('./app');
const sequelize = require('./config/sequelize');
const { ensureDatabase } = require('./config/ensureDatabase');
const { seedDatabase } = require('./seed/seedDatabase');
require('./models');

const PORT = process.env.PORT || 5000;
const MAX_RETRIES = 30;
const RETRY_DELAY_MS = 2000;

async function connectWithRetry() {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      await ensureDatabase();
      await sequelize.authenticate();
      return;
    } catch (error) {
      if (attempt === MAX_RETRIES) {
        throw error;
      }
      console.log(`Database not ready (attempt ${attempt}/${MAX_RETRIES}), retrying...`);
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    }
  }
}

const startServer = async () => {
  try {
    await connectWithRetry();
    console.log('Database connection established successfully.');

    const syncOptions = process.env.DB_SYNC_ALTER === 'true' ? { alter: true } : {};
    await sequelize.sync(syncOptions);
    console.log('Database models synchronized.');

    if (process.env.SEED_DB === 'true') {
      await seedDatabase();
    }

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error.message);
    process.exit(1);
  }
};

startServer();
