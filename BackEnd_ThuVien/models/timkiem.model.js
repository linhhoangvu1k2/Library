const db = require('../config/db');





const timkiem = {
    timKiemSach: (tieu_de , callback) => {
        db.query('select * from sach where tieu_de LIKE ?', [`%${tieu_de}%`] , callback);
    } ,

    timKiem_tacgia: (tacgia , callback) => {
        db.query('select * from sach where tac_gia LIKE ?', [`%${tacgia}%`] , callback)
    }   
};

module.exports = timkiem;