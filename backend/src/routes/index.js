const express = require('express');
const makeRoutes = require('./makeRoutes');
const modelRoutes = require('./modelRoutes');
const variantRoutes = require('./variantRoutes');
const featureRoutes = require('./featureRoutes');
const variantFeatureRoutes = require('./variantFeatureRoutes');
const reviewRoutes = require('./reviewRoutes');
const recommendationRoutes = require('./recommendationRoutes');

const router = express.Router();

router.use('/makes', makeRoutes);
router.use('/models', modelRoutes);
router.use('/variants', variantRoutes);
router.use('/features', featureRoutes);
router.use('/variant-features', variantFeatureRoutes);
router.use('/reviews', reviewRoutes);
router.use('/recommendations', recommendationRoutes);

module.exports = router;
