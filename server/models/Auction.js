// server/src/models/Auction.js

const mongoose = require('mongoose');

const auctionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      maxlength: 1000,
    },
    startingPrice: {
      type: Number,
      required: [true, 'Please add a starting price'],
      min: 0,
    },
    currentPrice: {
      type: Number,
      default: 0,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    bids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Bid',
      },
    ],
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'ended'],
      default: 'pending',
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Automatically set currentPrice to startingPrice when created
auctionSchema.pre('save', function (next) {
  if (this.isNew) {
    this.currentPrice = this.startingPrice;
  }
  next();
});

// Method to check if auction is active
auctionSchema.methods.isActive = function () {
  const now = new Date();
  return this.status === 'active' && now >= this.startTime && now <= this.endTime;
};

// Method to end auction and set winner
auctionSchema.methods.endAuction = function (winningBidderId) {
  this.status = 'ended';
  this.winner = winningBidderId;
};

module.exports = mongoose.model('Auction', auctionSchema);
