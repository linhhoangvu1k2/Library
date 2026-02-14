const express = require('express');
const router = express.Router();
const TimKiemController = require('../controllers/timkiem.controller');


router.get('/timkiemsach/:tieu_de' , TimKiemController.timkiemsach);
router.get('/timkiemtacgia/:tac_gia', TimKiemController.timkiem_tacgia);

module.exports = router;