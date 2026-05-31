const path = require('path');
const dotenv = require('dotenv');

const envPaths = [
  path.join(__dirname, '../../.env'),
  path.join(__dirname, '../.env'),
];

envPaths.forEach((envPath) => {
  dotenv.config({ path: envPath });
});

module.exports = envPaths;
