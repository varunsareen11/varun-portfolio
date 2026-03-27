import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stats = [
  { value: '6+', label: 'Years Experience' },
  { value: '90+', label: 'Lighthouse Score' },
  { value: '5', label: 'Companies' },
  { value: '2', label: 'Major Projects' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">// about me</p>
          <h2 className="section-title">Who I Am</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p style={{ color: '#8b8a9b', lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
              I'm a Senior Frontend Developer with 6+ years of experience building scalable, high-performance
              web applications. I specialize in React, Next.js, Vue 3, and TypeScript — with a strong eye
              for clean architecture and reusable design systems.
            </p>
            <p style={{ color: '#8b8a9b', lineHeight: 1.9, fontSize: '1.05rem', marginBottom: '2rem' }}>
              I've worked across enterprise environments at companies like Ascendion, IndiaMART, and Fujitsu,
              collaborating with product, design, and backend teams to ship features that users love.
            </p>
            <div style={{
              padding: '1rem 1.5rem',
              background: 'rgba(124,58,237,0.08)',
              borderLeft: '3px solid #7c3aed',
              borderRadius: '0 8px 8px 0',
              fontFamily: "'Fira Code', monospace",
              fontSize: '0.9rem',
              color: '#a78bfa',
            }}>
              Open to relocation within New Zealand · Visa sponsorship required
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}
          >
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -5, borderColor: 'rgba(124,58,237,0.5)' }}
                style={{
                  padding: '2rem 1.5rem',
                  background: '#111118',
                  border: '1px solid rgba(124,58,237,0.2)',
                  borderRadius: '12px',
                  textAlign: 'center',
                  cursor: 'default',
                  transition: 'border-color 0.3s',
                }}
              >
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #a78bfa, #06b6d4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: '0.5rem',
                }}>
                  {value}
                </div>
                <div style={{ color: '#8b8a9b', fontSize: '0.85rem', fontWeight: 500 }}>{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .container > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  )
}
