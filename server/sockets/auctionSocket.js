// server/src/sockets/auctionSocket.js

const Auction = require('../models/Auction');
const Bid = require('../models/Bid');
const logger = require('../utils/logger');

module.exports = (io) => {
  io.on('connection', (socket) => {
    logger.info(`Client connected: ${socket.id}`);

    // Join auction room
    socket.on('join-auction', async (auctionId) => {
      socket.join(auctionId);
      logger.info(`Socket ${socket.id} joined auction ${auctionId}`);

      // Send current auction state
      const auction = await Auction.findById(auctionId).populate('bids');
      if (auction) {
        io.to(auctionId).emit('auction-state', auction);
      }
    });

    // Place bid
    socket.on('place-bid', async (data) => {
      try {
        const { auctionId, bidderId, amount } = data;
        const auction = await Auction.findById(auctionId);

        if (!auction || !auction.isActive()) {
          return socket.emit('bid-error', { message: 'Auction not active' });
        }

        const bid = await Bid.create({
          auction: auctionId,
          bidder: bidderId,
          amount,
        });

        logger.success(`Bid placed: ${amount} by ${bidderId}`);

        // Broadcast bid to auction room
        io.to(auctionId).emit('bid-accepted', {
          bidder: bidderId,
          amount,
          bidId: bid._id,
        });
      } catch (error) {
        logger.error(`Socket bid error: ${error.message}`);
        socket.emit('bid-error', { message: 'Failed to place bid' });
      }
    });

    // Leave auction room
    socket.on('leave-auction', (auctionId) => {
      socket.leave(auctionId);
      logger.info(`Socket ${socket.id} left auction ${auctionId}`);
    });

    // End auction (seller/admin trigger)
    socket.on('end-auction', async (auctionId) => {
      try {
        const auction = await Auction.findById(auctionId).populate('bids');

        if (!auction) {
          return socket.emit('auction-error', { message: 'Auction not found' });
        }

        auction.status = 'ended';
        const highestBid = auction.bids.length
          ? await auction.populate({ path: 'bids', options: { sort: { amount: -1 } } }).then(a => a.bids[0])
          : null;

        auction.winner = highestBid ? highestBid.bidder : null;
        await auction.save();

        io.to(auctionId).emit('auction-ended', auction);
        logger.success(`Auction ended: ${auction.title}`);
      } catch (error) {
        logger.error(`End auction error: ${error.message}`);
        socket.emit('auction-error', { message: 'Failed to end auction' });
      }
    });

    // Disconnect
    socket.on('disconnect', () => {
      logger.info(`Client disconnected: ${socket.id}`);
    });
  });
};
