/**
 * Global Error Handler Middleware
 * Catches all errors and sends consistent error responses
 */

const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]', err.message, err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  const isProduction = process.env.NODE_ENV === 'production';

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(isProduction && { timestamp: new Date().toISOString() }),
    ...(err.details && { details: err.details }),
  });
};

module.exports = errorHandler;
