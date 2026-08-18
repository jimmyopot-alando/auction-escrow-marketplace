// server/src/models/Transaction.js

const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    auction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Auction',
      required: true,
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Transaction amount is required'],
      min: 1,
    },
    status: {
      type: String,
      enum: ['pending', 'escrow', 'released', 'refunded', 'failed'],
      default: 'pending',
    },
    paymentMethod: {
      type: String,
      enum: ['card', 'paypal', 'mpesa', 'crypto'],
      required: true,
    },
    escrowReleaseDate: {
      type: Date,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Method to move funds into escrow
transactionSchema.methods.moveToEscrow = function () {
  this.status = 'escrow';
};

// Method to release funds to seller
transactionSchema.methods.releaseFunds = function () {
  this.status = 'released';
  this.escrowReleaseDate = new Date();
};

// Method to refund buyer
transactionSchema.methods.refundBuyer = function () {
  this.status = 'refunded';
};

module.exports = mongoose.model('Transaction', transactionSchema);
