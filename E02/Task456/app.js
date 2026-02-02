import express from 'express'
import albumRoutes from './routes/albums.js'

const app = express()
const PORT = 3000

//  Middleware

// Task 6
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString()
  console.log(`${timestamp} - ${req.method} ${req.url}`)
  next()
}

app.use(requestLogger)

app.use(express.json())

// Task 7
app.use(express.static('public'))

// Task 5
app.use('/albums', albumRoutes)

// Homepage Task 6
app.get('/', (req, res) => {
  res.send('<h1>Album API Home</h1><p>Middleware test page ✅</p>')
})

// server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
