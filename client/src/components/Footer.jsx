import React from 'react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'

const Footer = () => {
  return (
    <footer>
      <div className="socials">
        <a href="https://github.com/mohammadsahil8946-wq" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        <a href="https://linkedin.com/in/mo-sahil" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href="https://wa.me/919303936025" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
        <a href="mailto:mohammadsahil8946@gmail.com" aria-label="Email"><HiOutlineMail /></a>
      </div>
      <p>
        © {new Date().getFullYear()} <span className="accent">Mo Sahil</span> · Designed &amp; built with React + Node.js
      </p>
    </footer>
  )
}

export default Footer
