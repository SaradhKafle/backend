import express from 'express'
import Album from '../models/Album.js'
import { getAllAlbums } from '../controllers/albums.js'
import authUser from '../middleware/auth.js'
import { APIError } from '../errors/custom.js'

const router = express.Router()

// Public route
router.get('/', getAllAlbums)

// Protected routes
router.post('/', authUser, async (req, res) => {
  const album = await Album.create(req.body)
  res.status(201).json({ album })
})

router.patch('/:id', authUser, async (req, res) => {
  const album = await Album.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!album) throw new APIError(`No album with id: ${req.params.id}`, 404)
  res.status(200).json({ album })
})

router.delete('/:id', authUser, async (req, res) => {
  const album = await Album.findByIdAndDelete(req.params.id)
  if (!album) throw new APIError(`No album with id: ${req.params.id}`, 404)
  res.status(200).json({ msg: 'Album deleted' })
})

export default router