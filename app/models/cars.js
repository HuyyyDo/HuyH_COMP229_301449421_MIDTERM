const mongoose = require('mongoose');
const { Schema } = mongoose;

const CarSchema = new Schema(
  {
    make: {
      type: String,
      required: [true, 'Make is required'],
      trim: true
    },
    model: {
      type: String,
      required: [true, 'Model is required'],
      trim: true,
      unique: true
    },
    year: {
      type: Number,
      min: 1886,
      max: new Date().getFullYear() + 1,
      required: [true, 'Year is required']
    },
    price: {
      type: Number,
      min: 0,
      required: [true, 'Price is required']
    },
    mileage: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Car', CarSchema);
