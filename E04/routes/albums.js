import express from 'express'
import { createAlbum, getAlbums, getAlbumsByGenre } from '../controllers/albums.js'

const router = express.Router()

router.get('/', getAlbums)

router.get('/genre/:genre', getAlbumsByGenre)

router.post('/', createAlbum)

export default router