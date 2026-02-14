const express = require('express');
const router = express.Router();
const dm = require('../controllers/danhmuc.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Định nghĩa route cho từng bảng

// The Loai
router.get('/theloai', authMiddleware , dm.getAll('the_loai'));
router.post('/theloai', dm.create('the_loai', 'ten_the_loai'));
router.put('/theloai/:id', dm.update('the_loai', 'ma_the_loai', 'ten_the_loai'));
router.delete('/theloai/:id', dm.delete('the_loai', 'ma_the_loai'));

// Nha Xuat Ban
router.get('/nxb', dm.getAll('nha_xuat_ban'));
router.post('/nxb', dm.create('nha_xuat_ban', 'ten_nxb'));
router.put('/nxb/:id', dm.update('nha_xuat_ban', 'ma_nxb', 'ten_nxb'));
router.delete('/nxb/:id', dm.delete('nha_xuat_ban', 'ma_nxb'));

// Ngon Ngu
router.get('/ngonngu', dm.getAll('ngon_ngu'));
router.post('/ngonngu', dm.create('ngon_ngu', 'ten_ngon_ngu'));
router.put('/ngonngu/:id', dm.update('ngon_ngu', 'ma_ngon_ngu', 'ten_ngon_ngu'));
router.delete('/ngonngu/:id', dm.delete('ngon_ngu', 'ma_ngon_ngu'));

// Khu Vuc
router.get('/khuvuc', dm.getAll('khu_vuc'));
router.post('/khuvuc', dm.create('khu_vuc', 'ten_khu_vuc'));
router.put('/khuvuc/:id', dm.update('khu_vuc', 'ma_khu_vuc', 'ten_khu_vuc'));
router.delete('/khuvuc/:id', dm.delete('khu_vuc', 'ma_khu_vuc'));

// Danh Muc
router.get('/danhmuc', dm.getAll('danh_muc'));
router.post('/danhmuc', dm.create('danh_muc', 'ten_danh_muc'));
router.put('/danhmuc/:id', dm.update('danh_muc', 'ma_danh_muc', 'ten_danh_muc'));
router.delete('/danhmuc/:id', dm.delete('danh_muc', 'ma_danh_muc'));

module.exports = router;
