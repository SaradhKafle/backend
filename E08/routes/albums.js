import express from 'express'
import Album from '../models/Album.js'
import { getAllAlbums } from '../controllers/albums.js'
import { APIError } from '../errors/custom.js'

const router = express.Router()

router.get('/', getAllAlbums)

router.post('/', async (req, res) => {
  const album = await Album.create(req.body)
  res.status(201).json({ album })
})

router.delete('/:id', async (req, res) => {
  const album = await Album.findByIdAndDelete(req.params.id)
  if (!album) throw new APIError(`No album with id: ${req.params.id}`, 404)
  res.status(200).json({ msg: 'Album deleted' })
})

export default router