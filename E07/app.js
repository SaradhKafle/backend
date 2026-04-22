import 'dotenv/config'
import express from 'express'
import 'express-async-errors'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import connectDB from './db/connectMongoDB.js'
import passport from './middleware/passport.js'
import albumRouter from './routes/albums.js'
import authRouter from './routes/auth.js'
import notFound from './middleware/notFound.js'
import errorHandlerMiddleware from './middleware/errorHandler.js'

const app = express()
app.use(express.json())

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}))

app.use(passport.initialize())
app.use(passport.session())

app.use('/api/auth', authRouter)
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