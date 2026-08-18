// server/src/controllers/auctionController.js

const Auction = require('../models/Auction');
const logger = require('../utils/logger');

// @desc    Create a new auction
// @route   POST /api/auctions
// @access  Private (seller only)
exports.createAuction = async (req, res, next) => {
  try {
    const { title, description, startingPrice, startTime, endTime } = req.body;

    const auction = await Auction.create({
      title,
      description,
      startingPrice,
      startTime,
      endTime,
      seller: req.user._id,
    });

    logger.success(`Auction created: ${auction.title}`);

    res.status(201).json({ success: true, auction });
  } catch (error) {
    logger.error(`Create auction error: ${error.message}`);
    next(error);
  }
};

// @desc    Get all auctions
// @route   GET /api/auctions
// @access  Public
exports.getAuctions = async (req, res, next) => {
  try {
    const auctions = await Auction.find()
      .populate('seller', 'username email')
      .populate('winner', 'username email');

    res.status(200).json({ success: true, count: auctions.length, auctions });
  } catch (error) {
    logger.error(`Get auctions error: ${error.message}`);
    next(error);
  }
};

// @desc    Get single auction by ID
// @route   GET /api/auctions/:id
// @access  Public
exports.getAuctionById = async (req, res, next) => {
  try {
    const auction = await Auction.findById(req.params.id)
      .populate('seller', 'username email')
      .populate('bids')
      .populate('winner', 'username email');

    if (!auction) {
      return res.status(404).json({ success: false, message: 'Auction not found' });
    }

    res.status(200).json({ success: true, auction });
  } catch (error) {
    logger.error(`Get auction error: ${error.message}`);
    next(error);
  }
};

// @desc    Update auction details
// @route   PUT /api/auctions/:id
// @access  Private (seller only)
exports.updateAuction = async (req, res, next) => {
  try {
    let auction = await Auction.findById(req.params.id);

    if (!auction) {
      return res.status(404).json({ success: false, message: 'Auction not found' });
    }

    // Only seller can update
    if (auction.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this auction' });
    }

    auction = await Auction.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    logger.info(`Auction updated: ${auction.title}`);

    res.status(200).json({ success: true, auction });
  } catch (error) {
    logger.error(`Update auction error: ${error.message}`);
    next(error);
  }
};

// @desc    End auction manually
// @route   PUT /api/auctions/:id/end
// @access  Private (seller only)
exports.endAuction = async (req, res, next) => {
  try {
    const auction = await Auction.findById(req.params.id).populate('bids');

    if (!auction) {
      return res.status(404).json({ success: false, message: 'Auction not found' });
    }

    if (auction.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to end this auction' });
    }

    // Find highest bid
    const highestBid = auction.bids.length
      ? await auction.populate({ path: 'bids', options: { sort: { amount: -1 } } }).then(a => a.bids[0])
      : null;

    auction.status = 'ended';
    auction.winner = highestBid ? highestBid.bidder : null;
    await auction.save();

    logger.success(`Auction ended: ${auction.title}`);

    res.status(200).json({ success: true, auction });
  } catch (error) {
    logger.error(`End auction error: ${error.message}`);
    next(error);
  }
};
