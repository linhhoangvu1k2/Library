const db = require('../config/db');

exports.layNhatKy = (req, res) => {
  const sql = `
    SELECT nk.ma_nhat_ky, nd.ho_ten, nk.thao_tac, nk.thoi_gian
    FROM nhat_ky_he_thong nk
    JOIN nguoi_dung nd ON nk.ma_nguoi_dung = nd.ma_nguoi_dung
    ORDER BY nk.thoi_gian DESC
    LIMIT 100
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
