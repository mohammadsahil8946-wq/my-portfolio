import React, { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi'
import { FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiSend } from 'react-icons/fi'

const contacts = [
  { label: 'Email', value: 'mohammadsahil8946@gmail.com', href: 'mailto:mohammadsahil8946@gmail.com', Icon: HiOutlineMail },
  { label: 'Phone', value: '+91 9584930395', href: 'tel:+919584930395', Icon: HiOutlinePhone },
  { label: 'WhatsApp', value: '+91 9584930395', href: 'https://wa.me/919584930395', Icon: FaWhatsapp, external: true },
  { label: 'Location', value: 'Jabalpur, Madhya Pradesh', Icon: HiOutlineLocationMarker },
  { label: 'LinkedIn', value: 'linkedin.com/in/mo-sahil', href: 'https://linkedin.com/in/mo-sahil', Icon: FaLinkedin, external: true },
  { label: 'GitHub', value: 'mohammadsahil8946-wq', href: 'https://github.com/mohammadsahil8946-wq', Icon: FaGithub, external: true },
]

const sora = { fontFamily: "'Sora', sans-serif" }
const field = 'mt-2 w-full rounded-md border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-[16px] md:text-[14px] font-light text-[var(--text)] outline-none transition-colors placeholder:text-[var(--sec)]/60 focus:border-[var(--accent)]'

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

    // ✅ Backend hata diya, ab frontend par hi success simulate kar rahe hain
    setTimeout(() => {
      setStatus({ type: 'success', msg: '✓ Message sent successfully! (Frontend only)' })
      setForm({ name: '', email: '', message: '' })
      setLoading(false)
    }, 1000) // 1 second ka fake loading
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="relative z-10 bg-[var(--bg)] text-[var(--sec)] border-t border-[var(--line)] px-4 md:px-8
          [--bg:#fafaff] [--panel:#ffffff] [--text:#17162b] [--sec:#5d5c70] [--line:#dcdbea] [--accent:#4f46e5] [--on:#ffffff]
          dark:[--bg:#0a0a0a] dark:[--panel:#0f0f0f] dark:[--text:#ededea] dark:[--sec:#8f8f8b] dark:[--line:#242422] dark:[--accent:#ffd60a] dark:[--on:#0a0a0a]"
        style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
      >
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400&family=Sora:wght@300&display=swap');`}</style>

        <div className="max-w-6xl mx-auto border-x border-[var(--line)]">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="px-4 md:px-8 py-14 md:py-20 border-b border-[var(--line)]"
          >
            <h2 className="text-[28px] md:text-[38px] font-light tracking-[-0.025em] text-[var(--text)]" style={sora}>
              Let's Build Together
            </h2>
            <p className="mt-2 text-[14px] font-light">Send a message or reach me directly.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2">
            <motion.ul
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="order-2 lg:order-1 grid sm:grid-cols-2 lg:grid-cols-1 gap-px bg-[var(--line)] border-t lg:border-t-0 lg:border-r border-[var(--line)]"
            >
              {contacts.map(({ label, value, href, Icon, external }) => {
                const Tag = href ? 'a' : 'div'
                const linkProps = href ? { href, ...(external && { target: '_blank', rel: 'noreferrer' }) } : {}
                return (
                  <li key={label} className="bg-[var(--bg)]">
                    <Tag {...linkProps} className={`group flex h-full items-center gap-4 px-5 md:px-8 py-4 transition-colors ${href ? 'hover:bg-[var(--panel)]' : ''}`}>
                      <span className="rounded-md border border-[var(--line)] p-2.5 text-[var(--accent)]"><Icon size={18} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px]">{label}</span>
                        <span className="block break-words text-[13px] md:text-[14px] text-[var(--text)]">{value}</span>
                      </span>
                      {href && <FiArrowUpRight className="shrink-0 opacity-40 transition group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                    </Tag>
                  </li>
                )
              })}
            </motion.ul>

            <motion.form
              onSubmit={onSubmit}
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2 flex flex-col gap-5 bg-[var(--panel)] p-5 md:p-8 text-[12px]"
            >
              <label htmlFor="name">
                Your Name
                <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} placeholder="Name" className={field} />
              </label>
              <label htmlFor="email">
                Email Address
                <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={field} />
              </label>
              <label htmlFor="message" className="flex flex-1 flex-col">
                Your Message
                <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Tell me about your project..." className={`${field} min-h-[140px] flex-1 resize-y`} />
              </label>
              <button type="submit" disabled={loading} className="inline-flex h-11 items-center gap-2 self-start rounded-md bg-[var(--accent)] px-6 text-[13px] text-[var(--on)] transition hover:brightness-110 disabled:opacity-60">
                {loading ? 'Sending...' : 'Send Message'}
                <FiSend size={14} />
              </button>
              <p role="status" className={`text-[13px] ${status.type === 'error' ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
                {status.msg}
              </p>
            </motion.form>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}

export default Contact
