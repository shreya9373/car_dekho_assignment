const express = require('express');
const variantController = require('../controllers/variantController');

const router = express.Router();

router.get('/', variantController.getAll);
router.get('/model/:modelId', variantController.getByModelId);
router.get('/:id', variantController.getById);
router.post('/', variantController.create);
router.put('/:id', variantController.update);
router.delete('/:id', variantController.remove);

module.exports = router;
