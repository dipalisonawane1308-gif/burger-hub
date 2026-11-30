import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Customer } from '../models/Customer.js';

const router = express.Router();

// CUSTOMER REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, mobile, email, password } = req.body;

    if (!name || !mobile || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingCustomer = await Customer.findOne({
      $or: [{ mobile }, { email }]
    });

    if (existingCustomer) {
      return res.status(409).json({
        message: 'Mobile number or email already registered'
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const customer = await Customer.create({
      name,
      mobile,
      email,
      passwordHash
    });

    res.status(201).json({
      message: 'Registration successful',
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        mobile: customer.mobile
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed' });
  }
});

// CUSTOMER LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const customer = await Customer.findOne({ email }).select('+passwordHash');

    if (!customer || !customer.passwordHash) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, customer.passwordHash);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: customer._id, role: 'customer' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login successful',
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        mobile: customer.mobile
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed' });
  }
});

export default router;