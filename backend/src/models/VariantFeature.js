const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const VariantFeature = sequelize.define(
  'variantFeature',
  {
    varientId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
    featureId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
  },
  {
    tableName: 'variantFeature',
  }
);

module.exports = VariantFeature;
