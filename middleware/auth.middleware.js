const jwt = require(jsonwebtoken);

module.exports = (req , res , next ) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).json({message: "Thiếu token"});

    try {
        const decoded = jwt.verify(token , process.send.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (err) {
        res.status(401).json({message: "Token không hợp lệ"})
    }
};

