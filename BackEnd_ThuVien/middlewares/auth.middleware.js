// middlewares/auth.middleware.js
module.exports = (req, res, next) => {
  const token = req.headers['tokenclient'];

  // Kiểm tra token 
  if (token === '123456') {
    next(); // Cho phép tiếp tục
  } else {
    res.status(401).json({ message: '❌ Unauthorized - Missing or invalid token' });
  }
};



// Chưa test

// const jwt = require('jsonwebtoken');
// const SECRET_KEY = 'your_secret_key';

// exports.verifyToken = (req, res, next) => {
//     const token = req.headers['authorization'];

//     if (!token) return res.status(403).json({ message: 'Không có token' });

//     // Token dạng "Bearer <token>", cần tách
//     const actualToken = token.split(' ')[1];

//     jwt.verify(actualToken, SECRET_KEY, (err, decoded) => {
//         if (err) return res.status(401).json({ message: 'Token không hợp lệ' });

//         req.user = decoded; // Lưu thông tin người dùng vào req
//         next();
//     });
// };
