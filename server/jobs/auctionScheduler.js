// server/src/jobs/auctionScheduler.js

const cron = require('node-cron');
const Auction = require('../models/Auction');
const logger = require('../utils/logger');
const io = require('../server').io; // assuming you export io from server.js

// Run every minute to check for expired auctions
cron.schedule('* * * * *', async () => {
  try {
    logger.info('Auction scheduler running...');

    const now = new Date();

    // Find active auctions past their end time
    const expiredAuctions = await Auction.find({
      status: 'active',
      endTime: { $lte: now },
    }).populate('bids');

    for (const auction of expiredAuctions) {
      auction.status = 'ended';

      // Determine highest bid
      const highestBid = auction.bids.length
        ? auction.bids.sort((a, b) => b.amount - a.amount)[0]
        : null;

      auction.winner = highestBid ? highestBid.bidder : null;
      await auction.save();

      // Notify auction room via socket
      if (io) {
        io.to(auction._id.toString()).emit('auction-ended', auction);
      }

      logger.success(`Auction ended automatically: ${auction.title}`);
    }
  } catch (error) {
    logger.error(`Auction scheduler error: ${error.message}`);
  }
});
