const { Sequelize } = require('sequelize');

async function ensureDatabase() {
  const dbName = process.env.DB_NAME;
  if (!dbName) return;

  const sequelize = new Sequelize('master', process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT, 10) || 1433,
    dialect: 'mssql',
    dialectOptions: {
      options: {
        encrypt: process.env.DB_ENCRYPT === 'true',
        trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
      },
    },
    logging: false,
  });

  try {
    await sequelize.query(
      `IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'${dbName}')
       BEGIN
         CREATE DATABASE [${dbName}];
       END`
    );
  } finally {
    await sequelize.close();
  }
}

module.exports = { ensureDatabase };
