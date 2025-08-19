import React from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import ProjectPreview from '../components/ProjectPreview'
import Footer from '../components/Footer'

const Portfolio = () => {
  const projects = [
    {
      title: 'Cruise Crew',
      description: 'A web application for renting bikes and accessories. It is interesting in its mechanism of renting vehicles based on the duration of the rental.',
      tech: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB'],
    },
    {
      title: 'Visit-Doc',
      description: 'A group project focused on online appointment management system where users can choose the doctor and visiting time of their own accord.',
      tech: ['Java', 'JavaBeans', 'JSP', 'Servlet', 'MySQL', 'JDBC','Node.js'],
    },
    {
      title: 'Moody Movies',
      description: 'An online ticket booking system for movie theaters. A solo project focused on developing my skills even further',
      tech: ['React', 'Node.js', 'Tailwind', 'Express', 'MongoDB'],
    },
  ]

  const [preview, setPreview] = React.useState({ open: false, project: null })
  const closeTimeout = React.useRef(null)

  const openPreview = (p) => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current)
      closeTimeout.current = null
    }
    setPreview({ open: true, project: p })
  }

  const scheduleClose = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
    closeTimeout.current = setTimeout(() => {
      setPreview((prev) => ({ ...prev, open: false }))
    }, 120) // small delay to allow moving cursor into overlay
  }

  return (
    <main>
      <Hero />

      <section id="projects" className="mx-auto max-w-6xl px-4 py-12">
        <motion.h2
          className="text-2xl font-bold text-foreground"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          Projects
        </motion.h2>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard
              key={p.title}
              {...p}
              onMouseEnter={() => openPreview(p)}
              onMouseLeave={scheduleClose}
              onFocus={() => openPreview(p)}
              onBlur={scheduleClose}
            />
          ))}
        </div>
      </section>

      <ProjectPreview
        open={preview.open}
        onClose={() => setPreview({ open: false, project: null })}
        project={preview.project}
        onHoverStart={() => {
          if (closeTimeout.current) {
            clearTimeout(closeTimeout.current)
            closeTimeout.current = null
          }
        }}
        onHoverEnd={scheduleClose}
      />

      <Footer />
    </main>
  )
}

export default Portfolio