import jwt from 'jsonwebtoken'
import { APIError } from '../errors/custom.js'

const authUser = async (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new APIError('No token provided', 401)
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
    req.user = { id: decoded.id, name: decoded.name }
    next()
  } catch (error) {
    throw new APIError('Not authorized', 401)
  }
}

export default authUser