const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '15m' });
const generateRefreshToken = (user) => jwt.sign({ id: user._id }, process.env.REFRESH_SECRET, { expiresIn: '7d' });

exports.register = async (req,res)=>{
    try{
        const { name, email, password, role } = req.body;
        const user = await User.create({ name, email, password, role });
        const token = generateToken(user);
        const refreshToken = generateRefreshToken(user);
        user.refreshToken = refreshToken;
        await user.save();
        res.status(201).json({ token, refreshToken, user });
    }catch(err){ res.status(500).json({ message: err.message }); }
};

exports.login = async (req,res)=>{
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user || !(await user.comparePassword(password))) return res.status(400).json({ message: 'Invalid credentials' });
        const token = generateToken(user);
        const refreshToken = generateRefreshToken(user);
        user.refreshToken = refreshToken;
        await user.save();
        res.json({ token, refreshToken, user });
    }catch(err){ res.status(500).json({ message: err.message }); }
};

exports.refreshToken = async (req,res)=>{
    const { token } = req.body;
    if(!token) return res.status(400).json({ message: 'No token provided' });
    try{
        const decoded = jwt.verify(token, process.env.REFRESH_SECRET);
        const user = await User.findById(decoded.id);
        if(!user || user.refreshToken !== token) return res.status(403).json({ message: 'Forbidden' });
        const newToken = generateToken(user);
        const newRefresh = generateRefreshToken(user);
        user.refreshToken = newRefresh;
        await user.save();
        res.json({ token: newToken, refreshToken: newRefresh });
    }catch(err){ res.status(403).json({ message: 'Invalid token' }); }
};
