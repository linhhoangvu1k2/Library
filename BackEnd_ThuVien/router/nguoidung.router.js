const express = require('express');
const router = express.Router();
const controller = require('../controllers/nguoidung.controller');

// Danh sách người dùng
router.get('/', controller.getAllUsers);

// Lấy 1 người dùng theo ID
router.get('/:id', controller.getUserById);

// Tạo người dùng mới
router.post('/', controller.createUser);

// Cập nhật người dùng
router.put('/:id', controller.updateUser);

// Xoá người dùng
router.delete('/:id', controller.deleteUser);

// Lấy danh sách vai trò
router.get('/danh-muc/vai-tro/all', controller.getRoles);

module.exports = router;
