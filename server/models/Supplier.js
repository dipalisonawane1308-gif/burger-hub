import mongoose from 'mongoose';

const supplierSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Meat Supplier', 'Bakery Supplier', 'Dairy Supplier', 'Fresh Foods / Veggies', 'Packaging & Supplies'], required: true },
  contactPerson: { type: String },
  phone: { type: String },
  email: { type: String },
  itemsSupplied: [{ type: String }],
  leadTimeDays: { type: Number, default: 1 }
}, { timestamps: true });

export const Supplier = mongoose.model('Supplier', supplierSchema);

const purchaseOrderSchema = new mongoose.Schema({
  poNumber: { type: String, required: true, unique: true }, // e.g. PO-2026-881
  supplierName: { type: String, required: true },
  item: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, default: 'PCS' },
  unitPrice: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Shipped', 'Received'], default: 'Pending' },
  expectedDelivery: { type: String }
}, { timestamps: true });

export const PurchaseOrder = mongoose.model('PurchaseOrder', purchaseOrderSchema);
