const { Model, Make } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const models = await Model.findAll({
      include: [{ model: Make, as: 'make', attributes: ['Id', 'name'] }],
      order: [['name', 'ASC']],
    });
    res.json(models);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch models', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const model = await Model.findByPk(req.params.id, {
      include: [{ model: Make, as: 'make', attributes: ['Id', 'name'] }],
    });
    if (!model) {
      return res.status(404).json({ message: 'Model not found' });
    }
    res.json(model);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch model', error: error.message });
  }
};

exports.getByMakeId = async (req, res) => {
  try {
    const models = await Model.findAll({
      where: { makeId: req.params.makeId },
      order: [['name', 'ASC']],
    });
    res.json(models);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch models by make', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { makeId, name, segement } = req.body;
    if (!makeId || !name) {
      return res.status(400).json({ message: 'makeId and name are required' });
    }
    const model = await Model.create({ makeId, name, segement });
    res.status(201).json(model);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create model', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const model = await Model.findByPk(req.params.id);
    if (!model) {
      return res.status(404).json({ message: 'Model not found' });
    }
    const { makeId, name, segement } = req.body;
    if (makeId !== undefined) model.makeId = makeId;
    if (name !== undefined) model.name = name;
    if (segement !== undefined) model.segement = segement;
    await model.save();
    res.json(model);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update model', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const model = await Model.findByPk(req.params.id);
    if (!model) {
      return res.status(404).json({ message: 'Model not found' });
    }
    await model.destroy();
    res.json({ message: 'Model deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete model', error: error.message });
  }
};
