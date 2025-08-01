const { configDotenv } = require('dotenv')
const express = require('express')
const mongoose = require('mongoose')
const User = require('./models/User')
const bcrypt = require('bcrypt')
const cors = require('cors')
const app = express()

require('dotenv').config()
app.use(express.json())
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST'],
  credentials: true
}))

const port = process.env.BACKEND_PORT

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB')
  }).catch(err => {
    console.error('Error connecting to MongoDB:', err)
  })

app.use('/api/user', require('./routes/user'))
app.use('/api/agent', require('./routes/agent'))
app.use('/api/task', require('./routes/upload'))

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
  return 'Server started successfully'
})