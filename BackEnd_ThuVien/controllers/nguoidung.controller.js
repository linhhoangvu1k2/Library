const db = require('../config/db');

//👉 Lấy danh sách người dùng
exports.getAllUsers = (req, res) => {
  const sql = `
    SELECT nd.*, vt.ten_vai_tro
    FROM nguoi_dung nd
    JOIN vai_tro vt ON nd.ma_vai_tro = vt.ma_vai_tro
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};



// 👉 Lấy 1 người dùng theo ID
exports.getUserById = (req, res) => {
  const { id } = req.params;
  db.query(
    'SELECT * FROM nguoi_dung WHERE ma_nguoi_dung = ?',
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0)
        return res.status(404).json({ message: 'Không tìm thấy người dùng' });
      res.json(results[0]);
    }
  );
};



// 👉 Thêm người dùng
exports.createUser = (req, res) => {
  const data = req.body;
  const sql = `
    INSERT INTO nguoi_dung (
      ho_ten, email, mat_khau, ngay_sinh, dia_chi, so_dien_thoai,
      ma_vai_tro, ngay_dang_ky, ngay_het_han, trang_thai
    ) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)
  `;
  const values = [
    data.ho_ten,
    data.email,
    data.mat_khau,
    data.ngay_sinh,
    data.dia_chi,
    data.so_dien_thoai,
    data.ma_vai_tro,
    data.ngay_het_han,
    data.trang_thai || 'Đang hoạt động'
  ];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: '✅ Tạo người dùng thành công', id: result.insertId });
  });
};

// 👉 Cập nhật người dùng
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const data = req.body;

  const sql = 'UPDATE nguoi_dung SET ? WHERE ma_nguoi_dung = ?';

  db.query(sql, [data, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: '✅ Cập nhật thành công' });
  });
};

// 👉 Xoá người dùng
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  db.query(
    'DELETE FROM nguoi_dung WHERE ma_nguoi_dung = ?',
    [id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: '🗑️ Đã xoá người dùng' });
    }
  );
};

// 👉 Lấy danh sách vai trò
exports.getRoles = (req, res) => {
  db.query('SELECT * FROM vai_tro', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
