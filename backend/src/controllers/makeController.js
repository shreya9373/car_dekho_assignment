const { Make } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const makes = await Make.findAll({ order: [['name', 'ASC']] });
    res.json(makes);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch makes', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const make = await Make.findByPk(req.params.id);
    if (!make) {
      return res.status(404).json({ message: 'Make not found' });
    }
    res.json(make);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch make', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'name is required' });
    }
    const make = await Make.create({ name });
    res.status(201).json(make);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create make', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const make = await Make.findByPk(req.params.id);
    if (!make) {
      return res.status(404).json({ message: 'Make not found' });
    }
    const { name } = req.body;
    if (name !== undefined) make.name = name;
    await make.save();
    res.json(make);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update make', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const make = await Make.findByPk(req.params.id);
    if (!make) {
      return res.status(404).json({ message: 'Make not found' });
    }
    await make.destroy();
    res.json({ message: 'Make deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete make', error: error.message });
  }
};
