import express from 'express'
import { getAllAlbums, createAlbum, updateAlbum, deleteAlbum } from '../controllers/albums.js'
import { isAuthenticated, isOwnerOrAdmin } from '../middleware/authorize.js'

const router = express.Router()

// Public
router.get('/', getAllAlbums)

// Authenticated users only
router.post('/', isAuthenticated, createAlbum)

// Owner or admin only
router.patch('/:id', isAuthenticated, isOwnerOrAdmin, updateAlbum)
router.delete('/:id', isAuthenticated, isOwnerOrAdmin, deleteAlbum)

export default router