# Exercise Set 06 – Authentication and Authorization with JSON Web Tokens

This repository contains the solutions for **Exercise Set 06**, focusing on implementing user authentication and authorization using JSON Web Tokens (JWT).

The goal of this exercise was to extend the existing Album API with secure user registration, login functionality, and protected routes using JWT-based authentication.

All tasks were implemented using **Node.js (ES modules)**, **Express**, **MongoDB Atlas**, and **Mongoose**.  
All functionality was tested locally using **Thunder Client**.  
Screenshots are provided as proof of successful execution.

---

## Task 1 – User Registration with Password Hashing

### Description

In this task, a `POST /api/auth/register` route was implemented to allow new users to register. The route checks that all required fields are present and saves the user to a MongoDB collection. Passwords are hashed using `bcryptjs` via a Mongoose `pre('save')` middleware.

### Implementation

A `pre('save')` hook was added to the User schema to hash the password before saving. The `isModified('password')` check prevents re-hashing already hashed passwords.

```javascript
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})
```

The registration controller checks that all required fields are present and that passwords match before creating the user.

```javascript
const register = async (req, res) => {
  const { name, email, password, passwordConfirm } = req.body
  if (!name || !email || !password || !passwordConfirm) {
    throw new APIError('Please provide name, email, password and password confirmation', 400)
  }
  if (password !== passwordConfirm) {
    throw new APIError('Passwords do not match', 400)
  }
  const user = await User.create({ name, email, password })
  res.status(201).json({ msg: 'User registered successfully', user: { name: user.name, email: user.email } })
}
```

### Testing

- Valid registration request → Returns `201 Created` with user name and email
- The password is stored as a bcrypt hash in the database, never as plain text

### Result

The API successfully registers users and stores hashed passwords in MongoDB.

**Screenshot:**  
![Task1](screenshots/Task%201.png)

---

## Task 2 – Duplicate Email Validation

### Description

In this task, the registration process was enhanced to check for duplicate email addresses before saving a new user. An async validator was added to the Mongoose User schema to prevent two users from registering with the same email address.

### Implementation

An async validator was added to the `email` field in the User schema:

```javascript
email: {
  type: String,
  required: [true, 'Email is required'],
  unique: true,
  lowercase: true,
  validate: {
    validator: async function (email) {
      const existing = await mongoose.model('User').findOne({
        email,
        _id: { $ne: this._id },
      })
      return !existing
    },
    message: 'Email already in use',
  },
},
```

A unique index on the email field provides an additional safety layer at the database level.

### Testing

- First registration with a new email → Succeeds
- Second registration attempt with the same email → Returns `400 Bad Request` with error message

### Result

The API correctly prevents duplicate email registrations and returns a clear error message.

**Screenshot:**  
![Task2](screenshots/Task%202.png)

---

## Task 3 – JWT Authentication and Authorization

### Description

In this task, JWT-based authentication was implemented with a `/api/auth/login` route. Upon successful login, a JWT token is returned to the user. Create, update, and delete operations on the album collection are protected and require a valid JWT token. The `GET /api/albums` route remains public and does not require authentication.

### Implementation

The login controller verifies the user's credentials and signs a JWT token:

```javascript
const login = async (req, res) => {
  const user = await User.findOne({ email })
  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    throw new APIError('Invalid credentials', 401)
  }
  const token = jwt.sign(
    { id: user._id, name: user.name },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '7d' }
  )
  res.status(200).json({ msg: 'Login successful', token })
}
```

Protected routes use the `authUser` middleware which verifies the token from the `Authorization: Bearer <token>` header:

```javascript
const authUser = async (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new APIError('No token provided', 401)
  }
  const token = authHeader.split(' ')[1]
  const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
  req.user = { id: decoded.id, name: decoded.name }
  next()
}
```

### Testing

- `POST /api/auth/login` with valid credentials → Returns JWT token
- `DELETE /api/albums/:id` without token → Returns `401 No token provided`
- `DELETE /api/albums/:id` with valid token → Returns `200 Album deleted`
- `GET /api/albums` without token → Returns albums normally (public route)

### Result

The API correctly issues JWT tokens on login and protects create, update, and delete operations.

**Screenshots:**  
![Task3](screenshots/Task%203.png)  
![Task5](screenshots/Task%205.png)

---

## Task 4 – Custom Error Handling

### Description

In this task, a custom error class was created that extends the base JavaScript `Error` class and includes a `statusCode` property. This allows controllers and middleware to throw consistent, descriptive errors with appropriate HTTP status codes.

### Implementation

A custom `APIError` class was created in `errors/custom.js`:

```javascript
class APIError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
  }
}

export { APIError }
```

The error handler middleware checks if the error is an instance of `APIError` and responds with the correct status code and message. It also handles Mongoose validation errors and duplicate key errors:

```javascript
const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof APIError) {
    return res.status(err.statusCode).json({ msg: err.message })
  }
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message)
    return res.status(400).json({ msg: messages.join(', ') })
  }
  if (err.code === 11000) {
    return res.status(400).json({ msg: 'Email already in use' })
  }
  return res.status(500).json({ msg: 'Something went wrong, please try again' })
}
```

### Testing

- Request to protected route without token → Returns `401 Unauthorized` with descriptive message
- Invalid login credentials → Returns `401 Unauthorized`
- Missing required fields → Returns `400 Bad Request`

### Result

The API returns consistent and descriptive error responses with appropriate HTTP status codes across all error scenarios.

**Screenshot:**  
![Task4](screenshots/Task%204.png)

---

## Conclusion

In this exercise set, JWT-based authentication and authorization were implemented to secure the Album API.

The project now includes user registration with password hashing, duplicate email prevention, JWT token issuance on login, protected routes for write operations, and a custom error handling system with descriptive status codes.

These improvements make the API significantly more secure and closer to production-level standards. The exercise provided practical experience in implementing authentication and authorization patterns commonly used in real-world backend applications.
