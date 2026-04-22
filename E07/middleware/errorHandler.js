import { APIError } from '../errors/custom.js'

const errorHandlerMiddleware = (err, req, res, next) => {
  console.log(err)
  if (err instanceof APIError) {
    return res.status(err.statusCode).json({ msg: err.message })
  }
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message)
    return res.status(400).json({ msg: messages.join(', ') })
  }
  if (err.code === 11000) {
    return res.status(400).json({ msg: 'Email already in use' })
  }
  return res.status(500).json({ msg: 'Something went wrong, please try again' })
}

export default errorHandlerMiddleware