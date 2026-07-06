// routes/contact.js — Contact form endpoints
const express  = require('express')
const mongoose = require('mongoose')
const Contact  = require('../models/Contact')

const router = express.Router()

// Simple email validator
const isValidEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

// POST /api/contact — receive a contact form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'All fields are required.' })
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, error: 'Invalid email address.' })
    }
    if (name.length > 100 || message.length > 2000) {
      return res.status(400).json({ success: false, error: 'Input too long.' })
    }

    const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress

    // If MongoDB is connected, persist; otherwise just log
    if (mongoose.connection.readyState === 1) {
      const saved = await Contact.create({ name, email, message, ip })
      console.log(`✓ New message saved: ${saved._id} from ${email}`)
    } else {
      console.log('--- New Contact Message (DB not connected, logging only) ---')
      console.log({ name, email, message, ip, at: new Date().toISOString() })
      console.log('-----------------------------------------------------------')
    }

    return res.json({ success: true, message: 'Message received. Thank you!' })
  } catch (err) {
    console.error('Contact error:', err)
    return res.status(500).json({ success: false, error: 'Server error.' })
  }
})

// GET /api/contact — list submissions (only when DB is connected; for admin/debug)
router.get('/', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ success: false, error: 'Database not connected.' })
  }
  try {
    const messages = await Contact.find().sort({ createdAt: -1 }).limit(50)
    return res.json({ success: true, count: messages.length, messages })
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Server error.' })
  }
})

module.exports = router
