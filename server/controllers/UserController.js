
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';



//Register User : /api/user/register
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ message: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);


        const user = await User.create({ name, email, password: hashedPassword });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // res.status(201).json({message:"User registered successfully"});

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 3600000 // 1 hour
        })

        return res.json({ success: true, message: { email: user.email, name: user.name } });

    } catch (err) {
        console.error(err);
        res.json({ success: false, message: { message: err.message } });
    }
}


//login user : /api/user/login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({ success: false, message: "Email & Password Are Required" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "Invalid Email or Password" });
        }
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid Email or Password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // res.status(201).json({message:"User registered successfully"});

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 3600000 // 1 hour
        })

        return res.json({ success: true, user: { email: user.email, name: user.name } });

    } catch (err) {
        console.error(err);
        res.json({ success: false, message: { message: err.message } });
    }
}


//Check Auth
export const isAuth = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        return res.json({ success: true, user });

    } catch (err) {

        console.error(err);
        res.json({ success: false, message: err.message });

    }
}

//Logout User : /api/user/logout
export const logout = async (req, res) => {
    try {
        res.cookie('token', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 0
        });

        return res.json({ success: true, message: "Logged out successfully" });
    } catch (err) {
        console.error(err);
        res.json({ success: false, message: err.message });
    }
}