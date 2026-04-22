import { APIError } from '../errors/custom.js'

const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof APIError) {
    return res.status(err.statusCode).json({ msg: err.message })
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message)
    return res.status(400).json({ msg: messages.join(', ') })
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(400).json({ msg: 'Email already in use' })
  }

  return res.status(500).json({ msg: 'Something went wrong, please try again' })
}

export default errorHandlerMiddleware