import Album from '../models/Album.js'

export async function getAllAlbums(req, res) {
  try {
    const albums = await Album.find({}).sort({ createdAt: -1 }).exec()
    res.status(200).json(albums)
  } catch (error) {
    res.status(500).json({ msg: error.message })
  }
}


export async function getAlbumById(req, res) {
  try {
    const album = await Album.findById(req.params.id).exec()

    if (!album) {
      return res.status(404).json({ msg: 'Album not found' })
    }

    res.status(200).json(album)
  } catch (error) {
    res.status(400).json({ msg: 'Invalid id' })
  }
}


export async function createAlbum(req, res) {
  try {
    const album = await Album.create(req.body)
    res.status(201).json(album)
  } catch (error) {
    res.status(400).json({ msg: error.message })
  }
}


export async function updateAlbum(req, res) {
  try {
    const updatedAlbum = await Album.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).exec()

    if (!updatedAlbum) {
      return res.status(404).json({ msg: 'Album not found' })
    }

    res.status(200).json(updatedAlbum)
  } catch (error) {
    res.status(400).json({ msg: error.message })
  }
}


export async function deleteAlbum(req, res) {
  try {
    const deletedAlbum = await Album.findByIdAndDelete(req.params.id).exec()

    if (!deletedAlbum) {
      return res.status(404).json({ msg: 'Album not found' })
    }

    res.status(200).json({
      msg: 'Album deleted',
      album: deletedAlbum
    })
  } catch (error) {
    res.status(400).json({ msg: 'Invalid id' })
  }
}
