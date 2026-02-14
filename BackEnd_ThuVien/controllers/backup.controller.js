const { exec } = require('child_process');
const path = require('path');

exports.backupDatabase = (req, res) => {
  const filename = `backup_qlthuvien_${Date.now()}.sql`;
  const filepath = path.join(__dirname, '../backup/', filename);

  const command = `mysqldump -u root -pkhongbiet100104 QL_ThuVien > "${filepath}"`;

  exec(command, (err, stdout, stderr) => {
    if (err) {
      return res.status(500).json({ error: stderr });
    }
    res.json({ message: '✅ Sao lưu thành công', file: filename });
  });
};
