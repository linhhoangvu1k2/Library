const db = require('../config/db');

// Lấy tất cả vai trò
exports.getAllRoles = (req, res) => {
  const sql = `SELECT * FROM vai_tro`;
  db.query(sql, (err, data) => {
    if (err) return res.status(500).json({ error: err });
    res.json(data);
  });
};

// Tạo vai trò mới
exports.createRole = (req, res) => {
  const { ten_vai_tro } = req.body;
  const sql = `INSERT INTO vai_tro (ten_vai_tro) VALUES (?)`;
  db.query(sql, [ten_vai_tro], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Thêm vai trò thành công', id: result.insertId });
  });
};

// Cập nhật vai trò
exports.updateRole = (req, res) => {
  const { id } = req.params;
  const { ten_vai_tro } = req.body;
  const sql = `UPDATE vai_tro SET ten_vai_tro = ? WHERE ma_vai_tro = ?`;
  db.query(sql, [ten_vai_tro, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Cập nhật vai trò thành công' });
  });
};

// Xoá vai trò
exports.deleteRole = (req, res) => {
  const { id } = req.params;
  const sql = `DELETE FROM vai_tro WHERE ma_vai_tro = ?`;
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Đã xoá vai trò' });
  });
};
