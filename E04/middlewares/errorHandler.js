export const errorHandler = (err, _req, res, _next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation failed',
      errors: Object.values(err.errors).map((e) => e.message),
    })
  }

  res.status(500).json({ message: 'Server error', error: err.message })
}