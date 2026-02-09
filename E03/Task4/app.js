import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import albumRoutes from './routes/albums.js'

const app = express()
app.use(express.json())

app.get('/', (req, res) => res.send('Album API running'))

app.use('/api/albums', albumRoutes)

const PORT = process.env.PORT || 3000

try {
  await mongoose.connect(process.env.MONGO_URI)
  app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`))
} catch (err) {
  console.error('MongoDB connection error:', err.message)
  process.exit(1)
}
