import Admin from '../models/Admin.js';
import jwt from 'jsonwebtoken';

// Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
        expiresIn: process.env.JWT_EXPIREIN || '1h',
    });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const authUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // For first time login, check if admin exists, if not create one
        let admin = await Admin.findOne({ email });

        // This makes sure the user is created if not exists. Since this is a personal portfolio,
        // we can seed the admin if no admin is found.
        if (!admin && email === 'nor@gmail.com') {
            admin = await Admin.create({
                name: 'Nor Abdiwali Noh',
                email: 'nor@gmail.com',
                password: 'Nuur1234+',
                profilePicture: '/profile.jpg'
            });
        }

        if (admin && (await admin.matchPassword(password))) {
            res.json({
                _id: admin._id,
                name: admin.name,
                email: admin.email,
                profilePicture: admin.profilePicture,
                token: generateToken(admin._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get admin profile
// @route   GET /api/auth/profile
// @access  Private
// (Optional, if we need a middleware check)
export const getAdminProfile = async (req, res) => {
    try {
        // req.user will be populated by authMiddleware
        const admin = await Admin.findById(req.user._id).select('-password');
        if (admin) {
            res.json({
                _id: admin._id,
                name: admin.name,
                email: admin.email,
                profilePicture: admin.profilePicture,
            });
        } else {
            res.status(404).json({ message: 'Admin not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
