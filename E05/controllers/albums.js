import Album from '../models/Album.js'

const getAllAlbums = async (req, res) => {
  const { artist, genre, sort, fields, search, startYear, endYear, numericFilters } = req.query
  const queryObject = {}

  // Task 4 - Search with regex
  if (search) {
    queryObject.$or = [
      { title:  { $regex: search, $options: 'i' } },
      { artist: { $regex: search, $options: 'i' } },
    ]
  } else {
    if (artist) queryObject.artist = { $regex: artist, $options: 'i' }
    if (genre)  queryObject.genre  = { $regex: genre,  $options: 'i' }
  }

  // Task 2 - Numeric filtering e.g. ?numericFilters=releaseYear>1980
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

  // Task 5 - Year range e.g. ?startYear=1970&endYear=1980
  if (startYear || endYear) {
    queryObject.releaseYear = queryObject.releaseYear || {}
    if (startYear) queryObject.releaseYear.$gte = Number(startYear)
    if (endYear)   queryObject.releaseYear.$lte = Number(endYear)
  }

  // Build query
  let result = Album.find(queryObject)

  // Task 1 - Sorting e.g. ?sort=artist,-releaseYear
  if (sort) {
    result = result.sort(sort.split(',').join(' '))
  } else {
    result = result.sort('artist')
  }

  // Task 3 - Field selection e.g. ?fields=artist,title
  if (fields) {
    result = result.select(fields.split(',').join(' '))
  }

  // Task 6 - Pagination e.g. ?page=2&limit=5
  const page  = Math.max(1, Number(req.query.page)  || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10))
  const skip  = (page - 1) * limit
  result = result.skip(skip).limit(limit)

  const albums      = await result
  const totalAlbums = await Album.countDocuments(queryObject)
  const totalPages  = Math.ceil(totalAlbums / limit)

  res.status(200).json({
    albums,
    pagination: {
      currentPage: page,
      totalPages,
      totalAlbums,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  })
}

export { getAllAlbums }