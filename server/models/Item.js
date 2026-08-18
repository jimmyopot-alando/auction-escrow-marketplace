// server/models/Item.js
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Item title is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Item owner (provider) is required'],
    },
    price: {
      type: Number,
      min: 0,
    },
    status: {
      type: String,
      enum: ['available', 'unavailable'],
      default: 'available',
    },
  },
  { timestamps: true }
);

// Optional: index for faster lookups by owner
itemSchema.index({ owner: 1 });

const Item = mongoose.model('Item', itemSchema);

module.exports = Item;
