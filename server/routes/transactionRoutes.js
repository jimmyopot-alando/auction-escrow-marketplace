// server/src/routes/transactionRoutes.js

const express = require('express');
const {
  createTransaction,
  moveToEscrow,
  releaseFunds,
  refundBuyer,
  getUserTransactions,
} = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   POST /api/transactions
// @desc    Create a new transaction (after auction ends)
// @access  Private (buyer only)
router.post('/', protect, createTransaction);

// @route   PUT /api/transactions/:id/escrow
// @desc    Move transaction to escrow
// @access  Private (buyer only)
router.put('/:id/escrow', protect, moveToEscrow);

// @route   PUT /api/transactions/:id/release
// @desc    Release funds to seller
// @access  Private (admin/system)
router.put('/:id/release', protect, releaseFunds);

// @route   PUT /api/transactions/:id/refund
// @desc    Refund buyer
// @access  Private (admin/system)
router.put('/:id/refund', protect, refundBuyer);

// @route   GET /api/transactions
// @desc    Get all transactions for current user
// @access  Private
router.get('/', protect, getUserTransactions);

module.exports = router;
