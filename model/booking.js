// models/Booking.js
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please provide the guest user']
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: true
  },
  checkInDate: {
    type: Date,
    required: true
  },
  checkOutDate: {
    type: Date,
    required: true,
    validate: {
      validator: function(value) {
        return value > this.checkInDate;
      },
      message: 'Check-out date must be after the check-in date'
    }
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'rejected'],
    default: 'pending'
  },
  totalPrice: {
    type: Number,
    required: true,
    min: [1, 'Final price must be at least 1 unit of currency']
  },
  // ✅ נוסף — לשמירת אסמכתא מ-Stripe
  stripePaymentId: {
    type: String,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);