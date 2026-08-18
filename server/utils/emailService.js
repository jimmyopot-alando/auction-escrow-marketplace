// server/src/utils/emailService.js

const nodemailer = require('nodemailer');
const ENV = require('../config/env');
const logger = require('./logger');

// Configure transporter (SMTP or Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail', // or use 'smtp' with host/port
  auth: {
    user: ENV.EMAIL_USER,
    pass: ENV.EMAIL_PASS,
  },
});

/**
 * Send an email
 * @param {string} to - Recipient email address
 * @param {string} subject - Email subject line
 * @param {string} text - Plain text body
 * @param {string} [html] - Optional HTML body
 */
const sendEmail = async (to, subject, text, html = null) => {
  try {
    const mailOptions = {
      from: ENV.EMAIL_USER,
      to,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    logger.success(`Email sent to ${to}: ${info.messageId}`);
    return info;
  } catch (error) {
    logger.error(`Email sending failed: ${error.message}`);
    throw new Error('Email could not be sent');
  }
};

module.exports = { sendEmail };
