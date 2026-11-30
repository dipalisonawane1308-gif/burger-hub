import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema({
  batchNumber: { type: String, required: true, unique: true }, // e.g. BATCH #52
  type: { type: String, default: 'Patty Preparation' },
  pattyType: { type: String, required: true }, // 'Chicken Patty', 'Veg Patty', 'Paneer Patty'
  quantity: { type: Number, required: true },
  preparedAt: { type: String, default: '08:00 AM' },
  chef: { type: String, default: 'Chef Vikrant' },
  status: { type: String, enum: ['Preparing', 'Ready', 'Completed'], default: 'Ready' }
}, { timestamps: true });

export const Batch = mongoose.model('Batch', batchSchema);
