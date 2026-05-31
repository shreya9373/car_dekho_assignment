const express = require('express');
const modelController = require('../controllers/modelController');

const router = express.Router();

router.get('/', modelController.getAll);
router.get('/make/:makeId', modelController.getByMakeId);
router.get('/:id', modelController.getById);
router.post('/', modelController.create);
router.put('/:id', modelController.update);
router.delete('/:id', modelController.remove);

module.exports = router;
