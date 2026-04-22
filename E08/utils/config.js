import dotenv from 'dotenv'
dotenv.config()

const PORT = process.env.PORT || 3000

const MONGO_URI = process.env.RUNTIME_ENV === 'test'
  ? process.env.TEST_MONGO_URI
  : process.env.MONGO_URI

export { MONGO_URI, PORT }