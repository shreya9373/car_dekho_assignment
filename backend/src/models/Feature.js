const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Feature = sequelize.define(
  'features',
  {
    Id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    tableName: 'features',
  }
);

module.exports = Feature;
