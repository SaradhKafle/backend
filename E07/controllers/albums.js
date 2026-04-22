import Album from '../models/Album.js'
import { APIError } from '../errors/custom.js'

const getAllAlbums = async (req, res) => {
  const { artist, genre, sort, fields, search, startYear, endYear, numericFilters } = req.query
  const queryObject = {}

  if (search) {
    queryObject.$or = [
      { title:  { $regex: search, $options: 'i' } },
      { artist: { $regex: search, $options: 'i' } },
    ]
  } else {
    if (artist) queryObject.artist = { $regex: artist, $options: 'i' }
    if (genre)  queryObject.genre  = { $regex: genre,  $options: 'i' }
  }

  if (numericFilters) {
    const operatorMap = { '>': '$gt', '>=': '$gte', '=': '$eq', '<': '$lt', '<=': '$lte' }
    const regEx = /\b(>=|<=|>|<|=)\b/g
    let filters = numericFilters.replace(regEx, (match) => `-${operatorMap[match]}-`)
    filters.split(',').forEach((item) => {
      const [field, operator, value] = item.split('-')
      if (['releaseYear'].includes(field)) {
        queryObject[field] = { ...queryObject[field], [operator]: Number(value) }
      }
    })
  }

  if (startYear || endYear) {
    queryObject.releaseYear = queryObject.releaseYear || {}
    if (startYear) queryObject.releaseYear.$gte = Number(startYear)
    if (endYear)   queryObject.releaseYear.$lte = Number(endYear)
  }

  let result = Album.find(queryObject)
  if (sort) {
    result = result.sort(sort.split(',').join(' '))
  } else {
    result = result.sort('artist')
  }
  if (fields) {
    result = result.select(fields.split(',').join(' '))
  }

  const page  = Math.max(1, Number(req.query.page)  || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10))
  const skip  = (page - 1) * limit
  result = result.skip(skip).limit(limit)

  const albums      = await result
  const totalAlbums = await Album.countDocuments(queryObject)
  const totalPages  = Math.ceil(totalAlbums / limit)

  res.status(200).json({
    albums,
    pagination: { currentPage: page, totalPages, totalAlbums, hasNextPage: page < totalPages, hasPrevPage: page > 1 },
  })
}

const createAlbum = async (req, res) => {
  const album = await Album.create({ ...req.body, createdBy: req.user.id })
  res.status(201).json({ album })
}

const updateAlbum = async (req, res) => {
  const album = await Album.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!album) throw new APIError(`No album with id: ${req.params.id}`, 404)
  res.status(200).json({ album })
}

const deleteAlbum = async (req, res) => {
  await Album.findByIdAndDelete(req.params.id)
  res.status(200).json({ msg: 'Album deleted' })
}

export { getAllAlbums, createAlbum, updateAlbum, deleteAlbum }