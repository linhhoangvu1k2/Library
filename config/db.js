const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();


const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
});
// Kiểm tra kết nối:
db.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Kết nối MySQL thất bại:', err.message);
    } else {
        console.log('✅ Đã kết nối MySQL thành công!');
        connection.release(); // Trả kết nối về pool
    }
});

module.exports = db.promise(); // Dùng Promise để async/await
