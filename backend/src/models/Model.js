const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Model = sequelize.define(
  'models',
  {
    Id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    makeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    segement: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
  },
  {
    tableName: 'models',
  }
);

module.exports = Model;
