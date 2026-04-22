# Exercise Set 07 – Persistent Logins with Sessions and Cookies

This repository contains the solutions for **Exercise Set 07**, focusing on implementing session-based authentication using Passport.js, express-session, and user role-based authorization.

The goal of this exercise was to refactor the Album API to use sessions and cookies for persistent logins, and to implement user roles for fine-grained access control.

All tasks were implemented using **Node.js (ES modules)**, **Express**, **MongoDB Atlas**, **Mongoose**, and **Passport.js**.  
All functionality was tested locally using **Thunder Client**.  
Screenshots are provided as proof of successful execution.

---

## Task 1 – Session-Based Authentication

### Description

In this task, the album API was refactored to use session-based authentication with Passport.js and express-session. A login route creates a session after successful authentication and a logout route destroys it. Only authenticated users can create, update, or delete albums, while unauthenticated users can only read album data.

### Implementation

Passport.js was configured with a local strategy using email and password. Sessions are stored in MongoDB using `connect-mongo`.

```javascript
passport.use(new LocalStrategy(
  { usernameField: 'email' },
  async (email, password, done) => {
    const user = await User.findOne({ email })
    if (!user) return done(null, false, { message: 'Invalid credentials' })
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return done(null, false, { message: 'Invalid credentials' })
    return done(null, user)
  }
))

passport.serializeUser((user, done) => {
  done(null, { id: user.id, name: user.name, email: user.email, role: user.role })
})

passport.deserializeUser((user, done) => {
  done(null, user)
})
```

Sessions are configured with MongoDB store in `app.js`:

```javascript
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}))
```

The `isAuthenticated` middleware protects routes that require login:

```javascript
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) return next()
  return next(new APIError('Please log in to access this route', 401))
}
```

### Testing

- `POST /api/auth/register` → Registers a new user
- `POST /api/auth/login` → Creates a session and returns user info
- `POST /api/auth/logout` → Destroys the session
- `POST /api/albums` while logged in → Creates album successfully
- `POST /api/albums` while logged out → Returns `401 Please log in`

### Result

The API correctly creates and maintains sessions across requests and destroys them on logout.

**Screenshots:**
- ![Task1](screenshots/Task%201.png)
- ![Task3](screenshots/Task%203.png)
- ![Task4](screenshots/Task%204.png)
- ![Task5](screenshots/Task%205.png)
- ![Task6](screenshots/Task%206.png)

---

## Task 2 – User Roles and Authorization

### Description

In this task, user roles (`user` and `admin`) were added to the application. Admin users can perform CRUD operations on all albums. Regular users can only create new albums and delete albums they own. An ownership check compares the album's `createdBy` field against the requesting user's ID.

### Implementation

A `role` field was added to the User schema:

```javascript
role: {
  type: String,
  enum: ['user', 'admin'],
  default: 'user',
}
```

A `createdBy` field was added to the Album schema to track ownership:

```javascript
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
```

The `isOwnerOrAdmin` middleware checks ownership before allowing modifications:

```javascript
const isOwnerOrAdmin = async (req, res, next) => {
  const album = await Album.findById(req.params.id)
  if (!album) return next(new APIError(`No album with id: ${req.params.id}`, 404))

  if (req.user.role === 'admin') {
    req.album = album
    return next()
  }
  if (!album.createdBy) {
    return next(new APIError('Not authorized to modify this album', 403))
  }
  if (album.createdBy.toString() === req.user.id.toString()) {
    req.album = album
    return next()
  }
  return next(new APIError('Not authorized to modify this album', 403))
}
```

### Testing

- Register admin user with `role: "admin"` → Admin account created
- Regular user attempts to delete a seeded album → Returns `403 Not authorized`
- Admin user deletes any album → Returns `200 Album deleted`

### Result

The API correctly enforces role-based access control. Regular users can only modify their own albums while admins have full access to all resources.

**Screenshots:**
- ![Task2](screenshots/Task%202.png)
- ![Task7](screenshots/Task%207.png)
- ![Task8](screenshots/Task%208.png)

---

## Conclusion

In this exercise set, session-based authentication and role-based authorization were implemented to secure the Album API.

The project now includes persistent login sessions stored in MongoDB, Passport.js local strategy for credential verification, a logout route that destroys the session, and a two-tier role system where admins have full access and regular users can only manage their own albums.

These improvements provide a more traditional and stateful approach to authentication compared to JWT, and gave practical experience with Passport.js, express-session, and resource ownership patterns commonly used in real-world backend applications.
