// server/src/routes/auctionRoutes.js

const express = require('express');
const {
  createAuction,
  getAuctions,
  getAuctionById,
  updateAuction,
  endAuction,
} = require('../controllers/auctionController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   POST /api/auctions
// @desc    Create a new auction
// @access  Private (seller only)
router.post('/', protect, createAuction);

// @route   GET /api/auctions
// @desc    Get all auctions
// @access  Public
router.get('/', getAuctions);

// @route   GET /api/auctions/:id
// @desc    Get single auction by ID
// @access  Public
router.get('/:id', getAuctionById);

// @route   PUT /api/auctions/:id
// @desc    Update auction details
// @access  Private (seller only)
router.put('/:id', protect, updateAuction);

// @route   PUT /api/auctions/:id/end
// @desc    End auction manually
// @access  Private (seller only)
router.put('/:id/end', protect, endAuction);

module.exports = router;
