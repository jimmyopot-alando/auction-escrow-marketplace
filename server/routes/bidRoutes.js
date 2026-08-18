// server/routes/bidRoutes.js
const express = require('express');
const { placeBid, getBidsForAuction, getBidById } = require('../controllers/bidController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * @route   POST /api/bids/:auctionId
 * @desc    Place a new bid on an auction
 * @access  Private (buyer only)
 */
router.post('/:auctionId', protect, placeBid);

/**
 * @route   GET /api/bids/:auctionId
 * @desc    Get all bids for a specific auction
 * @access  Public
 */
router.get('/:auctionId', getBidsForAuction);

/**
 * @route   GET /api/bids/id/:id
 * @desc    Get a single bid by ID
 * @access  Public
 */
router.get('/id/:id', getBidById);

module.exports = router;
