const { Op } = require('sequelize');
const { Variant, Model, Make } = require('../models');
const sequelize = require('../config/sequelize');

async function findRecommendationCandidates({ budget, fuelType, familySize }) {
  return Variant.findAll({
    where: {
      price: {
        [Op.lte]: budget,
        [Op.gt]: 0,
      },
      [Op.and]: sequelize.where(
        sequelize.fn('LOWER', sequelize.col('fuleType')),
        sequelize.fn('LOWER', fuelType)
      ),
      seatingCapicity: {
        [Op.gte]: familySize,
      },
    },
    include: [
      {
        model: Model,
        as: 'model',
        attributes: ['Id', 'name', 'segement'],
        include: [{ model: Make, as: 'make', attributes: ['Id', 'name'] }],
      },
    ],
    order: [['price', 'ASC']],
  });
}

module.exports = { findRecommendationCandidates };
