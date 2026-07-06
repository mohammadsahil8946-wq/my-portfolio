// server.js — Node.js + Express backend
// MongoDB connection is OPTIONAL: if MONGO_URI is set in .env, server connects.
// Otherwise it runs in-memory and contact messages are just logged to console.

const express  = require('express')
const cors     = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const contactRoutes = require('./routes/contact')

const app  = express()
const PORT = process.env.PORT || 5000

// ----- Middleware -----
app.use(cors())
app.use(express.json())

// ----- Routes -----
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Sahil Portfolio API is running 🚀',
    endpoints: ['/api/contact (POST)', '/api/health (GET)']
  })
})

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  })
})

app.use('/api/contact', contactRoutes)

// ----- 404 -----
app.use((req, res) => res.status(404).json({ error: 'Route not found' }))

// ----- MongoDB (optional) -----
async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.log('ℹ  No MONGO_URI in .env — running without database (messages will be logged only).')
    return
  }
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✓ MongoDB connected')
  } catch (err) {
    console.error('✗ MongoDB connection error:', err.message)
    console.log('ℹ  Continuing without database. Add a valid MONGO_URI in .env to enable persistence.')
  }
}

// ----- Start -----
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`)
  })
})
