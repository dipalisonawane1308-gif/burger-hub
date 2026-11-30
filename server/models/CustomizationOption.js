import mongoose from 'mongoose';

const customizationOptionSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['size', 'bun', 'patty', 'cheese', 'topping', 'premium_topping', 'sauce', 'spice_level', 'side', 'drink']
  },
  name: { type: String, required: true },
  price: { type: Number, default: 0 },
  included: { type: Boolean, default: false },
  calories: { type: Number, default: 50 },
  color: { type: String }, // For visual burger builder (e.g. #f4a261 for bun, #582f0e for patty)
  description: { type: String },
  badge: { type: String },
  available: { type: Boolean, default: true }
}, { timestamps: true });

export const CustomizationOption = mongoose.model('CustomizationOption', customizationOptionSchema);
