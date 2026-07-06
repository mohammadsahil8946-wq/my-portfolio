import React, { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi'
import { FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa'

const Contact = () => {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: '', msg: '' })
  const [loading, setLoading] = useState(false)

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', msg: '⚠ Please fill in all fields.' })
      return
    }
    setLoading(true)
    setStatus({ type: '', msg: '' })
    try {
      const res = await axios.post('/api/contact', form)
      if (res.data?.success) {
        setStatus({ type: 'success', msg: '✓ Message sent! I\'ll get back to you soon.' })
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus({ type: 'error', msg: '✗ Something went wrong. Try again.' })
      }
    } catch (err) {
      // Server may not be running yet — gracefully tell the user
      setStatus({
        type: 'error',
        msg: '✗ Could not reach server. Make sure the Node.js backend is running on port 5000.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-tag">06 / Get In Touch</span>
        <h2 className="section-title">
          Let's Build <span className="accent">Together</span>
        </h2>
      </motion.div>

      <div className="contact-grid">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <a className="contact-item" href="mailto:mohammadsahil8946@gmail.com">
            <span className="icon"><HiOutlineMail /></span>
            <div>
              <div className="label">Email</div>
              <div className="value">mohammadsahil8946@gmail.com</div>
            </div>
          </a>
          <a className="contact-item" href="tel:+919303936025">
            <span className="icon"><HiOutlinePhone /></span>
            <div>
              <div className="label">Phone</div>
              <div className="value">+91 9303936025</div>
            </div>
          </a>
          <a className="contact-item" href="https://wa.me/919303936025" target="_blank" rel="noreferrer">
            <span className="icon"><FaWhatsapp /></span>
            <div>
              <div className="label">WhatsApp</div>
              <div className="value">+91 9303936025</div>
            </div>
          </a>
          <div className="contact-item" style={{ cursor: 'default' }}>
            <span className="icon"><HiOutlineLocationMarker /></span>
            <div>
              <div className="label">Location</div>
              <div className="value">Jabalpur, Madhya Pradesh</div>
            </div>
          </div>
          <a className="contact-item" href="https://linkedin.com/in/mo-sahil" target="_blank" rel="noreferrer">
            <span className="icon"><FaLinkedin /></span>
            <div>
              <div className="label">LinkedIn</div>
              <div className="value">linkedin.com/in/mo-sahil</div>
            </div>
          </a>
          <a className="contact-item" href="https://github.com/mohammadsahil8946-wq" target="_blank" rel="noreferrer">
            <span className="icon"><FaGithub /></span>
            <div>
              <div className="label">GitHub</div>
              <div className="value">mohammadsahil8946-wq</div>
            </div>
          </a>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={onSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div>
            <label htmlFor="name">Your Name</label>
            <input id="name" name="name" type="text" value={form.name} onChange={onChange} placeholder="John Doe" />
          </div>
          <div>
            <label htmlFor="email">Email Address</label>
            <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="message">Your Message</label>
            <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Tell me about your project..." />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ alignSelf: 'flex-start', border: 'none' }}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
          {status.msg && <div className={`form-status ${status.type}`}>{status.msg}</div>}
        </motion.form>
      </div>
    </section>
  )
}

export default Contact
