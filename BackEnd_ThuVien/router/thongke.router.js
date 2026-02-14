const express = require('express');
const router = express.Router();
const thongKeController = require('../controllers/thongke.controller');

router.get('/muon-theo-thang', thongKeController.thongKeLuotMuon);
router.get('/sach-theo-the-loai', thongKeController.thongKeSachTheoTheLoai);
router.get('/nguoi-muon-nhieu-nhat', thongKeController.nguoiMuonNhieuNhat);

module.exports = router;
