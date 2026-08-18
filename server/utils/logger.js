// server/src/utils/logger.js

const chalk = require('chalk');

/**
 * Simple logger utility
 * Provides color-coded console output for different log levels.
 */
const logger = {
  info: (message) => {
    console.log(chalk.blue(`[INFO] ${new Date().toISOString()} - ${message}`));
  },

  warn: (message) => {
    console.warn(chalk.yellow(`[WARN] ${new Date().toISOString()} - ${message}`));
  },

  error: (message) => {
    console.error(chalk.red(`[ERROR] ${new Date().toISOString()} - ${message}`));
  },

  success: (message) => {
    console.log(chalk.green(`[SUCCESS] ${new Date().toISOString()} - ${message}`));
  },
};

module.exports = logger;
