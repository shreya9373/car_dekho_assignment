const Make = require('./Make');
const Model = require('./Model');
const Variant = require('./Variant');
const Feature = require('./Feature');
const VariantFeature = require('./VariantFeature');
const Review = require('./Review');

Make.hasMany(Model, { foreignKey: 'makeId', as: 'models' });
Model.belongsTo(Make, { foreignKey: 'makeId', as: 'make' });

Model.hasMany(Variant, { foreignKey: 'modelId', as: 'variants' });
Variant.belongsTo(Model, { foreignKey: 'modelId', as: 'model' });

Variant.belongsToMany(Feature, {
  through: VariantFeature,
  foreignKey: 'varientId',
  otherKey: 'featureId',
  as: 'features',
});
Feature.belongsToMany(Variant, {
  through: VariantFeature,
  foreignKey: 'featureId',
  otherKey: 'varientId',
  as: 'variants',
});

VariantFeature.belongsTo(Variant, { foreignKey: 'varientId', as: 'variant' });
VariantFeature.belongsTo(Feature, { foreignKey: 'featureId', as: 'feature' });

Variant.hasMany(Review, { foreignKey: 'varientId', as: 'reviews' });
Review.belongsTo(Variant, { foreignKey: 'varientId', as: 'variant' });

module.exports = {
  Make,
  Model,
  Variant,
  Feature,
  VariantFeature,
  Review,
};
