import mongoose from 'mongoose'

const connectDB = async (uri) => {
  const conn = await mongoose.connect(uri)
  console.log(`MongoDB connected: ${conn.connection.host}`)
}

export default connectDB