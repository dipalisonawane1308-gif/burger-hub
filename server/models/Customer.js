import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  passwordHash: { type: String, select: false },
  rewardPoints: { type: Number, default: 650 }, // 100 points = ₹10
  membership: {
    active: { type: Boolean, default: false },
    plan: { type: String, default: 'BURGER CLUB' },
    annualPrice: { type: Number, default: 699 },
    benefits: [{ type: String }],
    validUntil: { type: Date }
  },
  savedAddresses: [{
    label: { type: String, default: 'Home' },
    flat: { type: String },
    street: { type: String },
    area: { type: String },
    city: { type: String, default: 'Pune' },
    pincode: { type: String }
  }],
  favorites: [{ type: String }], // Array of product names
  giftCards: [{
    code: { type: String },
    amount: { type: Number },
    balance: { type: Number },
    active: { type: Boolean, default: true }
  }],
  totalOrders: { type: Number, default: 14 },
  totalSpend: { type: Number, default: 7850 }
}, { timestamps: true });

export const Customer = mongoose.model('Customer', customerSchema);
