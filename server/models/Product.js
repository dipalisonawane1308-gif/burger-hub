import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String },
  category: { 
    type: String, 
    required: true,
    enum: ['Veg Burgers', 'Chicken Burgers', 'Beef Burgers', 'Premium Burgers', 'Spicy Burgers', 'Cheese Burgers', 'Combos', 'Fries', 'Sides', 'Drinks', 'Desserts']
  },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  description: { type: String },
  image: { type: String, required: true },
  rating: { type: Number, default: 4.8 },
  reviewCount: { type: Number, default: 120 },
  veg: { type: Boolean, default: false },
  spicy: { type: Boolean, default: false },
  bestseller: { type: Boolean, default: false },
  newArrival: { type: Boolean, default: false },
  cheesy: { type: Boolean, default: false },
  premium: { type: Boolean, default: false },
  customizable: { type: Boolean, default: true },
  ingredients: [{ type: String }],
  defaultCustomization: {
    bun: { type: String, default: 'Classic Bun' },
    patty: { type: String, default: 'Veg Patty' },
    cheese: { type: String, default: 'Classic Cheese' },
    sauce: { type: String, default: 'Signature' },
    spiceLevel: { type: String, default: 'Medium' }
  },
  comboDetails: {
    burger: { type: String },
    side: { type: String },
    drink: { type: String },
    savingsText: { type: String }
  },
  inStock: { type: Boolean, default: true }
}, { timestamps: true });

export const Product = mongoose.model('Product', productSchema);
