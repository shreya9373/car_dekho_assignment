const { Review, Variant } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      include: [{ model: Variant, as: 'variant', attributes: ['Id', 'variantName'] }],
      order: [['Id', 'DESC']],
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch reviews', error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id, {
      include: [{ model: Variant, as: 'variant', attributes: ['Id', 'variantName'] }],
    });
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch review', error: error.message });
  }
};

exports.getByVariantId = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { varientId: req.params.variantId },
      order: [['Id', 'DESC']],
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch reviews by variant', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { varientId, rating, reviewText, user_name } = req.body;
    if (!varientId) {
      return res.status(400).json({ message: 'varientId is required' });
    }

    const review = await Review.create({ varientId, rating, reviewText, user_name });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create review', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    const { varientId, rating, reviewText, user_name } = req.body;
    if (varientId !== undefined) review.varientId = varientId;
    if (rating !== undefined) review.rating = rating;
    if (reviewText !== undefined) review.reviewText = reviewText;
    if (user_name !== undefined) review.user_name = user_name;

    await review.save();
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update review', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    await review.destroy();
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete review', error: error.message });
  }
};
