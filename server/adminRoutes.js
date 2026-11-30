
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from './models/Admin.js';
import { Customer } from './models/Customer.js';

const router = express.Router();

// ADMIN LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase()
    }).select('+passwordHash');

    if (!admin) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.passwordHash
    );

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      { id: admin._id, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Admin login successful',
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: 'Admin login failed'
    });
  }
});

// VERIFY ADMIN TOKEN
const verifyAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        message: 'Access denied. Please login.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== 'admin') {
      return res.status(403).json({
        message: 'Admin access only'
      });
    }

    req.admin = decoded;
    next();

  } catch (error) {
    res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
};

// GET ALL CUSTOMERS (ADMIN ONLY)
router.get('/customers', verifyAdmin, async (req, res) => {
  try {
    const customers = await Customer.find()
      .select('-passwordHash')
      .sort({ createdAt: -1 });

    res.json({ customers });

  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch customers'
    });
  }
});

export default router;
