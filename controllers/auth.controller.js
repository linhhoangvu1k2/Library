const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.dangky = async (req , res ) => {
    const {ho_ten, email , matkhau } = req.body;
    const hash = await bcrypt.hash(matkhau, 10);
    try {
        await db.execute("INSERT INTO nguoi_dung (ho_ten, email , mat_khau, vai_tro) VALUES (?,?,?,'doc_gia') ", [ho_ten, email , hash]);
        res.status(201).json({ message: "Đăng ký thành công"});
    }
    catch (err) {
        res.status(500).json({error: err.message});
        }
    };

exports.dangnhap = async(req, res ) => {
    const {email , mat_khau} = req.body;
    try {
        const [rows] = await db.execute("select * from nguoi_dung where email = ?", [email])
        if (rows.length === 0 )  return res.status(401).json({message : "Sai thông tin đăng nhập"});

        const match = await bcrypt.compare(mat_khau , rows[0].mat_khau);
        if (!match) return res.status(401).json({message: "Sai mật khẩu"});

        const token = jwt.sign({id: rows[0].id , vai_tro: rows[1].vai_tro }, process.env.JMT_SECRET , { expiresIn: '1d'});
        res.token({token})
    }
    catch (err) {
        res.status(500).json({error: err.message});
    }
};
