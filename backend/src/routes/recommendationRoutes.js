const express = require('express');
const recommendationController = require('../controllers/recommendationController');

const router = express.Router();

router.post('/', recommendationController.recommend);

module.exports = router;
