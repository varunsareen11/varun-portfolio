import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'ESG Platform',
    period: '2023 – 2024',
    stack: ['React', 'Next.js', 'GraphQL', 'Zustand', 'Mantine', 'TypeScript'],
    description: 'A scalable ESG reporting platform with SSR support and modular architecture, built for multi-region enterprise workflows.',
    highlights: [
      'Built with SSR support and modular architecture for scalability.',
      'Implemented internationalization (i18n) for multi-region workflows.',
      'Added automated testing with Jest and improved overall performance.',
    ],
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.08))',
    accent: '#7c3aed',
  },
  {
    title: 'UAE Fatherhood Platform',
    period: '2023 – 2024',
    stack: ['React', 'Redux', 'Firebase', 'SCSS', 'Cypress', 'Storybook'],
    description: 'An enterprise platform with Firebase backend, real-time chat, and end-to-end testing — built for a government initiative.',
    highlights: [
      'Developed with Firebase as backend and authentication layer.',
      'Implemented Redux-based state management and real-time chat.',
      'Added E2E testing with Cypress and documented components in Storybook.',
    ],
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.12), rgba(124,58,237,0.08))',
    accent: '#06b6d4',
  },
]

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="projects" className="section" ref={ref} style={{ background: 'rgba(17,17,24,0.5)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">// selected work</p>
          <h2 className="section-title">Projects</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(480px, 1fr))', gap: '2rem' }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ y: -6 }}
              style={{
                padding: '2rem',
                background: '#111118',
                border: '1px solid rgba(124,58,237,0.15)',
                borderRadius: '20px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.3s',
              }}
            >
              {/* Gradient bg */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: project.gradient,
                pointerEvents: 'none',
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#f1f0f5', marginBottom: '4px' }}>
                      {project.title}
                    </h3>
                    <span style={{
                      fontFamily: "'Fira Code', monospace",
                      fontSize: '0.78rem',
                      color: '#8b8a9b',
                    }}>
                      {project.period}
                    </span>
                  </div>
                  <motion.div
                    whileHover={{ rotate: 45, color: project.accent }}
                    style={{ color: '#8b8a9b', cursor: 'pointer', transition: 'color 0.2s' }}
                  >
                    <FiExternalLink size={20} />
                  </motion.div>
                </div>

                <p style={{ color: '#8b8a9b', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                  {project.description}
                </p>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                  {project.highlights.map((h, j) => (
                    <li key={j} style={{ display: 'flex', gap: '0.6rem', color: '#8b8a9b', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      <span style={{ color: project.accent, flexShrink: 0, marginTop: '4px' }}>▹</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          #projects .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
