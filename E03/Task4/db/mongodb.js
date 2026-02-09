import mongoose from 'mongoose'

mongoose.set('debug', true)

export default function connectMongoDB(url) {
  return mongoose.connect(url)
}
