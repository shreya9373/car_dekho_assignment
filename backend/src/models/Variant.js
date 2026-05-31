const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Variant = sequelize.define(
  'variants',
  {
    Id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    modelId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    variantName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: true,
    },
    fuleType: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    Transmisson: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    mileage: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    safetyRatting: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    seatingCapicity: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: 'variants',
  }
);

module.exports = Variant;
