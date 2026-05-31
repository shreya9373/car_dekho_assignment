const express = require('express');
const featureController = require('../controllers/featureController');

const router = express.Router();

router.get('/', featureController.getAll);
router.get('/:id', featureController.getById);
router.post('/', featureController.create);
router.put('/:id', featureController.update);
router.delete('/:id', featureController.remove);

module.exports = router;
