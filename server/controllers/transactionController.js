// server/src/controllers/transactionController.js

const Transaction = require('../models/Transaction');
const Auction = require('../models/Auction');
const logger = require('../utils/logger');

// @desc    Create a new transaction (after auction ends)
// @route   POST /api/transactions
// @access  Private (buyer only)
exports.createTransaction = async (req, res, next) => {
  try {
    const { auctionId, amount, paymentMethod } = req.body;

    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res.status(404).json({ success: false, message: 'Auction not found' });
    }

    if (auction.status !== 'ended' || !auction.winner) {
      return res.status(400).json({ success: false, message: 'Auction has not ended or no winner' });
    }

    if (auction.winner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You are not the winning bidder' });
    }

    const transaction = await Transaction.create({
      auction: auctionId,
      buyer: req.user._id,
      seller: auction.seller,
      amount,
      paymentMethod,
      status: 'pending',
    });

    logger.success(`Transaction created for auction: ${auction.title}`);

    res.status(201).json({ success: true, transaction });
  } catch (error) {
    logger.error(`Create transaction error: ${error.message}`);
    next(error);
  }
};

// @desc    Move transaction to escrow
// @route   PUT /api/transactions/:id/escrow
// @access  Private (buyer only)
exports.moveToEscrow = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    if (transaction.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to move this transaction to escrow' });
    }

    transaction.moveToEscrow();
    await transaction.save();

    logger.info(`Transaction moved to escrow: ${transaction._id}`);

    res.status(200).json({ success: true, transaction });
  } catch (error) {
    logger.error(`Escrow error: ${error.message}`);
    next(error);
  }
};

// @desc    Release funds to seller
// @route   PUT /api/transactions/:id/release
// @access  Private (admin or system)
exports.releaseFunds = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    transaction.releaseFunds();
    await transaction.save();

    logger.success(`Funds released for transaction: ${transaction._id}`);

    res.status(200).json({ success: true, transaction });
  } catch (error) {
    logger.error(`Release funds error: ${error.message}`);
    next(error);
  }
};

// @desc    Refund buyer
// @route   PUT /api/transactions/:id/refund
// @access  Private (admin or system)
exports.refundBuyer = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction not found' });
    }

    transaction.refundBuyer();
    await transaction.save();

    logger.warn(`Buyer refunded for transaction: ${transaction._id}`);

    res.status(200).json({ success: true, transaction });
  } catch (error) {
    logger.error(`Refund error: ${error.message}`);
    next(error);
  }
};

// @desc    Get all transactions for a user
// @route   GET /api/transactions
// @access  Private
exports.getUserTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({
      $or: [{ buyer: req.user._id }, { seller: req.user._id }],
    })
      .populate('auction', 'title')
      .populate('buyer', 'username email')
      .populate('seller', 'username email');

    res.status(200).json({ success: true, count: transactions.length, transactions });
  } catch (error) {
    logger.error(`Get transactions error: ${error.message}`);
    next(error);
  }
};
