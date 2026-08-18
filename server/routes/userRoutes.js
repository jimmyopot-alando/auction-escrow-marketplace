// server/src/routes/userRoutes.js

const express = require('express');
const {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  deleteUser,
} = require('../controllers/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const { updateUserSchema } = require('../validations/userValidation');

const router = express.Router();

// @route   GET /api/users/profile
// @desc    Get logged-in user's profile
// @access  Private
router.get('/profile', protect, getUserProfile);

// @route   PUT /api/users/profile
// @desc    Update logged-in user's profile
// @access  Private
router.put(
  '/profile',
  protect,
  validateRequest(updateUserSchema),
  updateUserProfile
);

// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Private/Admin
router.get('/', protect, authorizeRoles(['admin']), getAllUsers);

// @route   GET /api/users/:id
// @desc    Get single user by ID (admin only)
// @access  Private/Admin
router.get('/:id', protect, authorizeRoles(['admin']), getUserById);

// @route   DELETE /api/users/:id
// @desc    Delete user (admin only)
// @access  Private/Admin
router.delete('/:id', protect, authorizeRoles(['admin']), deleteUser);

module.exports = router;
