import passport from 'passport'
import User from '../models/User.js'
import { APIError } from '../errors/custom.js'

const register = async (req, res) => {
  const { name, email, password, passwordConfirm, role } = req.body

  if (!name || !email || !password || !passwordConfirm) {
    throw new APIError('Please provide name, email, password and password confirmation', 400)
  }

  if (password !== passwordConfirm) {
    throw new APIError('Passwords do not match', 400)
  }

  const existing = await User.findOne({ email })
  if (existing) throw new APIError('Email already in use', 400)

  const user = await User.create({ name, email, password, role: role || 'user' })
  res.status(201).json({ msg: 'User registered successfully', user: { name: user.name, email: user.email, role: user.role } })
}

const login = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err)
    if (!user) throw new APIError(info?.message || 'Invalid credentials', 401)

    req.logIn(user, (err) => {
      if (err) return next(err)
      res.status(200).json({ msg: 'Login successful', user: { name: user.name, email: user.email, role: user.role } })
    })
  })(req, res, next)
}

const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err)
    req.session.destroy()
    res.status(200).json({ msg: 'Logged out successfully' })
  })
}

export { register, login, logout }