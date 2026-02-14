const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/dangky', authController.dangky);
router.post('/dangnhap', authController.dangnhap);

module.exports = router;
