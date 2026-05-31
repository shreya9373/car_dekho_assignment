const express = require('express');
const variantFeatureController = require('../controllers/variantFeatureController');

const router = express.Router();

router.get('/', variantFeatureController.getAll);
router.get('/variant/:variantId', variantFeatureController.getByVariantId);
router.post('/', variantFeatureController.create);
router.delete('/:varientId/:featureId', variantFeatureController.remove);

module.exports = router;
