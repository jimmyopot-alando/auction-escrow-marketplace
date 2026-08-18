// server/src/app.js

const express = require('express');
const cors = require('cors');
const errorHandler = require('../middleware/errorHandler');

// Import routes
const authRoutes = require('../routes/authRoutes');
const userRoutes = require('../routes/userRoutes');
const auctionRoutes = require('../routes/auctionRoutes');
const bidRoutes = require('../routes/bidRoutes');
const transactionRoutes = require('../routes/transactionRoutes');
const reviewRoutes = require('../routes/reviewRoutes');

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Auction Escrow API running...' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auctions', auctionRoutes);
app.use('/api/bids', bidRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/reviews', reviewRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

module.exports = app;
