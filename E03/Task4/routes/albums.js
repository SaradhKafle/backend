import express from 'express'
import * as albumController from '../controllers/albums.js'

const router = express.Router()

// GET all
router.get('/', albumController.getAllAlbums)

// GET single
router.get('/:id', albumController.getAlbumById)

// POST new
router.post('/', albumController.createAlbum)

// PUT update
router.put('/:id', albumController.updateAlbum)

// DELETE album
router.delete('/:id', albumController.deleteAlbum)

export default router
