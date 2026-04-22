import express from 'express'
import 'express-async-errors'
import { MONGO_URI } from './utils/config.js'
import connectDB from './db/connectMongoDB.js'
import albumRouter from './routes/albums.js'
import notFound from './middleware/notFound.js'
import errorHandlerMiddleware from './middleware/errorHandler.js'

const app = express()
app.use(express.json())

app.use('/api/albums', albumRouter)

app.use(notFound)
app.use(errorHandlerMiddleware)

await connectDB(MONGO_URI)

export default app