const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  password: {
    type: String,
    required: true,
    minlength: [8, 'Password must be at least 8 characters long']
  },
  phone: {
    type: String,
    required: true,
    match: [/^[0-9+\-]+$/, 'Please enter a valid phone number']
  },
  role: {
    type: String,
    required: true,
    default: 'user',
    enum: {
      values: ['user', 'host', 'admin'],
      message: '{VALUE} is not a valid role'
    }
  },
  profileImage: {
    type: String,
    default: ''
  },
  hostDetails: {
    businessName: { type: String },
    isVerified: { type: Boolean, default: false }
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema, 'users');