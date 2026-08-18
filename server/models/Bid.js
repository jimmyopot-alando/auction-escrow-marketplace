// server/src/models/Bid.js

const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema(
  {
    auction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Auction',
      required: true,
    },
    bidder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Please enter a bid amount'],
      min: 1,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Ensure bid amount is greater than current auction price
bidSchema.pre('save', async function (next) {
  const Auction = mongoose.model('Auction');
  const auction = await Auction.findById(this.auction);

  if (!auction) {
    return next(new Error('Auction not found'));
  }

  if (this.amount <= auction.currentPrice) {
    return next(new Error('Bid must be higher than current price'));
  }

  // Update auction currentPrice and add bid reference
  auction.currentPrice = this.amount;
  auction.bids.push(this._id);
  await auction.save();

  next();
});

module.exports = mongoose.model('Bid', bidSchema);
