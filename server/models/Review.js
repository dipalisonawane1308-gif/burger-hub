import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true },
  customerName: { type: String, default: 'Dipal' },
  overallRating: { type: Number, required: true, default: 5 },
  tasteRating: { type: Number, default: 5 },
  pattyRating: { type: Number, default: 5 },
  bunRating: { type: Number, default: 5 },
  cheeseRating: { type: Number, default: 5 },
  packagingRating: { type: Number, default: 5 },
  deliveryRating: { type: Number, default: 5 },
  comment: { type: String },
  burgerName: { type: String, default: 'Double Chicken Burger' },
  verifiedOrder: { type: Boolean, default: true }
}, { timestamps: true });

export const Review = mongoose.model('Review', reviewSchema);

const supportTicketSchema = new mongoose.Schema({
  ticketNumber: { type: String, required: true, unique: true }, // e.g. TKT-1049
  orderNumber: { type: String, required: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String },
  issueType: { 
    type: String, 
    enum: [
      'Wrong Burger', 
      'Missing Item', 
      'Cold Food', 
      'Burnt Patty', 
      'Wrong Customization', 
      'Late Delivery', 
      'Payment', 
      'Refund', 
      'Cancellation',
      'Other'
    ],
    required: true 
  },
  description: { type: String, required: true },
  refundRequested: { type: Boolean, default: false },
  refundAmount: { type: Number, default: 0 },
  refundStatus: { type: String, enum: ['None', 'Pending', 'Approved', 'Rejected'], default: 'None' },
  status: { type: String, enum: ['OPEN', 'IN_REVIEW', 'RESOLVED', 'CLOSED'], default: 'OPEN' },
  resolutionNote: { type: String }
}, { timestamps: true });

export const SupportTicket = mongoose.model('SupportTicket', supportTicketSchema);
