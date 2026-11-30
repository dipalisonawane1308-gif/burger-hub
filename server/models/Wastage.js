import mongoose from 'mongoose';

const wastageSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, default: 'PCS' },
  reason: { 
    type: String, 
    enum: ['Expired', 'Burnt', 'Damaged', 'Production Error', 'Dropped', 'Other'], 
    default: 'Burnt' 
  },
  costLoss: { type: Number, default: 0 },
  loggedBy: { type: String, default: 'Kitchen Lead' },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

export const Wastage = mongoose.model('Wastage', wastageSchema);
