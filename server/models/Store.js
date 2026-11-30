import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  area: { type: String, required: true },
  distance: { type: String, default: '1.2 KM' },
  address: { type: String, required: true },
  phone: { type: String, default: '+91 98765 43210' },
  openNow: { type: Boolean, default: true },
  openingHours: { type: String, default: '11:00 AM - 11:30 PM' },
  tables: [{
    tableNumber: { type: String }, // e.g. T1 to T20
    capacity: { type: Number, default: 4 },
    occupied: { type: Boolean, default: false },
    qrCode: { type: String }
  }],
  grillStations: [{
    grillId: { type: Number },
    status: { type: String, enum: ['Available', 'Busy', 'Maintenance'], default: 'Available' },
    currentOrder: { type: String },
    pattyType: { type: String },
    remainingSeconds: { type: Number, default: 0 }
  }],
  deliveryZoneKm: { type: Number, default: 7 }
}, { timestamps: true });

export const Store = mongoose.model('Store', storeSchema);
