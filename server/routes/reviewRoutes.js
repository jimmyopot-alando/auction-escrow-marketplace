// server/src/routes/reviewRoutes.js

const express = require('express');
const {
  createReview,
  getServiceReviews,
  getProviderReviews,
  updateReview,
  deleteReview,
} = require('../controllers/reviewController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware'); // <-- FIXED
const { validateRequest } = require('../middleware/validateRequest');
const { reviewSchema, updateReviewSchema } = require('../validations/reviewValidation');

const router = express.Router();


// @route   POST /api/reviews
// @desc    Create a new review
// @access  Private (customer only)
router.post('/', protect, authorizeRoles(['customer']), validateRequest(reviewSchema), createReview);

// @route   GET /api/reviews/service/:serviceId
// @desc    Get reviews for a service
// @access  Public
router.get('/service/:serviceId', getServiceReviews);

// @route   GET /api/reviews/provider/:providerId
// @desc    Get reviews for a provider
// @access  Public
router.get('/provider/:providerId', getProviderReviews);

// @route   PUT /api/reviews/:id
// @desc    Update a review
// @access  Private (customer only)
router.put('/:id', protect, authorizeRoles(['customer']), validateRequest(updateReviewSchema), updateReview);

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private (customer only)
router.delete('/:id', protect, authorizeRoles(['customer']), deleteReview);

module.exports = router;
