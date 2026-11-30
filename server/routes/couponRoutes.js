import express from 'express';
import { Coupon } from '../models/Coupon.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Validate & Apply coupon
router.post('/apply', async (req, res) => {
  try {
    const { code, cartSubtotal, items } = req.body;
    if (!code) return res.status(400).json({ message: 'Please enter a coupon code' });

    const coupon = await Coupon.findOne({ code: code.toUpperCase().trim(), active: true });
    if (!coupon) {
      return res.status(404).json({ message: 'Invalid or expired coupon code' });
    }

    if (cartSubtotal < coupon.minOrder) {
      return res.status(400).json({ 
        message: `Minimum order value of ₹${coupon.minOrder} required for ${coupon.code}` 
      });
    }

    let discountAmount = 0;
    if (coupon.discountType === 'FLAT') {
      discountAmount = Math.min(coupon.discountValue, cartSubtotal);
    } else if (coupon.discountType === 'PERCENTAGE') {
      const calculated = (cartSubtotal * coupon.discountValue) / 100;
      discountAmount = Math.min(calculated, coupon.maxDiscount || 500);
    } else if (coupon.discountType === 'BOGO') {
      // Find lowest burger price or default 249
      discountAmount = coupon.discountValue;
    }

    discountAmount = Math.round(discountAmount);

    res.json({
      valid: true,
      code: coupon.code,
      title: coupon.title,
      description: coupon.description,
      discountAmount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const coupon = new Coupon(req.body);
    await coupon.save();
    res.status(201).json(coupon);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(coupon);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
