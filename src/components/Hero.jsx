import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'
import ContactModal from './ContactModal'

const floatingOrbs = [
  { size: 400, x: '10%', y: '20%', color: 'rgba(124,58,237,0.12)', delay: 0 },
  { size: 300, x: '70%', y: '10%', color: 'rgba(6,182,212,0.08)', delay: 1 },
  { size: 250, x: '80%', y: '60%', color: 'rgba(124,58,237,0.08)', delay: 2 },
]

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
    <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Background orbs */}
      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
          style={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
            left: orb.x,
            top: orb.y,
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Grid lines */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              fontFamily: "'Fira Code', monospace",
              color: '#06b6d4',
              fontSize: '0.95rem',
              marginBottom: '1rem',
              letterSpacing: '0.05em',
            }}
          >
            👋 Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              marginBottom: '0.5rem',
              background: 'linear-gradient(135deg, #f1f0f5 0%, #a78bfa 50%, #06b6d4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Varun Sareen
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}
          >
            <div style={{ width: 40, height: 2, background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }} />
            <span style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', color: '#8b8a9b', fontWeight: 500 }}>
              Senior Software Engineer
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{
              maxWidth: 560,
              color: '#8b8a9b',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              marginBottom: '2.5rem',
            }}
          >
            6+ years crafting scalable, high-performance web apps with React, Next.js, Vue 3, Golang, Python & TypeScript.
            Passionate about clean architecture, design systems, and 90+ Lighthouse scores.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(124,58,237,0.4)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                borderRadius: '8px',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="mailto:varunsareen450@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => { e.preventDefault(); setModalOpen(true) }}
              style={{
                padding: '14px 32px',
                background: 'transparent',
                borderRadius: '8px',
                color: '#a78bfa',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
                border: '1px solid rgba(124,58,237,0.5)',
                cursor: 'pointer',
              }}
            >
              Get In Touch
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}
          >
            {[
              { icon: <FiGithub size={20} />, href: 'https://github.com/varunsareen11', label: 'GitHub' },
              { icon: <FiLinkedin size={20} />, href: 'https://linkedin.com/in/varun-sareen', label: 'LinkedIn' },
              { icon: <FiMail size={20} />, href: 'mailto:varunsareen450@gmail.com', label: 'Email' },
              { icon: <FiPhone size={20} />, href: 'tel:7087702180', label: 'Phone' },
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
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          color: '#8b8a9b',
          fontSize: '0.75rem',
          fontFamily: "'Fira Code', monospace",
        }}
      >
        <span>scroll</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, #7c3aed, transparent)' }} />
      </motion.div>
    </section>
    </>
  )
}
