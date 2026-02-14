const express = require('express');
const router = express.Router();
const nhatKyController = require('../controllers/nhatky.controller');

router.get('/', nhatKyController.layNhatKy);

module.exports = router;
