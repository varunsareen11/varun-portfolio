import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiBook } from 'react-icons/fi'

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="education" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">// background</p>
          <h2 className="section-title">Education</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          whileHover={{ y: -4, borderColor: 'rgba(124,58,237,0.4)' }}
          style={{
            maxWidth: 600,
            padding: '2rem',
            background: '#111118',
            border: '1px solid rgba(124,58,237,0.2)',
            borderRadius: '16px',
            display: 'flex',
            gap: '1.5rem',
            alignItems: 'flex-start',
            transition: 'border-color 0.3s, transform 0.3s',
          }}
        >
          <div style={{
            width: 52,
            height: 52,
            borderRadius: '12px',
            background: 'rgba(124,58,237,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            color: '#a78bfa',
          }}>
            <FiBook size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f1f0f5', marginBottom: '4px' }}>
              Bachelor of Computer Applications (BCA)
            </h3>
            <p style={{ color: '#a78bfa', fontWeight: 600, marginBottom: '4px' }}>
              TSSGGS Khalsa College, Amritsar, India
            </p>
            <span style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: '0.8rem',
              color: '#8b8a9b',
            }}>
              2016 – 2019
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
