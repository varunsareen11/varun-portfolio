import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const experiences = [
  {
    role: 'Lead Engineer',
    company: 'Ascendion',
    location: 'Vadodara, India',
    period: 'Sept 2025 – Present',
    current: true,
    points: [
      'Led frontend architecture for a Next.js, Nuxt.js application, improving maintainability through modular design and shared UI patterns.',
      'Built reusable component libraries adopted across multiple teams, reducing development time and UI inconsistencies.',
      'Collaborated closely with product managers and designers to plan features and improve overall user experience.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Livekeeping (IndiaMART)',
    location: 'Noida, India',
    period: 'Dec 2024 – Sept 2025',
    points: [
      'Migrated a large-scale production application from Vue 2 to Vue 3 using Vite, Pinia, and Vuetify 3 also worked on backend new features integration using Golang.',
      'Improved application performance to 90+ Lighthouse scores through composables, caching strategies, and API optimizations.',
      'Enhanced data visualization and UX for accounting and reporting workflows.',
    ],
  },
  {
    role: 'Application Developer',
    company: 'Fujitsu India',
    location: 'Noida, India',
    period: 'Apr 2023 – Nov 2024',
    points: [
      'Developed enterprise-grade web applications using React, Next.js, GraphQL, Zustand, Python and TypeScript.',
      'Designed reusable, modular UI components improving consistency across products.',
      'Mentored junior developers and conducted code reviews to maintain code quality standards.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Deftsoft',
    location: 'Mohali, India',
    period: 'Dec 2021 – Apr 2023',
    points: [
      'Built and optimized web applications using React, Redux, Vue, Nuxt, Wordpress, Shopify, Webflow and REST APIs.',
      'Created internal component libraries to accelerate feature development.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Web Perfection',
    location: 'Mohali, India',
    period: 'June 2019 – Dec 2021',
    points: [
      'Developed responsive, pixel-perfect UIs using HTML, CSS, JavaScript, React, Wordpress, Shopify, and SCSS.',
      'Translated Figma and design mockups into production-ready interfaces.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Mansa Infotech Pvt. Ltd.',
    location: 'Mohali, India',
    period: 'Dec 2019 – June 2021',
    points: [
      'Developed responsive, pixel-perfect UIs using HTML, CSS, JavaScript, React, Angular, Wordpress, Shopify, Nodejs and SCSS.',
      'Translated Figma and design mockups into production-ready interfaces.',
    ],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [active, setActive] = useState(0)

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">// work history</p>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '2rem' }}>
          {/* Tab list */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
          >
            {experiences.map((exp, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  padding: '12px 16px',
                  background: active === i ? 'rgba(124,58,237,0.15)' : 'transparent',
                  border: 'none',
                  borderLeft: `2px solid ${active === i ? '#7c3aed' : 'rgba(124,58,237,0.2)'}`,
                  color: active === i ? '#a78bfa' : '#8b8a9b',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: active === i ? 600 : 400,
                  fontFamily: "'Inter', sans-serif",
                  transition: 'all 0.2s',
                  borderRadius: '0 6px 6px 0',
                }}
              >
                {exp.company}
              </button>
            ))}
          </motion.div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              style={{
                padding: '2rem',
                background: '#111118',
                border: '1px solid rgba(124,58,237,0.15)',
                borderRadius: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f1f0f5', marginBottom: '4px' }}>
                    {experiences[active].role}
                    {experiences[active].current && (
                      <span style={{
                        marginLeft: '10px',
                        padding: '2px 10px',
                        background: 'rgba(6,182,212,0.15)',
                        border: '1px solid rgba(6,182,212,0.3)',
                        borderRadius: '20px',
                        fontSize: '0.7rem',
                        color: '#06b6d4',
                        fontWeight: 500,
                        verticalAlign: 'middle',
                      }}>
                        Current
                      </span>
                    )}
                  </h3>
                  <p style={{ color: '#a78bfa', fontWeight: 600, fontSize: '0.95rem' }}>
                    {experiences[active].company}
                    <span style={{ color: '#8b8a9b', fontWeight: 400 }}> · {experiences[active].location}</span>
                  </p>
                </div>
                <span style={{
                  fontFamily: "'Fira Code', monospace",
                  fontSize: '0.8rem',
                  color: '#8b8a9b',
                  padding: '4px 12px',
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: '6px',
                }}>
                  {experiences[active].period}
                </span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {experiences[active].points.map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    style={{ display: 'flex', gap: '0.75rem', color: '#8b8a9b', lineHeight: 1.7 }}
                  >
                    <span style={{ color: '#7c3aed', marginTop: '6px', flexShrink: 0 }}>▹</span>
                    {point}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
          #experience .container > div:last-child > div:first-child {
            flex-direction: row !important;
            overflow-x: auto;
            padding-bottom: 0.5rem;
          }
        }
      `}</style>
    </section>
  )
}
