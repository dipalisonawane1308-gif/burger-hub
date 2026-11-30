import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true },
  title: { type: String, required: true },
  description: { type: String },
  discountType: { type: String, enum: ['FLAT', 'PERCENTAGE', 'BOGO'], required: true },
  discountValue: { type: Number, required: true }, // e.g. 50 (for flat ₹50) or 20 (for 20%)
  minOrder: { type: Number, default: 0 },
  maxDiscount: { type: Number, default: 500 },
  categoryRestriction: { type: String }, // optional, e.g. 'Combos'
  expiryDate: { type: String, default: '31 Dec 2026' },
  usageLimit: { type: Number, default: 1000 },
  usageCount: { type: Number, default: 42 },
  active: { type: Boolean, default: true }
}, { timestamps: true });

export const Coupon = mongoose.model('Coupon', couponSchema);
