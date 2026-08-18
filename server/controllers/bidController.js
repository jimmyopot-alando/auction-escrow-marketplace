// server/src/controllers/bidController.js

const Bid = require('../models/Bid');
const Auction = require('../models/Auction');
const logger = require('../utils/logger');

// @desc    Place a new bid
// @route   POST /api/bids/:auctionId
// @access  Private (buyer only)
exports.placeBid = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const auctionId = req.params.auctionId;

    const auction = await Auction.findById(auctionId);

    if (!auction) {
      return res.status(404).json({ success: false, message: 'Auction not found' });
    }

    if (!auction.isActive()) {
      return res.status(400).json({ success: false, message: 'Auction is not active' });
    }

    // Create new bid
    const bid = await Bid.create({
      auction: auctionId,
      bidder: req.user._id,
      amount,
    });

    logger.success(`Bid placed: ${amount} by ${req.user.email}`);

    res.status(201).json({ success: true, bid });
  } catch (error) {
    logger.error(`Place bid error: ${error.message}`);
    next(error);
  }
};

// @desc    Get all bids for an auction
// @route   GET /api/bids/:auctionId
// @access  Public
exports.getBidsForAuction = async (req, res, next) => {
  try {
    const auctionId = req.params.auctionId;

    const bids = await Bid.find({ auction: auctionId })
      .populate('bidder', 'username email')
      .sort({ amount: -1 });

    res.status(200).json({ success: true, count: bids.length, bids });
  } catch (error) {
    logger.error(`Get bids error: ${error.message}`);
    next(error);
  }
};

// @desc    Get a single bid by ID
// @route   GET /api/bids/:id
// @access  Public
exports.getBidById = async (req, res, next) => {
  try {
    const bid = await Bid.findById(req.params.id).populate('bidder', 'username email');

    if (!bid) {
      return res.status(404).json({ success: false, message: 'Bid not found' });
    }

    res.status(200).json({ success: true, bid });
  } catch (error) {
    logger.error(`Get bid error: ${error.message}`);
    next(error);
  }
};
