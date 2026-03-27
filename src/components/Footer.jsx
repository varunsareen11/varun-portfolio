import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer style={{
      padding: '4rem 0 2rem',
      borderTop: '1px solid rgba(124,58,237,0.15)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Glow */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 600,
        height: 200,
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.08), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 800,
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #f1f0f5, #a78bfa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Let's Build Something Great
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ color: '#8b8a9b', marginBottom: '2rem', fontSize: '1rem' }}
        >
          Open to new opportunities · Available for freelance & full-time roles
        </motion.p>

        <motion.a
          href="mailto:varunsareen450@gmail.com"
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(124,58,237,0.4)' }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'inline-block',
            padding: '14px 36px',
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            borderRadius: '8px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '0.95rem',
            marginBottom: '3rem',
          }}
        >
          varunsareen450@gmail.com
        </motion.a>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          {[
            { icon: <FiGithub size={20} />, href: 'https://github.com/varunsareen11', label: 'GitHub' },
            { icon: <FiLinkedin size={20} />, href: 'https://linkedin.com/in/varun-sareen', label: 'LinkedIn' },
            { icon: <FiMail size={20} />, href: 'mailto:varunsareen450@gmail.com', label: 'Email' },
          ].map(({ icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              whileHover={{ y: -3, color: '#a78bfa' }}
              style={{ color: '#8b8a9b', transition: 'color 0.2s' }}
            >
              {icon}
            </motion.a>
          ))}
        </div>

        <p style={{
          color: '#8b8a9b',
          fontSize: '0.8rem',
          fontFamily: "'Fira Code', monospace",
        }}>
          Designed & built by Varun Sareen · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
