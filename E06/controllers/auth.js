import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import { APIError } from '../errors/custom.js'

const register = async (req, res) => {
  const { name, email, password, passwordConfirm } = req.body

  if (!name || !email || !password || !passwordConfirm) {
    throw new APIError('Please provide name, email, password and password confirmation', 400)
  }

  if (password !== passwordConfirm) {
    throw new APIError('Passwords do not match', 400)
  }

  const user = await User.create({ name, email, password })
  res.status(201).json({ msg: 'User registered successfully', user: { name: user.name, email: user.email } })
}

const login = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    throw new APIError('Please provide email and password', 400)
  }

  const user = await User.findOne({ email })
  if (!user) {
    throw new APIError('Invalid credentials', 401)
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    throw new APIError('Invalid credentials', 401)
  }

  const token = jwt.sign(
    { id: user._id, name: user.name },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '7d' }
  )

  res.status(200).json({ msg: 'Login successful', token })
}

export { register, login }