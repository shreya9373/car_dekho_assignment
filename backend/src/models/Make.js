const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Make = sequelize.define(
  'makes',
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
    tableName: 'makes',
  }
);

module.exports = Make;
