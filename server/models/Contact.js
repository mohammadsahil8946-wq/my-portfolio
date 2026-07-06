// models/Contact.js — Mongoose schema for contact form messages
const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true, maxlength: 100 },
  email:   { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
  message: { type: String, required: true, trim: true, maxlength: 2000 },
  ip:      { type: String },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Contact', contactSchema)
