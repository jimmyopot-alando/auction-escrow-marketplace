// server/config/db.js
const mongoose = require('mongoose');
const logger = require('../utils/logger'); // custom logger utility

const connectDB = async () => {
  try {
    // No need for deprecated options in Mongoose v6+
    const conn = await mongoose.connect(process.env.MONGO_URI);

    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
