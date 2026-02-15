// app.js
import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import albumsRouter from './routes/albums.js'
import { errorHandler } from './middlewares/errorHandler.js'

const app = express()

app.use(express.json())

// Simple health route
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() })
})

// Albums API
app.use('/api/albums', albumsRouter)

app.use(errorHandler)

const PORT = process.env.PORT || 3000

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI in .env file')
  process.exit(1)
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message)
    process.exit(1)
  })