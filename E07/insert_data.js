import 'dotenv/config'
import connectDB from './db/connectMongoDB.js'
import Album from './models/Album.js'
import { readFile } from 'fs/promises'

const albums = JSON.parse(
  await readFile(new URL('./mockalbums.json', import.meta.url))
)

try {
  await connectDB(process.env.MONGO_URI)
  await Album.deleteMany()
  await Album.create(albums)
  console.log('Data successfully entered!')
  process.exit(0)
} catch (error) {
  console.log(error)
  process.exit(1)
}