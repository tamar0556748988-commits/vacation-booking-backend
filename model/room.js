const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {
    city: { type: String, required: true },
    address: { type: String },
    area: { 
      type: [String],
      enum: ['North', 'South', 'Center']
    }
  },
  price: { type: Number, required: true, min: [1, 'Price must be greater than zero'] },
  description: { 
    type: String,
    required: [true, 'A short description helps guests know what to expect']
  },
  images: [{ type: String }],
  maxGuests: { 
    type: Number,
    required: true,
    min: [1, 'Occupancy must be at least 1 guests'],
    max: [60, 'For safety reasons we limit booking to 60 guests'],
    validate: {
      validator: Number.isInteger,
      message: 'Please enter a whole number for guests'
    }
  },
  bedrooms:  { type: Number, default: 1 },
  bathrooms: { type: Number, default: 1 },
  amenities: [{ type: String }],

  // ← סוג הנכס הראשי
  type: {
    type: String,
    enum: ['Villa', 'Zimmer', 'Apartment', 'Cottage', 'Penthouse', 'Cabin'],
    required: true,
    index: true
  },

  // ← תת קטגוריה דינמית לפי הסוג
  subCategory: {
    type: String,
    enum: [
      // Villa
      'Villa with Pool', 'Large Family Villa', 'Villa with Garden', 'Quiet & Secluded',
      // Zimmer
      'Family Zimmer', 'Zimmer in Nature', 'Zimmer with Jacuzzi', 'Zimmer with Pool',
      // Apartment
      'Large Family Apartment', 'Near the Western Wall', 'Near Synagogues', 'High Floor Apartment',
      // סוגים ללא תת קטגוריה יכולים להשאיר ריק
      ''
    ],
  },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);