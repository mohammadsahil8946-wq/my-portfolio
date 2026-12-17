import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'

const socials = [
  { label: 'GitHub', href: 'https://github.com/mohammadsahil8946-wq', Icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mo-sahil-52073224a/', Icon: FaLinkedin },
  { label: 'Email', href: 'mailto:mohammadsahil8946@gmail.com', Icon: FaEnvelope },
]

const columns = [
  { title: 'Portfolio', links: [['About', '#about'], ['Projects', '#projects'], ['Experience', '#experience']] },
  { title: 'More', links: [['Skills', '#skills'], ['Education', '#education'], ['Contact', '#contact']] },
  { title: 'Connect', links: socials.map((s) => [s.label, s.href]) },
]

const link = 'inline-block py-1 text-[13px] font-light text-[var(--sec)] transition-colors hover:text-[var(--text)]'

const Footer = () => (
  <footer
    className="relative z-10 bg-[var(--bg)] text-[var(--sec)] border-t border-[var(--line)] px-4 md:px-8
      [--bg:#fafaff] [--text:#17162b] [--sec:#5d5c70] [--line:#dcdbea]
      dark:[--bg:#0a0a0a] dark:[--text:#ededea] dark:[--sec:#8f8f8b] dark:[--line:#242422]"
    style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
  >
    <div className="max-w-6xl mx-auto border-x border-[var(--line)]">
      <div className="grid md:grid-cols-[1.4fr_2fr] border-b border-[var(--line)]">
        <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-[var(--line)]">
          <p className="text-[20px] font-light text-[var(--text)]" style={{ fontFamily: "'Sora', system-ui, sans-serif" }}>Mo Sahil</p>
          <p className="mt-2 text-[13px] font-light">Frontend Developer based in Jabalpur.</p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label} href={href} aria-label={label}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                className="rounded-md border border-[var(--line)] p-2.5 transition-colors hover:border-[var(--text)] hover:text-[var(--text)]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-8 p-6 md:p-10">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <p className="mb-3 text-[13px] text-[var(--text)]">{title}</p>
              <ul>
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className={link} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 md:px-10 py-5 text-[12px] font-light">
        <p>© {new Date().getFullYear()} Mo Sahil. All rights reserved. Designed and devlop by MO SAHIL</p>
        <p>Built with React, Three.js & Tailwind CSS</p>
        <a href="#home" className="inline-flex items-center gap-1 hover:text-[var(--text)]">
          Back to top <FiArrowUp size={13} />
        </a>
      </div>
    </div>
  </footer>
)

export default Footer
