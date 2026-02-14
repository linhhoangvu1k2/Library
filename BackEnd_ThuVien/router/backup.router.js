const express = require('express');
const router = express.Router();
const backupController = require('../controllers/backup.controller');

router.get('/', backupController.backupDatabase);

module.exports = router;
