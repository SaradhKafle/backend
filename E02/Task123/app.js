import express from 'express'

const app = express()
const PORT = 3000

// Task 3: parse JSON bodies
app.use(express.json())
app.use(express.static('public'))


// Sample user data
const users = [
  { id: 1, name: 'Leslie Parks', email: 'leslie.parks@cityplanning.gov' },
  { id: 2, name: 'Sherlock Holmes', email: 'sherlock@221b.co.uk' },
  { id: 3, name: 'Michael Scott', email: 'worldsbestboss@dundermifflin.com' }
]

// Task 1 routes
app.get('/', (req, res) => {
  res.send('<h1>Welcome! My name is Saradh 👋</h1>')
})

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})


// Task 2 routes

app.get('/api/users', (req, res) => {
  res.json(users)
})

app.get('/api/users/:id', (req, res) => {
  const userId = Number(req.params.id)
  const user = users.find(u => u.id === userId)

  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }

  res.json(user)
})

app.get('/api/echo/:message', (req, res) => {
  res.json({ message: req.params.message })
})

app.post('/api/users', (req, res) => {
  const { name, email } = req.body

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' })
  }

  const newUser = {
    id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name,
    email
  }

  users.push(newUser)
  res.status(201).json(newUser)
})


app.get('/contact', (req, res) => {
  res.send(`
    <h1>Contact</h1>
    <p>Email: contact@example.com</p>
    <p>Phone: +358 40 123 4567</p>
  `)
})


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
