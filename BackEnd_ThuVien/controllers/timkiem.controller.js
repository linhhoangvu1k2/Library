const timkiem = require('../models/timkiem.model');

exports.timkiemsach = (req , res ) => {
    const rawTieuDe = req.params.tieu_de;
    const tieu_de = decodeURIComponent(rawTieuDe);
    timkiem.timKiemSach(tieu_de , (err , results ) => {
        if (err) return res.status(500).json({messge : err});
        res.status(201).json({ Message : 'Tìm kiếm thành công',
            Data: results
        })
    })
}

exports.timkiem_tacgia = (req , res) => {
    const rawTacGia = req.params.tac_gia;
    const tacgia = decodeURIComponent(rawTacGia);
    timkiem.timKiem_tacgia(tacgia , (err , results) => {
    if (err) return res.status(500).json({Message : err});
    res.status(201).json({Message: 'Tìm kiếm thành công',
        Data: results
    })
    })
 }