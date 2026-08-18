// server/controllers/reviewController.js
const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Item = require('../models/Item'); // assuming Item has an `owner` field
const logger = require('../utils/logger');

// @desc    Create a new review
// @route   POST /api/reviews
// @access  Private (customer only)
exports.createReview = async (req, res, next) => {
  try {
    const { service, bookingId, rating, comment } = req.body;

    // Ensure booking exists and belongs to this user
    const booking = await Booking.findById(bookingId).populate('item').populate('user');
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to review this booking' });
    }
    if (booking.status !== 'completed') {
      return res.status(400).json({ success: false, message: 'You can only review completed bookings' });
    }

    // Ensure the item has an owner (provider)
    const item = await Item.findById(booking.item);
    if (!item || !item.owner) {
      return res.status(400).json({ success: false, message: 'Item or provider not found' });
    }

    const review = await Review.create({
      customer: req.user._id,
      provider: item.owner,
      service,
      rating,
      comment,
    });

    logger.info(`Review created by ${req.user.email}`);
    res.status(201).json({ success: true, review });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this service' });
    }
    logger.error(`Create review error: ${error.message}`);
    next(error);
  }
};

// @desc    Get reviews for a service
// @route   GET /api/reviews/service/:serviceId
// @access  Public
exports.getServiceReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ service: req.params.serviceId })
      .populate('customer', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    logger.error(`Get service reviews error: ${error.message}`);
    next(error);
  }
};

// @desc    Get reviews for a provider
// @route   GET /api/reviews/provider/:providerId
// @access  Public
exports.getProviderReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ provider: req.params.providerId })
      .populate('customer', 'name email')
      .populate('service', 'title category')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    logger.error(`Get provider reviews error: ${error.message}`);
    next(error);
  }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private (customer only)
exports.updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }
    if (review.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this review' });
    }

    review.rating = req.body.rating || review.rating;
    review.comment = req.body.comment || review.comment;

    const updatedReview = await review.save();
    logger.info(`Review updated by ${req.user.email}`);

    res.status(200).json({ success: true, review: updatedReview });
  } catch (error) {
    logger.error(`Update review error: ${error.message}`);
    next(error);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (customer only)
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }
    if (review.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this review' });
    }

    await review.deleteOne();
    logger.warn(`Review deleted by ${req.user.email}`);

    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    logger.error(`Delete review error: ${error.message}`);
    next(error);
  }
};
