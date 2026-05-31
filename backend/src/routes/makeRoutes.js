const express = require('express');
const makeController = require('../controllers/makeController');

const router = express.Router();

router.get('/', makeController.getAll);
router.get('/:id', makeController.getById);
router.post('/', makeController.create);
router.put('/:id', makeController.update);
router.delete('/:id', makeController.remove);

module.exports = router;
