import express from 'express'
import { register, login, logout } from '../controllers/auth.js'
import { isAuthenticated } from '../middleware/authorize.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', isAuthenticated, logout)

export default router