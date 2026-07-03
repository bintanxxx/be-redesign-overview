/**
 * Consistent Response Format Utilities
 */

/**
 * Send successful response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Response message
 * @param {*} data - Response data
 */
const sendSuccess = (res, statusCode = 200, message = 'Success', data = null) => {
  res.status(statusCode).json({
    success: true,
    statusCode,
    message,
    ...(data && { data }),
  });
};

/**
 * Send error response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {Object} details - Additional error details
 */
const sendError = (res, statusCode = 500, message = 'Error', details = null) => {
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(details && { details }),
  });
};

/**
 * Helper to create custom error
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code
 * @param {Object} details - Additional details
 */
const createError = (message, statusCode = 500, details = null) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  if (details) error.details = details;
  return error;
};

module.exports = {
  sendSuccess,
  sendError,
  createError,
};
