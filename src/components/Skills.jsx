import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skillGroups = [
  {
    category: 'Frontend',
    icon: '⚡',
    skills: ['React', 'Next.js', 'Vue 2/3', 'Nuxt', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    category: 'Backend',
    icon: '⚡',
    skills: ['Golang', 'Node.js', 'Python', 'Postgres', 'MongoDB', 'MySQL', 'Firebase', 'Supabase'],
  },
  {
    category: 'State Management',
    icon: '🔄',
    skills: ['Redux', 'Zustand', 'Vuex', 'Pinia'],
  },
  {
    category: 'UI Frameworks',
    icon: '🎨',
    skills: ['Tailwind CSS', 'Mantine', 'Material UI', 'Bootstrap', 'Vuetify'],
  },
  {
    category: 'Testing',
    icon: '🧪',
    skills: ['Jest', 'React Testing Library', 'Cypress'],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    skills: ['Git', 'Jira', 'REST APIs', 'GraphQL', 'Vite', 'Webpack', 'Storybook'],
  },
  {
    category: 'CMS',
    icon: '📝',
    skills: ['WordPress', 'Shopify', 'Webflow'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" className="section" ref={ref} style={{ background: 'rgba(17,17,24,0.5)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">// technical skills</p>
          <h2 className="section-title">What I Work With</h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {skillGroups.map(({ category, icon, skills }, i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, borderColor: 'rgba(124,58,237,0.4)' }}
              style={{
                padding: '1.75rem',
                background: '#111118',
                border: '1px solid rgba(124,58,237,0.15)',
                borderRadius: '16px',
                transition: 'border-color 0.3s, transform 0.3s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.4rem' }}>{icon}</span>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f1f0f5' }}>{category}</h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.08, background: 'rgba(124,58,237,0.25)' }}
                    className="tag"
                    style={{ cursor: 'default', transition: 'background 0.2s' }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
