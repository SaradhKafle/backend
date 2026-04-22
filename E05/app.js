import 'dotenv/config'
import express from 'express'
import connectDB from './db/connectMongoDB.js'
import albumRouter from './routes/albums.js'
import notFound from './middleware/notFound.js'
import errorHandlerMiddleware from './middleware/errorHandler.js'

const app = express()
app.use(express.json())

app.use('/api/albums', albumRouter)

app.use(notFound)
app.use(errorHandlerMiddleware)

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI)
    app.listen(process.env.PORT || 3000, () =>
      console.log(`Server running on port ${process.env.PORT || 3000}`)
    )
  } catch (error) {
    console.log(error)
  }
}

start()