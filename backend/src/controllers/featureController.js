const { Feature } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const features = await Feature.findAll({ order: [['name', 'ASC']] });
    res.json(features);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch features', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const feature = await Feature.findByPk(req.params.id);
    if (!feature) {
      return res.status(404).json({ message: 'Feature not found' });
    }
    res.json(feature);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch feature', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'name is required' });
    }
    const feature = await Feature.create({ name });
    res.status(201).json(feature);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create feature', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const feature = await Feature.findByPk(req.params.id);
    if (!feature) {
      return res.status(404).json({ message: 'Feature not found' });
    }
    const { name } = req.body;
    if (name !== undefined) feature.name = name;
    await feature.save();
    res.json(feature);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update feature', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const feature = await Feature.findByPk(req.params.id);
    if (!feature) {
      return res.status(404).json({ message: 'Feature not found' });
    }
    await feature.destroy();
    res.json({ message: 'Feature deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete feature', error: error.message });
  }
};
