const db = require('../config/db');

// Tạo hàm dùng chung cho từng bảng danh mục
exports.getAll = (table) => (req, res) => {
  const sql = `SELECT * FROM ${table}`;
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
};

exports.create = (table, column) => (req, res) => {
  const ten = req.body[column];
  const sql = `INSERT INTO ${table} (${column}) VALUES (?)`;
  db.query(sql, [ten], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Thêm thành công', id: result.insertId });
  });
};

exports.update = (table, idColumn, nameColumn) => (req, res) => {
  const id = req.params.id;
  const ten = req.body[nameColumn];
  const sql = `UPDATE ${table} SET ${nameColumn} = ? WHERE ${idColumn} = ?`;
  db.query(sql, [ten, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Cập nhật thành công' });
  });
};

exports.delete = (table, idColumn) => (req, res) => {
  const id = req.params.id;
  const sql = `DELETE FROM ${table} WHERE ${idColumn} = ?`;
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Xoá thành công' });
  });
};
