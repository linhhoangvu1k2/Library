const db = require('../config/db');

// Số lượt mượn sách theo tháng
exports.thongKeLuotMuon = (req, res) => {
  const sql = `
    SELECT 
      MONTH(ngay_muon) AS thang,
      COUNT(*) AS so_luot_muon
    FROM phieu_muon
    GROUP BY MONTH(ngay_muon)
    ORDER BY thang ASC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
};

// Số sách theo thể loại
exports.thongKeSachTheoTheLoai = (req, res) => {
  const sql = `
    SELECT the_loai.ten_the_loai, COUNT(*) AS so_sach
    FROM sach
    JOIN the_loai ON sach.ma_the_loai = the_loai.ma_the_loai
    GROUP BY the_loai.ten_the_loai
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
};

// Người mượn nhiều nhất
exports.nguoiMuonNhieuNhat = (req, res) => {
  const sql = `
    SELECT nd.ma_nguoi_dung, nd.ho_ten, COUNT(pm.ma_phieu_muon) AS so_luot_muon
    FROM phieu_muon pm
    JOIN nguoi_dung nd ON pm.ma_doc_gia = nd.ma_nguoi_dung
    GROUP BY pm.ma_doc_gia
    ORDER BY so_luot_muon DESC
    LIMIT 1
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
};
