const { VariantFeature, Variant, Feature } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const variantFeatures = await VariantFeature.findAll({
      include: [
        { model: Variant, as: 'variant', attributes: ['Id', 'variantName'] },
        { model: Feature, as: 'feature', attributes: ['Id', 'name'] },
      ],
    });
    res.json(variantFeatures);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch variant features', error: error.message });
  }
};

exports.getByVariantId = async (req, res) => {
  try {
    const variantFeatures = await VariantFeature.findAll({
      where: { varientId: req.params.variantId },
      include: [{ model: Feature, as: 'feature', attributes: ['Id', 'name'] }],
    });
    res.json(variantFeatures);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch variant features', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { varientId, featureId } = req.body;
    if (!varientId || !featureId) {
      return res.status(400).json({ message: 'varientId and featureId are required' });
    }

    const existing = await VariantFeature.findOne({ where: { varientId, featureId } });
    if (existing) {
      return res.status(409).json({ message: 'Variant feature mapping already exists' });
    }

    const variantFeature = await VariantFeature.create({ varientId, featureId });
    res.status(201).json(variantFeature);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create variant feature', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const { varientId, featureId } = req.params;
    const variantFeature = await VariantFeature.findOne({
      where: { varientId, featureId },
    });

    if (!variantFeature) {
      return res.status(404).json({ message: 'Variant feature mapping not found' });
    }

    await variantFeature.destroy();
    res.json({ message: 'Variant feature mapping deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete variant feature', error: error.message });
  }
};
