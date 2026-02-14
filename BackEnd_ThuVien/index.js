const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const userRoutes = require('./router/user.router');
const thongKeRoutes = require('./router/thongke.router');
const nhatKyRoutes = require('./router/nhatky.router');
const backupRoutes = require('./router/backup.router'); // chưa chạy
const nguoiDungRoutes = require('./router/nguoidung.router');
const vaiTroRoutes = require('./router/vaitro.router');
const danhMucRoutes = require('./router/danhmuc.router');
const timkiemRouter = require('./router/timkiem.router');
const timkiemTacGiaRouter = require('./router/timkiem.router')

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json()); // Đọc JSON từ body request
app.use(cors());
app.use('/api/users', userRoutes);
app.use('/api/thongke', thongKeRoutes);
app.use('/api/nhatky', nhatKyRoutes);
app.use('/api/backup', backupRoutes);
app.use('/api/nguoidung', nguoiDungRoutes);
app.use('/api/vaitro', vaiTroRoutes);
app.use('/api/danhmuc', danhMucRoutes);
app.use('/api/timkiem', timkiemRouter);


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
