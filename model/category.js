const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique:true
  },
  description: {
    type: String,
    minlength:[10,'Description should be at least 10 characters long']
  },
  tzimmerName: {
    type: String,
    required: true
  },
  color: {
    type: String,
    default: '#3498db'
  }
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);