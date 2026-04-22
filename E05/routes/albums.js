import express from 'express'
import { getAllAlbums } from '../controllers/albums.js'

const router = express.Router()
router.get('/', getAllAlbums)

export default router