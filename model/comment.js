const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: true,
      index: true  // ← הוסיפי את זה
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    text: {
      type: String,
      required: true,
      trim: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    }
  }, { timestamps: true });

module.exports = mongoose.model('Comment', commentSchema, 'reviews');