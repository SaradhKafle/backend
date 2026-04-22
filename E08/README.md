# Exercise Set 05 – API with Filtering

This repository contains the solutions for **Exercise Set 05**, focusing on building an API with advanced filtering, sorting, field selection, search, and pagination functionality.

The goal of this exercise was to extend the existing Album API with dynamic query features that allow clients to control what data is returned and how it is presented.

All tasks were implemented using **Node.js (ES modules)**, **Express**, and **MongoDB Atlas**.  
All functionality was tested locally in the browser.  
Screenshots are provided as proof of successful execution.

---

## Task 1 – Sorting Functionality

### Description

In this task, a sorting feature was implemented to allow clients to sort the returned albums by different fields such as artist name or release year.

### Implementation

Sorting is handled by chaining `.sort()` on the Mongoose query. The `sort` query parameter is parsed and passed directly to Mongoose. If no sort parameter is provided, albums are sorted by artist name by default.

```javascript
if (sort) {
  result = result.sort(sort.split(',').join(' '))
} else {
  result = result.sort('artist')
}
```

### Testing

- `GET /api/albums?sort=releaseYear` → Albums sorted by release year ascending
- `GET /api/albums?sort=-releaseYear` → Albums sorted by release year descending

### Result

The API returns albums sorted by the specified field. Multiple fields and descending order are supported using a `-` prefix.

**Screenshot:**  
![Task1](screenshots/1%20Sorting.png)

---

## Task 2 – Numeric Filtering

### Description

In this task, numeric filtering was implemented for the release year field, allowing clients to filter albums using comparison operators such as `>`, `>=`, `<`, `<=`, and `=`.

### Implementation

The `numericFilters` query parameter is parsed using a regex that maps human-readable operators to MongoDB query operators.

```javascript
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
```

### Testing

- `GET /api/albums?numericFilters=releaseYear>1980` → Returns albums released after 1980
- `GET /api/albums?numericFilters=releaseYear>=1975,releaseYear<=1985` → Returns albums released between 1975 and 1985

### Result

The API correctly filters albums based on numeric comparison operators applied to the release year field.

**Screenshot:**  
![Task2](screenshots/2%20Numeric%20Filter.png)

---

## Task 3 – Field Selection

### Description

In this task, field selection was implemented so that the server responds with only the fields that the client requested, using Mongoose's `Query.prototype.select()`.

### Implementation

The `fields` query parameter is parsed and passed to `.select()` on the Mongoose query.

```javascript
if (fields) {
  result = result.select(fields.split(',').join(' '))
}
```

### Testing

- `GET /api/albums?fields=artist,title` → Returns only artist and title fields

### Result

The API returns only the requested fields in the response, reducing unnecessary data transfer.

**Screenshot:**  
![Task3](screenshots/3%20Field%20Selection.png)

---

## Task 4 – Search Functionality with Regex

### Description

In this task, search functionality was implemented for artist names and album titles using regular expressions, allowing partial pattern matching that is case-insensitive.

### Implementation

The `search` query parameter is applied to both the `title` and `artist` fields using MongoDB's `$or` operator combined with `$regex`.

```javascript
if (search) {
  queryObject.$or = [
    { title:  { $regex: search, $options: 'i' } },
    { artist: { $regex: search, $options: 'i' } },
  ]
}
```

### Testing

- `GET /api/albums?search=tot` → Returns albums where artist or title contains "tot" (matches Toto)
- `GET /api/albums?search=rock` → Returns albums where artist or title contains "rock"

### Result

The API returns albums that partially match the search pattern in either the artist name or album title, case-insensitively.

**Screenshot:**  
![Task4](screenshots/4%20Regex%20Search.png)

---

## Task 5 – Custom Filtering (Year Range)

### Description

In this task, a custom filter was implemented to allow clients to filter albums released between two years using `startYear` and `endYear` query parameters.

### Implementation

The `startYear` and `endYear` parameters are mapped to MongoDB's `$gte` and `$lte` operators on the `releaseYear` field.

```javascript
if (startYear || endYear) {
  queryObject.releaseYear = queryObject.releaseYear || {}
  if (startYear) queryObject.releaseYear.$gte = Number(startYear)
  if (endYear)   queryObject.releaseYear.$lte = Number(endYear)
}
```

### Testing

- `GET /api/albums?startYear=1970&endYear=1980` → Returns albums released between 1970 and 1980

### Result

The API correctly filters albums within the specified year range. Both parameters are optional and can be used independently.

**Screenshot:**  
![Task5](screenshots/5%20Year%20Range.png)

---

## Task 6 – Pagination with Metadata

### Description

In this task, pagination was implemented for the album collection API. The existing `GET /api/albums` endpoint was extended to support `page` and `limit` query parameters while maintaining full compatibility with all existing filters and sorting. Pagination metadata is included in the response to support frontend navigation controls.

### Implementation

The `page` and `limit` parameters are converted to numbers with safe defaults. The `skip` value is calculated and applied using `.skip()` and `.limit()` on the Mongoose query. Total album count and page metadata are included in the response.

```javascript
const page  = Math.max(1, Number(req.query.page)  || 1)
const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10))
const skip  = (page - 1) * limit
result = result.skip(skip).limit(limit)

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
```

### Testing

- `GET /api/albums?page=1&limit=5` → Returns first 5 albums with pagination metadata
- `GET /api/albums?page=2&limit=5` → Returns next 5 albums

### Result

The API returns paginated results along with metadata including current page, total pages, total albums, and navigation flags for next and previous pages.

**Screenshot:**  
![Task6](screenshots/6%20Pagination.png)

---

## Conclusion

In this exercise set, advanced API filtering features were implemented to extend the Album API with dynamic query functionality.

The project now includes sorting by any field, numeric filtering with comparison operators, field selection, regex-based search, a custom year range filter, and pagination with metadata.

These improvements make the API more flexible and practical for real-world frontend applications that require controlled and efficient data retrieval.
