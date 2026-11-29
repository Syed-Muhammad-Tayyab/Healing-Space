const User = require('../models/User');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

// --- Register ---
const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: 'All fields required'
            });
        }

        const parseList = (v, d) => (v || d).split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
        const counselorEmails = parseList(process.env.COUNSELOR_EMAILS, 'counselor@healingspace.app');

        const adminEmails = parseList(process.env.ADMIN_EMAILS, 'admin@healingspace.app');

        if (role === 'counselor' && !counselorEmails.includes(email.toLowerCase())) {
            return res.status(403).json({
                success: false,
                message: 'Access Denied: Not a valid counselor email'
            });
        }

        if (role === 'admin' && !adminEmails.includes(email.toLowerCase())) {
            return res.status(403).json({
                success: false,
                message: 'Access Denied: Not a valid admin email'
            });
        }

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        res.status(201).json({
            success: true,
            name: user.name,
            role: user.role
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// --- Login ---
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({
                success: false,
                message: "Wrong password"
            });
        }

        res.status(200).json({
            success: true,
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

// --- Get Counselors ---
const getCounselors = async (req, res) => {
    try {
        const counselors = await User.find({
            role: 'counselor'
        }).select('-password');

        res.status(200).json({
            success: true,
            data: counselors
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// --- Get Me ---
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getCounselors,
    getMe
};