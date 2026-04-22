import { APIError } from '../errors/custom.js'

const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) return next()
  return next(new APIError('Please log in to access this route', 401))
}

const isAdmin = (req, res, next) => {
  if (req.user.role === 'admin') return next()
  return next(new APIError('Admin access required', 403))
}

const isOwnerOrAdmin = async (req, res, next) => {
  try {
    const Album = (await import('../models/Album.js')).default
    const album = await Album.findById(req.params.id)
    if (!album) return next(new APIError(`No album with id: ${req.params.id}`, 404))

    // Admin can do anything
    if (req.user.role === 'admin') {
      req.album = album
      return next()
    }

    // Seeded albums have no createdBy — only admin can delete them
    if (!album.createdBy) {
      return next(new APIError('Not authorized to modify this album', 403))
    }

    // Regular user can only modify their own albums
    if (album.createdBy.toString() === req.user.id.toString()) {
      req.album = album
      return next()
    }

    return next(new APIError('Not authorized to modify this album', 403))
  } catch (err) {
    return next(err)
  }
}

export { isAuthenticated, isAdmin, isOwnerOrAdmin }