import mongoose from 'mongoose';

const orderItemCustomizationSchema = new mongoose.Schema({
  size: {
    name: { type: String, default: 'Regular' },
    price: { type: Number, default: 249 }
  },
  bun: {
    name: { type: String, default: 'Classic Bun' },
    price: { type: Number, default: 0 }
  },
  patty: {
    name: { type: String, default: 'Veg Patty' },
    quantity: { type: String, default: 'Single' }, // Single, Double, Triple
    price: { type: Number, default: 0 }
  },
  cheese: {
    name: { type: String, default: 'Classic Cheese' },
    price: { type: Number, default: 0 }
  },
  toppings: [{
    name: { type: String },
    price: { type: Number, default: 0 },
    isPremium: { type: Boolean, default: false }
  }],
  removedIngredients: [{ type: String }],
  sauce: {
    name: { type: String, default: 'Signature' },
    quantity: { type: String, default: 'Regular' }, // Regular, Extra (+20), Double (+40)
    price: { type: Number, default: 0 }
  },
  spiceLevel: { type: String, default: 'Medium' }, // Mild, Medium, Spicy, Extra Spicy
  // Visual layer stack for custom built burgers
  visualLayers: [{ type: String }]
}, { _id: false });

const orderItemSchema = new mongoose.Schema({
  productId: { type: String },
  name: { type: String, required: true },
  category: { type: String },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
  isCustomBurger: { type: Boolean, default: false },
  isCombo: { type: Boolean, default: false },
  customization: orderItemCustomizationSchema,
  comboSelection: {
    burger: { type: String },
    side: { type: String },
    drink: { type: String }
  },
  itemTotal: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true }, // e.g. BRG10245
  store: { type: String, default: 'Burger Hub — Baner' },
  orderType: { 
    type: String, 
    enum: ['DELIVERY', 'PICKUP', 'DINE_IN'], 
    default: 'DELIVERY' 
  },
  // Dine-In details
  tableNumber: { type: String }, // e.g. T14
  guests: { type: Number, default: 1 },
  // Customer details
  customer: {
    name: { type: String, default: 'Guest Foodie' },
    mobile: { type: String, default: '+91 98765 43210' },
    email: { type: String, default: 'customer@burgerhub.in' }
  },
  // Delivery address details
  deliveryAddress: {
    type: { type: String, default: 'Home' },
    flat: { type: String },
    street: { type: String },
    area: { type: String },
    city: { type: String, default: 'Pune' },
    pincode: { type: String }
  },
  // Scheduling
  deliveryTimeType: { type: String, default: 'ASAP' }, // 'ASAP' or 'SCHEDULE'
  scheduledTime: { type: String, default: '25-35 min' },
  pickupTime: { type: String },
  specialInstructions: { type: String, default: '' },
  items: [orderItemSchema],
  // Pricing breakdown
  pricing: {
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true }
  },
  couponApplied: {
    code: { type: String },
    discountAmount: { type: Number, default: 0 }
  },
  rewardPointsUsed: { type: Number, default: 0 },
  payment: {
    method: { 
      type: String, 
      enum: ['UPI', 'Card', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallet', 'Cash'],
      default: 'UPI' 
    },
    status: { type: String, enum: ['PAID', 'PENDING', 'FAILED', 'REFUNDED'], default: 'PAID' },
    transactionId: { type: String }
  },
  // Real-time Kitchen Stages
  kitchenStatus: {
    type: String,
    enum: [
      'CONFIRMED', 
      'PREP', 
      'GRILLING', 
      'ASSEMBLY', 
      'QUALITY_CHECK', 
      'PACKED', 
      'READY', 
      'OUT_FOR_DELIVERY', 
      'DELIVERED'
    ],
    default: 'CONFIRMED'
  },
  // Quality Check items
  qualityCheck: {
    correctBurger: { type: Boolean, default: false },
    correctPatty: { type: Boolean, default: false },
    correctCheese: { type: Boolean, default: false },
    correctToppings: { type: Boolean, default: false },
    correctSauce: { type: Boolean, default: false },
    correctSides: { type: Boolean, default: false },
    approved: { type: Boolean, default: false },
    approvedBy: { type: String }
  },
  // Packaging checklist
  packagingChecklist: {
    burgerBox: { type: Boolean, default: false },
    friesBox: { type: Boolean, default: false },
    drinkCup: { type: Boolean, default: false },
    extraSauceCups: { type: Boolean, default: false },
    napkinsAndCutlery: { type: Boolean, default: false },
    packed: { type: Boolean, default: false }
  },
  // Delivery Partner tracking
  deliveryPartner: {
    name: { type: String, default: 'Rahul Sharma' },
    phone: { type: String, default: '+91 91234 56789' },
    vehicle: { type: String, default: 'Electric Scooter (MH 12 AB 4590)' },
    etaMinutes: { type: Number, default: 18 },
    rating: { type: Number, default: 4.9 },
    currentLocation: {
      lat: { type: Number, default: 18.5590 },
      lng: { type: Number, default: 73.7868 }
    }
  },
  // Review given
  isReviewed: { type: Boolean, default: false }
}, { timestamps: true });

export const Order = mongoose.model('Order', orderSchema);
