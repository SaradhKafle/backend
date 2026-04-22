const errorHandlerMiddleware = (err, req, res, next) => {
  const status  = err.status  || 500
  const message = err.message || 'Something went wrong, please try again later'
  return res.status(status).json({ msg: message })
}
export default errorHandlerMiddleware