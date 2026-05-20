/**
 * Global error handling middleware.
 * SRP — only handles error formatting and response.
 */
function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message);

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Internal server error';

  res.status(statusCode).json({
    success: false,
    error: message,
  });
}

module.exports = errorHandler;
