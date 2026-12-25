// Friendly 404 handler for unknown API URLs.
export function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

// Centralized error handler — sends clean messages without leaking private stack traces!
export function errorHandler(err, _req, res, _next) {
  console.error('Server error:', err);
  const status = err.statusCode || 500;
  const message =
    status < 500 ? err.message : 'Something went wrong on the server. Please try again.';

  res.status(status).json({ error: message });
}
