import Album from '../models/Album.js'

export const getAlbums = async (_req, res, next) => {
  try {
    const albums = await Album.find().sort({ createdAt: -1 })
    res.json(albums)
  } catch (err) {
    next(err)
  }
}

export const createAlbum = async (req, res, next) => {
  try {
    const created = await Album.create(req.body)
    res.status(201).json(created)
  } catch (err) {
    next(err)
  }
}


export const getAlbumsByGenre = async (req, res, next) => {
  try {
    const { genre } = req.params
    const albums = await Album.findByGenre(genre)
    res.json(albums)
  } catch (err) {
    next(err)
  }
}