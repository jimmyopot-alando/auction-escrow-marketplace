// server/validations/reviewValidation.js
const Joi = require('joi');

/**
 * Schema for creating a new review
 * - bookingId: required string (MongoDB ObjectId as string)
 * - rating: required number between 1 and 5
 * - comment: required string between 3 and 500 characters
 */
const reviewSchema = Joi.object({
  bookingId: Joi.string().required().messages({
    'string.base': 'Booking ID must be a string',
    'any.required': 'Booking ID is required',
  }),
  rating: Joi.number().min(1).max(5).required().messages({
    'number.base': 'Rating must be a number',
    'number.min': 'Rating must be at least 1',
    'number.max': 'Rating cannot exceed 5',
    'any.required': 'Rating is required',
  }),
  comment: Joi.string().min(3).max(500).required().messages({
    'string.base': 'Comment must be text',
    'string.min': 'Comment must be at least 3 characters',
    'string.max': 'Comment cannot exceed 500 characters',
    'any.required': 'Comment is required',
  }),
});

/**
 * Schema for updating an existing review
 * - rating: optional number between 1 and 5
 * - comment: optional string between 3 and 500 characters
 */
const updateReviewSchema = Joi.object({
  rating: Joi.number().min(1).max(5).messages({
    'number.base': 'Rating must be a number',
    'number.min': 'Rating must be at least 1',
    'number.max': 'Rating cannot exceed 5',
  }),
  comment: Joi.string().min(3).max(500).messages({
    'string.base': 'Comment must be text',
    'string.min': 'Comment must be at least 3 characters',
    'string.max': 'Comment cannot exceed 500 characters',
  }),
}).min(1); // Require at least one field to update

module.exports = { reviewSchema, updateReviewSchema };

