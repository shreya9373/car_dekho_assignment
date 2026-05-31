const { Variant, Model, Make, Feature, Review } = require('../models');

const variantIncludes = [
  {
    model: Model,
    as: 'model',
    attributes: ['Id', 'name', 'segement'],
    include: [{ model: Make, as: 'make', attributes: ['Id', 'name'] }],
  },
  { model: Feature, as: 'features', through: { attributes: [] } },
  { model: Review, as: 'reviews' },
];

exports.getAll = async (req, res) => {
  try {
    const variants = await Variant.findAll({
      include: variantIncludes,
      order: [['variantName', 'ASC']],
    });
    res.json(variants);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch variants', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const variant = await Variant.findByPk(req.params.id, { include: variantIncludes });
    if (!variant) {
      return res.status(404).json({ message: 'Variant not found' });
    }
    res.json(variant);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch variant', error: error.message });
  }
};

exports.getByModelId = async (req, res) => {
  try {
    const variants = await Variant.findAll({
      where: { modelId: req.params.modelId },
      include: variantIncludes,
      order: [['variantName', 'ASC']],
    });
    res.json(variants);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch variants by model', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const {
      modelId,
      variantName,
      price,
      fuleType,
      Transmisson,
      mileage,
      safetyRatting,
      seatingCapicity,
    } = req.body;

    if (!modelId || !variantName) {
      return res.status(400).json({ message: 'modelId and variantName are required' });
    }

    const variant = await Variant.create({
      modelId,
      variantName,
      price,
      fuleType,
      Transmisson,
      mileage,
      safetyRatting,
      seatingCapicity,
    });
    res.status(201).json(variant);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create variant', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const variant = await Variant.findByPk(req.params.id);
    if (!variant) {
      return res.status(404).json({ message: 'Variant not found' });
    }

    const fields = [
      'modelId',
      'variantName',
      'price',
      'fuleType',
      'Transmisson',
      'mileage',
      'safetyRatting',
      'seatingCapicity',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        variant[field] = req.body[field];
      }
    });

    await variant.save();
    res.json(variant);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update variant', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const variant = await Variant.findByPk(req.params.id);
    if (!variant) {
      return res.status(404).json({ message: 'Variant not found' });
    }
    await variant.destroy();
    res.json({ message: 'Variant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete variant', error: error.message });
  }
};
