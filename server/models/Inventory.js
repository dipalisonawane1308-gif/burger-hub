import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: { 
    type: String, 
    enum: ['patty', 'bun', 'cheese', 'topping', 'sauce', 'side', 'beverage', 'packaging'], 
    required: true 
  },
  currentStock: { type: Number, required: true, default: 100 },
  unit: { type: String, enum: ['PCS', 'KG', 'LITERS', 'PACKS'], default: 'PCS' },
  minThreshold: { type: Number, default: 20 },
  unitCost: { type: Number, default: 15 },
  supplier: { type: String, default: 'National Foods' },
  lastRestocked: { type: Date, default: Date.now }
}, { timestamps: true });

export const Inventory = mongoose.model('Inventory', inventorySchema);
