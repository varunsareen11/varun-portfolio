import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiMail, FiPhone, FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi'
import Pdf from '../assets/Varun_React_dev_EU-2.pdf'

const contacts = [
  { icon: <FiMail size={18} />, label: 'Email', value: 'varunsareen450@gmail.com', href: 'mailto:varunsareen450@gmail.com' },
  { icon: <FiPhone size={18} />, label: 'Phone', value: '+91 7087702180', href: 'tel:7087702180' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/varunsareen11', href: 'https://github.com/varunsareen11' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/varun-sareen', href: 'https://linkedin.com/in/varun-sareen' },
]

export default function ContactModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(6px)',
              zIndex: 200,
            }}
          />

          {/* Modal wrapper — centers the card */}
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 201,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            pointerEvents: 'none',
          }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              pointerEvents: 'all',
              width: '100%',
              maxWidth: 460,
              background: '#16161f',
              border: '1px solid rgba(124,58,237,0.25)',
              borderRadius: '20px',
              padding: '2rem',
              boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.1)',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <p style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.78rem', color: '#06b6d4', marginBottom: '4px' }}>
                  // let's connect
                </p>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#f1f0f5' }}>Get In Touch</h2>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, background: 'rgba(124,58,237,0.2)' }}
                whileTap={{ scale: 0.9 }}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  color: '#8b8a9b',
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                aria-label="Close modal"
              >
                <FiX size={16} />
              </motion.button>
            </div>

            {/* Contact items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {contacts.map(({ icon, label, value, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ x: 4, borderColor: 'rgba(124,58,237,0.4)' }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.85rem 1rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    transition: 'border-color 0.2s, transform 0.2s',
                  }}
                >
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: '8px',
                    background: 'rgba(124,58,237,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#a78bfa',
                    flexShrink: 0,
                  }}>
                    {icon}
                  </div>
                  <div>
                    <p style={{ fontSize: '0.72rem', color: '#8b8a9b', marginBottom: '2px', fontFamily: "'Fira Code', monospace" }}>{label}</p>
                    <p style={{ fontSize: '0.9rem', color: '#f1f0f5', fontWeight: 500 }}>{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: 'rgba(124,58,237,0.15)', marginBottom: '1.5rem' }} />

            {/* Download Resume button */}
            <motion.a
              href={Pdf}
              download
              whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(124,58,237,0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                width: '100%',
                padding: '13px',
                background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                borderRadius: '10px',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
              }}
            >
              <FiDownload size={17} />
              Download Resume
            </motion.a>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
